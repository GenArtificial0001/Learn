# Estado de Learn

Este archivo es para retomar el proyecto sin contexto previo, sea una persona o una IA. Dice qué es Learn, cómo está hoy, qué se decidió y por qué, qué falta decidir y qué sigue. Se actualiza con cada subida a `main`, igual que [CHANGELOG.md](CHANGELOG.md).

**Última actualización:** 17/12/2026 07:45 (Argentina) · versión 1.33.6

## Cómo retomar (leé esto primero)

Esta sección se actualiza al terminar cada paso, aunque sea chico, y se sube a `main` en el momento.

**Último commit de trabajo:** el de la 1.33.6 (barra: "Dinero ahorrado: $X de $total" y un solo redondeo para el % y el dinero). Antes: `96661ca`, `823a427` (1.33.5). Confirmalo con `git log --oneline -3`.

**Si es tu primera vez acá:** leé [AGENTS.md](AGENTS.md) antes de tocar nada.

**Qué se estaba haciendo y en qué paso exacto:**
- **Certificación: alcance aprobado** ("Avanza con todo") y **sin límite de tiempo** en los exámenes. Se está armando. Hecho: `tools/cursos.py` (lista los 31 cursos y cuáles están completos: 25) y los bancos de 15 preguntas integradoras de los 25 cursos completos, todavía fuera del repo. Falta: copiarlos a `data/examenes/<curso>.json` con su validación, la sección Certificación (exámenes de módulo y final), el PDF prototipo, la página Verificar, la decisión 0013 y las specs. Si retomás y `data/examenes/` no existe, los bancos se perdieron: hay que escribirlos de nuevo (15 preguntas por curso, cada una combina al menos 2 lecciones de módulos distintos).
- Los módulos de programas van por **C-2103** (Microsoft AI-103, módulo 3). El próximo es **C-2104**. Quedan 39, listados en `tools/pendientes_programas.txt` (el primero de la lista es el próximo).
- La acción "Videos" ya eligió por vistas y "me gusta" los videos de las 421 lecciones (commit `b98aa52`).
- No hay ningún archivo a medio editar: todo lo hecho está subido.

**Siguiente paso concreto:**
1. Terminar la Certificación con el alcance de la spec [certificacion](docs/specs/certificacion.md).
2. Después, seguir los módulos: `python3 tools/modulos/armar_entrada.py`, escribir de C-2104 en adelante siguiendo `tools/modulos/PROMPT_C.md` y `tools/modulos/AGREGADO.md`, integrar con `python3 tools/modulos/integrar.py C-2104 ...` y cerrar la tanda (CHANGELOG, `?v=`, `paginas.py`, `validar.py`, subir). Detalle en [tools/modulos/LEEME.md](tools/modulos/LEEME.md) y [docs/specs/modulos-programas.md](docs/specs/modulos-programas.md).

**Comandos que vas a usar:**

```
git pull origin main
python3 tools/validar.py                 # tiene que terminar en "OK: datos válidos"
python3 tools/paginas.py                 # después de tocar index.html o el ?v=
python3 tools/verificar_videos.py --elegir          # elige los 3 mejores videos por vistas y "me gusta"
python3 tools/verificar_videos.py --solo C-2104,C-2105   # solo esas lecciones (ids separados por coma)
python3 tools/verificar_videos.py --sin-red         # solo revisa formato, sin conectarse
python3 tools/verificar_videos.py --diagnostico ID_DE_YOUTUBE   # muestra qué ve de un video
python3 tools/actualizar_precios.py      # dólar oficial y precios de los programas
```

`verificar_videos.py` y `actualizar_precios.py` necesitan salida libre a internet. Si tu entorno la bloquea, no pasa nada: la acción de GitHub "Videos" los corre sola (domingos y cada vez que cambia `data/videos_candidatos.json`). La clave `YOUTUBE_API_KEY` está cargada como secreto del repositorio y funciona.

