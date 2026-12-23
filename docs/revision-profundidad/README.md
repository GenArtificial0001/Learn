# Revisión de profundidad del Programa de Estudio Learn (23/12/2026)

Pedido del responsable: revisar si las lecciones llegan al nivel del programa de cada tema, no solo si lo nombran.

- Muestra al azar (semilla 2312): 10 temas por escalón, 70 en total (`muestra.json`).
- Criterio: "completo" = lo explica al nivel del programa (en doctorado y maestría, con formalización o resultados y un ejercicio o caso; en cursos y certificaciones, con el procedimiento concreto que se evalúa); "superficial" = lo nombra o lo trata a menor nivel; "falta" = la lección asignada no lo trata.
- Resultado: 37 completos, 26 superficiales y 7 que faltan (la lección vinculada trata otro tema).

| Escalón | Completos | Superficiales | Faltan |
|---|---|---|---|
| Doctorado | 8 | 2 | 0 |
| Maestrías | 1 | 9 | 0 |
| Posgrados | 1 | 6 | 3 |
| Universitario | 4 | 3 | 3 |
| Terciario | 10 | 0 | 0 |
| Certificaciones | 6 | 3 | 1 |
| Cursos | 7 | 3 | 0 |

Cada archivo `<escalon>.json` lista, por tema, qué falta y dónde conviene agregarlo. Dos hallazgos generales: varias lecciones de maestría resumen entre 5 y 15 materias y dan un párrafo a cada una, y `temas_lecciones` a veces vincula una lección que trata otro tema (la buena existe o falta escribirla). Pendiente: que el responsable decida si se arregla solo la muestra o se revisan todos los temas.
