// Pruebas de assets/js/avance.js y de las funciones de app.js que lo usan (extraídas del código real y corridas en un sandbox).
// Uso: node tools/probar_avance.js   (no necesita navegador ni paquetes; ver docs/specs/progreso-en-navegador.md)
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const R = process.argv[2] || path.join(__dirname, "..");
const AV = require(path.join(R, "assets/js/avance.js"));
const J = (f) => JSON.parse(fs.readFileSync(path.join(R, "data", f), "utf8"));
const temario = J("temario.json"), carreras = J("carreras.json"), practica = J("practica.json"), indice = J("lecciones/indice.json");
const d = { temario, carreras, practica, indice };
let ok = 0; const prueba = (n, fn) => { fn(); ok++; console.log("ok  " + n); };

// --- almacenamiento falso (como localStorage)
const memoria = (ini = {}) => { const m = new Map(Object.entries(ini)); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), _m: m }; };

// --- extraer funciones de app.js por nombre (llaves balanceadas)
const src = fs.readFileSync(path.join(R, "assets/js/app.js"), "utf8");
function extraer(nombre) {
  let i = src.indexOf("function " + nombre + "(");
  if (i < 0) throw new Error("no está " + nombre);
  if (src.slice(i - 6, i) === "async ") i -= 6;
  let j = src.indexOf("{", src.indexOf(")", i)), prof = 0;
  for (let k = j; k < src.length; k++) { if (src[k] === "{") prof++; else if (src[k] === "}") { prof--; if (!prof) return src.slice(i, k + 1); } }
}
const linea = (re) => { const m = src.match(re); if (!m) throw new Error("no está " + re); return m[0]; };
function sandbox(almacen) {
  const ctx = { window: { LearnAvance: AV, localStorage: almacen }, localStorage: almacen, console, Map, Set, Math, JSON, Date, Number, String, Object, Array };
  vm.createContext(ctx);
  const codigo = [
    linea(/const AV = window\.LearnAvance;/), linea(/const LS_AVANCE = AV\.CLAVE;/),
    'const LS_ESTUDIADAS = "learn.estudiadas", LS_QUIZ = "learn.quiz";',
    linea(/const esc = \(s\) =>.*\n/), linea(/const leer = \(k\) =>.*\n/), linea(/const guardar = \(k, v\) =>.*\n/),
    linea(/const pesos = \(n\) =>.*\n/), linea(/const pctRedondo = AV\.pctRedondo;/), linea(/const pctTexto = \(p\) =>.*\n/),
    linea(/const almacen = .*\n/), linea(/const publicadasDe = .*\n/), "let avanceMigrado = false;",
    linea(/const esFilaPrograma = .*\n/), linea(/const textoUnidades = .*\n/),
    ...["leccionesPublicadas", "avanceCurso", "costoProgramas", "cursosCertificables", "avanceDe", "registrarApertura", "desgloseAvance", "textoAhorro", "lecturaTexto", "enlaceContinuar", "bloqueAvance", "tarjetaContinuar", "tarjetaPorCurso"].map(extraer),
    "this.api = { avanceCurso, costoProgramas, cursosCertificables, avanceDe, registrarApertura, desgloseAvance, bloqueAvance, enlaceContinuar, tarjetaContinuar, tarjetaPorCurso, pctRedondo };",
  ].join("\n");
  vm.runInContext(codigo, ctx);
  return ctx.api;
}

const pubIds = indice.lecciones.map((l) => l.id);
const azar = (semilla) => { let s = semilla; return () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648); };

prueba("pctRedondo igual que antes", () => {
  const viejo = (pct) => { const p = Math.min(100, Math.max(0, pct)); return p > 0 && p < 10 ? Math.round(p * 10) / 10 : Math.round(p); };
  for (let x = -5; x <= 105; x += 0.037) assert.strictEqual(AV.pctRedondo(x), viejo(x));
});

prueba("repartir: suma exacta y proporcional", () => {
  const r = azar(7);
  for (let n = 0; n < 500; n++) {
    const pesos = Array.from({ length: 1 + Math.floor(r() * 6) }, () => Math.floor(r() * 50));
    const T = Math.floor(r() * 1e9);
    const p = AV.repartir(T, pesos), s = pesos.reduce((a, b) => a + b, 0);
    assert.strictEqual(p.reduce((a, b) => a + b, 0), s ? T : 0);
    p.forEach((x, i) => { assert(Number.isInteger(x)); if (s) assert(Math.abs(x - (T * pesos[i]) / s) < 1); });
  }
});

