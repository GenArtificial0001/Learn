# Charlas para entender la IA (TED y conferencias)

**Estado:** en curso · primera tanda publicada en la 1.60.0 (19/12/2026); resúmenes completos desde la transcripción en la 1.79.0

## Qué es

Pedido del responsable de Learn (19/12/2026, a otra IA que se quedó sin uso antes de empezar): "sumar charlas TED sobre IA o chat como el estilo de la imagen adjunta [el folleto de oradores de SAIACONF] de profesionales que hablen de la inteligencia artificial pero que sean los mejores en distintos idiomas pero con un resumen escrito del contenido si es posible". Antes había pedido "charlas al estilo TED en novedades".

## Dónde va

Arriba de todo en **Novedades**, como una sección plegable "Charlas para entender la IA", antes de los filtros de categorías. Se eligió ahí porque fue donde el responsable lo pidió primero y porque no agrega una sección nueva al menú. Tiene filtros por idioma y cada charla se ve en una tarjeta con la miniatura (el reproductor de youtube-nocookie se carga al tocarla, igual que los videos de las lecciones), el título en español, quién habla, el evento, el año, el idioma, el canal, las vistas y los "me gusta", el resumen en español, las ideas clave plegadas y de dónde sale el resumen.

## Datos

`data/charlas.json`, lista `charlas`. Cada charla:

- `id`, `titulo` (el original del video), `titulo_es`, `orador`, `quien` (rol, opcional), `evento`, `tipo` (`TED`, `TEDx` o `Conferencia`), `fecha` (`AAAA-MM` o `AAAA-MM-DD`), `idioma` (`es`, `en`, `pt`, `fr`, …), `url` (YouTube limpia), `alternativas` (opcional: otras subidas de la misma charla), `tema`, `leccion` (opcional, una lección publicada para profundizar), `verificado`.
- `resumen` (Markdown, en español, al menos 30 palabras) e `ideas` (2 o 3 líneas).
- `desarrollo` y `duracion` (desde 1.79.0): cuando se leyó la transcripción completa (`base: transcripcion`), la charla lleva el **resumen completo** en Markdown (300 palabras o más; de qué se trata, el argumento en orden con sus ejemplos y cifras, las preguntas del final si las hay y "Para qué te sirve") y la duración `mm:ss`. La tarjeta lo muestra plegado como "Leer el resumen completo". `validar.py` exige los dos con esa base y no deja `desarrollo` con otra base.
- `base`: de dónde sale el resumen. `transcripcion` (se leyó la transcripción), `cronica` (la crónica oficial del blog de TED) o `descripcion` (la descripción oficial de la charla en TED o YouTube). La tarjeta lo dice. **Nunca se resume algo que no se pudo leer**: si solo hay descripción, el resumen dice solo lo que dice la descripción.
- `fuente_resumen`: `nombre` y `url` https de lo que se leyó.
- `canal`, `vistas`, `me_gusta`, `suscriptores` y `medido` los escribe `tools/medir_charlas.py`; **nunca a mano**.

`tools/validar.py` (función `validar_charlas`) controla campos, URLs, idiomas, tipos, `base`, que las cifras sean enteros con `medido` y que el resumen no sea solo una línea.

## Medición

`tools/medir_charlas.py` corre en la acción "Videos" cuando cambia `data/charlas.json`, los domingos y a mano. Por cada charla comprueba con el oEmbed de YouTube la URL y sus alternativas, mide vistas y "me gusta" (API de datos de YouTube con el secreto `YOUTUBE_API_KEY`, o la página del video si no hay clave) y se queda con la que anda y tiene más vistas. Si ninguna anda, marca `no_disponible` y la web no la muestra.

Orden en la web: primero las que están en español; después, por vistas.

## Cómo sumar charlas

0. Las transcripciones de ted.com se leen con un navegador (la página la arma con JavaScript; un fetch común no la ve). Abrí `https://www.ted.com/talks/<slug>/transcript` y leé la lista de líneas con marca de tiempo.
1. Buscar la charla con una búsqueda limitada a `youtube.com` y usar la URL y el título tal como vienen. Nunca inventar ni completar un id.
2. Leer la transcripción, la crónica del blog de TED o la descripción oficial (TED o YouTube) y escribir el resumen solo con eso. Poner `base` y `fuente_resumen`.
3. Preferir TED, TEDx y conferencias reconocidas (por ejemplo SAIACONF en Argentina) con gente que trabaja en IA; varios idiomas.
4. Correr `python3 tools/validar.py` y subir. La acción "Videos" mide las cifras sola.

## Primera tanda (1.60.0)

16 charlas: 9 en inglés (Fei-Fei Li, Stuart Russell, Noriko Arai, Joy Buolamwini, Yejin Choi, Sal Khan, Greg Brockman, Gary Marcus, Mustafa Suleyman), 5 en español (Diego Fernández Slezak, Santiago Bilinkis, Cecilia Danesi, Juan Lombana, Marc Cortés), 1 en portugués (Mariana Perroni) y 1 en francés (Vincent Le Cerf). 8 resúmenes salen de la crónica oficial del blog de TED y 8 de la descripción oficial; ninguna transcripción de TED se pudo leer con las herramientas de esta tanda.

**Pendiente:** charlas de SAIACONF. El canal de la conferencia tiene videos, pero no se pudo leer su descripción ni su contenido, así que no entraron (ver Registro).

## Registro

- 19/12/2026: hecha. Primera tanda de 16 charlas en Novedades (1.60.0). SAIACONF quedó afuera porque no se pudo leer ninguna descripción de sus videos; se puede sumar cuando se lea.
- 24/12/2026 (1.79.0): campos `desarrollo` y `duracion`; las transcripciones de TED se pudieron leer con el navegador. Primera charla ampliada: Stuart Russell. Siguen, en este orden, las otras 8 de TED en inglés y las 4 en español, portugués y francés que tienen página en ted.com (Fernández Slezak, Danesi, Perroni, Le Cerf); después, las 3 que están solo en YouTube.
- 24/12/2026 (1.82.3): 11 charlas con resumen completo desde la transcripción oficial de TED (las 9 en inglés, Fernández Slezak y Perroni). Danesi y Le Cerf no tienen transcripción en ted.com: tienen solo `duracion`. Bilinkis, Lombana y Cortés están solo en YouTube, que al navegador remoto le pide iniciar sesión para confirmar que no es un bot; quedan con base `descripcion`.
