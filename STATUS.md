# Estado de Learn

Este archivo es para retomar el proyecto sin contexto previo, sea una persona o una IA. Dice qué es Learn, cómo está hoy, qué se decidió y por qué, qué falta decidir y qué sigue. Se actualiza con cada subida a `main`, igual que [CHANGELOG.md](CHANGELOG.md).

**Última actualización:** 19/12/2026 11:00 (Argentina) · versión 1.57.0

## Cómo retomar (leé esto primero)

Esta sección se actualiza al terminar cada paso, aunque sea chico, y se sube a `main` en el momento.

**Último commit de trabajo:** el de la 1.57.0 (19/12: 02 Maestrías con 12 maestrías nuevas, pp 50 a 61, 56 lecciones C-5001 a C-6104, examen final de cada una y 226 términos). Antes: el de la 1.56.0 (19/12: el Temario pasa a ser Grado Learn, el programa de Learn de Universitario; campo `de` en los módulos de temario.json; ver docs/specs/escalones.md). Antes: el de la 1.55.0 (19/12: Universitario, Hitotsubashi (pp 95), UBA Lic. en Ciencias de Datos (96) y UTN Lic. en IA (97)). Antes: el de la 1.54.0 (19/12: programa síntesis de Learn por escalón, campos `sintesis` y `de`, pp 170 a 176; ver docs/specs/escalones.md). Antes: el de la 1.53.0 (19/12: 01 Doctorado con 12 doctorados, pp 38 a 49, y 5 lecciones nuevas de investigación C-3804, C-3805, C-3806, C-4003 y C-4302). Antes: el de la 1.52.1 (19/12: el asistente responde con la página que estás viendo cuando decís "esta carrera"). Antes: el de la 1.52.0 (19/12: Universitario, Edinburgh BSc AI (pp 93) y JKU Linz BSc AI (pp 94)). Antes: el de la 1.51.0 (19/12: el asistente conoce todo Learn: escalones, programas, materias, carreras propias, Aprendé a usar, Temario y Novedades, ver [docs/specs/asistente.md](docs/specs/asistente.md)). Antes: el de la 1.50.0 (19/12: Universitario, primeras 3 carreras de grado: CMU BS in AI (pp 90), MIT 6-4 (pp 91) y Clase de IA de Tsinghua (pp 92), con materias en formato desarrollo + estudialo y examen final cada una). Antes: el de la 1.49.0 (19/12: Ciclo básico común y Carrera de Ciencia de Datos en Estudiá en Learn, `data/escuela.json`, spec [docs/specs/escuela.md](docs/specs/escuela.md)). Antes: el de la 1.48.0 (19/12: campo `lineas` con las líneas de investigación, ver docs/specs/escalones.md). Antes: el de la 1.47.2 (19/12: la página de lección ya no se desborda de costado en el celular). Antes: el de la 1.47.1 (19/12: letra del código en el celular, `text-size-adjust` y tamaños para pantallas de 640 px o menos). Antes: el de la 1.47.0 (19/12: materias con `desarrollo` + `estudialo` + `area`, decisión [0021](docs/decisiones/0021-materias-con-estudialo.md); formato en docs/specs/escalones.md, sección "Materias de carreras largas"). Antes: el de la 1.46.1 (19/12: campo `pp` con número fijo por rangos de escalón y campo `admision` en la ficha; ver "Ficha de un programa" en docs/specs/escalones.md). Antes: el de la 1.46.0 (19/12: menú por grupos y Elegí dónde estudiar en 7 escalones, cada uno con carpeta, página y submenú; spec [docs/specs/escalones.md](docs/specs/escalones.md), decisión [0020](docs/decisiones/0020-menu-por-escalones.md)). Antes: el de la actualización diaria del 19/12 (1.45.1: lección N-006 sobre modelos de decisión, 6 novedades, 7 términos nuevos completos y 9 completados; la búsqueda no devolvió videos de YouTube, así que la tanda de videos del diccionario sigue igual). Antes: el de la 1.45.0 (18/12: ORT Argentina, Analista de Sistemas + IA & Data Science, programa 37, 30 lecciones C-3701 a C-3730, examen final y 145 términos). Antes: el de la 1.44.0 (18/12: Carrera de Data Scientist de Coderhouse, programa 36, 46 lecciones C-3601 a C-3646, examen final y 219 términos). Antes: el que activa el asistente en STATUS y la spec (18/12: clave cargada por el responsable, Publicar corrido y probado con Gemini en vivo). Antes: el de Publicar con workflow_run. Antes: el de la 1.43.1 (18/12: arreglo de la caja de texto del asistente). Antes: el de la 1.43.0 (18/12: asistente de IA flotante "Preguntale a Learn", spec [docs/specs/asistente.md](docs/specs/asistente.md), decisión [0019](docs/decisiones/0019-asistente-gemini-gratis.md)). Antes: el de la 1.42.0 (18/12: diccionario de IA completo: paso diario del diccionario, 22 términos nuevos, tipo y estado por término, lecciones donde aparece cada término, primeros candidatos de videos por término y listado por palabra). Antes: el de la 1.41.1 (18/12: AG2 y BeeAI en el diccionario, con la tabla "Tecnologías utilizadas"; LangGraph y CrewAI también la suman). Antes: el de la 1.41.0 (18/12: acierto en verde neón y sonido de acierto y error en los cuestionarios, spec [docs/specs/respuestas-y-sonido.md](docs/specs/respuestas-y-sonido.md)). Antes: el de la actualización diaria del 18/12 (1.40.2: lección N-005 sobre voz full-duplex, 6 novedades y 9 términos). Antes: el de la 1.40.1 (suscriptores del canal como desempate al elegir videos, decisión [0017](docs/decisiones/0017-suscriptores-solo-desempatan.md)). Confirmalo con `git log --oneline -3`.

