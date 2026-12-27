// Pruebas del orden y los aportes del Programa Completo con los datos reales, sin navegador.
// node tools/probar_programa_completo.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const R = path.join(__dirname, "..");
const J = (f) => JSON.parse(fs.readFileSync(path.join(R, "data", f), "utf8"));
const d = { temario: J("temario.json"), indice: J("lecciones/indice.json"), carreras: J("carreras.json"), practica: J("practica.json") };
const escuela = J("escuela.json");
const src = fs.readFileSync(path.join(R, "assets/js/app.js"), "utf8");
const extraer = (nombre) => {
  const i = src.indexOf("  function " + nombre + "(");
  assert(i >= 0, nombre);
  const fin = src.indexOf("\n  }", i);
  return src.slice(i, fin + 4);
};
const linea = (re) => src.match(re)[0];
let est = {}, avance = { cursos: {}, ultima: null };
const ctx = {
  leer: () => est, avanceDe: () => avance, LS_ESTUDIADAS: "learn.estudiadas",
  AV: require(path.join(R, "assets/js/avance.js"))
};
vm.createContext(ctx);
vm.runInContext([
  linea(/const esc = \(s\) =>.*\n/), linea(/const leccionesMateria = .*\n/),
  ...["leccionesPublicadas","idsProgramaCompleto","ordenProgramaCompleto","siguienteLearn","botonesLearn","fuentesProgramaCompleto"].map(n => n === "leccionesPublicadas" ? linea(/function leccionesPublicadas\(indice\) \{.*\}/) : extraer(n))
].join("\n"), ctx);
const ids = Array.from(ctx.idsProgramaCompleto(d.temario));
const orden = Array.from(ctx.ordenProgramaCompleto(d));
const publicadas = new Set(d.indice.lecciones.map(l => l.id));
const referencias = d.temario.bloques.flatMap(b => b.modulos.flatMap(m => m.lecciones.map(l => l.id)));
assert.equal(ids.length, referencias.length, "Hay referencias duplicadas en el temario");
const planes = escuela.carreras.flatMap(c => c.modulos.flatMap(m => m.estudialo || [m.leccion]));
const basico = d.carreras.modulos.flatMap(m => m.lecciones.map(l => l.id));
for (const id of [...planes, ...basico]) assert(ids.includes(id), "Falta integrar " + id);
assert.deepEqual(orden.map(l => l.id), ids.filter(id => publicadas.has(id)));
for (const prefijo of ["L-", "C-", "E-", "P-", "N-"]) assert(orden.some(l => l.id.startsWith(prefijo)), prefijo);
assert.equal(ctx.siguienteLearn(d).id, orden[0].id);
est[orden[0].id] = true;
assert.equal(ctx.siguienteLearn(d).id, orden[1].id);
avance.cursos["temario-a"] = { id: orden[5].id, t: 20 };
assert.equal(ctx.siguienteLearn(d).id, orden[5].id);
assert(ctx.botonesLearn(d).includes(orden[5].id));
est = Object.fromEntries(orden.map(l => [l.id, true]));
assert.equal(ctx.siguienteLearn(d), null);
const html = ctx.fuentesProgramaCompleto(d, escuela);
for (const esc of d.carreras.escalones) assert(html.includes('href="#/' + esc.id + '"'));
assert(html.includes('href="#/practica"') && html.includes('href="#/carreras-universitarias"'));
const empresas = new Set(d.practica.rutas.flatMap(r => r.lecciones.map(l => l.id)));
assert(html.includes([...empresas].filter(id => ids.includes(id)).length + ' de ' + empresas.size + ' lecciones vinculadas'));
assert.equal((html.match(/class="card fuente-programa"/g)||[]).length, d.carreras.escalones.length + 2);
console.log("OK: programa completo, orden curricular, avance y fuentes (sin duplicar ids)");
