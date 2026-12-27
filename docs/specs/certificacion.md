# Certificación y exámenes

- **Estado:** Hecha (prototipo) · cuando haya cuentas, pasa a corregirse en el servidor
- **Desde:** 17/12/2026 (1.34.0) · **Última revisión:** 18/12/2026
- **Decisiones:** [0008](../decisiones/0008-certificacion-propia.md), [0009](../decisiones/0009-empresa-emisora-vacia.md), [0013](../decisiones/0013-alcance-certificacion.md)

## Reglas fijas

- El documento se llama "Certificación de finalización emitida por Learn. No es un título oficial." Nunca "título", "oficial", "validez nacional" ni "Diploma".
- Ninguna institución de los programas figura como emisora, ni con su nombre ni con su logo.
- Tiene un espacio para la firma digital del responsable de Learn. Figura como "Jorge Oscar Gamez · Ingeniero Informático" (`data/emisor.json` → `firmante`), como lo pidió el responsable de Learn el 17/12/2026. No se inventan otros datos del firmante.
- La empresa emisora queda en blanco (`data/emisor.json` → `empresa`) hasta que esté inscripta.

## Qué hace

- **Dónde se ve:** sección **Certificación** del menú (`certificacion/`, y cada curso en `certificacion/?curso=<id>`).
- **Cursos:** 31, los de `tools/cursos.py` (en la web, `cursosCertificables()` en app.js arma la misma lista). Hoy 27 están completos; los 4 programas con módulos pendientes (ibm-ai-engineering, deeplearningai-ruta-ai-engineering, hugging-face-cursos, anthropic-academy-claude-api) se pueden ir rindiendo pero el examen final se habilita cuando estén completos.
- **Requisitos (70 % o más):** cada cuestionario de lección (`learn.quiz`), cada examen de módulo y el examen final.
- **Examen de módulo:** hasta 15 preguntas sorteadas de los cuestionarios de sus lecciones. Un módulo de una sola lección se aprueba con el cuestionario de esa lección.
- **Examen final:** 20 preguntas: 10 de los cuestionarios de 10 lecciones distintas y 10 del banco integrador `data/examenes/<curso>.json` (15 preguntas por curso, cada una con las lecciones que integra).
- **Sin límite de tiempo ni de intentos.** Se responden todas y se entrega; recién ahí se corrige. Las opciones cambian de orden en cada intento. Si un examen ya estaba aprobado, un intento peor no lo desaprueba.
- **PDF:** con el examen final aprobado, la persona escribe su nombre y se genera el PDF con jsPDF 4.2.1 (se carga desde jsdelivr solo en ese momento, con verificación de integridad). Tiene nombre, curso, fecha, nota del final, código `LRN-AAAAMMDD-XXXXXXXX`, espacio para la firma, la leyenda y el enlace a Verificar. El nombre no se puede cambiar después en ese navegador.
- **Dónde se guarda:** solo en el navegador: `learn.examenes` (`{"<curso>:<módulo>": {aciertos, total, fecha, aprobado, nota}, "<curso>:final": {...}}`) y `learn.certificados` (`{"<curso>": {codigo, nombre, fecha, nota}}`).
- **Validación:** `tools/validar.py` → `validar_examenes()` revisa cada banco (curso existente, al menos 10 preguntas, 4 opciones distintas, `correcta` de 0 a 3, explicación, al menos 2 lecciones del curso por pregunta, sin repetidas, y que la correcta no se delate por el largo: es la opción más larga en no más del 30% de las preguntas y su largo promedio queda entre 0,85 y 1,15 veces el de las incorrectas) y avisa si un curso completo no tiene banco.
- **Código:** `assets/js/app.js` → bloque "Certificación" (`cursosCertificables`, `estadoCurso`, `armarExamenModulo`, `armarExamenFinal`, `rendirExamen`, `descargarCertificacion`, `vistaCertificacion`, `vistaVerificar`).

## Cómo escribir el banco de un curso nuevo

