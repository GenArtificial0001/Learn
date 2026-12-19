# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, los separó en 61 requisitos o trámites (no son temas para estudiar), 81 que ya cubre alguna lección de Learn (se sumaron a la materia) y **81 que de verdad faltan**. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

Abajo, las lecciones nuevas que hay que escribir, cada una con los temas que cubre. Cuando una se publica: se suma al módulo que corresponda de `data/temario.json`, en `cobertura_manual.json` se cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas, se corre `python3 tools/cobertura_temas.py` y se saca de esta lista.

## 50 lecciones por escribir (81 temas)

1. **Algoritmos avanzados y teoría de la complejidad computacional** (1 tema)
   - `tsinghua-phd-computer-science` · Electivas académicas · Advanced Theoretical Computer Science
   - Qué tiene que enseñar: Clases P, NP, PSPACE y BPP, reducciones y NP-completitud, algoritmos aleatorizados y de aproximación, más allá de lo que nombran L-082, L-090 y L-091.
2. **Algoritmos avanzados: flujos en redes, algoritmos aleatorizados y de aproximación** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Computation-centric (computación) · Design and Analysis of Algorithms
   - Qué tiene que enseñar: Enseñar, sobre C-1801 y C-5702, flujo máximo y corte mínimo, análisis amortizado, algoritmos aleatorizados y de aproximación con demostraciones de correctitud y costo.
3. **Análisis numérico: errores, raíces, interpolación, integración y ecuaciones diferenciales** (1 tema)
   - `tsinghua-phd-computer-science` · Materias académicas fundamentales · Numerical Analysis (análisis numérico)
   - Qué tiene que enseñar: Punto flotante y condicionamiento, bisección y Newton, interpolación y splines, integración numérica, sistemas lineales iterativos y métodos para ecuaciones diferenciales.
4. **Análisis real: números reales, espacios métricos, convergencia y medida** (1 tema)
   - `uba-lic-ciencias-de-datos` · Análisis Avanzado · Análisis Avanzado
   - Qué tiene que enseñar: Enseñar números reales y cardinalidad, espacios métricos, convergencia, continuidad y compacidad rigurosas, convergencia uniforme de funciones e integral y medida como base de la probabilidad moderna.
5. **Arquitecturas de agentes autónomos y robótica cognitiva: percibir, planificar, ejecutar y monitorear** (2 temas)
   - `cmu-bs-ai` · Grupo de electivas: Decision Making and Robotics · 15-482 Autonomous Agents
   - `cmu-bs-ai` · Grupo de electivas: Decision Making and Robotics · 15-494 Cognitive Robotics
   - Qué tiene que enseñar: Enseñar cómo se arma un agente que actúa solo durante mucho tiempo en el mundo físico: arquitecturas sentir-planificar-actuar y en capas, ejecución y monitoreo de planes, recuperación de fallas y máquinas de estados o árboles de comportamiento.
6. **Biología computacional: secuencias, estructuras y redes** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Computational Biology 计算生物学
   - Qué tiene que enseñar: Tema de otra disciplina (biología) donde se aplica IA: alineamiento de secuencias, filogenia, predicción de estructura de proteínas (AlphaFold) y redes biológicas.
7. **Calibración de probabilidades: Platt, regresión isotónica y diagramas de confiabilidad** (1 tema)
   - `fiuba-ceia` · Aprendizaje de máquina I · Calibración de modelos
   - Qué tiene que enseñar: Enseñar por qué un clasificador puede ordenar bien y dar probabilidades mal calibradas, cómo medirlo (diagrama de confiabilidad, ECE, Brier) y cómo corregirlo con Platt scaling, regresión isotónica y temperature scaling sobre un conjunto de validación.
8. **Ciencia cognitiva computacional: modelos de cómo perciben, aprenden y razonan las personas** (3 temas)
   - `edinburgh-bsc-ai` · Optativas de IA de tercer año · Computational Cognitive Science
   - `hitotsubashi-social-data-science` · IA e información (materias avanzadas) · Cognitive Science (認知科学)
   - `mit-6-4-ai-decision-making` · Centro Human-centric (personas y sociedad) · Computational Cognitive Science
   - Qué tiene que enseñar: Enseñar modelos computacionales de la mente: aprendizaje de conceptos con pocos ejemplos, razonamiento probabilístico bayesiano, lenguaje e inferencia de intenciones, y qué le enseñan a la IA.