**Qué dependía de la sesión de Claude que trabajó hasta acá y deja de andar si cambiás de IA:**
- **Actualización diaria de las 00:00.** Hoy la rutina programada no puede subir a `main`: solo deja un aviso en el chat a las 00:00, y la sesión de Claude que lleva el proyecto hace la actualización completa. Si cambiás de IA, nadie la hace: hay que hacerla a mano (o con la otra IA) siguiendo [UPDATE.md](UPDATE.md) paso a paso.
- **Búsqueda de videos para lecciones nuevas.** La acción de GitHub elige y revisa, pero los candidatos los busca quien escribe la lección (UPDATE.md, sección Videos de YouTube). Nunca inventes un id de YouTube, vistas ni "me gusta".
- **La pausa de subidas**: no subas a `main` entre las 23:45 y las 00:30 (Argentina), para no chocar con la actualización diaria.
- Lo que corre en GitHub (acción "Videos", revisión de precios, GitHub Pages) sigue funcionando igual con cualquier IA.

## Qué es Learn

Una web estática (GitHub Pages, rama `main`) para aprender inteligencia artificial en español rioplatense. No tiene servidor, cuentas ni base de datos: el avance de cada persona (lecciones estudiadas, resultados de los cuestionarios) se guarda solo en su navegador.

Para entender el código y los datos, leé en este orden:

1. [README.md](README.md): cómo está armada la web y cómo verla en tu computadora.
2. [UPDATE.md](UPDATE.md): la guía de la actualización diaria y las reglas de contenido que no se rompen.
3. [AUTOMATIZACION.md](AUTOMATIZACION.md): qué corre solo, cuándo y dónde queda registrado.
4. [CHANGELOG.md](CHANGELOG.md): qué cambió en cada versión.

Antes de subir cualquier cambio: `python3 tools/validar.py` tiene que terminar en "OK: datos válidos". Si cambiaste `index.html` o el `?v=` de los archivos, corré antes `python3 tools/paginas.py`.

## Estado actual

| Qué | Cuánto |
|---|---|
| Lecciones publicadas | 421 |
| Temario (L-) | 109 de 109, completo |
| Práctica "Aprendé a usar" (P-) | 66 |
| Carrera de AI Engineer (E-) | 40 |
| Módulos de programas (C-) | 202 publicados, 39 pendientes |
| Temas nuevos salidos de noticias (N-) | 4 |
| Novedades | 54 |
| Términos del diccionario | 1.904 |
| Lecciones con videos elegidos por vistas y "me gusta" | todas |
| Preguntas de cuestionario | 2.232, una tanda por lección |

**Pendiente con números**

- 39 módulos de programas sin lección. La lista exacta está en [`tools/pendientes_programas.txt`](tools/pendientes_programas.txt), que solo se achica. Faltan C-2104 en adelante: Microsoft AI-103 (último módulo), Google Cloud PMLE, IBM AI Engineering, DeepLearning.AI, Hugging Face y Anthropic Academy. Se escriben en tandas de 16, con el mismo formato y detalle que las anteriores.
- Certificación de Learn: alcance aprobado, en construcción (ver "Cómo retomar").

## Decisiones y specs

- Reglas, restricciones y convenciones: [AGENTS.md](AGENTS.md).
- Por qué las cosas son como son (contenido, horarios, contador, Certificación, empresa emisora): [docs/decisiones/](docs/decisiones/).
- Cómo funciona cada parte y en qué estado está: [docs/specs/](docs/specs/).

## Preguntas abiertas

1. **Cómo figura la firma** en la Certificación (nombre y título profesional): lo define el firmante.

## Próximos pasos

1. Terminar la Certificación: exámenes de módulo, exámenes finales, PDF prototipo con código y la página Verificar.
2. Seguir con los 39 módulos pendientes desde C-2104, en tandas validadas y anotadas en el CHANGELOG.
3. Mantener la actualización diaria de las 00:00 (a mano si cambiás de IA, ver "Cómo retomar") y la pausa de subidas.
