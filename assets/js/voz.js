/* Learn: lectura en voz alta con la voz del navegador (Web Speech API, gratis y sin servidor).
   app.js arma los segmentos de cada página y llama a Voz.reproducir(...).
   Un segmento es { texto, el }: el texto que se lee y el elemento que se resalta mientras se lee. */
(function () {
  "use strict";
  const LS = "learn.voz";
  const sintesis = window.speechSynthesis;
  const soportado = !!(sintesis && window.SpeechSynthesisUtterance);
  const esIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const leerCfg = () => { try { return Object.assign({ vel: 1, voz: "", seguir: false }, JSON.parse(localStorage.getItem(LS)) || {}); } catch (e) { return { vel: 1, voz: "", seguir: false }; } };
  const cfg = leerCfg();
  const guardarCfg = () => { try { localStorage.setItem(LS, JSON.stringify(cfg)); } catch (e) { /* sin almacenamiento */ } };

  // ---------- de la página al texto ----------
  const SELECTOR = "h1, h2, h3, p, li, dt, dd, tr, .fig-t, .fig-pie, .idea-t, .analogia > b, .w-t, .w-help, .n-resumen, .n-importa, [data-voz]";
  const NO_LEER = "pre, code, .mermaid, svg, canvas, .chart-box, .w-body, .formula, .katex, .no-voz, .opcion, nav, .chip, select, input, textarea, .modal-barra, .modal-pie, .modal-rel, .nav-lecciones";
  const PREFIJO = [[".fig-t", "Figura: "], [".w-t", "Interactivo para probar en pantalla: "]];

  function limpiar(t) {
    return String(t || "")
      .replace(/\p{Extended_Pictographic}|️/gu, "")
      .replace(/(^|[^\p{L}])A\*/gu, "$1A estrella")
      .replace(/\bIA\b/g, "inteligencia artificial")
      .replace(/\bL-0*(\d+)\b/g, "lección $1")
      .replace(/\bN-0*(\d+)\b/g, "lección de novedades $1")
      .replace(/·/g, ",").replace(/→/g, ", luego, ").replace(/×/g, " por ").replace(/≤/g, " menor o igual que ")
      .replace(/≥/g, " mayor o igual que ").replace(/≈/g, " aproximadamente ").replace(/[|_*#>]+/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  function segmentosDe(raiz) {
    if (!raiz) return [];
    const out = [];
    const candidatos = [...raiz.querySelectorAll(SELECTOR)];
    for (const el of candidatos) {
      if (el.closest(NO_LEER) && !(el.hasAttribute("data-voz") && !el.parentElement.closest(NO_LEER))) continue;
      if (el.parentElement && el.parentElement.closest("[data-voz]") && raiz.contains(el.parentElement.closest("[data-voz]"))) continue;
      if (el.hasAttribute("data-voz-antes")) out.push({ texto: limpiar(el.getAttribute("data-voz-antes")), el });
      let texto;
      if (el.hasAttribute("data-voz")) texto = el.getAttribute("data-voz");
      else {
        if (el.querySelector(SELECTOR)) continue; // se leen sus hijos
        if (el.tagName === "TR") texto = [...el.children].map((c) => c.textContent.trim()).filter(Boolean).join(", ");
        else texto = el.textContent;
        const pre = PREFIJO.find(([s]) => el.matches(s));
        if (pre) texto = pre[1] + texto;
      }
      texto = limpiar(texto);
      if (texto) out.push({ texto, el });
    }
    return out;
  }

  // cada segmento se corta en frases de hasta ~220 caracteres (Chrome corta las lecturas muy largas)
  function trozos(texto) {
    const frases = texto.split(/(?<=[.!?;:])\s+/);
    const res = [];
    let act = "";
    const empujar = (f) => {
      if (f.length > 220) {
        f.split(/(?<=,)\s+/).forEach((p) => { if ((act + " " + p).length > 220 && act) { res.push(act); act = p; } else act = act ? act + " " + p : p; });
        return;
      }
      if ((act + " " + f).length > 220 && act) { res.push(act); act = f; } else act = act ? act + " " + f : f;
    };
    frases.forEach(empujar);
    if (act) res.push(act);
    return res;
  }

  // ---------- voces ----------
  let voces = [];
  function cargarVoces() {
    if (!soportado) return;
    voces = sintesis.getVoices().filter((v) => /^es([-_]|$)/i.test(v.lang));
    const puntaje = (v) => {
      const l = v.lang.replace("_", "-").toLowerCase();
      let p = { "es-ar": 50, "es-419": 45, "es-us": 40, "es-mx": 35, "es-es": 30 }[l] || 20;
      if (/natural|online|neural|google|premium|enhanced|mejorada/i.test(v.name)) p += 15;
      return p;
    };
    voces.sort((a, b) => puntaje(b) - puntaje(a) || a.name.localeCompare(b.name));
    pintarVoces();
  }
  function vozElegida() { return voces.find((v) => v.voiceURI === cfg.voz) || voces[0] || null; }

  // ---------- estado de la lectura ----------
  let lista = [], i = 0, sonando = false, token = 0, info = {}, resaltado = null, wakeLock = null;

  function resaltar(el) {
    if (resaltado) resaltado.classList.remove("leyendo");
    resaltado = el && document.body.contains(el) ? el : null;
    if (!resaltado) return;
    resaltado.classList.add("leyendo");
    const r = resaltado.getBoundingClientRect ? resaltado.getBoundingClientRect() : null;
    const alto = window.innerHeight || 800;
    if (r && (r.top < 70 || r.bottom > alto - 110) && resaltado.scrollIntoView) resaltado.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  async function pantallaPrendida(si) {
    try {
      if (si && !wakeLock && navigator.wakeLock) { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); }
      if (!si && wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch (e) { wakeLock = null; }
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && sonando) pantallaPrendida(true); });

  function hablar() {
    const mio = ++token;
    if (i >= lista.length) { terminar(); return; }
    const t = lista[i];
    resaltar(t.el);
    pintarEstado();
    const u = new SpeechSynthesisUtterance(t.texto);
    const v = vozElegida();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "es-AR";
    u.rate = cfg.vel;
    u.onend = () => { if (mio !== token || !sonando) return; i++; hablar(); };
    u.onerror = (e) => { if (mio !== token || !sonando) return; if (e.error === "interrupted" || e.error === "canceled") return; i++; hablar(); };
    hablar.actual = u; // guardar una referencia evita que algunos navegadores corten la lectura
    sintesis.speak(u);
  }

  // En iPhone, la primera lectura tiene que arrancar dentro del toque del usuario: una frase muda "destraba" la voz.
  function desbloquear() {
    if (!soportado || !esIOS || desbloquear.hecho) return;
    try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; sintesis.speak(u); desbloquear.hecho = true; } catch (e) { /* nada */ }
  }

  function reproducir(segmentos, opciones = {}) {
    if (!soportado) { avisoSinVoz(); return; }
    detener(false);
    desbloquear();
    lista = [];
    segmentos.forEach((s, si) => trozos(s.texto).forEach((t) => lista.push({ texto: t, el: s.el, seg: si })));
    if (!lista.length) return;
    info = opciones;
    i = 0; sonando = true;
    mostrarBarra(true);
    pantallaPrendida(true);
    setTimeout(hablar, 60); // Chrome a veces ignora un speak() justo después de cancel()
  }

  function pausar() {
    if (!sonando) return;
    sonando = false; token++;
    sintesis.cancel();
    pantallaPrendida(false);
    pintarEstado();
  }
  function seguir() {
    if (sonando || !lista.length) return;
    if (i >= lista.length) i = 0;
    sonando = true; pantallaPrendida(true);
    setTimeout(hablar, 60);
  }
  function saltar(dir) {
    if (!lista.length) return;
    const segAct = lista[Math.min(i, lista.length - 1)].seg;
    let destino;
    if (dir > 0) destino = lista.findIndex((t) => t.seg > segAct);
    else { const prevSeg = lista.slice(0, i).reverse().find((t) => t.seg < segAct); destino = prevSeg ? lista.findIndex((t) => t.seg === prevSeg.seg) : 0; }
    if (destino < 0) destino = lista.length;
    token++; sintesis.cancel();
    i = destino;
    if (sonando) setTimeout(hablar, 60); else { resaltar(lista[i] && lista[i].el); pintarEstado(); }
  }
  function detener(ocultar = true) {
    token++;
    sonando = false;
    if (soportado) sintesis.cancel();
    resaltar(null);
    pantallaPrendida(false);
    lista = []; i = 0;
    if (ocultar) mostrarBarra(false);
  }
  function terminar() {
    sonando = false;
    resaltar(null);
    pintarEstado();
    const sig = info.siguiente;
    if (info.tipo === "leccion" && cfg.seguir && sig) {
      Voz.pendiente = sig;
      location.hash = "#/leccion/" + sig;
      return;
    }
    pantallaPrendida(false);
    if (info.tipo === "leccion" && cfg.seguir && !sig) estadoTexto("Terminaste todas las lecciones publicadas. ¡Muy bien!");
  }

  // ---------- reproductor (barra fija abajo) ----------
  let barra = null;
  function crearBarra() {
    if (barra) return barra;
    barra = document.createElement("div");
    barra.id = "reproductor";
    barra.className = "reproductor no-voz";
    barra.hidden = true;
    barra.setAttribute("role", "region");
    barra.setAttribute("aria-label", "Lectura en voz alta");
    barra.innerHTML = `
      <div class="rp-fila">
        <div class="rp-info"><b class="rp-titulo">Escuchando</b><span class="rp-estado small muted"></span></div>
        <div class="rp-botones">
          <button type="button" class="rp-btn rp-prev" aria-label="Párrafo anterior" title="Párrafo anterior">⏮</button>
          <button type="button" class="rp-btn rp-play" aria-label="Pausar" title="Pausar / seguir">⏸</button>
          <button type="button" class="rp-btn rp-next" aria-label="Párrafo siguiente" title="Párrafo siguiente">⏭</button>
          <button type="button" class="rp-btn rp-stop" aria-label="Detener y cerrar" title="Detener">✕</button>
        </div>
      </div>
      <div class="rp-fila rp-ajustes small">
        <label>Velocidad <select class="rp-vel">${[0.75, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2].map((v) => `<option value="${v}">${String(v).replace(".", ",")}×</option>`).join("")}</select></label>
        <label>Voz <select class="rp-voz"></select></label>
        <label class="rp-seguir-l"><input type="checkbox" class="rp-seguir"> Seguir con la próxima lección</label>
      </div>
      ${esIOS ? '<div class="rp-aviso small">En iPhone y iPad la voz se corta si se bloquea la pantalla o cambiás de app. La web intenta mantener la pantalla prendida; si se corta, tocá ▶ para seguir.</div>' : ""}`;
    document.body.appendChild(barra);
    barra.querySelector(".rp-play").onclick = () => (sonando ? pausar() : seguir());
    barra.querySelector(".rp-prev").onclick = () => saltar(-1);
    barra.querySelector(".rp-next").onclick = () => saltar(1);
    barra.querySelector(".rp-stop").onclick = () => detener(true);
    const vel = barra.querySelector(".rp-vel");
    vel.value = String(cfg.vel);
    if (vel.value !== String(cfg.vel)) vel.value = "1";
    vel.onchange = () => { cfg.vel = Number(vel.value); guardarCfg(); if (sonando) { token++; sintesis.cancel(); setTimeout(hablar, 60); } };
    barra.querySelector(".rp-voz").onchange = (e) => { cfg.voz = e.target.value; guardarCfg(); if (sonando) { token++; sintesis.cancel(); setTimeout(hablar, 60); } };
    const sg = barra.querySelector(".rp-seguir");
    sg.checked = !!cfg.seguir;
    sg.onchange = () => { cfg.seguir = sg.checked; guardarCfg(); };
    pintarVoces();
    return barra;
  }
  function pintarVoces() {
    if (!barra) return;
    const sel = barra.querySelector(".rp-voz");
    if (!voces.length) { sel.innerHTML = '<option value="">La del sistema</option>'; return; }
    const v = vozElegida();
    sel.innerHTML = voces.map((x) => `<option value="${x.voiceURI.replace(/"/g, "&quot;")}">${x.name.replace(/</g, "&lt;")} (${x.lang})</option>`).join("");
    if (v) sel.value = v.voiceURI;
  }
  function mostrarBarra(si) {
    crearBarra();
    barra.hidden = !si;
    document.body.classList.toggle("con-reproductor", si);
    barra.querySelector(".rp-seguir-l").hidden = info.tipo !== "leccion";
    pintarEstado();
  }
  function estadoTexto(t) { if (barra) barra.querySelector(".rp-estado").textContent = t; }
  function pintarEstado() {
    if (!barra) return;
    barra.querySelector(".rp-titulo").textContent = info.titulo ? info.titulo : "Escuchando";
    const segs = lista.length ? lista[lista.length - 1].seg + 1 : 0;
    const segAct = lista.length ? lista[Math.min(i, lista.length - 1)].seg + 1 : 0;
    estadoTexto(lista.length ? `${sonando ? "Leyendo" : i >= lista.length ? "Terminado" : "En pausa"} · parte ${Math.min(segAct, segs)} de ${segs}` : "");
    const pl = barra.querySelector(".rp-play");
    pl.textContent = sonando ? "⏸" : "▶";
    pl.setAttribute("aria-label", sonando ? "Pausar" : "Seguir");
  }
  function avisoSinVoz() {
    alert("Este navegador no puede leer en voz alta. Probá con Chrome, Edge o Safari actualizados.");
  }

  // ---------- integración con la navegación ----------
  function alNavegar(ruta, param) {
    if (Voz.pendiente && ruta === "leccion" && param === Voz.pendiente) return; // la lectura continua sigue en la próxima lección
    Voz.pendiente = null;
    if (lista.length) detener(true);
  }
  function alCerrarModal() { if (info.tipo === "termino" && lista.length) detener(true); }

  const Voz = (window.Voz = {
    soportado, esIOS, segmentosDe, reproducir, desbloquear, pausar, seguir, detener, alNavegar, alCerrarModal, pendiente: null,
    get seguirLecciones() { return !!cfg.seguir; },
    set seguirLecciones(v) { cfg.seguir = !!v; guardarCfg(); if (barra) barra.querySelector(".rp-seguir").checked = !!v; },
    get sonando() { return sonando; },
    get info() { return info; },
  });
  if (soportado) {
    cargarVoces();
    if ("onvoiceschanged" in sintesis) sintesis.onvoiceschanged = cargarVoces;
    window.addEventListener("pagehide", () => sintesis.cancel());
  }
})();
