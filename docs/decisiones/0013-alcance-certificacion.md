# 0013 · Alcance de la Certificación y exámenes sin límite de tiempo

- **Fecha:** 17/12/2026
- **Estado:** Vigente

**Contexto.** La Certificación de finalización ([0008](0008-certificacion-propia.md)) necesitaba un alcance: qué cursos se certifican, qué hay que aprobar y cómo son los exámenes. Se propuso y el responsable de Learn lo aprobó ("Avanza con todo"). Después pidió que los exámenes no tengan límite de tiempo ("Entonces sin tiempo").

**Decisión.**
- **31 cursos** (35 desde la 1.37.0 con los programas de spec-driven development, 38 desde la 1.38.0 con los de harness), los que arma `tools/cursos.py`: los bloques A, B y C del temario (el bloque N no, porque crece todos los días), la Carrera, Aprendé a usar y un curso por cada programa de Carreras. Un curso se puede certificar cuando todas sus lecciones están publicadas.
- **Requisitos**, todos con 70 % o más: el cuestionario de cada lección, el examen de cada módulo y el examen final.
- **Examen de módulo:** hasta 15 preguntas sorteadas de los cuestionarios de las lecciones del módulo. Un módulo de una sola lección (los de los programas) se aprueba con el cuestionario de esa lección, porque un examen aparte repetiría las mismas preguntas.
- **Examen final:** 20 preguntas, 10 sorteadas de los cuestionarios de lecciones distintas y 10 sorteadas del banco de 15 preguntas integradoras del curso (`data/examenes/<curso>.json`). Cada integradora combina al menos dos lecciones de módulos distintos.
- **Sin límite de tiempo y sin límite de intentos.** Las opciones cambian de orden en cada intento.
- **PDF prototipo** generado en el navegador con jsPDF: nombre, curso, fecha, nota del examen final, código `LRN-AAAAMMDD-XXXXXXXX`, espacio para la firma y la leyenda "Certificación de finalización emitida por Learn. No es un título oficial."
- **Verificación** con una lista de códigos que carga a mano el responsable de Learn (`data/certificaciones.json`). Ver [specs/verificacion.md](../specs/verificacion.md).

**Por qué.** Cubre lo pedido ("responder bien las preguntas de cada tema y módulo y examen final", y crear el examen final donde no existía) sin esperar a tener cuentas.

**Límite conocido.** Mientras la web sea estática, las respuestas están en el repositorio público y el avance se guarda en el navegador de cada persona. Nada de esto es a prueba de trampas: el PDF solo cuenta si su código figura en la lista de Verificar. Se resuelve con cuentas, base de datos y corrección en el servidor ([specs/cuentas-y-base-de-datos.md](../specs/cuentas-y-base-de-datos.md)).

**Alternativas descartadas.** Límite de tiempo (lo descartó el responsable); un examen aparte para módulos de una sola lección (repetía el cuestionario); examen final solo con preguntas de las lecciones (no integra temas entre módulos).
