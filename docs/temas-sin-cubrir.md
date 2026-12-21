# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 79 de esos temas ya tienen su lección nueva publicada; quedan **30**, agrupados en 19 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 19 lecciones por escribir (30 temas)

1. **Agentes de decisión verificables: métodos formales para precisión e interpretabilidad** (1 tema)
   - `stanford-ai-graduate-certificate` · CS224V Agentic AI · Improving the accuracy and interpretability of decision-making agents through formal methods
   - Qué tiene que enseñar: Tendría que enseñar cómo especificaciones formales, lenguajes de flujo declarativos y verificación (model checking, escudos) hacen más precisos e interpretables a los agentes que toman decisiones; L-141 enseña model checking pero no aplicado a agentes con LLM.
2. **Agentes de investigación: curación de conocimiento con fuentes y descubrimiento científico** (1 tema)
   - `stanford-ai-graduate-certificate` · CS224V Agentic AI · AI-driven knowledge curation and discovery for scientific research
   - Qué tiene que enseñar: Tendría que enseñar cómo los agentes con LLM curan conocimiento con fuentes (investigación con preguntas desde varias perspectivas, esquema y redacción citada al estilo STORM) y apoyan el descubrimiento científico; C-1709 cubre solo la parte de descubrimiento.
3. **Agentes que se mejoran a sí mismos: evolución abierta, bibliotecas de habilidades y automejora** (1 tema)
   - `stanford-ai-graduate-certificate` · CS329A Self Improving AI Agents · Open-Ended Evolution of Self-Improving Agents
   - Qué tiene que enseñar: Tendría que enseñar agentes que mejoran su propio código, prompts o habilidades con evaluación automática: evolución abierta y búsqueda de novedad, bibliotecas de habilidades tipo Voyager, AlphaEvolve y la Darwin Gödel Machine, con sus riesgos.
4. **Aplicaciones de las CNN: verificación facial con redes siamesas y transferencia de estilo neuronal** (1 tema)
   - `stanford-ai-graduate-certificate` · CS230 Deep Learning · Convolutional Neural Networks and their applications (object classification, object detection, face verification, style transfer)
   - Qué tiene que enseñar: Clasificación y detección ya están en L-035, L-043 y L-063; falta explicar verificación y reconocimiento facial con redes siamesas y pérdida de tripletes, y la transferencia de estilo neuronal con matrices de Gram.
5. **Aprender de preferencias humanas: elicitación de métricas y clasificación sensible al costo** (1 tema)
   - `stanford-ai-graduate-certificate` · CS329H Machine Learning from Human Preferences · Metric elicitation, which uses human preferences to specify tradeoffs for cost-sensitive classification
   - Qué tiene que enseñar: Tendría que enseñar la elicitación de métricas: inferir con consultas de comparación de una persona qué compromiso entre errores prefiere, y usarlo para clasificación sensible al costo, junto con los modelos de comparaciones por pares que usa CS329H.
6. **Aprendizaje de modelos gráficos: estimación de parámetros y de estructura** (1 tema)
   - `stanford-ai-graduate-certificate` · CS228 Probabilistic Graphical Models: Principles and Techniques · Estimation of the parameters and the structure of graphical models
   - Qué tiene que enseñar: Tendría que enseñar máxima verosimilitud y estimación bayesiana de parámetros en redes bayesianas y modelos no dirigidos, EM con datos faltantes, y aprendizaje de estructura con puntajes (BIC), Chow-Liu y búsqueda; C-5202 lo resume en un párrafo y L-112 cubre solo EM.
7. **Aprendizaje por refuerzo multitarea: políticas condicionadas a metas, meta-RL y descubrimiento de habilidades** (1 tema)
   - `stanford-ai-graduate-certificate` · CS224R Deep Reinforcement Learning · Multi-task learning techniques: goal-conditioned RL, meta-RL, and unsupervised skill discovery
   - Qué tiene que enseñar: Tendría que enseñar RL condicionado a metas con reetiquetado retrospectivo (HER), meta-RL (MAML, RL²) y descubrimiento no supervisado de habilidades (DIAYN), como en CS224R.
