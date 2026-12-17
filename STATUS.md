# Estado de Learn

Este archivo es para retomar el proyecto sin contexto previo, sea una persona o una IA. Dice qué es Learn, cómo está hoy, qué se decidió y por qué, qué falta decidir y qué sigue. Se actualiza con cada subida a `main`, igual que [CHANGELOG.md](CHANGELOG.md).

**Última actualización:** 17/12/2026 06:30 (Argentina) · versión 1.33.2

## Cómo retomar (leé esto primero)

Esta sección se actualiza al terminar cada paso, aunque sea chico, y se sube a `main` en el momento.

**Último commit de trabajo:** el de la versión 1.33.2 ("STATUS.md y kit de módulos"). El anterior es `edbae65` (1.33.1). Confirmalo con `git log --oneline -3`.

**Qué se estaba haciendo y en qué paso exacto:**
- La Certificación está **frenada a propósito** esperando que el responsable de Learn apruebe el alcance (pregunta 1 de "Preguntas abiertas"). No escribas preguntas de examen ni el PDF hasta tener ese sí.
- Los módulos de programas van por **C-2103** (Microsoft AI-103, módulo 3). El próximo es **C-2104**. Quedan 39, listados en `tools/pendientes_programas.txt` (el primero de la lista es el próximo).
- No hay ningún archivo a medio editar: todo lo hecho está subido.

**Siguiente paso concreto:**
1. Si ya hay respuesta sobre la Certificación, armarla con ese alcance (ver "Certificación" en Decisiones).
2. Si no, seguir los módulos: `python3 tools/modulos/armar_entrada.py`, escribir de C-2104 en adelante siguiendo `tools/modulos/PROMPT_C.md` y `tools/modulos/AGREGADO.md`, integrar con `python3 tools/modulos/integrar.py C-2104 ...` y cerrar la tanda (CHANGELOG, `?v=`, `paginas.py`, `validar.py`, subir). Detalle en [tools/modulos/LEEME.md](tools/modulos/LEEME.md).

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
- Certificación de Learn: diseño en espera de que se apruebe el alcance (ver Preguntas abiertas).

## Decisiones tomadas y por qué

### Contenido
- **Nunca solo el título.** Cada módulo, lección o término entra completo, con fuentes. Un módulo de programa entra con su lección C-PPMM, que desarrolla los temas oficiales que publica la institución.
- **Videos de YouTube embebidos** en cada lección (miniatura que se carga al tocarla, con youtube-nocookie). Se eligen los 3 mejores por vistas y "me gusta" entre candidatos verificados. Nunca se inventa un ID ni una cifra.
- **El contenido de la Práctica (P-) y de la Carrera (E-) no lo toca la actualización diaria.**

### Horarios
- **Actualización diaria a las 00:00** (hora de Argentina). Antes eran tres por día; se pasó a una para que cada una sea completa. La hace una sesión de Claude siguiendo [UPDATE.md](UPDATE.md) y la sube a `main`.
- **Pausa de subidas de 23:45 a 00:30**: nadie sube a `main` en ese rango para no chocar con la actualización diaria.
- **Videos y precios los domingos**: la acción de GitHub "Videos" revisa a las 2:00 y la rutina de videos busca reemplazos a las 3:00. Detalle en [AUTOMATIZACION.md](AUTOMATIZACION.md).

### Contador "Dinero ahorrado"
- La barra de abajo y la página Progreso muestran: **tu porcentaje de avance × (suma de los precios oficiales de inscripción de los programas de Carreras − precio de Learn)**.
- Cada programa tiene su precio en `data/carreras.json` → `programas[].costo`, con la página oficial de donde sale y la fecha de consulta. Si la institución no publica precio, va `sin_precio: true` con una nota y no se suma. Nunca se estima un precio.
- Los precios en dólares se pasan a pesos con el dólar oficial vendedor (`cotizacion`, de DolarApi), con su fecha.
- El precio de Learn está en un solo lugar: `data/carreras.json` → `precio_learn` (hoy 0). Cuando Learn cobre, se carga ahí y el contador lo resta solo.
- El texto aclara que es un valor de referencia: las universidades dan títulos oficiales y las escuelas sus certificados; Learn no da títulos oficiales.
- Los domingos, `tools/actualizar_precios.py` actualiza el dólar, confirma que cada monto sigue en su página y marca "a revisar" los que ya no aparecen. Nunca cambia un monto solo. El resumen queda en `data/precios_revision.json`.

### Certificación
- **Learn emite su propia Certificación de finalización, no un título.** Sin una sede física no hay una vía oficial para dar títulos, y el trámite legal se hace más adelante, cuando Learn tenga login, progreso por usuario y base de datos. Ese es el objetivo.
- **Palabras que no se usan** en la web ni en el PDF: "título", "oficial", "validez nacional", "Diploma". Texto base: "Certificación de finalización emitida por Learn. No es un título oficial."
- **Ninguna institución de los programas figura como emisora**: ni sus nombres como firmantes ni sus logos.
- **Firma**: el responsable de Learn firma las certificaciones con firma digital. Cómo figura su nombre se completa en `data/emisor.json` → `firmante`.
- **Empresa emisora**: en blanco (`data/emisor.json` → `empresa`) hasta que esté inscripta. Mientras esté vacía, ni el pie de la web ni la certificación nombran una empresa.
- Mientras la web sea estática, el PDF se genera en el navegador y es un prototipo: no se puede verificar solo. La verificación gratis propuesta es una lista de códigos firmados publicada en el repo y una página que la consulta.

## Preguntas abiertas

1. **Alcance de la Certificación.** Propuesta: 31 cursos (bloques A, B y C del temario, la Carrera, la Práctica y los 26 programas); examen de módulo armado solo con las preguntas de sus lecciones; examen final de 20 preguntas por curso (10 sorteadas de las lecciones y 10 nuevas integradoras, 310 en total); aprobación con 70 %. Los 6 programas con módulos pendientes no se pueden certificar hasta completarlos.
2. **Criterio del contador.** En maestrías se usa el costo total publicado; en materias sueltas de Stanford, la tarifa oficial por unidad; en suscripciones, el precio anual de lista. Las maestrías hacen la mayor parte del total.
3. **Cómo figura la firma** en la Certificación (nombre y título profesional): lo define el firmante.

## Próximos pasos

1. Esperar la respuesta sobre el alcance de la Certificación y, con el sí, armar: exámenes de módulo, exámenes finales, PDF prototipo con código y la página Verificar.
2. Seguir con los 39 módulos pendientes desde C-2104, en tandas validadas y anotadas en el CHANGELOG.
3. Mantener la actualización diaria de las 00:00 (a mano si cambiás de IA, ver "Cómo retomar") y la pausa de subidas.
