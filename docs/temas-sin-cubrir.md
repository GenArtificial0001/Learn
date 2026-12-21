# Temas oficiales que ninguna lección de Learn cubre todavía

Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.

**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.

**Avance:** 74 de esos temas ya tienen su lección nueva publicada; quedan **7**, agrupados en 7 lecciones por escribir.

Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.

## 7 lecciones por escribir (7 temas)

1. **Cultura y sociedad chinas (otra disciplina)** (1 tema)
   - `tsinghua-phd-computer-science` · Materias obligatorias (compulsory subjects) · Chinese Culture and Society (cultura y sociedad chinas)
   - Qué tiene que enseñar: Es de otra disciplina (ciencias sociales): historia, filosofía, sociedad y economía de la China contemporánea.
2. **Diseño y fabricación computacional: geometría, impresión 3D y optimización de formas** (1 tema)
   - `mit-6-4-ai-decision-making` · Centro Model-centric (modelos) · Computational Design and Fabrication
   - Qué tiene que enseñar: Tema de otra disciplina (diseño e ingeniería mecánica) cercana a la IA: representación geométrica, fabricación digital, simulación y optimización de formas.
3. **Fotografía computacional: HDR, panorámicas y edición en el dominio del gradiente** (1 tema)
   - `cmu-bs-ai` · Grupo de electivas: Perception and Language · 15-463 Computational Photography
   - Qué tiene que enseñar: Enseñar el pipeline de la cámara, HDR y mapeo de tonos, alineación con homografías y armado de panorámicas, edición en el dominio del gradiente (Poisson blending) y cámaras no convencionales.
4. **IA en el borde: deep learning en sistemas distribuidos y con pocos recursos** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Deep Learning in Distributed & Constrained Systems
   - Qué tiene que enseñar: Cuantización, poda, destilación, aprendizaje federado y despliegue en dispositivos (ONNX, TensorRT), integrando lo disperso en C-1509, C-1507 y C-1403.
5. **Idioma chino (otra disciplina)** (1 tema)
   - `tsinghua-phd-computer-science` · Materias obligatorias (compulsory subjects) · Chinese Language (idioma chino)
   - Qué tiene que enseñar: Es de otra disciplina (lengua): pinyin y tonos, caracteres y gramática básica del mandarín.
6. **Seguridad en redes inalámbricas y móviles** (1 tema)
   - `oxford-cdt-aims` · Año 1: cursos de formación (núcleo) · Security in Wireless and Mobile Networks
   - Qué tiene que enseñar: Amenazas y defensas propias de Wi-Fi (WPA2/WPA3), redes celulares, Bluetooth y dispositivos móviles, sobre la base de criptografía de L-109.
7. **Sistemas distribuidos: consenso, tolerancia a fallas y cadenas de bloques** (1 tema)
   - `tsinghua-clase-ia` · Electivas de computación, teoría y sistemas · Distributed Systems and Blockchain 分布式系统与区块链
   - Qué tiene que enseñar: Enseñar modelos de sistemas distribuidos, relojes y orden de eventos, replicación, consenso (Paxos, Raft, tolerancia bizantina) y cadenas de bloques con prueba de trabajo y de participación.
