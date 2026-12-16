# Automatizaciones de Learn

Todo lo que se actualiza solo, cuándo corre, qué hace y dónde queda registrado. Los horarios son de Argentina (UTC-3). Última revisión: 16/12/2026.

| Qué | Cuándo | Quién la corre |
|---|---|---|
| Actualización diaria | Todos los días a las 00:00 | Rutina de Claude "Actualización diaria de Learn" |
| Revisión y elección de videos | Domingos a las 2:00, al sumar candidatos, o a mano | Acción de GitHub "Videos" |
| Verificación semanal de videos | Domingos a las 3:00 | Rutina de Claude "Verificar videos de Learn" |
| Publicación de la web | Con cada cambio en `main` | GitHub Pages |

## 1. Actualización diaria (00:00)

- **Qué hace:** sigue [UPDATE.md](UPDATE.md) al pie de la letra: busca novedades de IA, escribe la lección del día (temario o novedad), suma sus videos candidatos, agrega términos al diccionario, marca el progreso, sube la versión, valida con `tools/validar.py` y sube a `main`.
- **Qué registra:** `data/novedades.json`, la lección nueva en `data/lecciones/` y `data/indice.json`, `data/diccionario.json`, `data/progreso.json`, `data/videos_candidatos.json` y una entrada nueva en [CHANGELOG.md](CHANGELOG.md).
- **Avisos:** escribe en el chat de Claude Duet solo si algo falla.
- Hasta el 16/12/2026 corría tres veces por día (6, 12 y 17 hs).

## 2. Acción de GitHub "Videos"

Archivo: [`.github/workflows/videos.yml`](.github/workflows/videos.yml). Corre en los servidores de GitHub, sin gastar tokens.

- **Domingos a las 2:00** (05:00 UTC): `python3 tools/verificar_videos.py` comprueba cada video con el oEmbed de YouTube. Si anda, se queda el mismo. Si está borrado, privado o no se deja insertar, lo saca y pone el mejor candidato de reserva. Además vuelve a medir vistas y "me gusta".
- **Cuando cambia `data/videos_candidatos.json` en `main`, o a mano** (pestaña Actions, "Run workflow"): `--elegir`, que para cada lección que todavía no se eligió por cifras compara sus candidatos y deja los 3 mejores por vistas y "me gusta" (el criterio está en UPDATE.md, sección Videos de YouTube).
- **Qué registra:** los videos de cada lección (con `vistas`, `me_gusta` y `medido`), `descartados` en `data/videos_candidatos.json`, y `data/videos_rotos.json` con la fecha, los rotos, los reemplazos, lo que necesita búsqueda nueva y lo que no se pudo comprobar (eso no se toca). Hace un commit "Videos: revisión automática FECHA" solo si cambió algo.
- **Para cifras confiables:** el secreto `YOUTUBE_API_KEY` del repositorio. Sin él, las lee de la página del video cuando puede; nunca inventa una cifra.

## 3. Verificación semanal de videos (domingos 3:00)

- **Qué hace:** lee `data/videos_rotos.json` que dejó la acción una hora antes. Para cada lección en `necesitan_busqueda`, busca de 4 a 6 candidatos nuevos y verificados y los suma a `data/videos_candidatos.json`; al subirlos, la acción "Videos" elige el mejor por vistas y "me gusta".
- **Qué registra:** los candidatos nuevos y una entrada en CHANGELOG.md si cambió algo.
- **Avisos:** escribe en el chat solo si hubo cambios o fallas.

## 4. Publicación (GitHub Pages)

Cada cambio en `main` se publica solo en la web. Pendiente de Jorge: poner `main` como rama por defecto del repositorio.
