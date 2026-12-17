# Certificación y exámenes

- **Estado:** Propuesta · espera el sí del responsable de Learn sobre el alcance
- **Desde:** 17/12/2026 · **Última revisión:** 17/12/2026
- **Decisiones:** [0008](../decisiones/0008-certificacion-propia.md), [0009](../decisiones/0009-empresa-emisora-vacia.md)

## Lo que ya está decidido

- El documento se llama "Certificación de finalización emitida por Learn. No es un título oficial." Nunca "título", "oficial", "validez nacional" ni "Diploma".
- Se obtiene respondiendo bien las preguntas de cada tema y de cada módulo, más un examen final integrador por curso. Donde no hay examen final, se crea.
- Ninguna institución de los programas figura como emisora, ni con su nombre ni con su logo.
- Tiene un espacio para la firma digital del responsable de Learn. Cómo figura su nombre se completa en `data/emisor.json` → `firmante` (hoy vacío). No se inventan datos del firmante.
- La empresa emisora queda en blanco (`data/emisor.json` → `empresa`) hasta que esté inscripta.
- Mientras la web sea estática, el PDF es un prototipo generado en el navegador. El trámite legal se hace cuando existan cuentas, progreso por persona y base de datos ([cuentas-y-base-de-datos.md](cuentas-y-base-de-datos.md)).

## Lo que hay hoy

- Las 421 lecciones tienen cuestionario: 2.232 preguntas en total.
- No hay exámenes de módulo ni exámenes finales.
- Cursos posibles: bloques A (7 módulos), B (4) y C (14) del temario, la Carrera (9 módulos), la Práctica (11 rutas) y los 26 programas.

## Propuesta de alcance (pendiente de aprobación)

1. **31 cursos**: los bloques A, B y C del temario, la Carrera, la Práctica y los 26 programas. Los 6 programas con módulos pendientes no se certifican hasta completarlos.
2. **Examen de módulo**: armado solo con las preguntas de las lecciones de ese módulo.
3. **Examen final por curso**: 20 preguntas, 10 sorteadas de las lecciones y 10 nuevas integradoras. Son 310 preguntas nuevas en total.
4. **Aprobación**: 70 %.
5. **PDF prototipo** generado en el navegador: nombre, curso, fecha, puntaje, código único y espacio para la firma.
6. **Verificación**: ver [verificacion.md](verificacion.md).

## Pendiente (no decidir sin el responsable de Learn)

- Aprobar o cambiar el alcance de arriba.
- Cómo figura la firma (nombre y título profesional).

## Registro de estado

- 17/12/2026: propuesta escrita y enviada. Espera respuesta.
