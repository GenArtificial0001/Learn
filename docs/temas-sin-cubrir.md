# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 44 de esos temas ya tienen su lección nueva publicada; quedan **37**, agrupados en 33 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 33 lecciones por escribir (37 temas)

1. **Algoritmos avanzados: flujos en redes, algoritmos aleatorizados y de aproximación** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Computation-centric (computación) · Design and Analysis of Algorithms
   - Qué tiene que enseñar: Enseñar, sobre C-1801 y C-5702, flujo máximo y corte mínimo, análisis amortizado, algoritmos aleatorizados y de aproximación con demostraciones de correctitud y costo.
2. **Análisis numérico: errores, raíces, interpolación, integración y ecuaciones diferenciales** (1 tema)
   - `tsinghua-phd-computer-science` · Materias académicas fundamentales · Numerical Analysis (análisis numérico)
   - Qué tiene que enseñar: Punto flotante y condicionamiento, bisección y Newton, interpolación y splines, integración numérica, sistemas lineales iterativos y métodos para ecuaciones diferenciales.
3. **Análisis real: números reales, espacios métricos, convergencia y medida** (1 tema)
   - `uba-lic-ciencias-de-datos` · Análisis Avanzado · Análisis Avanzado
   - Qué tiene que enseñar: Enseñar números reales y cardinalidad, espacios métricos, convergencia, continuidad y compacidad rigurosas, convergencia uniforme de funciones e integral y medida como base de la probabilidad moderna.
4. **Calibración de probabilidades: Platt, regresión isotónica y diagramas de confiabilidad** (1 tema)
   - `fiuba-ceia` · Aprendizaje de máquina I · Calibración de modelos
   - Qué tiene que enseñar: Enseñar por qué un clasificador puede ordenar bien y dar probabilidades mal calibradas, cómo medirlo (diagrama de confiabilidad, ECE, Brier) y cómo corregirlo con Platt scaling, regresión isotónica y temperature scaling sobre un conjunto de validación.
5. **Ciencia de redes: estructura, difusión y comportamiento en redes** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Human-centric (personas y sociedad) · Networks
   - Qué tiene que enseñar: Enseñar cómo se forman las redes sociales, económicas y tecnológicas (mundo pequeño, libre de escala), centralidad, difusión de información y contagio, y juegos entre agentes conectados.
6. **Computación cuántica: qubits, compuertas y algoritmos de Shor y Grover** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Quantum Computer Science 量子计算机科学
   - Qué tiene que enseñar: Enseñar qubits y superposición, entrelazamiento, compuertas y circuitos cuánticos, los algoritmos de Deutsch-Jozsa, Grover y Shor y los límites reales del hardware actual.
7. **Conducción autónoma: percepción, predicción, planificación y control** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Autonomous Driving 自动驾驶
   - Qué tiene que enseñar: Enseñar el stack de un auto autónomo: fusión de sensores y percepción, predicción de trayectorias de otros agentes, planificación de movimiento y control, y cómo se valida su seguridad.
8. **Cultura y sociedad chinas (otra disciplina)** (1 tema)
   - `tsinghua-phd-computer-science` · Materias obligatorias (compulsory subjects) · Chinese Culture and Society (cultura y sociedad chinas)
   - Qué tiene que enseñar: Es de otra disciplina (ciencias sociales): historia, filosofía, sociedad y economía de la China contemporánea.
9. **Dinámica y control de robots: del PID al control óptimo y los robots subactuados** (1 tema)
   - `mit-phd-eecs-ai` · Evaluación de calificación técnica (TQE): cuatro materias de posgrado · Grupo 3 (cont.): 6.4212 Robotic Manipulation; 6.8200 Sensorimotor Learning; 6.8210 Underactuated Robotics; 6.8410 Shape Analysis; 6.8420 Computational Design an
   - Qué tiene que enseñar: Dinámica de manipuladores, control PID, LQR y control predictivo, optimización de trayectorias y robots subactuados, como complemento de C-12004 y C-5604.
10. **Diseño y fabricación computacional: geometría, impresión 3D y optimización de formas** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Model-centric (modelos) · Computational Design and Fabrication
   - Qué tiene que enseñar: Tema de otra disciplina (diseño e ingeniería mecánica) cercana a la IA: representación geométrica, fabricación digital, simulación y optimización de formas.
11. **Fotografía computacional: HDR, panorámicas y edición en el dominio del gradiente** (1 tema)
   - `cmu-bs-ai` · Grupo de electivas: Perception and Language · 15-463 Computational Photography
   - Qué tiene que enseñar: Enseñar el pipeline de la cámara, HDR y mapeo de tonos, alineación con homografías y armado de panorámicas, edición en el dominio del gradiente (Poisson blending) y cámaras no convencionales.