**Si es tu primera vez acá:** leé [AGENTS.md](AGENTS.md) antes de tocar nada.

**Qué se estaba haciendo y en qué paso exacto:**
- **03. Posgrados: en curso (1.58.0).** Entraron 6 posgrados con pp 71 a 76 (Harvard Extension, Columbia, UW, ETH, NUS-ISS, FIUBA CEIA), con materias en formato desarrollo + estudialo (decisión 0021) y examen final, salvo UW (falta su banco). Siguen: Stanford (pp 70, 23 materias, lecciones propias C-7015 a C-7017 y C-7021), ITBA (pp 77, lección C-7709), el examen de UW y el Posgrado Learn (síntesis, pp 172). Ver docs/specs/escalones.md, Pendiente.
- **02. Maestrías: hecho (1.57.0); sigue la síntesis "Maestría Learn" (pp 171), con elevator pitch que pidió el responsable.** 12 maestrías nuevas (pp 50 a 61), elegidas con el ranking QS 2026 de Data Science e IA y CSRankings 2026 (el responsable pidió "buscar en todo el mundo" los mejores, sin país principal): MIT Sloan MBAn (50), Stanford MS CS con IA (51), CMU MS in Machine Learning (52), NUS MComp in AI (53), NTU MSc in AI (54), Berkeley MIDS (55), Cambridge MPhil MLMI (56), Tsinghua Master in Advanced Computing (57), ETH MSc Data Science (58), Imperial MSc AI (59), UBA Maestría en Explotación de Datos (60) y Wharton MBA con mayor en IA (61). Cada bloque del plan oficial tiene lección propia (C-5001 a C-6104) y cada maestría su examen final de 15 preguntas. NUS, NTU, Tsinghua, ETH e Imperial publican en SGD, CNY, CHF o GBP: van con `sin_precio` y el monto en la nota. Cambridge y UBA no publican el arancel de la maestría. Varias lecciones quedaron sin videos. Quedan libres los pp 62 a 69.
- **01. Doctorado: hecho (1.53.0).** 12 doctorados (pp 38 a 49): CMU PhD in ML, Stanford PhD CS, MIT EECS (IA), Berkeley EECS (IA), ETH Zürich CS, Oxford CDT AIMS, Tsinghua PhD in Advanced Computing, Peking (Ciencia y Tecnología de la Inteligencia), NYU PhD in Data Science, Tokio (CS), Kioto (Informática) y UBA (Computación). Datos solo de páginas oficiales, con `lineas`, `admision`, `otorga` (si está publicado), examen final de 15 preguntas cada uno. Las etapas de investigación que Learn no cubría tienen lección propia (C-3804, C-3805, C-3806 de CMU; C-4003 de MIT; C-4302 de Oxford) y los demás doctorados las usan en `estudialo`. Seis publican aranceles en CHF, GBP, CNY o JPY: van en la nota con `sin_precio` (el contador solo suma ARS y USD), igual que Edinburgh y JKU. Se descartó la UPM (España) porque su sitio bloquea la lectura y no se pudieron verificar plan ni líneas. El rango 38–49 quedó completo.
- **04. Universitario: en curso (1.50.0).** Tarea aparte. Hechas: CMU BS in AI (pp 90), MIT 6-4 (pp 91), Tsinghua Clase de IA (pp 92), Edinburgh BSc AI (93), JKU Linz BSc AI (94), Hitotsubashi Social Data Science (95), UBA Lic. en Ciencias de Datos (96) y UTN Lic. en IA Plan 2026 (97). Sigue: el programa síntesis "Universitario Learn" (pp 173, ver "El programa de Learn de cada escalón" en docs/specs/escalones.md). Rango del escalón: 90–119. La formación general (humanidades, ciencias, educación física) va en la nota de la ficha, no como materia, porque Learn no la enseña. Precios en monedas que no son ARS ni USD (euros, libras, yuanes, yenes) van como `sin_precio` con el monto en la nota.
- **Elegí dónde estudiar, 7 escalones: estructura hecha (1.46.0), contenido en curso.** Los 37 programas tienen su campo `escalon`; cada escalón tiene carpeta (`doctorado/` … `cursos/`), página y submenú. **Para sumar un programa a un escalón, seguí la sección "Ficha de un programa" de [docs/specs/escalones.md](docs/specs/escalones.md)** (va al final de `programas`, completo, con `escalon`). Falta: carreras de grado y pregrado en Universitario, más posgrados, ; "Estudiá en Learn" con ciclo básico común y Carrera de Ciencia de Datos quedó hecho en 1.49.0 (falta decidir si tienen examen y Certificación propios). El nombre de la escuela propia de Learn (se propusieron "Escuela de IA Learn" y "Academia Learn") no está decidido: no lo pongas en la web hasta que el responsable lo elija.
- **ORT Argentina, Analista de Sistemas + IA & Data Science: hecho (1.45.0).** Programa 37 de Carreras, 30 materias (24 de Analista de Sistemas y 6 de la Tecnicatura superior en IA y Ciencia de Datos), cada una con lección completa (C-3701 a C-3730); examen final en `data/examenes/ort-analista-sistemas-ia-data-science.json`. Fuente: el plan oficial en PDF (www.ort.edu.ar/terciario/plandeestudios/plan_analista_sistemas.pdf), que publica solo el nombre de cada materia de Analista y una descripción corta en las de IA; cada lección es desarrollo propio de Learn y lo dice en su primer bloque. ORT no publica precio: entra con `costo.sin_precio` (ver Preguntas abiertas, 4). Las Microcredenciales IA de ORT no se sumaron.
- **Carrera de Data Scientist de Coderhouse: hecha (1.44.0).** Programa 36 de Carreras, 4 cursos y 46 módulos (C-3601 a C-3646), cada uno con lección completa; examen final en `data/examenes/coderhouse-carrera-data-scientist.json`. Coderhouse publica solo el título de cada módulo, así que cada lección es desarrollo propio de Learn y lo dice en su primer bloque. Los candidatos de video están en `data/videos_candidatos.json` y la acción "Videos" los elige al subir.
- **Spec-driven development: hecho (1.37.0).** 4 programas de referencia nuevos en Carreras (27 Platzi, 28 DeepLearning.AI, 29 Microsoft Learn, 30 Udemy), completos y certificables. Spec: [docs/specs/sdd.md](docs/specs/sdd.md), decisión [0014](docs/decisiones/0014-sdd-como-programas-de-referencia.md).
- **Curso de harness: hecho, 5 de 5 programas (1.38.0 y 1.39.0).** 31 DeepLearning.AI, 32 Coursera (Eden Marco), 33 Udemy (Fikayo Adepoju), 34 Udemy (Harness Engineering Masterclass, 10 módulos, C-3401 a C-3410) y 35 Udacity (Harness Engineering with Claude and Claude Code, 8 módulos, C-3501 a C-3508), todos completos y certificables. El precio de Udacity (US$999) es el del programa AI Engineering with Claude que incluye el curso; la spec lo aclara. Spec: [docs/specs/harness.md](docs/specs/harness.md), decisión [0016](docs/decisiones/0016-harness-como-curso-aparte.md).
- **Avance guardado en el navegador (1.38.0).** "Continuar donde quedaste", posición de lectura y avance y ahorro por curso, en `learn.avance` (localStorage). Spec: [docs/specs/progreso-en-navegador.md](docs/specs/progreso-en-navegador.md), decisión [0015](docs/decisiones/0015-progreso-en-el-navegador.md). Pruebas: `node tools/probar_avance.js` (también corre en la acción "Probar avance"). Probada en el sitio publicado el 17/12/2026; falta un celular real y Safari.
- **Certificación: publicada como prototipo (1.34.0).** Sección Certificación con los 41 cursos, exámenes de módulo, examen final (bancos en `data/examenes/`, los 41 cursos), PDF con jsPDF y página Verificar con `data/certificaciones.json` vacía. Spec: [docs/specs/certificacion.md](docs/specs/certificacion.md). Cuando un programa termine sus módulos, `validar.py` avisa que le falta el banco del examen final: escribirlo como dice la spec.
- **Módulos de programas: hechos (1.40.0).** Los 292 módulos de los 35 programas tienen su lección; `tools/pendientes_programas.txt` quedó sin ids. Los últimos 23 (C-2309 a C-2611: IBM, DeepLearning.AI, Hugging Face y Anthropic Academy) entraron con el examen final de esos 4 programas. Spec: [docs/specs/modulos-programas.md](docs/specs/modulos-programas.md).
- La acción "Videos" elige sola los videos de las lecciones nuevas al subir `data/videos_candidatos.json`; las anteriores ya los tienen. Desde la 1.40.1 los suscriptores del canal solo desempatan (puntaje dentro del 3 %); las lecciones ya elegidas no se re-eligen.
- **Frameworks en el diccionario con "Tecnologías utilizadas" (1.41.1).** AG2 y BeeAI entraron completos; LangGraph y CrewAI sumaron la tabla. Regla nueva en UPDATE.md, sección 3: todo framework, librería o herramienta que entre al diccionario lleva esa tabla con fuentes.
- **Respuestas de los cuestionarios: hecho (1.41.0).** Acierto en verde neón (`--acierto`), error en rojo con cruz, sonido generado con Web Audio (`assets/js/sonido.js`) y botón para silenciar guardado en `learn.sonido`. Spec: [docs/specs/respuestas-y-sonido.md](docs/specs/respuestas-y-sonido.md).
- **Diccionario de IA completo: en curso (1.42.0).** Spec [docs/specs/diccionario.md](docs/specs/diccionario.md), decisión [0018](docs/decisiones/0018-diccionario-de-ia-completo.md). Paso fijo en UPDATE.md, sección 3 (A: términos nuevos; B: videos por tandas; C: regenerar el listado; D: lo de siempre). **El listado por palabra está en [docs/diccionario-estado.md](docs/diccionario-estado.md)**: ahí ves, término por término, qué tiene y qué le falta, y cuál es la próxima tanda de videos. Lo generan `python3 tools/diccionario_usos.py` (tarda 1 o 2 minutos) y `python3 tools/diccionario_estado.py`; corrélos después de cada tanda.
  - Hecho: 22 términos nuevos (tanda 1), candidatos de videos para 30 términos (los 22 nuevos y 8 de la tanda de más uso: token, agente, modelo de lenguaje, prompt, API, RAG, embedding y GPU). La acción "Videos" ya eligió 2 videos para cada uno de los 30 (18/12/2026, sin rotos). La próxima tanda arranca por "Parámetros", "Contexto", "Entrenamiento", "Flujo" y "Repositorio" (ver el listado).
  - Falta: candidatos de videos para los otros 2.579 términos, en tandas de 25 por orden de uso; los 44 términos de la cola `data/diccionario_pendientes.json`; tabla de tecnologías para 75 herramientas que todavía no la tienen; desarrollo completo (analogía y fuentes) para los términos básicos.
