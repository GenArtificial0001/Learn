# Verificación de certificaciones

- **Estado:** Propuesta · depende de la aprobación de [certificacion.md](certificacion.md)
- **Desde:** 17/12/2026 · **Última revisión:** 17/12/2026

## Problema

Con la web estática, el PDF se genera en el navegador de cada persona. Cualquiera podría armar uno igual, así que el PDF solo no prueba nada.

## Propuesta (sin costo)

- Cada Certificación tiene un código único.
- El responsable de Learn revisa y firma los códigos que correspondan, y se publica en el repositorio una lista de códigos firmados (sin datos personales más allá de lo que la persona acepte mostrar).
- Una página "Verificar" de la web consulta esa lista: si el código está, muestra curso y fecha; si no, dice que no figura.

## Cuando haya cuentas y base de datos

La verificación pasa a consultar la base de datos, y el código lo genera el servidor al aprobar el examen. Ver [cuentas-y-base-de-datos.md](cuentas-y-base-de-datos.md).

## Pendiente

- Todo, hasta que se apruebe el alcance de la Certificación.
- Qué datos de la persona se publican en la lista (afecta su privacidad).

## Registro de estado

- 17/12/2026: propuesta.
