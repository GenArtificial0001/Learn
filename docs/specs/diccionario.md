# Diccionario de IA

- **Estado:** En curso (la estructura está hecha; los videos y los términos nuevos se suman por tandas)
- **Desde:** 15/12/2026 · **Última revisión:** 18/12/2026
- **Decisiones:** [0001](../decisiones/0001-nunca-solo-el-titulo.md), [0018](../decisiones/0018-diccionario-de-ia-completo.md)

## Objetivo

Un **diccionario de IA completo**: todas las palabras, conceptos, modelos, herramientas y empresas de IA que aparecen en Learn o en las noticias, cada uno desarrollado completo y didáctico, con fuentes, con enlaces a las lecciones donde se usa y con 1 o 2 videos de YouTube elegidos con el mismo criterio que los de las lecciones. Lo pidió el responsable de Learn el 18/12/2026.

## Qué hace la web

- En lecciones y novedades, cada palabra del diccionario se marca sola y, al tocarla, abre una ventana con la explicación sin salir de la página.
- La búsqueda de las palabras (`buscarTerminos()` en app.js) va por la primera letra y los largos de las variantes que empiezan con ella: en cada lugar del texto prueba de la variante más larga a la más corta, y solo si no tiene letra, número ni `_` pegados antes o después. Da lo mismo que la expresión regular única que se usaba hasta la 2.23.10, que con más de 20.000 variantes tardaba decenas de segundos en marcar Novedades. La expresión regular queda solo para textos con letras que cambian de largo al pasar a minúscula.
- La página `#/diccionario` tiene búsqueda (sin importar tildes ni mayúsculas, en español o en inglés), filtro por **tipo** (concepto, modelo, herramienta, empresa u organización) y filtro por **tema** (`categoria`).
- La ventana de cada término muestra: nombre, nombre en inglés, tema, tipo, estado (si no está activo, con la nota y el botón al término que lo reemplaza), definición corta, visuales, explicación, analogía, relacionados, **videos como enlace** (título, canal, vistas e idioma), **"Aparece en estas lecciones"** (hasta 8, primero las del temario) y la fecha de la última revisión.

## Datos

`data/diccionario.json` (sangría de 1 espacio, sin salto final). Además de los campos de siempre (ver [UPDATE.md](../../UPDATE.md), sección 3):

| Campo | Para qué | Valores |
|---|---|---|
| `tipo` | Buscar y filtrar | `concepto` (si falta, es esto), `modelo`, `herramienta`, `empresa` (también organizaciones) |
| `estado` | Saber si sigue vigente | `activo` (si falta, es esto), `renombrado`, `discontinuado` |
| `estado_nota` | Qué pasó, cuándo y según qué fuente | Obligatorio si el estado no es `activo` |
| `reemplazo` | El término que lo reemplaza | id existente (por ejemplo `autogen` → `microsoft-agent-framework`) |
| `revisado` | Última vez que se comprobó contra sus fuentes | `AAAA-MM-DD`; obligatorio en modelos, herramientas y empresas nuevas |
| `videos` | 1 o 2 videos de YouTube, como enlace | Mismo formato que en las lecciones; los elige la acción "Videos" |
| `videos_elegidos`, `elegidos_con` | Marca de que ya se eligieron por cifras | Los pone `tools/verificar_videos.py` |

Archivos que acompañan:

- `data/diccionario_usos.json`: en qué lecciones aparece cada término (total y hasta 8 ids). Lo genera `python3 tools/diccionario_usos.py` con la misma regla de marcado de la web (la forma más larga gana). Se regenera cada vez que cambian lecciones o términos.
- `data/diccionario_pendientes.json`: la cola de palabras y herramientas detectadas que todavía no se desarrollaron (`termino`, `alias`, `tipo`, `motivo`, `detectado`). El validador avisa si una ya está en el diccionario con otro nombre.
- `data/videos_candidatos.json` → `terminos` (candidatos de cada término) y `descartados_terminos`.
- `docs/diccionario-estado.md`: **listado alfabético, palabra por palabra**, con tipo, estado, desarrollo, tabla de tecnologías, videos, fecha de revisión, en cuántas lecciones aparece y qué le falta; además la próxima tanda de videos y la cola de pendientes. Lo genera `python3 tools/diccionario_estado.py` y se regenera después de **cada** tanda. Es lo primero que hay que leer para retomar.