9. **Ciencia de redes: estructura, difusión y comportamiento en redes** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Human-centric (personas y sociedad) · Networks
   - Qué tiene que enseñar: Enseñar cómo se forman las redes sociales, económicas y tecnológicas (mundo pequeño, libre de escala), centralidad, difusión de información y contagio, y juegos entre agentes conectados.
10. **Complejidad computacional: P, NP, NP-completitud y reducciones** (2 temas)
   - `cmu-bs-ai` · 15-251 Great Ideas in Theoretical Computer Science · 15-251 Great Ideas in Theoretical Computer Science
   - `mit-6-4-ai-decision-making` · Centro Computation-centric (computación) · Computability and Complexity Theory
   - Qué tiene que enseñar: Enseñar, sobre la computabilidad de L-091, las clases P y NP, reducciones polinomiales, NP-completitud (SAT, Cook-Levin), y su consecuencia práctica en IA: buscar heurísticas o aproximaciones para planificación, CSP e inferencia.
11. **Computación cuántica: qubits, compuertas y algoritmos de Shor y Grover** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Quantum Computer Science 量子计算机科学
   - Qué tiene que enseñar: Enseñar qubits y superposición, entrelazamiento, compuertas y circuitos cuánticos, los algoritmos de Deutsch-Jozsa, Grover y Shor y los límites reales del hardware actual.
12. **Computación gráfica: transformaciones, iluminación, renderizado y animación** (2 temas)
   - `mit-6-4-ai-decision-making` · Centro Model-centric (modelos) · Computer Graphics
   - `tsinghua-clase-ia` · Electivas de computación, teoría y sistemas · Advanced Computer Graphics 高等计算机图形学
   - Qué tiene que enseñar: Enseñar el pipeline gráfico: transformaciones y cámaras, rasterización, modelos de iluminación, trazado de rayos, texturas y animación, y su vínculo con datos sintéticos y render neuronal.
13. **Conducción autónoma: percepción, predicción, planificación y control** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Autonomous Driving 自动驾驶
   - Qué tiene que enseñar: Enseñar el stack de un auto autónomo: fusión de sensores y percepción, predicción de trayectorias de otros agentes, planificación de movimiento y control, y cómo se valida su seguridad.
14. **Cultura y sociedad chinas (otra disciplina)** (1 tema)
   - `tsinghua-phd-computer-science` · Materias obligatorias (compulsory subjects) · Chinese Culture and Society (cultura y sociedad chinas)
   - Qué tiene que enseñar: Es de otra disciplina (ciencias sociales): historia, filosofía, sociedad y economía de la China contemporánea.
15. **Cálculo en varias variables: derivadas parciales, integrales múltiples y cálculo vectorial** (4 temas)
   - `cmu-bs-ai` · 21-259 Calculus in Three Dimensions · 21-259 Calculus in Three Dimensions
   - `hitotsubashi-social-data-science` · Matemática e informática comunes de la universidad · Calculus I and II (微分積分Ⅰ・Ⅱ)
   - `jku-bsc-ai` · Mathematics for AI I, II y III · Mathematics for AI II
   - `uba-lic-ciencias-de-datos` · Análisis I y Análisis II · Análisis II
   - Qué tiene que enseñar: Enseñar funciones de varias variables, curvas de nivel, derivadas parciales, gradiente, derivada direccional, regla de la cadena multivariable, extremos con multiplicadores de Lagrange e integrales dobles y triples.
16. **Dinámica y control de robots: del PID al control óptimo y los robots subactuados** (1 tema)
   - `mit-phd-eecs-ai` · Evaluación de calificación técnica (TQE): cuatro materias de posgrado · Grupo 3 (cont.): 6.4212 Robotic Manipulation; 6.8200 Sensorimotor Learning; 6.8210 Underactuated Robotics; 6.8410 Shape Analysis; 6.8420 Computational Design an
   - Qué tiene que enseñar: Dinámica de manipuladores, control PID, LQR y control predictivo, optimización de trayectorias y robots subactuados, como complemento de C-12004 y C-5604.
17. **Diseño y fabricación computacional: geometría, impresión 3D y optimización de formas** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Model-centric (modelos) · Computational Design and Fabrication
   - Qué tiene que enseñar: Tema de otra disciplina (diseño e ingeniería mecánica) cercana a la IA: representación geométrica, fabricación digital, simulación y optimización de formas.
