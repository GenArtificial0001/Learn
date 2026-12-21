# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 102 de esos temas ya tienen su lección nueva publicada; quedan **7**, agrupados en 4 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 4 lecciones por escribir (7 temas)

1. **Publicidad computacional: emparejamiento en línea, AdWords y bandidos** (1 tema)
   - `stanford-ai-graduate-certificate` · CS246 Mining Massive Data Sets · Computational advertising
   - Qué tiene que enseñar: Tendría que enseñar publicidad computacional: emparejamiento bipartito en línea, razón competitiva, algoritmo Balance y el problema AdWords, más subastas y bandidos para elegir anuncios.
2. **Receta práctica de deep learning: organizar el proyecto, entrenar y depurar redes neuronales** (2 temas)
   - `stanford-ai-graduate-certificate` · CS230 Deep Learning · Strategies to organize and successfully build a machine learning project
   - `stanford-ai-graduate-certificate` · CS231N Deep Learning for Computer Vision · Implementation, training and debugging
   - Qué tiene que enseñar: Tendría que enseñar la estrategia de proyecto de CS230: ortogonalización, métrica única y de satisfacción, armado de train/dev/test, comparación con el nivel humano (sesgo evitable), análisis de errores y desajuste de distribución, aprendizaje por transferencia, multitarea y de punta a punta; L-024, L-025 y L-026 cubren solo partes.
3. **Visión 3D con aprendizaje: estimación de profundidad, flujo óptico y de escena, y pose 6D de objetos** (2 temas)
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Depth estimation and optical/scene flow
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · 6D pose estimation
   - Qué tiene que enseñar: Tendría que enseñar estimación de profundidad monocular y estéreo con redes, flujo óptico (Lucas-Kanade, Horn-Schunck, RAFT) y flujo de escena 3D, con sus métricas.
4. **Visión 3D geométrica: modelos de cámara, calibración, geometría epipolar y reconstrucción estéreo** (2 temas)
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Cameras and projection models
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Shape reconstruction from stereo
   - Qué tiene que enseñar: Tendría que enseñar el modelo estenopeico completo con distorsión, calibración (DLT y Zhang), intrínsecos y extrínsecos, puntos de fuga y métrica de una sola vista; C-5604, C-12005 y C-5301 solo lo resumen.
