# Cuentas, progreso por persona y base de datos

- **Estado:** Objetivo, sin diseño
- **Desde:** 17/12/2026 · **Última revisión:** 17/12/2026

## Por qué

Es el objetivo declarado del responsable de Learn: que cada persona tenga su cuenta, su progreso guardado y sus certificaciones, y que con eso Learn pueda hacer el trámite legal de la Certificación.

## Lo que hay hoy

La web es estática y no tiene cuentas. El avance se guarda solo en el navegador (`localStorage`): `learn.estudiadas` (lecciones estudiadas con su fecha) , `learn.quiz` (aciertos, total y fecha por lección), `learn.examenes` (exámenes de módulo y finales), `learn.certificados` (Certificaciones generadas) y `learn.avance` (última lección abierta en general y en cada curso, y posición de lectura de cada lección; ver [progreso-en-navegador.md](progreso-en-navegador.md)). Si la persona cambia de navegador o borra los datos, lo pierde.

## Qué tendría que resolver el diseño (nada de esto está decidido)

- Inicio de sesión y cuentas.
- Tablas de progreso por lección, resultados de exámenes y certificaciones emitidas.
- Pasar el progreso que hoy está en el navegador a la cuenta.
- Dónde corre y cuánto cuesta (hoy GitHub Pages es gratis y no tiene servidor).
- Datos personales: qué se guarda, consentimiento y borrado.

## Registro de estado

- 17/12/2026: anotado como objetivo. Sin diseño ni decisiones.
