# Harness de agentes (programas 31 a 35)

- **Estado:** En curso · 3 de 5 programas publicados (16 lecciones, C-3101 a C-3309); faltan 34 (Udemy, Masterclass) y 35 (Udacity)
- **Desde:** 17/12/2026 · **Última revisión:** 17/12/2026
- **Decisión:** [0016](../decisiones/0016-harness-como-curso-aparte.md)
- **Relacionada:** [sdd.md](sdd.md) (el curso de spec-driven development, que este enlaza sin repetir)

## Qué pidió el responsable

"Viendo esto también harness necesita un curso aparte" (17/12/2026, con una captura de un post de LinkedIn sobre harness agéntico). Pasó dos cursos de Udemy, un informe de LangChain, una página de producto y una búsqueda de videos. Cuando se le mostraron los cursos encontrados, contestó: "Perfecto incluye precios si lo tienen".

## Qué es y cómo se separa de SDD

SDD dice **qué** construir y con qué criterio de "listo". El harness es todo lo que rodea al modelo para que lo haga bien y de forma segura: el bucle, las herramientas y sus permisos, las restricciones, el contexto y la memoria, la verificación determinística y los tests, las evals, los bucles de corrección, la observabilidad y el control humano. Las lecciones de harness enlazan las de SDD (C-2701 a C-3008) por id cuando el tema las toca, sin repetirlas.

## Programas

| # | Programa | Institución | Módulos | Lecciones | Precio en el contador |
|---|---|---|---|---|---|
| 31 | Agent Harness Engineering | DeepLearning.AI (Andrew Ng) | 3 (agrupados por Learn) | C-3101 a C-3103 | Gratis en el contador: la membresía Pro ya se suma en el programa 24 |
| 32 | AI Agent System Design: Agent Harnesses, Skills & Middleware | Eden Marco, en Coursera | 4 | C-3201 a C-3204 | Gratis en el contador: inscripción gratis y Coursera Plus ya se suma en el programa 23 |
| 33 | Agentic Harness Engineering: Harness Design for AI Engineers | Fikayo Adepoju, en Udemy | 9 (la introducción va con la primera sección) | C-3301 a C-3309 | US$119,99 de lista |
| 34 | Harness Engineering Masterclass: AI Coding Agents | Data Science Academy y School of AI, en Udemy | pendiente | pendiente | pendiente (estimado) |
| 35 | Harness Engineering with Claude and Claude Code | Udacity | pendiente | pendiente | US$999 (pago único de un curso) |

- **Precios.** Udemy no deja leer precios desde acá: el de Adepoju (US$119,99, "Original Price") se leyó en coursecouponclub.com, que copia el precio de lista de Udemy; no se usa ningún cupón. El de Udacity (US$999 pago único por curso; US$249 por mes la suscripción) sale de una nota de Gizmodo del 28/9/2026, porque la página de planes de Udacity no carga los montos. La Masterclass no muestra precio en ningún lado: va estimada con el de Adepoju (mismo tema, misma plataforma, duración parecida), según la decisión [0012](../decisiones/0012-precios-estimados.md).
- **DeepLearning.AI y Coursera no suman** aunque cobren: sus membresías (Pro y Coursera Plus) ya están en el total una vez. Sumarlas de nuevo contaría dos veces la misma suscripción.
- **Ejemplo práctico: el propio harness de Learn.** Cada lección tiene bloques "En Learn" con fragmentos textuales del repositorio: `AGENTS.md` y `CLAUDE.md` (`@AGENTS.md`) como instrucciones, la pausa de subidas y las reglas de `UPDATE.md` como restricciones, `tools/validar.py` y las acciones "Validar" y "Videos" como compuertas y bucles de corrección, `STATUS.md`, specs y decisiones como memoria entre sesiones, el kit `tools/modulos/` como subagentes en paralelo, y lo que decide solo el responsable como control humano. Cada lección dice también lo que le falta al harness de Learn.
- **Exámenes finales** de los programas 31 a 33 en `data/examenes/` (15 preguntas integradoras cada uno).

