/* Learn: escuchar las lecciones y novedades en voz alta.
   Dos formas, las dos gratis y sin servidor:
   1. Audio grabado (audio/indice.json + archivos .mp3, los genera tools/audio/ con la voz libre Piper).
      Es un <audio> común: sigue sonando con la pantalla bloqueada o con el navegador de fondo,
      y se maneja desde la pantalla bloqueada (Media Session API).
   2. Respaldo: la voz del navegador (Web Speech API) para lo que todavía no tiene audio grabado
      y para los conceptos del diccionario. Esta se corta si se bloquea la pantalla.
   app.js arma los segmentos de cada página y llama a Voz.reproducir(...).
   Un segmento es { texto, el }: el texto que se lee y el elemento que se resalta mientras se lee. */
(function () {
  "use strict";
  const LS = "learn.voz";
  const sintesis = window.speechSynthesis;
  const hayHabla = !!(sintesis && window.SpeechSynthesisUtterance);
  const hayAudio = typeof window.Audio === "function";
  const soportado = hayHabla || hayAudio;
  const esIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const leerCfg = () => { try { return Object.assign({ vel: 1, voz: "", seguir: false }, JSON.parse(localStorage.getItem(LS)) || {}); } catch (e) { return { vel: 1, voz: "", seguir: false }; } };
  const cfg = leerCfg();
  const guardarCfg = () => { try { localStorage.setItem(LS, JSON.stringify(cfg)); } catch (e) { /* sin almacenamiento */ } };

  // ---------- de la página al texto ----------
  const SELECTOR = "h1, h2, h3, p, li, dt, dd, tr, .fig-t, .fig-pie, .idea-t, .analogia > b, .w-t, .w-help, .n-resumen, .n-importa, [data-voz], [data-voz-antes]";
  const NO_LEER = "pre, code, .mermaid, svg, canvas, .chart-box, .w-body, .formula, .katex, .no-voz, .opcion, nav, .chip, select, input, textarea, .modal-barra, .modal-pie, .modal-rel, .nav-lecciones";
  const PREFIJO = [[".fig-t", "Figura: "], [".w-t", "Interactivo para probar en pantalla: "]];

  function limpiar(t) {
    return String(t || "")
      .replace(/\p{Extended_Pictographic}|️/gu, "")
      .replace(/(^|[^\p{L}])A\*/gu, "$1A estrella")
      .replace(/\bIA\b/g, "inteligencia artificial")
      .replace(/\bL-0*(\d+)\b/g, "lección $1")
      .replace(/\bN-0*(\d+)\b/g, "lección de novedades $1")
      .replace(/\bP-0*(\d+)\b/g, "lección práctica $1")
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

  // huella del texto que se lee: si coincide con la del audio grabado, se puede resaltar párrafo por párrafo
  function huella(segs) {
    const t = segs.map((x) => x.texto).join("\n");
    let h = 0x811c9dc5;
    for (let k = 0; k < t.length; k++) { h ^= t.charCodeAt(k); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, "0");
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
    if (!hayHabla) return;
    const vistas = new Set();
    voces = sintesis.getVoices().filter((v) => /^es([-_]|$)/i.test(v.lang));
    const puntaje = (v) => {
      const l = v.lang.replace("_", "-").toLowerCase();
      let p = { "es-ar": 50, "es-419": 45, "es-us": 40, "es-mx": 35, "es-es": 30 }[l] || 20;
      if (/natural|online|neural|google|premium|enhanced|mejorada/i.test(v.name)) p += 15;
      return p;
    };
    voces.sort((a, b) => puntaje(b) - puntaje(a) || a.name.localeCompare(b.name));
    // algunos sistemas (iPhone, por ejemplo) devuelven la misma voz varias veces: queda una sola por nombre e idioma
    voces = voces.filter((v) => { const k = v.name.trim().toLowerCase() + "|" + v.lang.replace("_", "-").toLowerCase(); if (vistas.has(k)) return false; vistas.add(k); return true; });
    pintarVoces();
  }
  function vozElegida() { return voces.find((v) => v.voiceURI === cfg.voz) || voces.find((v) => v.name === cfg.vozNombre) || voces[0] || null; }

  // ---------- estado de la lectura ----------
  // modo "voz": voz del navegador, frase por frase. modo "audio": audio grabado en un <audio>.
  let modo = "voz";
  let lista = [], i = 0, sonando = false, token = 0, info = {}, resaltado = null, wakeLock = null;

  function resaltar(el) {
    if (resaltado) resaltado.classList.remove("leyendo");
    resaltado = el && document.body.contains(el) ? el : null;
    if (!resaltado) return;
    resaltado.classList.add("leyendo");
    if (document.visibilityState === "hidden") return;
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
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && sonando && modo === "voz") pantallaPrendida(true); });

  // ================= audio grabado =================
  let audioIdx = null; // { voz: {...}, items: { clave: { archivo, dur, huella, marcas[] } } }
  const cargaAudio = (hayAudio && typeof fetch === "function"
    ? fetch("audio/indice.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
    : Promise.resolve(null)).then((j) => { audioIdx = j && j.items ? j : null; pintarVoces(); return audioIdx; });
  const datosAudio = (clave) => (audioIdx && clave && audioIdx.items[clave]) || null;
  const tieneAudio = (clave) => !!datosAudio(clave);

  let aud = null, cola = [], ci = 0, elems = [], segIdx = -1, falloAudio = false;
  function elAudio() {
    if (aud) return aud;
    aud = new Audio();
    aud.preload = "auto";
    aud.setAttribute("playsinline", "");
    aud.addEventListener("timeupdate", alAvanzarAudio);
    aud.addEventListener("loadedmetadata", () => { aud.playbackRate = cfg.vel; posicionMedia(); });
    aud.addEventListener("ratechange", posicionMedia);
    aud.addEventListener("seeked", () => { alAvanzarAudio(); posicionMedia(); });
    aud.addEventListener("play", () => { if (modo !== "audio") return; sonando = true; estadoMedia(); pintarEstado(); });
    aud.addEventListener("pause", () => { if (modo !== "audio") return; sonando = false; estadoMedia(); pintarEstado(); });
    aud.addEventListener("ended", () => { if (modo === "audio") alTerminarAudio(); });
    aud.addEventListener("error", () => { if (modo === "audio" && aud.getAttribute("src")) alFallarAudio(); });
    return aud;
  }
  const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  function segDe(t) {
    const m = (datosAudio(cola[ci] && cola[ci].clave) || {}).marcas || [0];
    let k = 0;
    while (k + 1 < m.length && m[k + 1] <= t + 0.05) k++;
    return k;
  }
  function prepararResaltado(it) {
    elems = [];
    const a = datosAudio(it.clave);
    const segs = it.segmentos && it.segmentos.length ? it.segmentos : it.raiz && document.body.contains(it.raiz) ? segmentosDe(it.raiz) : [];
    if (a && segs.length && huella(segs) === a.huella) elems = segs.map((x) => x.el);
  }
  function cargarItem(k, tocar) {
    ci = k;
    const it = cola[k];
    const a = datosAudio(it.clave);
    info.titulo = it.titulo || info.titulo;
    info.clave = it.clave;
    if (info.tipo === "leccion") info.id = it.clave;
    prepararResaltado(it);
    segIdx = -1;
    resaltar(null);
    falloAudio = false;
    const el = elAudio();
    el.src = a.archivo;
    el.defaultPlaybackRate = cfg.vel;
    el.playbackRate = cfg.vel;
    metadatosMedia(it);
    pintarEstado();
    if (tocar) {
      sonando = true;
      const p = el.play();
      if (p && p.catch) p.catch((e) => { if (e && e.name === "NotAllowedError") { sonando = false; pintarEstado(); estadoTexto("Tocá ▶ para empezar"); } });
    }
  }
  function alAvanzarAudio() {
    if (modo !== "audio" || !aud) return;
    const k = segDe(aud.currentTime);
    if (k !== segIdx) { segIdx = k; resaltar(elems[k]); }
    pintarEstado();
  }
  function reproducirAudio(items, opciones) {
    detener(false);
    modo = "audio";
    info = Object.assign({}, opciones);
    cola = items;
    mostrarBarra(true);
    cargarItem(0, true);
  }
  function siguienteLeccion(id) {
    const orden = info.orden || [];
    const k = orden.findIndex((l) => l.id === id);
    return k >= 0 ? orden[k + 1] || null : null;
  }
  function alTerminarAudio() {
    if (ci + 1 < cola.length) { cargarItem(ci + 1, true); return; }
    if (info.tipo === "leccion" && cfg.seguir) {
      const anterior = info.clave;
      const sig = siguienteLeccion(anterior);
      const enSuPagina = location.hash === "#/leccion/" + anterior;
      const visible = document.visibilityState !== "hidden";
      if (sig && tieneAudio(sig.id)) {
        cola.push({ clave: sig.id, titulo: sig.titulo });
        cargarItem(cola.length - 1, true);
        if (enSuPagina && visible) location.hash = "#/leccion/" + sig.id;
        return;
      }
      if (sig && visible && hayHabla) { // la próxima todavía no tiene audio: sigue con la voz del navegador
        Voz.pendiente = sig.id;
        location.hash = "#/leccion/" + sig.id;
        return;
      }
      terminarAudio(sig ? "La próxima lección todavía no tiene audio grabado. Abrí la web para seguir con la voz del navegador." : "Terminaste todas las lecciones publicadas. ¡Muy bien!");
      return;
    }
    terminarAudio();
  }
  function terminarAudio(mensaje) {
    sonando = false;
    resaltar(null);
    estadoMedia();
    pintarEstado();
    if (mensaje) estadoTexto(mensaje);
  }
  function alFallarAudio() {
    if (falloAudio) return;
    falloAudio = true;
    const it = cola[ci] || {};
    const segs = it.segmentos && it.segmentos.length ? it.segmentos : it.raiz && document.body.contains(it.raiz) ? segmentosDe(it.raiz) : [];
    if (hayHabla && segs.length && document.visibilityState !== "hidden") { // el archivo no cargó: se lee con la voz del navegador
      const op = Object.assign({}, info, { titulo: it.titulo || info.titulo, sinAudio: true });
      reproducir(segs, op);
      return;
    }
    terminarAudio("No se pudo cargar el audio. Revisá la conexión y tocá ▶ para reintentar.");
  }
  function mover(seg) { if (aud && modo === "audio") aud.currentTime = Math.max(0, Math.min((aud.duration || 1e9) - 0.2, aud.currentTime + seg)); }

  // ---------- controles de la pantalla bloqueada (Media Session API) ----------
  const ms = typeof navigator !== "undefined" && "mediaSession" in navigator ? navigator.mediaSession : null;
  function metadatosMedia(it) {
    if (!ms) return;
    try {
      ms.metadata = new window.MediaMetadata({
        title: it.titulo || "Learn",
        artist: "Learn · Inteligencia artificial",
        album: info.tipo === "leccion" ? "Lecciones" : "Novedades de IA",
        artwork: [{ src: new URL("assets/img/learn-512.png", location.href).href, sizes: "512x512", type: "image/png" }],
      });
    } catch (e) { /* navegador sin MediaMetadata */ }
    const h = (n, f) => { try { ms.setActionHandler(n, f); } catch (e) { /* acción no soportada */ } };
    h("play", () => seguir());
    h("pause", () => pausar());
    h("stop", () => detener(true));
    h("seekbackward", (d) => mover(-((d && d.seekOffset) || 15)));
    h("seekforward", (d) => mover((d && d.seekOffset) || 15));
    h("seekto", (d) => { if (aud && d && typeof d.seekTime === "number") aud.currentTime = d.seekTime; });
    h("previoustrack", () => saltar(-1));
    h("nexttrack", () => saltar(1));
  }
  function estadoMedia() { if (ms) try { ms.playbackState = modo === "audio" && aud && aud.getAttribute("src") ? (sonando ? "playing" : "paused") : "none"; } catch (e) { /* nada */ } }
  function posicionMedia() {
    if (!ms || !ms.setPositionState || !aud || !isFinite(aud.duration) || !aud.duration) return;
    try { ms.setPositionState({ duration: aud.duration, playbackRate: aud.playbackRate || 1, position: Math.min(aud.currentTime, aud.duration) }); } catch (e) { /* nada */ }
  }
  function limpiarMedia() {
    if (!ms) return;
    try { ms.metadata = null; ms.playbackState = "none"; } catch (e) { /* nada */ }
    ["play", "pause", "stop", "seekbackward", "seekforward", "seekto", "previoustrack", "nexttrack"].forEach((n) => { try { ms.setActionHandler(n, null); } catch (e) { /* nada */ } });
  }

  // ================= voz del navegador =================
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
    if (!hayHabla || !esIOS || desbloquear.hecho) return;
    try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; sintesis.speak(u); desbloquear.hecho = true; } catch (e) { /* nada */ }
  }

  // Punto de entrada. opciones: { titulo, tipo: "leccion" | "noticias" | "termino", clave, raiz, orden: [{id, titulo}], cola: [{clave, titulo, raiz}] }
  // Si todo lo pedido tiene audio grabado, se usa el audio; si no, la voz del navegador.
  function reproducir(segmentos, opciones = {}) {
    const items = opciones.cola && opciones.cola.length ? opciones.cola : opciones.clave ? [{ clave: opciones.clave, titulo: opciones.titulo, raiz: opciones.raiz, segmentos }] : [];
    if (!opciones.sinAudio && hayAudio && items.length && items.every((it) => tieneAudio(it.clave))) { reproducirAudio(items, opciones); return; }
    if (!hayHabla) { avisoSinVoz(); return; }
    detener(false);
    desbloquear();
    modo = "voz";
    lista = [];
    segmentos.forEach((s, si) => trozos(s.texto).forEach((t) => lista.push({ texto: t, el: s.el, seg: si })));
    if (!lista.length) return;
    info = Object.assign({}, opciones);
    i = 0; sonando = true;
    mostrarBarra(true);
    pantallaPrendida(true);
    setTimeout(hablar, 60); // Chrome a veces ignora un speak() justo después de cancel()
  }

  function pausar() {
    if (modo === "audio") { if (aud) aud.pause(); return; }
    if (!sonando) return;
    sonando = false; token++;
    sintesis.cancel();
    pantallaPrendida(false);
    pintarEstado();
  }
  function seguir() {
    if (modo === "audio") {
      if (!aud || !cola.length) return;
      if (falloAudio) { falloAudio = false; cargarItem(ci, true); return; }
      if (aud.ended) aud.currentTime = 0;
      const p = aud.play();
      if (p && p.catch) p.catch(() => {});
      return;
    }
    if (sonando || !lista.length) return;
    if (i >= lista.length) i = 0;
    sonando = true; pantallaPrendida(true);
    setTimeout(hablar, 60);
  }
  function saltar(dir) {
    if (modo === "audio") {
      if (!aud || !cola.length) return;
      const m = (datosAudio(cola[ci].clave) || {}).marcas || [0];
      const t = aud.currentTime;
      const k = segDe(t);
      if (dir > 0) {
        if (k + 1 < m.length) aud.currentTime = m[k + 1];
        else if (ci + 1 < cola.length) cargarItem(ci + 1, sonando);
        else aud.currentTime = Math.max(0, (aud.duration || t) - 0.1);
      } else if (t - m[k] > 2 || k === 0) {
        if (k === 0 && t - m[0] <= 2 && ci > 0) cargarItem(ci - 1, sonando);
        else aud.currentTime = m[k];
      } else aud.currentTime = m[k - 1];
      return;
    }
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
    if (hayHabla) sintesis.cancel();
    if (aud) { aud.pause(); aud.removeAttribute("src"); try { aud.load(); } catch (e) { /* nada */ } }
    cola = []; ci = 0; elems = []; segIdx = -1;
    limpiarMedia();
    resaltar(null);
    pantallaPrendida(false);
    lista = []; i = 0;
    modo = "voz";
    if (ocultar) mostrarBarra(false);
  }
  function terminar() {
    sonando = false;
    resaltar(null);
    pintarEstado();
    const sig = info.siguiente || (siguienteLeccion(info.id) || {}).id;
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
      <div class="rp-fila rp-ir-fila"><button type="button" class="rp-ir" hidden>📍 Ir al punto de audio</button></div>
      <div class="rp-fila rp-ajustes small">
        <label>Velocidad <select class="rp-vel">${[0.75, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2].map((v) => `<option value="${v}">${String(v).replace(".", ",")}×</option>`).join("")}</select></label>
        <label class="rp-voz-l">Voz <select class="rp-voz"></select></label>
        <span class="rp-grabada" hidden></span>
        <label class="rp-seguir-l"><input type="checkbox" class="rp-seguir"> Seguir con la próxima lección</label>
      </div>
      <div class="rp-aviso small" hidden>En iPhone y iPad la voz del navegador se corta si se bloquea la pantalla o cambiás de app. Las lecciones y novedades con audio grabado siguen sonando; esta parte todavía no tiene audio grabado.</div>`;
    document.body.appendChild(barra);
    barra.querySelector(".rp-play").onclick = () => (sonando ? pausar() : seguir());
    barra.querySelector(".rp-prev").onclick = () => saltar(-1);
    barra.querySelector(".rp-next").onclick = () => saltar(1);
    barra.querySelector(".rp-stop").onclick = () => detener(true);
    barra.querySelector(".rp-ir").onclick = irAlPunto;
    const vel = barra.querySelector(".rp-vel");
    vel.value = String(cfg.vel);
    if (vel.value !== String(cfg.vel)) vel.value = "1";
    vel.onchange = () => {
      cfg.vel = Number(vel.value); guardarCfg();
      if (modo === "audio") { if (aud) { aud.defaultPlaybackRate = cfg.vel; aud.playbackRate = cfg.vel; } return; }
      if (sonando) { token++; sintesis.cancel(); setTimeout(hablar, 60); }
    };
    barra.querySelector(".rp-voz").onchange = (e) => {
      cfg.voz = e.target.value;
      const v = voces.find((x) => x.voiceURI === cfg.voz);
      cfg.vozNombre = v ? v.name : "";
      guardarCfg();
      if (sonando && modo === "voz") { token++; sintesis.cancel(); setTimeout(hablar, 60); }
    };
    const sg = barra.querySelector(".rp-seguir");
    sg.checked = !!cfg.seguir;
    sg.onchange = () => { cfg.seguir = sg.checked; guardarCfg(); };
    pintarVoces();
    return barra;
  }
  function pintarVoces() {
    if (!barra) return;
    const sel = barra.querySelector(".rp-voz");
    if (!voces.length) sel.innerHTML = '<option value="">La del sistema</option>';
    else {
      const v = vozElegida();
      sel.innerHTML = voces.map((x) => `<option value="${x.voiceURI.replace(/"/g, "&quot;")}">${x.name.replace(/</g, "&lt;")} (${x.lang})</option>`).join("");
      if (v) sel.value = v.voiceURI;
    }
    const enAudio = modo === "audio";
    barra.querySelector(".rp-voz-l").hidden = enAudio || !hayHabla;
    const g = barra.querySelector(".rp-grabada");
    g.hidden = !enAudio;
    const vz = (audioIdx && audioIdx.voz) || {};
    g.textContent = enAudio ? `Voz grabada: ${vz.nombre || "Piper"}${vz.pais ? " (" + vz.pais + ")" : ""} · sigue sonando con la pantalla bloqueada` : "";
    barra.querySelector(".rp-aviso").hidden = enAudio || !esIOS;
  }
  function mostrarBarra(si) {
    crearBarra();
    barra.hidden = !si;
    document.body.classList.toggle("con-reproductor", si);
    barra.querySelector(".rp-seguir-l").hidden = info.tipo !== "leccion";
    pintarVoces();
    pintarEstado();
  }
  function estadoTexto(t) { if (barra) barra.querySelector(".rp-estado").textContent = t; }
  function pintarEstado() {
    if (!barra) return;
    barra.querySelector(".rp-titulo").textContent = info.titulo ? info.titulo : "Escuchando";
    const pl = barra.querySelector(".rp-play");
    pl.textContent = sonando ? "⏸" : "▶";
    pl.setAttribute("aria-label", sonando ? "Pausar" : "Seguir");
    barra.querySelector(".rp-ir").hidden = !(destinoAudio() || elementoActual());
    if (modo === "audio") {
      if (!aud || !cola.length) { estadoTexto(""); return; }
      const dur = isFinite(aud.duration) && aud.duration ? aud.duration : (datosAudio(cola[ci].clave) || {}).dur || 0;
      const fin = aud.ended || (dur && aud.currentTime >= dur - 0.05);
      const extra = cola.length > 1 && info.tipo !== "leccion" ? ` · ${ci + 1} de ${cola.length}` : "";
      estadoTexto(`${sonando ? "Escuchando" : fin ? "Terminado" : "En pausa"} · ${fmt(aud.currentTime)} de ${fmt(dur)}${extra}`);
      return;
    }
    const segs = lista.length ? lista[lista.length - 1].seg + 1 : 0;
    const segAct = lista.length ? lista[Math.min(i, lista.length - 1)].seg + 1 : 0;
    estadoTexto(lista.length ? `${sonando ? "Leyendo" : i >= lista.length ? "Terminado" : "En pausa"} · parte ${Math.min(segAct, segs)} de ${segs}` : "");
  }
  // ---------- "Ir al punto de audio": lleva al texto que se está escuchando ----------
  let irPedido = 0;
  // la página donde está lo que suena (con audio grabado sigue sonando aunque cambies de página)
  function destinoAudio() {
    if (info.tipo === "termino") return null;
    if (modo === "audio" && cola.length && cola[ci] && cola[ci].clave) {
      const c = cola[ci].clave;
      return c.startsWith("noticia:") ? "#/noticias" : "#/leccion/" + c;
    }
    return null;
  }
  // el párrafo que se escucha ahora, si está en pantalla
  function elementoActual() {
    if (info.tipo === "termino") return null;
    const vivo = (e) => (e && document.body.contains(e) ? e : null);
    if (modo === "audio") {
      if (!cola.length || !cola[ci]) return null;
      const e = vivo(elems[segIdx]) || vivo(elems[0]);
      if (e) return e;
      const raiz = vivo(cola[ci].raiz);
      if (!raiz) return null;
      // sin resaltado exacto (el audio es de una versión anterior del texto): se estima por el tiempo
      const segs = segmentosDe(raiz);
      const dur = aud && isFinite(aud.duration) && aud.duration ? aud.duration : (datosAudio(cola[ci].clave) || {}).dur || 0;
      if (!segs.length || !dur || !aud) return raiz;
      return segs[Math.min(segs.length - 1, Math.floor((aud.currentTime / dur) * segs.length))].el;
    }
    if (!lista.length) return null;
    const t = lista[Math.min(i, lista.length - 1)];
    return vivo(t && t.el);
  }
  function mostrarElemento(el) {
    if (!el) return;
    if (el.scrollIntoView) el.scrollIntoView({ block: "center", behavior: "smooth" });
    el.classList.remove("destello");
    void el.offsetWidth; // reinicia la animación
    el.classList.add("destello");
    setTimeout(() => el.classList.remove("destello"), 2200);
  }
  function irAlPunto() {
    const dest = destinoAudio();
    const el = elementoActual();
    if (el && (!dest || location.hash === dest)) { mostrarElemento(el); return; }
    if (!dest) return;
    irPedido = Date.now();
    if (location.hash === dest) setTimeout(() => mostrarElemento(elementoActual()), 300);
    else location.hash = dest; // app.js dibuja la página y avisa con alMostrar
  }
  function cumplirIrPedido() {
    if (!irPedido || Date.now() - irPedido > 8000) { irPedido = 0; return; }
    irPedido = 0;
    // después de que la página termina de ubicarse arriba
    setTimeout(() => mostrarElemento(elementoActual()), 250);
  }

  function avisoSinVoz() {
    alert("Este navegador no puede leer en voz alta. Probá con Chrome, Edge o Safari actualizados.");
  }

  // ---------- integración con la navegación ----------
  function alNavegar(ruta, param) {
    if (modo === "audio") { // el audio grabado sigue sonando mientras navegás
      resaltar(null); elems = []; segIdx = -1;
      if (!(Voz.pendiente && ruta === "leccion" && param === Voz.pendiente)) Voz.pendiente = null;
      return;
    }
    if (Voz.pendiente && ruta === "leccion" && param === Voz.pendiente) return; // la lectura continua sigue en la próxima lección
    Voz.pendiente = null;
    if (lista.length) detener(true);
  }
  // app.js avisa qué está mostrando; si es lo que suena con audio grabado, se resalta el párrafo
  function alMostrar(clave, raiz) {
    if (modo !== "audio" || !cola.length || cola[ci].clave !== clave) return;
    cola[ci].raiz = raiz; cola[ci].segmentos = null;
    prepararResaltado(cola[ci]);
    segIdx = -1;
    alAvanzarAudio();
    cumplirIrPedido();
  }
  function alCerrarModal() { if (info.tipo === "termino" && lista.length) detener(true); }

  const Voz = (window.Voz = {
    soportado, esIOS, segmentosDe, huella, reproducir, desbloquear, pausar, seguir, detener, alNavegar, alMostrar, alCerrarModal, tieneAudio, cargaAudio, pendiente: null,
    get seguirLecciones() { return !!cfg.seguir; },
    set seguirLecciones(v) { cfg.seguir = !!v; guardarCfg(); if (barra) barra.querySelector(".rp-seguir").checked = !!v; },
    get sonando() { return sonando; },
    get modo() { return modo; },
    get info() { return info; },
  });
  if (hayHabla) {
    cargarVoces();
    if ("onvoiceschanged" in sintesis) sintesis.onvoiceschanged = cargarVoces;
    window.addEventListener("pagehide", () => sintesis.cancel());
  }
})();
