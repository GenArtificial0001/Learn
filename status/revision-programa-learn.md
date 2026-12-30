# Revisión del Programa de Estudio Learn: estado

Este archivo lo arma `tools/revision_programa.py` a partir de `revision-programa-learn.json`. No lo edites a mano.

## Objetivo

Que el Programa de Estudio Learn tenga todo lo que enseñan los programas que sigue Learn (doctorados, maestrías, posgrados, grados, terciarios, certificaciones y cursos), cada tema al nivel del programa de origen, para estudiar en un solo lugar sin dejar nada afuera. Cada tema queda escrito una sola vez: si dos programas piden lo mismo, se amplía o se escribe una sola lección y se enlaza desde los dos. Criterio del responsable (24/12/2026): primero se termina el Programa de Estudio Learn con todo lo necesario para ser experto. Un tema entra por el conocimiento que aporta, nunca por el programa o el proveedor del que viene: si Platzi, AWS o cualquier curso trae conocimiento necesario, se suma.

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
- **omitir**: Solo lo que no hace falta para ser experto: pasos de una consola o de un producto puntual sin concepto detrás, trámites, o temas ajenos a la IA y a sus bases (por ejemplo idioma o liderazgo). Si detrás hay un concepto, se extrae y se escribe el concepto. No se escribe hasta que el responsable decida.

## Avance

Temas a revisar: 5793 (más 67 requisitos administrativos que no se revisan). Revisados: 3862.

| Escalón | Temas | Revisados |
|---|---|---|
| maestrias | 666 | 666 |
| posgrados | 456 | 456 |
| doctorado | 237 | 237 |
| universitario | 747 | 747 |
| certificaciones | 223 | 10 |
| terciario | 218 | 10 |
| cursos | 3246 | 1736 |

Resultados: completo: 2682, superficial: 370, mal_vinculado: 774, sin_leccion: 36.

## Tandas