## Lo que encontraron las lecciones (y qué se hizo)

- **C-3006 citaba "las últimas 12 líneas" de `tools/validar.py`**, que ya no coincidían desde que se sumó `validar_spec_modulos()`. Se actualizó el fragmento (1.38.0).
- **`STATUS.md` decía "Curso de harness: pedido, sin empezar"** mientras se escribía. C-3103 lo usa como ejemplo real de memoria que se desactualiza; se corrige en cada subida.
- **Restricciones que son solo texto.** La pausa de subidas y la prohibición de tocar la configuración de GitHub dependen de que el agente las lea y las cumpla; no hay código que lo impida. El chequeo de claves de `validar.py` reconoce solo cuatro prefijos (no `AKIA` de AWS ni tokens de GitHub). Quedan anotados como lo que le falta al harness de Learn; no se cambiaron.
- **Variante del diccionario.** "skill discovery" es variante de `descubrimiento-no-supervisado-de-habilidades` (aprendizaje por refuerzo); en un texto de agentes enlaza ese concepto. Se dejó como está y el término nuevo `descubrimiento-de-skills` no la usa.
- **Diferencias entre los cursos y la documentación oficial**, dichas en cada lección: en Deep Agents la planificación (`TodoListMiddleware`) es opcional desde la 0.7 y la CLI hoy se llama Deep Agents Code (`dcode`); el Ralph Loop original es un bucle de Bash afuera del agente y el curso de Udemy lo usa adentro del harness; los modelos K2 de Kimi se retiran a fin de diciembre de 2026.

## Referencias revisadas que no son programas

- **Post de LinkedIn** que originó el pedido: es una opinión. No es fuente ni programa.
- **Informe "State of Agent Engineering" de LangChain** (https://info.langchain.com/guide/state-of-agent-engineering-2027): es un informe, no un curso; no va al contador. La página se lee sin formulario y las lecciones citan solo lo que dice ahí (más de 1.100 profesionales encuestados, 87 % usa evals, 70 % jueces LLM, 55 % expertos del tema, y seguridad y gobierno como primer freno). No dice la fecha de la encuesta.
- **qualityclouds.ai (AI SDLC)**: página de producto. No es programa ni va al contador.
- La búsqueda de Google Videos que pasó el responsable no se abrió tal cual: se hicieron búsquedas propias de videos y el video que apuntaba (`yVH9jrmUhAE`, EvoAcademy) se verificó con oEmbed.

## Cursos revisados y no incluidos (por ahora)

- **Maven, "Harness Engineering: Designing the Operating Layer for Reliable Agents"** (Reganti y Badam, US$1.000): temario casi todo oculto.
- **Maven, taller de un día de Fikayo Adepoju** (US$500): es la versión en vivo del curso de Udemy que ya está.
- **Frontend Masters, "Harness Engineering & Agent Orchestration"** (Scott Moss, 5 h): temario completo pero precio por suscripción no visible; candidato para una tanda futura.
- **O'Reilly (eventos en vivo), Educative, Baeldung, Leanpub, otros de Udemy**: aparecieron en la búsqueda y no se revisaron en detalle.

## Pendiente

- Programas 34 (Masterclass, 10 de 14 secciones visibles; las 4 ocultas no se inventan) y 35 (Udacity, 16 lecciones agrupadas en 8 módulos), con sus exámenes.
- Si el precio de lista de Udemy de Adepoju (US$119,99) sirve como comparable, el estimado del curso de SDD de Skliar (US$399,99, de InformIT) podría bajar. Lo decide el responsable.

## Registro de estado

- 17/12/2026: pedido, búsqueda de cursos y respuesta del responsable ("Perfecto incluye precios si lo tienen").
- 17/12/2026: tanda 14, programas 31 a 33, 16 lecciones con subagentes en paralelo y sus exámenes finales (1.38.0).
