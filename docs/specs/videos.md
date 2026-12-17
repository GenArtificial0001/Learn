# Videos de YouTube

- **Estado:** Hecha
- **Desde:** 16/12/2026 · **Última revisión:** 17/12/2026
- **Decisión:** [0002](../decisiones/0002-videos-embebidos.md)

## Qué hace

- Cada lección muestra hasta 3 videos en "Videos para entenderlo mejor". Se ve la miniatura; el reproductor de youtube-nocookie carga recién al tocarla. Cada uno tiene "Abrir en YouTube".
- Quien escribe la lección busca de 4 a 6 candidatos verificados y los suma a `data/videos_candidatos.json`.
- La acción de GitHub "Videos" (`.github/workflows/videos.yml`) corre `tools/verificar_videos.py --elegir` cada vez que cambia ese archivo: comprueba cada candidato con el oEmbed de YouTube, mide vistas y "me gusta" con la API de YouTube (secreto `YOUTUBE_API_KEY`) y deja los 3 mejores.
- Los domingos a las 2:00 revisa todos: si un video anda, se queda; si está roto, entra el mejor de reserva. Lo que no se pudo reemplazar queda en `data/videos_rotos.json` → `necesitan_busqueda`.

El formato de cada candidato y de cada video, y la fórmula del puntaje, están en [UPDATE.md](../../UPDATE.md), sección "Videos de YouTube".

## Reglas

- Nunca se inventa ni se completa un id de YouTube, ni vistas, ni "me gusta".
- `verificado` es la fecha en que se vio el video en un resultado de búsqueda. Un candidato sin esa fecha hace fallar la validación de la acción.
- Mejor ninguno que uno dudoso.

## Estado de los datos (17/12/2026)

Las 405 lecciones que tenían candidatos al cierre de la 1.31.2 tienen sus videos elegidos con la API. Las 16 de la tanda 1.32.0 (C-1803 a C-2103) todavía no: la corrida de la acción falló porque C-2004 tenía un candidato en portugués. Se sacó en la 1.33.3 (junto con otro de C-0812) y la acción vuelve a correr al subirla.

## Registro de estado

- 16/12/2026: videos embebidos, candidatos y elección por vistas y "me gusta". Hecha.
- 17/12/2026: la API de YouTube funciona; la elección marca `elegidos_con: api`. Arreglo de la fecha `verificado` al elegir (1.31.2).
- 17/12/2026: `tools/validar.py` también revisa el idioma de los candidatos, para que un candidato que no sea en español o inglés frene antes de subir (1.33.3).
