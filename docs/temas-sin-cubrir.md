# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 97 de esos temas ya tienen su lección nueva publicada; quedan **12**, agrupados en 9 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 9 lecciones por escribir (12 temas)

1. **Aplicaciones de las CNN: verificación facial con redes siamesas y transferencia de estilo neuronal** (1 tema)
   - `stanford-ai-graduate-certificate` · CS230 Deep Learning · Convolutional Neural Networks and their applications (object classification, object detection, face verification, style transfer)
   - Qué tiene que enseñar: Clasificación y detección ya están en L-035, L-043 y L-063; falta explicar verificación y reconocimiento facial con redes siamesas y pérdida de tripletes, y la transferencia de estilo neuronal con matrices de Gram.
2. **Aprender de preferencias humanas: elicitación de métricas y clasificación sensible al costo** (1 tema)
   - `stanford-ai-graduate-certificate` · CS329H Machine Learning from Human Preferences · Metric elicitation, which uses human preferences to specify tradeoffs for cost-sensitive classification
   - Qué tiene que enseñar: Tendría que enseñar la elicitación de métricas: inferir con consultas de comparación de una persona qué compromiso entre errores prefiere, y usarlo para clasificación sensible al costo, junto con los modelos de comparaciones por pares que usa CS329H.
3. **Búsqueda en árbol de Monte Carlo (MCTS) y de AlphaGo a AlphaZero** (1 tema)
   - `stanford-ai-graduate-certificate` · CS234 Reinforcement Learning · Monte Carlo Tree Search and Conquering Go
   - Qué tiene que enseñar: Tendría que enseñar el algoritmo MCTS (selección con UCT, expansión, simulación y retropropagación) y cómo AlphaGo, AlphaGo Zero y AlphaZero lo combinan con redes de política y valor y self-play; hoy solo se nombra en L-006, C-1707 y C-1111.
4. **Métodos de momento desde las ecuaciones diferenciales: flujo del gradiente, bola pesada y Nesterov** (1 tema)
   - `stanford-ai-graduate-certificate` · CS205L Continuous Mathematical Methods with an Emphasis on Machine Learning · Momentum methods from ordinary differential equations
   - Qué tiene que enseñar: Tendría que enseñar el descenso por gradiente como flujo del gradiente, el método de la bola pesada y el momento de Nesterov como discretizaciones de una ecuación diferencial de segundo orden, y qué dice eso de su velocidad y estabilidad; L-130 solo muestra el descenso como Euler.
5. **NLP neuronal aplicado: resolución de correferencias, respuesta a preguntas y traducción automática** (1 tema)
   - `stanford-ai-graduate-certificate` · CS224N Natural Language Processing with Deep Learning · Coreference, question answering, and machine translation
   - Qué tiene que enseñar: Tendría que enseñar resolución de correferencias (menciones, modelos por pares y por spans), respuesta a preguntas extractiva y generativa (SQuAD, predicción de inicio y fin) y traducción automática neuronal con atención y BLEU, como un bloque de CS224N; hoy solo la traducción aparece en C-2308 y C-5603.
6. **Publicidad computacional: emparejamiento en línea, AdWords y bandidos** (1 tema)
   - `stanford-ai-graduate-certificate` · CS246 Mining Massive Data Sets · Computational advertising
   - Qué tiene que enseñar: Tendría que enseñar publicidad computacional: emparejamiento bipartito en línea, razón competitiva, algoritmo Balance y el problema AdWords, más subastas y bandidos para elegir anuncios.
7. **Receta práctica de deep learning: organizar el proyecto, entrenar y depurar redes neuronales** (2 temas)
   - `stanford-ai-graduate-certificate` · CS230 Deep Learning · Strategies to organize and successfully build a machine learning project
   - `stanford-ai-graduate-certificate` · CS231N Deep Learning for Computer Vision · Implementation, training and debugging
   - Qué tiene que enseñar: Tendría que enseñar la estrategia de proyecto de CS230: ortogonalización, métrica única y de satisfacción, armado de train/dev/test, comparación con el nivel humano (sesgo evitable), análisis de errores y desajuste de distribución, aprendizaje por transferencia, multitarea y de punta a punta; L-024, L-025 y L-026 cubren solo partes.
8. **Visión 3D con aprendizaje: estimación de profundidad, flujo óptico y de escena, y pose 6D de objetos** (2 temas)
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Depth estimation and optical/scene flow
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · 6D pose estimation
   - Qué tiene que enseñar: Tendría que enseñar estimación de profundidad monocular y estéreo con redes, flujo óptico (Lucas-Kanade, Horn-Schunck, RAFT) y flujo de escena 3D, con sus métricas.
9. **Visión 3D geométrica: modelos de cámara, calibración, geometría epipolar y reconstrucción estéreo** (2 temas)
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Cameras and projection models
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Shape reconstruction from stereo
   - Qué tiene que enseñar: Tendría que enseñar el modelo estenopeico completo con distorsión, calibración (DLT y Zhang), intrínsecos y extrínsecos, puntos de fuga y métrica de una sola vista; C-5604, C-12005 y C-5301 solo lo resumen.
