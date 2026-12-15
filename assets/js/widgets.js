/* Learn: interactivos de las lecciones.
   Cada widget es una función (contenedor, params). Una lección lo usa con
   { "tipo": "interactivo", "widget": "<nombre>", "params": { ... } }.
   Para sumar uno nuevo: agregar window.WIDGETS["nombre"] = function (el, p) { ... } y documentarlo en UPDATE.md. */
(function () {
  "use strict";
  const W = (window.WIDGETS = window.WIDGETS || {});
  const I = (n, c) => (window.Ico ? window.Ico(n, c) : ""); // íconos lineales (iconos.js)
  const h = (tag, attrs = {}, html = "") => { const e = document.createElement(tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); e.innerHTML = html; return e; };

  /* ---------------- 1. Mundo de la aspiradora: el ciclo percepción → decisión → acción ---------------- */
  W["mundo-aspiradora"] = function (el, p) {
    const estado = { pos: "A", sucio: { A: true, B: true }, pasos: 0, puntos: 0 };
    const tipo = { valor: p.agente || "reflejo" };
    el.innerHTML = `
      <div class="btn-row" style="margin-bottom:10px">
        <label class="small">Agente:
          <select class="sel-agente">
            <option value="reflejo">Reflejo simple (reglas si-entonces)</option>
            <option value="azar">Al azar (sin pensar)</option>
          </select></label>
      </div>
      <div class="aspiradora">
        <div class="hab" data-h="A"><span class="nombre">Habitación A</span><span class="cont"></span></div>
        <div class="hab" data-h="B"><span class="nombre">Habitación B</span><span class="cont"></span></div>
      </div>
      <div class="btn-row" style="margin-top:12px;justify-content:center">
        <button class="btn paso">Dar un paso</button>
        <button class="btn secondary auto">${I("play")} Automático</button>
        <button class="btn secondary ensuciar">Ensuciar al azar</button>
        <button class="btn secondary reset">Reiniciar</button>
      </div>
      <div class="w-info">Pasos: <b class="i-pasos">0</b> · Puntaje (+1 por cada habitación limpia en cada paso): <b class="i-puntos">0</b></div>
      <div class="registro"></div>`;
    const sel = el.querySelector(".sel-agente");
    sel.value = tipo.valor;
    const log = el.querySelector(".registro");
    function pintar() {
      ["A", "B"].forEach((x) => {
        const c = el.querySelector(`.hab[data-h="${x}"] .cont`);
        c.innerHTML = I(estado.sucio[x] ? "polvo" : "brillo", estado.sucio[x] ? "sucio" : "limpio") + (estado.pos === x ? I("robot", "robot") : "");
        c.setAttribute("aria-label", (estado.sucio[x] ? "sucia" : "limpia") + (estado.pos === x ? ", con la aspiradora" : ""));
        el.querySelector(`.hab[data-h="${x}"]`).style.borderColor = estado.pos === x ? "var(--accent)" : "var(--border)";
      });
      el.querySelector(".i-pasos").textContent = estado.pasos;
      el.querySelector(".i-puntos").textContent = estado.puntos;
    }
    function decidir(percepcion) {
      if (sel.value === "azar") return ["Aspirar", "Izquierda", "Derecha"][Math.floor(Math.random() * 3)];
      if (percepcion.sucio) return "Aspirar";
      return percepcion.pos === "A" ? "Derecha" : "Izquierda";
    }
    function paso() {
      const percepcion = { pos: estado.pos, sucio: estado.sucio[estado.pos] };
      const accion = decidir(percepcion);
      if (accion === "Aspirar") estado.sucio[estado.pos] = false;
      if (accion === "Derecha") estado.pos = "B";
      if (accion === "Izquierda") estado.pos = "A";
      estado.pasos++;
      estado.puntos += ["A", "B"].filter((x) => !estado.sucio[x]).length;
      log.textContent = `Paso ${estado.pasos} · percibe [${percepcion.pos}, ${percepcion.sucio ? "Sucio" : "Limpio"}] → hace: ${accion}\n` + log.textContent;
      pintar();
    }
    let timer = null;
    el.querySelector(".paso").onclick = paso;
    el.querySelector(".auto").onclick = (e) => {
      const bt = e.currentTarget;
      if (timer) { clearInterval(timer); timer = null; bt.innerHTML = I("play") + " Automático"; return; }
      timer = setInterval(() => { if (!document.body.contains(el)) { clearInterval(timer); return; } paso(); }, 700);
      bt.innerHTML = I("pausa") + " Pausar";
    };
    el.querySelector(".ensuciar").onclick = () => { const x = Math.random() < .5 ? "A" : "B"; estado.sucio[x] = true; log.textContent = `(se ensució la habitación ${x})\n` + log.textContent; pintar(); };
    el.querySelector(".reset").onclick = () => { Object.assign(estado, { pos: "A", sucio: { A: true, B: true }, pasos: 0, puntos: 0 }); log.textContent = ""; pintar(); };
    pintar();
  };

  /* ---------------- 2. Búsqueda en grilla: BFS, DFS, costo uniforme, voraz y A* ---------------- */
  W["busqueda-grilla"] = function (el, p) {
    const F = p.filas || 12, C = p.columnas || 16;
    const algos = p.algoritmos || ["bfs", "dfs", "ucs", "voraz", "astar"];
    const nombres = { bfs: "Anchura (BFS)", dfs: "Profundidad (DFS)", ucs: "Costo uniforme (UCS)", voraz: "Voraz (greedy)", astar: "A*" };
    let inicio = p.inicio || [Math.floor(F / 2), 1], meta = p.meta || [Math.floor(F / 2), C - 2];
    const muros = new Set((p.muros || defaultMuros(F, C)).map(([r, c]) => r + "," + c));
    const pantano = new Set((p.pantano || []).map(([r, c]) => r + "," + c));
    el.innerHTML = `
      <div class="btn-row" style="margin-bottom:10px">
        ${algos.map((a, i) => `<button class="btn ${i ? "secondary" : ""} alg" data-a="${a}">${nombres[a]}</button>`).join("")}
      </div>
      <div class="btn-row small" style="margin-bottom:10px">
        <label>Velocidad <input type="range" class="vel" min="1" max="60" value="20" style="width:130px"></label>
        <button class="btn secondary limpiar">Borrar muros</button>
        <button class="btn secondary azar">Muros al azar</button>
        <span class="muted">Tocá una celda para poner o sacar un muro.</span>
      </div>
      <div class="grilla" style="grid-template-columns:repeat(${C},1fr)"></div>
      <div class="leyenda"><span><i style="background:var(--accent)"></i>inicio</span><span><i style="background:var(--danger)"></i>meta</span><span><i style="background:#3b4256"></i>muro</span>${pantano.size ? '<span><i style="background:#a5d8ff"></i>agua (cuesta 5)</span>' : ""}<span><i style="background:color-mix(in srgb,var(--warn) 55%,var(--surface))"></i>frontera</span><span><i style="background:color-mix(in srgb,var(--accent) 30%,var(--surface))"></i>explorado</span><span><i style="background:var(--accent-2)"></i>camino</span></div>
      <div class="w-info">Algoritmo: <b class="i-alg">–</b> · Nodos expandidos: <b class="i-exp">0</b> · Largo del camino: <b class="i-largo">–</b> · Costo: <b class="i-costo">–</b></div>
      <div class="tabla-wrap"><table class="tabla small comp" style="margin-top:10px"><thead><tr><th>Algoritmo</th><th>Expandidos</th><th>Largo</th><th>Costo</th></tr></thead><tbody></tbody></table></div>`;
    const grid = el.querySelector(".grilla");
    const celdas = [];
    for (let r = 0; r < F; r++) for (let c = 0; c < C; c++) {
      const d = h("div", { class: "c" });
      d.dataset.k = r + "," + c;
      d.onclick = () => { if (corriendo) return; const k = d.dataset.k; if (k === inicio.join() || k === meta.join()) return; muros.has(k) ? muros.delete(k) : muros.add(k); limpiarVista(); };
      grid.appendChild(d); celdas.push(d);
    }
    const celda = (r, c) => celdas[r * C + c];
    function limpiarVista() {
      celdas.forEach((d) => {
        const k = d.dataset.k;
        d.className = "c" + (muros.has(k) ? " muro" : "") + (k === inicio.join() ? " inicio" : "") + (k === meta.join() ? " meta" : "");
        d.style.background = pantano.has(k) && !muros.has(k) ? "#a5d8ff" : "";
      });
    }
    const costo = (k) => (pantano.has(k) ? 5 : 1);
    const manhattan = (r, c) => Math.abs(r - meta[0]) + Math.abs(c - meta[1]);
    function vecinos(r, c) {
      return [[r - 1, c], [r, c + 1], [r + 1, c], [r, c - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < F && b < C && !muros.has(a + "," + b));
    }
    function* buscar(alg) {
      const ini = inicio.join(), fin = meta.join();
      const padre = { [ini]: null }, g = { [ini]: 0 };
      let frontera = [{ k: ini, r: inicio[0], c: inicio[1], f: 0, orden: 0 }];
      const cerrados = new Set();
      let orden = 0, expandidos = 0;
      while (frontera.length) {
        let nodo;
        if (alg === "bfs") nodo = frontera.shift();
        else if (alg === "dfs") nodo = frontera.pop();
        else { frontera.sort((a, b) => a.f - b.f || a.orden - b.orden); nodo = frontera.shift(); }
        if (cerrados.has(nodo.k)) continue;
        cerrados.add(nodo.k); expandidos++;
        if (nodo.k === fin) { yield { fin: true, padre, expandidos, g }; return; }
        for (const [a, b] of vecinos(nodo.r, nodo.c)) {
          const k = a + "," + b;
          const ng = g[nodo.k] + costo(k);
          if (alg === "bfs" || alg === "dfs") {
            if (k in padre) continue;
            padre[k] = nodo.k; g[k] = ng;
            frontera.push({ k, r: a, c: b });
          } else {
            if (cerrados.has(k) || (k in g && g[k] <= ng)) continue;
            g[k] = ng; padre[k] = nodo.k;
            const f = alg === "ucs" ? ng : alg === "voraz" ? manhattan(a, b) : ng + manhattan(a, b);
            frontera.push({ k, r: a, c: b, f, orden: ++orden });
          }
        }
        yield { actual: nodo.k, frontera: frontera.map((x) => x.k), cerrados, expandidos };
      }
      yield { fin: true, padre: null, expandidos };
    }
    const resultados = {};
    let corriendo = false, timer = null;
    function correr(alg) {
      if (timer) clearTimeout(timer);
      limpiarVista(); corriendo = true;
      el.querySelector(".i-alg").textContent = nombres[alg];
      el.querySelector(".i-largo").textContent = "–"; el.querySelector(".i-costo").textContent = "–";
      el.querySelectorAll(".alg").forEach((b) => b.classList.toggle("secondary", b.dataset.a !== alg));
      const it = buscar(alg);
      const vel = () => Number(el.querySelector(".vel").value);
      const tick = () => {
        if (!document.body.contains(el)) return;
        for (let i = 0; i < Math.max(1, Math.floor(vel() / 10)); i++) {
          const { value: s, done } = it.next();
          if (done || !s) { corriendo = false; return; }
          if (s.fin) {
            corriendo = false;
            el.querySelector(".i-exp").textContent = s.expandidos;
            if (!s.padre) { el.querySelector(".i-largo").textContent = "sin camino"; resultados[alg] = [s.expandidos, "–", "–"]; tabla(); return; }
            let k = meta.join(), largo = 0;
            while (k) { const [r, c] = k.split(",").map(Number); const d = celda(r, c); if (!d.classList.contains("inicio") && !d.classList.contains("meta")) { d.className = "c camino"; d.style.background = ""; } k = s.padre[k]; largo++; }
            el.querySelector(".i-largo").textContent = largo - 1;
            el.querySelector(".i-costo").textContent = s.g[meta.join()];
            resultados[alg] = [s.expandidos, largo - 1, s.g[meta.join()]]; tabla();
            return;
          }
          s.frontera.forEach((k) => { const [r, c] = k.split(",").map(Number); const d = celda(r, c); if (!/inicio|meta/.test(d.className)) d.className = "c frontera"; });
          const [r, c] = s.actual.split(",").map(Number); const d = celda(r, c);
          if (!/inicio|meta/.test(d.className)) { d.className = "c visitado"; d.style.background = ""; }
          el.querySelector(".i-exp").textContent = s.expandidos;
        }
        timer = setTimeout(tick, Math.max(5, 260 - vel() * 4));
      };
      tick();
    }
    function tabla() {
      el.querySelector(".comp tbody").innerHTML = algos.filter((a) => resultados[a]).map((a) => `<tr><td>${nombres[a]}</td><td>${resultados[a][0]}</td><td>${resultados[a][1]}</td><td>${resultados[a][2]}</td></tr>`).join("");
    }
    el.querySelectorAll(".alg").forEach((b) => (b.onclick = () => correr(b.dataset.a)));
    el.querySelector(".limpiar").onclick = () => { if (corriendo) return; muros.clear(); Object.keys(resultados).forEach((k) => delete resultados[k]); tabla(); limpiarVista(); };
    el.querySelector(".azar").onclick = () => {
      if (corriendo) return; muros.clear();
      for (let r = 0; r < F; r++) for (let c = 0; c < C; c++) if (Math.random() < 0.26) muros.add(r + "," + c);
      muros.delete(inicio.join()); muros.delete(meta.join());
      Object.keys(resultados).forEach((k) => delete resultados[k]); tabla(); limpiarVista();
    };
    limpiarVista();
  };
  function defaultMuros(F, C) {
    const m = [];
    const x = Math.floor(C / 2);
    for (let r = 1; r < F - 1; r++) if (r !== 2) m.push([r, x]);
    for (let c = 3; c < x - 1; c++) m.push([F - 3, c]);
    return m;
  }

  /* ---------------- 3. Árbol de búsqueda: cuántos nodos hay en cada nivel ---------------- */
  W["crecimiento-arbol"] = function (el, p) {
    el.innerHTML = `
      <label>Factor de ramificación <i>b</i> (hijos por nodo): <b class="vb"></b><input type="range" class="b" min="1" max="10" value="${p.b || 3}"></label>
      <label>Profundidad <i>d</i>: <b class="vd"></b><input type="range" class="d" min="1" max="12" value="${p.d || 6}"></label>
      <div class="w-info">Nodos en el último nivel: <b class="n1"></b> · Total de nodos: <b class="n2"></b> · Si revisás 1 millón por segundo tardás: <b class="n3"></b></div>
      <div class="w-help" style="margin-top:6px">Así crece lo que BFS tiene que guardar en memoria: b<sup>d</sup>. Por eso la búsqueda a ciegas no escala.</div>`;
    const fmt = (n) => n.toLocaleString("es-AR");
    const tiempo = (n) => { const s = n / 1e6; if (s < 1) return "menos de 1 segundo"; if (s < 3600) return fmt(Math.round(s)) + " segundos"; if (s < 86400 * 2) return fmt(Math.round(s / 3600)) + " horas"; if (s < 86400 * 730) return fmt(Math.round(s / 86400)) + " días"; return fmt(Math.round(s / 86400 / 365)) + " años"; };
    const upd = () => {
      const b = Number(el.querySelector(".b").value), d = Number(el.querySelector(".d").value);
      let tot = 0; for (let i = 0; i <= d; i++) tot += Math.pow(b, i);
      el.querySelector(".vb").textContent = b; el.querySelector(".vd").textContent = d;
      el.querySelector(".n1").textContent = fmt(Math.pow(b, d)); el.querySelector(".n2").textContent = fmt(tot); el.querySelector(".n3").textContent = tiempo(tot);
    };
    el.querySelectorAll("input").forEach((i) => (i.oninput = upd)); upd();
  };

  /* ---------------- 4. Router de una Mezcla de Expertos (MoE) ---------------- */
  W["router-moe"] = function (el, p) {
    const expertos = p.expertos || ["Código", "Matemática", "Español", "Historia", "Química", "Poesía", "Deportes", "Música"];
    const palabras = p.tokens || ["def", "suma", "(", "x", ")", "+", "1", "La", "derivada", "de", "seno", "es", "coseno", "El", "gol", "de", "Messi"];
    // afinidad simple de cada token con cada experto (ilustrativa, no de un modelo real)
    const pista = { def: 0, "(": 0, ")": 0, suma: 0, "+": 1, 1: 1, x: 1, derivada: 1, seno: 1, coseno: 1, La: 2, de: 2, es: 2, El: 2, gol: 6, Messi: 6 };
    el.innerHTML = `
      <label>Expertos activos por token (top-k): <b class="vk"></b><input type="range" class="k" min="1" max="${expertos.length}" value="${p.k || 2}"></label>
      <div class="small muted" style="margin:6px 0">Tocá una palabra (token) para ver a qué expertos la manda el router.</div>
      <div class="toks btn-row"></div>
      <div class="exps grid cols-4" style="margin-top:12px"></div>
      <div class="w-info">Parámetros usados por token: <b class="act"></b> de <b class="tot"></b> (<b class="pct"></b>)</div>`;
    const toks = el.querySelector(".toks"), exps = el.querySelector(".exps");
    let elegido = 0;
    palabras.forEach((w, i) => { const b = h("button", { class: "btn secondary" }, w); b.onclick = () => { elegido = i; upd(); }; toks.appendChild(b); });
    function puntajes(i) {
      const w = palabras[i]; const fav = pista[w] ?? 2;
      let s = expertos.map((_, j) => Math.sin((i + 1) * (j + 3)) * 0.9 + (j === fav ? 3 : 0) + (j === (fav + 1) % expertos.length ? 1.2 : 0));
      const m = Math.max(...s); s = s.map((x) => Math.exp(x - m)); const z = s.reduce((a, b) => a + b, 0);
      return s.map((x) => x / z);
    }
    function upd() {
      const k = Number(el.querySelector(".k").value);
      el.querySelector(".vk").textContent = k;
      toks.querySelectorAll("button").forEach((b, i) => b.classList.toggle("secondary", i !== elegido));
      const pr = puntajes(elegido);
      const top = pr.map((v, j) => [v, j]).sort((a, b) => b[0] - a[0]).slice(0, k).map((x) => x[1]);
      exps.innerHTML = expertos.map((e, j) => `<div class="card" style="padding:10px;${top.includes(j) ? "border-color:var(--accent-2);border-width:2px" : "opacity:.55"}"><div><b>Experto ${j + 1}</b> <span class="small muted">(${e})</span></div><div class="barra" style="margin-top:6px"><span style="width:${Math.round(pr[j] * 100)}%"></span></div><div class="small">${Math.round(pr[j] * 100)}% ${top.includes(j) ? "· <b>activo</b>" : ""}</div></div>`).join("");
      const comun = 2, porExp = 3; // miles de millones, ilustrativo
      const tot = comun + porExp * expertos.length, act = comun + porExp * k;
      el.querySelector(".act").textContent = act + " mil millones"; el.querySelector(".tot").textContent = tot + " mil millones";
      el.querySelector(".pct").textContent = Math.round((act / tot) * 100) + "%";
    }
    el.querySelector(".k").oninput = upd; upd();
  };
  /* ---------------- 5. Ajustar parámetros: una recta con 2 parámetros y el entrenamiento que los mueve ---------------- */
  W["ajustar-parametros"] = function (el, p) {
    // puntos fijos cerca de y = 2x + 1 (con un poco de ruido), para que el ejemplo sea siempre el mismo
    const pts = p.puntos || [[0.5, 2.3], [1.5, 3.6], [2.5, 6.4], [3.5, 7.7], [4.5, 10.4], [5.5, 11.6], [6.5, 14.3], [7.5, 15.6], [8.5, 18.2], [9.5, 19.9]];
    let w = p.w ?? 0.3, b = p.b ?? 6;
    el.innerHTML = `
      <canvas class="lienzo" width="560" height="300" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;border:1px solid var(--border);border-radius:10px;background:var(--surface)"></canvas>
      <label>Parámetro <i>w</i> (pendiente): <b class="vw"></b><input type="range" class="w" min="-1" max="4" step="0.05"></label>
      <label>Parámetro <i>b</i> (corte): <b class="vb"></b><input type="range" class="b" min="-5" max="10" step="0.05"></label>
      <div class="btn-row" style="margin-top:8px"><button class="btn entrenar">${I("play")} Entrenar</button><button class="btn secondary azar">Parámetros al azar</button></div>
      <div class="w-info">Modelo: <b class="formula-w"></b> · Error promedio: <b class="err"></b> <span class="estado-err"></span></div>`;
    const cv = el.querySelector("canvas"), ctx = cv.getContext("2d");
    const sw = el.querySelector(".w"), sb = el.querySelector(".b");
    const fmt = (n) => n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const error = () => pts.reduce((a, [x, y]) => a + (w * x + b - y) ** 2, 0) / pts.length;
    function dibujar() {
      const cs = getComputedStyle(document.documentElement);
      const col = (v, d) => cs.getPropertyValue(v).trim() || d;
      const W0 = cv.width, H0 = cv.height, m = 30, X = (x) => m + (x / 10) * (W0 - 2 * m), Y = (y) => H0 - m - (y / 22) * (H0 - 2 * m);
      ctx.clearRect(0, 0, W0, H0);
      ctx.strokeStyle = col("--border", "#ccc"); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(m, Y(0)); ctx.lineTo(W0 - m, Y(0)); ctx.moveTo(X(0), m / 2); ctx.lineTo(X(0), H0 - m); ctx.stroke();
      ctx.fillStyle = col("--muted", "#888"); ctx.font = "12px system-ui, sans-serif";
      ctx.fillText("x", W0 - m + 6, Y(0) + 4); ctx.fillText("y", X(0) - 4, m / 2 - 2);
      // errores: una línea desde cada punto hasta la recta
      ctx.strokeStyle = col("--danger", "#ff4d4d"); ctx.setLineDash([3, 3]);
      pts.forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(X(x), Y(y)); ctx.lineTo(X(x), Y(w * x + b)); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = col("--accent", "#ff2d55"); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(X(0), Y(b)); ctx.lineTo(X(10), Y(w * 10 + b)); ctx.stroke();
      ctx.fillStyle = col("--accent-2", "#ff7a45");
      pts.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(X(x), Y(y), 5, 0, 2 * Math.PI); ctx.fill(); });
    }
    function upd() {
      sw.value = w; sb.value = b;
      el.querySelector(".vw").textContent = fmt(w); el.querySelector(".vb").textContent = fmt(b);
      el.querySelector(".formula-w").textContent = `y = ${fmt(w)} · x + ${fmt(b)}`;
      const e = error();
      el.querySelector(".err").textContent = fmt(e);
      el.querySelector(".estado-err").textContent = e < 0.6 ? "· ¡Muy bien ajustado!" : e < 3 ? "· Cerca" : "· Lejos: las líneas rojas son los errores";
      dibujar();
    }
    let timer = null;
    const parar = () => { if (timer) { clearInterval(timer); timer = null; el.querySelector(".entrenar").innerHTML = I("play") + " Entrenar"; } };
    sw.oninput = () => { parar(); w = Number(sw.value); upd(); };
    sb.oninput = () => { parar(); b = Number(sb.value); upd(); };
    el.querySelector(".azar").onclick = () => { parar(); w = Math.round((Math.random() * 5 - 1) * 20) / 20; b = Math.round((Math.random() * 15 - 5) * 20) / 20; upd(); };
    el.querySelector(".entrenar").onclick = (ev) => {
      if (timer) { parar(); return; }
      ev.currentTarget.innerHTML = I("pausa") + " Pausar";
      let pasos = 0;
      timer = setInterval(() => {
        if (!document.body.contains(el)) { parar(); return; }
        // descenso por gradiente: mover cada parámetro un poquito en la dirección que baja el error
        let gw = 0, gb = 0;
        pts.forEach(([x, y]) => { const d = w * x + b - y; gw += (2 * d * x) / pts.length; gb += (2 * d) / pts.length; });
        w -= 0.015 * gw; b -= 0.15 * gb; pasos++;
        upd();
        if (error() < 0.115 || pasos > 400) parar();
      }, 40);
    };
    upd();
  };
})();

