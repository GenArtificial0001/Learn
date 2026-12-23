/* Learn · avance por curso, "Continuar donde quedaste" y ahorro desglosado (ver docs/specs/progreso-en-navegador.md).
 *
 * Todo queda en este navegador (localStorage), sin cuentas y sin mandar nada a ningún servidor.
 * Clave nueva "learn.avance":
 *   { "v": 1,
 *     "ultima":   { "id": "L-012", "t": 1766000000000 },              la última lección abierta, de cualquier curso
 *     "cursos":   { "temario-a": { "id": "L-012", "t": … }, … },      la última lección abierta de cada curso
 *     "lecturas": { "L-012": { "y": 1834, "p": 0.432, "w": 390, "t": … }, … } }   hasta dónde leíste cada lección
 * t = milisegundos desde 1970 (Date.now()); y = píxeles bajados; p = fracción de la página (0 a 1); w = ancho de la ventana.
 * Se guardan las posiciones de las últimas MAX_LECTURAS lecciones; las más viejas se borran solas.
 *
 * Las lecciones estudiadas siguen en "learn.estudiadas" y los cuestionarios en "learn.quiz", sin cambios de formato:
 * el avance de cada curso se calcula con ellas. Este archivo no usa el DOM: se puede probar con node.
 */
(function (raiz) {
  "use strict";

  const CLAVE = "learn.avance";
  const VERSION = 1;
  const MAX_LECTURAS = 60;

  const vacio = () => ({ v: VERSION, ultima: null, cursos: {}, lecturas: {} });
  const num = (x, def = 0) => (Number.isFinite(Number(x)) ? Number(x) : def);
  const marca = (x) => (x && typeof x === "object" && typeof x.id === "string" && x.id ? { id: x.id, t: num(x.t) } : null);

  // deja los datos con la forma esperada; lo que no se entiende se descarta y los campos de más se conservan
  function normalizar(x) {
    if (!x || typeof x !== "object" || Array.isArray(x)) return vacio();
    const a = Object.assign({}, x, vacio());
    a.v = Math.max(VERSION, num(x.v, VERSION));
    a.ultima = marca(x.ultima);
    if (x.cursos && typeof x.cursos === "object") {
      for (const [k, v] of Object.entries(x.cursos)) { const m = marca(v); if (m) a.cursos[k] = m; }
    }
    if (x.lecturas && typeof x.lecturas === "object") {
      for (const [k, v] of Object.entries(x.lecturas)) {
        if (!v || typeof v !== "object" || !Number.isFinite(Number(v.y))) continue;
        a.lecturas[k] = { y: Math.max(0, Math.round(num(v.y))), p: Math.min(1, Math.max(0, num(v.p))), w: Math.max(0, Math.round(num(v.w))), t: num(v.t) };
      }
    }
    recortar(a);
    return a;
  }

  // solo las posiciones de las últimas MAX_LECTURAS lecciones
  function recortar(a, max = MAX_LECTURAS) {
    const ks = Object.keys(a.lecturas);
    if (ks.length <= max) return a;
    ks.sort((x, y) => a.lecturas[y].t - a.lecturas[x].t).slice(max).forEach((k) => delete a.lecturas[k]);
    return a;
  }

  // null si nunca se guardó nada (así se sabe que hay que migrar)
  function leer(alm) {
    let s = null;
    try { s = alm.getItem(CLAVE); } catch (e) { return null; }
    if (s === null || s === undefined) return null;
    try { return normalizar(JSON.parse(s)); } catch (e) { return vacio(); }
  }

  function guardar(alm, a) {
    try { alm.setItem(CLAVE, JSON.stringify(a)); return true; } catch (e) {
      // sin lugar: se achican las posiciones y se prueba una vez más
      try { recortar(a, 10); alm.setItem(CLAVE, JSON.stringify(a)); return true; } catch (e2) { return false; }
    }
  }

  function borrar(alm) { try { alm.removeItem(CLAVE); } catch (e) { /* sin almacenamiento */ } }

  // fecha "AAAA-MM-DD" de learn.estudiadas → milisegundos (mediodía de Argentina)
  const tDeFecha = (f) => { const t = Date.parse(String(f || "") + "T12:00:00-03:00"); return Number.isFinite(t) ? t : 0; };

  /* Migración: la primera vez que se abre la web con esta versión, "learn.avance" no existe.
   * Si la persona ya tenía lecciones estudiadas, en cada curso se toma la última que marcó (por fecha y, el mismo día,
   * la que va más adelante en el curso) y "Continuar" apunta a la siguiente publicada sin estudiar de ese curso
   * (o a esa misma, si no queda ninguna). La "última en general" es la del curso con la fecha más nueva.
   * No toca ninguna clave vieja. Si no hay nada estudiado, no escribe nada. */
  function construirDesdeEstudiadas(cursos, estudiadas, publicadas) {
    const est = estudiadas || {};
    const a = vacio();
    for (const c of cursos || []) {
      const ids = c.lecciones || [];
      let mejor = -1, tMejor = -1;
      ids.forEach((id, i) => { if (est[id]) { const t = tDeFecha(est[id]); if (t > tMejor || (t === tMejor && i > mejor)) { mejor = i; tMejor = t; } } });
      if (mejor < 0) continue;
      const sig = ids.slice(mejor + 1).find((id) => !est[id] && (!publicadas || publicadas.has(id)));
      a.cursos[c.id] = { id: sig || ids[mejor], t: tMejor };
      if (!a.ultima || tMejor > a.ultima.t) a.ultima = { id: a.cursos[c.id].id, t: tMejor };
    }
    return a;
  }
  function migrar(alm, { cursos, estudiadas, publicadas }) {
    const ya = leer(alm);
    if (ya) return ya;
    const a = construirDesdeEstudiadas(cursos, estudiadas, publicadas);
    if (a.ultima) guardar(alm, a);
    return a;
  }

  function registrarApertura(a, id, cursoId, t) {
    a.ultima = { id, t };
    if (cursoId) a.cursos[cursoId] = { id, t };
    return a;
  }
  function registrarLectura(a, id, pos, t) {
    a.lecturas[id] = { y: Math.max(0, Math.round(num(pos.y))), p: Math.round(Math.min(1, Math.max(0, num(pos.p))) * 1000) / 1000, w: Math.max(0, Math.round(num(pos.w))), t };
    return recortar(a);
  }

  // la lección donde seguir: la guardada, si sigue publicada
  function continuarCurso(a, cursoId, publicadas) {
    const m = a && a.cursos[cursoId];
    return m && (!publicadas || publicadas.has(m.id)) ? m.id : null;
  }
  function continuarGeneral(a, publicadas) {
    const m = a && a.ultima;
    return m && (!publicadas || publicadas.has(m.id)) ? m.id : null;
  }

  // ---------- cálculo del avance y del ahorro ----------
  // El mismo redondeo que el contador "Dinero ahorrado" (docs/specs/contador-ahorro.md):
  // con menos de 10 %, un decimal; si no, entero. Ese número se muestra, llena la barra y multiplica la plata.
  const pctRedondo = (pct) => { const p = Math.min(100, Math.max(0, pct)); return p > 0 && p < 10 ? Math.round(p * 10) / 10 : Math.round(p); };

  // precio de un programa en pesos (los dólares con la cotización de carreras.json); null si no tiene precio
  function precioPesos(k, cot) {
    if (!k || k.sin_precio || typeof k.monto !== "number") return null;
    if (k.moneda === "USD") return cot ? k.monto * cot.usd_ars : null;
    return k.monto;
  }

  // reparte un total entero en partes enteras proporcionales a los pesos (método del mayor resto): la suma da justo el total
  function repartir(total, pesos) {
    const T = Math.round(total), suma = pesos.reduce((s, w) => s + w, 0);
    if (!suma || T <= 0) return pesos.map(() => 0);
    const crudo = pesos.map((w) => (T * w) / suma);
    const partes = crudo.map(Math.floor);
    let resto = T - partes.reduce((s, x) => s + x, 0);
    crudo.map((x, i) => ({ i, f: x - Math.floor(x) })).sort((x, y) => y.f - x.f || x.i - y.i).forEach(({ i }) => { if (resto > 0) { partes[i]++; resto--; } });
    return partes;
  }

  /* Desglose por curso.
   * - Cursos de Learn (bloques A, B y C del temario, la Carrera y Aprendé a usar): son los que cuenta el contador total.
   *   Avance de cada uno = lecciones estudiadas / lecciones del curso. El Dinero ahorrado total (el de la barra, sin cambios:
   *   neto × % global redondeado) se reparte entre ellos según las lecciones estudiadas de cada uno, así la suma da justo el total.
   * - Programas de Carreras: avance = módulos con su lección estudiada / módulos del programa (los que faltan publicar cuentan).
   *   Ahorro = precio del programa en pesos × (neto / suma de precios, para restar la parte del precio de Learn) × % redondeado.
   *   Es otra cuenta: no se suma al total de la barra. Los de precio estimado van juntos en una fila (decisión 0012).
   * cursos: lo que arma cursosCertificables() en app.js; programas: carreras.programas; costo: costoProgramas() de app.js. */
  function desglose({ cursos, estudiadas, programas, costo, cot }) {
    const est = estudiadas || {};
    const progs = programas || [];
    const idsProg = new Set(progs.map((p) => p.id));
    const propios = [], union = new Set();
    for (const c of cursos || []) {
      if (idsProg.has(c.id) || c.parte) continue; // los programas, y las partes de un curso que ya cuenta (cada tecnología de Empresas), van aparte
      const ids = [...new Set(c.lecciones || [])];
      ids.forEach((id) => union.add(id));
      const hechas = ids.filter((id) => est[id]).length, total = ids.length;
      const pct = total ? (100 * hechas) / total : 0;
      propios.push({ id: c.id, titulo: c.titulo, hechas, total, pct, pr: pctRedondo(pct), ahorro: 0 });
    }
    const gH = [...union].filter((id) => est[id]).length, gT = union.size;
    const gPct = gT ? (100 * gH) / gT : 0, gPr = pctRedondo(gPct);
    const neto = (costo && costo.neto) || 0, sumaPrecios = (costo && costo.total) || 0;
    const ahorroTotal = Math.round((neto * gPr) / 100); // lo mismo que muestra la barra: pesos(neto × pr / 100)
    repartir(ahorroTotal, propios.map((f) => f.hechas)).forEach((x, i) => { propios[i].ahorro = x; });
    const total = { hechas: gH, total: gT, pct: gPct, pr: gPr, ahorro: ahorroTotal, de: Math.round(neto) };

    const factor = sumaPrecios > 0 ? neto / sumaPrecios : 0;
    const filasP = progs.map((p) => {
      const ms = p.modulos || [];
      // una materia con "estudialo" (sin lección propia) cuenta hecha cuando estudiaste todas sus lecciones
      const lm = (m) => (m.leccion ? [m.leccion] : m.estudialo || []);
      const hechas = ms.filter((m) => lm(m).length && lm(m).every((x) => est[x])).length, tot = ms.length;
      const pct = tot ? (100 * hechas) / tot : 0, pr = pctRedondo(pct);
      const ars = precioPesos(p.costo, cot);
      const tipo = ars === null ? "sin_precio" : p.costo.estimado ? "estimado" : ars === 0 ? "gratis" : "publicado";
      const valor = ars === null ? 0 : ars * factor;
      return { id: p.id, titulo: `${p.institucion} · ${p.nombre}`, hechas, total: tot, pendientes: ms.filter((m) => !lm(m).length).length, pct, pr, tipo, valor, ahorro: Math.round((valor * pr) / 100) };
    });
    const sumar = (xs, k) => xs.reduce((s, x) => s + x[k], 0);
    const conEstimado = filasP.filter((f) => f.tipo === "estimado");
    const progSuma = {
      ahorro: sumar(filasP, "ahorro"),
      valor: Math.round(sumar(filasP, "valor")),
      estimados: { cuantos: conEstimado.length, empezados: conEstimado.filter((f) => f.hechas).length, ahorro: sumar(conEstimado, "ahorro"), valor: Math.round(sumar(conEstimado, "valor")) },
      hechas: sumar(filasP, "hechas"),
      total: sumar(filasP, "total"),
    };
    return { propios, total, programas: filasP, progSuma };
  }

  const api = { CLAVE, VERSION, MAX_LECTURAS, vacio, normalizar, leer, guardar, borrar, migrar, construirDesdeEstudiadas, registrarApertura, registrarLectura, continuarCurso, continuarGeneral, pctRedondo, precioPesos, repartir, desglose };
  raiz.LearnAvance = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
