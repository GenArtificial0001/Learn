# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 130 de esos temas ya tienen su lección nueva publicada; quedan **7**, agrupados en 1 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 1 lecciones por escribir (7 temas)

1. **MLOps en Databricks: MLflow, Unity Catalog, Feature Store, pyfunc, ai_query y Genie** (7 temas)
   - `databricks-genai-engineer-associate` · Desarrollar la aplicación (30 %) · Permitir que sistemas multiagente usen Genie Spaces o APIs conversacionales
   - `databricks-genai-engineer-associate` · Armar y desplegar la aplicación (22 %) · Programar cadenas pyfunc con pre y posprocesamiento
   - `databricks-genai-engineer-associate` · Armar y desplegar la aplicación (22 %) · Registrar modelos en Unity Catalog con MLflow
   - `databricks-genai-engineer-associate` · Armar y desplegar la aplicación (22 %) · Aplicar ai_query() para inferencia por lotes
   - `databricks-ml-associate` · Machine learning en Databricks (36 %) · Tablas de Feature Store en Unity Catalog
   - `databricks-ml-associate` · Machine learning en Databricks (36 %) · Seguimiento con MLflow y registro de modelos en Unity Catalog
   - `databricks-ml-associate` · Machine learning en Databricks (36 %) · Promover modelos con alias
   - Qué tiene que enseñar: Learn explica MLOps, registro de modelos y features en general, pero no la herramienta de Databricks: seguimiento y registro con MLflow, modelos y alias en Unity Catalog, tablas de Feature Store, cadenas pyfunc, ai_query() y Genie Spaces.