/* ---------------- 6. Calculadora de tokens: cuánto cuesta usar un modelo por API ---------------- */
(function () {
  "use strict";
  const W = (window.WIDGETS = window.WIDGETS || {});
  // params: { modelos: [{ nombre, entrada, salida }] } con precios en dólares por millón de tokens,
  //         entrada, salida, pedidos: valores iniciales; fuente: texto que se muestra debajo.
  W["calculadora-tokens"] = function (el, p) {
    const modelos = (p.modelos || []).map((m) => ({ ...m }));
    const fmt = (n) => (n < 0.01 && n > 0 ? n.toLocaleString("es-AR", { maximumSignificantDigits: 2 }) : n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    el.classList.add("calc-tokens");
    el.innerHTML = `
      <div class="fila">
        <label>Modelo<select class="modelo">${modelos.map((m, i) => `<option value="${i}">${m.nombre}</option>`).join("")}</select></label>
        <label>Precio de entrada (US$ por millón de tokens)<input type="number" class="pin" min="0" step="0.01"></label>
        <label>Precio de salida (US$ por millón de tokens)<input type="number" class="pout" min="0" step="0.01"></label>
      </div>
      <div class="fila">
        <label>Tokens que mandás en cada pedido<input type="number" class="tin" min="0" step="100" value="${p.entrada ?? 2000}"></label>
        <label>Tokens que responde el modelo<input type="number" class="tout" min="0" step="100" value="${p.salida ?? 500}"></label>
        <label>Pedidos por día<input type="number" class="ped" min="0" step="10" value="${p.pedidos ?? 200}"></label>
      </div>
      <div class="resultado">
        <div>Cada pedido<b class="r-ped"></b></div>
        <div>Por día<b class="r-dia"></b></div>
        <div>Por mes (30 días)<b class="r-mes"></b></div>
      </div>
      <div style="position:relative;height:220px;margin-top:12px"><canvas></canvas></div>
      <p class="small muted">${p.fuente || "Los precios se pueden editar: revisalos siempre en la página oficial de cada empresa."}</p>`;
    const $ = (s) => el.querySelector(s);
    let chart = null;
    const costo = (m, tin, tout) => (tin * m.entrada + tout * m.salida) / 1e6;
    function cargarModelo() { const m = modelos[$(".modelo").value]; if (!m) return; $(".pin").value = m.entrada; $(".pout").value = m.salida; upd(); }
    function upd() {
      const m = modelos[$(".modelo").value];
      if (m) { m.entrada = Math.max(0, Number($(".pin").value) || 0); m.salida = Math.max(0, Number($(".pout").value) || 0); }
      const tin = Math.max(0, Number($(".tin").value) || 0), tout = Math.max(0, Number($(".tout").value) || 0), ped = Math.max(0, Number($(".ped").value) || 0);
      const c = m ? costo(m, tin, tout) : 0;
      $(".r-ped").textContent = "US$ " + fmt(c);
      $(".r-dia").textContent = "US$ " + fmt(c * ped);
      $(".r-mes").textContent = "US$ " + fmt(c * ped * 30);
      if (!window.Chart) return;
      const datos = modelos.map((x) => Math.round(costo(x, tin, tout) * ped * 30 * 100) / 100);
      if (chart) { chart.data.datasets[0].data = datos; chart.update(); return; }
      const cs = getComputedStyle(document.documentElement);
      chart = new Chart(el.querySelector("canvas"), {
        type: "bar",
        data: { labels: modelos.map((x) => x.nombre), datasets: [{ label: "Costo por mes (US$) con estos números", data: datos, backgroundColor: cs.getPropertyValue("--accent").trim() || "#ff2d55" }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom" } }, scales: { y: { beginAtZero: true } } },
      });
    }
    $(".modelo").onchange = cargarModelo;
    [".pin", ".pout", ".tin", ".tout", ".ped"].forEach((s) => { $(s).oninput = upd; });
    cargarModelo();
  };
})();