| Tanda | Programa | Temas | Estado | Por |
|---|---|---|---|---|
| muestra-00 | varios (incompletos de la muestra del 23/12) | 33 | hecha | Claude Duet |
| muestra-01 | varios (pendientes de la muestra y de maestrías) | 5 | hecha | Claude Duet |
| muestra-02 | varios (pendientes a medias de maestrías) | 2 | hecha | Claude Duet |
| muestra-03 | varios (pendientes de posgrados) | 1 | hecha | Claude Duet |
| muestra-04 | varios (temas del Máster de LIDR que no estaban en el Programa de Estudio Learn) | 16 | hecha | Claude |
| maestrias-01 | cmu-ms-aie | 26 | hecha | Claude Duet |
| maestrias-02 | jhu-ms-ai | 39 | hecha | Claude Duet |
| maestrias-03 | duke-aipi | 17 | hecha | Claude Duet |
| maestrias-04 | mit-sloan-mban | 15 | hecha | Claude Duet |
| maestrias-05 | stanford-mscs-ia | 40 | hecha | Claude Duet |
| maestrias-06 | stanford-mscs-ia | 1 | hecha | Claude Duet |
| maestrias-07 | cmu-ms-machine-learning | 21 | hecha | Claude Duet |
| maestrias-08 | nus-maestria-ia | 16 | hecha | Claude Duet |
| maestrias-09 | ntu-msc-ai | 18 | hecha | Claude Duet |
| maestrias-10 | berkeley-mids | 18 | hecha | Claude Duet |
| maestrias-11 | cambridge-mphil-mlmi | 29 | hecha | Claude Duet |
| maestrias-12 | tsinghua-advanced-computing | 23 | hecha | Claude Duet |
| maestrias-13 | eth-msc-data-science | 30 | hecha | Claude Duet |
| maestrias-14 | imperial-msc-ai | 22 | hecha | Claude Duet |
| maestrias-15 | uba-maestria-explotacion-datos | 18 | hecha | Claude Duet |
| maestrias-16 | wharton-mba-ia | 39 | hecha | Claude Duet |
| posgrados-01 | cmu-certificado-genai-llm | 22 | hecha | Claude Duet |
| posgrados-02 | harvard-extension-ai-graduate-certificate | 4 | hecha | Claude Duet |
| posgrados-03 | columbia-cpa-data-sciences | 15 | hecha | Claude Duet |
| posgrados-04 | uw-modern-ai-methods | 22 | hecha | Claude Duet |
| posgrados-05 | eth-cas-ai-data-ml | 22 | hecha | Claude Duet |
| posgrados-06 | nus-iss-intelligent-reasoning-systems | 28 | hecha | Claude Duet |
| posgrados-07 | fiuba-ceia | 40 | hecha | Claude Duet |
| posgrados-08 | fiuba-ceia | 40 | hecha | Claude Duet |
| posgrados-09 | fiuba-ceia | 24 | hecha | Claude Duet |
| posgrados-10 | stanford-ai-graduate-certificate | 40 | hecha | Claude Duet |
| posgrados-11 | stanford-ai-graduate-certificate | 40 | hecha | Claude Duet |
| posgrados-12 | stanford-ai-graduate-certificate | 40 | hecha | Claude Duet |
| posgrados-13 | stanford-ai-graduate-certificate | 24 | hecha | Claude Duet |
| posgrados-14 | itba-especializacion-ciencia-de-datos | 40 | hecha | Claude Duet |
| posgrados-15 | itba-especializacion-ciencia-de-datos | 40 | hecha | Claude Duet |
| posgrados-16 | itba-especializacion-ciencia-de-datos | 15 | hecha | Claude Duet |
| doctorado-01 | cmu-phd-machine-learning | 22 | hecha | Claude Duet |
| doctorado-02 | stanford-phd-computer-science | 21 | hecha | Claude Duet |
| doctorado-03 | mit-phd-eecs-ai | 20 | hecha | Claude Duet |
| doctorado-04 | berkeley-phd-eecs-ai | 18 | hecha | Claude Duet |
| doctorado-05 | eth-doctorado-computer-science | 16 | hecha | Claude Duet |
| doctorado-06 | oxford-cdt-aims | 29 | hecha | Claude Duet |
| doctorado-07 | tsinghua-phd-computer-science | 26 | hecha | Claude Duet |
| doctorado-08 | pku-phd-inteligencia-artificial | 16 | hecha | Claude Duet |
| doctorado-09 | nyu-phd-data-science | 18 | hecha | Claude Duet |
| doctorado-10 | utokyo-doctorado-informatica | 15 | hecha | Claude Duet |
| doctorado-11 | kyoto-doctorado-informatica | 13 | hecha | Claude Duet |
| doctorado-12 | uba-doctorado-ciencias-computacion | 23 | hecha | Claude Duet |
| universitario-01 | stanford-cs329z | 22 | hecha | Claude Duet |
| universitario-02 | stanford-cs224g | 40 | hecha | Claude Duet |
| universitario-03 | stanford-cs224g | 22 | hecha | Claude Duet |
| universitario-04 | stanford-cs336 | 40 | hecha | Claude Duet |
| universitario-05 | stanford-cs336 | 40 | hecha | Claude Duet |
| universitario-06 | stanford-cs336 | 40 | hecha | Claude Duet |
| universitario-07 | stanford-cs336 | 29 | hecha | Claude Duet |
| universitario-08 | stanford-cme295 | 40 | hecha | Claude Duet |
| universitario-09 | stanford-cme295 | 9 | hecha | Claude Duet |
| universitario-10 | cmu-11-868-llm-systems | 36 | hecha | Claude Duet |
| universitario-11 | berkeley-agentic-ai | 14 | hecha | Claude Duet |
| universitario-12 | cmu-bs-ai | 40 | hecha | Claude Duet |
| universitario-13 | cmu-bs-ai | 40 | hecha | Claude Duet |
| universitario-14 | cmu-bs-ai | 14 | hecha | Claude Duet |
| universitario-15 | mit-6-4-ai-decision-making | 35 | hecha | Claude Duet |
| universitario-16 | tsinghua-clase-ia | 40 | hecha | Claude Duet |
| universitario-17 | edinburgh-bsc-ai | 22 | hecha | Claude Duet |
| universitario-18 | jku-bsc-ai | 33 | hecha | Claude Duet |
| universitario-19 | hitotsubashi-social-data-science | 40 | hecha | Claude Duet |
| universitario-20 | hitotsubashi-social-data-science | 25 | hecha | Claude Duet |
| universitario-21 | uba-lic-ciencias-de-datos | 23 | hecha | Claude Duet |
| universitario-22 | utn-lic-inteligencia-artificial | 40 | hecha | Claude Duet |
| universitario-23 | utn-lic-inteligencia-artificial | 40 | hecha | Claude Duet |
| universitario-24 | utn-lic-inteligencia-artificial | 23 | hecha | Claude Duet |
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
| maestrias-17 | lidr-master-ai-engineering | 40 | hecha | Claude Duet |
| maestrias-18 | lidr-master-ai-engineering | 40 | hecha | Claude Duet |
| maestrias-19 | lidr-master-ai-engineering | 40 | hecha | Claude Duet |
| maestrias-20 | lidr-master-ai-engineering | 4 | hecha | Claude Duet |
| cursos-55 | utn-frba-diplomatura-ia-marketing-publicidad | 40 | hecha | Claude Duet |
| cursos-56 | utn-frba-diplomatura-ia-marketing-publicidad | 40 | hecha | Claude Duet |
| cursos-57 | utn-frba-diplomatura-ia-marketing-publicidad | 40 | hecha | Claude Duet |
| cursos-58 | curious-refuge-ai-filmmaking | 9 | hecha | Claude Duet |
| cursos-59 | curious-refuge-ai-vfx | 23 | hecha | Claude Duet |
| cursos-60 | deeptech-deepfake-literacy | 34 | hecha | Claude Duet |
| cursos-61 | umich-ai-for-creative-work | 40 | hecha | Claude Duet |
| cursos-62 | umich-ai-for-creative-work | 30 | hecha | Claude Duet |
| cursos-63 | iebs-master-ia-generativa-audiovisual | 22 | hecha | Claude Duet |
| cursos-64 | coderhouse-carrera-ai-marketing | 40 | hecha | Claude Duet |
| cursos-65 | coderhouse-carrera-ai-marketing | 20 | hecha | Claude Duet |
| cursos-66 | curious-refuge-ai-for-microdramas | 16 | hecha | Claude Duet |
| cursos-67 | curious-refuge-ai-screenwriting | 20 | hecha | Claude Duet |
| cursos-68 | ucla-extension-hybrid-ai-filmmaking | 27 | hecha | Claude Duet |
| cursos-69 | miami-ad-school-ai-for-creatives | 32 | hecha | Claude Duet |
| cursos-70 | adobe-create-and-enhance-visuals-with-ai | 40 | hecha | Claude Duet |
| cursos-71 | adobe-create-and-enhance-visuals-with-ai | 40 | hecha | Claude Duet |
| cursos-72 | adobe-create-and-enhance-visuals-with-ai | 13 | hecha | Claude Duet |
| cursos-73 | curious-refuge-ai-advertising | 22 | hecha | Claude Duet |
| cursos-74 | 4as-genai-certification-advertising | 36 | hecha | Claude Duet |
| cursos-75 | ecornell-marketing-ai | 40 | hecha | Claude Duet |
| cursos-76 | ecornell-marketing-ai | 8 | hecha | Claude Duet |
| cursos-77 | ucla-extension-ai-marketing-implementation | 19 | hecha | Claude Duet |
| cursos-78 | ibm-generative-ai-for-digital-marketing | 40 | hecha | Claude Duet |
| cursos-79 | ibm-generative-ai-for-digital-marketing | 40 | hecha | Claude Duet |
| cursos-80 | ibm-generative-ai-for-digital-marketing | 21 | hecha | Claude Duet |
| cursos-81 | google-digital-marketing-ecommerce | 40 | hecha | Claude Duet |
| cursos-82 | google-digital-marketing-ecommerce | 40 | hecha | Claude Duet |
| cursos-83 | google-digital-marketing-ecommerce | 13 | hecha | Claude Duet |
| cursos-84 | ideou-ai-design-thinking-certificate | 40 | hecha | Claude Duet |
| cursos-85 | ideou-ai-design-thinking-certificate | 40 | hecha | Claude Duet |
| cursos-86 | ideou-ai-design-thinking-certificate | 6 | hecha | Claude Duet |
| cursos-87 | hbs-online-design-thinking-innovation | 40 | hecha | Claude Duet |
| cursos-88 | hbs-online-design-thinking-innovation | 6 | hecha | Claude Duet |
| cursos-89 | imperial-creative-thinking-tools | 40 | hecha | Claude Duet |
| cursos-90 | imperial-creative-thinking-tools | 40 | hecha | Claude Duet |
| cursos-91 | imperial-creative-thinking-tools | 40 | hecha | Claude Duet |
| cursos-92 | imperial-creative-thinking-tools | 35 | hecha | Claude Duet |
| cursos-93 | pennstate-creativity-innovation-transformation | 39 | hecha | Claude Duet |
| cursos-94 | palermo-innovacion-empresarial | 20 | hecha | Claude Duet |
| cursos-95 | hbs-online-ai-essentials-for-business | 30 | hecha | Claude Duet |
| cursos-96 | mit-sloan-ai-business-strategy | 32 | hecha | Claude Duet |
| cursos-97 | wharton-ai-for-business-specialization | 40 | hecha | Claude Duet |
| cursos-98 | wharton-ai-for-business-specialization | 40 | hecha | Claude Duet |
| cursos-99 | wharton-ai-for-business-specialization | 40 | hecha | Claude Duet |
| cursos-100 | wharton-ai-for-business-specialization | 26 | hecha | Claude Duet |
| cursos-101 | esade-ia-en-los-negocios | 14 | hecha | Claude Duet |
| cursos-102 | palermo-planificacion-estrategica-ia | 40 | hecha | Claude Duet |
| unificacion-01 | Módulo único Diseño Multimedial, Marketing Digital y Creatividad e Innovación (D14 y D15 + 28 programas de 07. Cursos) | 0 | hecha | Claude Duet |
| unificacion-02 | Separar D14 en Diseño Multimedial y Marketing Digital, y Creatividad, Innovación e IA en los Negocios (con D11); lecciones L-985 a L-990 y posgrado UCEMA (pp 207) | 0 | hecha | Claude Duet |
| cursos-103 | ucema-gestion-estrategica-ia-automatizacion | 40 | hecha | Claude Duet |
| cursos-104 | ucema-gestion-estrategica-ia-automatizacion | 39 | hecha | Claude Duet |
| unificacion-03 | Recorte de los 12 temas repetidos de D14 y D16 (para_unir del 28/12): desarrollo en una lección y resumen con enlace en las demás | 0 | hecha | Claude Duet |
| videos-unaj-01 | Videos de clases de la UNAJ (Metodologías de Programación I, 2022) sobre patrones de diseño: apartado 'Para aumentar el conocimiento de patrones de diseño' en L-100 (pedido del responsable, 29/12) | 0 | hecha | Claude Duet |
| anuncios-01 | Cuatro programas de anuncios: Siglo 21 Certificado en Automatización de Procesos Empresariales con IA, Escuela de Posgrado de Salamanca Diplomado en Automatización de Agentes de IA, doinGlobal Professional Certificate en Implementación y Gestión de Agentes de IA y EBIS Máster en IA Generativa; temas nuevos al Programa de Estudio con lecciones L-504 a L-510 | 0 | hecha | Claude |
| maestrias-21 | ebis-master-ia-generativa | 40 | hecha | Claude |
| maestrias-22 | ebis-master-ia-generativa | 40 | hecha | Claude |
| maestrias-23 | ebis-master-ia-generativa | 40 | hecha | Claude |
| maestrias-24 | ebis-master-ia-generativa | 40 | hecha | Claude |
| maestrias-25 | ebis-master-ia-generativa | 9 | hecha | Claude |
| cursos-105 | siglo21-certificado-automatizacion-procesos-ia | 16 | hecha | Claude |
| cursos-106 | salamanca-diplomado-automatizacion-agentes-ia | 40 | hecha | Claude |
| cursos-107 | salamanca-diplomado-automatizacion-agentes-ia | 40 | hecha | Claude |
| cursos-108 | salamanca-diplomado-automatizacion-agentes-ia | 40 | hecha | Claude |
| cursos-109 | salamanca-diplomado-automatizacion-agentes-ia | 24 | hecha | Claude |
| cursos-110 | doinglobal-implementacion-gestion-agentes-ia | 29 | hecha | Claude |
| maestrias-26 | ebis-master-ia-generativa | 1 | hecha | Claude |
| cursos-111 | doinglobal-implementacion-gestion-agentes-ia | 5 | hecha | Claude |
| anuncios-02 | Corrección de L-986: la reforma del Reglamento de IA de la UE (AI Omnibus) ya está en vigor (pedido del responsable) | 0 | en curso | Claude |

