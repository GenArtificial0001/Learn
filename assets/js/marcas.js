/* Learn: nombres (id y clases) para señalar cualquier parte de la web.
 *
 * Los grupos y elementos principales tienen id y clases fijos en el código (index.html y app.js);
 * la lista está en docs/ids-y-clases.md. Este archivo hace dos cosas:
 *
 * 1. Nombres automáticos. Todo grupo o elemento importante de la página que no tenga id fijo
 *    recibe uno, armado así:  <sección>-<tipo>-<n>
 *      sección = el id del grupo con nombre fijo más cercano que lo contiene, o, si no hay, el título
 *                (h2) bajo el que está, pasado a minúsculas y con guiones; antes del primer h2, "cabecera"
 *      tipo    = tarjeta, boton, enlace-boton, titulo, lista, tabla, datos, desplegable, grafico,
 *                campo, selector, grilla, botones, seccion, articulo, navegacion, figura
 *      n       = el orden de ese tipo dentro de la sección (1, 2, 3…)
 *    Ejemplo: en Progreso, la segunda tarjeta bajo el título "Tu avance por curso" es
 *    #tu-avance-por-curso-tarjeta-2. Esos nombres llevan data-id-auto: dependen del texto del título y del
 *    orden, así que si cambia el contenido pueden cambiar. Los fijos no cambian.
 *
 * 2. Modo ids. Abrí cualquier página con ?ids al final de la dirección (por ejemplo
 *    https://genartificial0001.github.io/Learn/doctorado/?ids). Al pasar el mouse (o tocar, en el celular)
 *    cada elemento se marca y muestra su id y sus clases; con un clic se copia la referencia. Queda
 *    prendido mientras navegás; ?ids=0 lo apaga. No cambia nada más de la página.
 */