8. **Aprendizaje por refuerzo responsable: especificación de recompensas, seguridad e impacto social** (1 tema)
   - `stanford-ai-graduate-certificate` · CS234 Reinforcement Learning · Ethics and Society
   - Qué tiene que enseñar: Tendría que enseñar los temas éticos propios del aprendizaje por refuerzo: especificación y hackeo de la recompensa, exploración segura, equidad en bandidos y recomendadores, y efectos sociales de las políticas desplegadas; L-065 y L-126 tratan la ética en general.
9. **Búsqueda en árbol de Monte Carlo (MCTS) y de AlphaGo a AlphaZero** (1 tema)
   - `stanford-ai-graduate-certificate` · CS234 Reinforcement Learning · Monte Carlo Tree Search and Conquering Go
   - Qué tiene que enseñar: Tendría que enseñar el algoritmo MCTS (selección con UCT, expansión, simulación y retropropagación) y cómo AlphaGo, AlphaGo Zero y AlphaZero lo combinan con redes de política y valor y self-play; hoy solo se nombra en L-006, C-1707 y C-1111.
10. **Ciencia de la medición de IA: validez, teoría de respuesta al ítem, datos sintéticos y gobernanza** (4 temas)
   - `stanford-ai-graduate-certificate` · CS321M AI Measurement Science · Content, criterion, construct, external, and consequential validity
   - `stanford-ai-graduate-certificate` · CS321M AI Measurement Science · Psychometric models for AI measurement, including item response theory and latent variable models
   - `stanford-ai-graduate-certificate` · CS321M AI Measurement Science · Synthetic data generation for evaluation and its implications
   - `stanford-ai-graduate-certificate` · CS321M AI Measurement Science · Governance and policy considerations around AI measurement
   - Qué tiene que enseñar: Tendría que enseñar los tipos de validez (de contenido, de criterio, de constructo, externa y consecuencial) aplicados a benchmarks y evaluaciones de IA.
11. **Lógica computacional: lógica relacional y de Herbrand, deducción natural de Fitch, resolución y metateoremas** (3 temas)
   - `stanford-ai-graduate-certificate` · CS157 Computational Logic · Relational Logic and Herbrand Logic
   - `stanford-ai-graduate-certificate` · CS157 Computational Logic · Entailment, consistency, natural deduction (Fitch)
   - `stanford-ai-graduate-certificate` · CS157 Computational Logic · Mathematical induction, resolution, compactness, soundness, completeness
   - Qué tiene que enseñar: Tendría que enseñar la lógica relacional y la lógica de Herbrand de CS157: sintaxis, semántica, universo y base de Herbrand, y su diferencia con la lógica de primer orden.
12. **Minería de datos masivos: LSH, MapReduce y Spark, algoritmos de minería y aprendizaje a gran escala** (4 temas)
   - `stanford-ai-graduate-certificate` · CS246 Mining Massive Data Sets · Similarity search such as locality-sensitive hashing and random hyperplanes
   - `stanford-ai-graduate-certificate` · CS246 Mining Massive Data Sets · Algorithms for large-scale mining
   - `stanford-ai-graduate-certificate` · CS246 Mining Massive Data Sets · Large-scale machine learning
   - `stanford-ai-graduate-certificate` · CS246 Mining Massive Data Sets · Submodular function optimization
   - Qué tiene que enseñar: Tendría que enseñar búsqueda de similitud a escala con MinHash y LSH por bandas para Jaccard y con hiperplanos aleatorios (SimHash) para el coseno; C-1214 cubre MinHash y LSH pero no los hiperplanos aleatorios.