- **Asistente de IA flotante: hecho y activo con Gemini; conoce todo Learn desde la 1.51.0.** Botón en todas las páginas; busca primero en todo Learn (diccionario, lecciones, Estudiá en Learn, Carrera de AI Engineer, Aprendé a usar, Temario, escalones y programas con sus materias, Novedades), usa la página donde está la persona y siempre le pasa al modelo un catálogo de la web (el menú lo lee de la página, así sigue los cambios), después pregunta a Gemini (nivel gratuito, con búsqueda de Google en los modelos 2.5) con esa base, y dibuja diagramas Mermaid. Configuración en `assets/js/asistente-config.js`, capa de acceso única en `assets/js/asistente-servicio.js`, ventana en `assets/js/asistente.js`. La clave está en el secreto `GEMINI_API_KEY` y la pone la acción Publicar (`.github/workflows/publicar.yml`, nombre en Actions: "Publicar") solo en la copia publicada; Pages ya publica desde GitHub Actions (18/12). Prueba en vivo: "¿Qué es RAG?" respondió con la lección P-049 y el diccionario; "¿Qué es ARC-AGI?" (no está en Learn) lo dijo y respondió con un enlace de fuente. Para sacar la clave de la página: [docs/asistente-migrar.md](docs/asistente-migrar.md).
- No hay ningún archivo a medio editar: todo lo hecho está subido.

