# Learn · Aprendé Inteligencia Artificial

Web didáctica y **auto actualizable** para aprender Inteligencia Artificial en español.

- **Temario** de 109 lecciones basado en los programas de UC Berkeley (CS188), Stanford (CS229 y CS224N), MIT (6.S191), la Universidad de Tokio y Tsinghua, con la Licenciatura en IA de la UTN (Plan 2026) como referencia local.
- **Lecciones** cortas con diagramas, gráficos, fórmulas, interactivos, glosario español-inglés y cuestionario.
- **Novedades** de IA explicadas, siempre con enlace a la fuente original.
- **Diccionario de IA**: cada concepto técnico que aparece en lecciones y novedades se puede tocar y abre una ventana con su explicación y un gráfico, diagrama o interactivo, sin salir de la página.
- **Escuchar con voz**: botón 🔊 Escuchar en cada lección, novedad y concepto del diccionario, con la voz en español del navegador (gratis). Tiene pausa, velocidad, elección de voz y un modo que lee las lecciones seguidas. En iPhone la voz se corta al bloquear la pantalla.
- **Progreso**: cómo crece la web y cuánto estudiaste vos (guardado en tu navegador).
- Se actualiza **todos los días a las 6, 12 y 17 hs** (hora de Argentina).

## Cómo está armada

Es una web estática (HTML, CSS y JavaScript sin servidor), pensada para GitHub Pages.

```
index.html               la página (una sola, con rutas #/…)
assets/css/style.css     estilos (modo claro y oscuro)
assets/js/voz.js         lectura en voz alta (Web Speech API)
assets/js/app.js         vistas: inicio, temario, lección, novedades, progreso, diccionario
assets/js/widgets.js     interactivos de las lecciones
data/temario.json        temario completo por bloques y módulos
data/lecciones/*.json    una lección por archivo + indice.json
data/noticias.json       novedades
data/diccionario.json    diccionario de conceptos (se marcan solos en el texto)
data/progreso.json       próximo paso y registro de actualizaciones
tools/validar.py         valida los datos antes de subir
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
