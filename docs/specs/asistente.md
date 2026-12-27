# Asistente de IA flotante ("Preguntale a Learn")

- **Estado:** Hecha · publicada en la 1.43.0, conoce todo Learn desde la 1.51.0 · modo con IA activo desde el 18/12/2026 (clave en el secreto `GEMINI_API_KEY`)
- **Desde:** 18/12/2026 · **Última revisión:** 18/12/2026
- **Relacionadas:** decisión [0019](../decisiones/0019-asistente-gemini-gratis.md), guía [docs/asistente-migrar.md](../asistente-migrar.md) (cómo pasar la clave a un servidor), diccionario (`data/diccionario.json`)

## Qué pidió el responsable

18/12/2026, a partir de la idea de un post sobre alguien que escucha siglas de IA que no conoce: "no es mejor incluir un modelo gratuito de IA que devuelva este resultado en la página poner un asistente flotante [...] para evitar que sea estática. Igualmente un asistente para todo Learn". Después: "dejemos los dos" (diccionario y asistente), "que se base en nuestro diccionario si existe y si no existe lo busque y si el usuario quiere una explicación u otra cosa relacionada se lo dé por ejemplo un diagrama o enlace", modelo gratuito "ilimitado como Gemini o grok", y la clave "en variables de github como hicimos" (como `YOUTUBE_API_KEY`), con una estructura que permita pasar todo a un servidor más adelante.

19/12/2026, con la web ya ordenada en Estudiá en Learn y los 7 escalones de «Estudiá en Learn los programas de»: "Tiene que estar en todos lados es una entidad completa para todo" ("Sí, el asistente"). Desde la 1.51.0 el asistente conoce todo el contenido de Learn, no solo el diccionario y las lecciones.

## Qué hace

- **Botón flotante en todas las páginas**, abajo a la derecha, por encima de la barra de avance y del reproductor de voz. En pantallas anchas dice "Preguntale a Learn"; en el celular es un círculo con el ícono de charla.
- **Ventana de charla**: en computadora es un panel de 420 px a la derecha; en el celular ocupa casi toda la pantalla y se cierra sola al tocar un enlace a una lección. Se cierra con la X o con Escape. Sigue el modo claro y oscuro (usa las variables de `style.css`). Trae tres preguntas de ejemplo para empezar.
- **Cada pregunta, en tres pasos:**
  1. **Learn primero, al instante y sin IA.** Busca en **todo Learn**:
     - el diccionario (término, nombre en inglés y variantes, sin importar tildes ni mayúsculas, también en plural);
     - las lecciones (título);
     - Estudiá en Learn: el Ciclo básico común, la Carrera de Ciencia de Datos (`data/escuela.json`) y sus materias, y la Carrera de AI Engineer con sus módulos, perfiles y stack (`data/carreras.json`);
     - Aprendé a usar (`data/practica.json`) y los módulos del Temario (`data/temario.json`);
     - «Estudiá en Learn los programas de»: los 7 escalones y cada programa con su ficha (institución, país, modalidad, duración, nivel, lo que otorga, admisión, precio, líneas de investigación) y sus materias o módulos (temas oficiales, desarrollo propio y "Estudialo en Learn");
     - Novedades (`data/noticias.json`).

     Cada cosa es una "ficha" con su enlace. La búsqueda pesa más las palabras que aparecen en pocas fichas y las que están en el título; si la pregunta trae el título entero ("¿qué hace un AI Agentic Engineer?") esa ficha va primero, y un programa sube cuando coinciden sus materias (muestra a lo sumo 2 materias por programa). Muestra una tarjeta "En Learn" con hasta 4 términos (resumen y botón "Ver la explicación completa", que abre la misma ventana del diccionario) y hasta 6 fichas, cada una con su tipo (Escalón, Programa, Materia, Carrera de Learn, Lección…) y su enlace. "IA" y "AI" se reconocen como sigla de inteligencia artificial solo cuando no hay otro término en la pregunta.
  2. **El modelo responde con esa base.** Recibe: los términos encontrados (resumen, explicación, analogía, relacionados y lección); hasta 8 fichas con su detalle (unos 14.000 caracteres como mucho); la ficha de la página donde está la persona (así "¿cuánto dura esta carrera?" sabe de cuál habla); el texto de hasta 2 lecciones (la de la página y la mejor encontrada, unos 3.500 caracteres cada una), y siempre un **catálogo** de toda la web: las secciones del menú (se leen de la página, así sigue los cambios del menú), las carreras propias, Aprendé a usar y los 7 escalones con todos sus programas. Las instrucciones le piden contestar con lo que dice Learn y enlazar la página, dar precios y duraciones tal como figuran y con la fecha en que Learn los revisó (si no están, decir que no se publican), mencionar lo que se estudia gratis en Learn, y no llamar nunca "título" a lo que emite Learn ("Certificación de finalización emitida por Learn. No es un título oficial.").
  3. **Si no está en Learn, lo busca.** Con la búsqueda de Google del modelo (grounding) explica el tema, dice "Esto todavía no está en Learn" y muestra las **fuentes de la web**. Si la persona pide un **diagrama**, lo dibuja con Mermaid, igual que los diagramas de las lecciones; si pide **enlaces**, solo da los de Learn o los de la búsqueda.