18. **Fotografía computacional: HDR, panorámicas y edición en el dominio del gradiente** (1 tema)
   - `cmu-bs-ai` · Grupo de electivas: Perception and Language · 15-463 Computational Photography
   - Qué tiene que enseñar: Enseñar el pipeline de la cámara, HDR y mapeo de tonos, alineación con homografías y armado de panorámicas, edición en el dominio del gradiente (Poisson blending) y cámaras no convencionales.
19. **Fundamentos de computación gráfica: transformaciones, rasterización y trazado de rayos** (1 tema)
   - `tsinghua-phd-computer-science` · Electivas académicas · Fundamentals of Computer Graphics
   - Qué tiene que enseñar: Transformaciones homogéneas, pipeline gráfico, rasterización, curvas y superficies, iluminación y trazado de rayos con código.
20. **Hardware para IA: de lenguajes de descripción de hardware a FPGA y aceleradores** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Introduction to AI Chips: From HDL to FPGA 人工智能芯片入门
   - Qué tiene que enseñar: Enseñar cómo se diseña hardware digital con Verilog o VHDL, cómo se sintetiza en una FPGA y cómo se arma un acelerador simple de multiplicación de matrices para redes neuronales.
21. **IA aplicada al agro: agricultura digital y de precisión** (1 tema)
   - `fiuba-ceia` · Asignaturas optativas (se eligen 2) · Agricultura digital
   - Qué tiene que enseñar: Tema de otra disciplina (agronomía) con aplicación de IA: sistemas agropecuarios, teledetección con satélites y drones (NDVI), sensores, estimación de rindes y ganadería de precisión.
22. **IA cooperativa: teoría de juegos, dilemas sociales y aprendizaje multiagente** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Cooperative AI: Foundations & Frontiers
   - Qué tiene que enseñar: Juegos de suma no cero, equilibrios, dilemas sociales, diseño de mecanismos, comunicación y cooperación entre agentes artificiales y con personas.
23. **IA en el borde: deep learning en sistemas distribuidos y con pocos recursos** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Deep Learning in Distributed & Constrained Systems
   - Qué tiene que enseñar: Cuantización, poda, destilación, aprendizaje federado y despliegue en dispositivos (ONNX, TensorRT), integrando lo disperso en C-1509, C-1507 y C-1403.
24. **IA para biología computacional: secuencias, proteínas y fármacos** (2 temas)
   - `mit-phd-eecs-ai` · Evaluación de calificación técnica (TQE): cuatro materias de posgrado · Grupo 3 (cont.): 6.8700 Advanced Computational Biology: Genomes, Networks, Evolution; 6.8710 Generative AI for Biology; 6.S977 Ethical Machine Learning in Human
   - `tsinghua-phd-computer-science` · Electivas académicas · Hot Topics in Computational Biology
   - Qué tiene que enseñar: Otra disciplina aplicada (biología): alineamiento de secuencias, evolución, predicción de estructura de proteínas, diseño de moléculas y modelos generativos para biología.
25. **Idioma chino (otra disciplina)** (1 tema)
   - `tsinghua-phd-computer-science` · Materias obligatorias (compulsory subjects) · Chinese Language (idioma chino)
   - Qué tiene que enseñar: Es de otra disciplina (lengua): pinyin y tonos, caracteres y gramática básica del mandarín.
26. **Inferencia bayesiana: prior, posterior, MAP y modelos conjugados** (1 tema)
   - `mit-6-4-ai-decision-making` · Probabilidad (6.3700, 6.3800 o 18.05) · 6.3800 Introduction to Inference
   - Qué tiene que enseñar: Enseñar inferencia bayesiana completa: prior, verosimilitud y posterior, modelos conjugados (beta-binomial, normal-normal), estimación MAP, intervalos creíbles y su comparación con la inferencia frecuentista de L-070 y L-071.
27. **Inferencia causal para evaluar políticas: experimentos, diferencias en diferencias y variables instrumentales** (2 temas)
   - `hitotsubashi-social-data-science` · Ciencias sociales con datos (materias avanzadas) · Evidence-Based Science and Technology Policy (エビデンスに基づく科学技術政策)
   - `hitotsubashi-social-data-science` · Ciencias sociales con datos (materias avanzadas) · Quantitative Political Science (計量政治学)
   - Qué tiene que enseñar: Es en parte de otra disciplina (políticas públicas); la lección enseñaría a estimar efectos con experimentos aleatorizados, diferencias en diferencias, regresión discontinua y variables instrumentales, aplicados a evaluar políticas de ciencia y tecnología.