12. **Hardware para IA: de lenguajes de descripción de hardware a FPGA y aceleradores** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Introduction to AI Chips: From HDL to FPGA 人工智能芯片入门
   - Qué tiene que enseñar: Enseñar cómo se diseña hardware digital con Verilog o VHDL, cómo se sintetiza en una FPGA y cómo se arma un acelerador simple de multiplicación de matrices para redes neuronales.
13. **IA aplicada al agro: agricultura digital y de precisión** (1 tema)
   - `fiuba-ceia` · Asignaturas optativas (se eligen 2) · Agricultura digital
   - Qué tiene que enseñar: Tema de otra disciplina (agronomía) con aplicación de IA: sistemas agropecuarios, teledetección con satélites y drones (NDVI), sensores, estimación de rindes y ganadería de precisión.
14. **IA cooperativa: teoría de juegos, dilemas sociales y aprendizaje multiagente** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Cooperative AI: Foundations & Frontiers
   - Qué tiene que enseñar: Juegos de suma no cero, equilibrios, dilemas sociales, diseño de mecanismos, comunicación y cooperación entre agentes artificiales y con personas.
15. **IA en el borde: deep learning en sistemas distribuidos y con pocos recursos** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Deep Learning in Distributed & Constrained Systems
   - Qué tiene que enseñar: Cuantización, poda, destilación, aprendizaje federado y despliegue en dispositivos (ONNX, TensorRT), integrando lo disperso en C-1509, C-1507 y C-1403.
16. **Idioma chino (otra disciplina)** (1 tema)
   - `tsinghua-phd-computer-science` · Materias obligatorias (compulsory subjects) · Chinese Language (idioma chino)
   - Qué tiene que enseñar: Es de otra disciplina (lengua): pinyin y tonos, caracteres y gramática básica del mandarín.
17. **Inferencia bayesiana: prior, posterior, MAP y modelos conjugados** (1 tema)
   - `mit-6-4-ai-decision-making` · Probabilidad (6.3700, 6.3800 o 18.05) · 6.3800 Introduction to Inference
   - Qué tiene que enseñar: Enseñar inferencia bayesiana completa: prior, verosimilitud y posterior, modelos conjugados (beta-binomial, normal-normal), estimación MAP, intervalos creíbles y su comparación con la inferencia frecuentista de L-070 y L-071.
18. **Inferencia causal para evaluar políticas: experimentos, diferencias en diferencias y variables instrumentales** (2 temas)
   - `hitotsubashi-social-data-science` · Ciencias sociales con datos (materias avanzadas) · Evidence-Based Science and Technology Policy (エビデンスに基づく科学技術政策)
   - `hitotsubashi-social-data-science` · Ciencias sociales con datos (materias avanzadas) · Quantitative Political Science (計量政治学)
   - Qué tiene que enseñar: Es en parte de otra disciplina (políticas públicas); la lección enseñaría a estimar efectos con experimentos aleatorizados, diferencias en diferencias, regresión discontinua y variables instrumentales, aplicados a evaluar políticas de ciencia y tecnología.
19. **Investigación operativa avanzada: optimización estocástica, simulación y teoría de colas** (1 tema)
   - `uba-lic-ciencias-de-datos` · Materias optativas del tercer ciclo (640 horas) · Investigación operativa y optimización
   - Qué tiene que enseñar: Enseñar, después de la programación lineal y entera, optimización estocástica, simulación de eventos discretos, teoría de colas y teoría de grafos avanzada.
20. **La computadora por dentro: representación de datos, lenguaje de máquina, enlazado y memoria dinámica** (2 temas)
   - `cmu-bs-ai` · 15-213 Introduction to Computer Systems · 15-213 Introduction to Computer Systems
   - `tsinghua-clase-ia` · Introducción a los sistemas computacionales · 计算机系统概论 · Introduction to Computer Systems 计算机系统概论
   - Qué tiene que enseñar: Enseñar complemento a dos y punto flotante IEEE 754, cómo un programa en C se traduce a instrucciones x86-64 con pila y registros, pipeline del procesador, enlazado, excepciones, malloc y concurrencia, en la línea de CS:APP.
21. **Machine learning para salud: datos clínicos, imágenes médicas y validación** (1 tema)
   - `mit-phd-eecs-ai` · Evaluación de calificación técnica (TQE): cuatro materias de posgrado · Grupo 3, Artificial Intelligence (AI): 6.7900 Machine Learning; 6.7960 Deep Learning; 6.7810 Algorithms for Inference; 6.7800 Inference and Information; 6.7930 
   - Qué tiene que enseñar: Historias clínicas y series fisiológicas, imágenes médicas, sesgos, causalidad y validación clínica de modelos.
22. **Modelos de variables latentes: algoritmo EM e inferencia variacional** (1 tema)
   - `nyu-phd-data-science` · Materias obligatorias (núcleo, hasta el fin del 3.er semestre) · DS-GA 1005 Inference and Representation
   - Qué tiene que enseñar: Mezclas de gaussianas y EM, cota ELBO, inferencia variacional y su relación con MCMC, para completar los modelos gráficos de L-010, L-011, L-013 y C-5202.
