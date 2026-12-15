/* Learn · sesión animada (bloque "sesion")
   Muestra una conversación entre la persona y la IA paso a paso, como si pasara en vivo:
   lo que escribís vos, lo que decide la IA, las herramientas que llama, lo que vuelve
   y lo que agrega el sistema. Abajo, un contador suma los tokens que van entrando al
   contexto y los compara con la ventana del modelo.
   Se anima cuando aparece en pantalla; tocándola se completa y el botón la repite.
   Todo el texto queda en la página desde el principio (la voz y el audio lo leen con data-voz). */
(function () {
  "use strict";

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => Number(n || 0).toLocaleString("es-AR");
  const quieto = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // cómo se llama cada rol en pantalla y en la voz
  const ROL = {
    usuario: { etiqueta: "Vos", voz: "Vos escribís" },
    ia: { etiqueta: "IA", voz: "La IA" },
    herramienta: { etiqueta: "Herramienta", voz: "Llama a la herramienta" },
    resultado: { etiqueta: "Resultado", voz: "Vuelve el resultado" },
    sistema: { etiqueta: "Sistema", voz: "El sistema" },
  };
  const SVG = {
    usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    ia: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    herramienta: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
    resultado: '<path d="M4 17l6-6-6-6"/><path d="M12 19h8"/>',
    sistema: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    repetir: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    tokens: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  };
  const ico = (k) => `<svg class="ss-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SVG[k]}</svg>`;

  // inline: función que pasa texto con *marcas* a HTML seguro (la de app.js); si no hay, se escapa
  function html(b, inline) {
    const fmt = typeof inline === "function" ? inline : esc;
    const pasos = Array.isArray(b.pasos) ? b.pasos : [];
    const ventana = Number(b.ventana) > 0 ? Number(b.ventana) : 0;
    let total = 0;
    const filas = pasos.map((p, i) => {
      const r = ROL[p.rol] ? p.rol : "sistema";
      const tk = Number(p.tokens) > 0 ? Math.round(Number(p.tokens)) : 0;
      total += tk;
      const nombre = p.nombre ? String(p.nombre) : "";
      const etiqueta = r === "herramienta" && nombre ? nombre : r === "ia" && nombre ? nombre : ROL[r].etiqueta;
      const sinPunto = (x) => String(x || "").trim().replace(/[.:;]+$/, "");
      const voz = `${ROL[r].voz}${nombre && r !== "ia" ? " " + nombre : ""}: ${sinPunto(p.texto)}${p.nota ? ". Nota: " + sinPunto(p.nota) : ""}.`;
      const codigo = r === "herramienta" || r === "resultado";
      return `<div class="ss-paso ss-${r}" data-i="${i}" data-tokens="${tk}" data-voz="${esc(voz)}">
        <div class="ss-cab">${ico(r)}<span class="ss-rol">${esc(etiqueta)}</span>${r === "herramienta" && nombre ? '<span class="ss-tipo">herramienta</span>' : ""}${tk ? `<span class="ss-tk">+${num(tk)} tokens</span>` : ""}</div>
        <div class="ss-txt${codigo ? " no-terminos" : ""}">${fmt(p.texto || "")}</div>
        ${p.nota ? `<div class="ss-nota">${fmt(p.nota)}</div>` : ""}
      </div>`;
    }).join("");
    const pct = ventana ? Math.min(100, (total / ventana) * 100) : 0;
    return `<div class="ss-ventana" data-total="${total}" data-ventana="${ventana}">
      <div class="ss-barra no-voz">
        <span class="ss-puntos" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="ss-herr">${esc(b.herramienta || "Sesión con IA")}</span>
        <button type="button" class="ss-repetir" aria-label="Ver la sesión de nuevo">${ico("repetir")}<span>Repetir</span></button>
      </div>
      <div class="ss-cuerpo" role="log" aria-label="Conversación de ejemplo">${filas}<div class="ss-pensando no-voz" hidden aria-hidden="true"><i></i><i></i><i></i></div></div>
      <div class="ss-contador no-voz" aria-label="Tokens en el contexto">
        <div class="ss-cont-txt">${ico("tokens")}<span>Contexto: <b class="ss-suma">${num(total)}</b> tokens${ventana ? ` de ${num(ventana)} · <b class="ss-pct">${pct < 1 && pct > 0 ? pct.toFixed(1).replace(".", ",") : Math.round(pct)}%</b>` : ""}</span></div>
        ${ventana ? `<div class="ss-pista"><span class="ss-relleno" style="width:${pct}%"></span></div>` : ""}
      </div>
    </div>`;
  }

  function pintarContador(s, suma) {
    const v = Number(s.dataset.ventana) || 0;
    const b = s.querySelector(".ss-suma");
    if (b) b.textContent = num(suma);
    if (v) {
      const pct = Math.min(100, (suma / v) * 100);
      const p = s.querySelector(".ss-pct");
      if (p) p.textContent = (pct < 1 && pct > 0 ? pct.toFixed(1).replace(".", ",") : Math.round(pct)) + "%";
      const r = s.querySelector(".ss-relleno");
      if (r) { r.style.width = pct + "%"; r.classList.toggle("alto", pct >= 70); }
    }
  }

  function parar(s) {
    (s._timers || []).forEach(clearTimeout);
    s._timers = [];
    s.classList.remove("andando");
    const pen = s.querySelector(".ss-pensando");
    if (pen) pen.hidden = true;
  }

  function completar(s) {
    parar(s);
    s.classList.remove("esperando");
    s.querySelectorAll(".ss-paso").forEach((p) => {
      p.classList.remove("oculto", "actual");
      const t = p.querySelector(".ss-txt");
      if (t && t.dataset.html != null) { t.innerHTML = t.dataset.html; delete t.dataset.html; }
    });
    pintarContador(s, Number(s.dataset.total) || 0);
  }

  function animar(s) {
    parar(s);
    const pasos = [...s.querySelectorAll(".ss-paso")];
    if (quieto() || pasos.length < 2) { completar(s); return; }
    pasos.forEach((p) => p.classList.add("oculto"));
    pintarContador(s, 0);
    s.classList.add("andando");
    const pen = s.querySelector(".ss-pensando");
    const cuerpo = s.querySelector(".ss-cuerpo");
    let suma = 0, t = 300;
    const en = (ms, fn) => s._timers.push(setTimeout(fn, ms));
    pasos.forEach((p, i) => {
      const txt = p.querySelector(".ss-txt");
      const largo = (txt.textContent || "").length;
      if (p.classList.contains("ss-ia")) {
        // la IA "piensa" un momento antes de contestar
        en(t, () => { pen.hidden = false; cuerpo.appendChild(pen); });
        t += 700;
      }
      en(t, () => {
        pen.hidden = true;
        pasos.forEach((q) => q.classList.remove("actual"));
        p.classList.remove("oculto");
        p.classList.add("actual");
        suma += Number(p.dataset.tokens) || 0;
        pintarContador(s, suma);
        if (p.classList.contains("ss-usuario") && largo > 3) {
          // lo que escribís vos aparece letra por letra
          txt.dataset.html = txt.innerHTML;
          const plano = txt.textContent;
          txt.textContent = "";
          const paso = Math.max(12, Math.min(38, 1100 / plano.length));
          for (let k = 1; k <= plano.length; k++) en(k * paso, () => { if (txt.dataset.html != null) txt.textContent = plano.slice(0, k); });
          en(plano.length * paso + 20, () => { if (txt.dataset.html != null) { txt.innerHTML = txt.dataset.html; delete txt.dataset.html; } });
        }
      });
      const escribir = p.classList.contains("ss-usuario") ? Math.min(1300, largo * 25) : 0;
      t += escribir + Math.max(750, Math.min(2200, 450 + largo * 11));
      if (i === pasos.length - 1) en(t, () => { p.classList.remove("actual"); s.classList.remove("andando"); });
    });
  }

  let observador = null;
  function activar(raiz) {
    const ses = (raiz || document).querySelectorAll(".ss-ventana:not([data-activo])");
    ses.forEach((s) => {
      s.dataset.activo = "1";
      s._timers = [];
      s.querySelector(".ss-cuerpo").addEventListener("click", () => { if (s.classList.contains("andando")) completar(s); });
      s.querySelector(".ss-repetir").addEventListener("click", (e) => { e.stopPropagation(); completar(s); animar(s); });
    });
    if (!("IntersectionObserver" in window) || quieto()) { ses.forEach(completar); return; }
    // ocultos desde el principio, así no se ven todos y después desaparecen al llegar
    ses.forEach((s) => { s.querySelectorAll(".ss-paso").forEach((p) => p.classList.add("oculto")); pintarContador(s, 0); s.classList.add("esperando"); });
    if (!observador) {
      observador = new IntersectionObserver((entradas) => {
        entradas.forEach((en) => { if (en.isIntersecting) { observador.unobserve(en.target); if (en.target.classList.contains("esperando")) { en.target.classList.remove("esperando"); animar(en.target); } } });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
    }
    ses.forEach((s) => observador.observe(s));
  }

  window.LearnSesion = { html, activar, completar };
})();
