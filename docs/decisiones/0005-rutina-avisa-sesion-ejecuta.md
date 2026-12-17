# 0005 · La rutina de las 00:00 avisa y la actualización la hace una sesión

- **Fecha:** 17/12/2026
- **Estado:** Vigente

**Contexto.** La rutina programada de Claude no tiene permiso para subir a este repositorio, y tampoco puede guardar archivos para que otra sesión los suba. Las corridas del 17/12 de las 00:06, 02:08 y 05:08 fallaron por eso.

**Decisión.** A las 00:00 la rutina solo deja el aviso "Learn: hora de la actualización diaria" en el chat. La sesión de Claude que lleva el proyecto hace la actualización completa según UPDATE.md y la sube.

**Por qué.** Es la única forma probada de que la actualización llegue a `main` con las herramientas actuales.

**Alternativas descartadas.** Que la rutina arme un parche en una carpeta compartida (esa carpeta no existe en las corridas programadas).

**Consecuencia.** Si el proyecto pasa a otra IA o cuenta, la actualización no corre sola: hay que hacerla a mano siguiendo UPDATE.md. Ver [specs/actualizacion-diaria.md](../specs/actualizacion-diaria.md).
