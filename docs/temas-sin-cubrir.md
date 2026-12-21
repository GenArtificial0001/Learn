# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 109 de esos temas ya tienen su lección nueva publicada; quedan **21**, agrupados en 9 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 9 lecciones por escribir (21 temas)

1. **ANOVA y análisis de datos de encuestas** (2 temas)
   - `itba-especializacion-ciencia-de-datos` · Fundamentos de Análisis de Datos · Análisis de varianza (ANOVA)
   - `itba-especializacion-ciencia-de-datos` · Fundamentos de Análisis de Datos · Análisis de datos de encuestas
   - Qué tiene que enseñar: ANOVA de uno y dos factores, supuestos y comparaciones múltiples; diseño muestral, ponderaciones, error de muestreo y análisis de encuestas.
2. **Almacenes de datos: diseño físico, particiones y entornos OLAP** (2 temas)
   - `itba-especializacion-ciencia-de-datos` · Almacenes de Datos y Procesamiento Analítico en Línea · Diseño físico y particiones
   - `itba-especializacion-ciencia-de-datos` · Almacenes de Datos y Procesamiento Analítico en Línea · Entornos avanzados para OLAP: herramientas comerciales y de código abierto
   - Qué tiene que enseñar: Índices, vistas materializadas, particiones, esquemas estrella, copo de nieve y constelación, y herramientas OLAP comerciales y de código abierto.
3. **Big Data: qué es, las 4 V, clusters MPP, Hadoop y los lenguajes HiveQL y Pig Latin** (4 temas)
   - `itba-especializacion-ciencia-de-datos` · Herramientas de Procesamiento para Grandes Volúmenes de Datos · Clusters para programación masivamente paralela (MPP)
   - `itba-especializacion-ciencia-de-datos` · Herramientas de Procesamiento para Grandes Volúmenes de Datos · Conceptos fundamentales de Big Data: velocidad, volumen, variedad y veracidad
   - `itba-especializacion-ciencia-de-datos` · Herramientas de Procesamiento para Grandes Volúmenes de Datos · Qué es y qué no es Big Data
   - `itba-especializacion-ciencia-de-datos` · Herramientas de Procesamiento para Grandes Volúmenes de Datos · Lenguajes de alto nivel: HiveQL y Pig Latin
   - Qué tiene que enseñar: Qué es y qué no es Big Data, volumen, velocidad, variedad y veracidad, arquitectura MPP frente a Hadoop/YARN, y consultas con HiveQL y Pig Latin.
4. **Datos espaciales: bases de datos espaciales, data warehouses espaciales y OLAP sobre GIS** (3 temas)
   - `itba-especializacion-ciencia-de-datos` · Análisis de Datos Científicos y Geográficos · Bases de datos espaciales
   - `itba-especializacion-ciencia-de-datos` · Análisis de Datos Científicos y Geográficos · Data warehouses espaciales
   - `itba-especializacion-ciencia-de-datos` · Análisis de Datos Científicos y Geográficos · OLAP sobre GIS
   - Qué tiene que enseñar: Tipos de datos geométricos, índices espaciales (R-tree), PostGIS y consultas espaciales, data warehouses con dimensiones espaciales y OLAP sobre GIS (SOLAP).
5. **Generación de reglas: aprendizaje de reglas de clasificación y de asociación** (1 tema)
   - `itba-especializacion-ciencia-de-datos` · Técnicas y Algoritmos de Aprendizaje Automático · Generación de reglas
   - Qué tiene que enseñar: Cobertura secuencial, RIPPER, reglas a partir de árboles, métricas de cobertura y precisión, y reglas de asociación como contraste.
6. **Herramientas ETL: SQL Server Integration Services y Talend** (2 temas)
   - `itba-especializacion-ciencia-de-datos` · Diseño e Implementación de Procesos de Extracción, Transformación y Carga de Grandes Volúmenes de Datos · Herramientas comerciales: MS Integration Services
   - `itba-especializacion-ciencia-de-datos` · Diseño e Implementación de Procesos de Extracción, Transformación y Carga de Grandes Volúmenes de Datos · Herramientas de código abierto: Talend
   - Qué tiene que enseñar: Qué resuelven las herramientas ETL, paquetes y flujos de SSIS, trabajos de Talend, y cómo se comparan con escribir el ETL en código.
7. **Java para implementar algoritmos: tipos, clases, colecciones y estructuras de datos** (1 tema)
   - `itba-especializacion-ciencia-de-datos` · Nivelación · Implementación de algoritmos simples en Java
   - Qué tiene que enseñar: Sintaxis de Java, tipos, clases y objetos, colecciones y cómo implementar algoritmos simples (búsqueda, ordenamiento, recorridos) comparándolo con Python.
8. **Metodología de la investigación: tipos de investigación, instrumentos de recolección de datos y reporte final** (3 temas)
   - `itba-especializacion-ciencia-de-datos` · Taller de Trabajo Final Integrador (TFI) · Tipos de investigaciones
   - `itba-especializacion-ciencia-de-datos` · Taller de Trabajo Final Integrador (TFI) · Instrumentos de recolección de datos: ventajas y limitaciones
   - `itba-especializacion-ciencia-de-datos` · Taller de Trabajo Final Integrador (TFI) · Elaboración del reporte final
   - Qué tiene que enseñar: Investigación exploratoria, descriptiva, correlacional y explicativa; encuestas, entrevistas, observación y datos secundarios con sus ventajas y límites; estructura de un reporte final.
9. **Visualización de la información: tablas, jerarquías, redes, grandes volúmenes y herramientas** (3 temas)
   - `itba-especializacion-ciencia-de-datos` · Visualización de la información · Visualización de tablas, jerarquías y redes
   - `itba-especializacion-ciencia-de-datos` · Visualización de la información · Representación eficiente de la información: sumarización y visualización de grandes volúmenes de datos
   - `itba-especializacion-ciencia-de-datos` · Visualización de la información · Prácticas con d3js, jit, Processing, Google Visualization API, Tableau, Fusion Tables y QGIS
   - Qué tiene que enseñar: Cómo visualizar tablas, jerarquías y redes, cómo resumir y mostrar grandes volúmenes de datos, y prácticas con d3.js, Tableau, Google Charts y QGIS.
