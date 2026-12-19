# Módulos de programas (lecciones C-)

- **Estado:** Hecha · 368 publicadas, 0 pendientes
- **Desde:** 16/12/2026 · **Última revisión:** 18/12/2026
- **Decisión:** [0001](../decisiones/0001-nunca-solo-el-titulo.md)

## Qué hace

Cada módulo de cada programa de la sección Carreras (`data/carreras.json`) tiene su lección `C-PPMM`, que desarrolla los temas que publica la institución en su página oficial, con fuentes, cuestionario, términos y videos. Si la página no detalla el módulo, la lección lo dice.

## Cómo se trabaja

El kit y el paso a paso están en [tools/modulos/LEEME.md](../../tools/modulos/LEEME.md). Los pendientes, en orden, en `tools/pendientes_programas.txt`.

## Dónde quedó

- Última publicada en la lista de pendientes: C-2611 (versión 1.40.0). Con eso la lista quedó vacía: los 35 programas tienen todos sus módulos con lección.
- Próxima: ninguna.
- 18/12/2026: entró el programa 36, Carrera de Data Scientist de Coderhouse, completo (C-3601 a C-3646).
- 18/12/2026: entró el programa 37, ORT Argentina, Analista de Sistemas + IA & Data Science, completo (C-3701 a C-3730).
- Programas con módulos pendientes: ninguno. Un programa nuevo entra completo, con cada módulo y su lección.
- `tools/validar.py` frena si "Próxima" o la cantidad de pendientes de esta spec no coinciden con `tools/pendientes_programas.txt`.

## Registro de estado

- 16/12/2026: empieza la escritura de los módulos.
- 17/12/2026: tanda 10 (16 lecciones, hasta C-2103). Quedan 39. El kit pasa al repositorio (1.33.2).
- 17/12/2026: tanda 11 (8 lecciones, C-2104 a C-2206): Microsoft AI-103 y Google Cloud PMLE completos. Quedan 31 (1.35.0).
- 17/12/2026: tanda 12 (8 lecciones, C-2301 a C-2308, IBM). Quedan 23 (1.36.0).
- 17/12/2026: se corrigió "Dónde quedó", que seguía en C-2103 aunque el registro llegaba a C-2308. Lo encontraron las lecciones de spec-driven development (C-2703 lo usa como ejemplo de spec drift). Se sumó la compuerta en `validar.py` (1.37.0).
- 17/12/2026: tanda 13 (17 lecciones, C-2701 a C-3008): programas nuevos de spec-driven development de Platzi, DeepLearning.AI, Microsoft Learn y Udemy, completos. Ver [sdd.md](sdd.md). Quedan 23 (1.37.0).
- 17/12/2026: tanda 14 (16 lecciones, C-3101 a C-3309): programas nuevos de harness de DeepLearning.AI, Coursera (Eden Marco) y Udemy (Fikayo Adepoju), completos. Ver [harness.md](harness.md). Quedan 23 (1.38.0).
- 17/12/2026: tanda 15 (18 lecciones, C-3401 a C-3508): programas nuevos de harness de Udemy (Masterclass) y Udacity, completos. Ver [harness.md](harness.md). Quedan 23 (1.39.0).
- 17/12/2026: tanda 16 (23 lecciones, C-2309 a C-2611): se terminan IBM AI Engineering, la ruta de AI Engineering de DeepLearning.AI, los cursos de Hugging Face y Anthropic Academy. Quedan 0 (1.40.0).
- 18/12/2026: tanda 17 (46 lecciones, C-3601 a C-3646): programa nuevo, Carrera de Data Scientist de Coderhouse, completo, con su examen final. Coderhouse publica solo el título de cada módulo: cada lección lo dice y desarrolla el tema con contenido propio. Quedan 0 (1.44.0).
- 18/12/2026: tanda 18 (30 lecciones, C-3701 a C-3730): programa nuevo, ORT Argentina, Analista de Sistemas + IA & Data Science (24 materias de Analista y 6 de la Tecnicatura en IA), completo, con su examen final. ORT publica solo el nombre de cada materia (y una descripción corta en las 6 de IA): cada lección lo dice y desarrolla la materia con contenido propio. Quedan 0 (1.45.0).
- 19/12/2026: tanda 19 (5 lecciones: C-3804, C-3805, C-3806, C-4003 y C-4302): etapas de investigación de los doctorados de CMU, MIT y Oxford que Learn no cubría (oratoria y escritura científica, propuesta de tesis, tesis y defensa, examen de calificación, mini-proyectos). Los otros módulos de los 12 doctorados van con desarrollo + "Estudialo en Learn" (decisión 0021). Quedan 0 (1.53.0).