## Incompletos (numerados)

Estado: **hecho** (se escribió o amplió la lección), **espera decisión** (quien revisó propone omitirlo; decide el responsable) o **pendiente** (falta escribirlo).

| N.º | Programa | Tema | Tipo | Importancia | Estado | Qué falta o qué se hizo |
|---|---|---|---|---|---|---|
| 1 | aws-mla-c02 | Aprovisionar y configurar recursos para cargas de ML e IA según la arquitectura y los requ | superficial | a_medias | hecho | Se escribió L-500 (D10) con las cuatro opciones de inferencia de SageMaker AI y sus límites, endpoint en VPC, despliegue con Boto3, métricas y objetivo de autoescalado (también GPU), a demanda frente  |
| 2 | aws-aip-c01 | Gobierno y cumplimiento: model cards, linaje de datos, auditoría y monitoreo de deriva y a | superficial | a_medias | hecho | Se amplió C-2003 con código real para activar el registro de invocaciones, crear una model card, filtro de métricas y alarma de abuso, la consulta de Logs Insights por usuario, un juguete que corre de |
| 3 | google-cloud-genai-leader | Conceptos, casos de uso y enfoques de ML de la IA generativa | sin_leccion | importante | hecho | Se escribió L-501 (D10) con los conceptos de la guía, el criterio de tres preguntas para generativa, tradicional o híbrido, la tabla de casos de uso por crear, resumir, descubrir y automatizar, los tr |
| 4 | aws-aip-c01 | Patrones de aplicación y herramientas: interfaces con streaming, Amplify y OpenAPI, Bedroc | superficial | a_medias | hecho | Se amplió C-2002 con los límites de API Gateway frente al streaming, un contrato OpenAPI con streaming y límites, BDA paso a paso con código real asíncrono y umbral de revisión humana, la consulta rea |
| 5 | platzi-ai-software-engineer | Cómo guardar embeddings en Parquet para la nube | superficial | a_medias | hecho | Se amplió C-0914 con el procedimiento de Parquet (DataFrame con embedding como lista de float32, to_parquet con pyarrow, Blob Storage, read_parquet por columnas y subida por lotes con upload_documents |
| 6 | hugging-face-cursos | 11 – Fine-tuning de LLMs | superficial | importante | hecho | Se amplió C-2502 (cap. 11) con plantillas de chat ChatML y apply_chat_template (código que corre con Jinja), el procedimiento de evaluación antes y después con lighteval y una comparación pareada que  |
| 7 | platzi-desarrollo-aplicaciones-ia | Bot jefe: cómo coordinar toda tu flota de bots | superficial | a_medias | hecho | Se amplió C-0813 con las cuatro partes de las instrucciones del bot jefe, instrucciones de ejemplo, qué hacer cuando un especialista falla o una aprobación vence, un ejemplo resuelto de una delegación |
| 8 | utokyo-doctorado-informatica | Requisito de ética: cursos de ética de Ingeniería, Ciencias o la escuela de posgrado (por  | superficial | importante | hecho | Se escribió L-540 (FFP con criterios de la ORI, caso Schön, mejor semilla y fuga con código, ICMJE y CRediT, Belmont, uso dual y conflicto de interés, caso analizado) y se la enlazó con L-126 y L-065. |
| 9 | tsinghua-phd-computer-science | Big Data Intelligence | superficial | importante | hecho | Se amplió L-164 con Count-Min (con demostración de la cota), HyperLogLog y el costo de comunicación servidor de parámetros contra all-reduce en anillo, y C-5704 con Bayes conjugado en flujo, SGLD, IPW |
| 10 | jhu-ms-ai | RAG agéntico | superficial | importante | hecho | Se amplió C-1803 con Self-RAG, CRAG, Adaptive-RAG y varios saltos con su mecanismo, una tabla comparativa, cómo se evalúa (recall@k, fidelidad, abstención, costo y latencia), un juguete que corre comp |
| 11 | nus-maestria-ia | CS5339 Teoría y algoritmos para el aprendizaje automático (Theory and Algorithms for Machi | superficial | importante | hecho | Se escribió L-541 (clase finita realizable y agnóstica demostradas, VC y lema de Sauer, Rademacher y clases lineales, márgenes, convergencia de SGD con código) y se la enlazó con C-5303 y L-026. |
| 12 | berkeley-mids | Visualización de datos | superficial | a_medias | hecho | Se amplió C-5504 con la gramática de gráficos en Altair (exploratorio, explicativo y tablero con pincel), mapas de color perceptualmente uniformes con la luminosidad de viridis y jet calculada, intera |
| 13 | duke-aipi | AIPI 503: bootcamp online de Python y matemática para ciencia de datos (NumPy, Pandas, Mat | superficial | importante | hecho | Se amplió C-1901 con derivadas, gradiente, regla de la cadena y descenso por gradiente en NumPy, binomial, normal, esperanza y Bayes, normas, inversa y ecuaciones normales (texto, fórmulas, código, ej |
| 14 | eth-msc-data-science | 401-4944-20 Matemática de la ciencia de datos (Mathematics of Data Science) | superficial | importante | hecho | Se escribió L-542 (concentración, JL con demostración, Marchenko-Pastur y BBP medidos, norma nuclear con soft-impute, Cheeger con corte por barrido, NSP y transición de fase de la norma 1). |
| 15 | ntu-msc-ai | AI6125 Sistemas multiagente (Multi-Agent System) | superficial | importante | hecho | Se amplió C-5404 con red de contratos y FIPA-ACL, agentes BDI, DCOP, asignación óptima contra subasta golosa, núcleo y Shapley, votación (Borda, Condorcet, Arrow, Gibbard-Satterthwaite), código, ejemp |
| 16 | eth-msc-data-science | 263-5902-00 Visión por computadora (Computer Vision) | superficial | importante | hecho | Se enlazó el tema a L-169, L-170, L-057, L-063, L-043 y L-150, que cubren formación de imagen, calibración, varias vistas, flujo óptico, bordes, detección y segmentación; y se amplió L-169 con puntos  |
| 17 | wharton-mba-ia | FNCE 7800 FinTech | superficial | a_medias | hecho | Se amplió C-6102 con precio de un préstamo por pérdida esperada e inferencia de rechazados, compensación y liquidación (T+1) con enlace a L-146 y C-5904, y un backtest que corre con validación en el t |
| 18 | cmu-ms-aie | 18-898D Procesamiento de señales en grafos | superficial | a_medias | hecho | Se amplió C-1403 con convolución y modulación, muestreo y reconstrucción, grafos dirigidos con A como desplazamiento, Chebyshev hasta la GCN, código y ejercicio propio; se cambió L-149 (computación gr |
| 19 | stanford-ai-graduate-certificate | Learning data distribution | superficial | importante | hecho | Se amplió L-040 con el marco común de CS236 (familia, divergencia y algoritmo), la derivación KL↔MLE, el D* de la GAN y JSD con un ejemplo a mano, divergencias f y Wasserstein, evaluación (bits por di |
| 20 | stanford-ai-graduate-certificate | Different system architectures and their verification | superficial | importante | hecho | Se amplió la sección 4 de C-7017 con robustez STL, filtro de barrera de control con código, alcanzabilidad, falsificación por búsqueda al azar y pasos nuevos en el ejercicio; se enlazó L-141. |
| 21 | eth-cas-ai-data-ml | Qué es un algoritmo y cómo se mide su rendimiento | superficial | a_medias | hecho | Se agregó L-085 al tema y se sumó a L-083 el bloque «Qué es un algoritmo y cómo se mide su trabajo» (definición, corrección con invariante, peor caso y caso promedio) con código que cuenta operaciones |
| 22 | cmu-certificado-genai-llm | Aplicaciones como subtitulado de imágenes y video y recuperación entre modalidades | superficial | importante | hecho | Lección nueva L-520 (subtitulado de imágenes y video: objetivo con teacher forcing, atención sobre regiones, haz, BLEU a mano, CIDEr, BLIP, subtitulado denso con IoU temporal, códigos que corren y eje |
| 23 | stanford-ai-graduate-certificate | Automated techniques for improving the accuracy and efficiency of long-horizon agents | superficial | importante | hecho | Se amplió C-1009 con el bloque «Optimizar agentes de horizonte largo» (asignación de crédito, recompensa de proceso y PRM, prompts sobre trazas largas, memoria de flujos AWM, compactación aprendida ME |
| 24 | fiuba-ceia | Ingeniería de datos y de atributos | sin_leccion | importante | hecho | Se reasignó el tema a L-031, L-032, C-3619, C-3727 y C-3640, y se amplió L-032 con un bloque de ingeniería de atributos: mecanismos de faltantes y su efecto en la imputación, codificación por objetivo |
| 25 | fiuba-ceia | Descripción de imágenes | sin_leccion | importante | hecho | Se escribió la lección nueva L-520, que cubre la descripción de imágenes completa (codificador CNN + decodificador recurrente, atención, entrenamiento, decodificación voraz y en haz, transformers y BL |
| 26 | eth-cas-ai-data-ml | El hardware de hoy | mal_vinculado | a_medias | hecho | Se reasignó el tema a L-104 y se le sumó un bloque sobre la TPU y los aceleradores especializados (ASIC, MXU, arreglo sistólico) con una tabla CPU, GPU y TPU |
| 27 | stanford-ai-graduate-certificate | Exact and approximate inference methods | superficial | importante | hecho | Se escribió L-543 (ancho de árbol y mínimo relleno, suma-producto y max-producto, árbol de cliques, BP con ciclos, campo medio y Metropolis-Hastings contra la solución exacta) y se sumó L-112 a la cob |
| 28 | utn-lic-inteligencia-artificial | Introducción, antecedentes y fundamentación | superficial | a_medias | hecho | Se amplió L-064 con «Escribir la introducción, los antecedentes y la fundamentación» (modelo CaRS en cuatro párrafos, matriz de antecedentes con fuentes reales, fundamentación con relevancia, benefici |
| 29 | stanford-cs336 | Gated DeltaNet (y variantes) | superficial | importante | hecho | Se amplió la sección 5 de C-1204 con la derivación de la regla delta como paso de gradiente (tabla de objetivos en línea), la forma por bloques con representación WY verificada contra la recurrente en |
| 30 | jku-bsc-ai | Seminar in AI | sin_leccion | a_medias | hecho | Se amplió L-125 con el seminario de investigación de grado (lista de lectura, tres pasadas enlazando L-154, lista de control para criticar un resultado, charla de 20 minutos, preguntas e informe) y un |
| 31 | utn-lic-inteligencia-artificial | Búsquedas en espacio de estado y en espacio de solución | superficial | a_medias | hecho | Se agregó L-004 al tema y se sumó a L-004 el contraste entre espacio de estados y espacio de soluciones con las 8 reinas planteadas de las dos maneras, código que cuenta los estados de cada formulació |
| 32 | tsinghua-clase-ia | Algorithm Design 算法设计 | sin_leccion | importante | hecho | Se escribió L-544 (divide y vencerás con teorema maestro y Karatsuba, voraces con argumento de intercambio, programación dinámica con edición, mochila y Bellman-Ford) y se reasignó el tema a L-544, L- |
| 33 | jku-bsc-ai | Learning from Usergenerated Data | sin_leccion | importante | hecho | Lección nueva L-521 (sistemas de recomendación: colaborativo usuario-usuario e ítem-ítem con similitud a mano, ALS con retroalimentación implícita, por contenido, precisión@k, recall@k y nDCG a mano,  |
| 34 | duke-aipi | MENG 540 Gestión de industrias de alta tecnología | superficial | omitir | espera decisión | C-1903 da una sección sobre pasar de hacer a liderar y la tabla de Thomas-Kilmann; liderazgo, comunicación, trabajo en equipo y liderazgo ético quedan resumidos. Es gestión, ajena a la IA. |
| 35 | stanford-mscs-ia | Área C de amplitud: Sistemas (por ejemplo CS 143 Compiladores, CS 144 Introducción a las r | superficial | a_medias | hecho | Lección nueva L-760 (back-end de un compilador: código de tres direcciones y SSA, plegado, propagación, CSE, código muerto, vivacidad, asignación de registros por coloreo con derrames y generación de  |
| 36 | tsinghua-advanced-computing | Idioma chino (Chinese Language) | superficial | omitir | espera decisión | C-5701 explica qué pide la materia y cómo funciona el idioma (tonos, caracteres, pinyin), pero no enseña chino a ningún nivel; es una materia de idioma ajena a la IA. |
| 37 | tsinghua-advanced-computing | Cultura y sociedad chinas (Chinese Culture and Society) | superficial | omitir | espera decisión | C-5701 resume los temas que nombra la página y la forma de evaluación, sin desarrollar cultura ni sociedad china; es una materia ajena a la IA. |
| 38 | imperial-msc-ai | COMP70007 Optimización computacional (Computational Optimisation), primavera | superficial | a_medias | hecho | Se amplió L-601 con orden cero (búsqueda por coordenadas y patrones, Nelder-Mead, gradiente por diferencias, con convergencia y juguete en Rosenbrock), PCA robusto por ADMM (teorema, λ, juguete y gráf |
| 39 | imperial-msc-ai | COMP70006 Finanzas computacionales (Computational Finance), otoño | superficial | omitir | espera decisión | C-5904 da el valor del dinero en el tiempo, un árbol binomial y la cartera de mínima varianza; faltan Black-Scholes y la paridad put-call, bonos y duración, CAPM, medidas de riesgo (VaR y CVaR), simul |
| 40 | imperial-msc-ai | COMP70017 Principios de los registros distribuidos (Principles of Distributed Ledgers), ot | superficial | omitir | espera decisión | C-5904 y L-146 cubren cadenas de bloques, prueba de trabajo y de participación, Merkle y consenso, y C-5904 un AMM; faltan la programación de contratos en Solidity y la EVM, el diseño de aplicaciones  |
| 41 | imperial-msc-ai | COMP70021 Computación cuántica (Quantum Computing), otoño | superficial | a_medias | hecho | Se amplió L-140 con simulación hamiltoniana y fórmulas de Trotter de primer y segundo orden, tomografía y sombras clásicas, código de repetición de 3 qubits (síndromes, tabla, diagrama, error lógico)  |
| 42 | wharton-mba-ia | Contabilidad: ACCT 6110 Fundamentos de contabilidad financiera, o ACCT 6130 Fundamentos de | superficial | omitir | espera decisión | C-6101 resume ACCT 6110/6130 en un bloque (los tres estados, partida doble, devengado y costo relevante con un ejemplo); falta la contabilidad financiera completa (asientos, análisis de estados y nota |
| 43 | wharton-mba-ia | Finanzas corporativas: FNCE 6110 Finanzas corporativas, o FNCE 6210 Finanzas corporativas  | superficial | omitir | espera decisión | C-6101 desarrolla VPN, TIR y recupero con código y gráfico; CAPM, opciones, eficiencia de mercado, estructura y costo de capital y dividendos van en una línea cada uno. Son finanzas corporativas, ajen |
| 44 | wharton-mba-ia | Macroeconomía: FNCE 6130 Macroeconomía y el entorno económico global, o FNCE 6230 (media C | superficial | omitir | espera decisión | C-6101 da la descripción de FNCE 6130, la relación de Fisher y por qué deflactar precios para un modelo de demanda; ingreso nacional, dinero, tipo de cambio y políticas de estabilización no se desarro |
| 45 | wharton-mba-ia | Estudios legales: LGST 6110 Responsabilidad en la gestión global, LGST 6120 Responsabilida | superficial | omitir | espera decisión | C-6101 describe las tres materias y aplica los tres marcos éticos a usar datos de clientes; sistemas legales, gobierno corporativo, soborno, deberes del agente e información privilegiada no se desarro |
| 46 | wharton-mba-ia | Management: MGMT 6100 Fundamentos de trabajo en equipo y liderazgo, y MGMT 6110 Gestión de | superficial | omitir | espera decisión | C-6101 describe MGMT 6100, 6110 y 6120 y los aplica a la IA en un párrafo; liderazgo, dinámica de equipos y estrategia de empresas establecidas o emergentes no se desarrollan. Es liderazgo y gestión,  |
| 47 | wharton-mba-ia | Marketing: MKTG 6110 Dirección de marketing, y MKTG 6120 Estrategia de marketing dinámica  | superficial | omitir | espera decisión | C-6101 describe MKTG 6110, 6120 y 6130 (segmentación, mezcla, ciclo de vida, simulación SABRE) en un bloque sin práctica. Es dirección de marketing, ajena a la IA; la parte analítica (segmentar con cl |
| 48 | wharton-mba-ia | Comunicación gerencial: WHCP 6160 Comunicación gerencial, o WHCP 6180 Comunicación emprend | superficial | omitir | espera decisión | C-6101 describe WHCP 6160 y 6180 y da una estructura de mensaje aplicada a un proyecto de IA; persuasión, presentación y pitch no se practican. Es comunicación, ajena a la IA. |
| 49 | wharton-mba-ia | MKTG 7370 Neurociencia aplicada a decisiones de negocio | superficial | omitir | espera decisión | C-6102 describe MKTG 7370 y da un concepto central en dos líneas; anatomía cerebral, métodos de medición y sus aplicaciones a publicidad y decisiones no se desarrollan. Es neurociencia aplicada al mar |
| 50 | wharton-mba-ia | MKTG 7680 Contagioso: cómo prenden las cosas | superficial | omitir | espera decisión | C-6102 describe MKTG 7680 y la cuenta de R mayor o menor que 1; la psicología y sociología de por qué las ideas se difunden no se desarrolla. Es marketing, ajeno a la IA; la difusión en redes con mode |
| 51 | wharton-mba-ia | MGMT 7310 Estrategia tecnológica | superficial | omitir | espera decisión | C-6103 da la idea de crear y capturar valor en ecosistemas y la aplica al mercado de IA; complementos, apropiabilidad, estándares, disrupción y simulación de estrategia no se desarrollan. Es estrategi |
| 52 | wharton-mba-ia | MGMT 8020 Cambio, innovación y emprendimiento | superficial | omitir | espera decisión | C-6103 describe MGMT 8020 y la diferencia entre riesgo y ambigüedad; la gestión de startups y equipos emprendedores con simulaciones no se desarrolla. Es emprendimiento, ajeno a la IA; los proyectos d |
| 53 | fiuba-ceia | Fundamentos de medicina y aplicaciones de IA | superficial | a_medias | hecho | Se amplió L-123 con IA en la intervención quirúrgica (Cholec80, EndoNet, EndoVis 2017), código que corre de fases con filtrado en línea y Viterbi, un ejemplo a mano, simulación para entrenar (ensayo M |
| 54 | cmu-phd-machine-learning | Calendario sugerido: electiva 1 en el otoño del año 2 y electiva 2 en la primavera del año | mal_vinculado | omitir | espera decisión | Enlazaba C-1601 (LLM) y L-054 (interpretabilidad), que no hablan del calendario. El calendario sugerido de CMU (electivas en el otoño y la primavera del año 2, materias completas en el otoño del año 3 |
| 55 | stanford-phd-computer-science | Un título de grado o máster en Computación exime de las cuatro; las unidades eximidas no c | sin_leccion | omitir | espera decisión | Regla de exención de Stanford (un título en Computación exime de las cuatro y esas unidades no cuentan). Las lecciones enlazadas (C-4302, L-080) no la tratan y no hay conocimiento detrás para escribir |
| 56 | stanford-phd-computer-science | CS 300 Departmental Lecture Series (1 unidad), en el primer trimestre del primer año: asis | sin_leccion | omitir | espera decisión | CS 300 es asistir a dos tercios de una serie de charlas del departamento; C-4302 no lo trata. Es un requisito de asistencia sin temario propio. |
| 57 | stanford-phd-computer-science | Tres materias de 3 unidades de cuatro áreas, sin repetir área, aprobadas con B+ o más. | sin_leccion | omitir | espera decisión | Regla de amplitud (tres áreas de cuatro, sin repetir, con B+). Lo enlazado (L-090, L-078) no la trata. El conocimiento está en las materias de cada área, que son los temas T02 a T05 del mismo módulo. |
| 58 | stanford-phd-computer-science | Tres requisitos de fundamentos/amplitud completados para la primavera del año 2; todos al  | sin_leccion | omitir | espera decisión | Plazos para cumplir los requisitos de fundamentos y amplitud; lo enlazado (C-1201, una clase de CS 336) no tiene relación. |
| 59 | stanford-phd-computer-science | Mínimo de 135 unidades; 8 a 10 unidades por trimestre; hasta 45 unidades de cursada extern | sin_leccion | omitir | espera decisión | Reglas de unidades y promedio mínimo; lo enlazado (L-051, L-064) no tiene relación. |
| 60 | stanford-phd-computer-science | Candidatura (Advancement to candidacy) al final del año 2: director permanente (si es de f | sin_leccion | omitir | espera decisión | Requisitos y plazo de la candidatura; lo enlazado (L-066, L-051) no tiene relación. |
| 61 | stanford-phd-computer-science | Se puede rendir como máximo dos veces (hay aprobación condicional); reprobar dos veces es  | superficial | omitir | espera decisión | C-4003 explica las reglas del examen de calificación de MIT; la de Stanford (dos intentos, aprobación condicional) solo está en el desarrollo del módulo. Es un trámite. |
| 62 | stanford-phd-computer-science | Reading Committee: director principal y al menos dos lectores más; el director y al menos  | sin_leccion | omitir | espera decisión | Composición y formulario del comité de lectura de Stanford; C-4003 no lo trata (cómo trabajar con un comité de tesis está en C-3805). |
| 63 | stanford-phd-computer-science | Todas las materias terminadas al final del año 3. | sin_leccion | omitir | espera decisión | Plazo para terminar las materias; C-4003 no lo trata. |
| 64 | stanford-phd-computer-science | Opcional: Certificate of Distinction in Teaching (cinco ayudantías del 50%, al menos una c | sin_leccion | omitir | espera decisión | Certificado opcional de Stanford por ayudantías; C-3804 y C-3805 no lo tratan. Cómo ser buen ayudante está en C-3804, enlazado en T01. |
| 65 | stanford-phd-computer-science | Revisión anual del progreso en los años 2, 3 y 4. | sin_leccion | omitir | espera decisión | Revisión anual del progreso; C-3804 no la trata. |
| 66 | stanford-phd-computer-science | Comité del oral: al menos cinco miembros, incluido un presidente, con al menos cuatro del  | superficial | omitir | espera decisión | C-3806 explica el comité y el calendario de la defensa de CMU; la composición del comité del oral de Stanford solo está en el desarrollo del módulo. Es un trámite. |
| 67 | stanford-phd-computer-science | Formulario de programación del oral y resumen de la tesis al menos dos semanas antes de la | superficial | omitir | espera decisión | C-3806 explica los plazos de anuncio de la defensa de CMU; el formulario de Stanford con dos semanas de anticipación solo está en el desarrollo del módulo. Es un trámite. |
| 68 | stanford-phd-computer-science | Calendario orientativo: oral y tesis en el quinto año. | superficial | omitir | espera decisión | C-3806 trae el calendario de la defensa de CMU (año 5); el de Stanford solo está en el desarrollo del módulo. Es un trámite. |
| 69 | nyu-phd-data-science | Las electivas fuera del Centro necesitan aprobación del Director of Graduate Studies (DGS) | sin_leccion | omitir | espera decisión | Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está en el desarrollo del módulo. Lo enlazado (C-4302, L-11 |
| 70 | nyu-phd-data-science | Total del doctorado: 72 créditos con promedio acumulado mínimo de 3.0 sobre 4.0 cada semes | sin_leccion | omitir | espera decisión | Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está en el desarrollo del módulo. Lo enlazado (L-118, L-034 |
| 71 | nyu-phd-data-science | Seguir los procedimientos de entrega de tesis de la Graduate School of Arts and Science (G | superficial | omitir | espera decisión | C-3805 y C-3806 tratan la propuesta, la tesis y la defensa (con los plazos de CMU); los procedimientos de entrega de la GSAS de NYU solo se nombran en el desarrollo del módulo. Es un trámite del progr |
| 72 | nyu-phd-data-science | Plan típico: año 1 núcleo + rotaciones; año 2 DS-GA 1005, electivas, elegir director y apr | superficial | omitir | espera decisión | C-3806 trae el calendario de CMU y C-3805 un cronograma con incertidumbre; el plan típico año por año de NYU solo está en el desarrollo del módulo. Es un trámite del programa (créditos, plazos, arance |
| 73 | utokyo-doctorado-informatica | Total del núcleo: 18 créditos (6 de seminarios + 12 de proyectos). | sin_leccion | omitir | espera decisión | Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está en el desarrollo del módulo. C-3804 no lo trata. |
| 74 | utokyo-doctorado-informatica | Cursos comunes y de otros departamentos (listados en el apéndice de las reglas de la escue | sin_leccion | omitir | espera decisión | Regla de qué cursos de otros departamentos valen (listas del apéndice y de la IST Course List). Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrá |
| 75 | utokyo-doctorado-informatica | Cada departamento fija documentos y fecha de defensa. | superficial | omitir | espera decisión | C-3805 trata la propuesta y C-3806 el calendario de defensa de CMU; los documentos y fechas del departamento de UTokyo solo están en el desarrollo del módulo. Es un trámite del programa (créditos, pla |
| 76 | utokyo-doctorado-informatica | Derecho de evaluación de la tesis: 160.000 yenes (60.000 para ex alumnos o personal de UTo | sin_leccion | omitir | espera decisión | Arancel de evaluación de la tesis y regla de licencia. Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está |
| 77 | utokyo-doctorado-informatica | Duración estándar 3 años, máximo 5; egreso anticipado posible por logros de investigación  | sin_leccion | omitir | espera decisión | Duración estándar, máxima y egreso anticipado. Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está en el d |
| 78 | kyoto-doctorado-informatica | Puntaje: ensayo 100 + oral 200 + inglés 100 (TOEFL/TOEIC/IELTS convertidos). | sin_leccion | omitir | espera decisión | Puntaje de la admisión. Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está en el desarrollo del módulo. C |
| 79 | kyoto-doctorado-informatica | Reglamento de la escuela, art. 11, inc. 2: en el doctorado se deben aprobar al menos 6 cré | sin_leccion | omitir | espera decisión | Mínimo de 6 créditos del reglamento. Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está en el desarrollo  |
| 80 | kyoto-doctorado-informatica | Reglamento, art. 12: la evaluación y el examen de la tesis doctoral los hace el consejo de | sin_leccion | omitir | espera decisión | Quién evalúa la tesis según el reglamento. Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está en el desar |
| 81 | kyoto-doctorado-informatica | Título que otorga: Doctorado en Informática (博士（情報学）). | sin_leccion | omitir | espera decisión | Nombre del título que otorga. Es un trámite del programa (créditos, plazos, aranceles o reglas administrativas) sin conocimiento detrás para ser experto en IA; el dato ya está en el desarrollo del mód |
| 82 | edinburgh-bsc-ai | Informatics 2D - Reasoning and Agents | superficial | a_medias | pendiente | Agentes, búsqueda, restricciones, memoización, lógica de primer orden con unificación y resolución, STRIPS, PDDL y orden parcial, redes bayesianas, HMM, redes bayesianas dinámicas y MDP están en L-001 |
| 83 | uba-lic-ciencias-de-datos | Introducción al Conocimiento de la Sociedad y el Estado | sin_leccion | omitir | espera decisión | Es la materia común de la UBA sobre sociedad, Estado e historia política argentina; ninguna lección de Learn la enseña y las enlazadas (L-073 y L-080) no son del tema. No hace falta para ser experto e |
| 84 | uba-lic-ciencias-de-datos | Álgebra Lineal Computacional | superficial | a_medias | pendiente | Espacios vectoriales, normas y productos internos (L-075), LU, QR y Cholesky (L-130), descomposición espectral y SVD (L-076, L-130), métodos iterativos (L-129, L-821) y cuadrados mínimos están cubiert |
| 85 | hitotsubashi-social-data-science | Introduction to Social Science: Business Administration (社会科学入門（経営学）) | superficial | omitir | espera decisión | L-102 y L-099 tratan la organización como sistema y el modelado del negocio; C-6101 describe MGMT en un párrafo. La administración de empresas (estrategia, estructura organizacional, gestión de person |
| 86 | hitotsubashi-social-data-science | Introduction to Social Science: Marketing (社会科学入門（マーケティング）) | superficial | omitir | espera decisión | L-102 y L-099 no tratan marketing; C-6101 describe MKTG (segmentación, mezcla) en un bloque. La dirección de marketing no se desarrolla; es ajena a la IA. La parte analítica está en L-923, C-6102 y L- |
| 87 | hitotsubashi-social-data-science | Introduction to Social Science: Accounting (社会科学入門（会計学）) | superficial | omitir | espera decisión | L-102 y L-099 no tratan contabilidad; C-3708 da comprobantes, circuitos y costo de ventas por PPP y PEPS, y C-6101 un bloque con los tres estados y la partida doble. Falta la contabilidad financiera ( |
| 88 | hitotsubashi-social-data-science | Introduction to Social Science: Finance (社会科学入門（金融）) | superficial | omitir | espera decisión | L-102 y L-099 no tratan finanzas; C-6101 desarrolla VPN, TIR y recupero y C-5904 el valor del dinero en el tiempo. Mercados financieros, riesgo e instituciones no se desarrollan como introducción. Es  |
| 89 | hitotsubashi-social-data-science | Introduction to Social Science: Economics (社会科学入門（経済学）) | superficial | omitir | espera decisión | L-102 y L-099 no tratan economía; C-6101 desarrolla microeconomía (estimar demanda, precio óptimo, Cournot, paquetes) y describe la macro. Oferta y demanda, elasticidad, mercados y la macroeconomía in |
| 90 | hitotsubashi-social-data-science | Introduction to Social Science: Law (社会科学入門（法学）) | sin_leccion | omitir | espera decisión | L-102 y L-099 no tratan derecho; ninguna lección enseña las bases del derecho y del sistema jurídico. El derecho aplicado a la computación y a la IA está en L-126. Es ajeno a la IA. |
| 91 | hitotsubashi-social-data-science | Introduction to Social Science: Sociology (社会科学入門（社会学）) | sin_leccion | omitir | espera decisión | L-102 y L-099 no tratan sociología; ninguna lección enseña grupos, instituciones y desigualdad. El análisis de redes sociales está en L-137. Es ajena a la IA. |
| 92 | hitotsubashi-social-data-science | Introduction to Social Science: History (社会科学入門（歴史学）) | sin_leccion | omitir | espera decisión | L-102 y L-099 no tratan historia; ninguna lección enseña el método histórico. Es ajena a la IA (la historia de la propia IA está en L-863). |
| 93 | hitotsubashi-social-data-science | Business Strategy and Data Science (経営戦略論とデータサイエンス) | superficial | omitir | espera decisión | L-029 y L-071 no tratan estrategia; C-6103 (MGMT 7310) y C-1903 (cuadro de mando, océano azul) la tocan en párrafos. El análisis estratégico con datos (cuota de mercado, cinco fuerzas, ventaja competi |
| 94 | hitotsubashi-social-data-science | Administrative Law and Data Science (行政法とデータサイエンス) | superficial | omitir | espera decisión | L-029 y L-033 no tratan derecho administrativo. El acto y el procedimiento administrativo, la transparencia y el acceso a la información pública no se enseñan. Es derecho, ajeno a la IA; el uso de dat |
| 95 | hitotsubashi-social-data-science | International Politics and Data Science (国際政治とデータサイエンス) | sin_leccion | omitir | espera decisión | L-029 no trata relaciones internacionales. Los datos propios del campo (comercio con el modelo de gravedad, conflictos, votaciones en la ONU) no se enseñan; los métodos generales están en L-137 (redes |
| 96 | hitotsubashi-social-data-science | Management of Technology (技術経営論) | superficial | omitir | espera decisión | C-1903 da desarrollo de productos, Stage-Gate, propiedad intelectual y tecnología; C-6103 la idea de crear y capturar valor en ecosistemas. Gestión de la innovación, curvas S, estándares y disrupción  |

## Ids reservados

Las lecciones nuevas de esta revisión usan los ids L-500 a L-999 (tipo temario), para no chocar con las L- que agregan otras tareas. Se toma el siguiente libre de ese rango.

## Repetidos para unir (cada tema tiene que quedar escrito una sola vez)

- Cuantización de producto e IVF: están en C-1602 (ampliación de CMU) y en L-645 (bases vectoriales por dentro); la cuantización con rescoring también en L-667. Dejar el desarrollo en L-645 y remitir desde C-1602 y L-667.
- Arrepentimiento y equilibrios en juegos: L-503 (Hedge, pesos multiplicativos en juegos de suma cero) y L-824 (arrepentimiento externo y de intercambio, equilibrio correlacionado). Revisar que no repitan Hedge y remitir.
- Análisis factorial en L-925 (sección corta: Kaiser y varimax) y en L-947 (completo: máxima verosimilitud, análisis paralelo, varimax a mano). Dejar el desarrollo en L-947 y que L-925 remita.
- Validación espacial por bloques en L-924 (desarrollada) y en L-951 (versión corta). Dejar el desarrollo en L-924 y que L-951 remita.

## Decisiones del responsable

- 23/12/2026: los temas que falten se completan con enlaces desde el Programa de Estudio Learn ('Para completar temas de los programas') con su avance y su examen (1.78.0).
- 24/12/2026: primero el listado completo y este status para que cualquier IA siga desde donde quedó.
- 24/12/2026: revisar y escribir a la vez, tanda por tanda, dejando siempre este status actualizado. Lo importante y lo a medias se escribe; lo que se propone omitir espera decisión.
- 24/12/2026: criterio para entrar al Programa de Estudio Learn: el conocimiento necesario para ser experto, venga de donde venga (Platzi, AWS o cualquier curso). Se deja afuera solo lo que no hace falta para ser experto; si hay un concepto detrás de un paso de producto, se escribe el concepto.
- 25/12/2026: maestrías (372 temas) y posgrados (456 temas) revisados y escritos por completo (1.85.0 a 1.91.0). Sigue doctorado.
- 25/12/2026: doctorado (237 temas) revisado y escrito por completo (1.93.0 y 1.94.0). Sigue universitario cuando el responsable lo pida.
- 25/12/2026: se unieron los 6 temas repetidos (L-862, L-820, L-603, L-604, L-771 y C-3636 quedan con el desarrollo; las otras remiten). Se revisó el Máster AI Engineering de LIDR que sumó la otra IA (1.95.0). Sigue grado.
- 26/12/2026, resuelto (2.4.3): Aritmética modular y RSA escritos tres veces. Teoría de números en L-882 y series de Fourier en L-909; L-843, L-868 y L-883 remiten.
- 26/12/2026, resuelto (2.4.3): Series de Fourier escritas dos veces. Teoría de números en L-882 y series de Fourier en L-909; L-843, L-868 y L-883 remiten.
- 29/12/2026: el responsable aprobó quitar la redundancia entre cursos ("quitá redundancia, unificá y armá un solo curso con la referencia de dónde sale cada uno"). Los 12 temas repetidos de D14 y D16 quedaron completos en una lección con el bloque "De dónde sale este tema" y resumidos con enlace en las demás (2.17.0).

## Espera decisión del responsable

- Los incompletos marcados 'omitir' (estado 'espera decisión' en la tabla): escribirlos o dejarlos afuera.

## Próximo paso

Tomar la tanda certificaciones-01 con `python3 tools/revision_programa.py tomar certificaciones-01 --por "<nombre>"`, subir solo el status, y revisar y escribir sus temas como dice el método. Al terminar: `cargar` los resultados, validar, subir y dejar este archivo actualizado.
