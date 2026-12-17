# 0014 · Spec-driven development como programas de referencia, con Learn como ejemplo

- **Fecha:** 17/12/2026
- **Estado:** Vigente

**Contexto.** El responsable de Learn preguntó dónde estaba spec-driven development (SDD) y pidió "un módulo completo", con el curso de Platzi y cursos de Udemy como referencia. Hasta ese momento era una sola lección práctica (P-055).

**Decisión.**
- SDD entra como 4 programas de referencia en Carreras (Platzi, DeepLearning.AI con JetBrains, Microsoft Learn y un curso de Udemy), con una lección por módulo, cuestionario, videos y examen final, igual que el resto. Ver [specs/sdd.md](../specs/sdd.md).
- Cuando el curso no se divide en módulos (DeepLearning.AI, Microsoft Learn), Learn agrupa sus lecciones en orden y lo dice.
- Método primero, herramientas como ejemplo.
- Cada lección muestra el tema aplicado en el propio repositorio de Learn (bloque "En Learn"), incluidos sus defectos. Lo que esos ejemplos encontraron se corrige en el repo y la lección suma una nota con la fecha.
- Udemy entra en un grupo nuevo, "Cursos en plataformas abiertas".
- Lo que no es un curso (la página de Coder) no es programa de referencia ni suma al contador.

**Por qué.** Mantiene la regla de siempre (el temario lo escribe Learn sobre programas reales) y le da al tema el mismo peso que a los demás. Usar el repo de Learn como ejemplo enseña con un caso real y verificable, y de paso lo mejora.

**Alternativas descartadas.** Ampliar solo la práctica "Desarrollar con IA" (quedaba corto frente a lo pedido); una sección nueva aparte (rompía la estructura de Carreras y la certificación por programa); un solo programa (Platzi publica solo títulos y depende de una herramienta).

**Riesgo.** Las herramientas cambian rápido (los comandos de Spec Kit ya difieren entre el curso y la documentación): las lecciones muestran las dos versiones con su fecha. El precio de Udemy es un estimado alto.
