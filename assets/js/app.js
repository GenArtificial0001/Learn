/* Learn: aplicación de una sola página. Todo el contenido sale de /data. */
(function () {
  "use strict";

  const LS_ESTUDIADAS = "learn.estudiadas";   // { "L-001": "2026-12-14", ... }
  const LS_QUIZ = "learn.quiz";               // { "L-001": {aciertos, total, fecha} }
  const HORAS_ACT = [6, 12, 17];               // hora de Argentina (UTC-3)

  const cache = {};
  const charts = [];
  const app = document.getElementById("app");

  // ---------- utilidades ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = (s) => (window.marked ? window.marked.parse(String(s ?? "")) : esc(s));
  const mdInline = (s) => (window.marked ? window.marked.parseInline(String(s ?? "")) : esc(s));
  const safeUrl = (u) => (/^https:\/\//i.test(u || "") ? u : "#");
  const leer = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const hoyISO = () => new Date().toISOString().slice(0, 10);
  const fechaLarga = (iso) => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  };

  async function cargar(ruta) {
    if (cache[ruta]) return cache[ruta];
    const r = await fetch(ruta, { cache: "no-cache" });
    if (!r.ok) throw new Error(`No se pudo cargar ${ruta} (${r.status})`);
    cache[ruta] = await r.json();
    return cache[ruta];
  }
  const datos = () => Promise.all([
    cargar("data/temario.json"),
    cargar("data/lecciones/indice.json"),
    cargar("data/noticias.json"),
    cargar("data/progreso.json"),
  ]).then(([temario, indice, noticias, progreso]) => ({ temario, indice, noticias, progreso }));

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
  const PALETA = ["#3b5bdb", "#0ca678", "#f08c00", "#e03131", "#7048e8", "#1098ad", "#d6336c", "#5c940d"];

  function nuevoChart(canvas, config) {
    if (!window.Chart) { canvas.parentElement.innerHTML = '<p class="aviso">No se pudo cargar la librería de gráficos.</p>'; return; }
    const c = colores();
    Chart.defaults.color = c.text;
    Chart.defaults.borderColor = c.border;
    Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
    const cfg = JSON.parse(JSON.stringify(config));
    cfg.options = Object.assign({ responsive: true, maintainAspectRatio: false }, cfg.options || {});
    (cfg.data?.datasets || []).forEach((ds, i) => {
      const col = ds.color || PALETA[i % PALETA.length];
      if (!ds.backgroundColor) ds.backgroundColor = (cfg.type === "line" ? col + "33" : (cfg.type === "doughnut" || cfg.type === "pie" || cfg.type === "polarArea") ? PALETA : col);
      if (!ds.borderColor) ds.borderColor = (cfg.type === "doughnut" || cfg.type === "pie") ? "transparent" : col;
      delete ds.color;
    });
    charts.push(new Chart(canvas, cfg));
  }

  function setMenu(r) {
    document.querySelectorAll("#menu a").forEach((a) => a.classList.toggle("active", a.dataset.r === r));
  }

  function proximaActualizacion() {
    // hora actual en Argentina (UTC-3, sin horario de verano)
    const ahora = new Date(Date.now() - 3 * 3600 * 1000);
    const h = ahora.getUTCHours() + ahora.getUTCMinutes() / 60;
    const prox = HORAS_ACT.find((x) => x > h);
    return prox !== undefined ? `hoy a las ${prox} hs` : `mañana a las ${HORAS_ACT[0]} hs`;
  }

  function leccionesPublicadas(indice) { return indice.lecciones || []; }
  function totalTemario(temario) {
    return temario.bloques.filter((b) => b.id !== "N").reduce((a, b) => a + b.modulos.reduce((x, m) => x + m.lecciones.length, 0), 0);
  }
  function infoTemario(temario, id) {
    for (const b of temario.bloques) for (const m of b.modulos) for (const l of m.lecciones) if (l.id === id) return { bloque: b, modulo: m, leccion: l };
    return null;
  }

  // ---------- vistas ----------
  async function vistaInicio() {
    const { temario, indice, noticias, progreso } = await datos();
    const pub = leccionesPublicadas(indice);
    const total = totalTemario(temario);
    const pubTemario = pub.filter((l) => l.tipo === "temario").length;
    const estudiadas = Object.keys(leer(LS_ESTUDIADAS)).filter((id) => pub.some((l) => l.id === id)).length;
    const ultima = [...pub].sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""))[0];
    const ult = (noticias.noticias || []).slice().sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 5);
    const pct = total ? Math.round((pubTemario / total) * 100) : 0;

    app.innerHTML = `
      <section class="hero">
        <span class="chip accent">Se actualiza a las 6, 12 y 17 hs · próxima ${esc(proximaActualizacion())}</span>
        <h1>Aprendé Inteligencia Artificial, un paso por día</h1>
        <p class="lead">Lecciones cortas y visuales en español, armadas con los programas de <b>Berkeley, Stanford, MIT, Tokio y Tsinghua</b>, con la Licenciatura en IA de la <b>UTN</b> como referencia local. Y lo último que pasa en IA, explicado y con su fuente.</p>
        <div class="btn-row">
          ${ultima ? `<a class="btn" href="#/leccion/${esc(ultima.id)}">Ir a la lección más nueva</a>` : ""}
          <a class="btn secondary" href="#/temario">Ver el temario completo</a>
        </div>
      </section>

      <div class="grid cols-4">
        <div class="card stat"><div class="num">${pub.length}</div><div class="label">lecciones publicadas</div></div>
        <div class="card stat"><div class="num">${pct}%</div><div class="label">del temario cubierto (${pubTemario} de ${total})</div></div>
        <div class="card stat"><div class="num">${(noticias.noticias || []).length}</div><div class="label">novedades explicadas</div></div>
        <div class="card stat"><div class="num">${estudiadas}</div><div class="label">lecciones que marcaste como estudiadas</div></div>
      </div>

      <div class="grid cols-2" style="margin-top:16px">
        <div class="card">
          <h3 style="margin-top:0">Lecciones publicadas</h3>
          <ul class="lista-lecciones">
            ${pub.slice().sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "") || b.id.localeCompare(a.id)).slice(0, 6).map((l) => `
              <li><span class="lid">${esc(l.id)}</span><a href="#/leccion/${esc(l.id)}">${esc(l.titulo)}</a>
              <span class="estado">${l.tipo === "novedad" ? '<span class="chip accent">novedad</span>' : ""}${leer(LS_ESTUDIADAS)[l.id] ? '<span class="chip ok">✓</span>' : ""}</span></li>`).join("")}
          </ul>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Avance del temario</h3>
          <div class="chart-box" style="position:relative;height:240px"><canvas id="ch-inicio"></canvas></div>
        </div>
      </div>

      <h2>Últimas novedades</h2>
      <div class="grid">${ult.map(tarjetaNoticia).join("")}</div>
      <p><a href="#/noticias">Ver todas las novedades →</a></p>
    `;
    const porBloque = temario.bloques.filter((b) => b.id !== "N").map((b) => {
      const ids = b.modulos.flatMap((m) => m.lecciones.map((l) => l.id));
      return { t: b.titulo, total: ids.length, pub: ids.filter((id) => pub.some((l) => l.id === id)).length };
    });
    nuevoChart(document.getElementById("ch-inicio"), {
      type: "bar",
      data: { labels: porBloque.map((b) => b.t), datasets: [
        { label: "Publicadas", data: porBloque.map((b) => b.pub), color: "#0ca678" },
        { label: "Por publicar", data: porBloque.map((b) => b.total - b.pub), color: "#adb5bd" }] },
      options: { indexAxis: "y", scales: { x: { stacked: true }, y: { stacked: true } }, plugins: { legend: { position: "bottom" } } },
    });
    pieActualizacion(progreso);
  }

  function tarjetaNoticia(n) {
    return `<article class="card noticia">
      <div class="meta"><span>${esc(fechaLarga(n.fecha))}</span><span class="chip">${esc(n.categoria)}</span>${n.origen ? `<span>${esc(n.origen)}</span>` : ""}</div>
      <h3>${esc(n.titulo)}</h3>
      <div>${esc(n.resumen)}</div>
      ${n.por_que_importa ? `<div class="importa"><b>Por qué importa:</b> ${esc(n.por_que_importa)}</div>` : ""}
      <div class="meta">Fuente: <a href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener noreferrer">${esc(n.fuente)}</a>
        ${n.leccion ? ` · <a href="#/leccion/${esc(n.leccion)}">Lección relacionada</a>` : ""}</div>
    </article>`;
  }

  async function vistaTemario() {
    const { temario, indice } = await datos();
    const pub = new Map(leccionesPublicadas(indice).map((l) => [l.id, l]));
    const est = leer(LS_ESTUDIADAS);
    const fuentes = temario.fuentes || {};
    app.innerHTML = `
      <h1>${esc(temario.titulo)}</h1>
      <p class="lead">${esc(temario.descripcion)}</p>
      <div class="btn-row" style="margin:12px 0 20px">
        <input type="search" id="buscar" placeholder="Buscar un tema…" aria-label="Buscar en el temario" style="flex:1;min-width:220px">
        <select id="filtro" aria-label="Filtrar lecciones">
          <option value="todas">Todas</option><option value="publicadas">Publicadas</option>
          <option value="pendientes">Por publicar</option><option value="estudiadas">Estudiadas por mí</option>
        </select>
      </div>
      <p class="small muted">Fuentes: ${Object.entries(fuentes).map(([k, v]) => `<span class="chip">${esc(k)}: ${esc(v)}</span>`).join("")}</p>
      <div id="bloques">
      ${temario.bloques.map((b) => {
        const ids = b.modulos.flatMap((m) => m.lecciones.map((l) => l.id));
        const np = ids.filter((id) => pub.has(id)).length;
        return `<section class="bloque">
          <h2>Bloque ${esc(b.id)}: ${esc(b.titulo)} <span class="muted small">${np}/${ids.length}</span></h2>
          ${b.modulos.map((m) => {
            const mp = m.lecciones.filter((l) => pub.has(l.id)).length;
            const pc = m.lecciones.length ? (mp / m.lecciones.length) * 100 : 0;
            return `<details class="card modulo" ${b.id === "A" || b.id === "N" ? "open" : ""}>
              <summary><span>${esc(m.titulo)} <span class="base">· ${esc(m.base)}</span></span><span class="muted small">${mp}/${m.lecciones.length}</span></summary>
              <div class="barra" style="margin-top:8px"><span style="width:${pc}%"></span></div>
              ${m.nota ? `<p class="small muted">${esc(m.nota)}</p>` : ""}
              <ul class="lista-lecciones">
                ${m.lecciones.map((l) => {
                  const p = pub.has(l.id);
                  return `<li class="${p ? "publicada" : "pendiente"}${est[l.id] ? " estudiada" : ""}" data-txt="${esc((l.id + " " + l.titulo).toLowerCase())}">
                    <span class="lid">${esc(l.id)}</span>
                    <span class="ltit">${p ? `<a href="#/leccion/${esc(l.id)}">${esc(l.titulo)}</a>` : esc(l.titulo)}
                      ${(l.fuentes || []).map((f) => `<span class="chip">${esc(f)}</span>`).join("")}</span>
                    <span class="estado">${est[l.id] ? '<span class="chip ok">✓ estudiada</span>' : p ? '<span class="chip accent">publicada</span>' : '<span class="small muted">próximamente</span>'}</span>
                  </li>`;
                }).join("") || '<li class="pendiente"><span class="small muted">Todavía no hay lecciones acá.</span></li>'}
              </ul>
            </details>`;
          }).join("")}
        </section>`;
      }).join("")}
      </div>`;
    const buscar = document.getElementById("buscar");
    const filtro = document.getElementById("filtro");
    const aplicar = () => {
      const q = buscar.value.trim().toLowerCase();
      const f = filtro.value;
      document.querySelectorAll(".lista-lecciones li[data-txt]").forEach((li) => {
        const okQ = !q || li.dataset.txt.includes(q);
        const okF = f === "todas" || (f === "publicadas" && li.classList.contains("publicada")) || (f === "pendientes" && li.classList.contains("pendiente")) || (f === "estudiadas" && li.classList.contains("estudiada"));
        li.classList.toggle("oculto", !(okQ && okF));
      });
      if (q || f !== "todas") document.querySelectorAll("details.modulo").forEach((d) => (d.open = true));
    };
    buscar.addEventListener("input", aplicar);
    filtro.addEventListener("change", aplicar);
  }

  async function vistaLeccion(id) {
    const { temario, indice } = await datos();
    const pub = leccionesPublicadas(indice);
    const meta = pub.find((l) => l.id === id);
    if (!meta) {
      const info = infoTemario(temario, id);
      app.innerHTML = `<h1>${esc(info ? info.leccion.titulo : id)}</h1><p class="aviso">Esta lección todavía no se publicó. Se agrega en alguna de las próximas actualizaciones (6, 12 o 17 hs).</p><p><a href="#/temario">← Volver al temario</a></p>`;
      return;
    }
    const L = await cargar(`data/lecciones/${meta.archivo || id + ".json"}`);
    const info = infoTemario(temario, id);
    const est = leer(LS_ESTUDIADAS);
    const orden = pub.slice().sort((a, b) => a.orden - b.orden);
    const i = orden.findIndex((l) => l.id === id);
    const prev = orden[i - 1], next = orden[i + 1];

    app.innerHTML = `
      <article class="leccion">
        <div class="leccion-head">
          <p class="small muted"><a href="#/temario">Temario</a> › ${esc(info ? info.modulo.titulo : (L.modulo || "Novedades"))}</p>
          <h1>${esc(L.titulo)}</h1>
          ${L.subtitulo ? `<p class="lead">${esc(L.subtitulo)}</p>` : ""}
          <div>
            <span class="chip">${esc(id)}</span>
            <span class="chip">⏱ ${esc(L.minutos || 5)} min</span>
            ${L.nivel ? `<span class="chip">Nivel: ${esc(L.nivel)}</span>` : ""}
            ${meta.tipo === "novedad" ? '<span class="chip accent">Tema nuevo salido de las noticias</span>' : ""}
            ${est[id] ? '<span class="chip ok">✓ estudiada</span>' : ""}
          </div>
        </div>
        ${L.objetivos?.length ? `<div class="card"><b>Al terminar vas a poder:</b><ul class="objetivos">${L.objetivos.map((o) => `<li>${mdInline(o)}</li>`).join("")}</ul></div>` : ""}
        <div id="bloques-l"></div>
        ${L.resumen?.length ? `<div class="bloque-l card"><h3 style="margin-top:0">En resumen</h3><ul>${L.resumen.map((r) => `<li>${mdInline(r)}</li>`).join("")}</ul></div>` : ""}
        ${L.glosario?.length ? `<div class="bloque-l card"><h3 style="margin-top:0">Glosario (español · inglés)</h3><dl class="glosario">${L.glosario.map((g) => `<dt>${esc(g.es)} <span class="en">· ${esc(g.en)}</span></dt><dd>${mdInline(g.def)}</dd>`).join("")}</dl></div>` : ""}
        ${L.quiz?.length ? `<div class="bloque-l card quiz" id="quiz"><h3 style="margin-top:0">Ponete a prueba</h3></div>` : ""}
        ${L.fuentes?.length ? `<div class="bloque-l"><h3>Para profundizar (fuentes)</h3><ul>${L.fuentes.map((f) => `<li><a href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener noreferrer">${esc(f.nombre)}</a>${f.nota ? ` · <span class="muted">${esc(f.nota)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
        <div class="btn-row" style="margin-top:20px">
          <button class="btn ${est[id] ? "secondary" : "ok"}" id="marcar">${est[id] ? "Desmarcar como estudiada" : "✓ Marcar como estudiada"}</button>
        </div>
        <div class="nav-lecciones">
          ${prev ? `<a class="btn secondary" href="#/leccion/${esc(prev.id)}">← ${esc(prev.titulo)}</a>` : "<span></span>"}
          ${next ? `<a class="btn secondary" href="#/leccion/${esc(next.id)}">${esc(next.titulo)} →</a>` : "<span></span>"}
        </div>
      </article>`;

    const cont = document.getElementById("bloques-l");
    for (const b of L.bloques || []) cont.appendChild(renderBloque(b));
    renderMermaid(cont);
    if (L.quiz?.length) renderQuiz(document.getElementById("quiz"), id, L.quiz);
    document.getElementById("marcar").addEventListener("click", () => {
      const e = leer(LS_ESTUDIADAS);
      if (e[id]) delete e[id]; else e[id] = hoyISO();
      guardar(LS_ESTUDIADAS, e);
      vistaLeccion(id);
    });
  }

  function renderBloque(b) {
    const d = document.createElement("section");
    d.className = "bloque-l " + (b.tipo || "");
    const titulo = b.titulo ? `<div class="fig-t">${esc(b.titulo)}</div>` : "";
    const pie = b.pie ? `<div class="fig-pie">${mdInline(b.pie)}</div>` : "";
    switch (b.tipo) {
      case "texto":
        d.innerHTML = (b.titulo ? `<h2>${esc(b.titulo)}</h2>` : "") + md(b.md);
        break;
      case "idea":
        d.innerHTML = `<div class="idea"><div class="idea-t">💡 ${esc(b.titulo || "Idea clave")}</div>${md(b.md)}</div>`;
        break;
      case "analogia":
        d.innerHTML = `<div class="analogia"><b>🔎 ${esc(b.titulo || "Una analogía")}</b>${md(b.md)}</div>`;
        break;
      case "diagrama":
        d.innerHTML = `<div class="figura">${titulo}<div class="mermaid">${esc(b.mermaid)}</div>${pie}</div>`;
        break;
      case "grafico": {
        d.innerHTML = `<div class="figura">${titulo}<div class="chart-box"><canvas></canvas></div>${pie}</div>`;
        setTimeout(() => nuevoChart(d.querySelector("canvas"), b.chart), 0);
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
        d.innerHTML = `${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ""}<pre class="codigo"><code>${esc(b.codigo)}</code></pre>${pie}`;
        break;
      case "tabla":
        d.innerHTML = `<div class="figura">${titulo}<div class="tabla-wrap"><table class="tabla"><thead><tr>${b.columnas.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.filas.map((f) => `<tr>${f.map((c) => `<td>${mdInline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${pie}</div>`;
        break;
      case "interactivo": {
        d.innerHTML = `<div class="widget"><div class="w-t">🕹 ${esc(b.titulo || "Probalo vos")}</div>${b.ayuda ? `<div class="w-help">${mdInline(b.ayuda)}</div>` : ""}<div class="w-body"></div>${pie}</div>`;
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
    if (!window.mermaid) { root.querySelectorAll(".mermaid").forEach((m) => m.classList.add("aviso")); return; }
    if (!mermaidListo) {
      const oscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      mermaid.initialize({ startOnLoad: false, theme: oscuro ? "dark" : "default", securityLevel: "strict", fontFamily: "system-ui, sans-serif" });
      mermaidListo = true;
    }
    mermaid.run({ nodes: root.querySelectorAll(".mermaid") }).catch(() => {});
  }

  function renderQuiz(cont, id, preguntas) {
    let respondidas = 0, aciertos = 0;
    preguntas.forEach((q, qi) => {
      const p = document.createElement("div");
      p.className = "pregunta";
      p.innerHTML = `<div><b>${qi + 1}.</b> ${mdInline(q.pregunta)}</div><div class="opciones">${q.opciones.map((o, oi) => `<button class="opcion" data-i="${oi}">${mdInline(o)}</button>`).join("")}</div><div class="explicacion oculto"></div>`;
      p.querySelectorAll(".opcion").forEach((btn) => btn.addEventListener("click", () => {
        if (p.dataset.ok) return;
        p.dataset.ok = "1";
        const elegida = Number(btn.dataset.i);
        const bien = elegida === q.correcta;
        btn.classList.add(bien ? "bien" : "mal");
        p.querySelectorAll(".opcion")[q.correcta].classList.add("bien");
        const ex = p.querySelector(".explicacion");
        ex.innerHTML = (bien ? "✅ ¡Bien! " : "❌ No exactamente. ") + mdInline(q.explicacion || "");
        ex.classList.remove("oculto");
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

  async function vistaNoticias() {
    const { noticias } = await datos();
    const lista = (noticias.noticias || []).slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
    const cats = ["Todas", ...new Set(lista.map((n) => n.categoria))];
    app.innerHTML = `
      <h1>Novedades de IA</h1>
      <p class="lead">Lo más importante que pasa en IA, explicado en español. Primero las fuentes que publican primero: laboratorios, papers y universidades.</p>
      <div class="filtros" id="filtros">${cats.map((c, i) => `<button class="${i === 0 ? "on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div class="card" style="margin-bottom:16px"><div class="chart-box" style="position:relative;height:220px"><canvas id="ch-cat"></canvas></div></div>
      <div id="lista-noticias"></div>`;
    const pintar = (c) => {
      const filtradas = lista.filter((n) => c === "Todas" || n.categoria === c);
      const porFecha = {};
      filtradas.forEach((n) => (porFecha[n.fecha] = porFecha[n.fecha] || []).push(n));
      document.getElementById("lista-noticias").innerHTML = Object.entries(porFecha).map(([f, ns]) => `<h2>${esc(fechaLarga(f))}</h2><div class="grid">${ns.map(tarjetaNoticia).join("")}</div>`).join("") || '<p class="aviso">No hay novedades en esta categoría.</p>';
    };
    document.querySelectorAll("#filtros button").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll("#filtros button").forEach((x) => x.classList.toggle("on", x === b));
      pintar(b.dataset.c);
    }));
    pintar("Todas");
    const cuenta = {};
    lista.forEach((n) => (cuenta[n.categoria] = (cuenta[n.categoria] || 0) + 1));
    nuevoChart(document.getElementById("ch-cat"), {
      type: "bar",
      data: { labels: Object.keys(cuenta), datasets: [{ label: "Novedades por tema", data: Object.values(cuenta), backgroundColor: PALETA }] },
      options: { plugins: { legend: { display: false }, title: { display: true, text: "Novedades por tema" } } },
    });
  }

  async function vistaProgreso() {
    const { temario, indice, noticias, progreso } = await datos();
    const pub = leccionesPublicadas(indice);
    const est = leer(LS_ESTUDIADAS);
    const qz = leer(LS_QUIZ);
    const total = totalTemario(temario);
    const nEst = pub.filter((l) => est[l.id]).length;
    const quizzes = Object.entries(qz).filter(([id]) => pub.some((l) => l.id === id));
    const acierto = quizzes.length ? Math.round(100 * quizzes.reduce((a, [, v]) => a + v.aciertos, 0) / quizzes.reduce((a, [, v]) => a + v.total, 0)) : null;
    const acts = progreso.actualizaciones || [];

    app.innerHTML = `
      <h1>Progreso y avances</h1>
      <p class="lead">Cómo crece la web y cómo vas vos. Tu avance (lecciones estudiadas y resultados de los cuestionarios) se guarda solo en este navegador.</p>
      <div class="grid cols-4">
        <div class="card stat"><div class="num">${pub.length}</div><div class="label">lecciones publicadas</div></div>
        <div class="card stat"><div class="num">${total - pub.filter((l) => l.tipo === "temario").length}</div><div class="label">lecciones del temario por publicar</div></div>
        <div class="card stat"><div class="num">${nEst}/${pub.length}</div><div class="label">estudiadas por vos</div></div>
        <div class="card stat"><div class="num">${acierto === null ? "–" : acierto + "%"}</div><div class="label">aciertos en cuestionarios</div></div>
      </div>
      <div class="grid cols-2" style="margin-top:16px">
        <div class="card"><h3 style="margin-top:0">La web crece</h3><div style="position:relative;height:260px"><canvas id="ch-crec"></canvas></div></div>
        <div class="card"><h3 style="margin-top:0">Tu avance</h3><div style="position:relative;height:260px"><canvas id="ch-yo"></canvas></div></div>
      </div>
      <div class="card" style="margin-top:16px"><h3 style="margin-top:0">Cobertura por módulo del Bloque A</h3><div style="position:relative;height:300px"><canvas id="ch-mod"></canvas></div></div>
      <h2>Próximo en la web</h2>
      <div class="card">
        <p style="margin-top:0">Próxima lección del temario: <b>${esc(progreso.proximo?.temario || "")}</b> ${(() => { const i = infoTemario(temario, progreso.proximo?.temario); return i ? "· " + esc(i.leccion.titulo) : ""; })()}</p>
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
      data: { labels: ["Estudiadas", "Publicadas sin estudiar", "Por publicar"], datasets: [{ data: [nEst, pub.length - nEst, Math.max(0, total - pub.filter((l) => l.tipo === "temario").length)], backgroundColor: ["#0ca678", "#3b5bdb", "#ced4da"] }] },
      options: { plugins: { legend: { position: "bottom" } }, cutout: "62%" },
    });
    const A = temario.bloques.find((b) => b.id === "A");
    nuevoChart(document.getElementById("ch-mod"), {
      type: "bar",
      data: { labels: A.modulos.map((m) => m.titulo), datasets: [
        { label: "Estudiadas", data: A.modulos.map((m) => m.lecciones.filter((l) => est[l.id] && pub.some((p) => p.id === l.id)).length), color: "#0ca678" },
        { label: "Publicadas", data: A.modulos.map((m) => m.lecciones.filter((l) => pub.some((p) => p.id === l.id)).length), color: "#3b5bdb" },
        { label: "Total", data: A.modulos.map((m) => m.lecciones.length), color: "#ced4da" }] },
      options: { plugins: { legend: { position: "bottom" } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } },
    });
    document.getElementById("reset").addEventListener("click", () => {
      if (confirm("¿Borrar las lecciones estudiadas y los resultados de cuestionarios guardados en este navegador?")) {
        localStorage.removeItem(LS_ESTUDIADAS); localStorage.removeItem(LS_QUIZ); vistaProgreso();
      }
    });
    void noticias;
  }

  async function vistaGlosario() {
    const { indice } = await datos();
    const pub = leccionesPublicadas(indice);
    const lecciones = await Promise.all(pub.map((l) => cargar(`data/lecciones/${l.archivo || l.id + ".json"}`).then((L) => ({ id: l.id, L })).catch(() => null)));
    const terminos = [];
    lecciones.filter(Boolean).forEach(({ id, L }) => (L.glosario || []).forEach((g) => terminos.push({ ...g, id })));
    terminos.sort((a, b) => a.es.localeCompare(b.es, "es"));
    app.innerHTML = `
      <h1>Glosario</h1>
      <p class="lead">Todos los términos de las lecciones, en español y en inglés (así los vas a encontrar en papers y cursos).</p>
      <input type="search" id="bg" placeholder="Buscar término…" aria-label="Buscar en el glosario" style="width:100%;margin:8px 0 16px">
      <div class="card"><dl class="glosario" id="gl">
        ${terminos.map((g) => `<div data-t="${esc((g.es + " " + g.en).toLowerCase())}"><dt>${esc(g.es)} <span class="en">· ${esc(g.en)}</span></dt><dd>${mdInline(g.def)} <a class="small" href="#/leccion/${esc(g.id)}">(${esc(g.id)})</a></dd></div>`).join("")}
      </dl></div>`;
    document.getElementById("bg").addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll("#gl > div").forEach((d) => d.classList.toggle("oculto", q && !d.dataset.t.includes(q)));
    });
  }

  async function vistaAcerca() {
    const { temario } = await datos();
    app.innerHTML = `
      <h1>Acerca de Learn</h1>
      <div class="card">
        <p style="margin-top:0"><b>Learn</b> es una web de aprendizaje de Inteligencia Artificial que se actualiza sola tres veces por día (6, 12 y 17 hs, hora de Argentina).</p>
        <h3>De dónde sale el temario</h3>
        <p>La base son los programas públicos de universidades que llevan la delantera en IA, porque la información llega primero ahí. La Licenciatura en Inteligencia Artificial de la UTN (Plan 2026) se usa como referencia local para ordenar los contenidos.</p>
        <ul>${Object.entries(temario.fuentes || {}).map(([k, v]) => `<li><b>${esc(k)}</b>: ${esc(v)}</li>`).join("")}</ul>
        <h3>Cómo avanza</h3>
        <ul>
          <li>Se alternan lecciones: una del temario, en orden, y otra con un tema nuevo que salió de las noticias.</li>
          <li>Cada novedad enlaza a su fuente original. Primero laboratorios (Anthropic, OpenAI, Google DeepMind, Meta), después papers (arXiv, Hugging Face) y universidades (BAIR, Stanford HAI, MIT).</li>
          <li>Los términos técnicos van siempre también en inglés.</li>
        </ul>
        <h3>Tu progreso</h3>
        <p style="margin-bottom:0">Las lecciones que marcás como estudiadas y tus resultados en los cuestionarios quedan guardados solo en tu navegador. No hay cuentas ni se envía nada.</p>
      </div>`;
  }

  function pieActualizacion(progreso) {
    const u = (progreso.actualizaciones || []).slice(-1)[0];
    const el = document.getElementById("ultima-act");
    if (u && el) el.textContent = ` Última actualización: ${fechaLarga(u.fecha)}${u.hora ? ", " + u.hora + " hs" : ""}.`;
  }

  // ---------- router ----------
  async function router() {
    limpiarCharts();
    const h = location.hash.replace(/^#\/?/, "");
    const [ruta, param] = h.split("/");
    const r = ruta || "inicio";
    setMenu(r === "leccion" ? "temario" : r);
    window.scrollTo(0, 0);
    try {
      if (r === "inicio") await vistaInicio();
      else if (r === "temario") await vistaTemario();
      else if (r === "leccion" && param) await vistaLeccion(decodeURIComponent(param));
      else if (r === "noticias") await vistaNoticias();
      else if (r === "progreso") await vistaProgreso();
      else if (r === "glosario") await vistaGlosario();
      else if (r === "acerca") await vistaAcerca();
      else app.innerHTML = '<h1>No encontrado</h1><p><a href="#/">Volver al inicio</a></p>';
      if (r !== "inicio") datos().then((d) => pieActualizacion(d.progreso)).catch(() => {});
      document.title = (document.querySelector("#app h1")?.textContent || "Learn") + " · Learn";
    } catch (e) {
      app.innerHTML = `<h1>Algo falló</h1><p class="aviso">${esc(e.message)}</p>`;
    }
  }
  window.addEventListener("hashchange", router);
  router();
})();
