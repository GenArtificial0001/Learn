/* Learn · sonidos de acierto y de error en los cuestionarios
   Sin archivos de audio: los tonos se generan en el navegador con la Web Audio API, así la página no pesa.
   Suenan solo después de que la persona toca una respuesta (los navegadores no dejan sonar antes).
   Se pueden silenciar con el botón del parlante de cada cuestionario; la elección queda en este navegador
   ("learn.sonido": "si" o "no"). Ver docs/specs/respuestas-y-sonido.md. */
(function () {
  "use strict";
  const LS = "learn.sonido";
  let ctx = null;

  function activo() {
    try { return localStorage.getItem(LS) !== "no"; } catch (e) { return true; }
  }

  function poner(si) {
    try { localStorage.setItem(LS, si ? "si" : "no"); } catch (e) { /* sin almacenamiento */ }
    document.querySelectorAll(".sonido-btn").forEach(pintar);
  }

  function contexto() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) { try { ctx = new AC(); } catch (e) { return null; } }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  // una nota corta con subida y bajada suaves, para que no haga "clic"
  function nota(c, frec, desde, dur, tipo, vol) {
    const o = c.createOscillator(), g = c.createGain();
    const t0 = c.currentTime + desde;
    o.type = tipo;
    o.frequency.setValueAtTime(frec, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  function tocar(tipo) {
    if (!activo()) return;
    const c = contexto();
    if (!c) return;
    if (tipo === "bien") {
      // dos notas que suben (mi y la), brillantes y cortas
      nota(c, 659.25, 0, 0.13, "sine", 0.16);
      nota(c, 880, 0.1, 0.22, "sine", 0.16);
    } else {
      // dos notas graves que bajan, suaves
      nota(c, 233.08, 0, 0.16, "triangle", 0.2);
      nota(c, 174.61, 0.13, 0.26, "triangle", 0.2);
    }
  }

  function pintar(b) {
    const si = activo();
    b.setAttribute("aria-pressed", si ? "true" : "false");
    b.setAttribute("aria-label", si ? "Silenciar los sonidos del cuestionario" : "Activar los sonidos del cuestionario");
    b.title = si ? "Sonido activado" : "Sonido silenciado";
    const ico = window.Ico ? window.Ico(si ? "parlante" : "silencio") : "";
    b.innerHTML = `${ico}<span>${si ? "Sonido" : "Sin sonido"}</span>`;
  }

  // botón del parlante para poner arriba de cada cuestionario
  function boton() {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "sonido-btn no-voz";
    pintar(b);
    b.addEventListener("click", () => { poner(!activo()); if (activo()) tocar("bien"); });
    return b;
  }

  window.LearnSonido = { tocar, activo, poner, boton };
})();