prueba("desglose: total = barra de abajo y suma de cursos = total (2000 casos al azar)", () => {
  const api = sandbox(memoria());
  const costo = api.costoProgramas(carreras);
  const r = azar(42);
  for (let n = 0; n < 2000; n++) {
    const est = {}, frac = r() * (n % 3 === 0 ? 0.05 : 1);
    pubIds.forEach((id) => { if (r() < frac) est[id] = "2026-12-1" + Math.floor(r() * 7); });
    const alm = memoria({ "learn.estudiadas": JSON.stringify(est) });
    const a = sandbox(alm);
    const des = a.desgloseAvance(d);
    const barra = a.avanceCurso(temario, practica, carreras);
    const pr = a.pctRedondo(barra.pct);
    assert.strictEqual(des.total.hechas, barra.hechas); assert.strictEqual(des.total.total, barra.total);
    assert.strictEqual(des.total.pr, pr);
    assert.strictEqual(des.total.ahorro, Math.round(costo.neto * pr / 100)); // lo que muestra pesos(ahorro) en la barra
    assert.strictEqual(des.propios.reduce((s, f) => s + f.ahorro, 0), des.total.ahorro);
    des.propios.forEach((f) => assert(f.hechas <= f.total));
    // programas: ahorro = precio en pesos × pr del programa
    des.programas.forEach((f) => {
      const p = carreras.programas.find((x) => x.id === f.id);
      const ars = AV.precioPesos(p.costo, carreras.cotizacion);
      assert.strictEqual(f.ahorro, ars === null ? 0 : Math.round(ars * (costo.neto / costo.total) * f.pr / 100));
      assert.strictEqual(f.total, (p.modulos || []).length);
    });
    assert.strictEqual(des.progSuma.ahorro, des.programas.reduce((s, f) => s + f.ahorro, 0));
  }
});

prueba("desglose: todo estudiado = 100 % y ahorro = neto; programas suman su valor", () => {
  const est = Object.fromEntries(pubIds.map((id) => [id, "2026-12-17"]));
  const a = sandbox(memoria({ "learn.estudiadas": JSON.stringify(est) }));
  const des = a.desgloseAvance(d), costo = a.costoProgramas(carreras);
  // el temario, la carrera y la práctica están completos: 100 %
  assert.strictEqual(des.total.pr, 100); assert.strictEqual(des.total.ahorro, Math.round(costo.neto));
  const completos = des.programas.filter((f) => !f.pendientes);
  completos.forEach((f) => assert.strictEqual(f.pr, 100));
  const sumaCompletos = completos.reduce((s, f) => s + f.ahorro, 0);
  const valorCompletos = completos.reduce((s, f) => s + f.valor, 0);
  assert(Math.abs(sumaCompletos - valorCompletos) <= completos.length);
  console.log("    total programas al 100 %:", des.progSuma.ahorro, "de", des.progSuma.valor, "· neto del contador:", Math.round(costo.neto));
});

prueba("precio de Learn > 0: se reparte proporcional en los programas", () => {
  const C2 = JSON.parse(JSON.stringify(carreras)); C2.precio_learn = { monto: 1000000, moneda: "ARS" };
  const est = Object.fromEntries(pubIds.map((id) => [id, "2026-12-17"]));
  const a = sandbox(memoria({ "learn.estudiadas": JSON.stringify(est) }));
  const des = a.desgloseAvance({ temario, practica, indice, carreras: C2 });
  const costo = a.costoProgramas(C2);
  assert.strictEqual(des.total.ahorro, Math.round(costo.neto));
  assert(Math.abs(des.progSuma.valor - costo.neto) <= 1, des.progSuma.valor + " vs " + costo.neto);
});

prueba("migración desde learn.estudiadas (sin tocar claves viejas)", () => {
  const est = { "L-001": "2026-12-10", "L-002": "2026-12-12", "E-001": "2026-12-15", "P-001": "2026-12-11" };
  const viejas = { "learn.estudiadas": JSON.stringify(est), "learn.quiz": JSON.stringify({ "L-001": { aciertos: 3, total: 4, fecha: "2026-12-10" } }), "learn.examenes": "{}", "learn.certificados": "{}" };
  const alm = memoria(viejas);
  const a = sandbox(alm);
  const av = a.avanceDe(d);
  for (const [k, v] of Object.entries(viejas)) assert.strictEqual(alm.getItem(k), v, "cambió " + k);
  const guardado = JSON.parse(alm.getItem("learn.avance"));
  assert.strictEqual(guardado.v, 1);
  const cs = a.cursosCertificables(d);
  const cA = cs.find((c) => c.lecciones.includes("L-002"));
  const idxL2 = cA.lecciones.indexOf("L-002");
  const sig = cA.lecciones.slice(idxL2 + 1).find((id) => !est[id] && pubIds.includes(id));
  assert.strictEqual(guardado.cursos[cA.id].id, sig);
  assert.strictEqual(guardado.ultima.id, guardado.cursos.carrera.id, "la última en general es la del curso con fecha más nueva (carrera, 15/12)");
  assert.deepStrictEqual(Object.keys(guardado.lecturas), []);
  // segunda vez: no migra de nuevo
  alm.setItem("learn.estudiadas", JSON.stringify({}));
  const a2 = sandbox(alm);
  assert.strictEqual(JSON.stringify(a2.avanceDe(d)), JSON.stringify(AV.normalizar(guardado)));
  // sin nada estudiado: no escribe
  const alm3 = memoria(); sandbox(alm3).avanceDe(d); assert.strictEqual(alm3.getItem("learn.avance"), null);
});

