# 0017 · Los suscriptores del canal solo desempatan entre videos parecidos

- **Fecha:** 17/12/2026
- **Estado:** Vigente (amplía la [0002](0002-videos-embebidos.md))

**Contexto.** El responsable de Learn pidió que los videos de YouTube no se elijan solo por vistas y "me gusta", sino también por la cantidad de seguidores del canal. Se le planteó el riesgo: los suscriptores dicen cuán grande es el canal, no cuán buena es la clase, y si pesan mucho ganan los canales masivos y generalistas por encima de canales chicos pero muy buenos (universidades, expertos que hablan en español). Respondió: "desempate mejor".

**Decisión.** Vistas y "me gusta" siguen siendo la base (el puntaje de la 0002). Los suscriptores del canal solo desempatan: dentro del mismo idioma, un video pasa adelante de otro por tener un canal con más suscriptores solo si su puntaje es al menos el **97 %** del puntaje del otro (`DESEMPATE = 0.97` en `tools/verificar_videos.py`). Nunca pasa adelante de uno al que le lleva más del 3 % de puntaje. La preferencia por el español queda igual y va primero.

**Por qué 97 %.** El puntaje crece con el logaritmo de las vistas, así que un 3 % ya es un margen chico: con 100.000 vistas equivale a unas 1,4 veces más o menos vistas, o a medio punto de diferencia en la proporción de "me gusta". Ahí los dos videos están prácticamente empatados y el tamaño del canal sirve como señal extra. Más allá de eso manda lo que la gente hizo con ese video en particular.

**Canales que ocultan la cifra.** YouTube deja ocultar los suscriptores (`hiddenSubscriberCount`). Si alguno de los dos canales los oculta, o no se pudo leer la cifra, no hay desempate y queda el orden por puntaje: no se castiga al canal ni se inventa un número.

**Cómo se mide.** Con la API de datos de YouTube (secreto `YOUTUBE_API_KEY`): `videos.list` con `snippet` da el canal de cada video y `channels.list` con `statistics` da sus suscriptores, de a 50 por pedido (1 unidad de cuota cada uno). Sin la API no se miden suscriptores. Cada video guarda la cifra en `suscriptores`.

**Alternativas descartadas.** Sumar los suscriptores al puntaje con un peso fijo (aunque sea chico, empuja siempre a los canales grandes); filtrar por un mínimo de suscriptores (deja afuera canales chicos y buenos).

**Alcance.** Vale para las lecciones que se elijan desde ahora. Los videos ya elegidos no se vuelven a elegir: la acción "Videos" solo elige lecciones que nunca se eligieron. Ver [specs/videos.md](../specs/videos.md).
