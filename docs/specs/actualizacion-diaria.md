# Actualización diaria

- **Estado:** Hecha (corre con una limitación)
- **Desde:** 16/12/2026 · **Última revisión:** 18/12/2026
- **Decisiones:** [0003](../decisiones/0003-actualizacion-diaria-00.md), [0004](../decisiones/0004-pausa-de-subidas.md), [0005](../decisiones/0005-rutina-avisa-sesion-ejecuta.md), [0018](../decisiones/0018-diccionario-de-ia-completo.md)

## Qué hace

Todos los días a las 00:00 (Argentina): suma las novedades de IA del día, publica una lección (la próxima del temario o un tema nuevo salido de las noticias), busca palabras y herramientas nuevas de IA y las suma completas al diccionario (más candidatos de videos para la próxima tanda de palabras, ver [diccionario.md](diccionario.md)), suma de 4 a 6 videos candidatos, marca el progreso, sube la versión, anota el CHANGELOG, valida y sube a `main`.

El paso a paso completo y las reglas de contenido están en [UPDATE.md](../../UPDATE.md). Esta spec no los repite.

## Cómo corre hoy

- Una rutina programada de Claude deja a las 00:00 el aviso "Learn: hora de la actualización diaria" en el chat.
- La sesión de Claude que lleva el proyecto hace la actualización y la sube.
- **Limitación:** si el proyecto pasa a otra IA o cuenta, nada la dispara. Hay que hacerla a mano siguiendo UPDATE.md.

## Qué registra

`data/noticias.json`, la lección nueva en `data/lecciones/` y su entrada en `data/lecciones/indice.json`, `data/diccionario.json`, `data/diccionario_pendientes.json`, `data/diccionario_usos.json`, `docs/diccionario-estado.md`, `data/progreso.json`, `data/videos_candidatos.json` y una entrada en CHANGELOG.md.

## Registro de estado

- 16/12/2026: pasa de tres corridas por día a una, a las 00:00. Hecha.
- 17/12/2026: la rutina no puede subir a `main`; pasa a solo avisar y la sesión del proyecto hace la actualización.
- 18/12/2026: suma el paso fijo del diccionario de IA completo (decisión [0018](../decisiones/0018-diccionario-de-ia-completo.md)).