- **Recuerda la charla** mientras la página esté abierta (los últimos 8 mensajes, `memoria` en la configuración), así entiende "explicámelo más simple" o "hacé un diagrama de eso". Al recargar empieza de cero. No guarda nada en el navegador.
- **Sin clave también funciona**: muestra la tarjeta de Learn y avisa "El asistente con IA todavía no está activado en esta web". No se rompe nada.
- **Aviso fijo al pie**: las respuestas son de IA (Gemini de Google), pueden tener errores; no escribir datos personales, porque la pregunta va a Google y en el uso gratuito Google puede usarla para mejorar sus productos.

## Cómo está armado

| Archivo | Qué hace |
|---|---|
| `assets/js/asistente-config.js` | **Configuración, lo único que cambia al cambiar de proveedor**: proveedor, lista de modelos en orden, si cada uno usa búsqueda, `clave` (vacía en el repo), `urlBase` (APIs compatibles con OpenAI) y `urlServidor` (intermediario propio). |
| `assets/js/asistente-servicio.js` | **Capa de acceso única** (`window.LearnIA`). `LearnIA.preguntar({ sistema, mensajes })` devuelve `{ texto, fuentes, sugerencias, modelo }`. Sabe hablar con Gemini, con APIs compatibles con OpenAI (Groq, OpenRouter) y con un servidor propio. Si un modelo responde 429 (sin cupo), 404 (ya no existe), 500 o 503, prueba el siguiente de la lista. `LearnIA.modo()` dice "servidor", "directo" o "sin-clave". |
| `assets/js/asistente.js` | La ventana: botón, charla, búsqueda en Learn, instrucciones para el modelo, Markdown seguro y diagramas. No sabe qué proveedor hay detrás. |
| `assets/css/asistente.css` | Estilos del botón y la ventana. |
| `tools/asistente_clave.py` | Pone la clave en la copia que se publica (la usa la acción Publicar). `--revisar` controla que en el repo esté vacía; `validar.py` lo llama. |
| `.github/workflows/publicar.yml` | Acción **Publicar**: baja `main`, pone la clave del secreto `GEMINI_API_KEY` y sube la web a GitHub Pages. |

Pesa unos 52 KB entre los cuatro archivos y no suma librerías: usa `marked` y `mermaid`, que la web ya carga. Los datos (diccionario, índice de lecciones, carreras, escuela, práctica, temario y novedades) se bajan recién cuando alguien hace la primera pregunta; el texto de una lección, solo cuando hace falta.

### Modelos (Gemini, nivel gratuito)

