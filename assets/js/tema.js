/* Learn · modo oscuro y modo claro
   El botón del sol y la luna, arriba a la derecha, cambia el modo y lo recuerda en este dispositivo.
   El modo se aplica antes de dibujar la página con un script corto en el <head> de index.html.
   Los diagramas y el código quedan siempre oscuros, como en un editor. */
(function () {
  "use strict";
  const LS = "learn.tema";
  const html = document.documentElement;
  const SOL = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const LUNA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  const actual = () => (html.dataset.tema === "claro" ? "claro" : "oscuro");

  function pintarBoton() {
    const b = document.getElementById("btn-tema");
    if (!b) return;
    const claro = actual() === "claro";
    b.innerHTML = claro ? LUNA : SOL;
    b.setAttribute("aria-label", claro ? "Pasar a modo oscuro" : "Pasar a modo claro");
    b.title = claro ? "Modo oscuro" : "Modo claro";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = claro ? "#f4f5f9" : "#050507";
  }

  function poner(tema) {
    if (tema === "claro") html.dataset.tema = "claro"; else delete html.dataset.tema;
    try { localStorage.setItem(LS, tema); } catch (e) { /* sin almacenamiento */ }
    pintarBoton();
    window.dispatchEvent(new CustomEvent("learn:tema", { detail: { tema } }));
  }

  const b = document.getElementById("btn-tema");
  if (b) b.addEventListener("click", () => poner(actual() === "claro" ? "oscuro" : "claro"));
  pintarBoton();

  window.LearnTema = { actual, poner };
})();
