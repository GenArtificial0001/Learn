// Saca, con el mismo código de la web (app.js + voz.js), el texto que se lee de cada lección y novedad.
// Uso: node tools/audio/segmentos.js > /tmp/segmentos.json   (desde la raíz del repo)
// Sale: { items: [ { clave, tipo, titulo, archivo, huella, segmentos: [ { texto, pausa } ] } ] }
// "huella" es la misma que calcula la web: si el texto cambia, el audio se vuelve a grabar.
"use strict";
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const RAIZ = path.resolve(__dirname, "..", "..");
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8")
  .replace(/<script[^>]*src="[^"]*"[^>]*><\/script>/g, "")
  .replace(/<link[^>]*>/g, "");
const dom = new JSDOM(html, { runScripts: "outside-only", url: "https://learn.local/", pretendToBeVisual: true });
const w = dom.window;
const errores = [];
w.addEventListener("error", (e) => errores.push(e.message));
// datos del repo en vez de la red
w.fetch = async (u) => {
  const p = path.join(RAIZ, String(u).replace(/^https:\/\/learn\.local\//, "").split("?")[0]);
  const ok = p.startsWith(RAIZ) && fs.existsSync(p);
  return { ok, status: ok ? 200 : 404, json: async () => JSON.parse(fs.readFileSync(p, "utf8")), text: async () => fs.readFileSync(p, "utf8") };
};
// lo que la web carga de internet y no hace falta para el texto
w.marked = require("marked").marked;
w.katex = { render(t, el) { el.textContent = t; } };
w.mermaid = { initialize() {}, run: async () => {} };
w.Chart = Object.assign(function () { return { destroy() {}, update() {} }; }, { defaults: { font: {}, plugins: {} } });
w.matchMedia = () => ({ matches: false, addEventListener() {} });
w.scrollTo = () => {};
w.alert = () => {};
w.HTMLElement.prototype.scrollIntoView = function () {};
const nada = new Proxy(function () {}, { get: () => nada, apply: () => nada, set: () => true });
w.HTMLCanvasElement.prototype.getContext = () => nada;
w.Audio = undefined; // sin audio: solo interesa el texto
for (const f of ["iconos.js", "diagramas.js", "codigo.js", "sesion.js", "widgets.js", "voz.js", "app.js"]) w.eval(fs.readFileSync(path.join(RAIZ, "assets/js", f), "utf8"));

const espera = (ms) => new Promise((r) => setTimeout(r, ms));
async function ir(hash, listo) {
  w.location.hash = hash;
  for (let k = 0; k < 100; k++) { await espera(30); if (listo()) { await espera(60); return true; } }
  return false;
}
const pausaDe = (el) => (/^H[1-3]$/.test(el.tagName) ? 0.8 : 0.45); // un respiro más largo después de un título

(async () => {
  const leer = (p) => JSON.parse(fs.readFileSync(path.join(RAIZ, p), "utf8"));
  const indice = leer("data/lecciones/indice.json");
  const noticias = leer("data/noticias.json").noticias || [];
  const items = [];
  await espera(200);
  for (const l of (indice.lecciones || []).slice().sort((a, b) => a.orden - b.orden)) {
    const ok = await ir("#/leccion/" + l.id, () => {
      const a = w.document.querySelector("article.leccion");
      return a && a.querySelector("h1") && a.querySelector("h1").textContent === l.titulo && w.document.getElementById("bloques-l").children.length > 0;
    });
    if (!ok) { console.error("No se pudo mostrar la lección", l.id); process.exitCode = 1; continue; }
    const segs = w.Voz.segmentosDe(w.document.querySelector("article.leccion"));
    items.push({ clave: l.id, tipo: "leccion", titulo: l.titulo, archivo: `audio/lecciones/${l.id}.mp3`, huella: w.Voz.huella(segs), segmentos: segs.map((s) => ({ texto: s.texto, pausa: pausaDe(s.el) })) });
  }
  const ok = await ir("#/noticias", () => w.document.querySelectorAll("#lista-noticias .noticia").length > 0);
  if (!ok && noticias.length) { console.error("No se pudo mostrar la página de novedades"); process.exitCode = 1; }
  for (const card of w.document.querySelectorAll("#lista-noticias .noticia")) {
    const id = card.dataset.id;
    if (!id || !/^[A-Za-z0-9._-]+$/.test(id)) { console.error("Novedad sin id válido:", id); continue; }
    const segs = w.Voz.segmentosDe(card);
    items.push({ clave: "noticia:" + id, tipo: "noticia", titulo: card.querySelector("h3").textContent, archivo: `audio/noticias/${id}.mp3`, huella: w.Voz.huella(segs), segmentos: segs.map((s) => ({ texto: s.texto, pausa: pausaDe(s.el) })) });
  }
  if (errores.length) { console.error("Errores de la página:", errores.join(" | ")); process.exitCode = 1; }
  process.stdout.write(JSON.stringify({ items }, null, 1));
  setTimeout(() => process.exit(), 50);
})();