**Siguiente paso concreto:**
1. Diccionario: seguir la próxima tanda de videos que figura en [docs/diccionario-estado.md](docs/diccionario-estado.md) (candidatos reales, buscados en YouTube, en `data/videos_candidatos.json` → `terminos`) y sumar al menos 3 términos de la cola de pendientes por corrida, completos. Después, regenerar el listado y subir.
2. No queda trabajo de módulos. Lo que sigue es la actualización diaria (UPDATE.md) y las preguntas abiertas de más abajo, que decide el responsable de Learn. Si se suma un programa nuevo, entra completo: cada módulo con su lección y el banco de su examen final (kit en [tools/modulos/LEEME.md](tools/modulos/LEEME.md)).

**Comandos que vas a usar:**

```
git pull origin main
python3 tools/validar.py                 # tiene que terminar en "OK: datos válidos"
python3 tools/paginas.py                 # después de tocar index.html o el ?v=
python3 tools/verificar_videos.py --elegir          # elige los 3 mejores videos por vistas y "me gusta" (suscriptores solo desempatan)
python3 tools/verificar_videos.py --solo C-2104,C-2105   # solo esas lecciones (ids separados por coma)
python3 tools/verificar_videos.py --sin-red         # solo revisa formato, sin conectarse
python3 tools/verificar_videos.py --diagnostico ID_DE_YOUTUBE   # muestra qué ve de un video
python3 tools/actualizar_precios.py      # dólar oficial y precios de los programas
```