Cuando un programa termina sus módulos, `python3 tools/validar.py` avisa que falta su examen final. Se escriben 15 preguntas integradoras en `data/examenes/<curso>.json` con el formato de los existentes: cada una combina al menos 2 lecciones de módulos distintos, 4 opciones de largo parejo (las incorrectas, con el mismo tipo de detalle que la correcta y con errores típicos, no absurdos), la correcta repartida entre las 4 posiciones (cada índice al menos 3 veces) y una explicación que cite las lecciones.

## Límite conocido

Con la web estática las respuestas están en el repositorio público y el avance vive en el navegador: no es a prueba de trampas. El PDF solo cuenta si su código figura en [Verificar](verificacion.md). Se resuelve con [cuentas y base de datos](cuentas-y-base-de-datos.md).

## Pendiente

- Nada del lado de la Certificación; la verificación tiene sus pendientes en [verificacion.md](verificacion.md).

## Registro de estado

- 17/12/2026: propuesta escrita y enviada.
- 17/12/2026: alcance aprobado ("Avanza con todo") y sin límite de tiempo. Bancos integradores de los 25 cursos completos (375 preguntas).
- 17/12/2026: sección Certificación, exámenes y PDF prototipo publicados (1.34.0).
- 17/12/2026: exámenes finales de microsoft-ai-103 y google-cloud-pmle; 27 cursos certificables (1.35.0).
- 17/12/2026: exámenes finales de los 4 programas de spec-driven development; 35 cursos, 31 certificables (1.37.0).
- 17/12/2026: exámenes finales de los 3 primeros programas de harness; 38 cursos, 34 certificables (1.38.0).
- 17/12/2026: firma "Jorge Oscar Gamez · Ingeniero Informático", definida por el responsable de Learn.
- 17/12/2026: exámenes finales de los 2 últimos programas de harness; 40 cursos, 36 certificables (1.39.0).
- 17/12/2026: exámenes finales de IBM AI Engineering, la ruta de AI Engineering de DeepLearning.AI, Hugging Face y Anthropic Academy al terminar sus módulos; 40 cursos, 40 certificables (1.40.0).
- 18/12/2026: entra la Carrera de Data Scientist de Coderhouse (curso 41, completo) con su banco de 15 preguntas en `data/examenes/coderhouse-carrera-data-scientist.json` (1.44.0).
- 18/12/2026: entra ORT Argentina, Analista de Sistemas + IA & Data Science (curso 42, completo) con su banco de 15 preguntas en `data/examenes/ort-analista-sistemas-ia-data-science.json` (1.45.0).
- 19/12/2026: entran los 12 doctorados del escalón 01 Doctorado (pp 38–49), cada uno con su banco de 15 preguntas en `data/examenes/<id>.json` (1.53.0).
- 21/12/2026: se reescriben las opciones de 98 de los 100 bancos para que la correcta no sea la más larga (antes lo era en casi todas las preguntas); preguntas, correctas y lecciones sin cambios. `validar_examenes()` da error si vuelve el sesgo (1.73.0).
- 23/12/2026: todos los módulos del Programa de Estudio Learn tienen preguntas en el banco de su bloque: 79 preguntas nuevas (bloques A, B y C, bloque D nuevo con 39 y bloque N con 12). El bloque N (temas de las noticias) pasa a ser un curso con examen final, `temario-n`. El examen ya era al azar: sortea 10 preguntas del banco y 10 de los cuestionarios de 10 lecciones al azar, y mezcla el orden de las opciones (1.76.0).


### 27/12/2026 · 2.8.1

La vista previa y el PDF usan la misma composición con marca de agua propia. Ver [decisión 0026](../decisiones/0026-diploma.md). Sin cambios en las condiciones de aprobación, los códigos ni los datos del emisor.


### 2.8.3 · 27/12/2026

El selector de paleta se muestra en el modelo integral y al descargar certificados de curso. Cambiar el diseño mantiene el código, la nota y la fecha.