28. **Interacción humano-IA: confianza, explicaciones y control en productos y robots** (3 temas)
   - `cmu-bs-ai` · Grupo de electivas: Human-AI Interaction · 05-317 Design of Artificial Intelligence Products
   - `cmu-bs-ai` · Grupo de electivas: Human-AI Interaction · 05-318 Human-AI Interaction
   - `cmu-bs-ai` · Grupo de electivas: Human-AI Interaction · 16-467 Human-Robot Interaction
   - Qué tiene que enseñar: Enseñar a diseñar productos con IA: elegir si conviene IA, diseñar para el error del modelo, comunicar incertidumbre y aplicar guías de interacción humano-IA como las de Amershi y colegas.
29. **Investigación operativa avanzada: optimización estocástica, simulación y teoría de colas** (1 tema)
   - `uba-lic-ciencias-de-datos` · Materias optativas del tercer ciclo (640 horas) · Investigación operativa y optimización
   - Qué tiene que enseñar: Enseñar, después de la programación lineal y entera, optimización estocástica, simulación de eventos discretos, teoría de colas y teoría de grafos avanzada.
30. **La computadora por dentro: representación de datos, lenguaje de máquina, enlazado y memoria dinámica** (2 temas)
   - `cmu-bs-ai` · 15-213 Introduction to Computer Systems · 15-213 Introduction to Computer Systems
   - `tsinghua-clase-ia` · Introducción a los sistemas computacionales · 计算机系统概论 · Introduction to Computer Systems 计算机系统概论
   - Qué tiene que enseñar: Enseñar complemento a dos y punto flotante IEEE 754, cómo un programa en C se traduce a instrucciones x86-64 con pila y registros, pipeline del procesador, enlazado, excepciones, malloc y concurrencia, en la línea de CS:APP.
31. **Machine learning para salud: datos clínicos, imágenes médicas y validación** (1 tema)
   - `mit-phd-eecs-ai` · Evaluación de calificación técnica (TQE): cuatro materias de posgrado · Grupo 3, Artificial Intelligence (AI): 6.7900 Machine Learning; 6.7960 Deep Learning; 6.7810 Algorithms for Inference; 6.7800 Inference and Information; 6.7930 
   - Qué tiene que enseñar: Historias clínicas y series fisiológicas, imágenes médicas, sesgos, causalidad y validación clínica de modelos.
32. **Modelado cognitivo computacional** (1 tema)
   - `nyu-phd-data-science` · Rotaciones de investigación y electivas · Más electivas de ejemplo: DS-GA 1013 Mathematical Tools, DS-GA 1014 Optimization, DS-GA 1015 Text as Data, DS-GA 1016 Computational Cognitive Modeling, DS-GA 10
   - Qué tiene que enseñar: Modelos bayesianos y de redes neuronales de la percepción, el aprendizaje y la decisión humanos, y cómo compararlos con datos de experimentos.
33. **Modelos de variables latentes: algoritmo EM e inferencia variacional** (1 tema)
   - `nyu-phd-data-science` · Materias obligatorias (núcleo, hasta el fin del 3.er semestre) · DS-GA 1005 Inference and Representation
   - Qué tiene que enseñar: Mezclas de gaussianas y EM, cota ELBO, inferencia variacional y su relación con MCMC, para completar los modelos gráficos de L-010, L-011, L-013 y C-5202.
34. **Máquinas de vectores de soporte, métodos de kernel y boosting** (2 temas)
   - `cmu-phd-machine-learning` · Materias obligatorias (núcleo, primer semestre) · 10-715 Advanced Topics in Machine Learning (obligatoria, solo en otoño; se cursa el primer semestre).
   - `nyu-phd-data-science` · Materias obligatorias (núcleo, hasta el fin del 3.er semestre) · DS-GA 1003 Machine Learning
   - Qué tiene que enseñar: Margen máximo, formulación dual, truco del kernel, regresión con kernel y boosting (AdaBoost, gradient boosting), que completan lo que ya dan L-016 a L-026 y C-5201.
