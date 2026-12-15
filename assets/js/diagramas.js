/* Diagramas de flujo con estilo de tarjetas (modo oscuro, rojo neón).
   Mermaid sigue calculando la ubicación de cada caja y cada flecha; acá:
   1) antes de dibujar, cada caja pasa a tener un renglón de título (con lugar para un ícono)
      y, si el texto es "Título: a, b, c", un renglón por cada parte;
      las decisiones (rombos) pasan a ser tarjetas de decisión, que se distinguen por color e ícono;
   2) después de dibujar, se redondean las tarjetas, se les pone sombra, franja superior e ícono,
      y las etiquetas de las flechas pasan a ser "píldoras" (sí en verde, no en rojo).
   Si algo falla, queda el diagrama como lo dibuja Mermaid. */
(function () {
  const MARCA = "\u200D\u2003\u2002"; // marca invisible que no se recorta + lugar para el ícono del título (1,5 em)
  const ES_FLUJO = /^\s*(flowchart|graph)\b/;
  const SALTEAR = /^\s*(%%|subgraph\b|end\b|classDef\b|class\b|style\b|linkStyle\b|click\b|direction\b)/;
  // definición de nodo: ID{{texto}}, ID{texto} o ID[texto] (no [( , [[ , [/ ni [\), con o sin comillas;
  // el último caso se come los textos entre comillas sueltos (por ejemplo |"etiqueta"|) para no tocarlos
  const NODO = /([A-Za-z0-9_][\w-]*)(\{\{(?:"[^"]*"|[^}"]*)\}\}|\{(?:"[^"]*"|[^{}"]*)\}|\[(?![(\[\/\\])(?:"[^"]*"|[^\]"]*)\])|"[^"]*"/g;

  function sinComillas(t) {
    t = t.trim();
    return t.length > 1 && t[0] === '"' && t[t.length - 1] === '"' ? t.slice(1, -1).trim() : t;
  }

  // "Agente principal: planifica" -> título "Agente principal" y un renglón "planifica"
  function renglones(texto) {
    const partes = texto.split(/<br\s*\/?>/i).map((x) => x.trim()).filter(Boolean);
    if (partes.length > 1) return { titulo: partes[0], filas: partes.slice(1) };
    const m = /^([^:]{1,45}):\s+(\S.*)$/.exec(texto);
    if (!m || !/[A-Za-zÁÉÍÓÚáéíóúñÑ]/.test(m[1]) || (/^\d/.test(m[2]) && m[2].length < 6)) return { titulo: texto, filas: [] };
    const trozos = m[2].split(/,\s+/);
    // se separa en renglones solo si parece una lista ("faltantes, tipos"), no una oración ni algo entre paréntesis
    const lista = trozos.length >= 2 && trozos.length <= 5 && trozos.every((x) => x.length <= 30) &&
      !/[()\[\]]|\.\s/.test(m[2]) && !/^(si|que|y|o|pero|porque|cuando|aunque|entonces|como|mientras)\b/i.test(m[2]) &&
      !trozos.slice(1).some((x) => /^(y|o|pero|que|si|entonces|porque|aunque)\b/i.test(x));
    const filas = lista ? trozos : [m[2]];
    return { titulo: m[1].trim(), filas };
  }

  function preparar(src) {
    if (!ES_FLUJO.test(src)) return src;
    const lineas = src.split("\n");
    return lineas.map((linea, i) => {
      if (i === 0 || SALTEAR.test(linea)) return linea;
      return linea.replace(NODO, (todo, id, forma) => {
        if (!id) return todo; // texto entre comillas suelto
        const decision = forma[0] === "{";
        const adentro = sinComillas(forma.slice(decision && forma[1] === "{" ? 2 : 1, decision && forma[1] === "{" ? -2 : -1));
        if (!adentro || adentro.includes("\u200D")) return todo;
        const r = decision ? { titulo: adentro, filas: [] } : renglones(adentro);
        const texto = [MARCA + r.titulo + "\u2003\u200D"].concat(r.filas.map((x) => "\u2002" + x)).join("<br>").replace(/"/g, "#quot;");
        return `${id}["${texto}"]` + (decision ? ":::decision" : ":::tarjeta");
      });
    }).join("\n");
  }

  const NS = "http://www.w3.org/2000/svg";
  let cuenta = 0;
  function nuevo(tag, attrs) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  }
  const ico = (n) => (window.Ico ? window.Ico(n, "ico-nodo") : "");
  const SI = /^(s[ií]|yes|true|verdadero|ok|correcto|acierta|bien)$/i;
  const NO = /^(no|false|falso|error|falla|incorrecto)$/i;

  function pulirFlujo(svg) {
    svg.classList.add("flujo-pro");
    const id = "sombra-diag-" + ++cuenta;
    let defs = svg.querySelector("defs");
    if (!defs) { defs = nuevo("defs", {}); svg.insertBefore(defs, svg.firstChild); }
    const f = nuevo("filter", { id, x: "-20%", y: "-20%", width: "140%", height: "150%" });
    f.appendChild(nuevo("feDropShadow", { dx: "0", dy: "4", stdDeviation: "5", "flood-color": "#000", "flood-opacity": ".65" }));
    defs.appendChild(f);

    svg.querySelectorAll("g.node").forEach((g) => {
      const forma = g.querySelector(":scope > rect, :scope > polygon, :scope > circle, :scope > path, :scope > g > rect");
      if (forma) forma.setAttribute("filter", `url(#${id})`);
      const span = g.querySelector("foreignObject .nodeLabel") || g.querySelector("foreignObject span, foreignObject div");
      const texto = span ? span.textContent : "";
      if (!g.classList.contains("tarjeta") && !g.classList.contains("decision")) return;
      const decision = g.classList.contains("decision");
      if (forma && forma.tagName.toLowerCase() === "rect") {
        forma.setAttribute("rx", "11"); forma.setAttribute("ry", "11");
        const x = +forma.getAttribute("x"), y = +forma.getAttribute("y"), w = +forma.getAttribute("width");
        if (w > 30) g.insertBefore(nuevo("rect", { class: "franja", x: x + 11, y: y + 0.5, width: w - 22, height: 3, rx: 1.5 }), forma.nextSibling);
      }
      if (!span || !/^\s*\u200D/.test(texto)) return;
      const partes = span.innerHTML.split(/<br\s*\/?>/i);
      const titulo = partes[0].replace(/^\s*\u200D[\u2002\u2003\s]*/, "").replace(/(&ensp;|&emsp;)/g, "").replace(/[\u2002\u2003\s]*\u200D?\s*$/, "");
      span.innerHTML = `<span class="n-cab">${ico(decision ? "rombo" : "nodo")}<span class="n-tit">${titulo}</span></span>` +
        partes.slice(1).map((p) => `<span class="n-fila">${p.replace(/^\s*(\u2002|&ensp;)/, "")}</span>`).join("");
      g.setAttribute("aria-label", texto.replace(/[\u200D\u2002\u2003]/g, " ").replace(/\s+/g, " ").trim());
    });

    svg.querySelectorAll("g.edgeLabel").forEach((g) => {
      const t = (g.textContent || "").trim();
      const lab = g.querySelector("g.label") || g;
      const fo = lab.querySelector("foreignObject");
      if (!t || !fo) return;
      const w = +fo.getAttribute("width") || 0, h = +fo.getAttribute("height") || 0;
      if (!w || !h) return;
      const px = 9, py = 3;
      const clase = "pildora" + (SI.test(t) ? " p-si" : NO.test(t) ? " p-no" : "");
      lab.insertBefore(nuevo("rect", { class: clase, x: -px, y: -py, width: w + 2 * px, height: h + 2 * py, rx: (h + 2 * py) / 2 }), lab.firstChild);
      g.classList.add(SI.test(t) ? "e-si" : NO.test(t) ? "e-no" : "e-txt");
    });
    // las píldoras van por encima de las cajas, para que ninguna quede tapada
    svg.querySelectorAll("g.edgeLabels").forEach((g) => g.parentNode.appendChild(g));
  }

  // En pantallas angostas, un diagrama muy ancho no se achica hasta ser ilegible: se desliza de costado.
  function ajustarAncho(cont, svg) {
    const natural = parseFloat(svg.style.maxWidth) || +svg.getAttribute("width") || 0;
    const ancho = cont.clientWidth;
    if (!natural || !ancho) return;
    const min = Math.min(natural, natural * 0.72, 980);
    if (natural > ancho * 1.5 && min > ancho) {
      svg.style.width = min + "px"; svg.style.maxWidth = "none";
      cont.classList.add("desliza");
      // en un árbol de arriba hacia abajo, se arranca mostrando el centro, donde está la primera caja
      if (cont.dataset.vertical) requestAnimationFrame(() => { cont.scrollLeft = (cont.scrollWidth - cont.clientWidth) / 2; });
    }
  }

  function pulir(cont) {
    try {
      const svg = cont.querySelector("svg");
      if (!svg || cont.dataset.pulido) return;
      cont.dataset.pulido = "1";
      cont.classList.add("diag");
      const tipo = svg.getAttribute("aria-roledescription") || "";
      if (/flowchart/.test(tipo)) pulirFlujo(svg);
      svg.querySelectorAll("g.cluster > rect").forEach((r) => { r.setAttribute("rx", "12"); r.setAttribute("ry", "12"); });
      ajustarAncho(cont, svg);
    } catch (e) { /* queda el dibujo de Mermaid */ }
  }

  const CONFIG = {
    startOnLoad: false, theme: "base", securityLevel: "strict",
    fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
    flowchart: { curve: "basis", htmlLabels: true, padding: 14, nodeSpacing: 42, rankSpacing: 56, useMaxWidth: true },
    themeVariables: {
      darkMode: true, background: "#08080b", fontSize: "15px",
      primaryColor: "#14151c", primaryTextColor: "#eef0f5", primaryBorderColor: "#ff2d55",
      secondaryColor: "#1a1b23", secondaryTextColor: "#eef0f5", secondaryBorderColor: "#ff7a45",
      tertiaryColor: "#101117", tertiaryTextColor: "#eef0f5", tertiaryBorderColor: "#3a3d4a",
      lineColor: "#ff4d6d", textColor: "#e8eaf0", mainBkg: "#14151c", nodeBorder: "#ff2d55",
      clusterBkg: "rgba(255,45,85,0.04)", clusterBorder: "#4a2a34", titleColor: "#ff5f7e",
      edgeLabelBackground: "#101117", noteBkgColor: "#1a1b23", noteTextColor: "#e8eaf0", noteBorderColor: "#ff7a45",
      actorBkg: "#14151c", actorBorder: "#ff2d55", actorTextColor: "#eef0f5", actorLineColor: "#5a5e6e",
      signalColor: "#ff4d6d", signalTextColor: "#e8eaf0", labelBoxBkgColor: "#14151c", labelBoxBorderColor: "#ff2d55",
      labelTextColor: "#eef0f5", loopTextColor: "#e8eaf0", activationBkgColor: "#22121a", activationBorderColor: "#ff2d55",
      sequenceNumberColor: "#08080b"
    }
  };

  window.Diagramas = { preparar, pulir, CONFIG, renglones };
})();
