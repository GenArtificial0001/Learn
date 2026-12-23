/* Learn: cada sección tiene su propia página y su propia dirección.
 *
 *   Inicio            ./                      Temario        temario/
 *   Aprendé a usar    practica/  (?ruta=…)    Carrera AI Eng. carreras/ (?modulo=…)
 *   Novedades         novedades/              Progreso       progreso/
 *   Diccionario       diccionario/ (?termino=…)  Fuentes     fuentes/
 *   Cambios           cambios/                Acerca         acerca/
 *   Una lección       leccion/?id=L-001
 *   Un programa       programa/?id=coderhouse-ai-engineering (sus módulos y las lecciones C-)
 *   Certificación     certificacion/ (?curso=temario-a)   Verificar   verificar/ (?codigo=LRN-…)
 *   «Estudiá en Learn los programas de», un escalón por carpeta: doctorado/ maestrias/ posgrados/ universitario/
 *                     terciario/ certificaciones/ cursos/ (los programas de cada uno salen de data/carreras.json, campo escalon)
 *
 * Cada carpeta tiene su index.html (los arma tools/paginas.py a partir del index.html de la raíz).
 * Por dentro la web sigue nombrando cada página como antes ("#/temario", "#/leccion/L-001"):
 * Rutas.url() pasa ese nombre a la dirección real y Rutas.actual() hace lo contrario.
 * Al tocar un enlace de Learn la página cambia sin recargar (así la voz sigue sonando y el menú
 * queda igual), pero la barra de direcciones muestra la dirección propia de la sección.
 * Los enlaces viejos con # (por ejemplo .../Learn/#/leccion/L-001) se pasan solos a la dirección nueva.
 */
(function () {
  "use strict";

  // nombre interno → carpeta, y el parámetro que lleva (si lleva)
  const SECCIONES = {
    temario: { dir: "temario", param: "modulo" },
    "carreras-universitarias": { dir: "carreras-universitarias" },
    practica: { dir: "practica", param: "ruta" },
    carreras: { dir: "carreras", param: "modulo" },
    programa: { dir: "programa", param: "id" },
    leccion: { dir: "leccion", param: "id" },
    noticias: { dir: "novedades" },
    progreso: { dir: "progreso" },
    diccionario: { dir: "diccionario", param: "termino" },
    glosario: { dir: "diccionario", param: "termino" },
    fuentes: { dir: "fuentes" },
    cambios: { dir: "cambios" },
    acerca: { dir: "acerca" },
    certificacion: { dir: "certificacion", param: "curso" },
    verificar: { dir: "verificar", param: "codigo" },
    // Estudiá en Learn: las carreras propias armadas con lecciones de Learn (data/escuela.json)
    "ciclo-basico": { dir: "ciclo-basico" },
    "ciencia-de-datos": { dir: "ciencia-de-datos" },
    // «Estudiá en Learn los programas de»: un escalón por carpeta, del más alto al más corto
    doctorado: { dir: "doctorado" },
    maestrias: { dir: "maestrias" },
    posgrados: { dir: "posgrados" },
    universitario: { dir: "universitario" },
    terciario: { dir: "terciario" },
    certificaciones: { dir: "certificaciones" },
    cursos: { dir: "cursos" },
  };
  const PORDIR = {};
  Object.keys(SECCIONES).forEach((k) => { if (!PORDIR[SECCIONES[k].dir]) PORDIR[SECCIONES[k].dir] = k; });

  // la raíz de la web (…/Learn/): la fija el <base> de cada página
  const raiz = new URL(".", document.baseURI).href;
  const rutaRaiz = new URL(raiz).pathname;

  // "#/leccion/L-001" → "https://…/Learn/leccion/?id=L-001"
  function url(h) {
    const limpio = String(h || "").replace(/^#?\/?/, "");
    const [sec, ...resto] = limpio.split("/");
    const param = resto.join("/");
    const s = SECCIONES[sec];
    if (!sec || !s) return raiz;
    let u = raiz + s.dir + "/";
    if (param && s.param) u += "?" + s.param + "=" + encodeURIComponent(decodeURIComponent(param));
    return u;
  }

  // dirección actual → "#/leccion/L-001"
  function deDireccion(loc) {
    const l = loc || location;
    let p = l.pathname;
    if (p.startsWith(rutaRaiz)) p = p.slice(rutaRaiz.length);
    p = p.replace(/index\.html$/, "").replace(/\/+$/, "");
    const dir = p.split("/")[0];
    const sec = PORDIR[dir];
    if (!sec) return "#/";
    const s = SECCIONES[sec];
    const valor = s.param ? new URLSearchParams(l.search).get(s.param) : null;
    return "#/" + sec + (valor ? "/" + encodeURIComponent(valor) : "");
  }

  // dirección vieja con # (…/Learn/#/temario): se reemplaza por la nueva sin recargar
  function pasarHashViejo() {
    if (/^#\/?/.test(location.hash) && location.hash.length > 1 && /^#\//.test(location.hash)) {
      history.replaceState(history.state, "", url(location.hash));
      return true;
    }
    return false;
  }
  pasarHashViejo();

  function actual() { return deDireccion(location); }

  // ir a otra página de Learn sin recargar; app.js escucha "learn:ruta" y la dibuja
  function ir(h, opc) {
    const destino = url(h);
    if (opc && opc.reemplazar) history.replaceState(null, "", destino);
    else if (destino !== location.href) history.pushState(null, "", destino);
    window.dispatchEvent(new CustomEvent("learn:ruta"));
  }

  // los enlaces que la web escribe como "#/…" pasan a su dirección real (para abrir en otra pestaña o compartir)
  function arreglarEnlace(a) {
    const h = a.getAttribute("href");
    if (!h || h.charAt(0) !== "#" || h.charAt(1) !== "/") return;
    a.dataset.ruta = h;
    a.setAttribute("href", url(h));
  }
  function arreglarEnlaces(raizNodo) {
    if (!raizNodo) return;
    if (raizNodo.nodeType !== 1) return;
    if (raizNodo.tagName === "A") arreglarEnlace(raizNodo);
    raizNodo.querySelectorAll && raizNodo.querySelectorAll('a[href^="#/"]').forEach(arreglarEnlace);
  }
  function vigilar() {
    arreglarEnlaces(document.body);
    if (!window.MutationObserver) return;
    new MutationObserver((cambios) => {
      for (const c of cambios) {
        if (c.type === "attributes") arreglarEnlace(c.target);
        else c.addedNodes.forEach(arreglarEnlaces);
      }
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
  }
  if (document.body) vigilar(); else document.addEventListener("DOMContentLoaded", vigilar);

  // un toque en un enlace de Learn cambia de página sin recargar
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    let destino;
    try { destino = new URL(a.href, location.href); } catch (err) { return; }
    if (destino.origin !== location.origin || !destino.pathname.startsWith(rutaRaiz)) return;
    if (/\.[a-z0-9]+$/i.test(destino.pathname) && !/index\.html$/.test(destino.pathname)) return; // un archivo (json, mp3…)
    const h = deDireccion(destino);
    if (h === "#/" && destino.pathname.replace(/index\.html$/, "") !== rutaRaiz) return; // no es una página de Learn
    e.preventDefault();
    ir(h);
  });

  // si alguien cambia el # a mano a una dirección vieja
  window.addEventListener("hashchange", () => { if (pasarHashViejo()) window.dispatchEvent(new CustomEvent("learn:ruta")); });

  window.Rutas = { url, actual, ir, raiz, deDireccion, secciones: SECCIONES };
})();
