# Spec-driven development (programas 27 a 30)

- **Estado:** Hecha · 17 lecciones publicadas, 4 cursos certificables
- **Desde:** 17/12/2026 · **Última revisión:** 17/12/2026
- **Decisión:** [0014](../decisiones/0014-sdd-como-programas-de-referencia.md)

## Qué pidió el responsable

"¿Dónde está el spec driven development en Learn? ¿Está incluido, desarrollado?". Hasta la 1.36.0 era una sola lección práctica (P-055, "Planificar antes de pedir: especificación y plan"). Pidió un módulo completo, con el curso de Platzi (13 clases) y cursos de Udemy como referencia, y pasó 4 videos.

## Qué se hizo

Cuatro programas de referencia nuevos en Carreras, como el resto: Learn escribe y explica el temario; no lo dicta la institución.

| # | Programa | Institución | Módulos | Lecciones | Precio en el contador |
|---|---|---|---|---|---|
| 27 | Curso de Spec Driven Development | Platzi | 3 | C-2701 a C-2703 | US$249 (plan anual, como las otras rutas de Platzi) |
| 28 | Spec-Driven Development with Coding Agents | DeepLearning.AI con JetBrains | 4 (agrupados por Learn) | C-2801 a C-2804 | Gratis (la membresía Pro ya se cuenta en el programa 24) |
| 29 | Get started with spec-driven development and GitHub Spec Kit | Microsoft Learn | 2 (agrupados por Learn) | C-2901 a C-2902 | Gratis |
| 30 | Spec-Driven Development: From Vibe-Coding to AI Engineering | Udemy (Skliar Serhii) | 8 | C-3001 a C-3008 | Estimado US$399,99 (ver [contador-ahorro.md](contador-ahorro.md)) |

- El método va primero y las herramientas (GitHub Spec Kit, Kiro, Agent OS, Claude Code, Copilot) como ejemplos, para que el curso no quede viejo cuando cambie una herramienta.
- Cada lección tiene al menos un bloque "En Learn" con un fragmento textual del propio repositorio: `AGENTS.md` como constitución, las specs con estado y registro, las decisiones, `STATUS.md` para retomar, `tools/validar.py` y las acciones de GitHub como compuertas.
- Grupo nuevo en Carreras: "Cursos en plataformas abiertas" (para Udemy).
- Exámenes finales: `data/examenes/` de los 4 cursos (15 preguntas integradoras cada uno).
- Las instrucciones extra que recibieron los subagentes (ejemplo "En Learn", videos dados, términos por módulo) están resumidas en la decisión 0014.

## Lo que encontraron las lecciones en el propio Learn (y se corrigió)

- `docs/specs/modulos-programas.md` decía "Última publicada: C-2103" con el registro en C-2308 (spec drift). Se corrigió y `tools/validar.py` ahora compara su "Próxima:" y la cantidad de pendientes con `tools/pendientes_programas.txt`.
- `CLAUDE.md` enlazaba `AGENTS.md` sin importarlo; ahora tiene `@AGENTS.md`.
- No había integración continua: nueva acción "Validar" (`.github/workflows/validar.yml`) en cada push a `main` y en cada pull request.
- `STATUS.md` decía "tandas de 16" cuando ya eran de 8.
Las lecciones que usan esos casos (C-2703, C-2803, C-2804, C-3003, C-3004, C-3006, C-3007, C-3008) los muestran como estaban al leerlos y agregan una nota de actualización.

## Cursos revisados y descartados (y por qué)

- **coder.com/solutions/agents**: es un producto (Coder Agents, agentes de programación en infraestructura propia), no un curso. No tiene temario ni clases. No es referencia ni va al contador.
- **Udemy, "Spec-Driven Development with AI. Kiro. GitHub Spec Kit." (Sergey Kargopolov, 69 clases, 4,6)**: sólido, pero la mitad trata contratos de API (REST, GraphQL, OpenAPI, microservicios), otro sentido de "spec". Se eligió el de Skliar, que cubre el método completo.
- **Udemy, "Become an AI Native Engineer with Spec-Kit, SDD, and Claude" (Timotius P)**: centrado en una sola herramienta (Spec Kit), se superpone con Platzi.
- **Udemy, BMAD method, AWS Kiro masterclass, Claude Code con microservicios y otros**: cada uno gira alrededor de un framework o herramienta; la página del de Kiro no se pudo leer.
- **LinkedIn Learning, Pluralsight, JHU Imagine, edX (CodeSignal), FutureLearn (JetBrains), InformIT**: aparecieron en la búsqueda y no se revisaron en detalle. El de InformIT se usa solo como precio comparable para el estimado de Udemy.
- El enlace de búsqueda de Google que pasó el responsable no se abrió: se hicieron búsquedas propias.

## Videos

Los 4 que pasó el responsable están como candidatos (verificados con oEmbed el 17/12/2026): el curso completo de DeepLearning.AI (`hy8UstR2NEg`), Fazt Code (`_jJJDQOXSxM`), MoureDev (`5HaOxAAA5qI`) y BettaTech (`ElGlTv2A_bM`). La acción "Videos" mide vistas y "me gusta" y elige los 3 mejores de cada lección.

## Pendiente

- Curso de **harness** aparte (lo pidió el responsable el 17/12/2026): va después de este, enlazando SDD sin repetirlo.
- Revisar el precio real del curso de Udemy si alguna vez se puede leer su página; reemplaza al estimado.

## Registro de estado

- 17/12/2026: pedido y búsqueda de cursos. Se eligen Platzi, DeepLearning.AI, Microsoft Learn y Udemy (Skliar).
- 17/12/2026: tanda 13, 17 lecciones con subagentes en paralelo, exámenes finales y correcciones del repo (1.37.0).