`verificar_videos.py` y `actualizar_precios.py` necesitan salida libre a internet. Si tu entorno la bloquea, no pasa nada: la acción de GitHub "Videos" los corre sola (domingos y cada vez que cambia `data/videos_candidatos.json`). La clave `YOUTUBE_API_KEY` está cargada como secreto del repositorio y funciona.

**Qué dependía de la sesión de Claude que trabajó hasta acá y deja de andar si cambiás de IA:**
- **Actualización diaria de las 00:00.** Hoy la rutina programada no puede subir a `main`: solo deja un aviso en el chat a las 00:00, y la sesión de Claude que lleva el proyecto hace la actualización completa. Si cambiás de IA, nadie la hace: hay que hacerla a mano (o con la otra IA) siguiendo [UPDATE.md](UPDATE.md) paso a paso.
- **Búsqueda de videos para lecciones nuevas.** La acción de GitHub elige y revisa, pero los candidatos los busca quien escribe la lección (UPDATE.md, sección Videos de YouTube). Nunca inventes un id de YouTube, vistas, "me gusta" ni suscriptores.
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
| Lecciones publicadas | 594 |
| Temario (L-) | 109 de 109, completo |
| Práctica "Aprendé a usar" (P-) | 66 |
| Carrera de AI Engineer (E-) | 40 |
| Módulos de programas (C-) | 373 lecciones C- publicadas, 0 pendientes; desde 1.47.0 muchas materias van con desarrollo + "Estudialo en Learn" |
| Temas nuevos salidos de noticias (N-) | 6 |
| Novedades | 66 |
| Términos del diccionario | 2.639 (detalle por palabra en [docs/diccionario-estado.md](docs/diccionario-estado.md)); con videos: 30 (2 cada uno, elegidos por la acción "Videos" el 18/12); sin videos: 2.586 |
| Lecciones con videos elegidos por vistas y "me gusta" | todas menos N-006 (sin candidatos todavía), N-005, C-3601 a C-3646 y C-3701 a C-3730, que tienen candidatos y la acción "Videos" los elige al subir |
| Preguntas de cuestionario | 3.072, una tanda por lección |