35. **Métodos estadísticos no paramétricos: suavizado, splines, modelos aditivos y remuestreo** (1 tema)
   - `cmu-bs-ai` · Grupo de electivas: Machine Learning · 36-402 Advanced Methods for Data Analysis
   - Qué tiene que enseñar: Enseñar regresión no paramétrica con kernels y splines, modelos aditivos generalizados, estimación de densidades, bootstrap y validación cruzada para elegir el suavizado, en la línea de Advanced Data Analysis de Shalizi.
36. **Neurociencia computacional: neuronas, percepción y aprendizaje en el cerebro** (2 temas)
   - `cmu-bs-ai` · Grupo de electivas: Decision Making and Robotics · 15-386 Neural Computation
   - `cmu-bs-ai` · Grupo de electivas: Perception and Language · 15-387 Computational Perception
   - Qué tiene que enseñar: Enseñar modelos matemáticos de neuronas (integrar y disparar, Hodgkin-Huxley), codificación neural, plasticidad y aprendizaje hebbiano, y su relación con las redes neuronales artificiales.
37. **Optimización con restricciones: programación lineal y entera** (6 temas)
   - `nus-iss-intelligent-reasoning-systems` · Reasoning Systems · Optimisation-based applications
   - `nus-iss-intelligent-reasoning-systems` · Reasoning Systems · Optimisation workshop
   - `cmu-bs-ai` · 07-380 Artificial Intelligence and Machine Learning II · Continuous Optimization: LP
   - `cmu-bs-ai` · 07-380 Artificial Intelligence and Machine Learning II · Discrete Optimization: ILP
   - `mit-6-4-ai-decision-making` · Centro Computation-centric (computación) · Optimization Methods
   - `uba-lic-ciencias-de-datos` · Introducción a la Investigación Operativa y Optimización · Introducción a la Investigación Operativa y Optimización
   - Qué tiene que enseñar: Enseñar a formular problemas de decisión con variables, objetivo y restricciones duras y blandas, resolver programación lineal (geometría, símplex, dualidad y precios sombra) y entera (ramificación y acotamiento) con un solver como PuLP u OR-Tools, y aplicarlo a horarios, asignación y producción.
38. **Pensamiento científico y manejo de la información: evidencia, fuentes y citas** (4 temas)
   - `edinburgh-bsc-ai` · Informatics 1: Critical Skills and Practice · Informatics 1 - Critical Skills and Practice
   - `hitotsubashi-social-data-science` · Matemática e informática comunes de la universidad · Information Literacy (情報リテラシー)
   - `uba-lic-ciencias-de-datos` · Ciclo Básico Común (CBC) · Introducción al Pensamiento Científico
   - `utn-lic-inteligencia-artificial` · Trabajo Final Integrador · Normas estándares para efectuar citas bibliográficas
   - Qué tiene que enseñar: Enseñar las habilidades de base del oficio que aún faltan: uso de la terminal, escritura técnica clara, evaluar afirmaciones con evidencia y citar fuentes (Git ya está en C-0903).
39. **Programación en C y C++: tipos, punteros, memoria dinámica y estructuras** (1 tema)
   - `tsinghua-clase-ia` · Electivas de computación, teoría y sistemas · Introduction to Programming (C/C++) 编程入门（C/C++）
   - Qué tiene que enseñar: Enseñar a programar en C y C++ con manejo explícito de memoria (punteros, malloc/free, new/delete), arreglos y structs, clases y la biblioteca estándar, y los errores típicos de memoria.
40. **SVD, cálculo matricial y ecuaciones diferenciales para aprendizaje automático** (1 tema)
   - `jku-bsc-ai` · Mathematics for AI I, II y III · Mathematics for AI III
   - Qué tiene que enseñar: Enseñar la descomposición en valores singulares y otras factorizaciones, cálculo matricial (gradientes respecto de matrices y vectores), nociones de ecuaciones diferenciales ordinarias y su uso en ML (compresión, difusión).
41. **Seguridad en redes inalámbricas y móviles** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Security in Wireless and Mobile Networks
   - Qué tiene que enseñar: Amenazas y defensas propias de Wi-Fi (WPA2/WPA3), redes celulares, Bluetooth y dispositivos móviles, sobre la base de criptografía de L-109.
42. **Series de tiempo: pronóstico, cambios y detección de anomalías** (1 tema)
   - `tsinghua-phd-computer-science` · Electivas académicas · Advanced Network Management
   - Qué tiene que enseñar: Autocorrelación, ARIMA, modelos de espacio de estados, detección de puntos de cambio y de anomalías, y pronóstico con redes neuronales.
