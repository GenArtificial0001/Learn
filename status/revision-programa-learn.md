# Revisión del Programa de Estudio Learn: estado

Este archivo lo arma `tools/revision_programa.py` a partir de `revision-programa-learn.json`. No lo edites a mano.

## Objetivo

Que el Programa de Estudio Learn tenga todo lo que enseñan los programas que sigue Learn (doctorados, maestrías, posgrados, grados, terciarios, certificaciones y cursos), cada tema al nivel del programa de origen, para estudiar en un solo lugar sin dejar nada afuera. Cada tema queda escrito una sola vez: si dos programas piden lo mismo, se amplía o se escribe una sola lección y se enlaza desde los dos.

## Método

Se revisa tema por tema, por tandas de hasta 40 temas de un mismo programa (data/carreras.json, sin los programas síntesis de Learn ni los requisitos administrativos). Para cada tema se leen las lecciones que lo cubren (temas_lecciones y la lección del módulo) y se compara con lo que pide el programa de origen a su nivel. Revisar y escribir van juntos (decisión del responsable, 24/12/2026): en cada tanda, lo marcado importante o a medias se escribe en ese momento (se amplía la lección que ya lo trata o se escribe una lección nueva del Programa de Estudio Learn), se enlaza al tema, se ubica en su módulo del temario, se suman 1 o 2 preguntas al examen del bloque y se valida. Lo marcado omitir no se escribe: queda como 'espera decisión'. Antes de escribir se busca si el tema ya existe en otra lección, en otro programa o en una tanda anterior, para no repetirlo. Orden: primero los incompletos de la muestra, después maestrías, posgrados, doctorado, universitario, certificaciones, terciario y cursos.

## Criterios

- **completo**: La lección enlazada enseña el tema al nivel del programa de origen: explicación, ejemplo o cuenta resuelta y práctica cuando el programa la pide.
- **superficial**: Hay lección pero toca el tema por arriba o le faltan partes que el programa de origen pide.
- **mal_vinculado**: Existe una lección que lo cubre, pero el tema apunta a otra: alcanza con corregir el enlace (temas_lecciones o tools/cobertura_manual.json).
- **sin_leccion**: Ninguna lección de Learn enseña el tema: hay que escribirla.

**Importancia** (opinión de quien revisa, la decide el responsable):

- **importante**: Hace falta para ser experto en IA o es central en el programa de origen. Se escribe.
- **a_medias**: Útil pero acotado (una herramienta, un detalle de un proveedor, un tema de borde). Se escribe en versión corta.
- **omitir**: Trámite, detalle de una plataforma comercial o tema ajeno a la IA. No se escribe hasta que el responsable decida.

## Avance

Temas a revisar: 3773 (más 67 requisitos administrativos que no se revisan). Revisados: 70.

| Escalón | Temas | Revisados |
|---|---|---|
| maestrias | 372 | 10 |
| posgrados | 456 | 10 |
| doctorado | 237 | 10 |
| universitario | 747 | 10 |
| certificaciones | 223 | 10 |
| terciario | 218 | 10 |
| cursos | 1520 | 10 |

Resultados: completo: 37, superficial: 26, mal_vinculado: 0, sin_leccion: 7.

## Tandas