(function () {
  "use strict";

  // qué cuenta como "grupo o elemento importante" y cómo se llama su tipo
  const TIPOS = [
    [".card", "tarjeta"],
    ["a.btn", "enlace-boton"],
    ["button, .btn", "boton"],
    ["h1, h2, h3, h4", "titulo"],
    ["ul, ol", "lista"],
    ["table", "tabla"],
    ["dl", "datos"],
    ["details", "desplegable"],
    ["canvas", "grafico"],
    ["input, textarea", "campo"],
    ["select", "selector"],
    [".grid", "grilla"],
    [".btn-row", "botones"],
    ["section", "seccion"],
    ["article", "articulo"],
    ["nav", "navegacion"],
    [".figura, figure", "figura"],
  ];
  const SELECTOR = TIPOS.map((t) => t[0]).join(", ");
  // adentro de estos no se nombra nada: son dibujos, fórmulas o piezas internas de otras bibliotecas
  const SALTEAR = "svg, .mermaid, .katex, .chart-box, .lista-lecciones li, .pm-temas li";

  const slug = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[0-9]+/g, " ").replace(/[^a-z]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "") || "seccion";
  // el texto de un título sin contadores ni chips ("Bloque A: Fundamentos 12/30" → "bloque-a-fundamentos")
  const textoTitulo = (h) => {
    const c = h.cloneNode(true);
    c.querySelectorAll(".muted, .small, .chip, button, svg").forEach((x) => x.remove());
    return c.textContent;
  };
  const tipoDe = (el) => (TIPOS.find((t) => el.matches(t[0])) || [null, "elemento"])[1];

  function nombrar(raiz, prefijoRaiz) {
    if (!raiz) return;
    // se nombra todo de nuevo en cada pasada, así el mismo contenido da siempre los mismos nombres
    raiz.querySelectorAll("[data-id-auto]").forEach((x) => { x.removeAttribute("id"); delete x.dataset.idAuto; });
    const usados = new Set([...document.querySelectorAll("[id]")].map((x) => x.id));
    const cuenta = new Map();
    const unico = (base) => { let n = 2, id = base; while (usados.has(id)) id = base + "-" + n++; usados.add(id); return id; };
    let seccion = prefijoRaiz || "cabecera";
    for (const el of raiz.querySelectorAll(SELECTOR)) {
      if (el.closest(SALTEAR)) continue;
      // el grupo con nombre fijo más cercano que lo contiene (si hay)
      const p = el.parentElement && el.parentElement.closest("[id]");
      const fijo = p && p !== raiz && raiz.contains(p) ? p : null;
      if (el.tagName === "H2" && !fijo) {
        // cada h2 suelto abre una sección nueva, con el nombre de su texto
        if (!el.id) { el.id = unico(slug(textoTitulo(el))); el.dataset.idAuto = ""; }
        seccion = el.id;
        continue;
      }
      if (el.id) continue;
      const sec = fijo ? fijo.id : seccion;
      const tipo = tipoDe(el);
      const k = sec + "|" + tipo;
      const n = (cuenta.get(k) || 0) + 1;
      cuenta.set(k, n);
      el.id = unico(`${sec}-${tipo}-${n}`);
      el.dataset.idAuto = "";
    }
  }

  // la página (main#app) cambia sin recargar: se nombra cada vez que termina de dibujarse algo nuevo
  const app = document.getElementById("app");
  // espera a que la página se quede quieta un momento (o como mucho 1,5 s, por las animaciones que no paran)
  let espera = null, primera = 0;
  const pasada = () => {
    espera = null; primera = 0;
    nombrar(app);
    const as = document.querySelector(".asis-panel");
    if (as) { if (!as.id) as.id = "asistente-panel"; nombrar(as, "asistente-panel"); }
  };
  const programar = () => {
    const ahora = Date.now();
    if (!primera) primera = ahora;
    clearTimeout(espera);
    espera = setTimeout(pasada, ahora - primera > 1500 ? 0 : 250);
  };
  if (app && window.MutationObserver) new MutationObserver(programar).observe(app, { childList: true, subtree: true });
  window.addEventListener("learn:ruta", programar);
  document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest(".asis-boton")) programar(); });
  programar();

  // ---------- modo ids: ?ids muestra el nombre de lo que señalás ----------
  const LS = "learn.modoIds";
  const q = new URLSearchParams(location.search);
  try {
    if (q.has("ids")) sessionStorage.setItem(LS, q.get("ids") === "0" ? "" : "1");
  } catch (e) { /* sin almacenamiento */ }
  let activo = false;
  try { activo = sessionStorage.getItem(LS) === "1"; } catch (e) { activo = q.has("ids") && q.get("ids") !== "0"; }
  if (!activo) return;

  document.documentElement.classList.add("modo-ids");
  const cartel = document.createElement("div");
  cartel.className = "ids-cartel no-voz";
  cartel.id = "ids-cartel";
  cartel.setAttribute("role", "status");
  cartel.hidden = true;
  const barra = document.createElement("div");
  barra.className = "ids-barra no-voz";
  barra.id = "ids-barra";
  barra.innerHTML = 'Modo ids: pasá el mouse o tocá algo para ver su nombre; clic para copiarlo. <a href="?ids=0" id="ids-apagar">Apagar</a>';
  document.body.append(cartel, barra);

  // el nombre que conviene usar para señalar: el id del elemento o, si no tiene, el del grupo que lo contiene + sus clases
  const clasesDe = (el) => [...el.classList].filter((c) => c !== "ids-marca").map((c) => "." + c).join("");
  function referencia(el) {
    if (el.id) return "#" + el.id + clasesDe(el);
    const con = el.parentElement && el.parentElement.closest("[id]");
    return (con ? "#" + con.id + " " : "") + el.tagName.toLowerCase() + clasesDe(el);
  }
  function objetivo(t) {
    if (!t || !t.closest || t.closest("#ids-cartel, #ids-barra")) return null;
    // el elemento más chico que tenga id o clase propia
    let el = t.closest("svg") ? t.closest("svg").parentElement : t;
    while (el && el !== document.body && !el.id && !el.classList.length) el = el.parentElement;
    return el && el !== document.body && el !== document.documentElement ? el : null;
  }
  let marcado = null;
  function mostrar(el, x, y) {
    if (marcado) marcado.classList.remove("ids-marca");
    marcado = el;
    if (!el) { cartel.hidden = true; return; }
    el.classList.add("ids-marca");
    const ref = referencia(el);
    cartel.textContent = ref + (el.hasAttribute("data-id-auto") ? "  (automático)" : "");
    cartel.hidden = false;
    const w = cartel.offsetWidth, h = cartel.offsetHeight;
    cartel.style.left = Math.max(4, Math.min(x + 14, window.innerWidth - w - 4)) + "px";
    cartel.style.top = Math.max(4, y + 18 + h > window.innerHeight ? y - h - 10 : y + 18) + "px";
  }
  document.addEventListener("pointerover", (e) => mostrar(objetivo(e.target), e.clientX, e.clientY));
  document.addEventListener("pointermove", (e) => { if (marcado && !cartel.hidden) mostrar(marcado, e.clientX, e.clientY); });
  document.addEventListener("click", (e) => {
    const el = objetivo(e.target);
    if (!el || !e.altKey && !e.shiftKey && el.closest("a, button, summary, input, select, label")) return; // los enlaces y botones siguen andando; con Alt o Shift se copia
    const ref = referencia(el);
    if (navigator.clipboard) navigator.clipboard.writeText(ref).then(() => { cartel.textContent = ref + "  · copiado"; }).catch(() => {});
    if (e.altKey || e.shiftKey) { e.preventDefault(); e.stopPropagation(); }
  }, true);
})();