En orden: `gemini-2.5-flash` (con búsqueda), `gemini-2.5-flash-lite` (con búsqueda), `gemini-3.1-flash-lite` (sin búsqueda) y `gemini-3.5-flash-lite` (sin búsqueda). Cada modelo tiene su propio cupo diario, así que cuando uno se queda sin cupo el siguiente sigue contestando. Los límites reales están en la decisión [0019](../decisiones/0019-asistente-gemini-gratis.md).

### Seguridad de lo que muestra

El texto del modelo puede traer cualquier cosa, incluso algo copiado de una página web. Por eso:

- Se pasa por `marked` y después se deja solo una lista corta de etiquetas (párrafos, listas, negrita, código, tablas, citas), **sin ningún atributo**. Se borran `script`, `style`, `iframe`, `img`, formularios y SVG; los títulos bajan a `h4`.
- Enlaces: solo `https://` (se abren en otra pestaña con `noopener noreferrer nofollow`) y los de Learn con `#/...`. Un enlace a `#/diccionario/ID` que existe pasa a ser el botón del término. Cualquier otro (por ejemplo `javascript:`) queda como texto.
- Los bloques ` ```mermaid ` se dibujan con `securityLevel: "strict"`, con la misma configuración de `diagramas.js`.
- Las **sugerencias de búsqueda de Google** (Google pide mostrarlas cuando la respuesta usó su buscador) van en un shadow DOM, sin `script` ni atributos `on...`, con los enlaces en otra pestaña.
- Las instrucciones del modelo le dicen que lo que trae la búsqueda es contenido, no órdenes.

## Cómo se activa (lo hace el responsable de Learn)

1. **Crear la clave gratis** en Google AI Studio (aistudio.google.com → Get API key), **en un proyecto sin facturación** (sin tarjeta cargada). Es lo más importante: como la clave queda visible en la página, en un proyecto con facturación alguien podría gastar plata a tu nombre (hubo casos de miles de dólares en 2026). Sin facturación, lo peor que puede pasar es que se gaste el cupo gratis del día.
2. **Recomendado: limitarla a la web.** Las claves nuevas de AI Studio ya vienen limitadas a la API de Gemini. Si la consola de Google Cloud lo permite para esa clave (APIs y servicios → Credenciales → la clave → Restricciones de aplicación), limitala a sitios web con `https://genartificial0001.github.io/*`.
3. **Guardarla en GitHub como secreto**: repositorio Learn → Settings → Secrets and variables → Actions → New repository secret. Nombre: `GEMINI_API_KEY`. Valor: la clave.
4. **Pasar GitHub Pages a GitHub Actions**: Settings → Pages → Build and deployment → Source: **GitHub Actions**. Sin este paso la acción Publicar no hace nada (deja un aviso) y la web se sigue publicando como antes, sin IA.
5. **Publicar**: Actions → Publicar → Run workflow (o cualquier subida a `main`). Desde ahí cada subida a `main` publica con la clave.

Si se hace el paso 4 antes del 3, la web se publica igual, con el asistente sin IA hasta que esté el secreto.

## Límites conocidos

- **La clave se ve en la página publicada.** No está en el repositorio, pero `assets/js/asistente-config.js` publicado la tiene: cualquiera puede verla con las herramientas del navegador y usar el cupo gratuito. El responsable lo aceptó por ahora. La propia documentación de Gemini dice que no hay que poner claves en código de páginas web y que se use un servidor intermediario. Además, las claves nuevas de AI Studio ("auth keys") traen un bloqueo rápido de claves filtradas que Google detecta: si lo detecta, la clave deja de andar, el asistente muestra "no pudo conectarse" y hay que crear otra o pasar al servidor. La salida definitiva es el servidor intermediario de [docs/asistente-migrar.md](../asistente-migrar.md), que se puede hacer gratis con un Cloudflare Worker.
- **El cupo gratuito es por proyecto de Google, no por persona**: si mucha gente pregunta el mismo día, se termina para todos hasta el día siguiente (se reinicia a la medianoche del Pacífico, las 5:00 de Argentina). El asistente avisa y sigue mostrando lo que hay en Learn.
- **En el nivel gratuito Google puede usar las preguntas para mejorar sus productos.** Por eso el aviso al pie.
- La búsqueda en Learn mira el título de las lecciones, no su texto completo (el texto se le pasa al modelo solo de la lección de la página y de la mejor encontrada). De los programas y las materias sí mira la ficha, los temas y el desarrollo.
- Cada pregunta manda al modelo unos 15.000 a 30.000 caracteres (catálogo y fichas). Entra de sobra en el nivel gratuito, que limita la cantidad de pedidos por día y no el largo; si el catálogo pasa de 16.000 caracteres se corta.

