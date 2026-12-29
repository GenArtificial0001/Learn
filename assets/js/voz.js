/* Learn: escuchar las lecciones y novedades en voz alta.
   Usa la voz del navegador (Web Speech API): gratis, sin servidor y sin descargar audio.
   Se corta si se bloquea la pantalla. El código del audio grabado queda apagado (USAR_GRABADO = false).
   app.js arma los segmentos de cada página y llama a Voz.reproducir(...).
   Un segmento es { texto, el }: el texto que se lee y el elemento que se resalta mientras se lee. */
(function () {
  "use strict";
  const LS = "learn.voz";
  const sintesis = window.speechSynthesis;
  const hayHabla = !!(sintesis && window.SpeechSynthesisUtterance);
  const hayAudio = typeof window.Audio === "function";
  // Desde 1.19.0 la web usa solo la voz del navegador: no descarga audio grabado (más liviana con datos del celular).
  const USAR_GRABADO = false;
  const soportado = hayHabla || (USAR_GRABADO && hayAudio);
  const esIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // vel: velocidad · voz: voz del dispositivo elegida · fuente: "grabada" (audio grabado cuando lo hay) o "dispositivo" (siempre la voz del dispositivo)
  // lectura: pantalla completa al escuchar en el celular · lecturaPC: lo mismo en la computadora · seguir: seguir con la próxima lección
  // En la computadora no se pone sola en pantalla completa (pedido del responsable, 29/12/2026): el menú y el diseño quedan como están.
  const CFG0 = { vel: 1, voz: "", fuente: "grabada", lectura: true, lecturaPC: false, seguir: false };
  const leerCfg = () => { try { return Object.assign({}, CFG0, JSON.parse(localStorage.getItem(LS)) || {}); } catch (e) { return Object.assign({}, CFG0); } };
  const cfg = leerCfg();
  // computadora: se maneja con mouse o touchpad. Celulares y tablets (pantalla táctil) siguen como siempre.
  const esPC = () => !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  const lecturaAuto = () => (esPC() ? cfg.lecturaPC === true : cfg.lectura !== false);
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
      // en iPhone las voces "mejorada" o "premium" pueden figurar sin estar descargadas, y con ellas no suena nada
      if (esIOS) { if (/premium|enhanced|mejorada|siri/i.test(v.name + " " + v.voiceURI)) p -= 25; else if (v.localService !== false) p += 5; }
      else if (/natural|online|neural|google|premium|enhanced|mejorada/i.test(v.name)) p += 15;
      return p;
    };
    voces.sort((a, b) => puntaje(b) - puntaje(a) || a.name.localeCompare(b.name));
    // algunos sistemas (iPhone, por ejemplo) devuelven la misma voz varias veces: queda una sola por nombre e idioma
    voces = voces.filter((v) => { const k = v.name.trim().toLowerCase() + "|" + v.lang.replace("_", "-").toLowerCase(); if (vistas.has(k)) return false; vistas.add(k); return true; });
    pintarVoces();
  }
  // En iPhone, salvo que elijas una voz a mano, no se fija ninguna: se pide el idioma y el sistema usa su voz instalada.
  let vozMala = "";
  function vozElegida() {
    const elegida = voces.find((v) => v.voiceURI === cfg.voz) || voces.find((v) => v.name === cfg.vozNombre) || null;
    if (esIOS) return elegida && cfg.fuente === "dispositivo" && elegida.voiceURI !== vozMala ? elegida : null;
    return elegida || voces[0] || null;
  }
  function idiomaSistema() { const v = voces.find((x) => !/premium|enhanced|mejorada|siri/i.test(x.name + " " + x.voiceURI)) || voces[0]; return v ? v.lang.replace("_", "-") : "es-ES"; }

  // ---------- estado de la lectura ----------
  // modo "voz": voz del navegador, frase por frase. modo "audio": audio grabado en un <audio>.
  let modo = "voz";
  let segsVoz = [];
  let lista = [], i = 0, sonando = false, token = 0, info = {}, resaltado = null, wakeLock = null;

  // El índice de palabra solo está disponible en algunos motores de voz.
  let letra=0, firma="";
  function punto(id){
    try{return JSON.parse(localStorage.getItem("learn.escucha."+id))||null}catch{return null}
  }
  function grabarPunto(){
    if(info.tipo!=="leccion"||!info.id||modo!=="voz"||!lista[i])return;
    const parte=lista[i];
    try{localStorage.setItem("learn.escucha."+info.id, JSON.stringify({
      i, letra, firma, seg:parte.seg, total:segsVoz.length, texto:parte.texto.slice(letra,letra+66),
      bloque:parte.el?.closest(".bloque-l")?.id||"", fecha:Date.now()
    }))}catch{}
  }
  function olvidarPunto(){
    if(info.tipo==="leccion")try{localStorage.removeItem("learn.escucha."+info.id)}catch{}
  }
  window.addEventListener("pagehide",grabarPunto);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)grabarPunto()});
  function reiniciar(){
    if(modo==="audio"&&aud){aud.currentTime=0;seguir();return}
    if(!lista.length)return;
    pausar();i=0;letra=0;olvidarPunto();seguir();
  }

  function resaltar(el) {
    if (resaltado) resaltado.classList.remove("leyendo");
    resaltado = el && document.body.contains(el) ? el : null;
    if (!resaltado) return;
    resaltado.classList.add("leyendo");
    // si lo que se lee está dentro de una sesión animada que todavía no terminó, se completa para que se vea
    const ses = resaltado.closest && resaltado.closest(".ss-ventana");
    if (ses && window.LearnSesion && (ses.classList.contains("andando") || ses.classList.contains("esperando"))) { ses.classList.remove("esperando"); LearnSesion.completar(ses); }
    if (document.visibilityState === "hidden") return;
    const r = resaltado.getBoundingClientRect ? resaltado.getBoundingClientRect() : null;
    const alto = window.innerHeight || 800;
    const arriba = document.body.classList.contains("modo-lectura") ? 10 : 70;
    const abajo = (barra && !barra.hidden && barra.offsetHeight) || 110;
    if (r && (r.top < arriba || r.bottom > alto - abajo - 10) && resaltado.scrollIntoView) resaltado.scrollIntoView({ block: "center", behavior: "smooth" });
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
  const cargaAudio = (USAR_GRABADO && hayAudio && typeof fetch === "function"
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
    delete info.pausado; delete info.desde;
    cola = items;
    mostrarBarra(true);
    cargarItem(0, !opciones.pausado);
    const m = (datosAudio(items[0].clave) || {}).marcas || [];
    const t = opciones.desde > 0 ? m[Math.min(opciones.desde, m.length - 1)] : 0;
    if (t > 0) { // seguir desde el párrafo donde ibas (al cambiar de voz)
      const ir = () => { try { aud.currentTime = t; } catch (e) { /* nada */ } };
      if (aud.readyState >= 1) ir(); else aud.addEventListener("loadedmetadata", ir, { once: true });
    }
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
      const enSuPagina = Rutas.actual() === "#/leccion/" + anterior;
      const visible = document.visibilityState !== "hidden";
      if (sig && tieneAudio(sig.id)) {
        cola.push({ clave: sig.id, titulo: sig.titulo });
        cargarItem(cola.length - 1, true);
        if (enSuPagina && visible) Rutas.ir("#/leccion/" + sig.id);
        return;
      }
      if (sig && visible && hayHabla) { // la próxima todavía no tiene audio: sigue con la voz del navegador
        Voz.pendiente = sig.id;
        Rutas.ir("#/leccion/" + sig.id);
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
        artwork: [{ src: new URL("assets/img/learn-512.png", document.baseURI).href, sizes: "512x512", type: "image/png" }],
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
    if(!sonando||modo!=="voz")return;
    const mio = ++token;
    if (i >= lista.length) { terminar(); return; }
    const t = lista[i];
    resaltar(t.el);
    pintarEstado();
    const base=letra;
    const u = new SpeechSynthesisUtterance(t.texto.slice(base));
    grabarPunto();
    u.onboundary=e=>{
      if(mio!==token||!sonando||!Number.isInteger(e.charIndex)||e.charIndex<0||base+e.charIndex>=t.texto.length)return;
      letra=base+e.charIndex;
      grabarPunto();
    };
    const v = vozElegida();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = esIOS ? idiomaSistema() : "es-AR";
    u.rate = cfg.vel;
    u.onstart = () => { arranco = true; desbloquear.hecho = true; fallos = 0; };
    u.onend = () => { if (mio !== token || !sonando) return; letra=0; i++; hablar(); };
    u.onerror = (e) => {
      if (mio !== token || !sonando) return;
      if (e.error === "interrupted" || e.error === "canceled") return;
      if (v) { vozMala = v.voiceURI; if (!esIOS) cfg.voz = ""; hablar(); return; } // la voz elegida no anda: se repite la frase con la del sistema
      if (++fallos >= 2) { token++; sonando = false; pantallaPrendida(false); modoReproduccion(false); pintarEstado(); estadoTexto("La voz del navegador falló (" + (e.error || "sin código") + "). Tocá ▶ para reintentar."); return; }
      letra=0; i++; hablar();
    };
    hablar.actual = u; // guardar una referencia evita que algunos navegadores corten la lectura
    if (esIOS) try { sintesis.resume(); } catch (e) { /* nada */ } // en iPhone la voz puede quedar en pausa y tragarse lo que se le pide
    sintesis.speak(u);
    vigilar(mio);
  }
  // Si la voz no arranca (en iPhone pasa cuando el pedido no salió de un toque), se avisa para tocar ▶:
  // ese toque llama a speak() directo y destraba la voz.
  let arranco = false, fallos = 0;
  function vigilar(mio) {
    if (arranco) return;
    setTimeout(() => {
      if (arranco || mio !== token || !sonando || sintesis.speaking) return;
      token++; sonando = false;
      try { sintesis.cancel(); } catch (e) { /* nada */ }
      modoReproduccion(false);
      pintarEstado();
      estadoTexto("Tocá ▶ para escuchar");
    }, 2500);
  }
  // Chrome de computadora a veces ignora un speak() justo después de cancel(), por eso espera un poco.
  // En iPhone (Safari y Chrome usan el mismo motor) la voz tiene que arrancar dentro del toque, sin esperas.
  function arrancar() { if (esIOS) { modoReproduccion(true); hablar(); } else setTimeout(hablar, 60); }

  // En iPhone la voz del navegador obedece al modo silencio como si fuera un aviso. Para que siga el volumen
  // multimedia se pide la sesión de audio de reproducción (Safari 17 o más nuevo) y, de respaldo, se toca en el
  // mismo toque un audio mudo en bucle, que pasa la página a modo reproducción mientras se escucha.
  const SILENCIO = "data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
  let sesionAudio = null;
  function modoReproduccion(si) {
    if (!esIOS) return;
    try { if (navigator.audioSession) navigator.audioSession.type = si ? "playback" : "auto"; } catch (e) { /* nada */ }
    try {
      if (si) {
        if (!sesionAudio) { sesionAudio = new Audio(SILENCIO); sesionAudio.loop = true; sesionAudio.preload = "auto"; sesionAudio.setAttribute("playsinline", ""); }
        const p = sesionAudio.play();
        if (p && p.catch) p.catch(() => { /* sin permiso: queda la voz sola */ });
      } else if (sesionAudio) sesionAudio.pause();
    } catch (e) { /* nada */ }
  }

  // En iPhone, la primera lectura tiene que arrancar dentro del toque del usuario: una frase muda "destraba" la voz.
  // La frase no puede ser solo un espacio (iOS la descarta sin destrabar nada) y recién cuenta como hecho cuando arrancó.
  function desbloquear() {
    if (!hayHabla || !esIOS || desbloquear.hecho) return;
    try {
      sintesis.resume();
      const u = new SpeechSynthesisUtterance(".");
      u.volume = 0; u.lang = "es-AR";
      u.onstart = u.onend = () => { desbloquear.hecho = true; };
      sintesis.speak(u);
    } catch (e) { /* nada */ }
  }

  // Punto de entrada. opciones: { titulo, tipo: "leccion" | "noticias" | "termino", clave, raiz, orden: [{id, titulo}], cola: [{clave, titulo, raiz}] }
  // Si todo lo pedido tiene audio grabado, se usa el audio; si no, la voz del navegador.
  function reproducir(segmentos, opciones = {}) {
    const items = opciones.cola && opciones.cola.length ? opciones.cola : opciones.clave ? [{ clave: opciones.clave, titulo: opciones.titulo, raiz: opciones.raiz, segmentos }] : [];
    // el audio grabado se usa si todo lo pedido lo tiene, salvo que elijas la voz del dispositivo (y haya texto para leer)
    const quiereGrabada = cfg.fuente !== "dispositivo" || !hayHabla || !segmentos.length;
    if (!opciones.sinAudio && quiereGrabada && hayAudio && items.length && items.every((it) => tieneAudio(it.clave))) { reproducirAudio(items, opciones); return; }
    if (!hayHabla) { avisoSinVoz(); return; }
    detener(false);
    modo = "voz";
    lista = [];
    segmentos.forEach((s, si) => trozos(s.texto).forEach((t) => lista.push({ texto: t, el: s.el, seg: si })));
    if (!lista.length) return;
    info = Object.assign({}, opciones);
    delete info.pausado; delete info.desde;
    segsVoz = segmentos;
    i=0;letra=0;sonando=true;
    firma=huella(segmentos);
    if(info.tipo==="leccion" && opciones.desde==null){
      const pos=punto(info.id);
      if(opciones.inicio)olvidarPunto();
      else if(pos && pos.firma===firma && lista[pos.i]){
        i=pos.i;letra=Math.max(0,Math.min(lista[i].texto.length-1,pos.letra||0));
      }else if(pos && pos.seg>0)i=Math.max(0,lista.findIndex(t=>t.seg===pos.seg));
    }
    if (opciones.desde > 0) { const k = lista.findIndex((t) => t.seg >= opciones.desde); if (k > 0) i = k; }
    mostrarBarra(true,opciones.pausado);
    if (opciones.pausado) { sonando = false; resaltar(lista[i].el); pintarEstado(); return; }
    pantallaPrendida(true);
    arrancar();
  }

  function pausar() {
    grabarPunto();
    if (modo === "audio") { if (aud) aud.pause(); return; }
    if (!sonando) return;
    sonando = false; token++;
    sintesis.cancel();
    modoReproduccion(false);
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
    if(info.tipo==="leccion"&&lecturaAuto()&&!salioLectura)modoLectura(true);
    sonando = true; pantallaPrendida(true);
    arrancar();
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
    i = destino;letra=0;grabarPunto();
    if (sonando) arrancar(); else { resaltar(lista[i] && lista[i].el); pintarEstado(); }
  }
  function detener(ocultar = true) {
    grabarPunto();
    token++;
    sonando = false;
    if (hayHabla && (!esIOS || sintesis.speaking || sintesis.pending)) sintesis.cancel();
    modoReproduccion(false);
    if (aud) { aud.pause(); aud.removeAttribute("src"); try { aud.load(); } catch (e) { /* nada */ } }
    cola = []; ci = 0; elems = []; segIdx = -1;
    limpiarMedia();
    resaltar(null);
    pantallaPrendida(false);
    lista = []; i = 0;
    modo = "voz";
    if (ocultar) { salioLectura = false; modoLectura(false); mostrarBarra(false); }
  }
  function terminar() {
    olvidarPunto();letra=0;
    sonando = false;
    resaltar(null);
    pintarEstado();
    const sig = info.siguiente || (siguienteLeccion(info.id) || {}).id;
    if (info.tipo === "leccion" && cfg.seguir && sig) {
      Voz.pendiente = sig;
      Rutas.ir("#/leccion/" + sig);
      return;
    }
    pantallaPrendida(false);
    modoReproduccion(false);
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
          <button type="button" class="rp-btn rp-inicio" title="Reproducir desde el inicio" aria-label="Reproducir desde el inicio"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg></button>
          <button type="button" class="rp-btn rp-prev" aria-label="Párrafo anterior" title="Párrafo anterior">${Ico("anterior")}</button>
          <button type="button" class="rp-btn rp-play" aria-label="Pausar" title="Pausar / seguir">${Ico("pausa")}</button>
          <button type="button" class="rp-btn rp-next" aria-label="Párrafo siguiente" title="Párrafo siguiente">${Ico("siguiente")}</button>
          <button type="button" class="rp-btn rp-chico rp-lectura" aria-label="Pantalla completa" aria-pressed="false" title="Pantalla completa para seguir el texto">${Ico("expandir")}</button>
          <button type="button" class="rp-btn rp-chico rp-cfg" aria-label="Expandir o contraer reproductor" aria-expanded="false" title="Expandir o contraer reproductor">${Ico("ajustes")}</button>
          <button type="button" class="rp-btn rp-stop" aria-label="Detener y cerrar" title="Detener">${Ico("cerrar")}</button>
        </div>
      </div>
      <div class="rp-fila rp-ir-fila"><button type="button" class="rp-ir" hidden>${Ico("pin")} Ir al punto de audio</button></div>
      <div class="rp-fila rp-ajustes small">
        <label>Velocidad <select class="rp-vel">${[0.75, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2].map((v) => `<option value="${v}">${String(v).replace(".", ",")}×</option>`).join("")}</select></label>
        <label class="rp-voz-l">Voz <select class="rp-voz"></select></label>
        <span class="rp-grabada" hidden></span>
        <label class="rp-lectura-l"><input type="checkbox" class="rp-lectura-auto"> Pantalla completa al escuchar</label>
        <label class="rp-seguir-l"><input type="checkbox" class="rp-seguir"> Seguir con la próxima lección</label>
      </div>
      <div class="rp-aviso small" hidden>En iPhone y iPad la voz del navegador no suena con el modo silencio activado (el sistema la trata como un aviso, no como música): sacá el silencio para escuchar. También se corta si se bloquea la pantalla o cambiás de app.</div>`;
    document.body.appendChild(barra);
    barra.querySelector(".rp-inicio").onclick=reiniciar;
    barra.querySelector(".rp-play").onclick = () => (sonando ? pausar() : seguir());
    barra.querySelector(".rp-prev").onclick = () => saltar(-1);
    barra.querySelector(".rp-next").onclick = () => saltar(1);
    barra.querySelector(".rp-stop").onclick = () => detener(true);
    barra.querySelector(".rp-ir").onclick = irAlPunto;
    barra.querySelector(".rp-lectura").onclick = () => {
      const si = !document.body.classList.contains("modo-lectura");
      salioLectura = !si;
      modoLectura(si);
    };
    const bCfg = barra.querySelector(".rp-cfg");
    bCfg.onclick = () => { const si = barra.classList.toggle("ajustes-abiertos"); bCfg.setAttribute("aria-expanded", String(si)); };
    const la = barra.querySelector(".rp-lectura-auto");
    // la casilla guarda la opción del aparato donde estás: celular (lectura) o computadora (lecturaPC)
    const pintarLa = () => { la.checked = lecturaAuto(); };
    pintarLa();
    la.onchange = () => { if (esPC()) cfg.lecturaPC = la.checked; else cfg.lectura = la.checked; guardarCfg(); };
    window.addEventListener("resize", pintarLa);
    // la altura del reproductor deja lugar abajo para que no tape el final del texto
    const medir = () => document.documentElement.style.setProperty("--alto-rp", (barra.hidden ? 0 : barra.offsetHeight) + "px");
    if (window.ResizeObserver) new ResizeObserver(medir).observe(barra);
    window.addEventListener("resize", medir);
    const vel = barra.querySelector(".rp-vel");
    vel.value = String(cfg.vel);
    if (vel.value !== String(cfg.vel)) vel.value = "1";
    vel.onchange = () => {
      cfg.vel = Number(vel.value); guardarCfg();
      if (modo === "audio") { if (aud) { aud.defaultPlaybackRate = cfg.vel; aud.playbackRate = cfg.vel; } return; }
      if (sonando) { token++; sintesis.cancel(); arrancar(); }
    };
    barra.querySelector(".rp-voz").onchange = (e) => {
      if (e.target.value === GRABADA) cfg.fuente = "grabada";
      else {
        cfg.fuente = "dispositivo"; vozMala = "";
        cfg.voz = e.target.value;
        const v = voces.find((x) => x.voiceURI === cfg.voz);
        cfg.vozNombre = v ? v.name : "";
      }
      guardarCfg();
      cambiarVozEnVivo();
    };
    const sg = barra.querySelector(".rp-seguir");
    sg.checked = !!cfg.seguir;
    sg.onchange = () => { cfg.seguir = sg.checked; guardarCfg(); };
    pintarVoces();
    return barra;
  }
  const GRABADA = "__grabada";
  const escH = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  function pintarVoces() {
    if (!barra) return;
    const sel = barra.querySelector(".rp-voz");
    const vz = (audioIdx && audioIdx.voz) || {};
    const enAudio = modo === "audio";
    let html = "";
    if (audioIdx) html += `<option value="${GRABADA}">${escH(vz.nombre || "Grabada")}${vz.pais ? " (" + escH(vz.pais) + ")" : ""} · grabada</option>`;
    if (voces.length) html += `<optgroup label="Voces de este dispositivo">${voces.map((x) => `<option value="${escH(x.voiceURI)}">${escH(x.name)} (${escH(x.lang)})</option>`).join("")}</optgroup>`;
    if (esIOS && hayHabla) html = '<option value="">La del sistema</option>' + html;
    if (!html) html = '<option value="">La del sistema</option>';
    sel.innerHTML = html;
    const v = vozElegida();
    const sinGrabar = !enAudio && lista.length > 0; // lo que suena no tiene audio grabado: se lee con la voz del dispositivo
    if (audioIdx && (enAudio || (cfg.fuente !== "dispositivo" && !sinGrabar) || !v)) sel.value = GRABADA;
    else if (v) sel.value = v.voiceURI;
    else if (esIOS) sel.value = "";
    barra.querySelector(".rp-voz-l").hidden = !audioIdx && !hayHabla;
    const g = barra.querySelector(".rp-grabada");
    g.textContent = enAudio ? "Sigue sonando con la pantalla bloqueada" : sinGrabar && audioIdx && cfg.fuente !== "dispositivo" ? "Esto todavía no tiene audio grabado: se lee con la voz del dispositivo" : "";
    g.hidden = !g.textContent;
    barra.querySelector(".rp-aviso").hidden = enAudio || !esIOS;
  }
  // al cambiar de voz mientras escuchás, sigue desde el párrafo donde ibas
  function cambiarVozEnVivo() {
    if (!lista.length && !cola.length) { pintarVoces(); return; }
    if (modo === "audio" && cfg.fuente === "dispositivo" && hayHabla) {
      const it = cola[ci] || {};
      const segs = it.segmentos && it.segmentos.length ? it.segmentos : it.raiz && document.body.contains(it.raiz) ? segmentosDe(it.raiz) : [];
      if (!segs.length) { pintarVoces(); estadoTexto("La voz que elegiste se usa la próxima vez que toques Escuchar."); return; }
      let k = Math.max(0, segIdx);
      if (!elems.length && aud && isFinite(aud.duration) && aud.duration) k = Math.floor((aud.currentTime / aud.duration) * segs.length);
      reproducir(segs, Object.assign({}, info, { titulo: it.titulo || info.titulo, clave: it.clave, raiz: it.raiz, cola: null, sinAudio: true, desde: Math.min(k, segs.length - 1), pausado: !sonando }));
      return;
    }
    if (modo === "voz" && cfg.fuente === "grabada" && info.clave && !(info.cola && info.cola.length > 1) && tieneAudio(info.clave) && segsVoz.length) {
      const segAct = lista[Math.min(i, lista.length - 1)].seg;
      reproducirAudio([{ clave: info.clave, titulo: info.titulo, raiz: info.raiz, segmentos: segsVoz }], Object.assign({}, info, { cola: null, desde: segAct, pausado: !sonando }));
      return;
    }
    pintarVoces();
    if (modo === "voz" && sonando) { token++; sintesis.cancel(); arrancar(); }
  }

  // ---------- pantalla completa al escuchar ----------
  // Esconde la cabecera, el menú, el pie y la barra del curso para que nada tape el texto.
  // En iPhone Safari no deja poner la página en pantalla completa: ahí se hace solo con este modo.
  let salioLectura = false, pidioPantalla = false;
  function modoLectura(si) {
    const b = document.body;
    if (b.classList.contains("modo-lectura") !== si) {
      b.classList.toggle("modo-lectura", si);
      b.classList.remove("menu-abierto");
      const velo = document.getElementById("velo");
      if (velo) velo.hidden = true;
    }
    if (barra) barra.querySelector(".rp-lectura").setAttribute("aria-pressed", String(si));
    const de = document.documentElement;
    try {
      if (si && !esIOS && de.requestFullscreen && !document.fullscreenElement) { pidioPantalla = true; const p = de.requestFullscreen({ navigationUI: "hide" }); if (p && p.catch) p.catch(() => { pidioPantalla = false; }); }
      if (!si && document.fullscreenElement && pidioPantalla && document.exitFullscreen) { pidioPantalla = false; document.exitFullscreen().catch(() => {}); }
    } catch (e) { pidioPantalla = false; }
    setTimeout(() => { const el = resaltado || elementoActual(); if (el && el.scrollIntoView) el.scrollIntoView({ block: "center" }); }, 80);
  }
  document.addEventListener("fullscreenchange", () => {
    // si saliste de la pantalla completa del navegador (tecla Esc o gesto), también se sale del modo
    if (!document.fullscreenElement && pidioPantalla) { pidioPantalla = false; salioLectura = true; modoLectura(false); }
  });
  function mostrarBarra(si,espera=false) {
    crearBarra();
    barra.hidden = !si;
    if(si){barra.classList.remove("ajustes-abiertos");barra.querySelector(".rp-cfg").setAttribute("aria-expanded","false")}
    barra.querySelector(".rp-inicio").hidden=info.tipo!=="leccion";
    document.body.classList.toggle("con-reproductor", si);
    document.documentElement.style.setProperty("--alto-rp", (si ? barra.offsetHeight : 0) + "px");
    if (si && !espera && info.tipo !== "termino" && lecturaAuto() && !salioLectura) modoLectura(true);
    barra.querySelector(".rp-seguir-l").hidden = info.tipo !== "leccion";
    pintarVoces();
    pintarEstado();
  }
  function estadoTexto(t) { if (barra) barra.querySelector(".rp-estado").textContent = t; }
  function pintarEstado() {
    if (!barra) return;
    barra.querySelector(".rp-titulo").textContent = info.titulo ? info.titulo : "Escuchando";
    const pl = barra.querySelector(".rp-play");
    pl.innerHTML = Ico(sonando ? "pausa" : "play");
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
    if (el && (!dest || Rutas.actual() === dest)) { mostrarElemento(el); return; }
    if (!dest) return;
    irPedido = Date.now();
    if (Rutas.actual() === dest) setTimeout(() => mostrarElemento(elementoActual()), 300);
    else Rutas.ir(dest); // app.js dibuja la página y avisa con alMostrar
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
    punto, reiniciar, soportado, esIOS, segmentosDe, huella, reproducir, desbloquear, pausar, seguir, detener, alNavegar, alMostrar, alCerrarModal, tieneAudio, cargaAudio, pendiente: null,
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
