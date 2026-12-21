# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 109 de esos temas ya tienen su lección nueva publicada; quedan **0**, agrupados en 0 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 0 lecciones por escribir (0 temas)

