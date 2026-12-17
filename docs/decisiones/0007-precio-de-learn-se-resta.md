# 0007 · El precio de Learn se resta del ahorro

- **Fecha:** 17/12/2026
- **Estado:** Vigente

**Contexto.** Hoy Learn es gratis, pero va a cobrar un precio más bajo que los programas.

**Decisión.** El precio de Learn vive en un solo lugar (`data/carreras.json` → `precio_learn`, hoy 0) y el contador lo resta del total.

**Por qué.** Así la comparación sigue siendo honesta cuando Learn cobre, sin tocar código.

**Alternativas descartadas.** Escribir el precio en el código o en el texto de la página.