prueba("apertura, lecturas con límite, datos rotos y borrar", () => {
  const alm = memoria();
  const a = sandbox(alm);
  a.registrarApertura(d, "C-0101"); a.registrarApertura(d, "L-005");
  let g = JSON.parse(alm.getItem("learn.avance"));
  assert.strictEqual(g.ultima.id, "L-005");
  assert.strictEqual(g.cursos["coderhouse-ai-engineering"].id, "C-0101");
  const cA = a.cursosCertificables(d).find((c) => c.lecciones.includes("L-005"));
  assert.strictEqual(g.cursos[cA.id].id, "L-005");
  let av = AV.leer(alm);
  for (let i = 0; i < 100; i++) AV.registrarLectura(av, "L-" + String(i).padStart(3, "0"), { y: i * 10, p: i / 100, w: 400 }, 1000 + i);
  AV.guardar(alm, av);
  av = AV.leer(alm);
  assert.strictEqual(Object.keys(av.lecturas).length, AV.MAX_LECTURAS);
  assert(av.lecturas["L-099"] && !av.lecturas["L-000"], "se quedan las más nuevas");
  // datos rotos
  alm.setItem("learn.avance", "{no es json"); assert.deepStrictEqual(AV.leer(alm), AV.vacio());
  alm.setItem("learn.avance", JSON.stringify({ v: 1, ultima: 5, cursos: { x: { id: 3 } }, lecturas: { "L-1": { y: "a" } }, futuro: 1 }));
  const n = AV.leer(alm); assert.strictEqual(n.ultima, null); assert.deepStrictEqual(n.cursos, {}); assert.deepStrictEqual(n.lecturas, {}); assert.strictEqual(n.futuro, 1);
  AV.borrar(alm); assert.strictEqual(alm.getItem("learn.avance"), null);
});

prueba("lección despublicada: Continuar no la ofrece", () => {
  const a = AV.vacio(); AV.registrarApertura(a, "L-999", "temario-a", 1);
  assert.strictEqual(AV.continuarCurso(a, "temario-a", new Set(pubIds)), null);
  assert.strictEqual(AV.continuarGeneral(a, new Set(pubIds)), null);
});

prueba("HTML: portada, bloque de curso y tarjeta de Progreso", () => {
  const est = { "L-001": "2026-12-10", "C-0101": "2026-12-11", "C-0501": "2026-12-11" };
  const alm = memoria({ "learn.estudiadas": JSON.stringify(est) });
  const a = sandbox(alm);
  a.avanceDe(d);
  a.registrarApertura(d, "L-002");
  const av = AV.leer(alm); AV.registrarLectura(av, "L-002", { y: 900, p: 0.43, w: 390 }, Date.now()); AV.guardar(alm, av);
  const html = a.tarjetaContinuar(d);
  assert(/Continuar donde quedaste/.test(html) && /L-002/.test(html) && /Ibas por el 43 %/.test(html), html);
  const des = a.desgloseAvance(d);
  const b = a.bloqueAvance(des.porId.get("temario-a"), a.enlaceContinuar(d, AV.leer(alm), "temario-a"));
  assert(/Tu avance: <b>/.test(b) && /lecciones estudiadas/.test(b) && /Tu parte del Dinero ahorrado/.test(b) && /ibas por el 43 %/.test(b), b);
  const bp = a.bloqueAvance(des.porId.get("coderhouse-ai-engineering"), "");
  assert(/módulos estudiados/.test(bp) && /Ahorro en este programa/.test(bp), bp);
  const be = a.bloqueAvance(des.porId.get("digital-house-ia-en-programacion"), "");
  assert(/precio estimado/.test(be) && !/\$/.test(be), "no muestra el estimado: " + be);
  const t = a.tarjetaPorCurso(d, a.costoProgramas(carreras));
  assert(/Progreso final/.test(t) && /Todos los programas/.test(t) && /Programas con precio estimado \(1 empezado\)/.test(t), t);
  if (process.env.MUESTRA) fs.writeFileSync(process.env.MUESTRA, `<meta charset="utf-8">${html}<hr>${b}<hr>${bp}<hr>${be}<hr>${t}`);
});

console.log(`\n${ok} pruebas OK`);
