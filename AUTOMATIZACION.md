# Automatizaciones de Learn

Todo lo que se actualiza solo, cuándo corre, qué hace y dónde queda registrado. Los horarios son de Argentina (UTC-3). Última revisión: 17/12/2026. Para retomar el proyecto desde cero, empezá por [STATUS.md](STATUS.md).

| Qué | Cuándo | Quién la corre |
|---|---|---|
| Actualización diaria | Todos los días a las 00:00 | La rutina de Claude avisa; la hace la sesión de Claude que lleva el proyecto (o a mano) |
| Revisión y elección de videos | Domingos a las 2:00, al sumar candidatos, o a mano | Acción de GitHub "Videos" |
| Medición de las charlas de Novedades | Al cambiar `data/charlas.json`, domingos a las 2:00, o a mano | Acción de GitHub "Videos" (`tools/medir_charlas.py`) |
| Revisión de precios y dólar | Domingos a las 2:00, o a mano | Acción de GitHub "Videos" |
| Verificación semanal de videos | Domingos a las 3:00 | Rutina de Claude "Verificar videos de Learn" |
| Publicación de la web | Con cada cambio en `main` | GitHub Pages (desde la rama) o la acción "Publicar" cuando Pages pase a GitHub Actions |

## 1. Actualización diaria (00:00)

- **Qué hace:** sigue [UPDATE.md](UPDATE.md) al pie de la letra: busca novedades de IA, escribe la lección del día (temario o novedad), suma sus videos candidatos, busca palabras y herramientas nuevas de IA y las suma completas al diccionario (con candidatos de videos para la próxima tanda de palabras), marca el progreso, sube la versión, valida con `tools/validar.py` y sube a `main`.
- **Qué registra:** `data/novedades.json`, la lección nueva en `data/lecciones/` y `data/indice.json`, `data/diccionario.json`, `data/progreso.json`, `data/videos_candidatos.json` y una entrada nueva en [CHANGELOG.md](CHANGELOG.md).
- **Avisos:** escribe en el chat de Claude Duet solo si algo falla.
- **Cómo corre desde el 17/12/2026:** la rutina programada no tiene permiso para subir a este repositorio, así que a las 00:00 solo deja el aviso "Learn: hora de la actualización diaria" en el chat, y la sesión de Claude que lleva el proyecto hace la actualización completa y la sube. **Si el proyecto pasa a otra IA o a otra cuenta, esto no corre solo**: hay que hacerlo a mano siguiendo UPDATE.md.
- **Candado contra el trabajo doble (23/12/2026):** antes de empezar, cada IA lee y marca [status/tareas-programadas.json](status/tareas-programadas.json) como dice UPDATE.md, sección 0; si la tarea de hoy ya está hecha o en curso, no la repite.
- Hasta el 16/12/2026 corría tres veces por día (6, 12 y 17 hs).

## 2. Acción de GitHub "Videos"

Archivo: [`.github/workflows/videos.yml`](.github/workflows/videos.yml). Corre en los servidores de GitHub, sin gastar tokens.

- **Domingos a las 2:00** (05:00 UTC): `python3 tools/verificar_videos.py` comprueba cada video con el oEmbed de YouTube. Si anda, se queda el mismo. Si está borrado, privado o no se deja insertar, lo saca y pone el mejor candidato de reserva. Además vuelve a medir vistas, "me gusta" y los suscriptores del canal.
- **Cuando cambia `data/videos_candidatos.json` en `main`, o a mano** (pestaña Actions, "Run workflow"): `--elegir`, que para cada lección que todavía no se eligió por cifras compara sus candidatos y deja los 3 mejores por vistas y "me gusta", con los suscriptores del canal solo como desempate (el criterio está en UPDATE.md, sección Videos de YouTube). Desde el 18/12/2026 hace lo mismo con los **términos del diccionario** (`terminos` en los candidatos): deja los 2 mejores en `data/diccionario.json`, como enlace; un video que no se deja insertar sirve igual, y solo se saca si está borrado o es privado.
- **Qué registra:** los videos de cada lección y de cada término (con `vistas`, `me_gusta`, `suscriptores` y `medido`), `descartados` en `data/videos_candidatos.json`, y `data/videos_rotos.json` con la fecha, los rotos, los reemplazos, lo que necesita búsqueda nueva y lo que no se pudo comprobar (eso no se toca). Hace un commit "Videos: revisión automática FECHA" solo si cambió algo.
- **Para cifras confiables:** el secreto `YOUTUBE_API_KEY` del repositorio. Sin él, las lee de la página del video cuando puede; nunca inventa una cifra.

- **Domingos, misma corrida: precios y dólar.** `python3 tools/actualizar_precios.py` trae el dólar oficial vendedor de DolarApi y entra a la página oficial de cada programa con precio: si el monto sigue publicado, actualiza la fecha de consulta; si no aparece, lo marca "a revisar". Nunca cambia un monto solo. Registra en `data/carreras.json` y `data/precios_revision.json`.

## 3. Verificación semanal de videos (domingos 3:00)

- **Qué hace:** lee `data/videos_rotos.json` que dejó la acción una hora antes. Para cada lección en `necesitan_busqueda` (y cada término en `terminos_necesitan_busqueda`), busca de 4 a 6 candidatos nuevos y verificados y los suma a `data/videos_candidatos.json`; al subirlos, la acción "Videos" elige el mejor por vistas y "me gusta".
- **Qué registra:** los candidatos nuevos y una entrada en CHANGELOG.md si cambió algo.
- **Avisos:** escribe en el chat solo si hubo cambios o fallas.
- Ojo: corre como rutina de Claude, con el mismo límite que la diaria (no puede subir a `main` por sí sola). Si hace falta, la búsqueda de candidatos nuevos se hace a mano.

## 4. Publicación (GitHub Pages)

Cada cambio en `main` se publica solo en la web. Pendiente de Jorge: poner `main` como rama por defecto del repositorio.

Desde la 1.43.0 hay además una acción **"Publicar"** (`.github/workflows/publicar.yml`), para el asistente de IA: baja `main`, pone la clave del secreto `GEMINI_API_KEY` en la copia que se publica (`tools/asistente_clave.py`) y la sube a Pages. Solo publica si en Settings → Pages la fuente es **GitHub Actions**; mientras siga en "Deploy from a branch", deja un aviso y no hace nada, y la web se sigue publicando desde la rama como antes. Corre sola con cada subida a `main`, también cuando termina la acción "Videos" (sus subidas, hechas con el token de GitHub, no disparan otras acciones), y a mano (Run workflow). Si alguna vez una acción nueva sube a `main` con el token de GitHub, hay que sumarla a `workflow_run` en `publicar.yml`, o sus cambios no se publican hasta la próxima subida. Ver [docs/specs/asistente.md](docs/specs/asistente.md).
