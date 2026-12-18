/* Learn · capa de acceso del asistente de IA.
 *
 * Es el ÚNICO lugar que sabe cómo hablar con un modelo. La ventana del asistente (asistente.js)
 * solo llama a LearnIA.preguntar({ sistema, mensajes }) y recibe { texto, fuentes, sugerencias, modelo }.
 * Para pasar a un servidor propio se completa urlServidor en asistente-config.js: nada más cambia.
 * Ver docs/specs/asistente.md y docs/asistente-migrar.md.
 *
 *   mensajes: [{ rol: "usuario" | "asistente", texto: "..." }]   (el último es la pregunta)
 *   respuesta: { texto, fuentes: [{ titulo, url }], sugerencias: "<html de Google>" | "", modelo }
 *   error: Error con .tipo = "sin-clave" | "clave" | "cupo" | "red" | "proveedor"
 */
(function () {
  "use strict";

  const cfg = () => window.LearnAsistenteConfig || {};
  const ESPERA_MS = 45000;

  function error(tipo, mensaje) {
    const e = new Error(mensaje);
    e.tipo = tipo;
    return e;
  }

  // qué modo usa ahora: "servidor", "directo" o "sin-clave"
  function modo() {
    const c = cfg();
    if (c.urlServidor) return "servidor";
    if (c.clave) return "directo";
    return "sin-clave";
  }

  async function pedir(url, opciones) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ESPERA_MS);
    try {
      return await fetch(url, Object.assign({ signal: ctrl.signal }, opciones));
    } catch (e) {
      throw error("red", e.name === "AbortError" ? "El modelo tardó demasiado en contestar." : "No hay conexión con el modelo.");
    } finally {
      clearTimeout(t);
    }
  }

  async function leerError(r) {
    let detalle = "";
    try { const j = await r.json(); detalle = (j.error && (j.error.message || j.error.status)) || ""; } catch (e) { /* sin cuerpo */ }
    return detalle;
  }

  // ---------- Gemini (Google AI Studio) ----------
  async function gemini(sistema, mensajes) {
    const c = cfg();
    const modelos = (c.modelos && c.modelos.length) ? c.modelos : [{ id: "gemini-2.5-flash", busqueda: true }];
    const contents = mensajes.map((m) => ({ role: m.rol === "asistente" ? "model" : "user", parts: [{ text: m.texto }] }));
    let ultimo = null;
    for (const m of modelos) {
      const cuerpo = { systemInstruction: { parts: [{ text: sistema }] }, contents, generationConfig: { maxOutputTokens: 2048 } };
      if (m.busqueda) cuerpo.tools = [{ google_search: {} }];
      const r = await pedir(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m.id)}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": c.clave },
        body: JSON.stringify(cuerpo),
      });
      if (r.ok) {
        const j = await r.json();
        const cand = (j.candidates || [])[0] || {};
        const texto = ((cand.content && cand.content.parts) || []).map((p) => p.text || "").join("").trim();
        if (!texto) { ultimo = error("proveedor", "El modelo no devolvió texto."); continue; }
        const g = cand.groundingMetadata || {};
        const fuentes = (g.groundingChunks || []).map((ch) => ch.web).filter((w) => w && /^https:\/\//.test(w.uri || ""))
          .map((w) => ({ titulo: w.title || w.uri, url: w.uri }));
        const sugerencias = (g.searchEntryPoint && g.searchEntryPoint.renderedContent) || "";
        return { texto, fuentes, sugerencias, modelo: m.id };
      }
      const detalle = await leerError(r);
      if (r.status === 429 || r.status === 404 || r.status === 503 || r.status === 500) { ultimo = error(r.status === 429 ? "cupo" : "proveedor", detalle); continue; }
      if (r.status === 400 && /api key/i.test(detalle)) throw error("clave", detalle);
      if (r.status === 403) throw error("clave", detalle);
      ultimo = error("proveedor", detalle || `Error ${r.status}`);
    }
    throw ultimo || error("proveedor", "Ningún modelo respondió.");
  }

  // ---------- API compatible con OpenAI (Groq, OpenRouter, etc.) ----------
  async function openai(sistema, mensajes) {
    const c = cfg();
    const base = String(c.urlBase || "").replace(/\/+$/, "");
    if (!/^https:\/\//.test(base)) throw error("proveedor", "Falta urlBase en asistente-config.js.");
    const modelos = (c.modelos && c.modelos.length) ? c.modelos : [];
    let ultimo = null;
    for (const m of modelos) {
      const r = await pedir(base + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + c.clave },
        body: JSON.stringify({
          model: m.id,
          max_tokens: 2048,
          messages: [{ role: "system", content: sistema }].concat(mensajes.map((x) => ({ role: x.rol === "asistente" ? "assistant" : "user", content: x.texto }))),
        }),
      });
      if (r.ok) {
        const j = await r.json();
        const texto = (((j.choices || [])[0] || {}).message || {}).content || "";
        if (texto.trim()) return { texto: texto.trim(), fuentes: [], sugerencias: "", modelo: m.id };
        ultimo = error("proveedor", "El modelo no devolvió texto.");
        continue;
      }
      const detalle = await leerError(r);
      if (r.status === 401 || r.status === 403) throw error("clave", detalle);
      ultimo = error(r.status === 429 ? "cupo" : "proveedor", detalle || `Error ${r.status}`);
    }
    throw ultimo || error("proveedor", "Ningún modelo respondió.");
  }

  // ---------- servidor propio (intermediario que guarda la clave) ----------
  // Contrato: POST urlServidor con { sistema, mensajes } → { texto, fuentes, sugerencias, modelo }.
  async function servidor(sistema, mensajes) {
    const r = await pedir(cfg().urlServidor, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sistema, mensajes }),
    });
    if (!r.ok) throw error(r.status === 429 ? "cupo" : "proveedor", (await leerError(r)) || `Error ${r.status}`);
    const j = await r.json();
    if (!j || !j.texto) throw error("proveedor", "El servidor no devolvió texto.");
    return { texto: String(j.texto), fuentes: Array.isArray(j.fuentes) ? j.fuentes : [], sugerencias: j.sugerencias || "", modelo: j.modelo || "" };
  }

  async function preguntar({ sistema, mensajes }) {
    const m = modo();
    if (m === "sin-clave") throw error("sin-clave", "El asistente todavía no tiene clave.");
    if (m === "servidor") return servidor(sistema, mensajes);
    return cfg().proveedor === "openai" ? openai(sistema, mensajes) : gemini(sistema, mensajes);
  }

  window.LearnIA = { preguntar, modo };
})();
