# 0001 · Nunca solo el título

- **Fecha:** 15/12/2026
- **Estado:** Vigente

**Contexto.** Había módulos y temas publicados solo con su nombre, "para completar después".

**Decisión.** Todo curso, módulo, tema o término que aparece en la web lleva su contenido desarrollado completo: explicación propia, ejemplo resuelto, código que corre con su salida, diagramas, errores comunes, ejercicio con solución y fuentes. Si un módulo de programa todavía no tiene lección, figura en `tools/pendientes_programas.txt`.

**Por qué.** Un título solo no enseña nada y hace parecer completo algo que no lo está. Fue un pedido explícito del responsable de Learn.

**Alternativas descartadas.** Publicar el índice primero y el contenido después.

**Cómo se controla.** `tools/validar.py` frena si una lección tiene menos palabras que el mínimo de su tipo, o si un módulo no tiene lección y no está en pendientes.
