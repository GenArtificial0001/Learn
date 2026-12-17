/* Learn · código como en un editor
   Cada bloque de código se muestra en una ventana tipo editor: barra con los tres puntos,
   una pestaña con el nombre del archivo, botón para copiar, números de línea y colores
   de sintaxis. Si el bloque trae "salida", abajo aparece la terminal con lo que imprime.
   El código se escribe línea por línea cuando aparece en pantalla; tocándolo se completa.
   Nada de esto lo lee la voz: todo va dentro de .no-voz (ver NO_LEER en voz.js). */
(function () {
  "use strict";

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- qué lenguaje es ---------- */
  function lenguaje(codigo, titulo) {
    const t = (titulo || "").toLowerCase();
    const c = codigo.trim();
    if (/\.json\b/.test(t) || (/^[{[]/.test(c) && esJSON(c))) return "json";
    if (/\.(ya?ml)\b/.test(t) || /^name:\s.+\n(on|jobs):/m.test(c)) return "yaml";
    if (/^---\s*\n[\s\S]*?\n---/.test(c) || /\.md\b/.test(t)) return "markdown";
    if (/^--- a\//.test(c) || /^diff /.test(c)) return "diff";
    if (/\.csv\b/.test(t)) return "csv";
    if (/├──|└──/.test(c)) return "texto";
    if (/^#!\/bin\/(ba)?sh/.test(c) || /\.sh\b/.test(t)) return "bash";
    if (/^\s*(import |from [\w.]+ import|def |class |print\()/m.test(c)) return "python";
    if (/^\s*(curl|git|claude|export|npm|npx|ollama|codex|pip|brew|cd|ls|mkdir|uv|python3?|gemini)\b/m.test(c)) return "bash";
    if (/^\s*(SELECT|CREATE|INSERT)\b/im.test(c)) return "sql";
    if (/^#\s/m.test(c)) return "markdown";
    return "texto";
  }
  function esJSON(c) { try { JSON.parse(c); return true; } catch (e) { return false; } }

  const EXT = { javascript: "js", typescript: "ts", swift: "swift", python: "py", bash: "sh", json: "json", yaml: "yml", markdown: "md", diff: "diff", csv: "csv", sql: "sql", texto: "txt" };
  const NOMBRE = { javascript: "JavaScript", typescript: "TypeScript", swift: "Swift", python: "Python", bash: "Terminal", json: "JSON", yaml: "YAML", markdown: "Markdown", diff: "Cambios", csv: "CSV", sql: "SQL", texto: "Texto" };

  // nombre de la pestaña: el archivo que nombra el título, o uno genérico según el lenguaje
  function pestana(titulo, leng) {
    const m = (titulo || "").match(/([\w.-]*[\w-]+\.(py|md|json|ya?ml|sh|csv|txt|diff|js|ts|swift|sql|html|toml))\b/i);
    if (m) return m[1];
    if (leng === "bash") return "terminal";
    return "ejemplo." + EXT[leng];
  }

  /* ---------- colores de sintaxis ---------- */
  const KW_PY = new Set("and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case".split(" "));
  const CONST_PY = new Set(["True", "False", "None", "self", "cls"]);
  const BUILTIN_PY = new Set("print len range enumerate zip sorted sum min max abs round int float str bool list dict set tuple map filter any all open isinstance type super iter next reversed format repr hash id input divmod pow".split(" "));

  function span(cl, t) { return `<span class="t-${cl}">${esc(t)}</span>`; }

  function pintarPython(linea, estado) {
    let out = "", i = 0;
    // string de triple comilla que viene de una línea anterior
    if (estado.triple) {
      const fin = linea.indexOf(estado.triple);
      if (fin < 0) return span(estado.doc ? "doc" : "str", linea);
      out += span(estado.doc ? "doc" : "str", linea.slice(0, fin + 3));
      i = fin + 3; estado.triple = null;
    }
    const re = /(#.*$)|([rbfu]{0,2}("""|'''))|([rbfu]{0,2}("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'))|(@[\w.]+)|(\b\d[\d_]*\.?\d*(?:e[-+]?\d+)?j?\b)|([A-Za-z_]\w*)|(\s+)|([^\sA-Za-z_\d#'"@]+|.)/gi;
    re.lastIndex = i;
    let m, prev = "";
    while ((m = re.exec(linea))) {
      if (m[1]) out += span("com", m[1]);
      else if (m[2]) {
        const q = m[3], resto = linea.slice(re.lastIndex), fin = resto.indexOf(q);
        const doc = /^\s*$/.test(linea.slice(0, m.index));
        if (fin < 0) { out += span(doc ? "doc" : "str", linea.slice(m.index)); estado.triple = q; estado.doc = doc; return out; }
        out += span(doc ? "doc" : "str", m[2] + resto.slice(0, fin + 3)); re.lastIndex += fin + 3;
      }
      else if (m[4]) out += span("str", m[4]);
      else if (m[6]) out += span("dec", m[6]);
      else if (m[7]) out += span("num", m[7]);
      else if (m[8]) {
        const w = m[8], sig = linea.slice(re.lastIndex);
        if (prev === "def" || prev === "class") out += span(prev === "class" ? "cls" : "fn", w);
        else if (KW_PY.has(w)) out += span("kw", w);
        else if (CONST_PY.has(w)) out += span("const", w);
        else if (BUILTIN_PY.has(w)) out += span("bi", w);
        else if (/^\s*\(/.test(sig)) out += span("call", w);
        else if (/^[A-Z][A-Z0-9_]+$/.test(w)) out += span("const", w);
        else out += esc(w);
        prev = w; continue;
      }
      else if (m[9]) out += m[9];
      else out += span("op", m[10]);
      if (!m[9]) prev = "";
      if (re.lastIndex >= linea.length) break;
    }
    return out;
  }

  function pintarBash(linea) {
    if (/^\s*#/.test(linea)) return span("com", linea);
    let out = "", primero = true;
    const re = /(\s#.*$)|("(?:[^"\\]|\\.)*"|'[^']*')|(\$\{?\w+\}?)|(\s--?[\w-]+)|([|&;<>]+|\\$)|([^\s"'$|&;<>]+)|(\s+)|([\s\S])/g;
    let m;
    while ((m = re.exec(linea))) {
      if (m[1]) out += span("com", m[1]);
      else if (m[2]) out += span("str", m[2]);
      else if (m[3]) out += span("var", m[3]);
      else if (m[4]) out += span("flag", m[4]);
      else if (m[5]) { out += span("op", m[5]); primero = true; continue; }
      else if (m[6]) { out += primero ? span("call", m[6]) : esc(m[6]); primero = false; continue; }
      else if (m[7]) out += m[7];
      else out += esc(m[8]);
    }
    return out;
  }

  function pintarJSON(linea) {
    return linea.replace(/("(?:[^"\\]|\\.)*")(\s*:)?|(\b-?\d+\.?\d*\b)|\b(true|false|null)\b|([^"\d]+)/g, (t, s, dos, n, k, otro) => {
      if (s) return dos ? span("key", s) + esc(dos) : span("str", s);
      if (n) return span("num", n);
      if (k) return span("const", k);
      return esc(otro);
    });
  }

  function pintarYAML(linea) {
    if (/^\s*#/.test(linea)) return span("com", linea);
    if (/^---\s*$/.test(linea)) return span("op", linea);
    const m = linea.match(/^(\s*-?\s*)([\w.\-/ ]+?)(:)(\s.*|$)/);
    if (m) return esc(m[1]) + span("key", m[2]) + esc(m[3]) + valorYAML(m[4]);
    const g = linea.match(/^(\s*-\s+)(.*)$/);
    if (g) return span("op", g[1]) + valorYAML(g[2]);
    return esc(linea);
  }
  function valorYAML(v) {
    if (!v) return "";
    if (/^\s*#/.test(v)) return span("com", v);
    if (/^\s*["']/.test(v)) return span("str", v);
    if (/^\s*(true|false|null|\d+)\s*$/.test(v)) return span("num", v);
    return span("val", v);
  }

  function pintarMarkdown(linea, estado) {
    if (/^---\s*$/.test(linea)) { estado.front = estado.n === 0 ? true : false; estado.n++; return span("op", linea); }
    estado.n++;
    if (estado.front) return pintarYAML(linea);
    if (/^\s*```/.test(linea)) { estado.bloque = !estado.bloque; return span("com", linea); }
    if (estado.bloque) return span("str", linea);
    if (/^#{1,6}\s/.test(linea)) return span("kw", linea);
    if (/^\s*<!--/.test(linea)) return span("com", linea);
    let html = esc(linea);
    html = html.replace(/^(\s*)([-*+]|\d+\.)(\s)/, (t, a, b, c) => a + `<span class="t-op">${b}</span>` + c);
    html = html.replace(/`([^`]+)`/g, '<span class="t-str">`$1`</span>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<span class="t-cls">**$1**</span>');
    html = html.replace(/(^|\s)(@[\w./-]+)/g, '$1<span class="t-dec">$2</span>');
    return html;
  }

  function pintarDiff(linea) {
    if (/^(\+\+\+|---)/.test(linea)) return span("com", linea);
    if (/^@@/.test(linea)) return span("dec", linea);
    if (/^\+/.test(linea)) return span("add", linea);
    if (/^-/.test(linea)) return span("del", linea);
    return esc(linea);
  }

  function pintarCSV(linea, estado) {
    const celdas = linea.split(",");
    const enc = estado.n++ === 0;
    return celdas.map((c) => (enc ? span("key", c) : /^-?\d+([.,]\d+)?$/.test(c) ? span("num", c) : esc(c))).join(span("op", ","));
  }

  function pintarSQL(linea) {
    if (/^\s*--/.test(linea)) return span("com", linea);
    return linea.replace(/('(?:[^']|'')*')|(\b\d+\b)|\b(SELECT|FROM|WHERE|JOIN|ON|GROUP|BY|ORDER|INSERT|INTO|VALUES|CREATE|TABLE|PRIMARY|KEY|REFERENCES|AND|OR|NOT|NULL|AS|LIMIT|COUNT|SUM|AVG|UPDATE|SET|DELETE|INTEGER|TEXT|REAL)\b|([^'\d]+?(?=\b|'|$)|.)/gi,
      (t, s, n, k, o) => s ? span("str", s) : n ? span("num", n) : k ? span("kw", k) : esc(o));
  }

  // JavaScript, TypeScript y Swift: comentarios //, textos, números, palabras clave y llamadas
  const KW_C = new Set("async await break case catch class const continue default delete do else export extends finally for from function guard if import in instanceof interface let new of return static struct switch throw try type typeof var void while yield func enum protocol extension self Self init private public".split(" "));
  const CONST_C = new Set(["true", "false", "null", "undefined", "nil", "this"]);
  function pintarC(linea) {
    const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d[\d_]*\.?\d*\b)|([A-Za-z_$][\w$]*)|(\s+|.)/g;
    let out = "", m;
    while ((m = re.exec(linea))) {
      if (m[1]) out += span("com", m[1]);
      else if (m[2]) out += span("str", m[2]);
      else if (m[3]) out += span("num", m[3]);
      else if (m[4]) {
        const w = m[4];
        if (KW_C.has(w)) out += span("kw", w);
        else if (CONST_C.has(w)) out += span("const", w);
        else if (/^\s*\(/.test(linea.slice(re.lastIndex))) out += span("call", w);
        else out += esc(w);
      } else out += esc(m[5]);
    }
    return out;
  }

  function pintar(codigo, leng) {
    const estado = { n: 0 };
    const f = { python: pintarPython, bash: pintarBash, json: pintarJSON, yaml: pintarYAML, markdown: pintarMarkdown, diff: pintarDiff, csv: pintarCSV, sql: pintarSQL, javascript: pintarC, typescript: pintarC, swift: pintarC }[leng];
    return codigo.split("\n").map((l) => {
      let h;
      try { h = f ? f(l, estado) : esc(l); } catch (e) { h = esc(l); }
      return `<span class="l">${l ? h : " "}</span>`;
    }).join("");
  }

  /* ---------- la ventana ---------- */
  const ICO_COPIAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>';
  const ICO_TERM = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m4 17 6-6-6-6"/><path d="M12 19h8"/></svg>';

  function html(b) {
    const leng = b.lenguaje || lenguaje(b.codigo || "", b.titulo);
    const salida = b.salida ? `<div class="ed-salida" hidden>
        <div class="ed-salida-cab">${ICO_TERM}<span>Salida</span></div>
        <pre class="ed-salida-txt"><code>${esc(b.salida)}</code></pre>
      </div>` : "";
    return `<div class="editor no-voz" data-leng="${leng}" role="group" aria-label="Código en ${NOMBRE[leng] || leng}">
      <div class="ed-barra">
        <span class="ed-puntos" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="ed-tab">${esc(pestana(b.titulo, leng))}</span>
        <span class="ed-leng">${NOMBRE[leng] || ""}</span>
        <button type="button" class="ed-copiar" aria-label="Copiar el código">${ICO_COPIAR}<span>Copiar</span></button>
      </div>
      <pre class="codigo"><code>${pintar((b.codigo || "").replace(/\s+$/, ""), leng)}</code></pre>
      ${salida}
    </div>`;
  }

  /* ---------- animación: escribir línea por línea ---------- */
  const quieto = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function completar(ed) {
    if (ed._timer) clearInterval(ed._timer);
    ed._timer = null;
    ed.classList.remove("escribiendo");
    ed.querySelectorAll(".l.oculta").forEach((l) => l.classList.remove("oculta"));
    mostrarSalida(ed, true);
  }

  function mostrarSalida(ed, ya) {
    const s = ed.querySelector(".ed-salida");
    if (!s || !s.hidden) return;
    s.hidden = false;
    if (!ya && !quieto()) s.classList.add("aparece");
  }

  function escribir(ed) {
    if (ed.dataset.escrito) return;
    ed.dataset.escrito = "1";
    const lineas = [...ed.querySelectorAll("pre.codigo .l")];
    if (quieto() || lineas.length < 2) { completar(ed); return; }
    lineas.forEach((l) => l.classList.add("oculta"));
    ed.classList.add("escribiendo");
    const paso = Math.max(28, Math.min(90, 1800 / lineas.length));
    let i = 0;
    ed._timer = setInterval(() => {
      if (i < lineas.length) { lineas[i].classList.remove("oculta"); i++; }
      else { clearInterval(ed._timer); ed._timer = null; ed.classList.remove("escribiendo"); setTimeout(() => mostrarSalida(ed), 250); }
    }, paso);
  }

  let observador = null;
  function activar(raiz) {
    const eds = (raiz || document).querySelectorAll(".editor:not([data-activo])");
    eds.forEach((ed) => {
      ed.dataset.activo = "1";
      ed.querySelector(".ed-copiar").addEventListener("click", (e) => {
        e.stopPropagation();
        const txt = [...ed.querySelectorAll("pre.codigo .l")].map((l) => l.textContent).join("\n");
        const btn = e.currentTarget, et = btn.querySelector("span");
        const listo = () => { et.textContent = "Copiado"; btn.classList.add("ok"); setTimeout(() => { et.textContent = "Copiar"; btn.classList.remove("ok"); }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(listo, () => {});
      });
      ed.querySelector("pre.codigo").addEventListener("click", () => { if (ed._timer) completar(ed); });
    });
    if (!("IntersectionObserver" in window)) { eds.forEach(completar); return; }
    if (!observador) {
      observador = new IntersectionObserver((entradas) => {
        entradas.forEach((en) => { if (en.isIntersecting) { observador.unobserve(en.target); escribir(en.target); } });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.15 });
    }
    eds.forEach((ed) => observador.observe(ed));
  }

  window.LearnCodigo = { html, activar, lenguaje, pintar, completar };
})();
