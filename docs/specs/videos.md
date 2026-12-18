# Videos de YouTube

- **Estado:** Hecha
- **Desde:** 16/12/2026 · **Última revisión:** 17/12/2026 (suscriptores como desempate)
- **Decisión:** [0002](../decisiones/0002-videos-embebidos.md) y [0017](../decisiones/0017-suscriptores-solo-desempatan.md)

## Qué hace

- Cada lección muestra hasta 3 videos en "Videos para entenderlo mejor". Se ve la miniatura; el reproductor de youtube-nocookie carga recién al tocarla. Cada uno tiene "Abrir en YouTube".
- Quien escribe la lección busca de 4 a 6 candidatos verificados y los suma a `data/videos_candidatos.json`.
- La acción de GitHub "Videos" (`.github/workflows/videos.yml`) corre `tools/verificar_videos.py --elegir` cada vez que cambia ese archivo: comprueba cada candidato con el oEmbed de YouTube, mide vistas y "me gusta" con la API de YouTube (secreto `YOUTUBE_API_KEY`) y deja los 3 mejores. También mide los suscriptores del canal, que solo desempatan entre videos con puntaje casi igual (dentro del 3 %); si un canal los oculta, no hay desempate.
- Los domingos a las 2:00 revisa todos: si un video anda, se queda; si está roto, entra el mejor de reserva. Lo que no se pudo reemplazar queda en `data/videos_rotos.json` → `necesitan_busqueda`.

El formato de cada candidato y de cada video, y la fórmula del puntaje, están en [UPDATE.md](../../UPDATE.md), sección "Videos de YouTube".

## Reglas

- Nunca se inventa ni se completa un id de YouTube, ni vistas, ni "me gusta", ni suscriptores.
- Los suscriptores nunca le ganan a una diferencia real de vistas y "me gusta": solo desempatan (decisión 0017).
- `verificado` es la fecha en que se vio el video en un resultado de búsqueda. Un candidato sin esa fecha hace fallar la validación de la acción.
- Mejor ninguno que uno dudoso.

## Términos del diccionario

Desde el 18/12/2026 los términos del diccionario también llevan videos: hasta 2 por término, mostrados como enlace en la ventana del término (no insertados). Candidatos en `data/videos_candidatos.json` → `terminos`; la misma acción y el mismo criterio los elige. Como son enlaces, un video que no se deja insertar (401) sirve igual: solo se saca si está borrado o es privado. Detalle en [diccionario.md](diccionario.md) y en la decisión [0018](../decisiones/0018-diccionario-de-ia-completo.md).

## Estado de los datos (17/12/2026)

Las 421 lecciones tienen sus videos elegidos con la API (`elegidos_con: api`), al 17/12/2026.

## Registro de estado

- 16/12/2026: videos embebidos, candidatos y elección por vistas y "me gusta". Hecha.
- 17/12/2026: la API de YouTube funciona; la elección marca `elegidos_con: api`. Arreglo de la fecha `verificado` al elegir (1.31.2).
- 17/12/2026: `tools/validar.py` también revisa el idioma de los candidatos, para que un candidato que no sea en español o inglés frene antes de subir (1.33.3).
- 17/12/2026: los suscriptores del canal desempatan entre videos con puntaje casi igual (decisión 0017, 1.40.1). Se miden con `channels.list` y quedan en `suscriptores`. Los videos ya elegidos no se vuelven a elegir; desde el domingo la revisión semanal les suma la cifra sin cambiar el orden. Hecha.
- 18/12/2026: también elige y revisa los videos de los términos del diccionario (hasta 2, como enlace; decisión 0018, 1.42.0).