## Criterios

1. **Criterio de entrada** (pedido del 18/12/2026). Una herramienta, librería o producto entra solo si tiene uso real: repositorio activo, una empresa u organización detrás, o presencia en varias fuentes serias. Un concepto entra si aparece en papers, documentación o noticias serias. No entran palabras comunes que no son de IA.
2. **Sin duplicados.** Antes de agregar, buscar el nombre, las siglas, el nombre en inglés, los nombres viejos y los alias (por ejemplo AutoGen → AG2 y Microsoft Agent Framework) en `variantes` de todos los términos. El validador compara sin tildes ni signos y rechaza una forma que ya pertenece a otro término.
3. **Completo y con fuentes** (regla "nunca solo el título"). Cada término nuevo lleva definición corta, explicación de varios párrafos para alguien que nunca lo vio, analogía, al menos un visual y las fuentes en el `pie`. Modelos, herramientas y empresas llevan además `tipo` y `revisado`.
4. **Herramientas: tabla "Tecnologías utilizadas"** (pedido del 18/12/2026), con columnas `Qué` y `Tecnología` (lenguaje, librerías base, modelos o proveedores, protocolos, observabilidad, licencia), con versión y fecha en el pie. El validador la exige en toda herramienta con `revisado`.
5. **Estado y fecha.** Si una herramienta se renombra o se discontinúa, no se borra: se marca `renombrado` o `discontinuado`, con `estado_nota` y `reemplazo`.
6. **Nombres que son palabras comunes.** Como la web marca el `termino` y sus `variantes` en todo el texto, un nombre que también es una palabra del español (Llama, Cursor, Phi) entra con un `termino` y variantes que no se confundan ("Meta Llama", "Llama 3", "editor Cursor"). Lo mismo para siglas como DoS, que marcaba cada "dos".

## Videos de YouTube por término

Mismo criterio que las lecciones ([videos.md](videos.md), decisiones [0002](../decisiones/0002-videos-embebidos.md) y [0017](../decisiones/0017-suscriptores-solo-desempatan.md)), con tres diferencias:

- **Hasta 2 videos** por término (de 4 a 6 candidatos).
- Se muestran **como enlace**, no insertados: un video que el dueño no deja insertar (oEmbed 401) igual sirve. Solo se saca si está borrado o es privado.
- Los candidatos se copian **solo de resultados reales de una búsqueda** limitada a youtube.com, con el título y la URL tal como salen. Nunca se arma un id a mano. Preferir canal oficial o reconocido y español.

Al subir candidatos, la acción "Videos" los comprueba, mide vistas y "me gusta" (los suscriptores solo desempatan) y deja los 2 mejores en el término. Los domingos revisa que sigan andando.

**Tandas para las palabras que ya estaban** (2.223 al 18/12/2026): cada actualización diaria busca candidatos para la próxima tanda del listado (`docs/diccionario-estado.md` → "Próxima tanda de videos": los más usados en lecciones primero), hasta cubrir todas. El reporte de cada corrida dice cuántas palabras tienen enlaces y cuántas faltan.

## Paso diario

Está en [UPDATE.md](../../UPDATE.md), sección 3. En resumen: buscar palabras y herramientas nuevas en las noticias del día y en las fuentes que publican primero, sumar a la cola lo detectado, desarrollar completos los más importantes, sumar candidatos de videos para la próxima tanda, regenerar `diccionario_usos.json` y el listado, validar y subir.

## Preguntas abiertas

Ninguna.

## Registro de estado

- 15/12/2026: diccionario con marcado automático en lecciones y novedades. Hecha.
- 18/12/2026: AG2 y BeeAI con la tabla "Tecnologías utilizadas" (1.41.1).
- 18/12/2026: pasa a **en curso**: objetivo de diccionario completo, tipo, estado, fecha de revisión, lecciones donde aparece, videos por término, cola de pendientes y listado alfabético (1.42.0).
- 01/01/2027: búsqueda de palabras rápida, sin la expresión regular única (2.24.0).
