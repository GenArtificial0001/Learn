# Módulos de programas (lecciones C-)

- **Estado:** En curso · 269 publicadas, 23 pendientes
- **Desde:** 16/12/2026 · **Última revisión:** 17/12/2026
- **Decisión:** [0001](../decisiones/0001-nunca-solo-el-titulo.md)

## Qué hace

Cada módulo de cada programa de la sección Carreras (`data/carreras.json`) tiene su lección `C-PPMM`, que desarrolla los temas que publica la institución en su página oficial, con fuentes, cuestionario, términos y videos. Si la página no detalla el módulo, la lección lo dice.

## Cómo se trabaja

El kit y el paso a paso están en [tools/modulos/LEEME.md](../../tools/modulos/LEEME.md). Los pendientes, en orden, en `tools/pendientes_programas.txt`.

## Dónde quedó

- Última publicada en la lista de pendientes: C-2308 (versión 1.36.0). Los programas 27 a 30 (spec-driven development) entraron completos en la 1.37.0, cada módulo con su lección.
- Próxima: C-2309.
- Programas con módulos pendientes: IBM AI Engineering, DeepLearning.AI (ruta de AI Engineering), Hugging Face y Anthropic Academy. Estos no se pueden certificar hasta completarlos.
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
