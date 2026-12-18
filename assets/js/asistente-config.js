/* Learn · configuración del asistente de IA (el botón flotante "Preguntale a Learn").
 *
 * Este archivo es lo único que cambia si se cambia de proveedor, de modelo o de forma de conectarse.
 * Ver docs/specs/asistente.md y docs/asistente-migrar.md.
 *
 * LA CLAVE NO SE ESCRIBE ACÁ. En el repositorio "clave" queda siempre vacía.
 * La acción de GitHub "Publicar" (.github/workflows/publicar.yml) la completa al publicar la web,
 * con el secreto del repositorio GEMINI_API_KEY. Así no queda guardada en el repositorio,
 * aunque sí queda visible en el archivo publicado (cualquiera puede verla con las herramientas del navegador).
 *
 * Modos, en este orden:
 *   1. urlServidor con valor → el asistente le pregunta a ese servidor (intermediario que guarda la clave).
 *      Es el modo recomendado a futuro: la clave deja de estar en la página.
 *   2. clave con valor → el navegador le pregunta directo al proveedor.
 *   3. nada → el asistente responde solo con el diccionario y las lecciones de Learn y avisa que falta la clave.
 */
window.LearnAsistenteConfig = {
  // "gemini" (Google AI Studio) u "openai" (cualquier API compatible con OpenAI: Groq, OpenRouter, etc.)
  proveedor: "gemini",

  // Modelos que se prueban en orden. Si uno se queda sin cupo del día (error 429) o deja de existir (404),
  // se pasa al siguiente. "busqueda": usar la búsqueda de Google para lo que no está en Learn
  // (en el nivel gratis de Gemini solo la tienen los modelos 2.5 Flash y Flash-Lite, hasta 500 pedidos por día entre los dos).
  modelos: [
    { id: "gemini-2.5-flash", busqueda: true },
    { id: "gemini-2.5-flash-lite", busqueda: true },
    { id: "gemini-3.1-flash-lite", busqueda: false },
    { id: "gemini-3.5-flash-lite", busqueda: false },
  ],

  // Vacía en el repositorio. La completa la acción "Publicar" con el secreto GEMINI_API_KEY.
  clave: "",

  // Solo para proveedor "openai": dirección base de la API (por ejemplo https://api.groq.com/openai/v1).
  urlBase: "",

  // Intermediario propio (Cloudflare Worker u otro servidor). Si tiene valor, se usa en vez de la clave.
  urlServidor: "",

  // Cuántos mensajes anteriores de la charla se mandan para que entienda "explicámelo más simple".
  memoria: 8,
};