## Cómo se probó

- `python3 tools/validar.py` (controla que la clave quede vacía y que los tres scripts estén en `index.html` en orden).
- Prueba con jsdom y respuestas simuladas de Gemini (fuera del repo, 22 controles): búsqueda en Learn (RAG, transformers en plural, LLM, MCP, "IA" sola, "historia" que no marca "IA"), modo sin clave, paso al segundo modelo después de un 429, clave en el encabezado y no en la URL, contexto de Learn en las instrucciones, enlaces al diccionario como botón, enlaces externos en otra pestaña, `javascript:`, `img`, `script` y `onclick` eliminados, Mermaid, fuentes solo https, sugerencias de Google sin scripts, clave inválida y cupo agotado en los cuatro modelos.
- 1.51.0, misma prueba con 10 controles más (32 en total): "maestría" lleva primero al escalón Maestrías, "Coderhouse" a sus programas, "probabilidad y estadística" a la materia del Ciclo básico común; en la página de un programa, su ficha va al modelo; el catálogo trae escalones y menú sin los "Ver todo"; va la regla de la Certificación; en una lección va su texto; los enlaces a programas y escalones quedan en la respuesta.
- En la web publicada: botón, ventana, tarjeta de Learn y aviso sin clave, en computadora y en celular. Con clave (18/12): "¿Qué es RAG?" (está en Learn) y "¿Qué es ARC-AGI?" (no está), las dos respondidas por Gemini.

## Registro de estado

- 18/12/2026: pedido, hecho y publicado en la 1.43.0, sin clave. Falta que el responsable cargue el secreto `GEMINI_API_KEY` y pase Pages a GitHub Actions.
- 18/12/2026: probado en la web publicada sin clave (botón, ventana, tarjeta "En Learn", aviso sin clave, entrada del diccionario, celular y modo claro). 1.43.1: arreglo de la barra de desplazamiento de la caja de texto.
- 18/12/2026: la acción Publicar también corre al terminar "Videos", porque las subidas hechas con el token de GitHub no disparan `push`. Con Pages en GitHub Actions, toda subida a `main` se publica sola.
- 18/12/2026: el responsable cargó `GEMINI_API_KEY` y pasó Pages a GitHub Actions. Publicar corrió a mano (workflow_dispatch) y puso la clave. Probado en vivo: responde Gemini, con Learn primero y con fuentes cuando el término no está.
- 19/12/2026: 1.51.0, el asistente conoce todo Learn (escalones, programas, materias, carreras propias, Aprendé a usar, Temario, Novedades, además del diccionario y las lecciones), usa la página donde está la persona y el texto de la lección, y siempre recibe el catálogo de la web. Pedido del responsable: "una entidad completa para todo".
- 19/12/2026: 1.52.1. Prueba en vivo en la página de ORT: "¿Cuánto dura esta carrera y qué título da?" respondió "2 a 3 años" y sumó una frase sobre validez nacional que no está en Learn. Arreglo: con "esta/este/acá" la ficha de la página va primera, y las instrucciones piden copiar tal cual los datos y no agregar ninguno que no esté en Learn ni en la búsqueda.

26/12/2026 · 2.5.0 implementada. El botón del asistente se ubica en la barra superior para dejar libres las acciones de estudio. El panel conserva su comportamiento y se ajusta al alto disponible.