**Pendiente con números**

- Módulos de programas: ninguno pendiente desde la 1.40.0.
- Certificación de Learn: prototipo publicado (exámenes, PDF y Verificar). La firma ya está (Jorge Oscar Gamez · Ingeniero Informático). Falta definir por dónde se mandan los códigos a verificar.

## Decisiones y specs

- Reglas, restricciones y convenciones: [AGENTS.md](AGENTS.md).
- Por qué las cosas son como son (contenido, horarios, contador, Certificación, empresa emisora): [docs/decisiones/](docs/decisiones/).
- Cómo funciona cada parte y en qué estado está: [docs/specs/](docs/specs/).

## Preguntas abiertas

1. **Por dónde se mandan los códigos a verificar** y si en la lista pública va el nombre de la persona o solo código, curso y fecha: lo define el responsable de Learn.
2. **Fila de programas estimados en "Tu avance por curso":** si la persona empezó un solo programa estimado, esa fila deja ver la estimación de ese programa. Ver [decisión 0015](docs/decisiones/0015-progreso-en-el-navegador.md).
3. **Precio de Skliar (SDD):** se estimó antes de tener un comparable de harness; queda por decidir si se re-estima con el precio de Adepoju (US$119,99). Ver [docs/specs/harness.md](docs/specs/harness.md).
4. **Precio de ORT Argentina (programa 37):** ORT no publica el arancel (se revisaron el PDF del plan, la página de la carrera y la nota de presentación). Por la decisión 0012 debería entrar con un precio estimado de un curso comparable; falta que el responsable de Learn diga si se estima y con cuál. Mientras tanto no suma al contador.

## Próximos pasos

1. Mantener la actualización diaria de las 00:00 (a mano si cambiás de IA, ver "Cómo retomar") y la pausa de subidas.