| Tanda | Programa | Temas | Estado | Por |
|---|---|---|---|---|
| muestra-00 | varios (incompletos de la muestra del 23/12) | 33 | en curso | Claude Duet |
| maestrias-01 | cmu-ms-aie | 26 | pendiente |  |
| maestrias-02 | jhu-ms-ai | 39 | pendiente |  |
| maestrias-03 | duke-aipi | 17 | pendiente |  |
| maestrias-04 | mit-sloan-mban | 15 | pendiente |  |
| maestrias-05 | stanford-mscs-ia | 40 | pendiente |  |
| maestrias-06 | stanford-mscs-ia | 1 | pendiente |  |
| maestrias-07 | cmu-ms-machine-learning | 21 | pendiente |  |
| maestrias-08 | nus-maestria-ia | 16 | pendiente |  |
| maestrias-09 | ntu-msc-ai | 18 | pendiente |  |
| maestrias-10 | berkeley-mids | 18 | pendiente |  |
| maestrias-11 | cambridge-mphil-mlmi | 29 | pendiente |  |
| maestrias-12 | tsinghua-advanced-computing | 23 | pendiente |  |
| maestrias-13 | eth-msc-data-science | 30 | pendiente |  |
| maestrias-14 | imperial-msc-ai | 22 | pendiente |  |
| maestrias-15 | uba-maestria-explotacion-datos | 18 | pendiente |  |
| maestrias-16 | wharton-mba-ia | 39 | pendiente |  |
| posgrados-01 | cmu-certificado-genai-llm | 22 | pendiente |  |
| posgrados-02 | harvard-extension-ai-graduate-certificate | 4 | pendiente |  |
| posgrados-03 | columbia-cpa-data-sciences | 15 | pendiente |  |
| posgrados-04 | uw-modern-ai-methods | 22 | pendiente |  |
| posgrados-05 | eth-cas-ai-data-ml | 22 | pendiente |  |
| posgrados-06 | nus-iss-intelligent-reasoning-systems | 28 | pendiente |  |
| posgrados-07 | fiuba-ceia | 40 | pendiente |  |
| posgrados-08 | fiuba-ceia | 40 | pendiente |  |
| posgrados-09 | fiuba-ceia | 24 | pendiente |  |
| posgrados-10 | stanford-ai-graduate-certificate | 40 | pendiente |  |
| posgrados-11 | stanford-ai-graduate-certificate | 40 | pendiente |  |
| posgrados-12 | stanford-ai-graduate-certificate | 40 | pendiente |  |
| posgrados-13 | stanford-ai-graduate-certificate | 24 | pendiente |  |
| posgrados-14 | itba-especializacion-ciencia-de-datos | 40 | pendiente |  |
| posgrados-15 | itba-especializacion-ciencia-de-datos | 40 | pendiente |  |
| posgrados-16 | itba-especializacion-ciencia-de-datos | 15 | pendiente |  |
| doctorado-01 | cmu-phd-machine-learning | 22 | pendiente |  |
| doctorado-02 | stanford-phd-computer-science | 21 | pendiente |  |
| doctorado-03 | mit-phd-eecs-ai | 20 | pendiente |  |
| doctorado-04 | berkeley-phd-eecs-ai | 18 | pendiente |  |
| doctorado-05 | eth-doctorado-computer-science | 16 | pendiente |  |
| doctorado-06 | oxford-cdt-aims | 29 | pendiente |  |
| doctorado-07 | tsinghua-phd-computer-science | 26 | pendiente |  |
| doctorado-08 | pku-phd-inteligencia-artificial | 16 | pendiente |  |
| doctorado-09 | nyu-phd-data-science | 18 | pendiente |  |
| doctorado-10 | utokyo-doctorado-informatica | 15 | pendiente |  |
| doctorado-11 | kyoto-doctorado-informatica | 13 | pendiente |  |
| doctorado-12 | uba-doctorado-ciencias-computacion | 23 | pendiente |  |
| universitario-01 | stanford-cs329z | 22 | pendiente |  |
| universitario-02 | stanford-cs224g | 40 | pendiente |  |
| universitario-03 | stanford-cs224g | 22 | pendiente |  |
| universitario-04 | stanford-cs336 | 40 | pendiente |  |
| universitario-05 | stanford-cs336 | 40 | pendiente |  |
| universitario-06 | stanford-cs336 | 40 | pendiente |  |
| universitario-07 | stanford-cs336 | 29 | pendiente |  |
| universitario-08 | stanford-cme295 | 40 | pendiente |  |
| universitario-09 | stanford-cme295 | 9 | pendiente |  |
| universitario-10 | cmu-11-868-llm-systems | 36 | pendiente |  |
| universitario-11 | berkeley-agentic-ai | 14 | pendiente |  |
| universitario-12 | cmu-bs-ai | 40 | pendiente |  |
| universitario-13 | cmu-bs-ai | 40 | pendiente |  |
| universitario-14 | cmu-bs-ai | 14 | pendiente |  |
| universitario-15 | mit-6-4-ai-decision-making | 35 | pendiente |  |
| universitario-16 | tsinghua-clase-ia | 40 | pendiente |  |
| universitario-17 | edinburgh-bsc-ai | 22 | pendiente |  |
| universitario-18 | jku-bsc-ai | 33 | pendiente |  |
| universitario-19 | hitotsubashi-social-data-science | 40 | pendiente |  |
| universitario-20 | hitotsubashi-social-data-science | 25 | pendiente |  |
| universitario-21 | uba-lic-ciencias-de-datos | 23 | pendiente |  |
| universitario-22 | utn-lic-inteligencia-artificial | 40 | pendiente |  |
| universitario-23 | utn-lic-inteligencia-artificial | 40 | pendiente |  |
| universitario-24 | utn-lic-inteligencia-artificial | 23 | pendiente |  |
| certificaciones-01 | aws-aip-c01 | 20 | pendiente |  |
| certificaciones-02 | microsoft-ai-103 | 14 | pendiente |  |
| certificaciones-03 | google-cloud-pmle | 14 | pendiente |  |
| certificaciones-04 | aws-aif-c01 | 14 | pendiente |  |
| certificaciones-05 | aws-mla-c02 | 12 | pendiente |  |
| certificaciones-06 | microsoft-ai-901 | 7 | pendiente |  |
| certificaciones-07 | google-cloud-genai-leader | 17 | pendiente |  |
| certificaciones-08 | google-cloud-pde | 19 | pendiente |  |
| certificaciones-09 | nvidia-nca-genl | 28 | pendiente |  |
| certificaciones-10 | databricks-genai-engineer-associate | 40 | pendiente |  |
| certificaciones-11 | databricks-genai-engineer-associate | 16 | pendiente |  |
| certificaciones-12 | databricks-ml-associate | 22 | pendiente |  |
| terciario-01 | ort-analista-sistemas-ia-data-science | 40 | pendiente |  |
| terciario-02 | ort-analista-sistemas-ia-data-science | 8 | pendiente |  |
| terciario-03 | caba-ts-ciencia-datos-ia | 36 | pendiente |  |
| terciario-04 | salta-ts-ciencia-datos-ia | 40 | pendiente |  |
| terciario-05 | salta-ts-ciencia-datos-ia | 40 | pendiente |  |
| terciario-06 | salta-ts-ciencia-datos-ia | 27 | pendiente |  |
| terciario-07 | espana-ce-ia-big-data | 27 | pendiente |  |
| cursos-01 | coderhouse-ai-engineering | 30 | pendiente |  |
| cursos-02 | coderhouse-ai-agents | 27 | pendiente |  |
| cursos-03 | coderhouse-carrera-ai-automation | 20 | pendiente |  |
| cursos-04 | coderhouse-diplomatura-ia | 32 | pendiente |  |
| cursos-05 | digital-house-ia-en-programacion | 8 | pendiente |  |
| cursos-06 | itba-desarrollador-agentes-ia | 40 | pendiente |  |
| cursos-07 | itba-desarrollador-agentes-ia | 40 | pendiente |  |
| cursos-08 | itba-desarrollador-agentes-ia | 40 | pendiente |  |
| cursos-09 | itba-desarrollador-agentes-ia | 40 | pendiente |  |
| cursos-10 | itba-desarrollador-agentes-ia | 38 | pendiente |  |
| cursos-11 | henry-ai-engineering | 9 | pendiente |  |
| cursos-12 | platzi-desarrollo-aplicaciones-ia | 40 | pendiente |  |
| cursos-13 | platzi-desarrollo-aplicaciones-ia | 40 | pendiente |  |
| cursos-14 | platzi-desarrollo-aplicaciones-ia | 40 | pendiente |  |
| cursos-15 | platzi-desarrollo-aplicaciones-ia | 40 | pendiente |  |
| cursos-16 | platzi-desarrollo-aplicaciones-ia | 40 | pendiente |  |
| cursos-17 | platzi-desarrollo-aplicaciones-ia | 20 | pendiente |  |
| cursos-18 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-19 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-20 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-21 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-22 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-23 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-24 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-25 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-26 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-27 | platzi-ai-software-engineer | 40 | pendiente |  |
| cursos-28 | platzi-ai-software-engineer | 2 | pendiente |  |
| cursos-29 | ibm-ai-engineering | 38 | pendiente |  |
| cursos-30 | deeplearningai-ruta-ai-engineering | 26 | pendiente |  |
| cursos-31 | hugging-face-cursos | 21 | pendiente |  |
| cursos-32 | anthropic-academy-claude-api | 40 | pendiente |  |
| cursos-33 | anthropic-academy-claude-api | 2 | pendiente |  |
| cursos-34 | platzi-spec-driven-dev | 13 | pendiente |  |
| cursos-35 | deeplearningai-sdd | 15 | pendiente |  |
| cursos-36 | microsoft-learn-spec-kit | 9 | pendiente |  |
| cursos-37 | udemy-sdd-skliar | 31 | pendiente |  |
| cursos-38 | deeplearningai-harness | 9 | pendiente |  |
| cursos-39 | coursera-agent-harnesses | 32 | pendiente |  |
| cursos-40 | udemy-harness-adepoju | 40 | pendiente |  |
| cursos-41 | udemy-harness-adepoju | 12 | pendiente |  |
| cursos-42 | udemy-harness-masterclass | 29 | pendiente |  |
| cursos-43 | udacity-harness-claude | 16 | pendiente |  |
| cursos-44 | coderhouse-carrera-data-scientist | 40 | pendiente |  |
| cursos-45 | coderhouse-carrera-data-scientist | 6 | pendiente |  |
| cursos-46 | uci-learn-english-beginning-grammar | 12 | pendiente |  |
| cursos-47 | uci-learn-english-intermediate-grammar | 21 | pendiente |  |
| cursos-48 | upenn-english-for-stem | 40 | pendiente |  |
| cursos-49 | upenn-english-for-stem | 2 | pendiente |  |
| cursos-50 | uci-advanced-academic-speaking-listening | 19 | pendiente |  |
| cursos-51 | tudelft-hello-real-world-ros | 15 | pendiente |  |
| cursos-52 | hugging-face-robotics-course | 35 | pendiente |  |
| cursos-53 | upenn-robotics-specialization | 26 | pendiente |  |
| cursos-54 | northwestern-modern-robotics | 25 | pendiente |  |