43. **Series de tiempo: tendencia, estacionalidad, ARIMA y pronóstico** (1 tema)
   - `hitotsubashi-social-data-science` · Ciencias sociales con datos (materias avanzadas) · Long-Run Economic Statistics and Data Analysis of the Japanese Economy (長期経済統計と日本経済のデータ分析)
   - Qué tiene que enseñar: Es en parte de otra disciplina (historia económica de Japón); la lección enseñaría los métodos para series largas: tendencia, ciclos, estacionalidad, deflactar, ARIMA y pronóstico con validación hacia adelante.
44. **Sistemas cognitivos: integrar percepción, lenguaje, conocimiento y razonamiento** (3 temas)
   - `nus-iss-intelligent-reasoning-systems` · Cognitive Systems · Introduction of Cognitive Systems
   - `nus-iss-intelligent-reasoning-systems` · Cognitive Systems · Cognitive System Case-Study
   - `nus-iss-intelligent-reasoning-systems` · Cognitive Systems · Workshops
   - Qué tiene que enseñar: Enseñar qué es un sistema cognitivo (asistentes conversacionales, recomendadores con explicación, apoyo al experto) y su arquitectura percibir-comprender-razonar-actuar-aprender alrededor de una base de conocimiento.
45. **Sistemas de razonamiento híbridos: reglas, optimización y modelos aprendidos juntos** (2 temas)
   - `nus-iss-intelligent-reasoning-systems` · Reasoning Systems · Hybrid reasoning systems
   - `nus-iss-intelligent-reasoning-systems` · Reasoning Systems · Hybrid systems workshop
   - Qué tiene que enseñar: Enseñar a descomponer un problema de negocio en subproblemas y a integrar en una arquitectura un modelo predictivo, un motor de reglas y un optimizador (y hoy un LLM que los llama como herramientas), con un prototipo que combine al menos dos técnicas y cómo evaluarlo.
46. **Sistemas dinámicos y control: modelado, estabilidad, realimentación y PID** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Decision-centric (decisiones) · Dynamical System Modeling and Control Design
   - Qué tiene que enseñar: Enseñar a modelar sistemas dinámicos con ecuaciones diferenciales y espacio de estados, analizar estabilidad y diseñar controladores por realimentación (PID, LQR) con criterios de desempeño y robustez.
47. **Sistemas distribuidos: consenso, tolerancia a fallas y cadenas de bloques** (1 tema)
   - `tsinghua-clase-ia` · Electivas de computación, teoría y sistemas · Distributed Systems and Blockchain 分布式系统与区块链
   - Qué tiene que enseñar: Enseñar modelos de sistemas distribuidos, relojes y orden de eventos, replicación, consenso (Paxos, Raft, tolerancia bizantina) y cadenas de bloques con prueba de trabajo y de participación.
48. **Sistemas embebidos e Internet de las cosas** (2 temas)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Embedded Systems Programming
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Internet of Things
   - Qué tiene que enseñar: Programar microcontroladores (C, interrupciones, tiempo real), sensores y actuadores, protocolos IoT (MQTT, BLE) y llevar un modelo de IA a un dispositivo.
49. **Verificación formal de sistemas: lógica temporal y model checking** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Systems Verification
   - Qué tiene que enseñar: Modelar sistemas como autómatas, especificar propiedades en LTL y CTL, model checking, verificación de software y de redes neuronales.
50. **Ética profesional y políticas de la computación: privacidad, propiedad intelectual, regulación y responsabilidad** (5 temas)
   - `cmu-bs-ai` · Electiva de ética de la IA · 16-735 Ethics and Robotics
   - `cmu-bs-ai` · Electiva de ética de la IA · 17-200 Ethics and Policy Issues in Computing
   - `edinburgh-bsc-ai` · Software Engineering and Professional Practice y Professional Issues · Professional Issues
   - `jku-bsc-ai` · Lecture Series AI, Responsible AI, Technology and Society y Gender Studies · Technology and Society
   - `mit-6-4-ai-decision-making` · Centro Human-centric (personas y sociedad) · Foundations of Information Policy
   - Qué tiene que enseñar: Incluir los dilemas de las máquinas que actúan en el mundo físico: responsabilidad cuando un robot causa daño, armas autónomas y robots de cuidado.
