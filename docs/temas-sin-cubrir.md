# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 68 de esos temas ya tienen su lección nueva publicada; quedan **13**, agrupados en 13 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 13 lecciones por escribir (13 temas)

1. **Algoritmos avanzados: flujos en redes, algoritmos aleatorizados y de aproximación** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Computation-centric (computación) · Design and Analysis of Algorithms
   - Qué tiene que enseñar: Enseñar, sobre C-1801 y C-5702, flujo máximo y corte mínimo, análisis amortizado, algoritmos aleatorizados y de aproximación con demostraciones de correctitud y costo.
2. **Ciencia de redes: estructura, difusión y comportamiento en redes** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Human-centric (personas y sociedad) · Networks
   - Qué tiene que enseñar: Enseñar cómo se forman las redes sociales, económicas y tecnológicas (mundo pequeño, libre de escala), centralidad, difusión de información y contagio, y juegos entre agentes conectados.
3. **Computación cuántica: qubits, compuertas y algoritmos de Shor y Grover** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Quantum Computer Science 量子计算机科学
   - Qué tiene que enseñar: Enseñar qubits y superposición, entrelazamiento, compuertas y circuitos cuánticos, los algoritmos de Deutsch-Jozsa, Grover y Shor y los límites reales del hardware actual.
4. **Cultura y sociedad chinas (otra disciplina)** (1 tema)
   - `tsinghua-phd-computer-science` · Materias obligatorias (compulsory subjects) · Chinese Culture and Society (cultura y sociedad chinas)
   - Qué tiene que enseñar: Es de otra disciplina (ciencias sociales): historia, filosofía, sociedad y economía de la China contemporánea.
5. **Diseño y fabricación computacional: geometría, impresión 3D y optimización de formas** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Model-centric (modelos) · Computational Design and Fabrication
   - Qué tiene que enseñar: Tema de otra disciplina (diseño e ingeniería mecánica) cercana a la IA: representación geométrica, fabricación digital, simulación y optimización de formas.
6. **Fotografía computacional: HDR, panorámicas y edición en el dominio del gradiente** (1 tema)
   - `cmu-bs-ai` · Grupo de electivas: Perception and Language · 15-463 Computational Photography
   - Qué tiene que enseñar: Enseñar el pipeline de la cámara, HDR y mapeo de tonos, alineación con homografías y armado de panorámicas, edición en el dominio del gradiente (Poisson blending) y cámaras no convencionales.
7. **Hardware para IA: de lenguajes de descripción de hardware a FPGA y aceleradores** (1 tema)
   - `tsinghua-clase-ia` · Electivas de IA aplicada, robótica y frontera · Introduction to AI Chips: From HDL to FPGA 人工智能芯片入门
   - Qué tiene que enseñar: Enseñar cómo se diseña hardware digital con Verilog o VHDL, cómo se sintetiza en una FPGA y cómo se arma un acelerador simple de multiplicación de matrices para redes neuronales.
8. **IA en el borde: deep learning en sistemas distribuidos y con pocos recursos** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Deep Learning in Distributed & Constrained Systems
   - Qué tiene que enseñar: Cuantización, poda, destilación, aprendizaje federado y despliegue en dispositivos (ONNX, TensorRT), integrando lo disperso en C-1509, C-1507 y C-1403.
9. **Idioma chino (otra disciplina)** (1 tema)
   - `tsinghua-phd-computer-science` · Materias obligatorias (compulsory subjects) · Chinese Language (idioma chino)
   - Qué tiene que enseñar: Es de otra disciplina (lengua): pinyin y tonos, caracteres y gramática básica del mandarín.
10. **Programación en C y C++: tipos, punteros, memoria dinámica y estructuras** (1 tema)
   - `tsinghua-clase-ia` · Electivas de computación, teoría y sistemas · Introduction to Programming (C/C++) 编程入门（C/C++）
   - Qué tiene que enseñar: Enseñar a programar en C y C++ con manejo explícito de memoria (punteros, malloc/free, new/delete), arreglos y structs, clases y la biblioteca estándar, y los errores típicos de memoria.
11. **Seguridad en redes inalámbricas y móviles** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Security in Wireless and Mobile Networks
   - Qué tiene que enseñar: Amenazas y defensas propias de Wi-Fi (WPA2/WPA3), redes celulares, Bluetooth y dispositivos móviles, sobre la base de criptografía de L-109.
12. **Sistemas distribuidos: consenso, tolerancia a fallas y cadenas de bloques** (1 tema)
   - `tsinghua-clase-ia` · Electivas de computación, teoría y sistemas · Distributed Systems and Blockchain 分布式系统与区块链
   - Qué tiene que enseñar: Enseñar modelos de sistemas distribuidos, relojes y orden de eventos, replicación, consenso (Paxos, Raft, tolerancia bizantina) y cadenas de bloques con prueba de trabajo y de participación.
13. **Verificación formal de sistemas: lógica temporal y model checking** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Systems Verification
   - Qué tiene que enseñar: Modelar sistemas como autómatas, especificar propiedades en LTL y CTL, model checking, verificación de software y de redes neuronales.