13. **Modelos gráficos no dirigidos y temporales: campos aleatorios de Markov, CRF y redes bayesianas dinámicas** (1 tema)
   - `stanford-ai-graduate-certificate` · CS228 Probabilistic Graphical Models: Principles and Techniques · Bayesian networks, undirected graphical models and their temporal extensions
   - Qué tiene que enseñar: Bayes nets y HMM ya están en L-010, L-011 y L-013; falta enseñar modelos no dirigidos (campos aleatorios de Markov, factores y función de partición, CRF) y extensiones temporales como las redes bayesianas dinámicas.
14. **Métodos de momento desde las ecuaciones diferenciales: flujo del gradiente, bola pesada y Nesterov** (1 tema)
   - `stanford-ai-graduate-certificate` · CS205L Continuous Mathematical Methods with an Emphasis on Machine Learning · Momentum methods from ordinary differential equations
   - Qué tiene que enseñar: Tendría que enseñar el descenso por gradiente como flujo del gradiente, el método de la bola pesada y el momento de Nesterov como discretizaciones de una ecuación diferencial de segundo orden, y qué dice eso de su velocidad y estabilidad; L-130 solo muestra el descenso como Euler.
15. **NLP neuronal aplicado: resolución de correferencias, respuesta a preguntas y traducción automática** (1 tema)
   - `stanford-ai-graduate-certificate` · CS224N Natural Language Processing with Deep Learning · Coreference, question answering, and machine translation
   - Qué tiene que enseñar: Tendría que enseñar resolución de correferencias (menciones, modelos por pares y por spans), respuesta a preguntas extractiva y generativa (SQuAD, predicción de inicio y fin) y traducción automática neuronal con atención y BLEU, como un bloque de CS224N; hoy solo la traducción aparece en C-2308 y C-5603.
16. **Publicidad computacional: emparejamiento en línea, AdWords y bandidos** (1 tema)
   - `stanford-ai-graduate-certificate` · CS246 Mining Massive Data Sets · Computational advertising
   - Qué tiene que enseñar: Tendría que enseñar publicidad computacional: emparejamiento bipartito en línea, razón competitiva, algoritmo Balance y el problema AdWords, más subastas y bandidos para elegir anuncios.
17. **Receta práctica de deep learning: organizar el proyecto, entrenar y depurar redes neuronales** (2 temas)
   - `stanford-ai-graduate-certificate` · CS230 Deep Learning · Strategies to organize and successfully build a machine learning project
   - `stanford-ai-graduate-certificate` · CS231N Deep Learning for Computer Vision · Implementation, training and debugging
   - Qué tiene que enseñar: Tendría que enseñar la estrategia de proyecto de CS230: ortogonalización, métrica única y de satisfacción, armado de train/dev/test, comparación con el nivel humano (sesgo evitable), análisis de errores y desajuste de distribución, aprendizaje por transferencia, multitarea y de punta a punta; L-024, L-025 y L-026 cubren solo partes.
18. **Visión 3D con aprendizaje: estimación de profundidad, flujo óptico y de escena, y pose 6D de objetos** (2 temas)
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Depth estimation and optical/scene flow
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · 6D pose estimation
   - Qué tiene que enseñar: Tendría que enseñar estimación de profundidad monocular y estéreo con redes, flujo óptico (Lucas-Kanade, Horn-Schunck, RAFT) y flujo de escena 3D, con sus métricas.
19. **Visión 3D geométrica: modelos de cámara, calibración, geometría epipolar y reconstrucción estéreo** (2 temas)
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Cameras and projection models
   - `stanford-ai-graduate-certificate` · CS231A Computer Vision: From 3D Reconstruction to Recognition · Shape reconstruction from stereo
   - Qué tiene que enseñar: Tendría que enseñar el modelo estenopeico completo con distorsión, calibración (DLT y Zhang), intrínsecos y extrínsecos, puntos de fuga y métrica de una sola vista; C-5604, C-12005 y C-5301 solo lo resumen.
