# Learn · Aprendé Inteligencia Artificial

Web didáctica y **auto actualizable** para aprender Inteligencia Artificial en español.

> **¿Vas a trabajar en el repo (persona o IA)?** Empezá por [AGENTS.md](AGENTS.md) (reglas y convenciones) y [STATUS.md](STATUS.md) (dónde quedó el trabajo y qué sigue).

- **Temario** de 109 lecciones basado en los programas de UC Berkeley (CS188), Stanford (CS229 y CS224N), MIT (6.S191), la Universidad de Tokio y Tsinghua, con la Licenciatura en IA de la UTN (Plan 2026) como referencia local.
- **Lecciones** cortas con diagramas, gráficos, fórmulas, interactivos, glosario español-inglés y cuestionario.
- **Aprendé a usar**: sección práctica para usar y construir con IA sin tanta teoría. 66 lecciones en 11 rutas (Claude, ChatGPT, Gemini y AI Studio, Codex, Antigravity, Meta AI, otras herramientas, n8n y WhatsApp, APIs de IA y de vibe coding a desarrollar bien con equipos de agentes), por niveles inicial, intermedio y avanzado, con ejercicios, pedidos para copiar y fuentes oficiales.
- **Novedades** de IA de los últimos 6 meses, explicadas, de la más nueva a la más vieja y siempre con enlace a la fuente original. Las más viejas pasan a un archivo.
- **Diccionario de IA**: cada concepto técnico que aparece en lecciones y novedades se puede tocar y abre una ventana con su explicación y un gráfico, diagrama o interactivo, sin salir de la página.
- **Escuchar con voz**: botón 🔊 Escuchar en cada lección, novedad y concepto del diccionario. Se escucha con la **voz del navegador**, sin descargar audio, así la web es liviana con datos del celular. Tiene pausa, velocidad, salto de párrafo, un modo que lee las lecciones seguidas y pantalla completa al escuchar. Se puede elegir la voz del dispositivo, y la elección queda guardada.
- **Asistente de IA "Preguntale a Learn"**: un botón flotante en todas las páginas abre una charla. Primero muestra lo que hay en el diccionario y las lecciones; después un modelo gratuito (Gemini) lo explica con esa base, busca en la web lo que no está en Learn y dibuja diagramas si se lo pedís. Ver [docs/specs/asistente.md](docs/specs/asistente.md).
- **Estilo oscuro**, negro con rojo neón, con íconos lineales en rojo brillante (`assets/js/iconos.js`) y diagramas de flujo con tarjetas, flechas curvas y etiquetas en píldoras (`assets/js/diagramas.js`).
- **Menú lateral** con botón ☰ (en pantallas anchas queda fijo al costado) y **barra de avance del curso** abajo de todo, con el porcentaje de lecciones estudiadas.
- **Fuentes**: canales de YouTube, podcasts, newsletters, repositorios y comunidades para estar al día con IA, con filtros por formato, idioma y nivel.
- **Versión y cambios**: el pie muestra la versión y la página Cambios lee `CHANGELOG.md`.
- **Progreso**: cómo crece la web y cuánto estudiaste vos, curso por curso, con el ahorro de cada uno y "Continuar donde quedaste" (todo guardado en tu navegador).
- **Videos de YouTube** en cada lección, embebidos: se ve la miniatura y el reproductor carga solo al tocarla. Se eligen entre varios candidatos por vistas y "me gusta" (los suscriptores del canal solo desempatan), y una acción de GitHub los revisa cada domingo.
- Se actualiza **todos los días a las 00:00** (hora de Argentina). Todas las automatizaciones están en [AUTOMATIZACION.md](AUTOMATIZACION.md).

## Cómo está armada

Es una web estática (HTML, CSS y JavaScript sin servidor), pensada para GitHub Pages.

```
index.html               la página de Inicio; las demás secciones se arman desde ella
temario/, practica/, carreras/, leccion/, novedades/, progreso/,
diccionario/, fuentes/, cambios/, acerca/   una página por sección (index.html de cada carpeta)
assets/js/rutas.js       la dirección de cada sección y los enlaces viejos con #/
tools/paginas.py         vuelve a armar las páginas de sección cuando cambia index.html
assets/css/style.css     estilos (modo claro y oscuro)
assets/js/voz.js         escuchar con la voz del navegador
assets/js/sonido.js      sonidos de acierto y de error de los cuestionarios (Web Audio, sin archivos)
tools/audio/             saca el texto de cada página como se lee (se usa en las pruebas)
assets/js/app.js         vistas: inicio, temario, lección, novedades, progreso, diccionario
assets/js/avance.js      avance por curso, dónde quedaste y ahorro desglosado (se prueba con node)
assets/js/widgets.js     interactivos de las lecciones
assets/js/asistente-config.js   configuración del asistente de IA (proveedor, modelos; la clave la pone la acción Publicar)
assets/js/asistente-servicio.js capa única de acceso al modelo (Gemini, API compatible con OpenAI o servidor propio)
assets/js/asistente.js   ventana del asistente: busca en Learn, pregunta al modelo y muestra la respuesta segura
.github/workflows/publicar.yml  acción "Publicar": publica en Pages con la clave del secreto GEMINI_API_KEY
data/temario.json        temario completo por bloques y módulos
data/practica.json       programa de la sección práctica "Aprendé a usar" (rutas y niveles)
data/lecciones/*.json    una lección por archivo + indice.json
data/noticias.json       novedades de los últimos 6 meses
data/noticias-archivo.json  novedades con más de 6 meses
data/diccionario.json    diccionario de conceptos (se marcan solos en el texto)
data/progreso.json       próximo paso y registro de actualizaciones
tools/validar.py         valida los datos antes de subir
tools/verificar_videos.py  revisa los videos de YouTube (oEmbed), mide vistas y me gusta, cambia los rotos
data/videos_candidatos.json  candidatos de videos por lección (la web no los lee)
data/videos_rotos.json   resultado de la última revisión de videos
.github/workflows/videos.yml  acción "Videos": domingos 2:00 de Argentina
AUTOMATIZACION.md        qué corre solo, cuándo y qué registra
UPDATE.md                cómo agregar una actualización
```

Librerías (por CDN): Chart.js, Mermaid, KaTeX y marked.

## Verla en tu computadora

```bash
python3 -m http.server 8000
# y abrí http://localhost:8000
```

## Actualizar

Seguí [UPDATE.md](UPDATE.md) y antes de subir corré `python3 tools/validar.py`.
