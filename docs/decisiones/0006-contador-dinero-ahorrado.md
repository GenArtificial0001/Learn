# 0006 · Contador "Dinero ahorrado" con precios oficiales

- **Fecha:** 17/12/2026
- **Estado:** Vigente. El criterio de cuenta lo cerró la [0011](0011-contador-suma-todo.md): se suman todos los programas, maestrías incluidas.

**Contexto.** El responsable de Learn quiere mostrar cuánta plata se ahorra quien estudia con Learn en vez de inscribirse en cada programa.

**Decisión.** Ahorro = porcentaje de avance × (suma de los precios oficiales de inscripción de los programas de Carreras − precio de Learn). Se muestra en la barra de abajo y con detalle en la página Progreso.

**Por qué.** Usa solo precios publicados por cada institución, con su página y fecha, así cualquiera puede comprobarlo.

**Reglas.**
- Si una institución no publica el precio, el programa va con `sin_precio` y no se suma. Nunca se estima.
- Los precios en dólares se pasan a pesos con el dólar oficial vendedor, con su fecha.
- El texto aclara que es una referencia: las universidades dan títulos oficiales y las escuelas sus certificados; Learn no.

**Alternativas descartadas.** Precios estimados o de terceros; dólar de otra cotización.

Ver [specs/contador-ahorro.md](../specs/contador-ahorro.md).
