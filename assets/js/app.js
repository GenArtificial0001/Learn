/* Learn: cada sección tiene su página (ver rutas.js) y todo el contenido sale de /data. */
(function () {
  "use strict";

  const LS_ESTUDIADAS = "learn.estudiadas";   // { "L-001": "2026-12-14", ... }
  const LS_QUIZ = "learn.quiz";               // { "L-001": {aciertos, total, fecha} }
  // avance por curso, dónde quedaste y posición de lectura (assets/js/avance.js, docs/specs/progreso-en-navegador.md)
  const AV = window.LearnAvance;
  const LS_AVANCE = AV.CLAVE;                 // "learn.avance": { v, ultima, cursos, lecturas }
  const HORAS_ACT = [0];                       // una vez por día, a las 00:00 de Argentina (UTC-3), desde el 16/12/2026

  const cache = {};
  const charts = [];
  const app = document.getElementById("app");

  // ---------- utilidades ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = (s) => (window.marked ? window.marked.parse(String(s ?? "")) : esc(s));
  const mdInline = (s) => (window.marked ? window.marked.parseInline(String(s ?? "")) : esc(s));
  const safeUrl = (u) => (/^https:\/\//i.test(u || "") ? u : "#");
  // Videos de YouTube de una lección: se muestra la miniatura y el reproductor se carga solo al tocar
  // (youtube-nocookie, así la lección no baja varios reproductores de golpe en el celular).
  const idYoutube = (u) => { const m = /^https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})$/.exec(u || ""); return m ? m[1] : ""; };
  const cifraCorta = (n) => (n >= 1e6 ? (n / 1e6).toLocaleString("es-AR", { maximumFractionDigits: 1 }) + " M" : n >= 1e3 ? Math.round(n / 1e3).toLocaleString("es-AR") + " mil" : String(n));
  const fichaVideo = (v) => {
    const id = idYoutube(v.url);
    if (!id) return "";
    const datos = [v.canal, Number.isFinite(v.vistas) ? `${cifraCorta(v.vistas)} vistas` : "", Number.isFinite(v.me_gusta) ? `${cifraCorta(v.me_gusta)} me gusta` : "", v.idioma === "en" ? "en inglés" : "en español"].filter(Boolean);
    return `<figure class="video-ficha" data-yt="${esc(id)}">
      <button type="button" class="video-play" aria-label="Ver el video: ${esc(v.titulo)}">
        <img src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy" decoding="async" width="480" height="360">
        <span class="video-boton">${Ico("play")}</span>
      </button>
      <figcaption><b>${esc(v.titulo)}</b><span class="small muted">${esc(datos.join(" · "))}</span>${v.tema ? `<span class="small">Para: ${esc(v.tema)}</span>` : ""}<a class="small" href="${esc(safeUrl(v.url))}" target="_blank" rel="noopener noreferrer">Abrir en YouTube</a></figcaption>
    </figure>`;
  };
  // Un toque en la miniatura la cambia por el reproductor (delegado: sirve en cualquier vista).
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".video-play");
    if (!b) return;
    const fig = b.closest(".video-ficha");
    const id = fig && fig.dataset.yt;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) return;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    f.title = b.getAttribute("aria-label") || "Video de YouTube";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.className = "video-iframe";
    b.replaceWith(f);
  });
  const leer = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const hoyISO = () => new Date().toISOString().slice(0, 10);
  const fechaLarga = (iso) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  };

  // Baja un JSON de /data una sola vez (queda en cache). Si se pasa alAvanzar(recibidos, total), avisa los bytes que van
  // llegando, para la barra de carga (cartel de Novedades), y al final llama alAvanzar(true). Si dos partes piden el mismo archivo a la vez, se baja una vez.
  // GitHub Pages lo manda comprimido: el largo que informa no es el del archivo, así que el total sale del tamaño que tuvo
  // la vez anterior (guardado en el navegador) o se estima (el JSON comprimido suele ocupar entre 3 y 4 veces menos).
  const enCurso = {};
  const LS_TAM = "learn.tamanos";
  async function bajarJSON(ruta, avisar) {
    const r = await fetch(ruta, { cache: "no-cache" });
    if (!r.ok) throw new Error(`No se pudo cargar ${ruta} (${r.status})`);
    if (!r.body || !r.body.getReader || !window.TextDecoder) return r.json();
    const largo = Number(r.headers.get("content-length")) || 0;
    const comprimido = !!r.headers.get("content-encoding");
    const tams = leer(LS_TAM);
    let total = tams[ruta] || (largo && !comprimido ? largo : largo ? largo * 3.6 : 0);
    const lector = r.body.getReader(), partes = [];
    let recibidos = 0;
    for (;;) {
      const { done, value } = await lector.read();
      if (done) break;
      partes.push(value);
      recibidos += value.length;
      if (total && recibidos > total * 0.97) total = recibidos / 0.97; // el archivo creció desde la última vez
      avisar(recibidos, total);
    }
    const todo = new Uint8Array(recibidos);
    let p = 0;
    for (const x of partes) { todo.set(x, p); p += x.length; }
    tams[ruta] = recibidos;
    guardar(LS_TAM, tams);
    return JSON.parse(new TextDecoder("utf-8").decode(todo));
  }
  async function cargar(ruta, alAvanzar) {
    if (cache[ruta]) { if (alAvanzar) alAvanzar(true); return cache[ruta]; }
    const e = enCurso[ruta] || (enCurso[ruta] = { oyentes: new Set() });
    if (alAvanzar) e.oyentes.add(alAvanzar);
    if (!e.promesa) {
      e.promesa = bajarJSON(ruta, (rec, tot) => e.oyentes.forEach((f) => f(rec, tot)))
        .then((j) => (cache[ruta] = j))
        .finally(() => { delete enCurso[ruta]; });
    }
    const j = await e.promesa;
    if (alAvanzar) alAvanzar(true);
    return j;
  }
  const datos = () => Promise.all([
    cargar("data/temario.json"),
    cargar("data/lecciones/indice.json"),
    cargar("data/noticias.json"),
    cargar("data/progreso.json"),
    cargar("data/practica.json").catch(() => ({ niveles: [], rutas: [] })),
    cargar("data/carreras.json").catch(() => ({ modulos: [], programas: [], roles: [], stack: [] })),
  ]).then(([temario, indice, noticias, progreso, practica, carreras]) => ({ temario, indice, noticias, progreso, practica, carreras }));

  const normalizarBusqueda = (q) => q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  function prepararBusqueda() {
    const boton = document.getElementById("buscar-global");
    const panel = document.getElementById("busqueda-learn");
    const lista = panel.querySelector("#busqueda-lista"), campo = panel.querySelector("input");
    boton.insertAdjacentHTML("afterbegin", Ico("lupa"));
    let opciones;
    function mostrar() {
      if (!opciones) return;
      const palabras = normalizarBusqueda(campo.value).split(/\s+/);
      const coincidencias = opciones.filter(o => palabras.every(q => o.texto.includes(q)));
      const filas = palabras[0] ? coincidencias : coincidencias.filter(o => o.tipo === "Sección");
      lista.innerHTML = filas.map(o => `<a href="${esc(Rutas.url(o.ruta))}"><small>${esc(o.tipo)}</small>${esc(o.titulo)}</a>`).join("") || "<p>Sin resultados. Probá con otro término.</p>";
      lista.scrollTop = 0;
    }
    async function abrir() {
      panel.showModal();
      campo.value = "";
      campo.focus();
      if (!opciones) {
        lista.textContent = "Buscando…";
        try {
          const d = await datos();
          opciones = [
            ...Object.entries({temario:"Programa Unificado de IA", progreso:"Mi progreso", diccionario:"Diccionario", noticias:"Novedades", practica:"Programas de empresas", carreras:"AI Engineer", "ciencia-de-datos":"Ciencia de Datos", certificacion:"Certificación"}).map(([ruta,titulo]) => ({ruta,titulo,tipo:"Sección"})),
            ...leccionesPublicadas(d.indice).map(l => ({titulo:l.titulo,tipo:l.id,ruta:"leccion/"+l.id})),
            ...d.carreras.programas.map(p => ({titulo:p.nombre,tipo:p.institucion,ruta:"programa/"+p.id}))
          ].map(o => ({...o,texto:normalizarBusqueda(o.tipo+" "+o.titulo)}));
        } catch { lista.textContent = "No se pudo cargar el índice. Volvé a abrir la búsqueda."; return; }
      }
      mostrar();
    }
    boton.onclick = abrir;
    campo.oninput = mostrar;
    campo.onkeydown = e => {
      if (e.key === "Enter") { e.preventDefault(); lista.querySelector("a")?.click(); }
      if (e.key === "ArrowDown") { e.preventDefault(); lista.querySelector("a")?.focus(); }
    };
    lista.onclick = e => { if (e.target.closest("a")) panel.close(); };
    document.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !e.altKey) {
        e.preventDefault();
        if (panel.open) panel.close(); else abrir();
      }
    });
  }
  prepararBusqueda();

  function limpiarCharts() { while (charts.length) { try { charts.pop().destroy(); } catch (e) { /* nada */ } } }

  function colores() {
    const cs = getComputedStyle(document.documentElement);
    return {
      accent: cs.getPropertyValue("--accent").trim(),
      accent2: cs.getPropertyValue("--accent-2").trim(),
      warn: cs.getPropertyValue("--warn").trim(),
      danger: cs.getPropertyValue("--danger").trim(),
      text: cs.getPropertyValue("--text-2").trim(),
      border: cs.getPropertyValue("--border").trim(),
      surface2: cs.getPropertyValue("--surface-2").trim(),
    };
  }
  const PALETA_OSCURO = ["#ff2d55", "#00d4ff", "#ffb020", "#b388ff", "#3ddc97", "#ff7ab6", "#5c9dff", "#c6ff00"]; // se ven bien sobre fondo negro
  const PALETA_CLARO = ["#e8113f", "#0089b8", "#c26f00", "#7c4dff", "#0f9a62", "#d6337f", "#2f6fdf", "#5b8f00"]; // y estos sobre blanco
  const paleta = () => (document.documentElement.dataset.tema === "claro" ? PALETA_CLARO : PALETA_OSCURO);

  function nuevoChart(canvas, config, destino = charts) {
    if (!window.Chart) { canvas.parentElement.innerHTML = '<p class="aviso">No se pudo cargar la librería de gráficos.</p>'; return; }
    const c = colores();
    Chart.defaults.color = c.text;
    Chart.defaults.borderColor = c.border;
    Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
    const cfg = JSON.parse(JSON.stringify(config));
    cfg.options = Object.assign({ responsive: true, maintainAspectRatio: false }, cfg.options || {});
    (cfg.data?.datasets || []).forEach((ds, i) => {
      const P = paleta();
      const col = ds.color || P[i % P.length];
      if (!ds.backgroundColor) ds.backgroundColor = (cfg.type === "line" ? col + "33" : (cfg.type === "doughnut" || cfg.type === "pie" || cfg.type === "polarArea") ? P : col);
      if (!ds.borderColor) ds.borderColor = (cfg.type === "doughnut" || cfg.type === "pie") ? "transparent" : col;
      delete ds.color;
    });
    const ch = new Chart(canvas, cfg);
    canvas._learn = { config, destino };
    destino.push(ch);
  }
  // al cambiar entre modo oscuro y claro, los gráficos se vuelven a dibujar con los colores nuevos
  window.addEventListener("learn:tema", () => {
    if (!window.Chart) return;
    Object.values(Chart.instances || {}).forEach((ch) => {
      const cv = ch.canvas, info = cv && cv._learn;
      if (!info) return;
      const i = info.destino.indexOf(ch);
      if (i >= 0) info.destino.splice(i, 1);
      ch.destroy();
      nuevoChart(cv, info.config, info.destino);
    });
  });

  function setMenu(r) {
    document.querySelectorAll("#menu a").forEach((a) => {
      const si = a.dataset.r === r;
      a.classList.toggle("active", si);
      if (si) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      // en "«Estudiá en Learn los programas de»" cada escalón se abre solo si adentro está la página que estás viendo
      if (si) { let det = a.closest("details"); while (det) { det.open = true; det = det.parentElement && det.parentElement.closest("details"); } }
    });
    // Programa Unificado de IA se marca solo en su propia página (temario y sus lecciones), no cuando estás en un escalón de adentro (2.4.1)
    document.querySelectorAll("#menu details.m-esc, #menu details.m-cat").forEach((x) => x.classList.toggle("activo", !!x.querySelector(x.id === "menu-cat-learn" ? ":scope > summary a.active" : "a.active")));
  }

  // ---------- «Estudiá en Learn los programas de»: los 7 escalones ----------
  // Cada escalón del menú (doctorado/, maestrias/, … cursos/) se abre y muestra sus programas, que salen de
  // data/carreras.json (campo "escalon" de cada programa y lista "escalones" con el título y la explicación).
  const ESCALONES = ["doctorado", "maestrias", "posgrados", "universitario", "terciario", "certificaciones", "cursos"];
  let menuEscalonesListo = false;
  function llenarMenuEscalones(C) {
    if (menuEscalonesListo || !C) return;
    menuEscalonesListo = true;
    const progs = C.programas || [];
    document.querySelectorAll("#menu details.m-esc").forEach((det) => {
      const lista = det.querySelector(".m-lista");
      const ps = progs.filter((p) => p.escalon === det.dataset.esc).sort((a, b) => (b.sintesis ? 1 : 0) - (a.sintesis ? 1 : 0));
      lista.insertAdjacentHTML("beforeend", ps.length
        ? ps.map((p) => `<a href="#/programa/${esc(p.id)}" data-r="programa-${esc(p.id)}" id="menu-prog-${esc(p.id)}"${p.sintesis ? ' class="m-learn"' : ""}>${esc(p.nombre)} <span class="m-sub">${p.sintesis ? "Programa de Learn" : esc(String(p.institucion).split(",")[0])}</span><span class="m-pc" data-pc="prog-${esc(p.id)}" hidden></span></a>`).join("")
        : `<span class="m-vacio">Todavía sin programas</span>`);
    });
    setMenu(document.querySelector("#menu a.active")?.dataset.r || menuPendiente);
  }
  let menuPendiente = "";

  // ---------- Programa de Empresas en el menú: una subcategoría por ruta de data/practica.json ----------
  // n8n, las APIs y Desarrollar con IA no son de una empresa: van al final, en "Temas transversales".
  const RUTAS_TRANSVERSALES = ["n8n", "apis", "desarrollo"];
  let menuEmpresasListo = false;
  function llenarMenuEmpresas(practica) {
    const lista = document.querySelector('#menu [data-lista="empresas"]');
    if (menuEmpresasListo || !practica || !lista) return;
    menuEmpresasListo = true;
    const rs = practica.rutas || [];
    const item = (r) => `<a href="#/practica/${esc(r.id)}" data-r="practica-${esc(r.id)}" id="menu-ruta-${esc(r.id)}">${esc(r.titulo)} <span class="m-pc" data-pc="ruta-${esc(r.id)}" hidden></span></a>`;
    const trans = rs.filter((r) => RUTAS_TRANSVERSALES.includes(r.id));
    lista.innerHTML = rs.filter((r) => !RUTAS_TRANSVERSALES.includes(r.id)).map(item).join("") + (trans.length ? `<p class="m-grupo">Temas transversales</p>${trans.map(item).join("")}` : "");
    setMenu(document.querySelector("#menu a.active")?.dataset.r || menuPendiente);
  }

  // ---------- porcentaje estudiado en cada categoría y subcategoría del menú ----------
  // Cuenta las lecciones publicadas de cada una que marcaste como estudiadas (learn.estudiadas).
  let escuelaMenu = null;
  async function pintarPorcentajesMenu(d) {
    const spans = document.querySelectorAll("#menu [data-pc]");
    if (!spans.length || !d) return;
    if (!escuelaMenu) escuelaMenu = await cargar("data/escuela.json").catch(() => ({ carreras: [] }));
    const est = leer(LS_ESTUDIADAS);
    const pub = new Set(leccionesPublicadas(d.indice).map((l) => l.id));
    const g = {};
    g.learn = idsProgramaCompleto(d.temario);
    const continuar = document.getElementById("menu-continuar-learn"), sig = siguienteLearn(d);
    if (continuar) { continuar.href = sig ? Rutas.url("#/leccion/" + sig.id) : Rutas.url("#/temario"); }
    const rutas = (d.practica && d.practica.rutas) || [];
    g.empresas = rutas.flatMap((r) => (r.lecciones || []).map((l) => l.id));
    rutas.forEach((r) => { g["ruta-" + r.id] = (r.lecciones || []).map((l) => l.id); });
    const cursos = new Map(cursosCertificables(d).map((c) => [c.id, c.lecciones]));
    g.carreras = cursos.get("carrera") || [];
    ((d.carreras && d.carreras.programas) || []).forEach((p) => {
      const ls = cursos.get(p.id) || [];
      g["prog-" + p.id] = ls;
      (g["esc-" + p.escalon] = g["esc-" + p.escalon] || []).push(...ls);
    });
    (escuelaMenu.carreras || []).forEach((c) => { g[c.id] = (c.modulos || []).flatMap((m) => (m.leccion ? [m.leccion] : m.estudialo || [])); });
    g["esc-universitario"].push(...g.carreras, ...(g["ciencia-de-datos"] || []));
    spans.forEach((sp) => {
      const ids = [...new Set(g[sp.dataset.pc] || [])].filter((x) => pub.has(x));
      if (!ids.length) { sp.hidden = true; return; }
      const n = ids.filter((x) => est[x]).length;
      const v = Math.round((100 * n) / ids.length);
      sp.hidden = false;
      sp.textContent = v + " %";
      sp.classList.toggle("lleno", n === ids.length);
      sp.title = `Estudiaste ${n} de ${ids.length} lecciones`;
    });
  }
  // las carreras propias de Learn juntas, con el avance de cada una
  async function vistaCarrerasUniversitarias() {
    const d = await datos();
    const E = escuelaMenu || (escuelaMenu = await cargar("data/escuela.json").catch(() => ({ carreras: [] })));
    const est = leer(LS_ESTUDIADAS);
    const pub = new Set(leccionesPublicadas(d.indice).map((l) => l.id));
    const pc = (ids) => { const u = [...new Set(ids)].filter((x) => pub.has(x)); const n = u.filter((x) => est[x]).length; return { n, t: u.length, v: u.length ? Math.round((100 * n) / u.length) : 0 }; };
    const car = (cursosCertificables(d).find((c) => c.id === "carrera") || { lecciones: [] }).lecciones;
    const ec = (id) => (E.carreras || []).find((c) => c.id === id) || { modulos: [] };
    const lsDe = (c) => (c.modulos || []).flatMap((m) => (m.leccion ? [m.leccion] : m.estudialo || []));
    const items = [
      { href: "#/ciclo-basico", titulo: ec("ciclo-basico").titulo || "Ciclo básico común", txt: "La base que comparten las carreras: matemática y programación. Conviene hacerla primero.", ids: lsDe(ec("ciclo-basico")) },
      { href: "#/carreras", titulo: (d.carreras && d.carreras.titulo) || "Carrera de AI Engineer", txt: "Para trabajar construyendo con IA: perfiles, herramientas y lecciones en orden.", ids: car },
      { href: "#/ciencia-de-datos", titulo: ec("ciencia-de-datos").titulo || "Carrera de Ciencia de Datos", txt: "Para sacar respuestas de los datos y predecir: análisis, ingeniería de datos, machine learning y proyecto final.", ids: lsDe(ec("ciencia-de-datos")) },
    ];
    app.innerHTML = `
      <p class="small muted no-voz migas"><a href="#/temario">Programa Unificado de IA</a> › <a href="#/universitario">04. Universitario</a></p>
      <h1>Programas de Learn</h1>
      <p class="lead">Recorridos de formación propios, por perfil. Reutilizan las lecciones de Learn y su progreso; no son carreras universitarias oficiales ni programas que debas repetir para completar el programa integral.</p>
      ${items.map((it) => { const a = pc(it.ids); return `<div class="card">
        <h2 style="margin-top:0"><a href="${it.href}">${esc(it.titulo)}</a> <span class="muted small">${a.v} %</span></h2>
        <p>${esc(it.txt)}</p>
        <div class="barra"><span style="width:${a.v}%"></span></div>
        <p class="small muted">${a.n} de ${a.t} lecciones estudiadas</p>
      </div>`; }).join("")}`;
  }
  // Temas de una materia con desarrollo + "Estudialo en Learn": debajo de cada tema, la lección (o las lecciones)
  // que lo desarrollan completo, según temas_lecciones (lo arma tools/cobertura_temas.py leyendo las lecciones).
  const temasConLecciones = (m, tit, est, rotulo) => {
    if (!(m.temas || []).length) return "";
    const tl = m.temas_lecciones || [];
    return `<b class="small">${rotulo}</b><ul class="pm-temas pm-temas-lec">${m.temas.map((t, i) => {
      const ls = (tl[i] || []).filter((x) => tit.has(x));
      if ((m.temas_requisito || []).includes(i)) return `<li><span>${mdInline(t)}</span><span class="small muted pm-tema-lec no-voz">Requisito del programa, no un tema para estudiar.</span></li>`;
      return `<li><span>${mdInline(t)}</span>${ls.length
        ? `<span class="pm-tema-lec no-voz">${ls.map((x) => `<a href="#/leccion/${esc(x)}">${Ico("libro")} ${esc(tit.get(x))}</a>${est[x] ? ` <span class="chip ok">${Ico("check")}</span>` : ""}`).join("")}</span>`
        : `<span class="small muted pm-tema-lec no-voz">Lo explica el desarrollo de arriba; la lección completa de este tema se está escribiendo en el Programa Unificado de IA.</span>`}</li>`;
    }).join("")}</ul>`;
  };
  // las lecciones de una materia: su lección propia (C-PPMM) o las de "Estudialo en Learn" que ya existen
  const leccionesMateria = (m) => (m.leccion ? [m.leccion] : (m.estudialo || []).slice());

  // ---------- "También se enseña en" (pedido del responsable, 26/12/2026) ----------
  // Para cada lección: qué institución, en qué programa y en qué materia o tema de ese programa se enseña.
  // Sale de data/carreras.json (programas que no son síntesis de Learn): la materia la incluye por su lección
  // propia o "Estudialo en Learn" (leccionesMateria), o un tema la incluye en temas_lecciones. Son enlaces,
  // no equivalencias ni acreditaciones. El mapa se arma una sola vez por carga de datos.
  const INST_CORTAS = [
    [/Massachusetts Institute of Technology|\bMIT\b/, "MIT"], [/Stanford/, "Stanford"], [/Carnegie Mellon/, "CMU"],
    [/Berkeley/, "UC Berkeley"], [/Irvine/, "UC Irvine"], [/Tsinghua/, "Tsinghua"], [/ETH Z/, "ETH Zürich"],
    [/Universidad de Buenos Aires|\bUBA\b/, "UBA"], [/Tecnológica Nacional|\bUTN\b/, "UTN"], [/ITBA/, "ITBA"],
    [/\bORT\b/, "ORT Argentina"], [/Wharton|University of Pennsylvania/, "UPenn"], [/Harvard/, "Harvard"],
    [/Columbia/, "Columbia"], [/University of Washington/, "Univ. de Washington"], [/National University of Singapore|\bNUS\b/, "NUS"],
    [/Nanyang|\bNTU\b/, "NTU Singapur"], [/Cambridge/, "Cambridge"], [/Oxford/, "Oxford"], [/Imperial College/, "Imperial College"],
    [/Edinburgh/, "Edinburgh"], [/Johannes Kepler|\bJKU\b/, "JKU Linz"], [/Peking/, "Peking"], [/New York University|\bNYU\b/, "NYU"],
    [/Tokyo|Tokio/, "Univ. de Tokio"], [/Kyoto|Kioto/, "Univ. de Kioto"], [/Hitotsubashi/, "Hitotsubashi"],
    [/Johns Hopkins/, "Johns Hopkins"], [/Duke/, "Duke"], [/Delft/, "TU Delft"], [/Northwestern/, "Northwestern"],
    [/Ciudad de Buenos Aires/, "Ciudad de Buenos Aires"], [/Salta/, "Provincia de Salta"], [/España/, "España (FP)"],
    [/Hugging Face/, "Hugging Face"], [/DeepLearning\.AI/, "DeepLearning.AI"], [/Anthropic/, "Anthropic"],
    [/Amazon Web Services|\bAWS\b/, "AWS"], [/Google/, "Google Cloud"], [/Microsoft/, "Microsoft"], [/\bIBM\b/, "IBM"],
    [/NVIDIA/, "NVIDIA"], [/Databricks/, "Databricks"], [/Udacity/, "Udacity"], [/Udemy/, "Udemy"], [/Coursera/, "Coursera"],
  ];
  const institucionCorta = (s) => {
    const t = String(s || "");
    const r = INST_CORTAS.find(([re]) => re.test(t));
    return r ? r[1] : t.split(",")[0].replace(/\s*\([^)]*\)\s*/g, " ").trim() || t;
  };
  const cacheEnsenan = new WeakMap();
  const mapaEnsenan = (C) => {
    if (!C) return new Map();
    if (cacheEnsenan.has(C)) return cacheEnsenan.get(C);
    const ordenEsc = new Map((C.escalones || []).map((e, i) => [e.id, i]));
    const porLec = new Map(); // id → Map(programa id → { p, corta, materias: Map(título → temas[]) })
    (C.programas || []).forEach((p) => {
      if (p.sintesis) return;
      (p.modulos || []).forEach((m) => {
        const req = new Set(m.temas_requisito || []);
        const temasDe = new Map();
        (m.temas_lecciones || []).forEach((ls, i) => { if (!req.has(i) && (m.temas || [])[i]) (ls || []).forEach((x) => { if (!temasDe.has(x)) temasDe.set(x, []); temasDe.get(x).push(m.temas[i]); }); });
        new Set([...leccionesMateria(m), ...temasDe.keys()]).forEach((x) => {
          if (!porLec.has(x)) porLec.set(x, new Map());
          const pm = porLec.get(x);
          if (!pm.has(p.id)) pm.set(p.id, { p, corta: institucionCorta(p.institucion), materias: new Map() });
          const mats = pm.get(p.id).materias, tit = m.titulo || "";
          if (!mats.has(tit)) mats.set(tit, []);
          (temasDe.get(x) || []).forEach((t) => { if (!mats.get(tit).includes(t)) mats.get(tit).push(t); });
        });
      });
    });
    const res = new Map();
    porLec.forEach((pm, x) => {
      const lista = [...pm.values()].map((e) => ({ p: e.p, corta: e.corta, materias: [...e.materias].map(([titulo, temas]) => ({ titulo, temas })) }));
      lista.sort((a, b) => (ordenEsc.get(a.p.escalon) ?? 99) - (ordenEsc.get(b.p.escalon) ?? 99) || a.corta.localeCompare(b.corta, "es") || String(a.p.nombre).localeCompare(String(b.p.nombre), "es"));
      res.set(x, lista);
    });
    cacheEnsenan.set(C, res);
    return res;
  };
  const acortar = (s, n) => { const t = String(s || ""); return t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t; };
  // Versión corta para la lista del Programa Completo: "Institución (programa)", las primeras y "y N más".
  const ensenanCorto = (lista, max = 3) => {
    if (!lista || !lista.length) return "";
    const ver = lista.slice(0, max).map((e) => `<a class="ensenan-prog" href="#/programa/${esc(e.p.id)}" title="${esc(e.p.institucion + " · " + e.p.nombre)}"><b>${esc(e.corta)}</b> (${esc(acortar(e.p.nombre, 48))})</a>`);
    const resto = lista.length - max;
    return `<span class="lista-ensenan no-voz">${Ico("libro")} También se enseña en: ${ver.join(" · ")}${resto > 0 ? ` <span class="muted">y ${resto} ${resto === 1 ? "programa más" : "programas más"}</span>` : ""}</span>`;
  };
  // Versión completa para la lección: institución · programa · materia y temas concretos.
  const ensenanItem = (e) => `<li class="ensenan-item">
      <span class="ensenan-cab"><span class="chip accent ensenan-inst">${esc(e.corta)}</span> <a class="ensenan-prog" href="#/programa/${esc(e.p.id)}">${esc(e.p.nombre)}</a></span>
      <ul class="ensenan-materias">${e.materias.map((m) => `<li><span class="ensenan-materia">${esc(m.titulo)}</span>${m.temas.length ? `: ${m.temas.map((t) => `<span class="ensenan-tema">${mdInline(t)}</span>`).join(" · ")}` : ""}</li>`).join("")}</ul>
    </li>`;
  const ensenanBloque = (lista, max = 4) => {
    if (!lista || !lista.length) return "";
    const nInst = new Set(lista.map((e) => e.corta)).size;
    const resto = lista.slice(max);
    return `<section class="ensenan no-voz" id="leccion-ensenan">
      <p class="ensenan-tit"><b>${Ico("libro")} También se enseña en</b> <span class="small muted">${nInst} ${nInst === 1 ? "institución" : "instituciones"} · ${lista.length} ${lista.length === 1 ? "programa" : "programas"}</span></p>
      <ul class="ensenan-lista" id="leccion-ensenan-lista">${lista.slice(0, max).map(ensenanItem).join("")}</ul>
      ${resto.length ? `<details class="ensenan-mas" id="leccion-ensenan-mas"><summary>Ver ${resto.length} ${resto.length === 1 ? "programa más" : "programas más"}</summary><ul class="ensenan-lista">${resto.map(ensenanItem).join("")}</ul></details>` : ""}
      <p class="small muted ensenan-nota">Estos programas enseñan este tema en la materia indicada. Learn los enlaza para que estudies con referencia: no son equivalencias ni acreditaciones.</p>
    </section>`;
  };
  const escalonDe = (C, p) => ((C && C.escalones) || []).find((e) => e.id === (p && p.escalon)) || { id: "cursos", n: "07", titulo: "Cursos" };
  const enlaceEscalon = (e) => `<a href="#/${esc(e.id)}">${esc(e.n)}. ${esc(e.titulo)}</a>`;

  // ---------- menú lateral (sidecar) ----------
  // En el celular se abre encima de la página con ☰ y se cierra al elegir, al tocar afuera o con Esc.
  // En pantallas anchas queda fijo al costado; ☰ lo oculta o lo muestra y se recuerda.
  const LS_MENU = "learn.menu";
  const btnMenu = document.getElementById("btn-menu");
  const velo = document.getElementById("velo");
  const sidecar = document.getElementById("sidecar");
  const pantallaAncha = () => !!(window.matchMedia && window.matchMedia("(min-width: 1100px)").matches);
  const menuOculto = () => { try { return localStorage.getItem(LS_MENU) === "oculto"; } catch (e) { return false; } };
  function pintarMenu() {
    if (!btnMenu) return;
    const b = document.body;
    const fijo = pantallaAncha() && !menuOculto();
    b.classList.toggle("menu-fijo", fijo);
    if (pantallaAncha()) b.classList.remove("menu-abierto");
    const visible = fijo || b.classList.contains("menu-abierto");
    btnMenu.setAttribute("aria-expanded", String(visible));
    btnMenu.setAttribute("aria-label", visible ? "Ocultar el menú" : "Mostrar el menú");
    if (velo) velo.hidden = !b.classList.contains("menu-abierto");
  }
  function abrirMenu(si) {
    document.body.classList.toggle("menu-abierto", si);
    pintarMenu();
    if (si) { const a = sidecar && (sidecar.querySelector("a.active") || sidecar.querySelector("a")); if (a) a.focus({ preventScroll: true }); }
  }
  if (btnMenu) {
    btnMenu.addEventListener("click", () => {
      if (pantallaAncha()) { try { localStorage.setItem(LS_MENU, menuOculto() ? "fijo" : "oculto"); } catch (e) { /* sin almacenamiento */ } pintarMenu(); return; }
      abrirMenu(!document.body.classList.contains("menu-abierto"));
    });
    if (velo) velo.addEventListener("click", () => abrirMenu(false));
    if (sidecar) sidecar.addEventListener("click", (e) => { if (e.target.closest("a") && !pantallaAncha()) abrirMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("menu-abierto")) { abrirMenu(false); btnMenu.focus(); } });
    window.addEventListener("resize", pintarMenu);
    pintarMenu();
  }

  // ---------- barra de avance del curso (abajo de todo) ----------
  // Cuenta las lecciones del temario y de "Aprendé a usar" que marcaste como estudiadas, sobre el total del programa.
  const barraCurso = document.getElementById("barra-curso");
  function medirBarraCurso() {
    if (!barraCurso) return;
    document.documentElement.style.setProperty("--alto-curso", (barraCurso.hidden ? 0 : barraCurso.offsetHeight) + "px");
  }
  function avanceCurso(temario, practica, carreras) {
    const ids = new Set();
    ((carreras && carreras.modulos) || []).forEach((m) => m.lecciones.forEach((l) => ids.add(l.id)));
    temario.bloques.forEach((b) => b.modulos.forEach((m) => m.lecciones.forEach((l) => ids.add(l.id))));
    (practica.rutas || []).forEach((r) => r.lecciones.forEach((l) => ids.add(l.id)));
    const est = leer(LS_ESTUDIADAS);
    const hechas = [...ids].filter((id) => est[id]).length;
    return { hechas, total: ids.size, pct: ids.size ? (100 * hechas) / ids.size : 0 };
  }
  // ---------- dinero ahorrado: suma de los precios oficiales de los programas de Carreras ----------
  // Precio de inscripción publicado por cada institución, pasado a pesos con el dólar oficial guardado en carreras.json.
  function costoProgramas(carreras) {
    const cot = (carreras && carreras.cotizacion) || null;
    const filas = [], sin = [];
    let total = 0, estimado = 0;
    const fechas = [];
    ((carreras && carreras.programas) || []).forEach((p) => {
      if (p.sintesis) return; // el programa síntesis es de Learn: no tiene precio de inscripción de afuera
      const k = p.costo;
      if (!k || k.sin_precio || typeof k.monto !== "number") { sin.push(p); return; }
      const ars = AV.precioPesos(k, cot);
      if (ars === null) { sin.push(p); return; }
      total += ars;
      if (k.consultado) fechas.push(k.consultado);
      // los estimados (programas que no publican precio, con un curso similar) entran solo en el total, sin fila propia
      if (k.estimado) estimado += ars; else filas.push({ p, k, ars });
    });
    fechas.sort();
    // precio de Learn (carreras.json → precio_learn, hoy 0): se resta de la suma para comparar
    const pl = (carreras && carreras.precio_learn) || { monto: 0, moneda: "ARS" };
    const learn = pl.moneda === "USD" ? (cot ? pl.monto * cot.usd_ars : 0) : (pl.monto || 0);
    const neto = Math.max(0, total - learn);
    return { total, estimado, learn, neto, filas, sin, cot, desde: fechas[0] || "", hasta: fechas[fechas.length - 1] || "" };
  }
  const pesos = (n) => "$" + Math.round(n).toLocaleString("es-AR");
  // Un solo redondeo para el % de avance y para el dinero ahorrado: con menos de 10%, un decimal (0,6%); si no, entero.
  const pctRedondo = AV.pctRedondo;
  const pctTexto = (p) => String(p).replace(".", ",") + "%";

  // ---------- avance por curso y "Continuar donde quedaste" (avance.js) ----------
  // Se guarda en "learn.avance" (localStorage): la última lección abierta en general y en cada curso, y hasta dónde
  // leíste cada lección. El avance de cada curso sale de learn.estudiadas, como la barra de abajo.
  const almacen = (() => { try { return window.localStorage || null; } catch (e) { return null; } })() || { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  const publicadasDe = (d) => new Set(leccionesPublicadas(d.indice).map((l) => l.id));
  let avanceMigrado = false;
  function avanceDe(d) {
    // la primera vez en esta visita: si "learn.avance" no existe, se arma con las lecciones estudiadas (las claves viejas no se tocan)
    if (!avanceMigrado && d) {
      avanceMigrado = true;
      return AV.migrar(almacen, { cursos: cursosCertificables(d), estudiadas: leer(LS_ESTUDIADAS), publicadas: publicadasDe(d) });
    }
    return AV.leer(almacen) || AV.vacio();
  }
  function registrarApertura(d, id) {
    const a = avanceDe(d);
    // una lección puede estar en varios cursos (por ejemplo, en su programa y en el Programa Unificado de IA): se anota en todos
    const cs = cursosCertificables(d).filter((x) => x.lecciones.includes(id));
    const t = Date.now();
    if (!cs.length) AV.registrarApertura(a, id, null, t);
    cs.forEach((c) => AV.registrarApertura(a, id, c.id, t));
    AV.guardar(almacen, a);
  }
  // avance y ahorro de cada curso: filas por id (cursos de Learn y programas) más el total
  function desgloseAvance(d) {
    const r = AV.desglose({ cursos: cursosCertificables(d), estudiadas: leer(LS_ESTUDIADAS), programas: (d.carreras && d.carreras.programas) || [], costo: costoProgramas(d.carreras), cot: d.carreras && d.carreras.cotizacion });
    r.porId = new Map([...r.propios, ...r.programas].map((f) => [f.id, f]));
    return r;
  }
  const esFilaPrograma = (f) => f && f.tipo !== undefined;
  function textoAhorro(f) {
    if (!esFilaPrograma(f)) return `Tu parte del Dinero ahorrado: <b>${pesos(f.ahorro)}</b>`;
    if (f.tipo === "publicado") return `Ahorro en este programa: <b>${pesos(f.ahorro)}</b> de ${pesos(f.valor)}`;
    if (f.tipo === "estimado") return "No publica precio: su ahorro entra en el total con un precio estimado";
    if (f.tipo === "gratis") return "Es gratis: no suma ahorro";
    return "Sin precio publicado: no suma ahorro";
  }
  const textoUnidades = (f) => esFilaPrograma(f) ? `${f.hechas} de ${f.total} módulos estudiados` : `${f.hechas} de ${f.total} lecciones estudiadas`;
  // "ibas por el 43 %" de una lección, si hay posición guardada
  function lecturaTexto(a, id) {
    const l = a && a.lecturas[id];
    const p = l ? Math.round(l.p * 100) : 0;
    return p >= 2 ? `ibas por el ${Math.min(p, 100)} %` : "";
  }
  // el enlace o botón "Continuar donde quedaste" de un curso (nada si todavía no abriste ninguna lección de ese curso)
  function enlaceContinuar(d, a, cursoId, comoBoton) {
    const id = AV.continuarCurso(a, cursoId, publicadasDe(d));
    if (!id) return "";
    const meta = leccionesPublicadas(d.indice).find((l) => l.id === id);
    const lt = lecturaTexto(a, id);
    if (comoBoton) return `<a class="btn" href="#/leccion/${esc(id)}" title="${esc(id + " · " + (meta ? meta.titulo : ""))}">Continuar donde quedaste</a>`;
    return `<a href="#/leccion/${esc(id)}">Continuar donde quedaste: ${esc(id)}${meta ? " · " + esc(meta.titulo) : ""}</a>${lt ? ` <span class="muted">(${lt})</span>` : ""}`;
  }
  // barra y texto del avance de un curso, para la página del curso
  function bloqueAvance(f, cont) {
    if (!f) return "";
    return `<div class="avance-curso no-voz" style="margin:8px 0 14px">
      <p class="small" style="margin:0 0 6px">Tu avance: <b>${pctTexto(f.pr)}</b> · ${textoUnidades(f)} · ${textoAhorro(f)}</p>
      <div class="barra"><span style="width:${f.pr}%"></span></div>
      ${cont ? `<p class="small" style="margin:6px 0 0">${cont}</p>` : ""}
    </div>`;
  }

  async function pintarBarraCurso() {
    if (!barraCurso) return;
    try {
      const { temario, practica, carreras } = await datos();
      const { hechas, total, pct } = avanceCurso(temario, practica, carreras);
      if (!total) return;
      const costo = costoProgramas(carreras);
      const pr = pctRedondo(pct); // el mismo número para la barra y para el dinero
      const ahorro = costo.neto * pr / 100;
      const elA = barraCurso.querySelector(".bc-ahorro");
      if (elA) {
        elA.hidden = !costo.total;
        elA.innerHTML = `<span class="bc-a1">Dinero ahorrado: <b>${pesos(ahorro)}</b></span> <span class="bc-a2">de ${pesos(costo.neto)}</span>`;
      }
      const txt = pctTexto(pr);
      barraCurso.querySelector(".bc-pct").textContent = txt;
      barraCurso.querySelector(".bc-det").innerHTML = `en Learn · ${hechas} de ${total}<span class="bc-largo"> lecciones estudiadas</span>`;
      barraCurso.querySelector(".bc-relleno").style.width = pr + "%";
      barraCurso.setAttribute("aria-label", `Tu avance global en Learn: ${txt}, ${hechas} de ${total} lecciones estudiadas${costo.total ? ", dinero ahorrado " + pesos(ahorro) + " de " + pesos(costo.neto) : ""}. Abrir Progreso`);
      barraCurso.title = "Ver tu progreso";
      barraCurso.hidden = false;
      medirBarraCurso();
    } catch (e) { /* sin datos: la barra queda oculta */ }
  }
  if (barraCurso) {
    if (window.ResizeObserver) new ResizeObserver(medirBarraCurso).observe(barraCurso);
    window.addEventListener("resize", medirBarraCurso);
    window.addEventListener("storage", (e) => { if (e.key === LS_ESTUDIADAS) pintarBarraCurso(); });
  }

  function proximaActualizacion() {
    // una sola corrida por día, a las 00:00 de Argentina: la próxima siempre es la medianoche que viene
    return `esta noche a las ${String(HORAS_ACT[0]).padStart(2, "0")}:00`;
  }

  function leccionesPublicadas(indice) { return indice.lecciones || []; }
  // Las familias de origen sirven para las vistas parciales. Si la lección también está en el temario,
  // el recorrido principal la ordena por su ubicación curricular, no por su id o tipo.
  // Las de la carrera de AI Engineer (tipo "carrera", ids E-) son una tercera familia con su propia sección.
  const esPractica = (l) => !!l && l.tipo === "practica";
  const esCarrera = (l) => !!l && l.tipo === "carrera";
  // Las lecciones de los módulos de cada programa de Carreras (tipo "programa", ids C-PPMM) son la cuarta familia:
  // una por módulo, con los temas oficiales de ese módulo desarrollados.
  const esPrograma = (l) => !!l && l.tipo === "programa";
  const familia = (l) => (esPractica(l) ? "practica" : esCarrera(l) ? "carrera" : esPrograma(l) ? "programa" : "teoria");
  const leccionesTeoria = (indice) => leccionesPublicadas(indice).filter((l) => !esPractica(l) && !esCarrera(l) && !esPrograma(l));
  function infoCarrera(carreras, id) {
    for (const m of (carreras && carreras.modulos) || []) for (const l of m.lecciones) if (l.id === id) return { modulo: m, leccion: l };
    return null;
  }
  function infoPrograma(carreras, id) {
    for (const p of (carreras && carreras.programas) || []) {
      const ms = p.modulos || [];
      for (let i = 0; i < ms.length; i++) if (ms[i].leccion === id) return { programa: p, modulo: ms[i], n: i + 1 };
    }
    return null;
  }
  function infoPractica(practica, id) {
    for (const r of practica.rutas || []) for (const l of r.lecciones) if (l.id === id) return { ruta: r, leccion: l };
    return null;
  }
  const nombreNivel = (practica, n) => ((practica.niveles || []).find((x) => x.id === n) || {}).nombre || n;
  function totalTemario(temario) {
    return temario.bloques.filter((b) => b.id !== "N").reduce((a, b) => a + b.modulos.reduce((x, m) => x + m.lecciones.length, 0), 0);
  }
  function infoTemario(temario, id) {
    for (const b of temario.bloques) for (const m of b.modulos) for (const l of m.lecciones) if (l.id === id) return { bloque: b, modulo: m, leccion: l };
    return null;
  }

  // El Programa Completo usa el orden del temario, sin distinguir el prefijo de una lección.
  function idsProgramaCompleto(temario) {
    return [...new Set(temario.bloques.flatMap((b) => b.modulos.flatMap((m) => m.lecciones.map((l) => l.id))))];
  }
  function ordenProgramaCompleto(d) {
    const pub = new Map(leccionesPublicadas(d.indice).map((l) => [l.id, l]));
    return idsProgramaCompleto(d.temario).map((id) => pub.get(id)).filter(Boolean);
  }
  function siguienteLearn(d) {
    const orden = ordenProgramaCompleto(d);
    const est = leer(LS_ESTUDIADAS);
    const a = avanceDe(d), ids = new Set(orden.map((l) => l.id));
    const ultima = Object.entries(a.cursos || {}).filter(([cid, m]) => cid.startsWith("temario-") && ids.has(m.id) && !est[m.id]).sort((a, b) => b[1].t - a[1].t)[0]?.[1].id || AV.continuarGeneral(a, ids);
    const reciente=AV.continuarGeneral(a,ids);
    if(reciente&&typeof window!=="undefined"&&window.Voz?.punto(reciente))return orden.find(l=>l.id===reciente);
    return (ultima && !est[ultima] && orden.find((l) => l.id === ultima)) || orden.find((l) => !est[l.id]) || null;
  }
  function botonesLearn(d) {
    const sig = siguienteLearn(d);
    return sig ? `<a class="btn" id="programa-completo-continuar" href="#/leccion/${esc(sig.id)}">${Object.keys(leer(LS_ESTUDIADAS)).length || avanceDe(d).ultima ? "Continuar estudiando" : "Empezar a estudiar"}</a>` : "";
  }
  // Las referencias prueban pertenencia al temario, no que la revisión de profundidad haya concluido.
  function fuentesProgramaCompleto(d, escuela) {
    const ids = new Set(idsProgramaCompleto(d.temario));
    const contar = (ls) => { const u = [...new Set(ls)]; return { total: u.length, dentro: u.filter((id) => ids.has(id)).length }; };
    const porPrograma = (p) => (p.modulos || []).flatMap((m) => [...leccionesMateria(m), ...(m.temas_lecciones || []).flat()]);
    const escalones = (d.carreras.escalones || []).map((e) => {
      const ps = (d.carreras.programas || []).filter((p) => p.escalon === e.id && !p.sintesis);
      return { titulo: e.n + ". " + e.titulo, href: "#/" + e.id, detalle: ps.length + " programas de origen", ...contar(ps.flatMap(porPrograma)) };
    });
    const empresas = contar((d.practica.rutas || []).flatMap((r) => r.lecciones.map((l) => l.id)));
    const carrera = contar([...(d.carreras.modulos || []).flatMap((m) => m.lecciones.map((l) => l.id)), ...(escuela.carreras || []).flatMap((c) => c.modulos.flatMap(leccionesMateria))]);
    return `<details class="card" id="temario-fuentes-programas">
      <summary><b>Programas de origen</b> · ver aportes y planes</summary>
      <p>Explorá los planes de origen y sus aportes al programa central. Una misma lección puede pertenecer a varios planes: se estudia una sola vez. Las cifras cuentan enlaces al temario, no equivalencias ni acreditaciones académicas.</p>
      <div class="grid cols-2">${[...escalones,
        { titulo: "Programas de empresas", href: "#/practica", detalle: (d.practica.rutas || []).length + " rutas prácticas", ...empresas },
        { titulo: "Programas de Learn", href: "#/carreras-universitarias", detalle: "Ciclo básico, AI Engineer y Ciencia de Datos", ...carrera }
      ].map((f) => `<a class="card fuente-programa" href="${f.href}"><b>${esc(f.titulo)}</b><span class="small muted">${esc(f.detalle)}</span><span>${f.dentro} de ${f.total} lecciones vinculadas están en el temario</span></a>`).join("")}</div>
      <p class="small muted">La revisión de contenidos continúa. Los aportes aún no integrados siguen accesibles desde sus programas; se incorporarán según su conocimiento, sin duplicar lecciones.</p>
    </details>`;
  }

  // ---------- diccionario de conceptos ----------
  // data/diccionario.json: cada término tiene "variantes" (las formas en que aparece en el texto).
  // Al mostrar una lección o una novedad, se buscan esas variantes y se convierten en botones que abren la ventana del término.
  let dicc = null;
  async function diccionario(alAvanzar) {
    if (dicc) { if (alAvanzar) alAvanzar(true); return dicc; }
    const d = await cargar("data/diccionario.json", alAvanzar).catch(() => ({ terminos: [] }));
    const porId = new Map(), porVariante = new Map();
    for (const t of d.terminos || []) {
      porId.set(t.id, t);
      for (const v of [t.termino, ...(t.variantes || [])]) {
        const k = v.toLowerCase();
        if (!porVariante.has(k)) porVariante.set(k, t);
      }
    }
    // Para buscar rápido: por cada primera letra, los largos de las variantes que empiezan con ella, de mayor a menor.
    // Antes era una sola expresión regular con más de 20.000 variantes: en las pruebas tardaba decenas de segundos en marcar las
    // novedades en el celular. Esta búsqueda da lo mismo (la variante más larga, sin letra, número ni _ pegados antes
    // o después) en milésimas. La expresión regular queda solo para textos raros (ver buscarTerminos).
    const largos = new Map();
    for (const k of porVariante.keys()) {
      if (!k) continue;
      if (!largos.has(k[0])) largos.set(k[0], new Set());
      largos.get(k[0]).add(k.length);
    }
    for (const [c, xs] of largos) largos.set(c, [...xs].sort((a, b) => b - a));
    let reLenta = null;
    const re = () => {
      if (reLenta) return reLenta;
      const variantes = [...porVariante.keys()].sort((a, b) => b.length - a.length);
      const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      try { reLenta = new RegExp(`(?<![\\p{L}\\p{N}_])(?:${variantes.map(escRe).join("|")})(?![\\p{L}\\p{N}_])`, "giu"); }
      catch (e) { reLenta = new RegExp(`(?:^|\\b)(?:${variantes.map(escRe).join("|")})(?=\\b|$)`, "gi"); }
      return reLenta;
    };
    dicc = { terminos: d.terminos || [], porId, porVariante, largos, re, hay: porVariante.size > 0 };
    return dicc;
  }

  // Devuelve las apariciones de términos en un texto, en orden: [{ index, txt }].
  const LETRA = /[\p{L}\p{N}_]/u;
  function buscarTerminos(texto) {
    const bajo = texto.toLowerCase();
    const res = [];
    if (bajo.length !== texto.length) { // alguna letra cambia de largo al pasar a minúscula: se usa la expresión regular
      const re = dicc.re();
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(texto))) res.push({ index: m.index, txt: m[0] });
      return res;
    }
    const n = texto.length, letra = new Uint8Array(n + 1);
    for (let i = 0; i < n;) {
      const cp = texto.codePointAt(i), w = cp > 0xffff ? 2 : 1;
      const es = LETRA.test(String.fromCodePoint(cp)) ? 1 : 0;
      letra[i] = es;
      if (w === 2) letra[i + 1] = es;
      i += w;
    }
    for (let i = 0; i < n;) {
      const ls = (i === 0 || !letra[i - 1]) && dicc.largos.get(bajo[i]);
      let hallado = 0;
      if (ls) {
        for (const L of ls) {
          if (i + L > n || (i + L < n && letra[i + L])) continue;
          if (dicc.porVariante.has(bajo.substr(i, L))) { hallado = L; break; }
        }
      }
      if (hallado) { res.push({ index: i, txt: texto.substr(i, hallado) }); i += hallado; }
      else i++;
    }
    return res;
  }

  const NO_MARCAR = "a, button, code, pre, kbd, h1, input, select, textarea, label, script, style, svg, canvas, .mermaid, .katex, .formula, .widget, .termino, .chart-box, .no-terminos, .editor, .n-imagen";

  // Convierte en botones los términos del diccionario dentro de cada contenedor.
  // Marca solo la primera aparición de cada término por contenedor, para no llenar el texto de subrayados.
  function marcarTerminos(contenedores, ambito, excluir) {
    if (!dicc || !dicc.hay) return;
    const lista = contenedores && contenedores.nodeType === 1 ? [contenedores] : [...(contenedores || [])];
    for (const raiz of lista) {
      const vistos = new Set(excluir ? [excluir] : []);
      const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (!n.nodeValue.trim() || (n.parentElement && n.parentElement.closest(NO_MARCAR)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
      });
      const nodos = [];
      while (walker.nextNode()) nodos.push(walker.currentNode);
      for (const nodo of nodos) {
        const texto = nodo.nodeValue;
        let ultimo = 0;
        const frag = document.createDocumentFragment();
        let cambio = false;
        for (const m of buscarTerminos(texto)) {
          const t = dicc.porVariante.get(m.txt.toLowerCase());
          if (!t || vistos.has(t.id) || (t.ambito && ambito && !t.ambito.includes(ambito))) continue;
          vistos.add(t.id);
          frag.appendChild(document.createTextNode(texto.slice(ultimo, m.index)));
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "termino";
          btn.dataset.t = t.id;
          btn.title = `${t.termino}: ${t.corto}`;
          btn.textContent = m.txt;
          frag.appendChild(btn);
          ultimo = m.index + m.txt.length;
          cambio = true;
        }
        if (cambio) {
          frag.appendChild(document.createTextNode(texto.slice(ultimo)));
          nodo.parentNode.replaceChild(frag, nodo);
        }
      }
    }
  }

  // ventana (modal) del término: se abre encima de la página, sin salir de ella.
  // Cada término abierto suma un paso al historial del navegador, así el botón Volver del celular
  // (o el gesto de deslizar) vuelve al término anterior o cierra la ventana, en vez de salir de la página.
  const modalCharts = [];
  let modalFoco = null;
  const profModal = () => (history.state && history.state.modal ? history.state.prof || 1 : 0);
  function crearModal() {
    let fondo = document.getElementById("modal-termino");
    if (fondo) return fondo;
    fondo = document.createElement("div");
    fondo.id = "modal-termino";
    fondo.className = "modal-fondo";
    fondo.hidden = true;
    fondo.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" tabindex="-1">
      <div class="modal-barra">
        <button type="button" class="btn secondary modal-atras" hidden>← Volver</button>
        <span class="small muted">Diccionario de IA</span>
        <button type="button" class="modal-cerrar" aria-label="Cerrar">${Ico("cerrar")}</button>
      </div>
      <div class="modal-cuerpo"></div>
    </div>`;
    document.body.appendChild(fondo);
    fondo.addEventListener("click", (e) => { if (e.target === fondo) pedirCerrarTermino(); });
    fondo.querySelector(".modal-cerrar").addEventListener("click", pedirCerrarTermino);
    fondo.querySelector(".modal-atras").addEventListener("click", () => { if (profModal() > 1) history.back(); else pedirCerrarTermino(); });
    return fondo;
  }

  // cerrar a pedido (✕, Escape, tocar afuera): saca del historial los pasos de la ventana
  function pedirCerrarTermino() {
    const p = profModal();
    const fondo = document.getElementById("modal-termino");
    if (p > 0 && fondo && !fondo.hidden) history.go(-p); // el popstate la cierra
    else cerrarTermino();
  }

  function cerrarTermino() {
    const fondo = document.getElementById("modal-termino");
    if (!fondo || fondo.hidden) return;
    while (modalCharts.length) { try { modalCharts.pop().destroy(); } catch (e) { /* nada */ } }
    if (hayVoz()) Voz.alCerrarModal();
    fondo.hidden = true;
    fondo.querySelector(".modal-cuerpo").innerHTML = "";
    document.body.classList.remove("modal-abierto");
    if (Rutas.actual().startsWith("#/diccionario/") && !profModal()) {
      history.replaceState(history.state, "", Rutas.url("#/diccionario"));
      rutaMostrada = Rutas.actual();
    }
    if (modalFoco && document.body.contains(modalFoco)) modalFoco.focus({ preventScroll: true });
    modalFoco = null;
  }

  const TIPOS_TERMINO = { concepto: "Concepto", modelo: "Modelo", herramienta: "Herramienta", empresa: "Empresa u organización" };
  const ESTADOS_TERMINO = { activo: "Activo", renombrado: "Renombrado", discontinuado: "Discontinuado" };
  // data/diccionario_usos.json: en qué lecciones aparece cada término (lo arma tools/diccionario_usos.py).
  let usosDicc = null;
  async function pintarUsos(t, caja) {
    if (!caja) return;
    try {
      if (!usosDicc) usosDicc = cargar("data/diccionario_usos.json").catch(() => ({ usos: {} }));
      const [u, { indice }] = await Promise.all([usosDicc, datos()]);
      const titulos = new Map(leccionesPublicadas(indice).map((l) => [l.id, l.titulo]));
      const info = (u.usos || {})[t.id];
      const ids = ((info && info.lecciones) || []).filter((id) => titulos.has(id) && id !== t.leccion);
      if (!ids.length || !caja.isConnected) return;
      const resto = info.total - ids.length - (t.leccion ? 1 : 0);
      caja.innerHTML = `<b>Aparece en estas lecciones:</b><ul>${ids.map((id) => `<li><a href="#/leccion/${esc(id)}">${esc(id)} · ${esc(titulos.get(id))}</a></li>`).join("")}</ul>${resto > 0 ? `<p class="small muted">Y en ${resto} lecciones más.</p>` : ""}`;
    } catch (e) { /* sin conteo: no se muestra */ }
  }

  async function abrirTermino(id, opc = {}) {
    await diccionario();
    const t = dicc.porId.get(id);
    if (!t) return;
    const fondo = crearModal();
    const yaAbierta = !fondo.hidden;
    if (!yaAbierta) modalFoco = document.activeElement;
    if (!opc.sinHistoria) history.pushState(Object.assign({}, history.state, { modal: id, prof: (yaAbierta ? profModal() : 0) + 1 }), "");
    while (modalCharts.length) { try { modalCharts.pop().destroy(); } catch (e) { /* nada */ } }
    const cuerpo = fondo.querySelector(".modal-cuerpo");
    const rel = (t.relacionados || []).map((r) => dicc.porId.get(r)).filter(Boolean);
    const reemp = t.reemplazo && dicc.porId.get(t.reemplazo);
    const tipo = t.tipo && t.tipo !== "concepto" ? TIPOS_TERMINO[t.tipo] : "";
    cuerpo.innerHTML = `
      <h2 id="modal-titulo" style="margin-top:0">${esc(t.termino)}</h2>
      <div style="margin-bottom:8px"><span class="chip">en inglés: ${esc(t.en)}</span> <span class="chip accent">${esc(t.categoria)}</span>${tipo ? ` <span class="chip">${esc(tipo)}</span>` : ""}${t.estado && t.estado !== "activo" ? ` <span class="chip estado-${esc(t.estado)}">${esc(ESTADOS_TERMINO[t.estado] || t.estado)}</span>` : ""}
        ${hayVoz() ? `<button type="button" class="chip-btn voz-termino no-voz">${Ico("parlante")} Escuchar</button>` : ""}</div>
      ${t.estado && t.estado !== "activo" ? `<p class="aviso no-voz">${esc(t.estado_nota || "")}${reemp ? ` <button type="button" class="chip-btn" data-t="${esc(reemp.id)}">Ver ${esc(reemp.termino)}</button>` : ""}</p>` : ""}
      <p class="lead modal-corto">${esc(t.corto)}</p>
      <div class="modal-visual"></div>
      <div class="modal-texto">${md(t.explicacion)}</div>
      ${t.analogia ? `<div class="analogia"><b>${Ico("lupa")} Para imaginarlo</b>${md(t.analogia)}</div>` : ""}
      ${rel.length ? `<div class="modal-rel"><b>Conceptos relacionados:</b> ${rel.map((r) => `<button type="button" class="chip-btn" data-t="${esc(r.id)}">${esc(r.termino)}</button>`).join(" ")}</div>` : ""}
      ${(t.videos || []).length ? `<div class="modal-videos no-voz"><b>${Ico("play")} Para verlo en video</b><ul>${t.videos.map((v) => {
        const det = [v.canal, Number.isFinite(v.vistas) ? `${cifraCorta(v.vistas)} vistas` : "", v.idioma === "en" ? "en inglés" : "en español"].filter(Boolean).join(" · ");
        return `<li><a href="${esc(safeUrl(v.url))}" target="_blank" rel="noopener noreferrer">${esc(v.titulo)}</a>${det ? ` <span class="small muted">(${esc(det)})</span>` : ""}</li>`;
      }).join("")}</ul></div>` : ""}
      <div class="modal-usos no-voz"></div>
      <div class="modal-pie small">
        ${t.leccion ? `<a href="#/leccion/${esc(t.leccion)}">Ver la lección ${esc(t.leccion)} →</a>` : ""}
        <a href="#/diccionario">Ver todo el diccionario →</a>
      </div>
      ${t.revisado ? `<p class="small muted no-voz">Revisado el ${esc(t.revisado.split("-").reverse().join("/"))}.</p>` : ""}`;
    pintarUsos(t, cuerpo.querySelector(".modal-usos"));
    fondo.querySelector(".modal-atras").hidden = profModal() < 2;
    fondo.hidden = false;
    document.body.classList.add("modal-abierto");
    const vis = cuerpo.querySelector(".modal-visual");
    for (const b of t.visual || []) vis.appendChild(renderBloque(b, modalCharts));
    renderMermaid(vis);
    marcarTerminos(cuerpo.querySelector(".modal-texto"), null, t.id);
    cuerpo.querySelectorAll(".modal-pie a").forEach((a) => a.addEventListener("click", (e) => {
      if ((a.dataset.ruta || a.getAttribute("href")) === Rutas.actual()) { e.preventDefault(); pedirCerrarTermino(); } // ya estás en esa página: solo se cierra
    }));
    cuerpo.querySelector(".voz-termino")?.addEventListener("click", () => Voz.reproducir(Voz.segmentosDe(cuerpo), { titulo: t.termino, tipo: "termino" }));
    if (hayVoz() && Voz.info.tipo === "termino") Voz.detener(true);
    fondo.querySelector(".modal").scrollTop = 0;
    fondo.querySelector(".modal").focus({ preventScroll: true });
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("button.termino, button.chip-btn[data-t]");
    if (b && b.dataset.t) { e.preventDefault(); abrirTermino(b.dataset.t); }
  });
  document.addEventListener("keydown", (e) => {
    const fondo = document.getElementById("modal-termino");
    if (!fondo || fondo.hidden) return;
    if (e.key === "Escape") { pedirCerrarTermino(); return; }
    if (e.key === "Tab") {  // mantener el foco dentro de la ventana
      const f = [...fondo.querySelectorAll("button, a[href], input, select, [tabindex]")].filter((x) => !x.hidden && x.offsetParent !== null);
      if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  // ---------- voz ----------
  const hayVoz = () => !!(window.Voz && window.Voz.soportado);
  const botonVoz = (clase, texto, extra = "") => (hayVoz() ? `<button type="button" class="btn secondary voz-btn ${clase}" ${extra}>${texto}</button>` : "");
  function ordenLecciones(indice, fam = "teoria") { return leccionesPublicadas(indice).filter((l) => familia(l) === fam).sort((a, b) => a.orden - b.orden); }
  const famDe = (indice, id) => familia(leccionesPublicadas(indice).find((l) => l.id === id));
  const ordenParaVoz = (indice, fam = "teoria") => ordenLecciones(indice, fam).map((l) => ({ id: l.id, titulo: l.titulo }));
  // empieza la lectura continua en una lección (la primera sin estudiar, si no se indica otra)
  let ordenVozElegido = null;
  function escucharLecciones(indice, desde, fam, ordenElegido) {
    fam = fam || (desde ? famDe(indice, desde) : "teoria");
    const orden = ordenElegido || ordenLecciones(indice, fam);
    ordenVozElegido = orden;
    if (!orden.length || !hayVoz()) return;
    const est = leer(LS_ESTUDIADAS);
    const reciente=AV.continuarGeneral(AV.leer(almacen)||AV.vacio(),new Set(orden.map(l=>l.id)));
    const meta = (desde && orden.find((l) => l.id === desde)) || (reciente && Voz.punto(reciente) && orden.find(l=>l.id===reciente)) || orden.find((l) => !est[l.id]) || orden[0];
    const id = meta.id;
    Voz.seguirLecciones = true;
    if (Voz.tieneAudio(id)) {
      // con audio grabado arranca ya, dentro del toque (así el iPhone lo deja sonar), y después se muestra la lección
      Voz.reproducir([], { titulo: meta.titulo, tipo: "leccion", id, clave: id, orden: orden.map((l) => ({ id: l.id, titulo: l.titulo })) });
      if (Rutas.actual() !== "#/leccion/" + id) Rutas.ir("#/leccion/" + id);
      return;
    }
    Voz.desbloquear();
    Voz.pendiente = id;
    if (Rutas.actual() === "#/leccion/" + id) router(); else Rutas.ir("#/leccion/" + id);
  }
  function leerLeccion(L, id, indice, ordenElegido, inicio=false, pausado=false) {
    const raiz = app.querySelector("article.leccion");
    const orden = ordenElegido || ordenVozElegido || ordenLecciones(indice, famDe(indice, id));
    Voz.reproducir(Voz.segmentosDe(raiz), { inicio, pausado, titulo: L.titulo, tipo: "leccion", id, clave: id, raiz, orden: orden.map((l) => ({ id: l.id, titulo: l.titulo })) });
  }
  // lee una novedad (raiz = su tarjeta) o todas las tarjetas que hay dentro de raiz
  function leerNoticias(raiz, titulo) {
    const tarjetas = raiz.matches(".noticia") ? [raiz] : [...raiz.querySelectorAll(".noticia")];
    const cola = tarjetas.filter((t) => t.dataset.id).map((t) => ({ clave: "noticia:" + t.dataset.id, titulo: t.querySelector("h3")?.textContent || titulo, raiz: t }));
    Voz.reproducir(Voz.segmentosDe(raiz), { titulo, tipo: "noticias", cola });
  }
  app.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".voz-noticia");
    if (b) leerNoticias(b.closest(".noticia"), "Novedad");
  });

  // ---------- vistas ----------
  // tarjeta "Continuar donde quedaste" de la portada: la última lección abierta y otros cursos empezados
  function tarjetaContinuar(d) {
    const a = avanceDe(d);
    const pubS = publicadasDe(d);
    const id = AV.continuarGeneral(a, pubS);
    if (!id) return "";
    const metas = new Map(leccionesPublicadas(d.indice).map((l) => [l.id, l]));
    const cs = cursosCertificables(d);
    const curso = cs.find(c=>c.id===leer("learn.origen."+id).plan)||cs.find((c) => c.lecciones.includes(id));
    const f = curso ? desgloseAvance(d).porId.get(curso.id) : null;
    const lt = lecturaTexto(a, id);
    const vistos = new Set([id]);
    const otros = Object.entries(a.cursos).filter(([cid, m]) => (!curso || cid !== curso.id) && pubS.has(m.id) && cs.some((c) => c.id === cid))
      .sort((x, y) => y[1].t - x[1].t).filter(([, m]) => !vistos.has(m.id) && vistos.add(m.id)).slice(0, 3)
      .map(([cid, m]) => `<a href="#/leccion/${esc(m.id)}">${esc(cs.find((c) => c.id === cid).titulo)}</a>`);
    const posAudio=window.Voz?.punto(id);
    const datosL = [esc(id),posAudio?("Audio · parte "+(posAudio.seg+1)+" de "+posAudio.total):"", curso ? esc(curso.titulo) : "", lt ? lt.charAt(0).toUpperCase() + lt.slice(1) + " de la lección" : "", f ? `Tu avance en este curso: ${pctTexto(f.pr)} (${textoUnidades(f)})` : ""].filter(Boolean);
    return `<a class="card card-practica continuar" href="#/leccion/${esc(id)}">
        <span class="chip accent">Continuar donde quedaste</span>
        <h2>${esc((metas.get(id) || {}).titulo || id)}</h2>
        <span class="small muted">${datosL.join(" · ")}</span>
      </a>
      ${otros.length ? `<p class="small" style="margin:8px 0 0">También empezaste: ${otros.join(" · ")}. Tu avance por curso está en <a href="#/progreso">Progreso</a>.</p>` : ""}`;
  }

  async function vistaInicio() {
    const d = await datos();
    const { temario, indice, noticias, progreso, practica, carreras } = d;


    const pub = ordenProgramaCompleto(d);
    const origenes = carreras.programas.filter(p => !p.sintesis).length;
    const total = idsProgramaCompleto(temario).length;
    const hechas = leer(LS_ESTUDIADAS);
    const estudiadas = pub.filter(l => hechas[l.id]).length;
    const ult = (noticias.noticias || []).slice().sort(masNuevaPrimero).slice(0, 5);

    app.innerHTML = `
      <section class="hero" id="inicio-portada">
        <canvas class="helice" data-avance="${Math.round(100*estudiadas/Math.max(1,total))}" aria-hidden="true"></canvas>
        <div class="inicio-texto">
          <span class="inicio-marca">${Ico("temario")} Programa Unificado de IA</span>
          <h1>El conocimiento de muchas instituciones. <em>El poder de aprender en un solo lugar.</em></h1>
          <p class="lead">Estudiá inteligencia artificial desde los fundamentos hasta la investigación avanzada. Aprovechá lo que comparten universidades y empresas sin volver a cursar las mismas lecciones.</p>
          <div class="btn-row">${botonesLearn(d)} <a class="btn secondary" href="#/temario">Explorar el programa</a></div>
        </div>
        <div class="inicio-pie">
          <a href="#/progreso">${Ico("subida")} ${estudiadas} de ${total} lecciones estudiadas</a>
          ${botonVoz("voz-todas", Ico("auriculares")+" Escuchar lecciones")}
        </div>
      </section>
      ${tarjetaContinuar(d)}
      <div class="inicio-actualidad"><h2>Tu plan de estudios</h2><a href="#/temario/mapa">Mapa de conocimientos →</a></div>
      <div class="inicio-avance" aria-label="Áreas del programa"></div>
      <details class="card" id="inicio-origenes"><summary>Programas de origen<small>${origenes} planes y ${practica.rutas.length} rutas prácticas</small></summary>
        <div class="btn-row">${carreras.escalones.map(e=>`<a class="btn secondary" href="#/${esc(e.id)}">${esc(e.titulo)}</a>`).join("")}<a class="btn secondary" href="#/practica">Empresas</a></div>
      </details>
      <div class="inicio-actualidad"><h2>Al día en Learn</h2><a href="#/noticias">${(noticias.noticias || []).length} novedades →</a></div>
      <div class="grid" style="margin-top:16px">
        <div class="card">
          <h3 style="margin-top:0">Últimas lecciones</h3>
          <ul class="lista-lecciones">
            ${pub.slice().sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "") || b.id.localeCompare(a.id)).slice(0, 6).map((l) => `
              <li><span class="lid">${esc(l.id)}</span><a href="#/leccion/${esc(l.id)}">${esc(l.titulo)}</a>
              <span class="estado">${l.tipo === "novedad" ? '<span class="chip accent">novedad</span>' : ""}${leer(LS_ESTUDIADAS)[l.id] ? `<span class="chip ok">${Ico("check")}</span>` : ""}</span></li>`).join("")}
          </ul>
        </div>

      </div>

      <h2>Últimas novedades ${botonVoz("voz-ultimas", `${Ico("parlante")} Escuchar`)}</h2>
      <div class="grid" id="ultimas">${ult.map(tarjetaNoticia).join("")}</div>
      <p><a href="#/noticias">Ver todas las novedades →</a></p>
    `;
    app.querySelector(".inicio-avance").innerHTML = temario.bloques.map((b,i) => {
      const ids = b.modulos.flatMap(m => m.lecciones.map(l => l.id));
      const n = ids.filter(id => hechas[id]).length;
      return `<a href="#/temario/${esc(b.modulos[0].id)}"><span><b>${i+1}.</b> ${esc(b.titulo)}</span><small>${n}/${ids.length}</small><div class="barra"><span style="width:${100*n/ids.length}%"></span></div></a>`;
    }).join("");
    pieActualizacion(progreso);
    window.LearnHelice?.iniciar(app.querySelector(".hero .helice"));
    await diccionario();
    if (app.dataset.vista !== "inicio") return;
    marcarTerminos(app.querySelectorAll(".noticia"), "noticias");
    app.querySelector(".voz-todas")?.addEventListener("click", () => escucharLecciones(indice, undefined, undefined, ordenProgramaCompleto(d)));
    app.querySelector(".voz-ultimas")?.addEventListener("click", () => leerNoticias(document.getElementById("ultimas"), "Últimas novedades"));
  }

  // Imagen de la novedad (data/noticias.json, campo "imagen"): la de la publicación original, enlazada desde su
  // servidor, con carga diferida y crédito. Si no carga, se oculta (ver "error" más abajo). Spec: docs/specs/imagen-noticias.md
  function imagenNoticia(n) {
    const im = n.imagen;
    if (!im || !safeUrl(im.url) || safeUrl(im.url) === "#") {
      return `<div class="n-imagen n-sin-imagen no-voz" aria-hidden="true"><span>${esc(n.categoria || "Novedad")}</span></div>`;
    }
    return `<figure class="n-imagen no-voz${im.encuadre === "contener" ? " contener" : ""}">
        <a href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener noreferrer" tabindex="-1"><img src="${esc(safeUrl(im.url))}" alt="${esc(im.alt || "")}" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="1200" height="630"></a>
        <figcaption>Imagen: ${esc(im.credito || n.fuente || "")}</figcaption>
      </figure>`;
  }
  // Si una imagen de novedad no carga (la fuente la movió o no deja mostrarla), la tarjeta queda sin imagen.
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img && img.tagName === "IMG" && img.closest && img.closest(".n-imagen")) img.closest(".n-imagen").classList.add("no-cargo");
  }, true);

  function tarjetaNoticia(n) {
    return `<article class="card noticia" id="noticia-${esc(n.id)}" data-id="${esc(n.id)}">
      ${imagenNoticia(n)}
      <div class="meta"><span>${esc(fechaLarga(n.fecha))}</span><span class="chip">${esc(n.categoria)}</span>${n.origen ? `<span>${esc(n.origen)}</span>` : ""}</div>
      <h3>${esc(n.titulo)}</h3>
      <div class="n-resumen">${esc(n.resumen)}</div>
      ${n.por_que_importa ? `<div class="importa n-importa"><b>Por qué importa:</b> ${esc(n.por_que_importa)}</div>` : ""}
      <div class="meta">Fuente: <a href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener noreferrer">${esc(n.fuente)}</a>
        ${n.leccion ? ` · <a href="#/leccion/${esc(n.leccion)}">Lección relacionada</a>` : ""}
        ${hayVoz() ? ` · <button type="button" class="enlace-btn voz-noticia no-voz">${Ico("parlante")} Escuchar</button>` : ""}</div>
      ${compartirNoticia(n)}
    </article>`;
  }

  // Compartir una novedad (spec docs/specs/compartir-linkedin.md). Cada novedad tiene su página novedades/<id>/ con
  // las etiquetas Open Graph (la arma tools/compartir_novedades.py); LinkedIn lee esa página y muestra título,
  // resumen e imagen. El botón usa el enlace público de LinkedIn para compartir: sin API, sin claves y sin cuentas.
  function urlCompartirNoticia(id) {
    const raiz = (window.Rutas && window.Rutas.raiz) || new URL(".", document.baseURI).href;
    return raiz + "novedades/" + encodeURIComponent(id) + "/";
  }
  // Post para LinkedIn (pedidos del responsable, 31/12/2026). Un solo toque: el botón Compartir (logo de LinkedIn) abre
  // LinkedIn con el post ya escrito (en el celular, con un enlace más liviano; ver el manejador de clics): la novedad completa (título, resumen, por qué importa y fuente), con formato, y al
  // final "Entérate al instante..." con el enlace a la página de Novedades de Learn (pedido del responsable: el post ya
  // trae todo el detalle; la vista previa sale de las etiquetas og de novedades/index.html, con la imagen de Learn).
  // El texto también se copia en silencio, por si LinkedIn no lo pone.
  // Spec: docs/specs/compartir-linkedin.md
  const LEMA_LEARN = "Inteligencia Artesanal para Dominar la Era Artificial";
  // LinkedIn no acepta negrita ni cursiva: se usan letras Unicode de negrita y cursiva (sin serifa), con moderación
  // (título, rótulos y lema), nunca en el enlace. Las tildes y la ñ quedan como marca combinada sobre la letra.
  function letraUnicode(texto, estilo) {
    const may = estilo === "b" ? 0x1D5D4 : 0x1D608, min = estilo === "b" ? 0x1D5EE : 0x1D622;
    return String(texto || "").normalize("NFD").replace(/[A-Za-z0-9]/g, (c) => {
      const k = c.charCodeAt(0);
      if (k >= 65 && k <= 90) return String.fromCodePoint(may + k - 65);
      if (k >= 97 && k <= 122) return String.fromCodePoint(min + k - 97);
      return estilo === "b" ? String.fromCodePoint(0x1D7EC + k - 48) : c;
    }).normalize("NFC");
  }
  const negrita = (t) => letraUnicode(t, "b"), cursiva = (t) => letraUnicode(t, "i");
  const FINAL_POST = "Entérate al instante de todas las últimas noticias de inteligencia artificial desde las novedades de Learn:";
  // Hashtags del post: los generales de Learn y el de la categoría de la novedad.
  const HASHTAG_CATEGORIA = { Modelos: "ModelosDeIA", Imagen: "ImágenesConIA", Voz: "VozConIA", Seguridad: "Ciberseguridad", Políticas: "RegulaciónDeLaIA" };
  function hashtagsNoticia(n) {
    const cat = n.categoria ? HASHTAG_CATEGORIA[n.categoria] || String(n.categoria).replace(/[^\p{L}\p{N}]/gu, "") : "";
    return ["InteligenciaArtificial", "IA", cat, "Learn"].filter(Boolean).map((h) => "#" + h).join(" ");
  }
  // Post completo, con el enlace de la novedad al final (novedades/<id>/: trae la foto de la noticia en la vista previa y
  // lleva a esa novedad en Novedades). En la computadora va escrito en linkedin.com; en el celular se copia para pegarlo.
  function textoPostNoticia(n) {
    const partes = [negrita(n.titulo), n.resumen];
    if (n.por_que_importa) partes.push(negrita("Por qué importa:") + " " + n.por_que_importa);
    partes.push(negrita("Fuente:") + " " + n.fuente, cursiva(LEMA_LEARN), hashtagsNoticia(n), FINAL_POST + "\n" + urlCompartirNoticia(n.id));
    return partes.filter(Boolean).join("\n\n");
  }
  const enlaceLinkedIn = (t) => "https://www.linkedin.com/feed/?shareActive=true&text=" + encodeURIComponent(t);
  // En el celular la app de LinkedIn no toma el texto de ningún enlace (probado en iPhone el 31/12 con cinco formas) y el
  // cuadro de LinkedIn en el navegador (share-offsite) junta todos los párrafos al pegar y al publicar (capturas del
  // responsable, 01/01/2027, con texto plano en la 2.23.6 y con HTML en la 2.23.7 y 2.23.9). Por eso en el celular el
  // toque copia el post completo, con el enlace, y abre la app de LinkedIn (este enlace lo abre la app, no el navegador),
  // donde se pega en el cuadro de publicar.
  const ENLACE_LINKEDIN_APP = "https://www.linkedin.com/feed/?shareActive=true";
  const esCelular = () => !!(window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches);
  // Logo "in" de LinkedIn dibujado en línea (sin cargar nada de afuera); toma el color del texto del botón
  const LOGO_LI = '<svg class="ico-li" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="currentColor"/><g class="ico-li-letras"><rect x="5.6" y="9.6" width="3.2" height="9"/><circle cx="7.2" cy="6.6" r="1.85"/><path d="M10.9 9.6h3.05v1.35c.45-.85 1.55-1.6 3.15-1.6 2.6 0 3.3 1.7 3.3 4v5.25h-3.2v-4.6c0-1.15-.25-2.1-1.45-2.1-1.25 0-1.65.9-1.65 2.1v4.6h-3.2z"/></g></svg>';
  function compartirNoticia(n) {
    if (!n.id) return "";
    const u = urlCompartirNoticia(n.id);
    const movil = esCelular();
    const texto = textoPostNoticia(n);
    const href = movil ? ENLACE_LINKEDIN_APP : enlaceLinkedIn(texto);
    return `<div class="n-compartir no-voz">
        <a class="btn-compartir-li" href="${esc(href)}" target="_blank" rel="noopener noreferrer" data-texto="${esc(texto)}"${movil ? ' data-movil="1"' : ""} aria-label="Compartir en LinkedIn: ${esc(n.titulo)}">${LOGO_LI} Compartir</a>
        <button type="button" class="btn-copiar-n" data-copiar="${esc(u)}" aria-label="Copiar enlace de la novedad">${Ico("enlace")} Copiar enlace</button>
      </div>`;
  }
  // Copia sin esperar: el toque tiene que seguir abriendo LinkedIn en el mismo gesto. Solo texto plano, con sus saltos de
  // línea reales. Si no hay portapapeles moderno, copia con un cuadro de texto oculto (funciona en Safari del iPhone).
  function copiarTexto(t) {
    const c = navigator.clipboard;
    if (c && c.writeText) return c.writeText(t);
    try {
      const ta = document.createElement("textarea");
      ta.value = t; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, t.length);
      const ok = document.execCommand("copy"); ta.remove();
      return ok ? Promise.resolve() : Promise.reject(new Error("sin portapapeles"));
    } catch (e) { return Promise.reject(e); }
  }
  // Aviso breve abajo de la pantalla, que se cierra solo
  let avisoTimer = 0;
  function avisoBreve(texto) {
    let el = document.getElementById("n-aviso-copiado");
    if (!el) {
      el = document.createElement("div");
      el.id = "n-aviso-copiado"; el.className = "n-aviso"; el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = texto; el.classList.add("visible");
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => el.classList.remove("visible"), 8000);
  }
  document.addEventListener("click", (e) => {
    const li = e.target.closest && e.target.closest(".btn-compartir-li[data-texto]");
    if (li) {
      // el post completo con formato queda copiado; en el celular hay que pegarlo en el cuadro de LinkedIn
      const p = copiarTexto(li.dataset.texto);
      if (li.dataset.movil) {
        // el enlace se abre en el mismo toque (si se demora, el teléfono no abre la app); el aviso queda a la vuelta
        avisoBreve("Texto copiado: pegalo en LinkedIn");
        p.catch(() => avisoBreve("No se pudo copiar el texto"));
      } else p.catch(() => {});
      return;
    }
    const b = e.target.closest && e.target.closest(".btn-copiar-n[data-copiar]");
    if (!b) return;
    const t = b.dataset.copiar;
    const antes = b.innerHTML;
    copiarTexto(t).then(() => {
      b.innerHTML = `${Ico("check")} Enlace copiado`;
      setTimeout(() => { b.innerHTML = antes; }, 2000);
    }, () => window.prompt("Copiá el enlace:", t));
  });
  // Al llegar desde un enlace compartido (novedades/#noticia-<id>), la página baja a esa novedad y la resalta.
  // Si ya pasó al archivo, abre el archivo primero.
  async function irANoticiaDelEnlace() {
    const m = /^#noticia-([A-Za-z0-9-]+)$/.exec(location.hash || "");
    if (!m) return;
    const sel = "#noticia-" + m[1];
    let card = document.querySelector("#lista-noticias " + sel);
    if (!card) {
      const arch = document.getElementById("archivo-noticias");
      if (arch && !arch.open) {
        arch.open = true;
        for (let i = 0; i < 40 && !arch.querySelector(sel); i++) await new Promise((r) => setTimeout(r, 100));
      }
      card = document.querySelector(sel);
    }
    if (!card) return;
    card.classList.add("n-destacada");
    // las imágenes y el gráfico terminan de dibujarse después y empujan la página: se vuelve a ubicar si no te moviste
    let ultimo = null;
    const ir = () => {
      if (ultimo !== null && Math.abs(window.scrollY - ultimo) > 2) return;
      card.scrollIntoView({ block: "start" });
      ultimo = window.scrollY;
    };
    ir();
    setTimeout(ir, 400);
    setTimeout(ir, 1200);
  }

  async function vistaTemario(abrir) {
    const d = await datos();
    const { temario, indice } = d;
    const des = desgloseAvance(d), av = avanceDe(d);
    const pub = new Map(leccionesPublicadas(indice).map((l) => [l.id, l]));
    const est = leer(LS_ESTUDIADAS);
    const fuentes = temario.fuentes || {};
    const escuela = escuelaMenu || (escuelaMenu = await cargar("data/escuela.json").catch(() => ({ carreras: [] })));
    const mapaEns = mapaEnsenan(d.carreras);
    const perfiles = new Map();
    function vincular(nombre, ids) {
      for (const id of new Set(ids)) perfiles.set(id,[...(perfiles.get(id)||[]),nombre]);
    }
    vincular("AI Engineer",d.carreras.modulos.flatMap(m=>m.lecciones.map(l=>l.id)));
    for (const c of escuela.carreras) vincular(c.id==="ciclo-basico"?"Ciclo básico":"Ciencia de Datos",c.modulos.flatMap(leccionesMateria));
    app.innerHTML = `
      <h1>Programa Unificado de IA</h1>
      <div class="btn-row" id="temario-acciones">${botonesLearn(d)} <a class="btn secondary" href="#/certificacion">Evaluaciones y certificación</a></div>
      <div id="temario-filtros">
        <input type="search" id="buscar" placeholder="Buscar un tema o una institución…" aria-label="Buscar en el temario por tema o por institución">
        <select id="filtro" aria-label="Filtrar lecciones">
          <option value="todas">Todas</option><option value="publicadas">Publicadas</option>
          <option value="pendientes">Por publicar</option><option value="estudiadas">Estudiadas por mí</option>
        </select>
      </div>
      <div id="temario-mapa"></div>
      <p id="temario-resultados" role="status"></p>
      <div id="bloques">
      ${temario.bloques.map((b, i) => {
        const ids = b.modulos.flatMap((m) => m.lecciones.map((l) => l.id));
        const hechas=ids.filter(id=>est[id]).length, pct=AV.pctRedondo(100*hechas/(ids.length||1));
        return `<details class="bloque area-learn" id="temario-bloque-${esc(b.id.toLowerCase())}" ${b.modulos.some(m=>m.id===abrir)?"open":""}>
          <summary><span class="area-num">${String(i+1).padStart(2,"0")}</span><span class="area-titulo">${esc(b.titulo)}<small>${b.modulos.length} temas · ${hechas} de ${ids.length} lecciones estudiadas</small></span><strong>${pct} %</strong><progress max="${ids.length}" value="${hechas}"></progress></summary>
          ${b.modulos.map((m,j) => {
            const mp = m.lecciones.filter(l=>est[l.id]).length;
            const pc = AV.pctRedondo(100*mp/(m.lecciones.length||1));
            const nomProg = (pid) => { const q = ((d.carreras && d.carreras.programas) || []).find((y) => y.id === pid); return q ? `${String(q.institucion).split(",")[0]} · ${q.nombre}` : pid; };
            const comps = (m.complementos || []).map((c) => {
              const ls = c.lecciones.filter((x) => pub.has(x));
              if (!ls.length) return "";
              return `<li><span>${mdInline(c.tema)} <span class="small muted">(${esc(nomProg(c.programa))})</span></span><span class="pm-tema-lec no-voz">${ls.map((x) => `<a href="#/leccion/${esc(x)}">${Ico("libro")} ${esc(x)} · ${esc(pub.get(x).titulo)}</a>${est[x] ? ` <span class="chip ok">${Ico("check")}</span>` : ""}`).join("")}</span></li>`;
            }).join("");
            return `<details class="card modulo" id="mod-${esc(m.id)}" ${abrir===m.id?"open":""}>
              <summary><span>${i+1}.${j+1} · ${esc(m.titulo)}</span><small>${mp}/${m.lecciones.length} · ${pc} %</small></summary>
              <progress value="${mp}" max="${m.lecciones.length}"></progress>
              ${m.nota ? `<p class="small muted">${esc(m.nota)}</p>` : ""}
              ${(m.de || []).length ? `<p class="small muted pm-de">Sale de: ${m.de.map((x) => { const q = ((d.carreras && d.carreras.programas) || []).find((y) => y.id === x); return q ? `<a href="#/programa/${esc(q.id)}">${esc(String(q.institucion).split(",")[0])}</a>` : ""; }).filter(Boolean).join(" · ")}</p>` : ""}
              <ul class="lista-lecciones">
                ${m.lecciones.map((l, k) => {
                  const p = pub.has(l.id);
                  const ens = mapaEns.get(l.id) || [];
                  const txt = [l.id, l.titulo, l.seccion || "", ...(perfiles.get(l.id)||[]), ...ens.map((e) => e.corta + " " + e.p.nombre)].join(" ").toLowerCase();
                  // un módulo grande puede ordenar sus lecciones en secciones (campo opcional "seccion" de cada lección)
                  const sec = l.seccion && (k === 0 || m.lecciones[k - 1].seccion !== l.seccion) ? `<li class="seccion-mod"><b>${esc(l.seccion)}</b></li>` : "";
                  return sec + `<li class="${p ? "publicada" : "pendiente"}${est[l.id] ? " estudiada" : ""}" data-txt="${esc(txt)}">
                    <span class="lid">${esc(l.id)}</span>
                    <span class="ltit">${p ? `<a href="#/leccion/${esc(l.id)}">${esc(l.titulo)}</a>` : esc(l.titulo)}
                      ${[...(perfiles.get(l.id)||[]), ...(l.fuentes || [])].map((f) => `<span class="chip">${esc(f)}</span>`).join("")}${ensenanCorto(ens)}</span>
                    <span class="estado">${est[l.id] ? `<span class="chip ok">${Ico("check")} estudiada</span>` : p ? '<span class="chip accent">publicada</span>' : '<span class="small muted">próximamente</span>'}</span>
                  </li>`;
                }).join("") || '<li class="pendiente"><span class="small muted">Todavía no hay lecciones acá.</span></li>'}
              </ul>
              ${comps ? `<div class="complementos"><b class="small">Para completar temas de los programas</b><p class="small muted">Estas lecciones completan temas que este módulo trata más corto que el programa de origen. Ya son parte del Programa Unificado de IA: suman a tu avance y entran en el examen final.</p><ul class="pm-temas pm-temas-lec">${comps}</ul></div>` : ""}
            </details>`;
          }).join("")}
        </details>`;
      }).join("")}
      </div>
      <details id="temario-opciones"><summary>Audio, programas de origen y fuentes</summary>
      ${fuentesProgramaCompleto(d, escuela)}
      ${hayVoz() ? `<div class="btn-row">${botonVoz("voz-todas", `${Ico("auriculares")} Escuchar las lecciones seguidas`)}<span class="small muted">Retoma el audio guardado o empieza por la primera lección pendiente.</span></div>` : ""}
      <p class="small muted" id="temario-ensenan-ayuda">Debajo de cada lección ves qué instituciones también enseñan ese tema y en qué programa; adentro de la lección figura la materia exacta. Son enlaces a sus programas, no equivalencias ni acreditaciones.</p>
      <p class="small muted">Fuentes: ${Object.entries(fuentes).map(([k, v]) => `<span class="chip">${esc(k)}: ${esc(v)}</span>`).join("")}</p>
      </details>
      `;
    const buscar = document.getElementById("buscar");
    const filtro = document.getElementById("filtro");
    const modulos = [...app.querySelectorAll("#bloques details.modulo")];
    const filas = [...app.querySelectorAll("#bloques li[data-txt]")].map(li => [li, normalizarBusqueda(li.dataset.txt)]);
    const areas=[...app.querySelectorAll(".area-learn")];
    const resultados = app.querySelector("#temario-resultados");
    let anteriores;
    const aplicar = () => {
      const q = normalizarBusqueda(buscar.value), f = filtro.value;
      const activo = q !== "" || f !== "todas";
      if (activo && !anteriores) anteriores = new Set([...modulos,...areas].filter(m => m.open));
      const palabras = q.split(/\s+/);
      let cantidad = 0;
      for (const [li, texto] of filas) {
        const coincide = palabras.every(p => texto.includes(p)) &&
          (f === "todas" || li.classList.contains(f.slice(0,-1)));
        li.classList.toggle("oculto", !coincide);
        if (coincide) cantidad++;
      }
      for (const sec of app.querySelectorAll("#bloques li.seccion-mod")) {
        let x = sec.nextElementSibling, alguna = false;
        while (x && !x.classList.contains("seccion-mod")) { if (!x.classList.contains("oculto")) { alguna = true; break; } x = x.nextElementSibling; }
        sec.classList.toggle("oculto", !alguna);
      }
      for (const m of modulos) {
        m.hidden = activo && !m.querySelector("li[data-txt]:not(.oculto)");
        if (activo) m.open = !m.hidden;
        else if (anteriores) m.open = anteriores.has(m);
      }

      for (const b of app.querySelectorAll("#bloques .bloque")) {
        b.hidden = activo && !b.querySelector(".modulo:not([hidden])");
        if(activo)b.open=!b.hidden;else if(anteriores)b.open=anteriores.has(b);
      }
      if (!activo) anteriores=null;
      resultados.textContent = !activo ? "" : cantidad ? cantidad + (cantidad===1 ? " resultado" : " resultados") : "Sin resultados. Cambiá el filtro o probá con otro término.";
    };
    buscar.addEventListener("input", aplicar);
    filtro.addEventListener("change", aplicar);
    app.querySelector(".voz-todas")?.addEventListener("click", () => escucharLecciones(indice, undefined, undefined, ordenProgramaCompleto(d)));
    if (abrir === "mapa") document.getElementById("temario-mapa").scrollIntoView();
    if (abrir) { const md = document.getElementById("mod-" + abrir); if (md) { md.open = true; md.scrollIntoView({ block: "start" }); } }
  }

  async function vistaPractica(abrir) {
    const d = await datos();
    const { indice, practica } = d;
    const av = avanceDe(d), contP = enlaceContinuar(d, av, "practica", true);
    const pub = new Map(leccionesPublicadas(indice).filter(esPractica).map((l) => [l.id, l]));
    const est = leer(LS_ESTUDIADAS);
    const niveles = practica.niveles || [];
    const rutas = practica.rutas || [];
    const total = rutas.reduce((a, r) => a + r.lecciones.length, 0);
    app.innerHTML = `
      <h1>${esc(practica.titulo || "Programa de Empresas")}</h1>
      <p class="lead">${esc(practica.descripcion || "")}</p>
      <p class="small no-voz">Vista por herramientas y aportes prácticos · <a href="#/temario">Programa Unificado de IA</a></p>
      <div class="btn-row">
        ${contP}
        ${pub.size ? `<a class="btn${contP ? " secondary" : ""}" href="#/leccion/${esc([...pub.values()].sort((a, b) => a.orden - b.orden)[0].id)}">Empezar por la primera</a>` : ""}
        ${pub.size ? botonVoz("voz-practica", `${Ico("auriculares")} Escuchar las lecciones prácticas seguidas`) : ""}
      </div>
      ${bloqueAvance(desgloseAvance(d).porId.get("practica"), enlaceContinuar(d, av, "practica"))}
      <h2>¿Por dónde empiezo? Elegí tu nivel</h2>
      <div class="grid cols-3 niveles">
        ${niveles.map((n) => `<button type="button" class="card nivel-card nivel-${esc(n.id)}" data-nivel="${esc(n.id)}">
          <b class="nivel-nom">${esc(n.nombre)} · ${esc(n.lema)}</b>
          <span class="nivel-d"><b>Para vos si:</b> ${esc(n.para)}</span>
          <span class="nivel-d small"><b>Vas a lograr:</b> ${esc(n.logras)}</span>
        </button>`).join("")}
      </div>
      <p class="small muted">${esc(practica.nota || "")}</p>
      <div class="btn-row" style="margin:12px 0 4px">
        <input type="search" id="buscar-p" placeholder="Buscar una herramienta o tema…" aria-label="Buscar en el Programa de Empresas" style="flex:1;min-width:220px">
        <select id="filtro-nivel" aria-label="Filtrar por nivel">
          <option value="todos">Todos los niveles</option>
          ${niveles.map((n) => `<option value="${esc(n.id)}">${esc(n.nombre)}</option>`).join("")}
        </select>
        <select id="filtro-estado" aria-label="Filtrar por estado">
          <option value="todas">Todas</option><option value="publicadas">Ya escritas</option><option value="pendientes">Por escribir</option><option value="estudiadas">Estudiadas por mí</option>
        </select>
      </div>
      <div class="card" style="margin:16px 0"><h3 style="margin-top:0">El programa: ${total} lecciones en ${rutas.length} rutas</h3>
        <div style="position:relative;height:${Math.max(280, rutas.length * 30)}px"><canvas id="ch-practica"></canvas></div>
        <p class="small muted" style="margin-bottom:0">Cantidad de lecciones de cada ruta, por nivel. Datos: el programa de esta sección.</p></div>
      <div id="rutas">
      ${rutas.map((r) => {
        const np = r.lecciones.filter((l) => pub.has(l.id)).length;
        return `<details class="card modulo ruta" id="ruta-${esc(r.id)}" ${abrir === r.id || (!abrir && np) ? "open" : ""}>
          <summary><span><span class="ruta-ico" aria-hidden="true">${Ico.ruta(r.id)}</span> ${esc(r.titulo)}</span><span class="muted small">${np}/${r.lecciones.length}</span></summary>
          <p class="small">${esc(r.descripcion)}</p>
          <p class="small muted no-voz">Fuentes oficiales: ${(r.fuentes || []).map((f) => `<a class="chip" href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener noreferrer">${esc(f.nombre)}</a>`).join("")}</p>
          <ul class="lista-lecciones">
            ${r.lecciones.map((l) => {
              const p = pub.has(l.id);
              return `<li class="${p ? "publicada" : "pendiente"}${est[l.id] ? " estudiada" : ""}" data-nivel="${esc(l.nivel)}" data-txt="${esc((l.id + " " + l.titulo + " " + r.titulo).toLowerCase())}">
                <span class="lid">${esc(l.id)}</span>
                <span class="ltit">${p ? `<a href="#/leccion/${esc(l.id)}">${esc(l.titulo)}</a>` : esc(l.titulo)}
                  <span class="chip nivel-${esc(l.nivel)}">${esc(l.nivel)}</span>
                  ${l.sumado ? `<span class="chip" title="Tema sumado de otro curso">+ ${esc(l.sumado)}</span>` : ""}</span>
                <span class="estado">${est[l.id] ? `<span class="chip ok">${Ico("check")} estudiada</span>` : p ? '<span class="chip accent">lista</span>' : '<span class="small muted">próximamente</span>'}</span>
              </li>`;
            }).join("")}
          </ul>
        </details>`;
      }).join("")}
      </div>`;
    const colN = { inicial: "#3ddc97", intermedio: "#5c9dff", avanzado: "#ff8a3d" };
    nuevoChart(document.getElementById("ch-practica"), {
      type: "bar",
      data: { labels: rutas.map((r) => r.titulo.split(":")[0]), datasets: niveles.map((n) => ({ label: n.nombre, data: rutas.map((r) => r.lecciones.filter((l) => l.nivel === n.id).length), color: colN[n.id] || "#3a3f4d" })) },
      options: { indexAxis: "y", maintainAspectRatio: false, scales: { x: { stacked: true, ticks: { precision: 0 } }, y: { stacked: true } }, plugins: { legend: { position: "bottom" } } },
    });
    const buscar = document.getElementById("buscar-p"), fNivel = document.getElementById("filtro-nivel"), fEst = document.getElementById("filtro-estado");
    const aplicar = () => {
      const q = buscar.value.trim().toLowerCase(), n = fNivel.value, f = fEst.value;
      document.querySelectorAll("#rutas li[data-txt]").forEach((li) => {
        const ok = (!q || li.dataset.txt.includes(q)) && (n === "todos" || li.dataset.nivel === n)
          && (f === "todas" || (f === "publicadas" && li.classList.contains("publicada")) || (f === "pendientes" && li.classList.contains("pendiente")) || (f === "estudiadas" && li.classList.contains("estudiada")));
        li.classList.toggle("oculto", !ok);
      });
      document.querySelectorAll("#rutas details.ruta").forEach((d) => {
        const vis = d.querySelectorAll("li[data-txt]:not(.oculto)").length;
        d.classList.toggle("oculto", (q || n !== "todos" || f !== "todas") && !vis);
        if (q || n !== "todos" || f !== "todas") d.open = vis > 0;
      });
      document.querySelectorAll(".nivel-card").forEach((b) => b.classList.toggle("activo", b.dataset.nivel === n));
    };
    buscar.addEventListener("input", aplicar);
    fNivel.addEventListener("change", aplicar);
    fEst.addEventListener("change", aplicar);
    app.querySelectorAll(".nivel-card").forEach((b) => b.addEventListener("click", () => {
      fNivel.value = fNivel.value === b.dataset.nivel ? "todos" : b.dataset.nivel; aplicar();
      document.getElementById("buscar-p").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    app.querySelector(".voz-practica")?.addEventListener("click", () => escucharLecciones(indice, null, "practica"));
    if (abrir) setTimeout(() => document.getElementById("ruta-" + abrir)?.scrollIntoView({ block: "start" }), 0);
  }

  // ---------- Carrera de AI Engineer (la carrera propia de Learn) ----------
  // data/carreras.json: los roles, el stack, la diferencia con el ML Engineer, los programas del mundo
  // (con sus temarios) y la carrera propia en módulos con lecciones E-. Los canales de YouTube salen de fuentes.json.
  async function vistaCarreras(abrir) {
    const d = await datos();
    const { indice, carreras: C } = d;
    const des = desgloseAvance(d), av = avanceDe(d), contC = enlaceContinuar(d, av, "carrera", true);
    const fuentes = await cargar("data/fuentes.json").catch(() => ({ fuentes: [] }));
    const pub = new Map(leccionesPublicadas(indice).filter(esCarrera).map((l) => [l.id, l]));
    const est = leer(LS_ESTUDIADAS);
    const mods = C.modulos || [];
    const titulos = new Map();
    mods.forEach((m) => m.lecciones.forEach((l) => titulos.set(l.id, l.titulo)));
    const totalL = titulos.size;
    const hechas = [...titulos.keys()].filter((id) => est[id]).length;
    const primera = mods[0] && mods[0].lecciones[0];
    const enlaceL = (ids) => (ids || []).filter((id) => titulos.has(id)).map((id) => `<a href="#/leccion/${esc(id)}" title="${esc(titulos.get(id))}">${esc(id)}</a>`).join("");
    const fuentesDe = (fs) => (fs || []).length ? `<p class="small muted no-voz" style="margin-bottom:0">Fuentes: ${fs.map((f) => `<a href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener noreferrer">${esc(f.nombre)}</a>`).join(" · ")}</p>` : "";
    const yt = (C.youtube || []).map((id) => (fuentes.fuentes || []).find((f) => f.id === id)).filter(Boolean);
    const D = C.diferencia || {};
    const grupos = C.grupos || [];
    const progs = C.programas || [];
    const numero = (n) => Number(n).toLocaleString("es-AR");
    const secciones = [["car-dif", "La diferencia"], ["car-roles", "Los 6 perfiles"], ["car-stack", "El stack"], ["car-carrera", "La carrera, lección por lección"], ["car-yt", "Canales de YouTube"]];
    const pubG = new Set(leccionesPublicadas(indice).filter(esPrograma).map((l) => l.id));
    const listas = (p) => (p.modulos || []).filter((m) => m.leccion && pubG.has(m.leccion)).length;

    app.innerHTML = `
      <h1>${esc(C.titulo || "Carreras de AI Engineer")}</h1>
      ${C.frase ? `<p class="car-frase">${esc(C.frase)}</p>` : ""}
      <p class="lead">${esc(C.descripcion || "")}</p>
      <div class="btn-row">
        ${contC}
        ${primera ? `<a class="btn${contC ? " secondary" : ""}" href="#/leccion/${esc(primera.id)}">Empezar la carrera</a>` : ""}
        ${pub.size ? botonVoz("voz-carrera", `${Ico("auriculares")} Escuchar la carrera lección tras lección`) : ""}
      </div>
      <div class="grid cols-4" style="margin-top:14px">
        <div class="card stat"><div class="num">${(C.roles || []).length}</div><div class="label">perfiles del AI Engineer</div></div>
        <div class="card stat"><div class="num">${totalL}</div><div class="label">lecciones en ${mods.length} módulos</div></div>
        <div class="card stat"><div class="num">${progs.length}</div><div class="label">programas de otras instituciones para estudiar en Learn</div></div>
        <div class="card stat"><div class="num">${hechas}/${totalL}</div><div class="label">estudiadas por vos</div></div>
      </div>
      <p class="card small" style="margin-top:14px">Los ${progs.length} programas de otras escuelas, universidades y empresas que usamos para armar esta carrera están en el menú, en <b>Estudiá en Learn los programas de</b>, ordenados en 7 escalones: ${(C.escalones || []).map((e) => enlaceEscalon(e)).join(", ")}.</p>
      <nav class="car-indice no-voz" aria-label="Partes de esta página">${secciones.map(([id, t]) => `<a href="#/carreras" data-ir="${id}">${esc(t)}</a>`).join("")}</nav>

      <section class="car-sec" id="car-dif">
        <h2>${esc(D.titulo || "AI Engineer y ML Engineer")}</h2>
        <div class="card">${md(D.md || "")}
          ${D.tabla ? `<div class="tabla-wrap"><table class="tabla"><thead><tr>${D.tabla.columnas.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${D.tabla.filas.map((f) => `<tr>${f.map((c, i) => (i === 0 ? `<th scope="row">${mdInline(c)}</th>` : `<td>${mdInline(c)}</td>`)).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
          ${fuentesDe(D.fuentes)}
        </div>
      </section>

      <section class="car-sec" id="car-roles">
        <h2>Los ${(C.roles || []).length} perfiles del AI Engineer</h2>
        <p>Son los nombres que se usan hoy para las variantes del puesto. En los avisos reales aparecen con títulos parecidos; abajo de cada uno están los que encontramos.</p>
        <div class="car-roles">
          ${(C.roles || []).map((r) => `<div class="card car-rol">
            <h3>${esc(r.nombre)}</h3>
            ${(r.titulos_reales || []).length ? `<p class="titulos">En los avisos: ${r.titulos_reales.map(esc).join(" · ")}</p>` : ""}
            ${r.estandar ? '<span class="chip ok">Título ya establecido en la industria</span>' : ""}
            <p>${mdInline(r.que_hace || "")}</p>
            ${(r.habilidades || []).length ? `<b>Qué tenés que saber</b><ul>${r.habilidades.map((h) => `<li>${mdInline(h)}</li>`).join("")}</ul>` : ""}
            ${(r.lecciones || []).length ? `<div class="car-chips no-voz">${enlaceL(r.lecciones)}</div>` : ""}
            ${fuentesDe(r.fuentes)}
          </div>`).join("")}
        </div>
      </section>

      <section class="car-sec" id="car-stack">
        <h2>Habilidades técnicas clave: el stack actual</h2>
        ${(C.stack || []).map((a) => `<div class="card" style="margin-bottom:14px">
          <h3 style="margin-top:0">${esc(a.area)}</h3>
          ${a.descripcion ? `<p>${mdInline(a.descripcion)}</p>` : ""}
          <div class="tabla-wrap"><table class="tabla car-stack"><thead><tr><th>Tecnología</th><th>Para qué sirve</th></tr></thead><tbody>
            ${(a.tecnologias || []).map((t) => `<tr><td><a href="${esc(safeUrl(t.url))}" target="_blank" rel="noopener noreferrer">${esc(t.nombre)}</a></td><td>${mdInline(t.para_que || "")}${t.nota ? `<br><span class="small muted">${mdInline(t.nota)}</span>` : ""}</td></tr>`).join("")}
          </tbody></table></div>
          ${(a.lecciones || []).length ? `<div class="car-chips no-voz"><span class="small muted">Lo ves en:</span> ${enlaceL(a.lecciones)}</div>` : ""}
        </div>`).join("")}
      </section>

      <section class="car-sec" id="car-carrera">
        <h2>La carrera, lección por lección</h2>
        <p>Armada a partir de los temarios de abajo: lo que se repite en las mejores escuelas, universidades y certificaciones, ordenado de lo básico a lo avanzado.</p>
        ${bloqueAvance(des.porId.get("carrera"), enlaceContinuar(d, av, "carrera"))}
        ${mods.map((m) => {
          const n = m.lecciones.filter((l) => est[l.id]).length;
          return `<details class="card car-mod" id="mod-${esc(m.id)}" ${!abrir || abrir === m.id ? "open" : ""}>
            <summary><span>${esc(m.titulo)}</span> <span class="muted small">${n}/${m.lecciones.length}</span></summary>
            <ol>${m.lecciones.map((l) => `<li class="${est[l.id] ? "hecha" : ""}">${pub.has(l.id) ? `<a href="#/leccion/${esc(l.id)}">${esc(l.titulo)}</a>` : esc(l.titulo)} <span class="chip nivel-${esc(l.nivel)}">${esc(l.nivel)}</span>${est[l.id] ? ` <span class="chip ok">${Ico("check")} estudiada</span>` : ""}</li>`).join("")}</ol>
          </details>`;
        }).join("")}
      </section>

      <section class="car-sec" id="car-yt">
        <h2>Para seguir aprendiendo: canales de YouTube</h2>
        <p>Canales que hablan de AI Engineering. Cada tarjeta abre el canal completo. Hay más fuentes en <a href="#/fuentes">Fuentes</a>.</p>
        <div class="car-yt">
          ${yt.map((f) => `<div class="card">
            <h3>${esc(f.nombre)} <span class="chip">${f.idioma === "es" ? "en español" : "en inglés"}</span></h3>
            <p class="small" style="margin:4px 0">${mdInline(f.trata || "")}</p>
            ${f.para_quien ? `<p class="small muted" style="margin:4px 0">${mdInline(f.para_quien)}</p>` : ""}
            <p class="small no-voz" style="margin-bottom:0"><a href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener noreferrer">${Ico("externo")} Ver el canal</a>${f.seguidores ? ` <span class="muted">· ${numero(f.seguidores)} suscriptores</span>` : ""}</p>
          </div>`).join("")}
        </div>
      </section>
      ${C.actualizado ? `<p class="small muted" style="margin-top:24px">Datos revisados el ${esc(fechaLarga(C.actualizado))}.</p>` : ""}`;

    app.querySelectorAll(".car-indice a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById(a.dataset.ir)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    app.querySelector(".voz-carrera")?.addEventListener("click", () => escucharLecciones(indice, null, "carrera"));
    if (abrir) setTimeout(() => document.getElementById("mod-" + abrir)?.scrollIntoView({ block: "start" }), 0);
  }

  // ---------- Estudiá en Learn: ciclo básico común y carrera de Ciencia de Datos ----------
  // Carreras propias armadas con lecciones que ya están en Learn (data/escuela.json). Cada materia tiene su
  // desarrollo propio y "Estudialo en Learn" con las lecciones completas, como las materias de los escalones.
  async function vistaEscuela(id) {
    const d = await datos();
    const E = await cargar("data/escuela.json");
    const c = (E.carreras || []).find((x) => x.id === id);
    if (!c) { app.innerHTML = '<h1>No encontrado</h1><p><a href="#/">Volver al inicio</a></p>'; return; }
    const tit = new Map(leccionesPublicadas(d.indice).map((l) => [l.id, l.titulo]));
    const est = leer(LS_ESTUDIADAS);
    const ms = c.modulos || [];
    const todas = [...new Set(ms.flatMap((m) => m.estudialo || []))];
    const hechas = todas.filter((x) => est[x]).length;
    const listas = ms.filter((m) => (m.estudialo || []).every((x) => est[x])).length;
    const sig = ms.flatMap((m) => m.estudialo || []).find((x) => tit.has(x) && !est[x]);
    const otra = (E.carreras || []).filter((x) => x.id !== id);
    app.innerHTML = `
      <p class="small muted no-voz migas">Estudiá en Learn › ${esc(c.titulo)}</p>
      <h1>${esc(c.titulo)}</h1>
      ${E.frase ? `<p class="car-frase">${esc(E.frase)}</p>` : ""}
      <div class="card">${md(c.md || "")}</div>
      <div class="btn-row" style="margin-top:14px">${sig ? `<a class="btn" href="#/leccion/${esc(sig)}">${hechas ? "Seguir donde quedaste" : "Empezar"}: ${esc(tit.get(sig))}</a>` : ""}${otra.map((o) => `<a class="btn secondary" href="#/${esc(o.id)}">${esc(o.titulo)}</a>`).join("")}</div>
      <div class="grid cols-4" style="margin-top:14px">
        <div class="card stat"><div class="num">${ms.length}</div><div class="label">materias</div></div>
        <div class="card stat"><div class="num">${todas.length}</div><div class="label">lecciones de Learn</div></div>
        <div class="card stat"><div class="num">${listas}/${ms.length}</div><div class="label">materias hechas</div></div>
        <div class="card stat"><div class="num">${hechas}/${todas.length}</div><div class="label">lecciones estudiadas por vos</div></div>
      </div>
      <h2>Las materias</h2>
      <ol class="prog-mods">
        ${ms.map((m, i) => {
          const hecha = (m.estudialo || []).every((x) => est[x]);
          const previa = ms[i - 1];
          return `${m.area && (!previa || previa.area !== m.area) ? `<li class="pm-area"><h3>${esc(m.area)}</h3></li>` : ""}<li class="card prog-mod${hecha ? " hecha" : ""}">
            <div class="pm-cab"><span class="pm-n">Materia ${i + 1}</span>${hecha ? ` <span class="chip ok">${Ico("check")} estudiada</span>` : ""}</div>
            <h3>${esc(m.titulo)}</h3>
            <details class="pm-des"><summary>Desarrollo de la materia</summary>${md(m.desarrollo || "")}</details>
            ${temasConLecciones(m, tit, est, "Temas, cada uno con su lección completa")}
            <details><summary>Todas las lecciones de esta materia</summary>
            <ul class="pm-estudialo no-voz">${(m.estudialo || []).map((x) => `<li>${tit.has(x) ? `<a href="#/leccion/${esc(x)}">${esc(x)} · ${esc(tit.get(x))}</a>${est[x] ? ` <span class="chip ok">${Ico("check")}</span>` : ""}` : esc(x)}</li>`).join("")}</ul>
          </li>`;
        }).join("")}
      </ol>`;
  }

  // ---------- Un escalón de «Estudiá en Learn los programas de» ----------
  // Qué es el escalón (desarrollado en data/carreras.json → escalones) y sus programas, cada uno con la misma
  // etiqueta para comparar: duración, modalidad, país, precio y nivel, y el enlace para estudiarlo en Learn.
  // "Qué da" → "que-da": para las clases que salen de un texto (ficha-fila-que-da)
  const slugClase = (t) => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function precioFicha(k, cot) {
    if (!k) return "";
    if (k.sin_precio) return "No publica precio";
    if (typeof k.monto !== "number") return "";
    if (k.monto === 0) return "Gratis";
    const txt = k.moneda === "USD" ? "US$" + k.monto.toLocaleString("es-AR") : pesos(k.monto);
    const ars = k.moneda === "USD" ? AV.precioPesos(k, cot) : null;
    return txt + (ars ? ` (unos ${pesos(ars)})` : "") + (k.estimado ? " · estimado" : "");
  }
  async function vistaEscalon(id) {
    const d = await datos();
    const { indice, carreras: C } = d;
    const e = (C.escalones || []).find((x) => x.id === id);
    if (!e) { app.innerHTML = '<h1>No encontrado</h1><p><a href="#/">Volver al inicio</a></p>'; return; }
    const des = desgloseAvance(d);
    const pubG = new Set(leccionesPublicadas(indice).map((l) => l.id));
    const progs = (C.programas || []).filter((p) => p.escalon === id).sort((a, b) => (b.sintesis ? 1 : 0) - (a.sintesis ? 1 : 0));
    const nombreDe = new Map((C.programas || []).map((p) => [p.id, p]));
    const i = (C.escalones || []).indexOf(e);
    const ant = C.escalones[i - 1], sig = C.escalones[i + 1];
    // cada fila de la etiqueta lleva la clase ficha-fila y una con su nombre (ficha-fila-duracion, ficha-fila-precio…)
    const fila = (t, v) => (v ? `<div class="ficha-fila ficha-fila-${slugClase(t)}"><dt class="ficha-dato">${esc(t)}</dt><dd class="ficha-valor">${esc(v)}</dd></div>` : "");
    app.innerHTML = `
      <p class="small muted no-voz migas" id="escalon-migas"><a href="#/temario">Programa Unificado de IA</a> › Programas de origen › ${esc(e.n)}. ${esc(e.titulo)}</p>
      <h1 id="escalon-titulo">${esc(e.n)}. ${esc(e.titulo)}</h1>
      ${e.sub ? `<p class="lead" id="escalon-subtitulo">${esc(e.sub)}</p>` : ""}
      <div class="card" id="escalon-explicacion">${md(e.md || "")}</div>
      ${id === "universitario" ? `<section class="card" id="universitario-planes"><h2>AI Engineer y Ciencia de Datos</h2><p>Estos planes de Learn agrupan lecciones del Programa Unificado de IA. Compartís el avance entre ambos y el programa principal. No son títulos universitarios oficiales.</p><div class="btn-row"><a class="btn secondary" href="#/carreras">AI Engineer</a><a class="btn secondary" href="#/ciencia-de-datos">Ciencia de Datos</a></div></section>` : ""}
      ${id === "cursos" ? `<a class="card card-practica" href="#/practica">Programas de empresas · Herramientas y práctica →</a>` : ""}
      ${progs.length ? `<h2 id="escalon-programas-titulo">${progs.length === 1 ? "El programa" : `Los ${progs.length} programas`} de este escalón</h2>
        <p id="escalon-programas-ayuda">Cada ficha tiene la misma etiqueta para comparar. Tocá <b>Estudialo en Learn</b> para ver sus módulos oficiales y la lección de Learn que desarrolla cada uno.</p>
        <div class="esc-fichas fichas" id="escalon-fichas">${progs.map((p) => {
          const n = (p.modulos || []).length, k = (p.modulos || []).filter((m) => leccionesMateria(m).length && leccionesMateria(m).every((x) => pubG.has(x))).length, fp = des.porId.get(p.id);
          const fuentesS = p.sintesis ? [...new Set((p.modulos || []).flatMap((m) => m.de || []))].filter((x) => nombreDe.has(x)) : [];
          // id de la ficha: ficha-<id del programa> (el mismo de data/carreras.json y de la dirección programa/?id=…)
          const fid = "ficha-" + esc(p.id);
          return `<article class="card esc-ficha ficha${p.sintesis ? " esc-learn ficha-learn" : ""}" id="${fid}" data-programa="${esc(p.id)}">
            <span class="p-inst ficha-institucion">${p.sintesis ? `<span class="chip accent">Programa de Learn</span> Recopila ${fuentesS.length} programas de este escalón` : esc(p.institucion)}</span>
            <h3 class="ficha-nombre">${esc(p.nombre)}</h3>
            <dl class="esc-etiqueta ficha-etiqueta">
              ${fila("Duración", p.duracion)}${fila("Modalidad", p.modalidad)}${fila("Qué da", p.otorga)}${fila("Admisión", p.admision)}${fila("País", p.pais)}${fila("Precio", precioFicha(p.costo, C.cotizacion))}${fila("Nivel", p.nivel)}
            </dl>
            ${(p.lineas || []).length ? `<details class="esc-lineas ficha-lineas"><summary>Líneas de investigación (${p.lineas.length})</summary><ul>${p.lineas.map((x) => `<li>${mdInline(x)}</li>`).join("")}</ul></details>` : ""}
            <div class="ficha-pie">
              <p class="small ficha-modulos">${n} módulos · ${k === n ? "todas las lecciones listas" : `${k} de ${n} lecciones listas`}${fp && fp.hechas ? ` · Tu avance: ${pctTexto(fp.pr)}` : ""}</p>
              <div class="btn-row no-voz ficha-botones"><a class="btn ficha-btn-estudiar" id="${fid}-estudiar" href="#/programa/${esc(p.id)}">Estudialo en Learn</a>${p.url && !p.sintesis ? `<a class="btn secondary ficha-btn-oficial" id="${fid}-oficial" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer">${Ico("externo")} Página oficial</a>` : ""}</div>
            </div>
          </article>`;
        }).join("")}</div>`
      : `<p class="aviso" id="escalon-sin-programas">Todavía no sumamos programas a este escalón. Los vamos a ir agregando completos, como el resto de Learn: cada materia con su lección desarrollada, sus fuentes oficiales y su examen.</p>`}
      <nav class="esc-nav btn-row no-voz" id="escalon-navegacion" aria-label="Otros escalones">${ant ? `<a class="btn secondary" id="escalon-anterior" href="#/${esc(ant.id)}">← ${esc(ant.n)}. ${esc(ant.titulo)}</a>` : ""}${sig ? `<a class="btn secondary" id="escalon-siguiente" href="#/${esc(sig.id)}">${esc(sig.n)}. ${esc(sig.titulo)} →</a>` : ""}</nav>`;
  }

  // ---------- Un programa de «Estudiá en Learn los programas de», módulo por módulo ----------
  // Cada módulo muestra sus temas oficiales y abre la lección C- que los desarrolla.
  async function vistaPrograma(pid) {
    const d = await datos();
    const { indice, carreras: C } = d;
    const p = (C.programas || []).find((x) => x.id === pid);
    if (!p) { app.innerHTML = `<h1>Programa no encontrado</h1><p><a href="#/cursos">← Volver a 07. Cursos</a></p>`; return; }
    const escP = escalonDe(C, p);
    menuPendiente = "programa-" + p.id;
    setMenu(menuPendiente);
    const pub = new Set(leccionesPublicadas(indice).filter(esPrograma).map((l) => l.id));
    const tit = new Map(leccionesPublicadas(indice).map((l) => [l.id, l.titulo]));
    const est = leer(LS_ESTUDIADAS);
    const ms = p.modulos || [];
    const conDes = ms.filter((m) => !m.leccion && (m.estudialo || []).length);
    const listasDes = conDes.filter((m) => m.estudialo.every((x) => tit.has(x)));
    const hechasDes = listasDes.filter((m) => m.estudialo.every((x) => est[x])).length;
    const listos = ms.filter((m) => m.leccion && pub.has(m.leccion));
    const hechos = listos.filter((m) => est[m.leccion]).length;
    const primero = listos.find((m) => !est[m.leccion]) || listos[0];
    const numero = (n) => Number(n).toLocaleString("es-AR");
    const av = avanceDe(d), contG = enlaceContinuar(d, av, p.id, true);
    app.innerHTML = `
      <p class="small muted no-voz migas" id="programa-migas"><button type="button" class="btn-volver" data-padre="#/${esc(escP.id)}" aria-label="Volver a la página anterior">← Volver</button> ${enlaceEscalon(escP)} › ${esc(p.institucion)}</p>
      <h1 id="programa-titulo">${esc(p.nombre)}</h1>
      <p class="lead" id="programa-institucion">${esc(p.institucion)}</p>
      <details class="plan-datos"><summary>Información académica y requisitos</summary>
      <div class="car-datos" id="programa-datos">${[p.pais, p.modalidad, p.duracion, p.horas ? numero(p.horas) + " horas" : "", p.nivel ? "Nivel " + p.nivel : "", p.precio].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join("")}</div>
      ${p.nota ? `<p class="car-nota" id="programa-nota">${mdInline(p.nota)}</p>` : ""}
      ${[["Qué da", p.otorga], ["Admisión", p.admision]].filter((x) => x[1]).map((x) => `<p class="small programa-${slugClase(x[0])}" id="programa-${slugClase(x[0])}"><b>${x[0]}:</b> ${mdInline(x[1])}</p>`).join("")}
      ${(p.lineas || []).length ? `<div class="card prog-lineas" id="programa-lineas"><h2 style="margin-top:0">Líneas de investigación</h2><ul>${p.lineas.map((x) => `<li>${mdInline(x)}</li>`).join("")}</ul></div>` : ""}
      </details><div class="btn-row" id="programa-botones">
        ${contG}
        ${primero ? `<a class="btn${contG ? " secondary" : ""}" href="#/leccion/${esc(primero.leccion)}">${hechos ? "Seguir con el módulo " + (ms.indexOf(primero) + 1) : "Empezar por el módulo " + (ms.indexOf(primero) + 1)}</a>` : ""}
        ${listos.length && hayVoz() ? botonVoz("voz-programa", `${Ico("auriculares")} Escuchar el programa módulo tras módulo`) : ""}
        ${p.sintesis ? "" /* el programa propio de Learn ya es esta página: no lleva enlace "oficial" */ : `<a class="btn secondary no-voz" id="programa-oficial" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer">${Ico("externo")} Programa oficial</a>`}
      </div>
      <p class="muted small">${hechos+hechasDes} de ${ms.length} materias estudiadas</p>
      <ol class="prog-mods" id="programa-modulos">
        ${ms.map((m, i) => {
          if (!m.leccion && (m.estudialo || []).length) {
            // materia con desarrollo propio + "Estudialo en Learn" (las lecciones completas que ya están en Learn)
            const hecha = m.estudialo.every((x) => est[x]);
            const previa = ms[i - 1];
            return `${m.area && (!previa || previa.area !== m.area) ? `<li class="pm-area"><h3>${esc(m.area)}</h3></li>` : ""}<li class="card prog-mod${hecha ? " hecha" : ""}" id="modulo-${i + 1}">
            <div class="pm-cab"><span class="pm-n">Materia ${i + 1}</span>${hecha ? ` <span class="chip ok">${Ico("check")} estudiada</span>` : ""}</div>
            <h3>${esc(m.titulo)}</h3>
            <details class="pm-des"><summary>Desarrollo de la materia</summary>${md(m.desarrollo || "")}</details>
            ${(m.de || []).length ? `<p class="small muted pm-de">Sale de: ${m.de.map((x) => { const q = (C.programas || []).find((y) => y.id === x); return q ? `<a href="#/programa/${esc(q.id)}">${esc(String(q.institucion).split(",")[0])}</a>` : ""; }).filter(Boolean).join(" · ")}</p>` : ""}
            ${temasConLecciones(m, tit, est, "Elegí el tema que querés estudiar")}
            <details><summary>Todas las lecciones de esta materia</summary>
            <ul class="pm-estudialo no-voz">${m.estudialo.map((x) => `<li>${tit.has(x) ? `<a href="#/leccion/${esc(x)}">${esc(x)} · ${esc(tit.get(x))}</a>${est[x] ? ` <span class="chip ok">${Ico("check")}</span>` : ""}` : esc(x)}</li>`).join("")}</ul>
          </details></li>`;
          }
          const ok = m.leccion && pub.has(m.leccion);
          return `<li class="card prog-mod${ok && est[m.leccion] ? " hecha" : ""}" id="modulo-${i + 1}">
            <div class="pm-cab"><span class="pm-n">Módulo ${i + 1}</span>${ok && est[m.leccion] ? ` <span class="chip ok">${Ico("check")} estudiado</span>` : ""}</div>
            <h3>${ok ? `<a href="#/leccion/${esc(m.leccion)}">${esc(m.titulo)}</a>` : esc(m.titulo)}</h3>
            ${(m.de || []).length ? `<p class="small muted pm-de">Sale de: ${m.de.map((x) => { const q = (C.programas || []).find((y) => y.id === x); return q ? `<a href="#/programa/${esc(q.id)}">${esc(String(q.institucion).split(",")[0])}</a>` : ""; }).filter(Boolean).join(" · ")}</p>` : ""}
            ${(m.temas || []).length ? `<b class="small">Temas</b><ul class="pm-temas">${m.temas.map((t) => `<li>${mdInline(t)}</li>`).join("")}</ul>` : ""}
            ${ok ? `<a class="btn pm-btn-estudiar" href="#/leccion/${esc(m.leccion)}">Estudiar el módulo ${i + 1}</a>` : `<p class="small muted">La lección de este módulo se está escribiendo.</p>`}
          </li>`;
        }).join("")}
      </ol>
      ${(p.lecciones || []).length ? `<div class="car-chips no-voz" id="programa-repasar"><span class="small muted">Para repasar, en la carrera de esta web:</span> ${p.lecciones.filter((id) => tit.has(id)).map((id) => `<a href="#/leccion/${esc(id)}" title="${esc(tit.get(id))}">${esc(id)}</a>`).join("")}</div>` : ""}
      ${p.verificado ? `<p class="small muted" id="programa-revisado" style="margin-top:24px">Temario revisado el ${esc(fechaLarga(p.verificado))} en la página oficial.</p>` : ""}`;
    const secuencia=ordenPlan(p,indice);
    app.querySelector(".voz-programa")?.addEventListener("click",()=>escucharLecciones(indice,undefined,"programa",secuencia));
    app.querySelectorAll("#programa-modulos .pm-temas-lec>li").forEach(li=>{
      const enlace=li.querySelector("a[href]");
      if(enlace){
        const nombre=li.firstElementChild;
        const a=document.createElement("a");a.href=enlace.getAttribute("href");a.className="tema-directo";a.textContent=nombre.textContent;
        nombre.replaceWith(a);
        const links=li.querySelector(".pm-tema-lec");
        if(links.querySelectorAll("a").length===1)links.hidden=true;
      }
    });
  }

  function ordenPlan(plan,indice){
    const metas=new Map(leccionesPublicadas(indice).map(l=>[l.id,l]));
    return [...new Set(plan.modulos.flatMap(m=>[...leccionesMateria(m),...(m.temas_lecciones||[]).flat()]))].map(id=>metas.get(id)).filter(Boolean)
  }
  async function vistaLeccion(id) {
    const d = await datos();
    const { temario, indice, practica, carreras } = d;
    const pub = leccionesPublicadas(indice);
    const meta = pub.find((l) => l.id === id);
    const infoP = infoPractica(practica, id);
    const infoC = infoCarrera(carreras, id);
    const infoG = infoPrograma(carreras, id);
    const origen=history.state?.origen;
    const plan=carreras.programas.find(p=>p.id===origen&&ordenPlan(p,indice).some(l=>l.id===id));
    const info = plan?null:infoTemario(temario, id);
    if(plan){menuPendiente="programa-"+plan.id;setMenu(menuPendiente)}
    else if (info) { menuPendiente = "temario"; setMenu(menuPendiente); }
    else if (infoG) { menuPendiente = "programa-" + infoG.programa.id; setMenu(menuPendiente); }
    else if (infoC) { menuPendiente = "carreras"; setMenu(menuPendiente); }
    else if (infoP) { menuPendiente = "practica-" + infoP.ruta.id; setMenu(menuPendiente); }
    if (!meta) {
      app.innerHTML = infoG
        ? `<h1>${esc(infoG.modulo.titulo)}</h1><p class="aviso">La lección de este módulo todavía no se publicó.</p><p><a href="#/programa/${esc(infoG.programa.id)}">← Volver a ${esc(infoG.programa.nombre)}</a></p>`
        : infoC
        ? `<h1>${esc(infoC.leccion.titulo)}</h1><p class="aviso">Esta lección de la carrera todavía no se publicó.</p><p><a href="#/carreras">← Volver a la Carrera de AI Engineer</a></p>`
        : infoP
        ? `<h1>${esc(infoP.leccion.titulo)}</h1><p class="aviso">Esta lección práctica ya está en el programa de <b>${esc(infoP.ruta.titulo)}</b> pero todavía no se escribió.</p><p><a href="#/practica">← Volver al Programa de Empresas</a></p>`
        : `<h1>${esc(info ? info.leccion.titulo : id)}</h1><p class="aviso">Esta lección todavía no se publicó. Se agrega en alguna de las próximas actualizaciones (todos los días a las 00:00).</p><p><a href="#/temario">← Volver al temario</a></p>`;
      return;
    }
    const L = await cargar(`data/lecciones/${meta.archivo || id + ".json"}`);
    const ensenan = info ? mapaEnsenan(carreras).get(id) || [] : [];
    registrarApertura(d, id); // la última lección abierta, en general y en su curso
    const est = leer(LS_ESTUDIADAS);
    const orden = plan ? ordenPlan(plan,indice) : info ? ordenProgramaCompleto(d) : ordenLecciones(indice, familia(meta));
    const i = orden.findIndex((l) => l.id === id);
    let prev = orden[i - 1], next = orden[i + 1];
    if (!plan && infoG && !info) {
      // anterior y siguiente: los módulos publicados del mismo programa
      const pubIds = new Set(pub.map((l) => l.id));
      const ms = infoG.programa.modulos.filter((m) => m.leccion && pubIds.has(m.leccion));
      const k = ms.findIndex((m) => m.leccion === id);
      const aL = (m) => m && { id: m.leccion, titulo: m.titulo };
      prev = aL(ms[k - 1]); next = aL(ms[k + 1]);
    }

    app.innerHTML = `
      <article class="leccion" id="leccion">
        <div class="leccion-head" id="leccion-cabecera">
          <p class="small muted no-voz migas" id="leccion-migas"><button type="button" class="btn-volver" data-padre="${info ? "#/temario/" + esc(info.modulo.id) : infoG ? "#/programa/" + esc(infoG.programa.id) : infoC ? "#/carreras" : infoP ? "#/practica/" + esc(infoP.ruta.id) : "#/temario"}" aria-label="Volver a la página anterior">← Volver</button> ${info ? `<a href="#/temario">Programa Unificado de IA</a> › <a href="#/temario/${esc(info.modulo.id)}">${esc(info.modulo.titulo)}</a>` : infoG ? `${enlaceEscalon(escalonDe(carreras, infoG.programa))} › <a href="#/programa/${esc(infoG.programa.id)}">${esc(infoG.programa.nombre)}</a>` : infoC ? '<a href="#/carreras">AI Engineer</a>' : infoP ? `<a href="#/practica/${esc(infoP.ruta.id)}">${esc(infoP.ruta.titulo)}</a>` : '<a href="#/temario">Programa Unificado de IA</a>'}</p>
          ${info && (infoG || infoC || infoP) ? `<p class="small muted no-voz" id="leccion-origen">También en: ${infoG ? `<a href="#/programa/${esc(infoG.programa.id)}">${esc(infoG.programa.nombre)}</a>` : infoC ? '<a href="#/carreras">AI Engineer</a>' : `<a href="#/practica/${esc(infoP.ruta.id)}">${esc(infoP.ruta.titulo)}</a>`}.</p>` : !info && (infoC || infoP || infoG) ? '<p class="small muted no-voz">Aporte disponible en su recorrido de origen, aún sin ubicación directa en el <a href="#/temario">Programa Unificado de IA</a>.</p>' : ""}
          <h1 id="leccion-titulo">${esc(L.titulo)}</h1>
          ${L.subtitulo ? `<p class="lead" id="leccion-subtitulo">${esc(L.subtitulo)}</p>` : ""}
          ${ensenanBloque(ensenan)}
          <div id="leccion-datos" class="leccion-datos">
            <span class="chip">${esc(id)}</span>
            <span class="chip">${Ico("reloj")} ${esc(L.minutos || 5)} min</span>
            ${L.nivel ? `<span class="chip nivel-${esc(L.nivel)}">${infoP ? esc(nombreNivel(practica, L.nivel)) : "Nivel: " + esc(L.nivel)}</span>` : ""}
            ${meta.tipo === "novedad" ? '<span class="chip accent">Tema nuevo salido de las noticias</span>' : ""}
            ${L.verificado ? `<span class="chip ok" title="Las herramientas cambian rápido: si algo no coincide, mandá a la fuente oficial">${Ico("check")} Comparado con fuentes oficiales el ${esc(fechaLarga(L.verificado))}</span>` : ""}
            ${est[id] ? `<span class="chip ok">${Ico("check")} estudiada</span>` : ""}
          </div>
          ${hayVoz() ? `<div class="btn-row voz-acciones no-voz" id="leccion-escuchar">${botonVoz("voz-leccion", `${Ico("parlante")} Escuchar la lección`)}${botonVoz("voz-seguidas", `${Ico("auriculares")} Escuchar desde acá, lección tras lección`)}</div>` : ""}
        </div>
        ${L.objetivos?.length ? `<div class="card leccion-objetivos" id="leccion-objetivos"><b>Al terminar vas a poder:</b><ul class="objetivos" data-voz-antes="Al terminar vas a poder:">${L.objetivos.map((o) => `<li>${mdInline(o)}</li>`).join("")}</ul></div>` : ""}
        <div id="bloques-l"></div>
        ${L.resumen?.length ? `<div class="bloque-l card leccion-resumen" id="leccion-resumen"><h3 style="margin-top:0">En resumen</h3><ul>${L.resumen.map((r) => `<li>${mdInline(r)}</li>`).join("")}</ul></div>` : ""}
        ${L.glosario?.length ? `<div class="bloque-l card leccion-glosario" id="leccion-glosario"><h3 style="margin-top:0">Glosario (español · inglés)</h3><dl class="glosario">${L.glosario.map((g) => `<dt>${esc(g.es)} <span class="en">· ${esc(g.en)}</span></dt><dd>${mdInline(g.def)}</dd>`).join("")}</dl></div>` : ""}
        ${L.quiz?.length ? `<div class="bloque-l card quiz" id="quiz" data-voz="Al final hay un cuestionario para responder en pantalla."><h3 style="margin-top:0">Ponete a prueba</h3></div>` : ""}
        ${L.videos?.length ? `<div class="bloque-l card videos-l" id="leccion-videos" data-voz="Hay videos de YouTube para entender mejor el tema, que están en pantalla."><h3 style="margin-top:0">${Ico("play")} Videos para entenderlo mejor</h3><p class="small muted no-voz">Cuando la teoría no alcanza, un video ayuda. Tocá uno para verlo acá mismo.</p><div class="videos-grid no-voz">${L.videos.map(fichaVideo).join("")}</div></div>` : ""}
        ${L.fuentes?.length ? `<div class="bloque-l leccion-fuentes" id="leccion-fuentes" data-voz="La lección termina con las fuentes para profundizar, que están en pantalla."><h3>Para profundizar (fuentes)</h3><ul>${L.fuentes.map((f) => `<li><a href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener noreferrer">${esc(f.nombre)}</a>${f.nota ? ` · <span class="muted">${esc(f.nota)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
        <div class="btn-row" id="leccion-marcar-fila" style="margin-top:20px">
          <button class="btn ${est[id] ? "secondary" : "ok"}" id="marcar">${est[id] ? "Desmarcar como estudiada" : `${Ico("check")} Marcar como estudiada`}</button>
        </div>
        <div class="nav-lecciones" id="leccion-navegacion">
          ${prev ? `<a class="btn secondary" id="leccion-anterior" href="#/leccion/${esc(prev.id)}">← ${esc(prev.titulo)}</a>` : "<span></span>"}
          ${next ? `<a class="btn secondary" id="leccion-siguiente" href="#/leccion/${esc(next.id)}">${esc(next.titulo)} →</a>` : "<span></span>"}
        </div>
      </article>`;

    if(plan){
      const enlace="#/programa/"+esc(plan.id);
      document.getElementById("leccion-migas").innerHTML=`<a href="${enlace}">← ${esc(plan.nombre)}</a> · ${i+1} de ${orden.length}`;
    }
    const cont = document.getElementById("bloques-l");
    // cada bloque de la lección: id bloque-1, bloque-2… en orden, y la clase de su tipo (texto, codigo, tabla…)
    (L.bloques || []).forEach((b, k) => { const el = renderBloque(b); el.id = "bloque-" + (k + 1); cont.appendChild(el); });
    for(const wrap of cont.querySelectorAll(".tabla-wrap")){
      const tip=document.createElement("span");tip.className="tabla-indicacion no-voz";tip.textContent="Deslizá la tabla para ver más columnas →";wrap.before(tip);
      wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label","Tabla con desplazamiento horizontal");
      const ajustar=()=>{tip.hidden=wrap.scrollWidth<=wrap.clientWidth+1};ajustar();
      if(window.ResizeObserver){const obs=new ResizeObserver(()=>{if(!wrap.isConnected)obs.disconnect();else ajustar()});obs.observe(wrap)}
    }
    renderMermaid(cont);
    if (L.quiz?.length) renderQuiz(document.getElementById("quiz"), id, L.quiz);
    await diccionario();
    marcarTerminos(app.querySelectorAll(".leccion-head .lead, .leccion > .card, .bloque-l"), "lecciones");
    if (hayVoz()) {
      app.querySelector(".voz-leccion").addEventListener("click", () => { ordenVozElegido = orden; Voz.seguirLecciones = false; leerLeccion(L, id, indice, orden); });
      app.querySelector(".voz-seguidas").addEventListener("click", () => { ordenVozElegido = orden; Voz.seguirLecciones = true; leerLeccion(L, id, indice, orden); });
      const fila=app.querySelector("#leccion-escuchar");
      const punto=Voz.punto(id);
      const reinicio=document.createElement("button");
      reinicio.className="btn secondary";reinicio.textContent="Reproducir desde el inicio";
      reinicio.onclick=()=>{Voz.seguirLecciones=false;leerLeccion(L,id,indice,orden,true)};
      fila.append(reinicio);
      if(punto){
        fila.querySelector(".voz-leccion").textContent="Retomar audio · parte "+(punto.seg+1)+" de "+punto.total;
        if(!Voz.pendiente&&!Voz.sonando)leerLeccion(L,id,indice,orden,false,true);
      }
      Voz.alMostrar(id, app.querySelector("article.leccion"));
      if (Voz.pendiente === id) { Voz.pendiente = null; setTimeout(() => {if(Rutas.actual()==="#/leccion/"+id)leerLeccion(L,id,indice,orden)}, 400); }
    }
    document.getElementById("marcar").addEventListener("click", () => {
      const e = leer(LS_ESTUDIADAS);
      if (e[id]) delete e[id]; else e[id] = hoyISO();
      guardar(LS_ESTUDIADAS, e);
      vistaLeccion(id);
      pintarBarraCurso();
      pintarPorcentajesMenu(d);
    });
  }

  function renderBloque(b, destino = charts) {
    const d = document.createElement("section");
    d.className = "bloque-l " + (b.tipo || "");
    const titulo = b.titulo ? `<div class="fig-t">${esc(b.titulo)}</div>` : "";
    const pie = b.pie ? `<div class="fig-pie">${mdInline(b.pie)}</div>` : "";
    switch (b.tipo) {
      case "texto":
        d.innerHTML = (b.titulo ? `<h2>${esc(b.titulo)}</h2>` : "") + md(b.md);
        break;
      case "idea":
        d.innerHTML = `<div class="idea"><div class="idea-t">${Ico("idea")} ${esc(b.titulo || "Idea clave")}</div>${md(b.md)}</div>`;
        break;
      case "analogia":
        d.innerHTML = `<div class="analogia"><b>${Ico("lupa")} ${esc(b.titulo || "Una analogía")}</b>${md(b.md)}</div>`;
        break;
      case "diagrama":
        d.innerHTML = `<div class="figura">${titulo}<div class="mermaid">${esc(b.mermaid)}</div>${pie}</div>`;
        break;
      case "grafico": {
        d.innerHTML = `<div class="figura">${titulo}<div class="chart-box"><canvas></canvas></div>${pie}</div>`;
        setTimeout(() => nuevoChart(d.querySelector("canvas"), b.chart, destino), 0);
        break;
      }
      case "formula": {
        d.innerHTML = `<div class="figura">${titulo}<div class="formula"></div>${pie}</div>`;
        const f = d.querySelector(".formula");
        if (window.katex) { try { katex.render(b.tex, f, { displayMode: true, throwOnError: false }); } catch (e) { f.textContent = b.tex; } }
        else f.textContent = b.tex;
        break;
      }
      case "codigo":
        // ventana tipo editor con colores y salida (codigo.js); el título y el pie se leen igual que antes
        d.innerHTML = `${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ""}${window.LearnCodigo ? LearnCodigo.html(b) : `<pre class="codigo"><code>${esc(b.codigo)}</code></pre>`}${pie}`;
        break;
      case "tabla":
        d.innerHTML = `<div class="figura">${titulo}<div class="tabla-wrap"><table class="tabla"><thead><tr>${b.columnas.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.filas.map((f) => `<tr>${f.map((c) => `<td>${mdInline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${pie}</div>`;
        break;
      case "pasos":
        d.innerHTML = `${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ""}${b.md ? md(b.md) : ""}<ol class="pasos">${(b.pasos || []).map((x) => `<li>${mdInline(x)}</li>`).join("")}</ol>${pie}`;
        break;
      case "ejercicio":
        d.innerHTML = `<div class="ejercicio"><div class="ej-t" data-voz="${esc("Manos a la obra: " + (b.titulo || "ejercicio"))}">${Ico("llave")} Manos a la obra${b.titulo ? ": " + esc(b.titulo) : ""}</div>${b.md ? md(b.md) : ""}${b.pasos?.length ? `<ol class="pasos">${b.pasos.map((x) => `<li>${mdInline(x)}</li>`).join("")}</ol>` : ""}${b.listo ? `<p class="ej-listo"><b>Listo cuando:</b> ${mdInline(b.listo)}</p>` : ""}${b.solucion ? `<details class="ej-sol"><summary>Ver la solución</summary>${md(b.solucion)}</details>` : ""}</div>`;
        break;
      case "prompt": {
        const lineas = String(b.texto || "").split("\n");
        d.innerHTML = `<div class="prompt-box"><div class="pr-t" data-voz="${esc("Pedido de ejemplo para copiar" + (b.titulo ? ": " + b.titulo : ""))}">${Ico("lapiz")} ${esc(b.titulo || "Pedido de ejemplo")}${b.herramienta ? ` <span class="chip">${esc(b.herramienta)}</span>` : ""}</div><div class="prompt-txt no-terminos">${lineas.map((x) => (x.trim() ? `<p>${esc(x)}</p>` : '<p class="vacia"></p>')).join("")}</div><div class="btn-row no-voz"><button type="button" class="btn secondary copiar">${Ico("copiar")} Copiar pedido</button></div>${pie}</div>`;
        d.querySelector(".copiar").addEventListener("click", (ev) => {
          const bt = ev.currentTarget;
          const ok = () => { bt.innerHTML = Ico("check") + " Copiado"; setTimeout(() => { bt.innerHTML = Ico("copiar") + " Copiar pedido"; }, 1800); };
          if (navigator.clipboard) navigator.clipboard.writeText(b.texto || "").then(ok).catch(() => {});
        });
        break;
      }
      case "sesion":
        // conversación animada paso a paso con contador de tokens (sesion.js)
        d.innerHTML = `${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ""}${window.LearnSesion ? LearnSesion.html(b, mdInline) : `<ol class="pasos">${(b.pasos || []).map((p) => `<li><b>${esc(p.rol)}:</b> ${mdInline(p.texto)}</li>`).join("")}</ol>`}${pie}`;
        break;
      case "interactivo": {
        d.innerHTML = `<div class="widget"><div class="w-t">${Ico("joystick")} ${esc(b.titulo || "Probalo vos")}</div>${b.ayuda ? `<div class="w-help">${mdInline(b.ayuda)}</div>` : ""}<div class="w-body"></div>${pie}</div>`;
        const fn = window.WIDGETS && window.WIDGETS[b.widget];
        if (fn) setTimeout(() => fn(d.querySelector(".w-body"), b.params || {}), 0);
        else d.querySelector(".w-body").innerHTML = '<p class="aviso">Este interactivo no está disponible.</p>';
        break;
      }
      default:
        d.innerHTML = md(b.md || "");
    }
    return d;
  }

  let mermaidListo = false;
  function renderMermaid(root) {
    if (window.LearnCodigo) LearnCodigo.activar(root); // los editores de código arrancan a escribirse al verlos
    if (window.LearnSesion) LearnSesion.activar(root); // y las sesiones animadas, a conversar
    if (!window.mermaid) { root.querySelectorAll(".mermaid").forEach((m) => m.classList.add("aviso")); return; }
    const D = window.Diagramas;
    if (!mermaidListo) {
      // la web es siempre oscura; los colores y el estilo de tarjetas están en diagramas.js
      mermaid.initialize(D ? D.CONFIG : { startOnLoad: false, theme: "dark", securityLevel: "strict", fontFamily: "system-ui, sans-serif" });
      mermaidListo = true;
    }
    const nodos = [...root.querySelectorAll(".mermaid:not([data-processed])")];
    if (D) nodos.forEach((n) => { if (/^\s*(flowchart|graph)\s+(TD|TB|BT)\b/.test(n.textContent)) n.dataset.vertical = "1"; n.textContent = D.preparar(n.textContent); });
    mermaid.run({ nodes: nodos, suppressErrors: true }).catch(() => {}).finally(() => { if (D) nodos.forEach((n) => D.pulir(n)); });
  }

  // Resultado de una pregunta: acierto en verde neón con su tilde, error en rojo con su cruz, y el texto
  // escondido "(correcta)" / "(tu respuesta, incorrecta)" para lectores de pantalla. Ver docs/specs/respuestas-y-sonido.md.
  function marcarOpcion(op, bien, elegida) {
    if (op.querySelector(".op-marca")) return;
    op.classList.add(bien ? "bien" : "mal");
    op.insertAdjacentHTML("afterbegin", `<span class="op-marca">${Ico(bien ? "bien" : "mal")}</span>`);
    op.insertAdjacentHTML("beforeend", `<span class="sr">${bien ? (elegida ? " (tu respuesta, correcta)" : " (correcta)") : " (tu respuesta, incorrecta)"}</span>`);
  }
  const textoResultado = (bien) => bien ? `${Ico("bien")} <b class="res-bien">¡Bien!</b> ` : `${Ico("mal")} <b class="res-mal">No exactamente.</b> `;
  // botón del parlante arriba a la derecha del cuestionario (sonido.js)
  function ponerBotonSonido(cont) {
    if (!window.LearnSonido || cont.querySelector(".sonido-btn")) return;
    const h = cont.querySelector("h3");
    const fila = document.createElement("div");
    fila.className = "quiz-cabecera";
    if (h) { h.replaceWith(fila); fila.appendChild(h); } else cont.prepend(fila);
    fila.appendChild(window.LearnSonido.boton());
  }
  const sonar = (tipo) => { if (window.LearnSonido) window.LearnSonido.tocar(tipo); };

  function renderQuiz(cont, id, preguntas) {
    let respondidas = 0, aciertos = 0;
    ponerBotonSonido(cont);
    preguntas.forEach((q, qi) => {
      const p = document.createElement("div");
      p.className = "pregunta";
      p.innerHTML = `<div><b>${qi + 1}.</b> ${mdInline(q.pregunta)}</div><div class="opciones">${q.opciones.map((o, oi) => `<button class="opcion" data-i="${oi}">${mdInline(o)}</button>`).join("")}</div><div class="explicacion oculto"></div>`;
      p.querySelectorAll(".opcion").forEach((btn) => btn.addEventListener("click", () => {
        if (p.dataset.ok) return;
        p.dataset.ok = "1";
        const elegida = Number(btn.dataset.i);
        const bien = elegida === q.correcta;
        marcarOpcion(btn, bien, true);
        if (!bien) marcarOpcion(p.querySelectorAll(".opcion")[q.correcta], true, false);
        const ex = p.querySelector(".explicacion");
        ex.classList.add(bien ? "es-bien" : "es-mal");
        ex.setAttribute("role", "status");
        ex.innerHTML = textoResultado(bien) + mdInline(q.explicacion || "");
        ex.classList.remove("oculto");
        sonar(bien ? "bien" : "mal");
        respondidas++; if (bien) aciertos++;
        if (respondidas === preguntas.length) {
          const qz = leer(LS_QUIZ); qz[id] = { aciertos, total: preguntas.length, fecha: hoyISO() }; guardar(LS_QUIZ, qz);
          const r = document.createElement("p");
          r.innerHTML = `<b>Resultado: ${aciertos} de ${preguntas.length}.</b> ${aciertos === preguntas.length ? "¡Perfecto! Ya podés marcarla como estudiada." : "Releé las partes que fallaste y volvé a intentarlo cuando quieras."}`;
          cont.appendChild(r);
        }
      }));
      cont.appendChild(p);
    });
  }

  // Novedades: se muestran las de los últimos 6 meses. Las más viejas van al archivo (data/noticias-archivo.json),
  // que se carga solo si lo abrís. Si alguna vieja sigue en noticias.json, también aparece en el archivo.
  const MESES_NOVEDADES = 6;
  function corteNovedades(hoy = new Date()) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - MESES_NOVEDADES, hoy.getDate());
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  const NOMBRES_MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const mesLargo = (ym) => { const [a, m] = ym.split("-"); const t = NOMBRES_MES[+m - 1] || m; return `${t[0].toUpperCase()}${t.slice(1)} de ${a}`; };
  // de la más nueva a la más vieja (por fecha y, el mismo día, por id)
  const masNuevaPrimero = (a, b) => b.fecha.localeCompare(a.fecha) || String(b.id).localeCompare(String(a.id));
  const porMes = (ns) => {
    const g = {};
    ns.forEach((n) => (g[n.fecha.slice(0, 7)] = g[n.fecha.slice(0, 7)] || []).push(n));
    return Object.entries(g).map(([ym, xs]) => `<h2>${esc(mesLargo(ym))} <span class="cuenta-mes">${xs.length}</span></h2><div class="grid">${xs.map(tarjetaNoticia).join("")}</div>`).join("");
  };

  // Charlas TED y de conferencias sobre IA (data/charlas.json), con resumen en español. Van arriba en Novedades.
  const IDIOMAS_CHARLA = { es: "Español", en: "Inglés", pt: "Portugués", fr: "Francés", it: "Italiano", de: "Alemán", ja: "Japonés", zh: "Chino" };
  const BASE_CHARLA = { transcripcion: "la transcripción de la charla", cronica: "la crónica oficial del blog de TED", descripcion: "la descripción oficial de la charla" };
  const tarjetaCharla = (c) => {
    const id = idYoutube(c.url);
    if (!id) return "";
    const datos = [c.evento, (c.fecha || "").slice(0, 4), c.duracion ? `${c.duracion} min` : "", IDIOMAS_CHARLA[c.idioma] ? `en ${IDIOMAS_CHARLA[c.idioma].toLowerCase()}` : "", c.canal, Number.isFinite(c.vistas) ? `${cifraCorta(c.vistas)} vistas` : "", Number.isFinite(c.me_gusta) ? `${cifraCorta(c.me_gusta)} me gusta` : ""].filter(Boolean);
    const fuente = c.fuente_resumen || {};
    return `<article class="card charla" data-idioma="${esc(c.idioma)}">
      <figure class="video-ficha" data-yt="${esc(id)}">
        <button type="button" class="video-play" aria-label="Ver la charla: ${esc(c.titulo_es || c.titulo)}">
          <img src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy" decoding="async" width="480" height="360">
          <span class="video-boton">${Ico("play")}</span>
        </button>
      </figure>
      <h3>${esc(c.titulo_es || c.titulo)}</h3>
      <p class="small"><b>${esc(c.orador)}</b>${c.quien ? ` · ${esc(c.quien)}` : ""}</p>
      <p class="small muted">${esc(datos.join(" · "))}</p>
      <div class="charla-resumen">${md(c.resumen)}</div>
      ${c.desarrollo ? `<details class="charla-desarrollo"><summary>Leer el resumen completo</summary>${md(c.desarrollo)}</details>` : ""}
      ${(c.ideas || []).length ? `<details><summary>Ideas clave</summary><ul>${c.ideas.map((x) => `<li>${mdInline(x)}</li>`).join("")}</ul></details>` : ""}
      <p class="small muted">${c.titulo_es && c.titulo_es !== c.titulo ? `Título original: <i>${esc(c.titulo)}</i>. ` : ""}Resumen hecho a partir de ${esc(BASE_CHARLA[c.base] || "lo publicado")}: <a href="${esc(safeUrl(fuente.url))}" target="_blank" rel="noopener noreferrer">${esc(fuente.nombre || "fuente")}</a>.${c.leccion ? ` Para profundizar: <a href="#/leccion/${esc(c.leccion)}">${esc(c.leccion)}</a>.` : ""} <a href="${esc(safeUrl(c.url))}" target="_blank" rel="noopener noreferrer">Abrir en YouTube</a></p>
    </article>`;
  };
  async function seccionCharlas() {
    let doc;
    try { doc = await cargar("data/charlas.json"); } catch (e) { return; }
    const caja = document.getElementById("charlas-n");
    if (!caja) return;
    const lista = (doc.charlas || []).filter((c) => !c.no_disponible && idYoutube(c.url))
      .sort((a, b) => (a.idioma === "es" ? 0 : 1) - (b.idioma === "es" ? 0 : 1) || (b.vistas || 0) - (a.vistas || 0));
    if (!lista.length) { caja.remove(); return; }
    const idiomas = [...new Set(lista.map((c) => c.idioma))];
    caja.querySelector(".charlas-cuenta").textContent = lista.length;
    caja.querySelector(".charlas-cuerpo").innerHTML = `
      <p class="muted">Charlas TED, TEDx y de conferencias de gente que trabaja en IA, en varios idiomas. Cada una tiene su resumen en español y dice de dónde sale. Tocá la imagen para verla acá mismo; YouTube permite activar subtítulos traducidos.</p>
      <div class="filtros" id="filtros-charlas">${["todas", ...idiomas].map((i, k) => `<button class="${k === 0 ? "on" : ""}" data-i="${esc(i)}">${esc(i === "todas" ? "Todas" : IDIOMAS_CHARLA[i] || i)}</button>`).join("")}</div>
      <div class="charlas-grid">${lista.map(tarjetaCharla).join("")}</div>`;
    caja.querySelectorAll("#filtros-charlas button").forEach((b) => b.addEventListener("click", () => {
      caja.querySelectorAll("#filtros-charlas button").forEach((x) => x.classList.toggle("on", x === b));
      caja.querySelectorAll(".charla").forEach((el) => { el.hidden = b.dataset.i !== "todas" && el.dataset.idioma !== b.dataset.i; });
    }));
  }

  // Cartel de carga de Novedades (pedido del responsable, 01/01/2027): en el medio de la pantalla, con una barra que
  // avanza según los datos que llegan y las novedades ya preparadas, cuánto falta, y se va solo al terminar.
  // Aparece solo si la carga tarda más de un cuarto de segundo: si los datos ya estaban bajados, no aparece.
  function cartelCarga(titulo) {
    let el = null, pct = 0, detalle = "Empezando…", cerrado = false;
    const pintar = () => {
      if (!el) return;
      el.querySelector(".carga-relleno").style.width = pct.toFixed(1) + "%";
      el.querySelector(".carga-pct").textContent = Math.floor(pct) + " %";
      el.querySelector(".carga-detalle").textContent = detalle;
      el.querySelector(".carga-barra").setAttribute("aria-valuenow", String(Math.floor(pct)));
    };
    const espera = setTimeout(() => {
      if (cerrado) return;
      el = document.createElement("div");
      el.id = "carga-novedades";
      el.className = "carga-fondo";
      el.innerHTML = `<div class="carga-cartel" role="dialog" aria-modal="true" aria-labelledby="carga-titulo">
        <p class="carga-titulo" id="carga-titulo">${esc(titulo)}</p>
        <div class="carga-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-labelledby="carga-titulo"><span class="carga-relleno"></span></div>
        <p class="carga-linea"><b class="carga-pct">0 %</b><span class="carga-detalle" aria-live="polite"></span></p>
      </div>`;
      document.body.appendChild(el);
      pintar();
    }, 250);
    return {
      avance(p, texto) { pct = Math.max(pct, Math.min(100, p)); if (texto) detalle = texto; pintar(); },
      cerrar() {
        cerrado = true;
        clearTimeout(espera);
        if (!el) return;
        const x = el;
        el = null;
        x.classList.add("carga-sale");
        setTimeout(() => x.remove(), 220);
      },
    };
  }
  const megas = (b) => (b / 1048576).toLocaleString("es-AR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  async function vistaNoticias() {
    // Lo que necesita la página: las novedades y el diccionario (para subrayar los términos). El 88 % de la barra es la
    // bajada (por bytes) y el 12 % restante, marcar los términos novedad por novedad.
    const cartel = cartelCarga("Cargando novedades");
    const archivos = { "data/noticias.json": { rec: 0, tot: 150000 }, "data/diccionario.json": { rec: 0, tot: 5300000 } };
    const inicio = performance.now();
    const alAvanzar = (ruta) => (rec, tot) => {
      const a = archivos[ruta];
      if (rec === true) a.rec = a.tot; // terminó (o ya estaba bajado)
      else { if (tot) a.tot = tot; a.rec = rec; }
      let r = 0, t = 0;
      for (const x of Object.values(archivos)) { r += x.rec; t += x.tot; }
      const seg = (performance.now() - inicio) / 1000;
      const falta = r > 0 && seg > 0.4 ? (t - r) / (r / seg) + 0.3 : null;
      const cuanto = falta == null ? "" : falta < 1 ? " · falta menos de 1 s" : ` · faltan unos ${Math.ceil(falta)} s`;
      cartel.avance((r / t) * 88, `${megas(r)} de ${megas(t)} MB${cuanto}`);
    };
    try {
      const [noticias] = await Promise.all([cargar("data/noticias.json", alAvanzar("data/noticias.json")), diccionario(alAvanzar("data/diccionario.json"))]);
      await armarNoticias(noticias, (f) => cartel.avance(88 + f * 12, "Preparando las novedades…"));
    } finally {
      cartel.cerrar();
    }
  }

  async function armarNoticias(noticias, avisar) {
    const corte = corteNovedades();
    const todas = (noticias.noticias || []).slice().sort(masNuevaPrimero);
    const lista = todas.filter((n) => n.fecha >= corte);
    const viejas = todas.filter((n) => n.fecha < corte);
    const cats = ["Todas", ...new Set(lista.map((n) => n.categoria))];
    app.innerHTML = `
      <h1>Novedades de IA</h1>
      <p class="lead">Lo más importante que pasó en IA en los últimos ${MESES_NOVEDADES} meses, explicado en español. Primero las fuentes que publican primero: laboratorios, papers y universidades.</p>
      ${hayVoz() ? `<div class="btn-row" style="margin-bottom:8px">${botonVoz("voz-todas-n", `${Ico("auriculares")} Escuchar todas las que se ven`)}</div>` : ""}
      <details class="card charlas-n" id="charlas-n">
        <summary>${Ico("play")} <b>Charlas para entender la IA</b> <span class="cuenta-mes charlas-cuenta"></span> <span class="small muted">TED y conferencias, con resumen en español</span></summary>
        <div class="charlas-cuerpo"><p class="muted">Cargando…</p></div>
      </details>
      <div class="filtros" id="filtros">${cats.map((c, i) => `<button class="${i === 0 ? "on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div class="card" style="margin-bottom:16px"><div class="chart-box" style="position:relative;height:220px"><canvas id="ch-cat"></canvas></div></div>
      <div id="lista-noticias"></div>
      <details class="card archivo-noticias" id="archivo-noticias">
        <summary><b>Archivo:</b> novedades de antes del ${esc(fechaLarga(corte))}</summary>
        <div class="archivo-cuerpo"><p class="muted">Se abre cuando lo tocás.</p></div>
      </details>`;
    const pintar = async (c, avisar) => {
      const filtradas = lista.filter((n) => c === "Todas" || n.categoria === c);
      document.getElementById("lista-noticias").innerHTML = porMes(filtradas) || '<p class="aviso">No hay novedades en esta categoría.</p>';
      const tarjetas = [...document.querySelectorAll("#lista-noticias .noticia")];
      if (!avisar) { marcarTerminos(tarjetas, "noticias"); return; }
      // de a 10 novedades, dejando que la barra se dibuje entre tanda y tanda
      for (let i = 0; i < tarjetas.length; i += 10) {
        marcarTerminos(tarjetas.slice(i, i + 10), "noticias");
        avisar(Math.min(1, (i + 10) / tarjetas.length));
        await new Promise((r) => setTimeout(r, 0));
      }
    };
    document.querySelectorAll("#filtros button").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("#filtros button").forEach((x) => x.classList.toggle("on", x === b));
      pintar(b.dataset.c);
    }));
    await pintar("Todas", avisar);
    seccionCharlas();
    const arch = document.getElementById("archivo-noticias");
    arch.addEventListener("toggle", async () => {
      if (!arch.open || arch.dataset.listo) return;
      arch.dataset.listo = "1";
      const cuerpo = arch.querySelector(".archivo-cuerpo");
      let guardadas = [];
      try { guardadas = (await cargar("data/noticias-archivo.json")).noticias || []; } catch (e) { /* sin archivo todavía */ }
      const ids = new Set(viejas.map((n) => n.id));
      const enArchivo = viejas.concat(guardadas.filter((n) => !ids.has(n.id))).sort(masNuevaPrimero);
      cuerpo.innerHTML = enArchivo.length
        ? `<p class="muted">${enArchivo.length} novedades con más de ${MESES_NOVEDADES} meses. Se pueden escuchar con la voz del navegador.</p>${porMes(enArchivo)}`
        : `<p class="muted">Todavía no hay novedades con más de ${MESES_NOVEDADES} meses. Cuando una pase ese tiempo, se mueve acá.</p>`;
      marcarTerminos(cuerpo.querySelectorAll(".noticia"), "noticias");
    });
    app.querySelector(".voz-todas-n")?.addEventListener("click", () => leerNoticias(document.getElementById("lista-noticias"), "Novedades de IA"));
    const cuenta = {};
    lista.forEach((n) => (cuenta[n.categoria] = (cuenta[n.categoria] || 0) + 1));
    nuevoChart(document.getElementById("ch-cat"), {
      type: "bar",
      data: { labels: Object.keys(cuenta), datasets: [{ label: "Novedades por tema", data: Object.values(cuenta), backgroundColor: paleta() }] },
      options: { plugins: { legend: { display: false }, title: { display: true, text: "Novedades por tema" } } },
    });
  }

  // tarjeta "Tu avance por curso" de Progreso: cada curso con su avance y su parte del ahorro, y el progreso final
  function tarjetaPorCurso(d, costo) {
    const des = desgloseAvance(d), av = avanceDe(d);
    const enlaceCurso = (id) => (id.startsWith("temario-") ? "#/temario" : id === "carrera" ? "#/carreras" : id === "practica" ? "#/practica" : "#/programa/" + id);
    const celdaAvance = (f) => `<b>${pctTexto(f.pr)}</b><div class="barra" style="margin-top:4px;min-width:80px"><span style="width:${f.pr}%"></span></div>`;
    const celdaCurso = (f) => { const c = enlaceContinuar(d, av, f.id); return `<a href="${enlaceCurso(f.id)}">${esc(f.titulo)}</a>${c ? `<br><span class="small">${c}</span>` : ""}`; };
    const t = des.total;
    const filasPropios = des.propios.map((f) => `<tr><td>${celdaCurso(f)}</td><td>${celdaAvance(f)}</td><td>${f.hechas} de ${f.total}</td><td>${costo.total ? pesos(f.ahorro) : "–"}</td></tr>`).join("");
    const empezados = des.programas.filter((f) => f.hechas);
    const ahorroP = (f) => (f.tipo === "publicado" ? `${pesos(f.ahorro)} <span class="small muted">de ${pesos(f.valor)}</span>` : f.tipo === "estimado" ? '<span class="small muted">en la fila de estimados</span>' : f.tipo === "gratis" ? '<span class="small muted">gratis</span>' : '<span class="small muted">sin precio</span>');
    const ps = des.progSuma;
    const filasProg = empezados.map((f) => `<tr><td>${celdaCurso(f)}</td><td>${celdaAvance(f)}</td><td>${f.hechas} de ${f.total}${f.pendientes ? ` <span class="small muted">(${f.pendientes} sin publicar)</span>` : ""}</td><td>${ahorroP(f)}</td></tr>`).join("");
    return `<div class="card" style="margin-top:16px" id="por-curso">
        <h3 style="margin-top:0">Tu avance por curso</h3>
        <p class="small muted">Se calcula con las lecciones que marcaste como estudiadas. "Continuar donde quedaste" abre la última lección que abriste de cada curso.</p>
        <div class="tabla-wrap"><table class="tabla tabla-avance"><thead><tr><th>Curso de Learn</th><th>Avance</th><th>Lecciones estudiadas</th><th>Dinero ahorrado</th></tr></thead><tbody>
          ${filasPropios}
          <tr><th scope="row">Progreso final</th><th>${celdaAvance(t)}</th><th>${t.hechas} de ${t.total}</th><th>${costo.total ? `${pesos(t.ahorro)} <span class="small muted">de ${pesos(t.de)}</span>` : "–"}</th></tr>
        </tbody></table></div>
        <p class="small muted">El progreso final es el de la barra de abajo. Su Dinero ahorrado se reparte entre estos cursos según las lecciones que estudiaste de cada uno, así la suma da justo el total.</p>
        <h3>Programas de referencia</h3>
        ${empezados.length ? `<div class="tabla-wrap"><table class="tabla tabla-avance"><thead><tr><th>Programa</th><th>Avance</th><th>Módulos estudiados</th><th>Ahorro</th></tr></thead><tbody>
          ${filasProg}
          ${ps.estimados.empezados ? `<tr><td>Programas con precio estimado (${ps.estimados.empezados} ${ps.estimados.empezados === 1 ? "empezado" : "empezados"})</td><td></td><td></td><td>${pesos(ps.estimados.ahorro)}</td></tr>` : ""}
          <tr><th scope="row">Todos los programas</th><th>${pctTexto(pctRedondo(ps.total ? (100 * ps.hechas) / ps.total : 0))}</th><th>${ps.hechas} de ${ps.total}</th><th>${pesos(ps.ahorro)} <span class="small muted">de ${pesos(ps.valor)}</span></th></tr>
        </tbody></table></div>` : `<p>Todavía no estudiaste módulos de ningún programa. Están en el menú, en «Estudiá en Learn los programas de»: de <a href="#/doctorado">01. Doctorado</a> a <a href="#/cursos">07. Cursos</a>.</p>`}
        <p class="small muted" style="margin-bottom:0">Es otra cuenta, aparte del Dinero ahorrado: cada programa vale su precio en pesos (con la misma cotización${costo.learn ? " y menos la parte que le toca del precio de Learn" : ""}) y su ahorro es ese precio por el porcentaje de sus módulos que estudiaste. No se suma al total de arriba, que ya compara el curso de Learn con todos los programas juntos. Los programas que no publican precio van juntos en una fila, con su precio estimado.</p>
      </div>`;
  }

  async function vistaProgreso() {
    const d = await datos();
    const { temario, indice, noticias, progreso, practica, carreras } = d;
    const pubC = leccionesPublicadas(indice).filter(esCarrera);
    const totalC = ((carreras && carreras.modulos) || []).reduce((a, m) => a + m.lecciones.length, 0);
    const pub = ordenProgramaCompleto(d);
    const pubP = leccionesPublicadas(indice).filter(esPractica);
    const totalP = (practica.rutas || []).reduce((a, r) => a + r.lecciones.length, 0);
    const est = leer(LS_ESTUDIADAS);
    const qz = leer(LS_QUIZ);
    const total = idsProgramaCompleto(temario).length;
    const nEst = pub.filter((l) => est[l.id]).length;
    const quizzes = Object.entries(qz).filter(([id]) => pub.some((l) => l.id === id));
    const acierto = quizzes.length ? Math.round(100 * quizzes.reduce((a, [, v]) => a + v.aciertos, 0) / quizzes.reduce((a, [, v]) => a + v.total, 0)) : null;
    const acts = progreso.actualizaciones || [];
    const costo = costoProgramas(carreras);
    const pctCurso = avanceCurso(temario, practica, carreras).pct;
    const prCurso = pctRedondo(pctCurso);
    const ahorro = costo.neto * prCurso / 100;
    const tarjetaAhorro = costo.total ? `<div class="card ahorro" style="margin-top:16px" id="ahorro">
        <h3 style="margin-top:0">Dinero ahorrado</h3>
        <p class="ahorro-num"><b>${pesos(ahorro)}</b> <span class="muted">de ${pesos(costo.neto)}</span></p>
        <p class="small muted">Es tu avance en el curso (${pctTexto(prCurso)}) por lo que cuesta inscribirse en los programas que sigue Learn (${pesos(costo.total)})${costo.learn ? `, menos el precio de Learn (${pesos(costo.learn)})` : ", menos el precio de Learn, que hoy es gratis"}. Es un valor de referencia: suma los precios de inscripción de todos los programas de «Estudiá en Learn los programas de», incluidas las maestrías y licenciaturas. Esos programas dan títulos oficiales (las universidades) o sus propios certificados (las escuelas y empresas); Learn no da títulos oficiales ni reemplaza esos títulos o certificados.${costo.estimado ? " Incluye estimaciones para programas que no publican precio." : ""}</p>
        <details><summary>Ver los precios, sus fuentes y la cotización</summary>
        <div class="tabla-wrap"><table class="tabla"><thead><tr><th>Programa</th><th>Precio oficial</th><th>En pesos</th><th>Consultado</th></tr></thead><tbody>
        ${costo.filas.map(({ p, k, ars }) => `<tr><td>${esc(p.institucion)} · ${esc(p.nombre)}</td><td><a href="${esc(k.fuente)}" target="_blank" rel="noopener">${k.moneda === "USD" ? "US$" + k.monto.toLocaleString("es-AR") : pesos(k.monto)}</a>${k.detalle ? `<br><span class="small muted">${esc(k.detalle)}</span>` : ""}</td><td>${pesos(ars)}</td><td>${esc(k.consultado || "")}${k.revisar ? `<br><span class="small muted">a revisar</span>` : ""}</td></tr>`).join("")}
        ${costo.estimado ? `<tr><td>Estimaciones para programas que no publican precio</td><td>—</td><td>${pesos(costo.estimado)}</td><td></td></tr>` : ""}
        </tbody></table></div>
        ${costo.cot ? `<p class="small">Los precios en dólares se pasan a pesos con el ${esc(costo.cot.tipo)} del ${esc(fechaLarga(costo.cot.fecha))}: ${pesos(costo.cot.usd_ars)} por dólar (<a href="${esc(costo.cot.fuente)}" target="_blank" rel="noopener">fuente</a>).</p>` : ""}
        ${costo.sin.length ? `<p class="small">Sin precio publicado, no se suman: ${costo.sin.map((p) => esc(p.institucion + " · " + p.nombre)).join("; ")}.</p>` : ""}
        <p class="small muted" style="margin-bottom:0">Precios consultados entre el ${esc(fechaLarga(costo.desde))} y el ${esc(fechaLarga(costo.hasta))}. Se revisan todos los domingos.</p>
        </details></div>` : "";

    app.innerHTML = `
      <h1>Progreso y avances</h1>
      <p class="lead">Cómo crece la web y cómo vas vos. Tu avance (lecciones estudiadas, resultados de los cuestionarios y dónde quedaste en cada curso) se guarda solo en este navegador: si borrás los datos del sitio o cambiás de dispositivo, se pierde.</p>
      <div class="grid cols-4">
        <div class="card stat"><div class="num">${pub.length}</div><div class="label">lecciones publicadas</div></div>
        <div class="card stat"><div class="num">${total - pub.length}</div><div class="label">lecciones del temario por publicar</div></div>
        <div class="card stat"><div class="num">${nEst}/${pub.length}</div><div class="label">estudiadas por vos</div></div>
        <div class="card stat"><div class="num">${acierto === null ? "–" : acierto + "%"}</div><div class="label">aciertos en cuestionarios</div></div>
      </div>
      ${tarjetaAhorro}
      ${tarjetaPorCurso(d, costo)}
      <div class="grid cols-2" style="margin-top:16px">
        <div class="card"><h3 style="margin-top:0">La web crece</h3><div style="position:relative;height:260px"><canvas id="ch-crec"></canvas></div></div>
        <div class="card"><h3 style="margin-top:0">Tu avance</h3><div style="position:relative;height:260px"><canvas id="ch-yo"></canvas></div></div>
      </div>
      ${totalP ? `<div class="card" style="margin-top:16px"><h3 style="margin-top:0"><a href="#/practica">Programa de Empresas</a> (sección práctica)</h3>
        <p style="margin:0">${pubP.length} lecciones escritas de ${totalP} en el programa · ${pubP.filter((l) => est[l.id]).length} estudiadas por vos.</p>
        <div class="barra" style="margin-top:8px"><span style="width:${Math.round((100 * pubP.length) / totalP)}%"></span></div></div>` : ""}
      ${totalC ? `<div class="card" style="margin-top:16px"><h3 style="margin-top:0"><a href="#/carreras">Carrera de AI Engineer</a></h3>
        <p style="margin:0">${pubC.length} lecciones escritas de ${totalC} en la carrera · ${pubC.filter((l) => est[l.id]).length} estudiadas por vos.</p>
        <div class="barra" style="margin-top:8px"><span style="width:${Math.round((100 * pubC.filter((l) => est[l.id]).length) / totalC)}%"></span></div></div>` : ""}
      <div class="card" style="margin-top:16px"><h3 style="margin-top:0">Cobertura por módulo de Núcleo de IA</h3><div style="position:relative;height:300px"><canvas id="ch-mod"></canvas></div></div>
      <h2>Próximo en la web</h2>
      <div class="card">
        <p style="margin-top:0">${progreso.proximo?.temario ? `Próxima lección del temario: <b>${esc(progreso.proximo.temario)}</b> ${(() => { const i = infoTemario(temario, progreso.proximo.temario); return i ? "· " + esc(i.leccion.titulo) : ""; })()}` : "Temario completo: <b>todas las lecciones están publicadas</b>"}</p>
        <p>Próximo tipo de lección: <b>${progreso.proximo?.tipo === "novedad" ? "tema nuevo salido de las noticias" : "lección del temario"}</b></p>
        ${(progreso.bloque_n_pendientes || []).length ? `<p style="margin-bottom:0">Temas nuevos en espera: ${(progreso.bloque_n_pendientes || []).map((t) => `<span class="chip">${esc(t.titulo || t)}</span>`).join("")}</p>` : ""}
      </div>
      <h2>Registro de actualizaciones</h2>
      <div class="card tabla-wrap"><table class="tabla"><thead><tr><th>Fecha</th><th>Hora</th><th>Lecciones</th><th>Novedades</th><th>Nota</th></tr></thead><tbody>
        ${acts.slice().reverse().map((a) => `<tr><td>${esc(fechaLarga(a.fecha))}</td><td>${esc(a.hora || "")}</td><td>${(a.lecciones || []).map((x) => `<a href="#/leccion/${esc(x)}">${esc(x)}</a>`).join(", ") || "–"}</td><td>${esc(a.noticias ?? 0)}</td><td>${esc(a.nota || "")}</td></tr>`).join("")}
      </tbody></table></div>
      <div class="btn-row" style="margin-top:16px"><button class="btn secondary" id="reset">Borrar mi avance en este navegador</button></div>
    `;
    // crecimiento acumulado
    let accL = 0, accN = 0;
    const labels = [], serieL = [], serieN = [];
    acts.forEach((a) => { accL += (a.lecciones || []).length; accN += a.noticias || 0; labels.push(`${a.fecha.slice(5)} ${a.hora || ""}`); serieL.push(accL); serieN.push(accN); });
    nuevoChart(document.getElementById("ch-crec"), {
      type: "line",
      data: { labels, datasets: [{ label: "Lecciones (acumulado)", data: serieL, fill: true, tension: .3 }, { label: "Novedades (acumulado)", data: serieN, fill: false, tension: .3 }] },
      options: { plugins: { legend: { position: "bottom" } }, scales: { y: { beginAtZero: true } } },
    });
    nuevoChart(document.getElementById("ch-yo"), {
      type: "doughnut",
      data: { labels: ["Estudiadas", "Publicadas sin estudiar", "Por publicar"], datasets: [{ data: [nEst, pub.length - nEst, Math.max(0, total - pub.filter((l) => l.tipo === "temario").length)], backgroundColor: ["#ff2d55", "#5c9dff", "#3a3f4d"] }] },
      options: { plugins: { legend: { position: "bottom" } }, cutout: "62%" },
    });
    const A = temario.bloques.find((b) => b.id === "A");
    nuevoChart(document.getElementById("ch-mod"), {
      type: "bar",
      data: { labels: A.modulos.map((m) => m.titulo), datasets: [
        { label: "Estudiadas", data: A.modulos.map((m) => m.lecciones.filter((l) => est[l.id] && pub.some((p) => p.id === l.id)).length), color: "#ff2d55" },
        { label: "Publicadas", data: A.modulos.map((m) => m.lecciones.filter((l) => pub.some((p) => p.id === l.id)).length), color: "#5c9dff" },
        { label: "Total", data: A.modulos.map((m) => m.lecciones.length), color: "#3a3f4d" }] },
      options: { plugins: { legend: { position: "bottom" } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } },
    });
    document.getElementById("reset").addEventListener("click", () => {
      if (confirm("¿Borrar las lecciones estudiadas, los resultados de cuestionarios y dónde quedaste en cada curso, guardados en este navegador?")) {
        Object.keys(localStorage).filter(k=>/^learn\.(escucha|origen)\./.test(k)).forEach(k=>localStorage.removeItem(k));localStorage.removeItem(LS_ESTUDIADAS); localStorage.removeItem(LS_QUIZ); localStorage.removeItem(LS_AVANCE); vistaProgreso(); pintarBarraCurso();
      }
    });
    void noticias;
  }

  async function vistaDiccionario(abrir) {
    const { indice } = await datos();
    await diccionario();
    const pub = new Set(leccionesPublicadas(indice).map((l) => l.id));
    const terminos = dicc.terminos.slice().sort((a, b) => a.termino.localeCompare(b.termino, "es"));
    const cats = ["Todas", ...[...new Set(terminos.map((t) => t.categoria))].sort((a, b) => a.localeCompare(b, "es"))];
    const sinTildes = (x) => String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const inicial = (t) => sinTildes(t.termino).charAt(0).toUpperCase();
    const tipos = ["Todos", ...Object.keys(TIPOS_TERMINO).filter((k) => terminos.some((t) => (t.tipo || "concepto") === k))];
    const busca = new Map(terminos.map((t) => [t.id, sinTildes([t.termino, t.en, t.corto, ...(t.variantes || [])].join(" "))]));
    app.innerHTML = `
      <h1>Diccionario de IA</h1>
      <p class="lead">Cada concepto explicado en palabras simples, con un dibujo, un gráfico o un interactivo. En las lecciones y novedades, las palabras <button type="button" class="termino no-click" tabindex="-1" aria-hidden="true">subrayadas así</button> abren esta misma ayuda sin salir de la página.</p>
      <div class="grid cols-4" style="margin:12px 0">
        <div class="card stat"><div class="num">${terminos.length}</div><div class="label">conceptos</div></div>
        <div class="card stat"><div class="num">${cats.length - 1}</div><div class="label">temas</div></div>
        <div class="card stat"><div class="num">${terminos.reduce((a, t) => a + (t.visual || []).length, 0)}</div><div class="label">gráficos, diagramas e interactivos</div></div>
        <div class="card stat"><div class="num">${terminos.filter((t) => t.leccion && pub.has(t.leccion)).length}</div><div class="label">con lección publicada</div></div>
      </div>
      <input type="search" id="bd" placeholder="Buscar un concepto, en español o en inglés…" aria-label="Buscar en el diccionario" style="width:100%;margin:8px 0 10px">
      <div class="filtros" id="tipos" aria-label="Filtrar por tipo">${tipos.map((c, i) => `<button class="${i === 0 ? "on" : ""}" data-c="${esc(c)}">${esc(c === "Todos" ? "Todos los tipos" : TIPOS_TERMINO[c] + "s")}</button>`).join("")}</div>
      <div class="filtros" id="cats">${cats.map((c, i) => `<button class="${i === 0 ? "on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div id="dic"></div>
      <div class="card" style="margin-top:16px"><h3 style="margin-top:0">Conceptos por tema</h3><div style="position:relative;height:260px"><canvas id="ch-dic"></canvas></div></div>`;
    let cat = "Todas", tipo = "Todos";
    const pintar = () => {
      const q = sinTildes(document.getElementById("bd").value.trim());
      const lista = terminos.filter((t) => (cat === "Todas" || t.categoria === cat) && (tipo === "Todos" || (t.tipo || "concepto") === tipo) &&
        (!q || busca.get(t.id).includes(q)));
      const grupos = {};
      lista.forEach((t) => (grupos[inicial(t)] = grupos[inicial(t)] || []).push(t));
      document.getElementById("dic").innerHTML = Object.entries(grupos).map(([l, ts]) => `
        <h2 class="letra">${esc(l)}</h2>
        <div class="grid cols-3">${ts.map((t) => `
          <button type="button" class="card tarjeta-termino" data-t="${esc(t.id)}">
            <span class="tt">${esc(t.termino)}</span>
            <span class="en">${esc(t.en)}</span>
            <span class="corto">${esc(t.corto)}</span>
            <span><span class="chip">${esc(t.categoria)}</span>${t.tipo && t.tipo !== "concepto" ? `<span class="chip">${esc(TIPOS_TERMINO[t.tipo])}</span>` : ""}${t.estado && t.estado !== "activo" ? `<span class="chip estado-${esc(t.estado)}">${esc(ESTADOS_TERMINO[t.estado] || t.estado)}</span>` : ""}</span>
          </button>`).join("")}</div>`).join("") || '<p class="aviso">No encontré ese concepto. Probá con otra palabra o en inglés.</p>';
    };
    document.getElementById("bd").addEventListener("input", pintar);
    document.querySelectorAll("#cats button").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("#cats button").forEach((x) => x.classList.toggle("on", x === b));
      cat = b.dataset.c; pintar();
    }));
    document.querySelectorAll("#tipos button").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("#tipos button").forEach((x) => x.classList.toggle("on", x === b));
      tipo = b.dataset.c; pintar();
    }));
    document.getElementById("dic").addEventListener("click", (e) => {
      const b = e.target.closest(".tarjeta-termino");
      if (b) abrirTermino(b.dataset.t);
    });
    pintar();
    const cuenta = {};
    terminos.forEach((t) => (cuenta[t.categoria] = (cuenta[t.categoria] || 0) + 1));
    const orden = Object.entries(cuenta).sort((a, b) => b[1] - a[1]);
    nuevoChart(document.getElementById("ch-dic"), {
      type: "bar",
      data: { labels: orden.map((x) => x[0]), datasets: [{ label: "Conceptos", data: orden.map((x) => x[1]), backgroundColor: paleta() }] },
      options: { indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: { ticks: { precision: 0 } } } },
    });
    if (abrir && dicc.porId.has(abrir) && !(history.state && history.state.modal)) abrirTermino(abrir);
  }

  // ---------- versión y registro de cambios (CHANGELOG.md) ----------
  let cambiosCache = null;
  async function cambios() {
    if (cambiosCache) return cambiosCache;
    const r = await fetch("CHANGELOG.md", { cache: "no-cache" });
    if (!r.ok) throw new Error(`No se pudo cargar CHANGELOG.md (${r.status})`);
    const texto = await r.text();
    const versiones = [];
    let actual = null;
    texto.split("\n").forEach((linea) => {
      const m = linea.match(/^## \[(\d+\.\d+\.\d+)\] - (\d{4}-\d{2}-\d{2})/);
      if (m) { actual = { version: m[1], fecha: m[2], md: "" }; versiones.push(actual); }
      else if (actual) actual.md += linea + "\n";
    });
    const intro = texto.split(/\n## \[/)[0].replace(/^# .*\n/, "");
    cambiosCache = { versiones, intro };
    return cambiosCache;
  }
  function pieVersion() {
    cambios().then(({ versiones }) => {
      const el = document.getElementById("version-web");
      const v = versiones[0];
      if (el && v) el.innerHTML = `Versión <a href="#/cambios">${esc(v.version)}</a> (${esc(fechaLarga(v.fecha))}).`;
    }).catch(() => {});
  }
  // la empresa dueña de la marca sale de data/emisor.json; vacía, no se muestra nada
  function pieEmpresa() {
    cargar("data/emisor.json").then((e) => {
      const el = document.getElementById("empresa-web");
      if (el && e && e.empresa) el.innerHTML = `<br>${esc(e.marca || "Learn")}, una marca de ${esc(e.empresa)}.`;
    }).catch(() => {});
  }

  async function vistaCambios() {
    const { versiones, intro } = await cambios();
    const v = versiones[0];
    app.innerHTML = `
      <h1>Cambios de la web</h1>
      <p class="lead">Estás en la versión <b>${esc(v ? v.version : "?")}</b>${v ? `, del ${esc(fechaLarga(v.fecha))}` : ""}. Acá está todo lo que se fue sumando, de lo más nuevo a lo más viejo.</p>
      <details class="card no-voz" style="margin-bottom:16px"><summary>Cómo se numeran las versiones</summary>${md(intro)}</details>
      ${versiones.map((x, i) => `<section class="card cambio${i === 0 ? " cambio-actual" : ""}">
        <h2><span class="chip accent">v${esc(x.version)}</span> ${esc(fechaLarga(x.fecha))}${i === 0 ? ' <span class="chip ok">actual</span>' : ""}</h2>
        ${md(x.md.replace(/^### /gm, "#### "))}
      </section>`).join("")}`;
  }

  // ---------- fuentes para estar al día ----------
  async function vistaFuentes() {
    const doc = await cargar("data/fuentes.json");
    const lista = doc.fuentes || [];
    const formatos = doc.formatos || [];
    const IDIOMA = { es: "Español", en: "Inglés" };
    const NIVEL = { inicial: "Inicial", intermedio: "Intermedio", avanzado: "Avanzado" };
    const filtro = { formato: "todos", idioma: "todos", nivel: "todos", tuyas: false };
    const fila = (clave, opciones) => `<div class="filtros" data-filtro="${clave}">${opciones.map(([v, t], i) => `<button type="button" class="${i === 0 ? "on" : ""}" data-v="${esc(v)}">${esc(t)}</button>`).join("")}</div>`;
    app.innerHTML = `
      <h1>Fuentes para estar al día</h1>
      <p class="lead">Canales, podcasts, newsletters, repositorios y comunidades de IA, en español y en inglés. Cada tarjeta dice de qué trata, para quién sirve y de dónde sale su dato de popularidad.</p>
      <div class="no-voz">
        ${fila("formato", [["todos", "Todos"], ...formatos.map((f) => [f.id, f.titulo])])}
        ${fila("idioma", [["todos", "Todos los idiomas"], ["es", "Español"], ["en", "Inglés"]])}
        ${fila("nivel", [["todos", "Todos los niveles"], ["inicial", "Inicial"], ["intermedio", "Intermedio"], ["avanzado", "Avanzado"]])}
        <div class="filtros" data-filtro="tuyas"><button type="button" data-v="tuyas">${Ico("estrella")} Solo las que pasaste vos</button></div>
      </div>
      <div class="card no-voz" style="margin-bottom:16px"><div class="chart-box" style="position:relative;height:${60 + 24 * lista.filter((f) => f.seguidores).length}px"><canvas id="ch-fuentes"></canvas></div>
        <p class="small muted" style="margin:6px 0 0">Suscriptores o lectores según la fuente y la fecha que dice cada tarjeta. No es un ranking exacto: cada sitio mide distinto.</p></div>
      <div id="lista-fuentes"></div>
      ${(doc.descartadas || []).length ? `<div class="card" style="margin-top:20px"><h3 style="margin-top:0">Lo que quedó afuera</h3><ul>${doc.descartadas.map((d) => `<li><b>${esc(d.nombre)}:</b> ${esc(d.motivo)}</li>`).join("")}</ul></div>` : ""}
      <p class="small muted">Revisado el ${esc(fechaLarga(doc.actualizado))}.</p>`;
    const tarjeta = (f) => `<article class="card fuente" data-id="${esc(f.id)}">
        <div class="meta"><span class="chip">${esc(f.plataforma)}</span><span class="chip">${esc(IDIOMA[f.idioma] || f.idioma)}</span><span class="chip nivel-${esc(f.nivel)}">${esc(NIVEL[f.nivel] || f.nivel)}</span>${f.tuya ? `<span class="chip accent">${Ico("estrella")} La pasaste vos</span>` : ""}</div>
        <h3>${esc(f.nombre)}</h3>
        <p class="f-trata">${esc(f.trata)}</p>
        <p class="f-para"><b>Para quién:</b> ${esc(f.para_quien)}</p>
        <p class="small muted f-dato">${Ico("barras")} ${esc(f.dato)}</p>
        ${f.aviso ? `<p class="small aviso-chico">${esc(f.aviso)}</p>` : ""}
        <p class="no-voz" style="margin:0"><a class="btn secondary" href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener noreferrer">Abrir ${Ico("externo")}</a></p>
      </article>`;
    const pintar = () => {
      const pasa = (f) => (filtro.formato === "todos" || f.formato === filtro.formato) && (filtro.idioma === "todos" || f.idioma === filtro.idioma)
        && (filtro.nivel === "todos" || f.nivel === filtro.nivel) && (!filtro.tuyas || f.tuya);
      const html = formatos.map((fm) => {
        const items = lista.filter((f) => f.formato === fm.id && pasa(f));
        return items.length ? `<h2>${esc(fm.titulo)} <span class="small muted">(${items.length})</span></h2><div class="grid cols-2">${items.map(tarjeta).join("")}</div>` : "";
      }).join("");
      document.getElementById("lista-fuentes").innerHTML = html || '<p class="aviso">No hay fuentes con esos filtros.</p>';
    };
    app.querySelectorAll(".filtros[data-filtro]").forEach((fila) => fila.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const clave = fila.dataset.filtro;
      if (clave === "tuyas") { filtro.tuyas = !filtro.tuyas; b.classList.toggle("on", filtro.tuyas); }
      else { filtro[clave] = b.dataset.v; fila.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); }
      pintar();
    }));
    pintar();
    const conNumero = lista.filter((f) => f.seguidores).sort((a, b) => b.seguidores - a.seguidores);
    nuevoChart(document.getElementById("ch-fuentes"), {
      type: "bar",
      data: { labels: conNumero.map((f) => f.nombre.replace(/ \(.*\)$/, "").replace(/:.*$/, "")), datasets: [{ label: "Suscriptores o lectores (millones)", data: conNumero.map((f) => +(f.seguidores / 1e6).toFixed(2)) }] },
      options: { indexAxis: "y", maintainAspectRatio: false, scales: { y: { ticks: { autoSkip: false, font: { size: 11 } } } }, plugins: { legend: { display: false }, title: { display: true, text: "Suscriptores o lectores (millones)" } } },
    });
  }

  async function vistaAcerca() {
    const { temario } = await datos();
    app.innerHTML = `
      <h1>Acerca de Learn</h1>
      <div class="card">
        <p style="margin-top:0"><b>Learn</b> es una web de aprendizaje de Inteligencia Artificial que se actualiza sola todos los días a las 00:00 (hora de Argentina).</p>
        <h3>De dónde sale el temario</h3>
        <p>La base son los programas públicos de universidades que llevan la delantera en IA, porque la información llega primero ahí. La Licenciatura en Inteligencia Artificial de la UTN (Plan 2026) se usa como referencia local para ordenar los contenidos.</p>
        <ul>${Object.entries(temario.fuentes || {}).map(([k, v]) => `<li><b>${esc(k)}</b>: ${esc(v)}</li>`).join("")}</ul>
        <h3>Programa de Empresas</h3>
        <p>El <a href="#/practica">Programa de Empresas</a> es para quien quiere hacer cosas con IA sin estudiar toda la teoría. Tiene una ruta por herramienta (Claude, ChatGPT, Gemini y AI Studio, Codex, Antigravity, Meta AI y otras), más n8n y WhatsApp, APIs de IA y una ruta para desarrollar bien con agentes. Se basa en los cursos gratis y la documentación oficial de cada empresa, explicados con nuestras palabras, y cada lección dice qué día se comparó con esas fuentes.</p>
        <h3>Cómo avanza</h3>
        <ul>
          <li>Se alternan lecciones: una del temario, en orden, y otra con un tema nuevo que salió de las noticias.</li>
          <li>Cada novedad enlaza a su fuente original. Primero laboratorios (Anthropic, OpenAI, Google DeepMind, Meta), después papers (arXiv, Hugging Face) y universidades (BAIR, Stanford HAI, MIT).</li>
          <li>Los términos técnicos van siempre también en inglés, y los que están en el <a href="#/diccionario">diccionario</a> se pueden tocar para ver su explicación con un gráfico.</li>
        </ul>
        <h3>Escuchar en vez de leer</h3>
        <p>Cada lección, novedad y concepto del diccionario tiene un botón <b>Escuchar</b>, gratis y sin instalar nada. Podés pausar, saltar de párrafo y cambiar la velocidad. Con <b>Escuchar las lecciones seguidas</b> pasa sola de una lección a la siguiente, ideal con auriculares.</p>
        <p>En el celular, al escuchar, la página se pone en <b>pantalla completa</b> (sin menú ni cabecera) para seguir el texto resaltado. En la computadora la página queda como está, con el menú a la vista. En los dos, el botón ${Ico("expandir")} entra y sale de la pantalla completa, y en ${Ico("ajustes")} podés prender o apagar que se ponga sola, cambiar la velocidad y elegir la voz. Lo que elegís queda guardado en tu navegador.</p>
        <ul>
          <li>Se escucha con la <b>voz de tu dispositivo</b>: no descarga audio, así la web anda liviana también con datos del celular. En ${Ico("ajustes")} elegís la voz.</li>
          <li><b>En iPhone y iPad la voz se corta si se bloquea la pantalla o cambiás de app</b>; si se corta, tocá ${Ico("play")} para seguir donde quedó. En iPhone se suman voces en Ajustes › Accesibilidad › Contenido leído › Voces › Español.</li>
          <li>Los diagramas, gráficos e interactivos no se leen: se nombran para que sepas que están en pantalla.</li>
        </ul>
        <h3>Tu progreso</h3>
        <p style="margin-bottom:0">Las lecciones que marcás como estudiadas, tus resultados en los cuestionarios y dónde quedaste en cada curso y en cada lección quedan guardados solo en tu navegador. No hay cuentas y tu progreso no se envía a ningún lado. Para saber cuánto se usa la web, se cuentan las páginas visitadas con GoatCounter, sin datos de tu progreso.</p>
      </div>`;
  }

  function pieActualizacion(progreso) {
    const u = (progreso.actualizaciones || []).slice(-1)[0];
    const el = document.getElementById("ultima-act");
    if (u && el) el.textContent = ` Última actualización: ${fechaLarga(u.fecha)}${u.hora ? ", " + u.hora + " hs" : ""}.`;
  }

  // ---------- historial: botón Volver y lugar de cada página ----------
  // Las secciones cambian sin recargar (rutas.js). Para que Volver (el botón de la lección, el del
  // navegador o el gesto del celular) deje todo como estaba, cada paso del historial guarda:
  // k = clave para recordar hasta dónde bajaste y qué grupos abriste, y d = cuántas páginas de Learn hay antes.
  try { history.scrollRestoration = "manual"; } catch (e) { /* navegador viejo */ }
  let rutaMostrada = null, dibujando = false, profAnterior = null;
  const LS_POS = "learn.posiciones";
  const posiciones = (() => { try { return JSON.parse(sessionStorage.getItem(LS_POS)) || {}; } catch (e) { return {}; } })();
  const nuevaClave = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  function guardarPos() {
    const s = history.state;
    if (dibujando || !s || !s.k || Rutas.actual() !== rutaMostrada) return;
    const det = [...app.querySelectorAll("details")];
    posiciones[s.k] = { y: Math.round(window.scrollY), det: det.length ? det.map((d) => (d.open ? 1 : 0)).join("") : "" };
    const claves = Object.keys(posiciones);
    if (claves.length > 80) delete posiciones[claves[0]];
    try { sessionStorage.setItem(LS_POS, JSON.stringify(posiciones)); } catch (e) { /* sin almacenamiento */ }
    guardarLectura();
  }
  // Posición de lectura de cada lección, persistente entre visitas (learn.avance → lecturas). Lo de arriba
  // (sessionStorage, por paso del historial) sirve para Volver dentro de la pestaña; esto, para cuando volvés otro día.
  let lecturaLibre = 0; // mientras se restaura una posición no se guarda (la página todavía está creciendo)
  function guardarLectura() {
    if (!rutaMostrada || !rutaMostrada.startsWith("#/leccion/") || Date.now() < lecturaLibre) return;
    if (!app.querySelector("article.leccion")) return; // lección sin publicar: nada que recordar
    const id = decodeURIComponent(rutaMostrada.slice("#/leccion/".length));
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = Math.max(0, window.scrollY);
    const a = AV.leer(almacen) || AV.vacio();
    AV.guardar(almacen, AV.registrarLectura(a, id, { y, p: max > 0 ? Math.min(1, y / max) : 0, w: window.innerWidth }, Date.now()));
  }
  // al abrir una lección, vuelve a donde la dejaste (si no la marcaste como estudiada y la voz no está llevando la lectura)
  function lecturaParaRestaurar(id) {
    const a = AV.leer(almacen);
    const l = a && a.lecturas[id];
    if (!l || l.y < 20) return null;
    return l;
  }
  function restaurarLectura(l) {
    const ruta = rutaMostrada;
    let ultimo = null;
    const destino = () => (Math.abs(window.innerWidth - l.w) <= 1 ? l.y : Math.round(l.p * Math.max(0, document.documentElement.scrollHeight - window.innerHeight)));
    const ir = () => {
      if (rutaMostrada !== ruta) return; // ya estás en otra página
      if (ultimo !== null && Math.abs(window.scrollY - ultimo) > 2) return; // ya te moviste vos
      window.scrollTo(0, destino());
      ultimo = window.scrollY;
    };
    lecturaLibre = Date.now() + 2100;
    ir();
    // los gráficos y diagramas terminan de dibujarse después y empujan la página: se vuelve a ubicar
    setTimeout(ir, 350);
    setTimeout(ir, 1000);
    setTimeout(ir, 2000);
  }
  window.addEventListener("pagehide", () => guardarPos());
  let posPendiente = false;
  window.addEventListener("scroll", () => {
    if (posPendiente) return;
    posPendiente = true;
    setTimeout(() => { posPendiente = false; guardarPos(); }, 200);
  }, { passive: true });
  app.addEventListener("toggle", () => guardarPos(), true);
  function restaurarPos(pos) {
    if (!pos) { window.scrollTo(0, 0); return; }
    lecturaLibre = Date.now() + 1100; // la posición de lectura se guarda cuando la página ya se ubicó
    const det = [...app.querySelectorAll("details")];
    if (pos.det && pos.det.length === det.length) det.forEach((d, i) => { d.open = pos.det[i] === "1"; });
    let ultimo = null;
    const ir = () => {
      if (ultimo !== null && Math.abs(window.scrollY - ultimo) > 2) return; // ya te moviste vos
      window.scrollTo(0, pos.y);
      ultimo = window.scrollY;
    };
    ir();
    // los gráficos y diagramas terminan de dibujarse después y empujan la página: se vuelve a ubicar
    setTimeout(ir, 350);
    setTimeout(ir, 1000);
  }
  // botón "← Volver" de las páginas: vuelve a la página anterior de Learn, o a "padre" si entraste directo
  function volver(padre) {
    if (history.state && history.state.d > 0) history.back();
    else Rutas.ir(padre);
  }
  app.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".btn-volver");
    if (b) { e.preventDefault(); volver(b.dataset.padre || "#/"); }
  });
  // atrás o adelante dentro de la misma página: solo cambia la ventana del diccionario
  window.addEventListener("popstate", () => {
    if (Rutas.actual() !== rutaMostrada) { router(); return; } // cambió la página: la dibuja el router
    const s = history.state || {};
    if (s.modal) abrirTermino(s.modal, { sinHistoria: true }); else cerrarTermino();
  });

  // ---------- router ----------
  // ---------- Certificación (prototipo; ver docs/specs/certificacion.md y docs/decisiones/0013) ----------
  // Un curso se certifica con: cada cuestionario de lección aprobado, cada examen de módulo aprobado y el examen final aprobado.
  // Todo se guarda en este navegador. Mientras la web sea estática las respuestas están en el repositorio público,
  // así que nada de esto es a prueba de trampas: eso llega con cuentas y validación en el servidor.
  const LS_EXAMENES = "learn.examenes";         // { "temario-a:A1": {aciertos, total, fecha, aprobado}, "temario-a:final": {...} }
  const LS_CERTIFICADOS = "learn.certificados"; // { "temario-a": {codigo, nombre, fecha, nota} }
  const APROBAR = 70;          // % para aprobar cuestionarios y exámenes
  const PREG_MODULO = 15;      // máximo de preguntas del examen de módulo
  const PREG_FINAL_LECC = 10;  // del examen final: sorteadas de los cuestionarios de las lecciones
  const PREG_FINAL_BANCO = 10; // del examen final: sorteadas del banco integrador data/examenes/<curso>.json
  const LEYENDA_CERT = "Certificación de finalización emitida por Learn. No es un título oficial.";
  const JSPDF = { src: "https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js", sri: "sha384-qovJwSBbRDPP5cEjCp8S0UP66wrvnjaa60XMOGzTNanrThcrGfXfnZkvgY8N1KT3" };
  const aprobo = (a, t) => t > 0 && (100 * a) / t >= APROBAR;
  const quizAprobado = (qz, id) => !!qz[id] && aprobo(qz[id].aciertos, qz[id].total);

  // la misma lista que arma tools/cursos.py
  function cursosCertificables({ temario, practica, carreras, indice }) {
    const pub = new Set(leccionesPublicadas(indice).map((l) => l.id));
    const mod = (m) => ({ id: m.id, titulo: m.titulo, lecciones: (m.lecciones || []).map((l) => l.id) });
    const out = [];
    temario.bloques.forEach((b, i) => out.push({ id: "temario-" + b.id.toLowerCase(), grupo: "Programa Unificado de IA", titulo: `Programa Unificado de IA · ${i+1}. ${b.titulo}`, modulos: b.modulos.map(mod) }));
    if ((carreras.modulos || []).length) out.push({ id: "carrera", grupo: "Carrera y práctica", titulo: carreras.titulo || "Carrera de AI Engineer", modulos: carreras.modulos.map(mod) });
    if ((practica.rutas || []).length) out.push({ id: "practica", grupo: "Carrera y práctica", titulo: "Programa de Empresas", modulos: practica.rutas.map(mod) });
    // cada tecnología del Programa de Empresas también es un curso, con su examen final y su Certificación (parte: no suma aparte al contador total)
    (practica.rutas || []).forEach((r) => out.push({ id: "practica-" + r.id, grupo: "Programa de Empresas por tecnología", titulo: `Programa de Empresas: ${r.titulo}`, parte: true, modulos: [mod(r)] }));
    (carreras.programas || []).forEach((p) => {
      const ms = p.modulos || [];
      out.push({ id: p.id, grupo: "Programas", titulo: `${p.institucion} · ${p.nombre}`, pendientes: ms.filter((m) => !m.leccion).length,
        modulos: ms.map((m, i) => ({ id: "M" + String(i + 1).padStart(2, "0"), titulo: m.titulo, lecciones: m.leccion ? [m.leccion] : (m.estudialo || []).slice() })) });
    });
    out.forEach((c) => { c.lecciones = c.modulos.flatMap((m) => m.lecciones); c.completo = c.lecciones.length > 0 && c.lecciones.every((id) => pub.has(id)) && !c.pendientes; });
    return out;
  }

  function estadoCurso(c) {
    const qz = leer(LS_QUIZ), ex = leer(LS_EXAMENES), certs = leer(LS_CERTIFICADOS);
    const leccOk = c.lecciones.filter((id) => quizAprobado(qz, id)).length;
    const mods = c.modulos.map((m) => {
      const una = m.lecciones.length < 2; // un módulo de una sola lección se aprueba con el cuestionario de esa lección
      const r = ex[c.id + ":" + m.id];
      return { m, una, r, ok: una ? m.lecciones.length === 1 && quizAprobado(qz, m.lecciones[0]) : !!(r && r.aprobado) };
    });
    const fin = ex[c.id + ":final"];
    const listoFinal = c.completo && leccOk === c.lecciones.length && mods.every((x) => x.ok);
    return { leccOk, leccTot: c.lecciones.length, mods, modsOk: mods.filter((x) => x.ok).length, fin, finOk: !!(fin && fin.aprobado), listoFinal, cert: certs[c.id] || null };
  }

  function barajar(xs) {
    const a = xs.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // mezcla las opciones de una pregunta y corrige el índice de la correcta
  function barajarOpciones(q) {
    const orden = barajar(q.opciones.map((_, i) => i));
    return { pregunta: q.pregunta, opciones: orden.map((i) => q.opciones[i]), correcta: orden.indexOf(q.correcta), explicacion: q.explicacion || "", de: q.de || "" };
  }
  async function preguntasDeLecciones(ids, indice) {
    const meta = new Map(leccionesPublicadas(indice).map((l) => [l.id, l]));
    const ls = await Promise.all(ids.filter((id) => meta.has(id)).map((id) => cargar(`data/lecciones/${meta.get(id).archivo || id + ".json"}`).catch(() => null)));
    return ls.filter(Boolean).map((L) => ({ id: L.id, titulo: L.titulo, quiz: (L.quiz || []).map((q) => Object.assign({}, q, { de: L.titulo })) }));
  }
  async function armarExamenModulo(m, indice) {
    const ls = await preguntasDeLecciones(m.lecciones, indice);
    return barajar(ls.flatMap((l) => l.quiz)).slice(0, PREG_MODULO).map(barajarOpciones);
  }
  async function armarExamenFinal(c, indice) {
    const banco = await cargar(`data/examenes/${c.id}.json`).catch(() => null);
    if (!banco || !(banco.preguntas || []).length) return null;
    // 10 lecciones distintas al azar (si hay menos, se repiten lecciones), una pregunta de cada una
    const elegidas = barajar(c.lecciones).slice(0, PREG_FINAL_LECC);
    const ls = await preguntasDeLecciones(elegidas, indice);
    const deLecc = [];
    for (let vuelta = 0; deLecc.length < PREG_FINAL_LECC && vuelta < 10; vuelta++) {
      ls.forEach((l) => { const libres = l.quiz.filter((q) => !deLecc.includes(q)); if (libres.length && deLecc.length < PREG_FINAL_LECC) deLecc.push(barajar(libres)[0]); });
    }
    const integ = barajar(banco.preguntas).slice(0, PREG_FINAL_BANCO).map((q) => Object.assign({}, q, { de: "Pregunta integradora" }));
    return barajar([...deLecc, ...integ]).map(barajarOpciones);
  }

  // un examen en pantalla: se responden todas, se entrega y recién ahí se corrige. Sin límite de tiempo.
  function rendirExamen(cont, { clave, titulo, preguntas, alTerminar }) {
    const elegidas = new Array(preguntas.length).fill(null);
    cont.innerHTML = `<div class="card quiz examen"><h3 style="margin-top:0">${esc(titulo)}</h3>
      <p class="small muted">${preguntas.length} preguntas. Sin límite de tiempo. Se aprueba con ${APROBAR} %. Las opciones cambian de orden en cada intento.</p>
      <div class="ex-preguntas"></div>
      <p><button class="btn ex-entregar" disabled>Entregar</button> <span class="small muted ex-faltan">Faltan ${preguntas.length}</span></p>
      <div class="ex-resultado"></div></div>`;
    const lista = cont.querySelector(".ex-preguntas"), btn = cont.querySelector(".ex-entregar"), faltan = cont.querySelector(".ex-faltan");
    ponerBotonSonido(cont.querySelector(".examen"));
    preguntas.forEach((q, qi) => {
      const p = document.createElement("div");
      p.className = "pregunta";
      p.innerHTML = `<div><b>${qi + 1}.</b> ${mdInline(q.pregunta)}</div><div class="opciones">${q.opciones.map((o, oi) => `<button class="opcion" data-i="${oi}" aria-pressed="false">${mdInline(o)}</button>`).join("")}</div><div class="explicacion oculto"></div>`;
      p.querySelectorAll(".opcion").forEach((b) => b.addEventListener("click", () => {
        if (cont.dataset.entregado) return;
        elegidas[qi] = Number(b.dataset.i);
        p.querySelectorAll(".opcion").forEach((o) => { const si = o === b; o.classList.toggle("elegida", si); o.setAttribute("aria-pressed", si ? "true" : "false"); });
        const n = elegidas.filter((x) => x === null).length;
        faltan.textContent = n ? `Faltan ${n}` : "Ya respondiste todas";
        btn.disabled = n > 0;
      }));
      lista.appendChild(p);
    });
    btn.addEventListener("click", () => {
      if (cont.dataset.entregado || elegidas.includes(null)) return;
      cont.dataset.entregado = "1";
      btn.disabled = true; faltan.textContent = "";
      let aciertos = 0;
      lista.querySelectorAll(".pregunta").forEach((p, qi) => {
        const q = preguntas[qi], bien = elegidas[qi] === q.correcta;
        if (bien) aciertos++;
        const ops = p.querySelectorAll(".opcion");
        ops.forEach((o) => o.classList.remove("elegida"));
        marcarOpcion(ops[elegidas[qi]], bien, true);
        if (!bien) marcarOpcion(ops[q.correcta], true, false);
        const ex = p.querySelector(".explicacion");
        ex.classList.add(bien ? "es-bien" : "es-mal");
        ex.innerHTML = textoResultado(bien) + mdInline(q.explicacion) + (q.de ? ` <span class="small muted">(${esc(q.de)})</span>` : "");
        ex.classList.remove("oculto");
      });
      const ok = aprobo(aciertos, preguntas.length);
      sonar(ok ? "bien" : "mal");
      const exs = leer(LS_EXAMENES);
      const previo = exs[clave];
      // se guarda el último intento; si ya estaba aprobado, sigue aprobado
      const nota = Math.round((100 * aciertos) / preguntas.length);
      const yaAprobado = !!(previo && previo.aprobado);
      exs[clave] = { aciertos, total: preguntas.length, fecha: hoyISO(), aprobado: ok || yaAprobado, nota: ok ? Math.max(nota, yaAprobado ? previo.nota || 0 : 0) : yaAprobado ? previo.nota || 0 : nota };
      guardar(LS_EXAMENES, exs);
      const pct = nota;
      cont.querySelector(".ex-resultado").innerHTML = `<p class="${ok ? "" : "aviso"}"><b>Resultado: ${aciertos} de ${preguntas.length} (${pct} %).</b> ${ok ? "Aprobado." : `No alcanza el ${APROBAR} %. Repasá las que fallaste y volvé a rendirlo cuando quieras: cada intento sortea preguntas nuevas.`}</p><p><button class="btn ex-volver">Volver al curso</button></p>`;
      cont.querySelector(".ex-volver").addEventListener("click", () => alTerminar && alTerminar());
      cont.querySelector(".ex-resultado").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    cont.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // código de la Certificación: LRN-AAAAMMDD-XXXXXXXX (sin letras que se confunden)
  function codigoCert() {
    const abc = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    const r = new Uint8Array(8);
    (window.crypto || window.msCrypto).getRandomValues(r);
    return `LRN-${hoyISO().replace(/-/g, "")}-${[...r].map((x) => abc[x % abc.length]).join("")}`;
  }
  function cargarScript({ src, sri }) {
    return new Promise((ok, mal) => {
      if (window.jspdf) return ok();
      const s = document.createElement("script");
      s.src = src; s.integrity = sri; s.crossOrigin = "anonymous";
      s.onload = () => ok(); s.onerror = () => mal(new Error("No se pudo cargar el generador de PDF. Revisá la conexión y probá de nuevo."));
      document.head.appendChild(s);
    });
  }
  const rangoIA="Experto en Arquitectura de Inteligencia Artificial";
  // La muestra y el PDF usan el mismo lienzo A4. Las fuentes se cargan solo al emitir.
  let tipografiaCert;
  function fuentesCertificado(){
    if(!tipografiaCert) tipografiaCert=Promise.all([
      ["pinyon-script",400,"CaligrafiaLearn"], ...[300,400,600].map(w=>["jost",w,"GeometricaLearn"])
    ].map(async ([archivo,peso,familia])=>{
      const fuente=new FontFace(familia,"url(assets/fonts/"+archivo+"-latin-"+peso+"-normal.woff2)",{weight:String(peso)});
      document.fonts.add(await fuente.load());
    })).catch(()=>{tipografiaCert=null});
    return tipografiaCert;
  }
  const claveEstiloCert="learn.estiloCertificado";
  let estiloCertificado=leer(claveEstiloCert).estilo==="original"?"original":"marfil";
  function selectorCertificado(){
    return `<fieldset class="cert-estilo"><legend>Diseño del certificado</legend>
      ${[["marfil","Marfil y petróleo"],["original","Original Learn"]].map(([id,nombre])=>
        `<label><input type="radio" name="cert-estilo" value="${id}" ${id===estiloCertificado?"checked":""}><span aria-hidden="true"></span>${nombre}</label>`).join("")}
    </fieldset>`;
  }
  function activarEstiloCertificado(contenedor,actualizar){
    contenedor.querySelector(".cert-estilo")?.addEventListener("change",evento=>{
      estiloCertificado=evento.target.value;
      guardar(claveEstiloCert,{estilo:estiloCertificado});
      actualizar?.();
    });
  }
  async function diploma(c,cert,muestra=false,estilo=estiloCertificado){
    const [emisor]=await Promise.all([cargar("data/emisor.json").catch(()=>({})),fuentesCertificado()]);
    const out=document.createElement("canvas");out.width=2970;out.height=2100;
    const g=out.getContext("2d");g.scale(1.5,1.5);
    const original=estilo==="original",cx=990;
    const tinta=original?"#101010":"#132f40",acento=original?"#e8113f":"#00675f";
    const gris=original?"#101010":"#405665",papel=original?"#fff":"#fcfaf3";
    const destacado=original?tinta:acento;
    const sans="GeometricaLearn, sans-serif",pluma="CaligrafiaLearn, cursive";
    function texto(s,x,y,tam,peso=400,color=tinta,max=1820,familia=sans){
      g.textAlign="center";g.fillStyle=color;
      g.font=peso+" "+tam+"px "+familia;
      const ancho=g.measureText(s).width;
      if(ancho>max)g.font=peso+" "+tam*max/ancho+"px "+familia;
      g.fillText(s,x,y);
    }
    function marca(y,escala,opacidad){
      g.save();g.translate(cx,y);g.scale(escala,escala);g.globalAlpha=opacidad;
      g.fillStyle=acento;g.beginPath();g.roundRect(-226,-57,114,114,22);g.fill();
      g.save();g.beginPath();g.rect(-226,-57,114,114);g.clip();g.globalAlpha=1;
      texto("IA",-169,26,78,600,papel);g.restore();
      texto("Learn",70,43,130,600,tinta);
      g.restore();
    }
    g.fillStyle=papel;g.fillRect(0,0,1980,1400);
    marca(142,1,1);
    texto("I N T E L I G E N C I A   A R T I F I C I A L",cx,247,23,400,destacado);
    texto("REPÚBLICA ARGENTINA",cx,335,39,600);
    marca(739,3.25,.078);
    texto("La dirección académica de IA Learn certifica que",cx,467,68,400,tinta,1720,pluma);
    texto(cert.nombre,cx,598,94,400,destacado,1690);
    if(c.integral){
      const frases=[
        "ha aprobado el Programa Unificado de Learn, que reúne los contenidos de",
        "doctorados, maestrías, carreras de grado, posgrados y cursos",
        "necesarios para consagrarse como"
      ];
      frases.forEach((frase,i)=>texto(frase,cx,672+i*59,51,400,tinta,1740,pluma));
    }else{
      texto("ha completado y aprobado los estudios correspondientes al curso",cx,705,59,400,tinta,1660,pluma);
      texto("de",cx,776,55,400,tinta,1450,pluma);
    }
    const titulo=c.integral?rangoIA:c.titulo;
    g.font="300 86px "+sans;
    const lineas=c.integral?["Experto en Arquitectura","de Inteligencia Artificial"]:[""];
    if(!c.integral) for(const palabra of titulo.split(/\s+/)){
      const j=lineas.length-1,prueba=(lineas[j]+" "+palabra).trim();
      if(lineas[j] && j<1 && g.measureText(prueba).width>1510)lineas.push(palabra);
      else lineas[j]=prueba;
    }
    lineas.forEach((s,i)=>texto(s,cx,(lineas.length===1?920:875)+i*92,86,300,tinta,1540));
    // Sello propio de Learn. El espacio de firma permanece libre.
    g.save();g.translate(192,1104);
    const oro=g.createLinearGradient(-95,-95,95,95);
    ["#855308","#c19434","#98630b","#d3a53e","#825102"].forEach((color,i)=>oro.addColorStop(i/4,color));
    g.strokeStyle=oro;
    for(const r of [108,101,84]){g.lineWidth=r===108?4:1.8;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()}
    texto("IA",0,9,69,600,oro);texto("L E A R N",0,45,22,600,oro);
    g.restore();
    const f=emisor.firmante||{};
    const columnas=[[575,fechaLarga(cert.fecha),"FECHA DE EMISIÓN"],[1060,f.nombre||"Learn",(f.titulo_profesional||"RESPONSABLE").toUpperCase()],[1550,cert.nota+" %",c.integral?"PROMEDIO FINAL":"EXAMEN FINAL"]];
    for(const [x,valor,etiqueta] of columnas){
      texto(valor,x,1118,32,400,tinta,412);g.fillStyle=acento;g.fillRect(x-204,1137,408,1.6);
      texto(etiqueta,x,1177,22,400,gris,410);
    }
    texto("— "+String(cert.fecha).slice(0,4)+" —",cx,1256,38,300,destacado);
    texto(LEYENDA_CERT+(c.integral?" Distinción interna de Learn sin equivalencia a un doctorado universitario.":"")+(emisor.empresa?" Learn es una marca de "+emisor.empresa+".":""),cx,1301,23,400,gris);
    texto(muestra?"MUESTRA  ·  SIN VALIDEZ":"Prototipo generado en el navegador. Solo se considera emitido si figura en Verificar de Learn.  ·  Código "+cert.codigo,cx,1341,23,600,destacado);
    g.fillStyle=acento;g.beginPath();g.moveTo(335,1400);g.lineTo(370,1376);g.lineTo(1980,1376);g.lineTo(1980,1400);g.fill();
    return out;
  }
  async function descargarCertificacion(c,cert,estilo=estiloCertificado){
    await cargarScript(JSPDF);
    const canvas=await diploma(c,cert,false,estilo);
    const doc=new window.jspdf.jsPDF({orientation:"landscape",unit:"mm",format:"a4"});
    doc.addImage(canvas.toDataURL("image/jpeg",.97),"JPEG",0,0,297,210);
    const url=Rutas.url("#/verificar/"+cert.codigo);
    if(/^https?:/.test(url))doc.link(12,196,273,7,{url});
    doc.save("Learn-"+c.id+".pdf")
  }
  async function panelDiploma(cs){
    const cont=document.querySelector("#diploma-integral");if(!cont)return;
    const areas=cs.filter(c=>c.id.startsWith("temario-"));
    const estados=areas.map(estadoCurso), aprobados=estados.filter(e=>e.listoFinal&&e.finOk);
    const curso={id:"programa-ia",titulo:rangoIA,integral:true};
    const ejemplo={fecha:"2026-12-27",codigo:"MUESTRA",nota:96,nombre:"Alex Rivera"};
    const listo=areas.length===5&&aprobados.length===5;
    cont.innerHTML=`<h2>${rangoIA}</h2><p>Distinción interna de Learn por aprobar las cinco áreas del Programa Unificado de IA. No equivale a un doctorado universitario.</p><b>${aprobados.length} de 5 áreas aprobadas</b>
      ${selectorCertificado()}
      <details><summary>Ver modelo de diploma</summary><div id="modelo"></div></details>
      ${listo?'<label>Nombre completo <input id="nombre-integral" maxlength="90"></label><button class="btn" id="emitir-integral">Descargar diploma</button>':""}`;
    const modelo=cont.querySelector("#modelo");
    let revision=0;
    async function mostrarModelo(){
      const turno=++revision;
      const lienzo=await diploma(curso,ejemplo,true);
      if(turno===revision)modelo.replaceChildren(lienzo);
    }
    activarEstiloCertificado(cont,()=>{modelo.parentElement.open=true;mostrarModelo()});
    await mostrarModelo();
    if(!listo)return;
    const descargar=cont.querySelector("#emitir-integral"),campo=cont.querySelector("#nombre-integral");
    const anterior=leer(LS_CERTIFICADOS)[curso.id];if(anterior){campo.value=anterior.nombre;campo.readOnly=true}
    descargar.onclick=async()=>{
      if(campo.value.trim().length<3){campo.focus();return}
      const certs=leer(LS_CERTIFICADOS);
      const cert=certs[curso.id]||{codigo:codigoCert(),nombre:campo.value.trim(),fecha:hoyISO(),nota:Math.round(aprobados.reduce((a,e)=>a+e.fin.nota,0)/5)};
      descargar.disabled=true;
      try{await descargarCertificacion(curso,cert);certs[curso.id]=cert;guardar(LS_CERTIFICADOS,certs);campo.readOnly=true}
      catch(e){alert(e.message)}finally{descargar.disabled=false}
    }
  }

  async function vistaCertificacion(cursoId) {
    const d = await datos();
    const cs = cursosCertificables(d);
    if (cursoId) {
      const c = cs.find((x) => x.id === cursoId);
      if (!c) { app.innerHTML = `<h1>Curso no encontrado</h1><p><a href="#/certificacion">Ver todos los cursos</a></p>`; return; }
      return vistaCursoCert(c, d);
    }
    const tarjeta = (c) => {
      const e = estadoCurso(c);
      const estado = e.cert ? `<span class="chip ok">Certificado</span>` : !c.completo ? `<span class="chip muted">${c.pendientes ? `Faltan ${c.pendientes} módulos por publicar` : "Todavía no se puede certificar"}</span>` : e.finOk ? `<span class="chip accent">Final aprobado</span>` : "";
      return `<a class="card tarjeta-cert" href="#/certificacion/${esc(c.id)}"><h3 style="margin-top:0">${esc(c.titulo)}</h3>
        <p class="small muted">${c.modulos.length} módulos · ${c.lecciones.length} lecciones</p>
        <p class="small">Cuestionarios aprobados: ${e.leccOk} de ${e.leccTot} · Módulos: ${e.modsOk} de ${e.mods.length} · Final: ${e.finOk ? "aprobado" : "pendiente"}</p>${estado}</a>`;
    };
    const grupos = [...new Set(cs.map((c) => c.grupo))];
    app.innerHTML = `
      <h1>Certificación</h1><section class="card" id="diploma-integral"></section>
      <p class="lead">Cuando terminás un curso de Learn podés descargar una Certificación de finalización en PDF, con tu nombre, el curso, la fecha y un código.</p>
      <div class="card"><p style="margin-top:0"><b>${esc(LEYENDA_CERT)}</b> No la emite ninguna de las universidades ni empresas de los programas.</p>
      <p>Para obtenerla en un curso tenés que aprobar con ${APROBAR} % o más:</p>
      <ol><li>el cuestionario de cada lección,</li><li>el examen de cada módulo (los módulos de una sola lección se aprueban con su cuestionario),</li><li>el examen final integrador: ${PREG_FINAL_LECC + PREG_FINAL_BANCO} preguntas, la mitad sorteadas de las lecciones y la mitad integradoras.</li></ol>
      <p class="small muted">Sin límite de tiempo ni de intentos. Tu avance se guarda solo en este navegador: si borrás los datos o cambiás de dispositivo, se pierde. Es un prototipo: cuando Learn tenga cuentas, los exámenes se van a corregir en el servidor. Podés comprobar un código en <a href="#/verificar">Verificar</a>.</p></div>
      ${grupos.map((g) => `<h2>${esc(g)}</h2><div class="grid cols-2">${cs.filter((c) => c.grupo === g).map(tarjeta).join("")}</div>`).join("")}`;
    await panelDiploma(cs);
  }

  function vistaCursoCert(c, d) {
    const e = estadoCurso(c);
    const qz = leer(LS_QUIZ);
    const meta = new Map(leccionesPublicadas(d.indice).map((l) => [l.id, l]));
    const faltan = c.lecciones.filter((id) => !quizAprobado(qz, id));
    const nomLecc = (id) => esc((meta.get(id) || {}).titulo || id);
    const filaMod = (x, i) => `<tr><td>${esc(x.m.titulo)}</td><td>${x.ok ? Ico("bien") + " Aprobado" : x.una ? (x.m.lecciones.length ? "Se aprueba con el cuestionario de su lección" : "Sin lección publicada") : x.r ? `Último intento: ${x.r.aciertos} de ${x.r.total}` : "Pendiente"}</td>
      <td>${x.una ? (x.m.lecciones[0] && meta.has(x.m.lecciones[0]) && !x.ok ? `<a href="#/leccion/${esc(x.m.lecciones[0])}">Ir a la lección</a>` : "") : `<button class="btn btn-chico rendir-mod" data-i="${i}">${x.ok ? "Volver a rendir" : "Rendir"}</button>`}</td></tr>`;
    let paso4;
    if (e.cert) paso4 = `<p>${Ico("bien")} Certificación generada el ${esc(fechaLarga(e.cert.fecha))} a nombre de <b>${esc(e.cert.nombre)}</b>. Código: <code>${esc(e.cert.codigo)}</code>.</p><p><button class="btn bajar-cert">Descargar de nuevo el PDF</button></p>`;
    else if (e.finOk) paso4 = `<p>Escribí tu nombre tal como querés que aparezca. Después no se puede cambiar en este navegador.</p>
      <p><input id="cert-nombre" class="campo" maxlength="80" autocomplete="name" placeholder="Nombre y apellido" aria-label="Nombre y apellido"> <button class="btn generar-cert" disabled>Generar la Certificación (PDF)</button></p>`;
    else paso4 = `<p class="muted">Se habilita cuando apruebes el examen final.</p>`;
    if(e.cert||e.finOk)paso4=selectorCertificado()+paso4;
    app.innerHTML = `
      <p class="small"><a href="#/certificacion">← Todos los cursos</a></p>
      <h1>${esc(c.titulo)}</h1>
      ${bloqueAvance(desgloseAvance(d).porId.get(c.id), enlaceContinuar(d, avanceDe(d), c.id))}
      ${!c.completo ? `<p class="aviso">${c.pendientes ? `Este curso todavía tiene ${c.pendientes} módulos sin lección publicada.` : "Este curso todavía tiene lecciones sin publicar."} Podés ir rindiendo, pero el examen final se habilita cuando esté completo.</p>` : ""}
      <div class="card"><h3 style="margin-top:0">1. Cuestionarios de las lecciones: ${e.leccOk} de ${e.leccTot}</h3>
        ${faltan.length ? `<details><summary>Ver las ${faltan.length} lecciones con el cuestionario pendiente o por debajo de ${APROBAR} %</summary><ul>${faltan.map((id) => `<li>${meta.has(id) ? `<a href="#/leccion/${esc(id)}">${nomLecc(id)}</a>` : `${nomLecc(id)} <span class="muted">(sin publicar)</span>`}${qz[id] ? ` <span class="small muted">${qz[id].aciertos} de ${qz[id].total}</span>` : ""}</li>`).join("")}</ul></details>` : `<p>${Ico("bien")} Todos aprobados.</p>`}</div>
      <div class="card" style="margin-top:16px"><h3 style="margin-top:0">2. Exámenes de módulo: ${e.modsOk} de ${e.mods.length}</h3>
        <div class="tabla-wrap"><table class="tabla"><thead><tr><th>Módulo</th><th>Estado</th><th></th></tr></thead><tbody>${e.mods.map(filaMod).join("")}</tbody></table></div></div>
      <div class="card" style="margin-top:16px"><h3 style="margin-top:0">3. Examen final integrador</h3>
        ${e.fin ? `<p>${e.finOk ? Ico("bien") + " Aprobado" : "Último intento"}: ${e.fin.aciertos} de ${e.fin.total}.</p>` : ""}
        ${e.listoFinal ? `<p><button class="btn rendir-final">${e.finOk ? "Volver a rendir" : "Rendir el examen final"}</button></p>` : `<p class="muted">Se habilita cuando ${c.completo ? "apruebes todos los cuestionarios y todos los exámenes de módulo" : "el curso esté completo y apruebes todo lo anterior"}.</p>`}</div>
      <div class="card" style="margin-top:16px"><h3 style="margin-top:0">4. Tu Certificación</h3>${paso4}
        <p class="small muted">${esc(LEYENDA_CERT)}</p></div>
      <div id="examen" style="margin-top:16px"></div>`;
    const cont = document.getElementById("examen");
    const recargar = () => { vistaCursoCert(c, d); window.scrollTo(0, 0); pintarBarraCurso(); };
    app.querySelectorAll(".rendir-mod").forEach((b) => b.addEventListener("click", async () => {
      const x = e.mods[Number(b.dataset.i)];
      cont.innerHTML = `<p class="muted">Armando el examen…</p>`;
      const preguntas = await armarExamenModulo(x.m, d.indice);
      if (!preguntas.length) { cont.innerHTML = `<p class="aviso">Este módulo todavía no tiene preguntas publicadas.</p>`; return; }
      rendirExamen(cont, { clave: c.id + ":" + x.m.id, titulo: `Examen del módulo: ${x.m.titulo}`, preguntas, alTerminar: recargar });
    }));
    const bf = app.querySelector(".rendir-final");
    if (bf) bf.addEventListener("click", async () => {
      cont.innerHTML = `<p class="muted">Armando el examen…</p>`;
      const preguntas = await armarExamenFinal(c, d.indice);
      if (!preguntas) { cont.innerHTML = `<p class="aviso">El examen final de este curso todavía no está escrito. Se agrega cuando se completen sus módulos.</p>`; return; }
      rendirExamen(cont, { clave: c.id + ":final", titulo: `Examen final: ${c.titulo}`, preguntas, alTerminar: recargar });
    });
    activarEstiloCertificado(app);
    const inp = document.getElementById("cert-nombre"), bg = app.querySelector(".generar-cert");
    if (inp && bg) {
      inp.addEventListener("input", () => { bg.disabled = inp.value.trim().length < 3; });
      bg.addEventListener("click", async () => {
        const nombre = inp.value.trim().replace(/\s+/g, " ");
        if (nombre.length < 3) return;
        const certs = leer(LS_CERTIFICADOS);
        const cert = certs[c.id] || { codigo: codigoCert(), nombre, fecha: hoyISO(), nota: (leer(LS_EXAMENES)[c.id + ":final"] || {}).nota || 0 };
        certs[c.id] = cert; guardar(LS_CERTIFICADOS, certs);
        bg.disabled = true; bg.textContent = "Generando…";
        try { await descargarCertificacion(c, cert); } catch (err) { alert(err.message); }
        recargar();
      });
    }
    const bb = app.querySelector(".bajar-cert");
    if (bb) bb.addEventListener("click", async () => { bb.disabled = true; try { await descargarCertificacion(c, e.cert); } catch (err) { bb.insertAdjacentHTML("afterend", `<p class="aviso">${esc(err.message)}</p>`); } bb.disabled = false; });
  }

  async function vistaVerificar(codigo) {
    const lista = await cargar("data/certificaciones.json").catch(() => ({ certificaciones: [] }));
    const d = await datos();
    const cs = cursosCertificables(d);
    app.innerHTML = `
      <h1>Verificar una Certificación</h1>
      <p class="lead">Escribí el código que figura en el PDF (empieza con LRN-).</p>
      <p><input id="ver-codigo" class="campo" maxlength="24" placeholder="LRN-AAAAMMDD-XXXXXXXX" aria-label="Código" value="${esc(codigo || "")}"> <button class="btn" id="ver-btn">Verificar</button></p>
      <div id="ver-resultado"></div>
      <div class="card" style="margin-top:16px"><p class="small muted" style="margin:0">${esc(LEYENDA_CERT)} Mientras la web no tenga cuentas, el PDF se genera en el navegador de cada persona, así que solo cuenta como emitido si su código figura en esta lista. La lista la carga a mano el responsable de Learn después de revisar cada caso. La forma de enviar un código para que se revise se va a publicar acá.</p></div>`;
    const inp = document.getElementById("ver-codigo"), res = document.getElementById("ver-resultado");
    const verificar = () => {
      const k = inp.value.trim().toUpperCase();
      if (!k) { res.innerHTML = ""; return; }
      const x = (lista.certificaciones || []).find((y) => String(y.codigo).toUpperCase() === k);
      if (!x) { res.innerHTML = `<p class="aviso">El código <code>${esc(k)}</code> no figura en la lista de Learn. Puede ser que todavía no se haya revisado o que esté mal escrito.</p>`; return; }
      const c = cs.find((y) => y.id === x.curso);
      res.innerHTML = `<div class="card"><p style="margin-top:0">${Ico("bien")} <b>Figura en la lista de Learn.</b></p><ul><li>Curso: ${esc(c ? c.titulo : x.curso)}</li><li>Fecha: ${esc(fechaLarga(x.fecha))}</li>${x.nombre ? `<li>A nombre de: ${esc(x.nombre)}</li>` : ""}</ul></div>`;
    };
    document.getElementById("ver-btn").addEventListener("click", verificar);
    inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") verificar(); });
    if (codigo) verificar();
  }

  let origenActivo=null;
  async function router() {
    const anterior=rutaMostrada||"";
    guardarPos();
    cerrarTermino();
    limpiarCharts();
    dibujando = true;
    const est0 = history.state || {};
    const volviendo = !!est0.k; // un paso que ya existía: atrás, adelante o recargar
    const marca = Object.assign({}, est0, { k: est0.k || nuevaClave(), d: est0.d != null ? est0.d : profAnterior == null ? 0 : profAnterior + 1 });
    const actual=Rutas.actual(), clave=actual.split("/")[2];
    if(actual.startsWith("#/leccion/")){
      const origen=anterior.startsWith("#/programa/")?anterior.split("/")[2]:anterior.startsWith("#/leccion/")?origenActivo:anterior.startsWith("#/temario")?null:leer("learn.origen."+clave).plan;
      if(!volviendo)marca.origen=origen||null;
      guardar("learn.origen."+clave,{plan:marca.origen||null});
    }
    origenActivo=marca.origen||null;
    history.replaceState(marca, "");
    profAnterior = marca.d;
    rutaMostrada = Rutas.actual();
    const h = rutaMostrada.replace(/^#\/?/, "");
    const [ruta, param] = h.split("/");
    const r = ruta || "inicio";
    window.LearnHelice?.detener?.();
    app.dataset.vista = r; // qué página es (docs/ids-y-clases.md)
    if (hayVoz()) Voz.alNavegar(r, param ? decodeURIComponent(param) : null);
    // si la voz va a leer (o ya está leyendo) esta lección, ella decide dónde se para la página
    const lid = r === "leccion" && param ? decodeURIComponent(param) : null;
    const vozLleva = !!lid && hayVoz() && (Voz.pendiente === lid || (Voz.sonando && Voz.info && Voz.info.clave === lid));
    menuPendiente = r === "leccion" ? (/^P-/.test(param || "") ? "practica" : /^E-/.test(param || "") ? "carreras" : /^C-/.test(param || "") ? "" : "temario") : r === "glosario" ? "diccionario" : r === "programa" ? "programa-" + decodeURIComponent(param || "") : r === "verificar" ? "certificacion" : r === "practica" && param ? "practica-" + decodeURIComponent(param) : r;
    setMenu(menuPendiente);
    datos().then((d) => { llenarMenuEscalones(d.carreras); llenarMenuEmpresas(d.practica); return pintarPorcentajesMenu(d); }).catch(() => {});
    if (!volviendo) window.scrollTo(0, 0);
    try {
      if (r === "inicio") await vistaInicio();
      else if (r === "temario") await vistaTemario(param ? decodeURIComponent(param) : null);
      else if (r === "carreras-universitarias") await vistaCarrerasUniversitarias();
      else if (r === "practica") await vistaPractica(param ? decodeURIComponent(param) : null);
      else if (r === "carreras") await vistaCarreras(param ? decodeURIComponent(param) : null);
      else if (r === "programa" && param) await vistaPrograma(decodeURIComponent(param));
      else if (ESCALONES.includes(r)) await vistaEscalon(r);
      else if (r === "ciclo-basico" || r === "ciencia-de-datos") await vistaEscuela(r);
      else if (r === "leccion" && param) await vistaLeccion(decodeURIComponent(param));
      else if (r === "noticias") await vistaNoticias();
      else if (r === "progreso") await vistaProgreso();
      else if (r === "diccionario" || r === "glosario") await vistaDiccionario(param ? decodeURIComponent(param) : null);
      else if (r === "fuentes") await vistaFuentes();
      else if (r === "cambios") await vistaCambios();
      else if (r === "acerca") await vistaAcerca();
      else if (r === "certificacion") await vistaCertificacion(param ? decodeURIComponent(param) : null);
      else if (r === "verificar") await vistaVerificar(param ? decodeURIComponent(param) : null);
      else app.innerHTML = '<h1>No encontrado</h1><p><a href="#/">Volver al inicio</a></p>';
      if (r !== "inicio") datos().then((d) => pieActualizacion(d.progreso)).catch(() => {});
      pieVersion();
      pieEmpresa();
      pintarBarraCurso();
      document.title = (document.querySelector("#app h1")?.textContent || "Learn") + " · Learn";
      if (hayVoz()) avisarNoticiaQueSuena();
      contarVista();
    } catch (e) {
      app.innerHTML = `<h1>Algo falló</h1><p class="aviso">${esc(e.message)}</p>`;
    }
    dibujando = false;
    if (Rutas.actual() !== rutaMostrada) return; // mientras se dibujaba ya fuiste a otra página
    const lect = lid && !vozLleva && !(volviendo && posiciones[marca.k]) ? lecturaParaRestaurar(lid) : null;
    if (lect) restaurarLectura(lect);
    else restaurarPos(volviendo ? posiciones[marca.k] : null);
    if(r==="temario"&&param&&!volviendo) document.getElementById("mod-"+param)?.scrollIntoView();
    if (r === "noticias" && !volviendo) irANoticiaDelEnlace(); // llegaste desde el enlace de una novedad (#noticia-<id>)
    if(lid&&!vozLleva&&!lect&&!volviendo){
      const bloque=window.Voz?.punto(lid)?.bloque;
      if(bloque)document.getElementById(bloque)?.scrollIntoView({block:"center"});
    }
    const s = history.state || {};
    if (s.modal && document.getElementById("modal-termino")?.hidden !== false) abrirTermino(s.modal, { sinHistoria: true }); // volviste a un término que estaba abierto
  }
  // cuenta cada página que se ve en GoatCounter (learnai.goatcounter.com): la dirección de la sección y, si hay, la lección o la ruta.
  function contarVista() {
    const vista = { path: location.pathname + location.search, title: document.title };
    const enviar = () => { try { window.goatcounter.count(vista); } catch (e) { /* sin contador */ } };
    if (window.goatcounter && typeof window.goatcounter.count === "function") enviar();
    else document.getElementById("gc-script")?.addEventListener("load", enviar, { once: true });
  }
  // si suena el audio de una novedad y su tarjeta está en pantalla, se resalta el párrafo que se escucha
  function avisarNoticiaQueSuena() {
    const c = Voz.info && Voz.info.clave;
    if (Voz.modo !== "audio" || !c || !c.startsWith("noticia:")) return;
    const card = [...app.querySelectorAll(".noticia[data-id]")].find((x) => x.dataset.id === c.slice(8));
    if (card) Voz.alMostrar(c, card);
  }
  window.addEventListener("learn:ruta", router);
  router();
})();
