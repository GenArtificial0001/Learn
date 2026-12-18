# 0019 · El asistente usa el nivel gratuito de Gemini y la clave va en un secreto de GitHub

- **Fecha:** 18/12/2026
- **Estado:** Vigente
- **Spec:** [specs/asistente.md](../specs/asistente.md)

**Contexto.** El responsable de Learn pidió un asistente de IA flotante para toda la web, con un modelo gratuito y "ilimitado como Gemini o grok", que responda primero con el diccionario y las lecciones, busque lo que no está y dé diagramas o enlaces. Learn es una web estática en GitHub Pages, sin servidor. Sobre la clave dijo primero "dejarla en un archivo en el repo por ahora aceptando los riesgos pero con una estructura como para cuando pasemos todo a un servidor", y después "en variables de github como hicimos" (como el secreto `YOUTUBE_API_KEY`).

**Qué se revisó (páginas oficiales, 18/12/2026).**

- **Gemini (Google AI Studio).** Su página de precios marca como gratuitos, en el nivel gratuito, `gemini-3.5-flash`, `gemini-3.1-flash-lite`, `gemini-2.5-flash`, `gemini-2.5-flash-lite` y otros. La **búsqueda de Google (grounding) gratis** solo la tienen `gemini-2.5-flash` y `gemini-2.5-flash-lite`: "hasta 500 pedidos por día", compartidos entre los dos; en los modelos 3.x figura "Not available" en el nivel gratuito. En el nivel gratuito, "Used to improve our products: Yes". La página de límites no publica una cifra de pedidos por día por modelo: dice que varían y que se ven en AI Studio para cada proyecto. En el foro oficial hay reportes de 20 pedidos por día (diciembre de 2025, cuando Google bajó el nivel gratuito) y de 500 por día para `gemini-3.5-flash-lite` (noviembre de 2026). La página de retiros dice que los modelos 2.5 no tienen fecha de cierre y que `gemini-3.1-flash-lite` puede cerrarse desde el 7/5/2027, con `gemini-3.5-flash-lite` como reemplazo. La API acepta pedidos desde el navegador (se comprobó que responde a la consulta CORS desde `https://genartificial0001.github.io`).
- **Grok (xAI).** Su página de precios no tiene nivel gratuito ni créditos gratis para la API: todos los modelos se pagan por uso (por ejemplo grok-4.3, US$1,25 por millón de tokens de entrada).
- **Groq (con q, otra empresa).** Tiene plan gratuito, pero su tabla da 100 pedidos por día por modelo y no tiene búsqueda web con límite gratis publicado.

**Decisión.**

1. **Proveedor: Gemini**, nivel gratuito. Es el único de los revisados que es gratis, tiene el cupo más amplio y trae búsqueda web gratis, que es lo que hace falta para "si no existe, lo busque".
2. **Modelos en cadena**, cada uno con su cupo propio: `gemini-2.5-flash` (con búsqueda) → `gemini-2.5-flash-lite` (con búsqueda) → `gemini-3.1-flash-lite` → `gemini-3.5-flash-lite` (sin búsqueda). Si uno se queda sin cupo o deja de existir, contesta el siguiente. La lista está en `assets/js/asistente-config.js`.
3. **Sin tope de preguntas por persona**, como pidió el responsable. El tope lo pone Google por proyecto.
4. **Clave en el secreto del repositorio `GEMINI_API_KEY`**. La acción Publicar la pone en la copia que se publica; en el repositorio queda vacía (`validar.py` lo controla). Para eso GitHub Pages tiene que publicar con GitHub Actions en vez de desde la rama `main`.
5. **Capa de acceso única** (`assets/js/asistente-servicio.js`) y configuración aparte, para pasar a un servidor cambiando solo `urlServidor` (ver [docs/asistente-migrar.md](../asistente-migrar.md)).

**Riesgos aceptados por el responsable.**

- **La clave se ve en la página publicada**, aunque no esté en el repositorio: cualquiera puede copiarla de `assets/js/asistente-config.js` y gastar el cupo. La documentación de Gemini (página "Using Gemini API keys") dice "Never expose keys client-side in production" y recomienda un servidor intermediario; también dice que las claves nuevas de AI Studio (auth keys) tienen un bloqueo rápido de claves filtradas. Se mitiga creando la clave en un proyecto **sin facturación** (así nadie puede generar gastos, solo agotar el cupo gratis) y, si la consola lo permite, limitándola al sitio. La salida es el servidor de [docs/asistente-migrar.md](../asistente-migrar.md).
- **No es ilimitado.** Ningún nivel gratuito lo es: si se acaba el cupo del día, el asistente avisa y sigue mostrando lo que hay en Learn.
- **Google puede usar las preguntas** para mejorar sus productos en el nivel gratuito. La ventana lo avisa.

**Alternativas descartadas.**

- Clave escrita en un archivo del repositorio: el responsable lo cambió por el secreto. Además, GitHub (protección de pushes con secret scanning) puede bloquear la subida de una clave de Google, y quedaría en el historial del repositorio para siempre.
- ChatGPT o Claude gratis: son apps, no tienen API gratuita.
- Un modelo que corre en el navegador: pesa cientos de MB y no anda bien en celulares.
- Tope por persona: el responsable pidió que no haya límite propio.
