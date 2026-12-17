# 0012 · Precio estimado para los programas que no publican precio

- **Fecha:** 17/12/2026
- **Estado:** Vigente

**Contexto.** Cinco programas de Carreras no publican precio (Digital House, ITBA, Henry, UC Berkeley y el examen AI-103 de Microsoft) y no se sumaban al contador "Dinero ahorrado".

**Decisión.** Lo pidió el responsable de Learn: "busca precios comparativos con cursos similares en la web de lo que no tengas", y después: "solo quiero el total". Para cada uno se toma el precio publicado de un curso similar (mismo tipo, nivel y, si se puede, país) y se suma al total. En la web no se muestra el estimado de cada programa: el total los incluye y el texto del contador dice "Incluye estimaciones para programas que no publican precio". El detalle de cada estimado (curso comparable, fuente, cuenta y nota) queda en `data/carreras.json` y en [specs/contador-ahorro.md](../specs/contador-ahorro.md).

**Por qué.** Dejar esos programas afuera bajaba el total aunque cuesten algo; un estimado con fuente es mejor que un cero.

**Reglas.**
- Nunca se presenta un estimado como precio de la institución.
- Cada estimado nombra el curso comparable, su página y qué se tomó; si el programa tiene versión gratis o pago diferido, la nota lo dice.
- Si la institución publica su precio, reemplaza al estimado.

**Alternativas descartadas.** Dejarlos afuera del total (subestima); mostrar cada estimado en la tabla con su curso comparable (el responsable prefirió mostrar solo el total).

**Riesgo.** Los cursos comparables no son iguales (duración, formato, público), así que cada estimado es aproximado. Se ve en la nota de cada uno.