23. **Métodos estadísticos no paramétricos: suavizado, splines, modelos aditivos y remuestreo** (1 tema)
   - `cmu-bs-ai` · Grupo de electivas: Machine Learning · 36-402 Advanced Methods for Data Analysis
   - Qué tiene que enseñar: Enseñar regresión no paramétrica con kernels y splines, modelos aditivos generalizados, estimación de densidades, bootstrap y validación cruzada para elegir el suavizado, en la línea de Advanced Data Analysis de Shalizi.
24. **Neurociencia computacional: neuronas, percepción y aprendizaje en el cerebro** (2 temas)
   - `cmu-bs-ai` · Grupo de electivas: Decision Making and Robotics · 15-386 Neural Computation
   - `cmu-bs-ai` · Grupo de electivas: Perception and Language · 15-387 Computational Perception
   - Qué tiene que enseñar: Enseñar modelos matemáticos de neuronas (integrar y disparar, Hodgkin-Huxley), codificación neural, plasticidad y aprendizaje hebbiano, y su relación con las redes neuronales artificiales.
25. **Programación en C y C++: tipos, punteros, memoria dinámica y estructuras** (1 tema)
   - `tsinghua-clase-ia` · Electivas de computación, teoría y sistemas · Introduction to Programming (C/C++) 编程入门（C/C++）
   - Qué tiene que enseñar: Enseñar a programar en C y C++ con manejo explícito de memoria (punteros, malloc/free, new/delete), arreglos y structs, clases y la biblioteca estándar, y los errores típicos de memoria.
26. **SVD, cálculo matricial y ecuaciones diferenciales para aprendizaje automático** (1 tema)
   - `jku-bsc-ai` · Mathematics for AI I, II y III · Mathematics for AI III
   - Qué tiene que enseñar: Enseñar la descomposición en valores singulares y otras factorizaciones, cálculo matricial (gradientes respecto de matrices y vectores), nociones de ecuaciones diferenciales ordinarias y su uso en ML (compresión, difusión).
27. **Seguridad en redes inalámbricas y móviles** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Security in Wireless and Mobile Networks
   - Qué tiene que enseñar: Amenazas y defensas propias de Wi-Fi (WPA2/WPA3), redes celulares, Bluetooth y dispositivos móviles, sobre la base de criptografía de L-109.
28. **Series de tiempo: pronóstico, cambios y detección de anomalías** (1 tema)
   - `tsinghua-phd-computer-science` · Electivas académicas · Advanced Network Management
   - Qué tiene que enseñar: Autocorrelación, ARIMA, modelos de espacio de estados, detección de puntos de cambio y de anomalías, y pronóstico con redes neuronales.
29. **Series de tiempo: tendencia, estacionalidad, ARIMA y pronóstico** (1 tema)
   - `hitotsubashi-social-data-science` · Ciencias sociales con datos (materias avanzadas) · Long-Run Economic Statistics and Data Analysis of the Japanese Economy (長期経済統計と日本経済のデータ分析)
   - Qué tiene que enseñar: Es en parte de otra disciplina (historia económica de Japón); la lección enseñaría los métodos para series largas: tendencia, ciclos, estacionalidad, deflactar, ARIMA y pronóstico con validación hacia adelante.
30. **Sistemas dinámicos y control: modelado, estabilidad, realimentación y PID** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Decision-centric (decisiones) · Dynamical System Modeling and Control Design
   - Qué tiene que enseñar: Enseñar a modelar sistemas dinámicos con ecuaciones diferenciales y espacio de estados, analizar estabilidad y diseñar controladores por realimentación (PID, LQR) con criterios de desempeño y robustez.
31. **Sistemas distribuidos: consenso, tolerancia a fallas y cadenas de bloques** (1 tema)
   - `tsinghua-clase-ia` · Electivas de computación, teoría y sistemas · Distributed Systems and Blockchain 分布式系统与区块链
   - Qué tiene que enseñar: Enseñar modelos de sistemas distribuidos, relojes y orden de eventos, replicación, consenso (Paxos, Raft, tolerancia bizantina) y cadenas de bloques con prueba de trabajo y de participación.
32. **Sistemas embebidos e Internet de las cosas** (2 temas)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Embedded Systems Programming
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Internet of Things
   - Qué tiene que enseñar: Programar microcontroladores (C, interrupciones, tiempo real), sensores y actuadores, protocolos IoT (MQTT, BLE) y llevar un modelo de IA a un dispositivo.
33. **Verificación formal de sistemas: lógica temporal y model checking** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Systems Verification
   - Qué tiene que enseñar: Modelar sistemas como autómatas, especificar propiedades en LTL y CTL, model checking, verificación de software y de redes neuronales.