## Incompletos (numerados)

Estado: **hecho** (se escribió o amplió la lección), **espera decisión** (quien revisó propone omitirlo; decide el responsable) o **pendiente** (falta escribirlo).

| N.º | Programa | Tema | Tipo | Importancia | Estado | Qué falta o qué se hizo |
|---|---|---|---|---|---|---|
| 1 | aws-mla-c02 | Aprovisionar y configurar recursos para cargas de ML e IA según la arquitectura y los requ | superficial | a_medias | pendiente | Las tres lecciones son genéricas (FastAPI y Docker, Kubernetes con vLLM y HPA, GitHub Actions) y no nombran AWS ni una sola vez. Falta todo lo que el examen evalúa: endpoints de SageMaker AI (tiempo r |
| 2 | aws-aip-c01 | Gobierno y cumplimiento: model cards, linaje de datos, auditoría y monitoreo de deriva y a | superficial | a_medias | pendiente | La sección 3 nombra bien las piezas (model cards de SageMaker AI, linaje con Glue, CloudTrail frente al registro de invocaciones, monitoreo de deriva y abuso) y explica con detalle el registro de invo |
| 3 | google-cloud-genai-leader | Conceptos, casos de uso y enfoques de ML de la IA generativa | sin_leccion | importante | pendiente | Las lecciones asignadas no tratan el tema: L-029 es el ciclo de un proyecto de datos (CRISP-DM) y L-037 es la matemática de la atención; ninguna dice qué es la IA generativa frente a la IA que clasifi |
| 4 | aws-aip-c01 | Patrones de aplicación y herramientas: interfaces con streaming, Amplify y OpenAPI, Bedroc | superficial | a_medias | pendiente | El streaming está completo (código real con converse_stream y reintentos), pero Amplify, OpenAPI, Bedrock Data Automation y Amazon Q Developer tienen un párrafo descriptivo cada uno, y el troubleshoot |
| 5 | platzi-ai-software-engineer | Cómo guardar embeddings en Parquet para la nube | superficial | omitir | espera decisión | Se explica en un párrafo por qué Parquet (por columnas, comprime, se calcula una vez) y qué hace el curso, pero no hay ningún procedimiento: falta el código que arma el DataFrame con id, título, texto |
| 6 | hugging-face-cursos | 11 – Fine-tuning de LLMs | superficial | importante | pendiente | SFT y LoRA están bien (cuenta de parámetros, código con TRL y PEFT, merge_and_unload), pero las otras dos partes del capítulo quedan en una línea cada una: las plantillas de chat no tienen código (tok |
| 7 | platzi-desarrollo-aplicaciones-ia | Bot jefe: cómo coordinar toda tu flota de bots | superficial | a_medias | pendiente | El bot jefe ocupa un párrafo (bot principal, traspaso por mensajes, grupos y archivos, el ejemplo del viaje) y el juguete solo reparte por palabra clave. Falta el procedimiento concreto: qué instrucci |
| 8 | utokyo-doctorado-informatica | Requisito de ética: cursos de ética de Ingeniería, Ciencias o la escuela de posgrado (por  | superficial | importante | pendiente | La regla administrativa está bien (qué cursos valen, que puede valer uno previo de UTokyo), pero el contenido de un curso de ética de la investigación solo se nombra en un párrafo del desarrollo: fabr |
| 9 | tsinghua-phd-computer-science | Big Data Intelligence | superficial | importante | pendiente | C-5704 le dedica un bloque de cuatro párrafos de nivel de divulgación (minería, bayesiano, causal y refuerzo, uno por línea) sin fórmulas ni ejercicio propio; para un doctorado falta todo el núcleo té |
| 10 | jhu-ms-ai | RAG agéntico | superficial | importante | pendiente | El bloque explica qué es RAG agéntico (decidir si buscar, calificar documentos, reescribir y reintentar) y trae el grafo del tutorial de LangGraph, pero el código no se ejecutó y el único ejercicio de |
| 11 | nus-maestria-ia | CS5339 Teoría y algoritmos para el aprendizaje automático (Theory and Algorithms for Machi | superficial | importante | pendiente | CS5339 es una materia entera de teoría y la lección le da un bloque: la cota PAC de clase finita sin demostrarla, VC y Rademacher solo nombradas, y 'algoritmos con garantías' como lista. Falta: deriva |
| 12 | berkeley-mids | Visualización de datos | superficial | a_medias | pendiente | El bloque de DATASCI 209 da buenos principios (explorar contra explicar, jerarquía de percepción, honestidad visual, Anscombe), pero no se construye ninguna visualización: el único código calcula esta |
| 13 | duke-aipi | AIPI 503: bootcamp online de Python y matemática para ciencia de datos (NumPy, Pandas, Mat | superficial | omitir | espera decisión | La parte de Python, NumPy, Pandas y Matplotlib está completa, con código, simulacro y criterio de suficiencia. La 'matemática para ciencia de datos' queda en estadística descriptiva, producto punto y  |
| 14 | eth-msc-data-science | 401-4944-20 Matemática de la ciencia de datos (Mathematics of Data Science) | superficial | importante | pendiente | 401-4944-20 es una materia de teoremas y demostraciones y la lección le da un párrafo que nombra cinco ideas (concentración, matrices aleatorias, recuperación de bajo rango o dispersa, agrupamiento es |
| 15 | ntu-msc-ai | AI6125 Sistemas multiagente (Multi-Agent System) | superficial | importante | pendiente | El bloque recorre los temas de AI6125 (benevolentes contra egoístas, red de contratos, dilema del prisionero repetido, segundo precio) con un juguete que corre, pero a nivel introductorio: no calcula  |
| 16 | eth-msc-data-science | 263-5902-00 Visión por computadora (Computer Vision) | superficial | importante | pendiente | En C-5803 la visión por computadora ocupa un párrafo que nombra formación de imagen, calibración, puntos clave, varias vistas, flujo óptico, detección y segmentación, sin ninguna fórmula, código ni ej |
| 17 | wharton-mba-ia | FNCE 7800 FinTech | superficial | a_medias | pendiente | FNCE 7800 tiene un párrafo con los tres temas oficiales (préstamos en plataformas, blockchain y registros distribuidos, trading cuantitativo con datos no estándar) y una sola idea (datos censurados po |
| 18 | cmu-ms-aie | 18-898D Procesamiento de señales en grafos | superficial | a_medias | pendiente | La base está bien formalizada (L = D − A, x^T L x como suavidad, transformada de Fourier en grafos, filtros polinomiales) y tiene un caso que corre con salida, pero es un solo bloque para una materia  |
| 19 | stanford-ai-graduate-certificate | Learning data distribution | superficial | importante | pendiente | L-040 explica qué es «aprender una distribución» en forma intuitiva y desarrolla VAE, GAN y difusión, y L-010 es probabilidad básica; ninguna presenta el marco común de CS236: elegir familia de modelo |
| 20 | stanford-ai-graduate-certificate | Different system architectures and their verification | superficial | importante | pendiente | La sección 4 de C-7017 describe bien las arquitecturas (sentir-planificar-actuar, subsunción, tres capas, de extremo a extremo) y nombra los métodos de verificación, pero solo en prosa: no hay fórmula |
| 21 | eth-cas-ai-data-ml | Qué es un algoritmo y cómo se mide su rendimiento | superficial | a_medias | pendiente | L-083 es una lección de tipos de datos y TAD: trae la definición formal de O grande, el costo amortizado y tablas de costos por estructura, pero no define qué es un algoritmo (finito, preciso, correct |
| 22 | cmu-certificado-genai-llm | Aplicaciones como subtitulado de imágenes y video y recuperación entre modalidades | superficial | importante | pendiente | La recuperación entre modalidades está completa (pérdida contrastiva calculada a mano, Recall@k, CLIP con código y proyecto guiado). El subtitulado, en cambio, queda en historia y usos: falta el objet |
| 23 | stanford-ai-graduate-certificate | Automated techniques for improving the accuracy and efficiency of long-horizon agents | superficial | importante | pendiente | Por separado las piezas están bien: C-1009 trae optimización automática (OPRO, MIPROv2, GEPA, GRPO con cuentas, agentes como optimizadores) y C-3308 el horizonte largo (error compuesto pⁿ, verificació |
| 24 | fiuba-ceia | Ingeniería de datos y de atributos | sin_leccion | importante | pendiente | L-067 es estadística descriptiva (media, mediana, cuantiles, atípicos, escalado robusto); no trata limpieza, faltantes, codificación de categóricas, escalado para modelos, creación ni selección de atr |
| 25 | fiuba-ceia | Descripción de imágenes | sin_leccion | importante | pendiente | L-043 trata clasificación, detección (IoU, supresión de no máximos), segmentación, tareas de lenguaje y CLIP, pero no habla de describir imágenes (image captioning) en ningún lugar. Falta la arquitect |
| 26 | eth-cas-ai-data-ml | El hardware de hoy | sin_leccion | a_medias | pendiente | L-103 es álgebra de Boole y circuitos lógicos (De Morgan, Karnaugh, sumadores); no compara CPU, GPU y aceleradores ni explica por qué el límite suele ser mover datos. Eso está desarrollado en L-104 (v |
| 27 | stanford-ai-graduate-certificate | Exact and approximate inference methods | superficial | importante | pendiente | L-011 está al nivel de CS188 (enumeración, eliminación de variables con un ejemplo, muestreo por rechazo, ponderación y Gibbs). Para CS228 falta la inferencia exacta de posgrado: complejidad según el  |
| 28 | utn-lic-inteligencia-artificial | Introducción, antecedentes y fundamentación | superficial | omitir | espera decisión | L-064 desarrolla muy bien la pregunta de investigación, los objetivos, el método y el criterio de éxito, pero la introducción, los antecedentes y la fundamentación aparecen solo en una oración, un nod |
| 29 | stanford-cs336 | Gated DeltaNet (y variantes) | superficial | importante | pendiente | Está la recurrencia S_t = γ_t(I − β_t k_t k_tᵀ)S_{t−1} + β_t k_t v_tᵀ, su lectura término a término y un juguete que muestra el borrado dirigido, pero queda corto para un curso que construye el modelo |
| 30 | jku-bsc-ai | Seminar in AI | sin_leccion | omitir | espera decisión | El seminario consiste en elegir un tema de investigación, leer los papers principales con criterio, presentarlos frente al grupo y responder preguntas; L-064 trata plantear objetivos y método de un pr |
| 31 | utn-lic-inteligencia-artificial | Búsquedas en espacio de estado y en espacio de solución | superficial | a_medias | pendiente | La búsqueda en espacio de estados está completa en L-002 (formulación, BFS, DFS, profundización iterativa, costos, ejercicio). La búsqueda en espacio de soluciones (búsqueda local sobre soluciones com |
| 32 | tsinghua-clase-ia | Algorithm Design 算法设计 | sin_leccion | importante | pendiente | L-090 trata lenguajes formales, autómatas y expresiones regulares: nada de diseño de algoritmos. En Learn hay piezas en otras lecciones (L-085 búsqueda y ordenamiento, L-139 flujos en redes, aleatoriz |
| 33 | jku-bsc-ai | Learning from Usergenerated Data | sin_leccion | importante | pendiente | C-3630 (Coderhouse) trata pipelines de datos y optimización de memoria y tiempo en pandas; no habla de aprender de datos de usuarios. Learn no tiene una lección de grado de sistemas de recomendación:  |

## Ids reservados

Las lecciones nuevas de esta revisión usan los ids L-500 a L-799 (tipo temario), para no chocar con las L- que agregan otras tareas. Se toma el siguiente libre de ese rango.

## Decisiones del responsable

- 23/12/2026: los temas que falten se completan con enlaces desde el Programa de Estudio Learn ('Para completar temas de los programas') con su avance y su examen (1.78.0).
- 24/12/2026: primero el listado completo y este status para que cualquier IA siga desde donde quedó.
- 24/12/2026: revisar y escribir a la vez, tanda por tanda, dejando siempre este status actualizado. Lo importante y lo a medias se escribe; lo que se propone omitir espera decisión.

## Espera decisión del responsable

- Los incompletos marcados 'omitir' (estado 'espera decisión' en la tabla): escribirlos o dejarlos afuera.

## Próximo paso

Tomar la tanda maestrias-01 con `python3 tools/revision_programa.py tomar maestrias-01 --por "<nombre>"`, subir solo el status, y revisar y escribir sus temas como dice el método. Al terminar: `cargar` los resultados, validar, subir y dejar este archivo actualizado.
