# Pasar el asistente a un servidor (intermediario)

Hoy la clave de Gemini se publica dentro de `assets/js/asistente-config.js` (la pone la acción Publicar desde el secreto `GEMINI_API_KEY`). Cualquiera puede verla en la página. Para que deje de verse, el navegador le tiene que preguntar a un servidor propio, y ese servidor, que guarda la clave, le pregunta a Gemini.

El asistente ya está preparado: **solo cambia `urlServidor` en `assets/js/asistente-config.js`**. La ventana (`asistente.js`) y la búsqueda en Learn no se tocan.

## El contrato

El navegador manda:

```
POST <urlServidor>
Content-Type: application/json

{ "sistema": "instrucciones con la información de Learn", "mensajes": [ { "rol": "usuario", "texto": "¿Qué es RAG?" } ] }
```

El servidor contesta:

```
{ "texto": "respuesta en Markdown", "fuentes": [ { "titulo": "ejemplo.com", "url": "https://..." } ], "sugerencias": "<html de Google o vacío>", "modelo": "gemini-2.5-flash" }
```

Si se terminó el cupo, que conteste con estado 429: el asistente muestra el aviso de "uso gratuito terminado".

## Opción gratuita: Cloudflare Worker

Cloudflare Workers tiene un plan gratuito (revisá sus límites actuales en la página de precios de Cloudflare antes de usarlo). Pasos:

1. Crear una cuenta en Cloudflare → Workers & Pages → Create → Worker.
2. Pegar el código de abajo y publicar.
3. En el Worker → Settings → Variables and Secrets → agregar el secreto `GEMINI_API_KEY` con la clave.
4. En `assets/js/asistente-config.js`, poner `urlServidor: "https://<nombre>.<cuenta>.workers.dev"`.
5. Ya no hace falta el secreto en GitHub: borrar `GEMINI_API_KEY` del repositorio y, si se quiere, volver Pages a "Deploy from a branch" (la acción Publicar deja de hacer falta). Crear una clave nueva en Google y borrar la vieja, que estuvo publicada.

```js
// Worker de Cloudflare: intermediario del asistente de Learn.
const ORIGEN = "https://genartificial0001.github.io";
const MODELOS = [
  { id: "gemini-2.5-flash", busqueda: true },
  { id: "gemini-2.5-flash-lite", busqueda: true },
  { id: "gemini-3.1-flash-lite", busqueda: false },
];
const cors = { "Access-Control-Allow-Origin": ORIGEN, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || req.headers.get("Origin") !== ORIGEN) return json({ error: "no permitido" }, 403);
    const { sistema, mensajes } = await req.json();
    if (typeof sistema !== "string" || !Array.isArray(mensajes) || mensajes.length > 20) return json({ error: "pedido inválido" }, 400);
    const contents = mensajes.map((m) => ({ role: m.rol === "asistente" ? "model" : "user", parts: [{ text: String(m.texto).slice(0, 4000) }] }));
    for (const m of MODELOS) {
      const cuerpo = { systemInstruction: { parts: [{ text: sistema.slice(0, 20000) }] }, contents, generationConfig: { maxOutputTokens: 2048 } };
      if (m.busqueda) cuerpo.tools = [{ google_search: {} }];
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m.id}:generateContent`, {
        method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY }, body: JSON.stringify(cuerpo),
      });
      if (r.status === 429 || r.status === 404 || r.status >= 500) continue;
      if (!r.ok) return json({ error: "error del proveedor" }, 502);
      const j = await r.json();
      const c = (j.candidates || [])[0] || {};
      const texto = ((c.content && c.content.parts) || []).map((p) => p.text || "").join("").trim();
      const g = c.groundingMetadata || {};
      return json({
        texto,
        fuentes: (g.groundingChunks || []).map((x) => x.web).filter(Boolean).map((w) => ({ titulo: w.title, url: w.uri })),
        sugerencias: (g.searchEntryPoint && g.searchEntryPoint.renderedContent) || "",
        modelo: m.id,
      });
    }
    return json({ error: "sin cupo" }, 429);
  },
};
```

Con el servidor también se puede sumar lo que hoy no se puede hacer en una web estática: un tope de preguntas por persona, guardar preguntas frecuentes para mejorar el diccionario o cambiar de proveedor sin publicar la web.

## Otro proveedor sin servidor

`asistente-servicio.js` también habla con APIs compatibles con OpenAI (Groq, OpenRouter y otras). Se cambia en la configuración:

```js
proveedor: "openai",
urlBase: "https://api.groq.com/openai/v1",
modelos: [{ id: "<modelo del proveedor>", busqueda: false }],
```

La clave se pondría igual, con el secreto y la acción Publicar (habría que cambiar el nombre del secreto en `publicar.yml` y en `tools/asistente_clave.py`). Revisá antes si ese proveedor acepta pedidos desde el navegador (CORS) y sus límites gratuitos. En estos proveedores el asistente no tiene búsqueda web.
