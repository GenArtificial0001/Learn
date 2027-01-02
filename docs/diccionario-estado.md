# Estado del diccionario, palabra por palabra

Este archivo lo genera `python3 tools/diccionario_estado.py`; no lo edites a mano. Se regenera después de cada tanda de términos o de videos, así cualquier sesión (persona u otra IA) sabe exactamente qué tiene y qué le falta a cada palabra. Cómo se trabaja: [docs/specs/diccionario.md](specs/diccionario.md).

Generado con los datos del diccionario actualizados al 2027-01-02.

## Resumen

- **Términos**: 4558.
- **Con enlaces de YouTube**: 92. **Sin enlaces todavía**: 4466.
- **Desarrollo completo** (explicación larga, analogía, visual y fuentes): 84. **Básico** (tiene definición, explicación y un visual, pero le falta analogía, fuentes o extensión): 4474.
- **Con tabla de tecnologías utilizadas**: 18. Herramientas que todavía no la tienen: 75.
- **Con fecha de revisión**: 45.
- **En la cola de pendientes** (todavía no están en el diccionario): 46.

## Próxima tanda de videos

Los 25 términos sin videos que más aparecen en las lecciones. Se buscan candidatos reales en YouTube, se cargan en `data/videos_candidatos.json` → `terminos` y la acción Videos elige los mejores con el mismo criterio que las lecciones.

1. Propiedad (property) (`propiedad-python`), en 196 lecciones
1. Percepción (`percepcion`), en 175 lecciones
1. Vocabulario (`vocabulario`), en 175 lecciones
1. Privacidad al usar IA (`privacidad-ia`), en 172 lecciones
1. Bit (`bit`), en 169 lecciones (candidatos ya cargados)
1. Terminal (línea de comandos) (`terminal`), en 164 lecciones
1. Excepción (`excepcion`), en 162 lecciones
1. Automatización (`automatizacion`), en 160 lecciones
1. Byte (`byte`), en 157 lecciones (candidatos ya cargados)
1. Computación en la nube (`computacion-en-la-nube`), en 154 lecciones (candidatos ya cargados)
1. Especificación (`especificacion`), en 153 lecciones
1. Estocástico (`estocastico`), en 153 lecciones
1. Línea de base (`linea-de-base`), en 153 lecciones
1. Lenguaje natural (`lenguaje-natural`), en 152 lecciones
1. Inteligencia artificial (`inteligencia-artificial`), en 151 lecciones
1. Píxel (`pixel`), en 151 lecciones
1. Streaming (tiempo real) (`streaming`), en 151 lecciones
1. Cuello de botella (`cuello-de-botella`), en 142 lecciones
1. Aprendizaje por refuerzo (`aprendizaje-por-refuerzo`), en 141 lecciones (candidatos ya cargados)
1. Tablero de control (`tablero-de-control`), en 141 lecciones
1. Conjunto de prueba (`conjunto-de-prueba`), en 137 lecciones
1. Traza (`traza`), en 137 lecciones
1. Benchmark (`benchmark`), en 136 lecciones
1. Responsabilidad (`responsabilidad`), en 134 lecciones
1. Probabilidad a posteriori (`probabilidad-a-posteriori`), en 132 lecciones

## Cola de pendientes

Palabras y herramientas detectadas que todavía no están en el diccionario (`data/diccionario_pendientes.json`). Al publicar una, sale de la cola.

- Agente de navegador (también: browser use, browser-use): herramienta, detectado 2026-12-18
- AGI vs. ASI: superinteligencia (también: asi, superinteligencia artificial, artificial superintelligence): concepto, detectado 2026-12-18
- AlphaGeometry (también: alphageometry 2, alpha geometry): modelo, detectado 2026-12-22
- ARC-AGI (también: arc prize, abstraction and reasoning corpus): concepto, detectado 2026-12-18
- AutoGPT (también: auto-gpt): herramienta, detectado 2026-12-18
- CASP (también: casp17, critical assessment of protein structure prediction): concepto, detectado 2026-12-19
- Codex (también: openai codex, codex cli): herramienta, detectado 2026-12-18
- Cursor (también: editor cursor, cursor ide): herramienta, detectado 2026-12-18
- DALL-E (también: dall·e, dall-e 3, dalle): modelo, detectado 2026-12-18
- DeepSeek-Prover (también: deepseek-prover-v2, deepseek prover): modelo, detectado 2026-12-22
- Dify: herramienta, detectado 2026-12-18
- Docling: herramienta, detectado 2026-12-18
- ElevenLabs (también: eleven labs): empresa, detectado 2026-12-18
- Etched (también: etched ai, chips de etched): empresa, detectado 2026-12-21
- Flowise (también: flowiseai): herramienta, detectado 2026-12-18
- Gemini Carbon (también: carbon): modelo, detectado 2026-12-28
- Gemini CLI: herramienta, detectado 2026-12-18
- Gemini Hydrogen (también: gemini 4 hydrogen): modelo, detectado 2026-12-21
- Gemini Neon (también: neon): modelo, detectado 2026-12-28
- Gemma (también: gemma 3, modelos gemma): modelo, detectado 2026-12-18
- GitHub Copilot (también: copilot de github): herramienta, detectado 2026-12-18
- Google Antigravity (también: antigravity): herramienta, detectado 2026-12-19
- GPQA (también: gpqa diamond): concepto, detectado 2026-12-18
- GPT-6.3 Astra (también: gpt-6.3 astra, gpt-6.2 astra, gpt-6 astra): modelo, detectado 2026-12-23
- GPT-Live (también: gpt-live-1, gpt-live-1.2, gpt-live-1.2 quip): modelo, detectado 2026-12-19
- Haystack (también: deepset haystack): herramienta, detectado 2026-12-18
- Langflow: herramienta, detectado 2026-12-18
- LM Studio (también: lmstudio): herramienta, detectado 2026-12-18
- Mastra: herramienta, detectado 2026-12-18
- Meta AI (también: meta superintelligence labs): empresa, detectado 2026-12-18
- Midjourney: herramienta, detectado 2026-12-18
- Milvus (también: zilliz milvus): herramienta, detectado 2026-12-18
- NPU (también: unidad de procesamiento neuronal, neural processing unit): concepto, detectado 2026-12-18
- NVLink: concepto, detectado 2026-12-18
- OpenHands (también: opendevin): herramienta, detectado 2026-12-18
- Phi (también: microsoft phi, phi-4, modelos phi): modelo, detectado 2026-12-18
- Programación agéntica (también: agentic coding): concepto, detectado 2026-12-18
- RWKV: concepto, detectado 2026-12-18
- safetensors: herramienta, detectado 2026-12-18
- Semantic Kernel (también: microsoft semantic kernel): herramienta, detectado 2026-12-18
- Sora (también: openai sora): modelo, detectado 2026-12-18
- Stable Diffusion (también: sdxl, stable diffusion xl): modelo, detectado 2026-12-18
- TensorRT-LLM (también: tensorrt llm): herramienta, detectado 2026-12-18
- Weaviate: herramienta, detectado 2026-12-18
- Windsurf (también: windsurf ide): herramienta, detectado 2026-12-18
- Zapier (también: zapier agents): herramienta, detectado 2026-12-18

## Listado alfabético

Columnas: tipo (concepto, modelo, herramienta o empresa), estado (activo, renombrado o discontinuado), desarrollo, tabla de tecnologías (solo para herramientas), cantidad de videos, fecha de la última revisión, en cuántas lecciones aparece y qué le falta.

| Término | id | Tipo | Estado | Desarrollo | Tabla de tecnologías | Videos | Revisado | Lecciones | Le falta |
|---|---|---|---|---|---|---|---|---|---|
| $fromAI (n8n) | fromai-n8n | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| *args y **kwargs | args-y-kwargs | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| .gitignore | gitignore | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| 1X Technologies | 1x-technologies | empresa | activo | básico | — | pendiente | 2027-01-01 | 1 | ampliar, videos |
| A* (A estrella) | a-estrella | concepto | activo | básico | — | pendiente | — | 74 | ampliar, videos |
| A* ponderado | a-estrella-ponderado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| A2A (protocolo Agent2Agent) | a2a | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Abandono de clientes | abandono-de-clientes | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Abducción | abduccion | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Abstención | abstencion | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Abuso de contenido a escala | abuso-de-contenido-a-escala | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Acceso estructurado | acceso-estructurado | concepto | activo | completo | — | pendiente | — | 2 | videos |
| Acceso secuencial y aleatorio | acceso-secuencial-y-aleatorio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Acción con aprobación previa | accion-con-aprobacion-previa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Acción de Photoshop | accion-de-photoshop | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Acción de ROS | accion-ros | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Acción por lotes | accion-por-lotes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| ACES | aces | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| ACID | acid | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Acoplamiento | acoplamiento | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Acta de constitución del proyecto | acta-de-constitucion-del-proyecto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Activos complementarios | activos-complementarios | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Activos distintivos de marca | activos-distintivos-de-marca | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Acto de diálogo | acto-de-dialogo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Actor-crítico | actor-critico | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Actuador | actuador | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Actualización perdida | actualizacion-perdida | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Actualización programada | actualizacion-programada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Acuerdo de confidencialidad | acuerdo-de-confidencialidad | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Acuerdo entre anotadores | acuerdo-entre-anotadores | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Acumulación de gradientes | acumulacion-de-gradientes | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Acumulador | acumulador | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| AdamW | adamw | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Adaptación continua | adaptacion-continua | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Adaptador (adapter) | adaptador | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Adherencia a la tarea | adherencia-a-la-tarea | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| ADKAR | adkar | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Admisión de reclamos | admision-de-reclamos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| ADMM | admm | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Adobe Firefly | adobe-firefly | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Adstock | adstock | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Advección semi-Lagrangiana | adveccion-semilagrangiana | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Affordance | affordance | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| AG2 | ag2 | herramienta | activo | completo | sí | pendiente | 2026-12-18 | 0 | videos |
| Agencia excesiva | agencia-excesiva | concepto | activo | básico | — | 2 | — | 9 | ampliar |
| Agencia impulsada por IA | agencia-impulsada-por-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agent Client Protocol | agent-client-protocol | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agent Experience (AX) | agent-experience | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Agent OS | agent-os | herramienta | activo | básico | falta | pendiente | — | 2 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Agent Skills (estándar abierto) | agent-skills-estandar | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| AgentBeats | agentbeats | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Agente | agente | concepto | activo | básico | — | 2 | — | 551 | ampliar |
| Agente basado en objetivos | agente-basado-en-objetivos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Agente basado en utilidad | agente-basado-en-utilidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agente como herramienta | agente-como-herramienta | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Agente como juez | agente-como-juez | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agente corporizado | agente-corporizado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agente crítico | agente-critico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agente de código | agente-de-codigo | concepto | activo | básico | — | pendiente | — | 78 | ampliar, videos |
| Agente de larga duración | agente-de-larga-duracion | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Agente de multitud | agente-de-multitud | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Agente de reflejo simple | agente-de-reflejo-simple | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agente de terminal | agente-de-terminal | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Agente de voz | agente-de-voz | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Agente en la nube | agente-en-la-nube | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Agente evaluado (blanco o púrpura) | agente-evaluado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Agente explotador | agente-explotador | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Agente intercambiable | agente-intercambiable | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Agente proactivo | agente-proactivo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Agente superficial | agente-superficial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agente verde | agente-verde | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Agentes generativos | agentes-generativos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Agentic AI Foundation | agentic-ai-foundation | empresa | activo | básico | — | pendiente | — | 9 | ampliar, fecha de revisión, videos |
| Agentless | agentless | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| AGENTS.md y CLAUDE.md | agents-md | concepto | activo | básico | — | pendiente | — | 73 | ampliar, videos |
| Agilidad criptográfica | agilidad-criptografica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agotamiento de ideas | agotamiento-de-ideas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Agricultura de precisión | agricultura-de-precision | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Agrupamiento de gradientes en cubetas | agrupamiento-de-gradientes | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Agrupamiento de la red | agrupamiento-de-red | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Aguja en un pajar | aguja-en-un-pajar | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| AI Overviews | ai-overviews | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| AI SDK de Vercel | vercel-ai-sdk | herramienta | activo | básico | falta | pendiente | — | 2 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Aislamiento de contexto | aislamiento-de-contexto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Aislamiento de red | aislamiento-de-red | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ajuste de haces | ajuste-de-haces | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Ajuste fino | ajuste-fino | concepto | activo | básico | — | pendiente | — | 98 | ampliar, videos |
| Ajuste fino completo | ajuste-fino-completo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Ajuste fino por muestreo de rechazo | ajuste-fino-por-muestreo-de-rechazo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ajuste por instrucciones (SFT) | sft | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Ajuste por instrucciones visuales | ajuste-por-instrucciones-visuales | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ajuste por la puerta trasera | ajuste-por-la-puerta-trasera | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Albedo | albedo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Alcance de variables | alcance-de-variables | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Alcance del proyecto | alcance-del-proyecto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Alcance publicitario | alcance-publicitario | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Aleatorización del dominio | aleatorizacion-del-dominio | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Alfa de Cronbach | alfa-de-cronbach | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Alfa de Krippendorff | alfa-de-krippendorff | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Alfabetización en deepfakes | alfabetizacion-en-deepfakes | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Álgebra de Boole | algebra-de-boole | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Álgebra de mapas | algebra-de-mapas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Álgebra relacional | algebra-relacional | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Algoritmo | algoritmo | concepto | activo | básico | — | 2 | — | 434 | ampliar |
| Algoritmo A-Priori | algoritmo-a-priori | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Algoritmo Balance | algoritmo-balance | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Algoritmo CKY | algoritmo-cky | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Algoritmo consciente de E/S | algoritmo-consciente-de-io | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Algoritmo de ahorros | algoritmo-de-ahorros | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Algoritmo de aprendizaje generativo | aprendizaje-generativo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Algoritmo de aproximación | algoritmo-de-aproximacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Algoritmo de Chow-Liu | algoritmo-de-chow-liu | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Algoritmo de Deutsch-Jozsa | algoritmo-de-deutsch-jozsa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Algoritmo de Dijkstra | algoritmo-de-dijkstra | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Algoritmo de Euclides | algoritmo-de-euclides | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Algoritmo de Grover | algoritmo-de-grover | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Algoritmo de Karger | algoritmo-de-karger | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Algoritmo de Shor | algoritmo-de-shor | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Algoritmo de Viterbi | algoritmo-de-viterbi | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Algoritmo EM | algoritmo-em | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Algoritmo genético | algoritmo-genetico | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Algoritmo grassfire | algoritmo-grassfire | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Algoritmo hacia adelante | algoritmo-hacia-adelante | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Algoritmo húngaro | algoritmo-hungaro | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Algoritmo Las Vegas | algoritmo-las-vegas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Algoritmo LRU | reemplazo-lru | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Algoritmo voraz | algoritmo-voraz | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Alias de columna | alias-de-columna | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Alias de modelo | alias-de-modelo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Aliasing | aliasing | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| ALiBi | alibi | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Alineación | alineacion | concepto | activo | básico | — | pendiente | — | 111 | ampliar, videos |
| Alineación deliberativa | alineacion-deliberativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Alineamiento de secuencias | alineamiento-de-secuencias | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Alineamiento temporal dinámico | alineamiento-temporal-dinamico | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| All-reduce en anillo | all-reduce-en-anillo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Almacén de columnas anchas | almacen-de-columnas-anchas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Almacén de datos | almacen-de-datos | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Almacenamiento columnar | almacenamiento-columnar | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Alojamiento propio de modelos | alojamiento-propio-de-modelos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| AlphaEvolve | alphaevolve | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| AlphaFold | alphafold | modelo | activo | básico | — | pendiente | — | 4 | ampliar, fecha de revisión, videos |
| AlphaProof | alphaproof | modelo | activo | completo | — | pendiente | 2026-12-22 | 1 | videos |
| AlphaZero | alphazero | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Alta cardinalidad | alta-cardinalidad | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Altas luces quemadas | altas-luces-quemadas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Alucinación | alucinacion | concepto | activo | básico | — | pendiente | — | 94 | ampliar, videos |
| Alucinación de código | alucinacion-de-codigo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Amazon Bedrock | amazon-bedrock | herramienta | activo | básico | falta | pendiente | — | 26 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Amazon Bedrock AgentCore | bedrock-agentcore | herramienta | activo | básico | falta | pendiente | — | 1 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Ambigüedad en requisitos | ambiguedad-en-requisitos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ambigüedad estructural | ambiguedad-estructural | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| AMCL | amcl | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Amenaza interna | amenaza-interna | concepto | activo | básico | — | 2 | — | 1 | ampliar |
| Amortiguamiento crítico | amortiguamiento-critico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Anacronismo de datos | anacronismo-de-datos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Análisis ablativo | analisis-ablativo | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Análisis competitivo | analisis-competitivo | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Análisis de cohortes | analisis-de-cohortes | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Análisis de componentes independientes | analisis-de-componentes-independientes | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Análisis de componentes principales (PCA) | pca | concepto | activo | básico | — | pendiente | — | 53 | ampliar, videos |
| Análisis de correlación canónica | analisis-de-correlacion-canonica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Análisis de correspondencias | analisis-de-correspondencias | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Análisis de datos de ChatGPT | analisis-de-datos-chatgpt | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Análisis de dependencias | analisis-de-dependencias | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Análisis de errores | analisis-de-errores | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Análisis de impacto | analisis-de-impacto | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Análisis de impacto en el negocio (BIA) | analisis-de-impacto-en-el-negocio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Análisis de interesados | analisis-de-interesados | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Análisis de nivel de error | analisis-de-nivel-de-error | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Análisis de políticas | analisis-de-politicas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Análisis de potencia | analisis-de-potencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Análisis de redes | analisis-de-redes | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Análisis de sensibilidad | analisis-de-sensibilidad | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Análisis de sentimiento | analisis-de-sentimiento | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Análisis de sentimiento por aspectos | analisis-de-sentimiento-por-aspectos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Análisis de supervivencia | analisis-de-supervivencia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Análisis discriminante gaussiano | analisis-discriminante-gaussiano | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Análisis estático | analisis-estatico | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Análisis exploratorio de datos (EDA) | analisis-exploratorio-de-datos | concepto | activo | básico | — | pendiente | — | 32 | ampliar, videos |
| Análisis factorial | analisis-factorial | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Análisis FODA | analisis-foda | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Análisis léxico | analisis-lexico | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Análisis PESTLE | analisis-pestle | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Análisis semántico | analisis-semantico | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Análisis semántico latente (LSA) | analisis-semantico-latente | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Análisis sintáctico | analisis-sintactico | concepto | activo | básico | — | pendiente | — | 52 | ampliar, videos |
| Análisis temático | analisis-tematico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Análisis topológico de datos | analisis-topologico-de-datos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Analista de datos | analista-de-datos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Analítica de personas | analitica-de-personas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Analítica descriptiva | analitica-descriptiva | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Analítica diagnóstica | analitica-diagnostica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Analítica predictiva | analitica-predictiva | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Analítica prescriptiva | analitica-prescriptiva | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Analizador de salida (output parser) | analizador-de-salida | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Analogía de palabras | analogia-de-palabras | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Analogía forzada | analogia-forzada | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ancho de árbol | ancho-de-arbol | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ancho de banda | ancho-de-banda | concepto | activo | básico | — | pendiente | — | 54 | ampliar, videos |
| Ángulo creativo | angulo-creativo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ángulo de obturación | angulo-de-obturacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ángulos de Euler | angulos-de-euler | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Animática | animatica | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Anomalía de actualización | anomalia-de-actualizacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Anomalía de Belady | anomalia-de-belady | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Anonimización | anonimizacion | concepto | activo | básico | — | pendiente | — | 59 | ampliar, videos |
| Anotación de tipo | anotacion-de-tipo | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Anotaciones de herramienta | anotaciones-de-herramienta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| ANOVA | anova | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Anthropic | anthropic | empresa | activo | completo | — | 2 | 2026-12-18 | 232 | nada |
| Anti-join | anti-join | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Antiderivada | antiderivada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Antirrequisito | antirrequisito | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Anular dinamización | anular-dinamizacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Anuncio de display adaptable | anuncio-de-display-adaptable | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Apache Arrow | apache-arrow | herramienta | activo | básico | falta | pendiente | — | 6 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Apache Kafka | apache-kafka | herramienta | activo | básico | falta | pendiente | — | 7 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Apache Spark | apache-spark | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| API | api | concepto | activo | básico | — | 2 | — | 416 | ampliar |
| API funcional de Keras | api-funcional-de-keras | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| API REST | api-rest | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| API sin estado | api-sin-estado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Aplicación de una sola página | aplicacion-de-una-sola-pagina | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Aplicación híbrida | aplicacion-hibrida | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Aplicación web progresiva | aplicacion-web-progresiva | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Aprender a rankear | aprender-a-rankear | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Aprendiz débil | aprendiz-debil | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Aprendizaje activo | aprendizaje-activo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Aprendizaje auto-supervisado | aprendizaje-autosupervisado | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Aprendizaje automático | aprendizaje-automatico | concepto | activo | básico | — | 2 | — | 282 | ampliar |
| Aprendizaje con currículo | aprendizaje-con-curriculo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Aprendizaje con errores (LWE) | aprendizaje-con-errores | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Aprendizaje contrastivo | aprendizaje-contrastivo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Aprendizaje de flota | aprendizaje-de-flota | concepto | activo | completo | — | pendiente | — | 0 | videos |
| Aprendizaje de robots | aprendizaje-de-robots | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Aprendizaje en acción | aprendizaje-en-accion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Aprendizaje en contexto | aprendizaje-en-contexto | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Aprendizaje en línea | aprendizaje-en-linea | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Aprendizaje federado | aprendizaje-federado | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Aprendizaje hebbiano | aprendizaje-hebbiano | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Aprendizaje multimodal | aprendizaje-multimodal | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Aprendizaje multitarea | aprendizaje-multitarea | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Aprendizaje no supervisado | aprendizaje-no-supervisado | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Aprendizaje PAC | aprendizaje-pac | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Aprendizaje por diferencia temporal | diferencia-temporal | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Aprendizaje por imitación | aprendizaje-por-imitacion | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Aprendizaje por refuerzo | aprendizaje-por-refuerzo | concepto | activo | básico | — | pendiente | — | 141 | ampliar, videos (candidatos cargados) |
| Aprendizaje por refuerzo profundo | aprendizaje-por-refuerzo-profundo | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Aprendizaje semi-supervisado | aprendizaje-semi-supervisado | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Aprendizaje supervisado | aprendizaje-supervisado | concepto | activo | básico | — | pendiente | — | 50 | ampliar, videos |
| Aprensión a la evaluación | aprension-a-la-evaluacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Aprobado/no aprobado | aprobado-no-aprobado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Apropiación (ownership) | apropiacion-ownership | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Aprovechamiento de generación | aprovechamiento-de-generacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Aproximación C ≈ 6ND | aproximacion-6nd | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Aproximación de campo medio | aproximacion-de-campo-medio | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Aproximación lineal | aproximacion-lineal | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Aproximación por promedio muestral | aproximacion-por-promedio-muestral | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| ARA* | ara-estrella | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Árbol B+ | arbol-b-mas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Árbol binario de búsqueda | arbol-binario-de-busqueda | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Árbol binomial | arbol-binomial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Árbol de accesibilidad | arbol-de-accesibilidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Árbol de búsqueda | arbol-de-busqueda | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Árbol de clasificación óptimo | arbol-de-clasificacion-optimo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Árbol de cliques | arbol-de-cliques | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Árbol de comportamiento | arbol-de-comportamiento | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Árbol de decisión | arbol-de-decision | concepto | activo | básico | — | pendiente | — | 53 | ampliar, videos |
| Árbol de expansión mínima | arbol-de-expansion-minima | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Árbol de juego | arbol-de-juego | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Árbol de objetivos | arbol-de-objetivos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Árbol de pensamientos | arbol-de-pensamientos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Árbol de sintaxis abstracta | arbol-de-sintaxis-abstracta | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Árbol filogenético | arbol-filogenetico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Árbol LSM | arbol-lsm | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Árbol R | r-tree | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Árbol sintáctico | arbol-sintactico | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Archivo CSV | archivo-csv | concepto | activo | básico | — | pendiente | — | 87 | ampliar, videos |
| Archivo de anulación | archivo-de-anulacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Archivo de contexto | archivo-de-contexto | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Archivo de progreso | archivo-de-progreso | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Archivo de requisitos | archivo-de-requisitos | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Archivo desafío | archivo-desafio | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Archivo mapeado en memoria | memmap | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Archivo sensible | archivo-sensible | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Archivo sidecar | archivo-sidecar | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Archivo SRT | archivo-srt | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Arco de personaje | arco-de-personaje | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Arco emocional | arco-emocional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Arco narrativo | arco-narrativo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Área de enfoque | area-de-enfoque | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Área de preparación | area-de-preparacion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Arena de modelos | arena-de-modelos | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| ARIMA | arima | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Arista condicional | arista-condicional | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Aritmética de punto fijo | aritmetica-de-punto-fijo | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Aritmética modular | aritmetica-modular | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Arize Phoenix | arize-phoenix | herramienta | activo | básico | falta | pendiente | — | 19 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Arma autónoma | arma-autonoma | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Arnés de evaluación | arnes-de-evaluacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Arnés del agente | arnes-del-agente | concepto | activo | básico | — | pendiente | — | 76 | ampliar, videos |
| Arquetipo de trama | arquetipo-de-trama | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Arquitectura ANSI/SPARC | arquitectura-ansi-sparc | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Arquitectura BDI | arquitectura-bdi | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Arquitectura cognitiva | arquitectura-cognitiva | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Arquitectura compartida de agentes | arquitectura-compartida-de-agentes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Arquitectura de nada compartido | arquitectura-nada-compartido | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Arquitectura de pizarrón | arquitectura-de-pizarron | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Arquitectura de subsunción | arquitectura-de-subsuncion | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Arquitectura de von Neumann | arquitectura-de-von-neumann | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Arquitectura medallón | arquitectura-medallon | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Arquitectura multicapa | arquitectura-multicapa | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Arquitectura orientada a eventos | arquitectura-orientada-a-eventos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Arranque en frío | arranque-en-frio | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Arreglo sistólico | arreglo-sistolico | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Arrepentimiento acumulado | arrepentimiento-acumulado | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Arrepentimiento mínimo | arrepentimiento-minimo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Artefacto | artefacto | concepto | activo | básico | — | pendiente | — | 65 | ampliar, videos |
| Artefacto de anotación | artefacto-de-anotacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Artefacto de generación | artefacto-de-generacion | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| ASC CDL | asc-cdl | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Aseguramiento de calidad | aseguramiento-de-calidad | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Asesor académico | asesor-academico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Asignación de crédito | asignacion-de-credito | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Asignación de polos | asignacion-de-polos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Asignación de registros | asignacion-de-registros | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Asignación latente de Dirichlet (LDA) | asignacion-latente-de-dirichlet | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Asignador de memoria | asignador-de-memoria | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Asimetría | asimetria-estadistica | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Asistente de código en línea | asistente-de-codigo-en-linea | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Asistente de demostración | asistente-de-demostracion | concepto | activo | básico | — | 2 | — | 4 | ampliar |
| Asistente de IA | asistente-ia | concepto | activo | básico | — | pendiente | — | 68 | ampliar, videos |
| Asociación de datos | asociacion-de-datos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ataque a la cadena de suministro de software | ataque-a-la-cadena-de-suministro-de-software | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ataque de cumpleaños | ataque-de-cumpleanos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ataque de reinstalación de claves | ataque-de-reinstalacion-de-claves | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Atención codificador-decodificador | atencion-codificador-decodificador | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Atención de consultas agrupadas (GQA) | atencion-de-consultas-agrupadas | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Atención de producto punto escalado | atencion-de-producto-punto-escalado | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Atención dispersa | atencion-dispersa | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Atención en árbol | atencion-en-arbol | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Atención latente multicabeza (MLA) | atencion-latente-multicabeza | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Atención lineal | atencion-lineal | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Atención multicabeza | atencion-multicabeza | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Atrapado en el medio | atrapado-en-el-medio | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Atribución de características | atribucion-de-caracteristicas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Atribución de último clic | atribucion-de-ultimo-clic | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Atributos preatentivos | atributos-preatentivos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Audio nativo | audio-nativo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Auditoría algorítmica | auditoria-algoritmica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Auditoría de instrucciones | auditoria-de-instrucciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Auditoría de representación | auditoria-de-representacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Auditoría de sesgo | auditoria-de-sesgo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Aumento con IA | aumento-con-ia | concepto | activo | básico | — | pendiente | — | 51 | ampliar, videos |
| Aumento de datos | aumento-de-datos | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Autenticación multifactor | autenticacion-multifactor | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Autenticación sin clave | autenticacion-sin-clave | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Auto-aprobación | auto-aprobacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Autoatención | autoatencion | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Autoboxing | autoboxing | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Autocodificador | autocodificador | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Autocodificador variacional (VAE) | autocodificador-variacional | concepto | activo | básico | — | pendiente | — | 32 | ampliar, videos |
| Autocompletado de argumentos | autocompletado-de-argumentos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Autocompletado de código | autocompletado | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Autoconsistencia | autoconsistencia | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Autocorrelación | autocorrelacion | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Autocorrelación espacial | autocorrelacion-espacial | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Autocorrelación parcial | autocorrelacion-parcial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Autodestilación on-policy | autodestilacion-on-policy | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Autoencoder disperso | autoencoder-disperso | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Autoentrenamiento | autoentrenamiento | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Autoescalado horizontal | autoescalado-horizontal | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Autoformalización | autoformalizacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| AutoGen | autogen | herramienta | discontinuado → microsoft-agent-framework | completo | sí | 2 | 2026-12-18 | 4 | nada |
| Autojoin | autojoin | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Autojuego | autojuego | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Autómata con pila | automata-con-pila | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Autómata finito | automata-finito | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Automatización | automatizacion | concepto | activo | básico | — | pendiente | — | 160 | ampliar, videos |
| Automatización de marketing | automatizacion-de-marketing | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Automatización desatendida | automatizacion-desatendida | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Automejora recursiva | automejora-recursiva | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| AutoML | automl | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Autoría humana | autoria-humana | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Autoridad temática | autoridad-tematica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Autorización a nivel de objeto | autorizacion-a-nivel-de-objeto | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Autorización de dos personas | autorizacion-de-dos-personas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Autovector | autovector | concepto | activo | básico | — | pendiente | — | 65 | ampliar, videos |
| Avatar digital | avatar-digital | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Aversión a la pérdida | aversion-a-la-perdida | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Aversión a los algoritmos | aversion-a-los-algoritmos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Aversión al riesgo | aversion-al-riesgo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Aviso de acción adversa | aviso-de-accion-adversa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Aviso de IA | aviso-de-ia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| AWQ | awq | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Axiomas permitidos | axiomas-permitidos | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Azure AI Search | azure-ai-search | herramienta | activo | básico | falta | pendiente | — | 7 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| B-roll | b-roll | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Backend como servicio | backend-como-servicio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Backfill | backfill | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Backfitting | backfitting | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Backoff e interpolación | backoff | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Bagging | bagging | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Baja con un clic | desuscripcion-en-un-clic | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Balanceo de carga | balanceo-de-carga | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Balanceo de carga sin pérdida auxiliar | balanceo-sin-perdida-auxiliar | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| BALD | bald | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Banda de confianza | banda-de-confianza | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Bandido multibrazo | bandido-multibrazo | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Barge-in | barge-in | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Barra de error | barra-de-error | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Barrido de hiperparámetros | barrido-de-hiperparametros | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Base de conocimiento | base-de-conocimiento | concepto | activo | básico | — | pendiente | — | 49 | ampliar, videos |
| Base de datos clave-valor | base-de-datos-clave-valor | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Base de datos de documentos | base-de-datos-de-documentos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Base de datos vectorial | base-de-datos-vectorial | concepto | activo | básico | — | pendiente | — | 71 | ampliar, videos |
| Base de Herbrand | base-de-herbrand | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Base y dimensión | base-y-dimension | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Base64 | base64 | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Batching continuo | batching-continuo | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| BeeAI | beeai | herramienta | activo | completo | sí | pendiente | 2026-12-18 | 0 | videos |
| Benchmark | benchmark | concepto | activo | básico | — | pendiente | — | 136 | ampliar, videos |
| Benchmark de agentes | benchmark-agentico | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Benchmark dinámico | benchmark-dinamico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Benchmark platino | benchmark-platino | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Benchmaxxing | benchmaxxing | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| BERT | bert | modelo | activo | completo | — | 2 | 2026-12-18 | 58 | nada |
| BFCL | bfcl | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Bi-codificador | bi-codificador | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Biblia de contenidos | biblia-de-contenidos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Biblia narrativa | biblia-narrativa | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Biblia visual | biblia-visual | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Biblioteca de Creative Cloud | biblioteca-de-creative-cloud | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Biblioteca de habilidades | biblioteca-de-habilidades | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Biblioteca en la sombra | biblioteca-en-la-sombra | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Bienes de información | bienes-de-informacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Bifurcación de sesión | bifurcacion-de-sesion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Big Data | big-data | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| BigQuery ML | bigquery-ml | herramienta | activo | básico | falta | pendiente | — | 2 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Bioinspiración | bioinspiracion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Biomímesis | biomimesis | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Bit | bit | concepto | activo | básico | — | pendiente | — | 169 | ampliar, videos (candidatos cargados) |
| Bitácora de generación | bitacora-de-generacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Bitácora de procedencia | bitacora-de-procedencia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Bits por byte | bits-por-byte | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Blendshapes | blendshapes | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| BLEU | bleu | concepto | activo | básico | — | pendiente | — | 40 | ampliar, videos |
| BlockSpec | blockspec | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Bloque de contenido | bloque-de-contenido | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Bloque de estilo | bloque-de-estilo | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Bloque de hechos del caso | bloque-de-hechos-del-caso | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Bloque de hilos | bloque-de-hilos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Bloque tool_use | bloque-tool-use | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Bloqueo de exposición y enfoque | bloqueo-de-exposicion-y-enfoque | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Bloqueo de pies | bloqueo-de-pies | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Bloqueo de producción | bloqueo-de-produccion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Bloqueo en dos fases (2PL) | bloqueo-en-dos-fases | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Blueprint de célula híbrida | blueprint-de-celula-hibrida | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Blueprint de servicio | blueprint-de-servicio | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| BM25F | bm25f | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Boids | boids | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Bolsa de embeddings | bolsa-de-embeddings | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Bolsa de palabras | bolsa-de-palabras | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Boosting | boosting | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Bootcamp | bootcamp | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Bootstrap | bootstrap | concepto | activo | básico | — | pendiente | — | 53 | ampliar, videos |
| Bootstrap pareado | bootstrap-pareado | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Bosque aleatorio | bosque-aleatorio | concepto | activo | básico | — | pendiente | — | 35 | ampliar, videos |
| Bosque de aislamiento | bosque-de-aislamiento | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Botón (de un teaser o escena) | boton-del-teaser | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Bóveda de Obsidian | boveda-obsidian | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| BPE (codificación por pares de bytes) | bpe | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| BPE a nivel de bytes | bpe-a-nivel-de-bytes | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| BPMN | bpmn | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| BPP | bpp | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Brainstorming con notas adhesivas | brainstorming-con-notas-adhesivas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Brainstorming en grilla | brainstorming-en-grilla | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Brainstorming por alfabeto | brainstorming-por-alfabeto | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Brainstorming por listas | brainstorming-por-listas | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Brainwriting | brainwriting | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| BRDF | brdf | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Brecha de alineación | brecha-de-alineacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Brecha de desempeño recuperada | brecha-recuperada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Brecha de generalización | brecha-de-generalizacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Brecha de pobreza | brecha-de-pobreza | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Brecha de preparación | brecha-de-preparacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Brecha de responsabilidad | brecha-de-responsabilidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Brecha entre generar y verificar | brecha-generador-verificador | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Brecha entre simulación y realidad | brecha-entre-simulacion-y-realidad | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Brief de tarea | brief-de-tarea | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Broadcasting | broadcasting | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Brownfield | brownfield | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Bucle | bucle | concepto | activo | básico | — | 2 | — | 258 | ampliar |
| Bucle de autocrítica | bucle-de-autocritica | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Bucle de eventos (event loop) | bucle-de-eventos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Bucle de retroalimentación oculto | bucle-de-retroalimentacion-oculto | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Bucle del agente | bucle-del-agente | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Bucle infinito | bucle-infinito | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Bucle percibir, razonar y actuar | bucle-percibir-razonar-actuar | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Burbuja de pipeline | burbuja-de-pipeline | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Buscador con IA | buscador-con-ia | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Búsqueda adversarial | busqueda-adversarial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Búsqueda agéntica | busqueda-agentica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Búsqueda aproximada de vecinos (ANN) | busqueda-aproximada-de-vecinos | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Búsqueda binaria | busqueda-binaria | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Búsqueda bola de nieve | busqueda-bola-de-nieve | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Búsqueda con vuelta atrás (backtracking) | backtracking | concepto | activo | básico | — | pendiente | — | 34 | ampliar, videos |
| Búsqueda de árbol de Monte Carlo | busqueda-de-arbol-de-monte-carlo | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Búsqueda de costo uniforme | ucs | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Búsqueda de herramientas | busqueda-de-herramientas | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Búsqueda de novedad | busqueda-de-novedad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Búsqueda de recompensa | busqueda-de-recompensa | concepto | activo | completo | — | pendiente | — | 3 | videos |
| Búsqueda en anchura (BFS) | bfs | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Búsqueda en grilla | busqueda-en-grilla | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Búsqueda en haz | busqueda-en-haz | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Búsqueda en profundidad (DFS) | dfs | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Búsqueda híbrida | busqueda-hibrida | concepto | activo | básico | — | pendiente | — | 41 | ampliar, videos |
| Búsqueda inversa de imágenes | busqueda-inversa-de-imagenes | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Búsqueda lineal | busqueda-lineal | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Búsqueda local | busqueda-local | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Búsqueda voraz | voraz | concepto | activo | básico | — | pendiente | — | 48 | ampliar, videos |
| Búsqueda web | busqueda-web | concepto | activo | básico | — | pendiente | — | 45 | ampliar, videos |
| Buyer persona | buyer-persona | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Byte | byte | concepto | activo | básico | — | pendiente | — | 157 | ampliar, videos (candidatos cargados) |
| Cabeza de clasificación | cabeza-de-clasificacion | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Caché automático | cache-automatico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Caché de ejecución | cache-de-ejecucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Caché de prompts | cache-de-prompts | concepto | activo | básico | — | pendiente | — | 51 | ampliar, videos |
| Caché KV | cache-kv | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Caché semántica | cache-semantica | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Cadena dato-acción | cadena-dato-accion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Cadena de instrucciones | cadena-de-instrucciones | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cadena de mando | cadena-de-mando | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Cadena de Markov | cadena-de-markov | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Cadena de pensamiento | cadena-de-pensamiento | concepto | activo | básico | — | pendiente | — | 42 | ampliar, videos |
| Cadena de titularidad | cadena-de-titularidad | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Cadena de valor | cadena-de-valor | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Caducidad del modelo | caducidad-del-modelo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Caja ancla | caja-ancla | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Caja de tiempo | caja-de-tiempo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Caja delimitadora | caja-delimitadora | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cálculo matricial | calculo-matricial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Calendario de ruido | calendario-de-ruido | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Calendario editorial | calendario-editorial | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Calentamiento de la tasa de aprendizaje | calentamiento-de-la-tasa-de-aprendizaje | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Calibración de probabilidades | calibracion-de-probabilidades | concepto | activo | básico | — | pendiente | — | 53 | ampliar, videos |
| Calibración mano-ojo | calibracion-mano-ojo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Calidad de servicio (QoS) | calidad-de-servicio | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Calificación crediticia | calificacion-crediticia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Callback de aprobación de herramientas | callback-de-aprobacion-de-herramientas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cambio de contexto | cambio-de-contexto | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Cambio de distribución | cambio-de-distribucion | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Cambio de foco | cambio-de-foco | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| CaMeL | camel | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Caminata aleatoria | caminata-aleatoria | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Camino crítico | camino-critico | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Camino de aumento | camino-de-aumento | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Camino euleriano | camino-euleriano | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Campaña en una caja | campana-en-una-caja | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Campo aleatorio condicional (CRF) | crf | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Campo aleatorio de Markov | campo-aleatorio-de-markov | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Campo continuo | campo-continuo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Campo de distancia con signo | campo-de-distancia-con-signo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Campo de luz | campo-de-luz | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Campo de potencial artificial | campo-de-potencial-artificial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Campo receptivo | campo-receptivo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Campo semántico | campo-semantico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Canal alfa | canal-alfa | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Canal de lanzamiento | canal-de-lanzamiento | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Cancelación catastrófica | cancelacion-catastrofica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Canibalización | canibalizacion-seo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cantidad engendra calidad | cantidad-engendra-calidad | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Canvas de Gemini | canvas-de-gemini | herramienta | activo | básico | falta | pendiente | — | 1 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Capa de embedding | capa-de-embedding | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Capa de memoria | capa-de-memoria | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Capa densa | capa-densa | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Capa generativa | capa-generativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Capa oculta | capa-oculta | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Capa personalizada | capa-personalizada | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Capacidad de canal | capacidad-de-canal | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Captura de cambios de datos (CDC) | captura-de-cambios-de-datos | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Captura de errores de ejecución | captura-de-errores-de-ejecucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Captura sin marcadores | captura-sin-marcadores | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cardinalidad | cardinalidad | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Career Dreamer | career-dreamer | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Carga incremental | carga-incremental | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Carga por generador | carga-por-generador | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cargador de datos | cargador-de-datos | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Cargador de documentos | cargador-de-documentos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Carpeta de confianza | carpeta-de-confianza | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Carrito abandonado | carrito-abandonado | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Carta de consulta | carta-de-consulta | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Cartera de iniciativas de IA | cartera-de-iniciativas-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cartera de proyectos de IA | cartera-de-proyectos-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cartón de texto | carton-de-texto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cascada de modelos | cascada-de-modelos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Casi duplicado | casi-duplicado | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Caso base | caso-base | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Caso borde | caso-borde | concepto | activo | básico | — | pendiente | — | 50 | ampliar, videos |
| Caso de estudio de portfolio | caso-de-estudio-de-portfolio | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Caso de negocio | caso-de-negocio | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Caso de seguridad | caso-de-seguridad | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Caso de uso | caso-de-uso | concepto | activo | básico | — | pendiente | — | 70 | ampliar, videos |
| Catecismo de Heilmeier | catecismo-de-heilmeier | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Categoría infrecuente | categoria-infrecuente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| CAVI | cavi | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Censura | censura | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Centauro (trabajo con IA) | trabajo-centauro | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Centro de datos | centro-de-datos | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Centro de excelencia de IA | centro-de-excelencia-de-ia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Centro de Formación Doctoral | centro-de-formacion-doctoral | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Centroide | centroide | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Cerca, lejos, punto óptimo | cerca-lejos-punto-optimo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ceros a la izquierda | ceros-a-la-izquierda | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Certificación profesional | certificacion-profesional | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Certificado digital | certificado-digital | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| CES | ces | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Chat Completions | chat-completions | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Chat temporal | chat-temporal | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| ChatGPT | chatgpt | herramienta | activo | completo | sí | 2 | 2026-12-18 | 92 | nada |
| ChatGPT Work | chatgpt-work | herramienta | activo | básico | falta | pendiente | — | 4 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Cheapfake | cheapfake | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Checkout | checkout | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Checkpoint de entrenamiento | checkpoint-de-entrenamiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Checkpointing de activaciones | checkpointing-de-activaciones | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Chequeo de gradiente | chequeo-de-gradiente | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Chequeo de modelos | chequeo-de-modelos | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Chequeo de salud (health check) | chequeo-de-salud | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Chinchilla (entrenamiento óptimo en cómputo) | chinchilla | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Choque estratégico | choque-estrategico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| chrF | chrf | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Chroma (ChromaDB) | chroma | herramienta | activo | básico | falta | pendiente | — | 22 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Chunking (fragmentación de documentos) | chunking | concepto | activo | básico | — | pendiente | — | 42 | ampliar, videos |
| Chunking jerárquico | chunking-jerarquico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Chunking semántico | chunking-semantico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ciberseguridad | ciberseguridad | concepto | activo | completo | — | 2 | — | 28 | nada |
| Ciclo de edición humano-IA | ciclo-de-edicion-humano-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ciclo de instrucción | ciclo-de-instruccion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ciclo de optimización del harness | ciclo-de-optimizacion-del-harness | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ciclo de vida de desarrollo de IA | ciclo-de-vida-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ciclo de vida de la ciencia de datos | ciclo-de-vida-ciencia-de-datos | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Ciclo de vida del dato | ciclo-de-vida-del-dato | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ciclo de vida del empleado | ciclo-de-vida-del-empleado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ciclo de vida del modelo | ciclo-de-vida-del-modelo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ciclo pensamiento, acción y observación | ciclo-pensamiento-accion-observacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| CIDEr | cider | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ciencia cognitiva computacional | ciencia-cognitiva-computacional | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ciencia de datos | ciencia-de-datos | concepto | activo | básico | — | 2 | — | 183 | ampliar |
| Cierre de forma | cierre-de-forma | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cierre de fuerza | cierre-de-fuerza | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cifrado simétrico | cifrado-simetrico | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Cinco pasos de enfoque | cinco-pasos-de-enfoque | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cinco porqués | cinco-porques | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cinemática directa | cinematica-directa | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Cinemática inversa | cinematica-inversa | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Circuito asíncrono | circuito-asincrono | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Circuito combinacional | circuito-combinacional | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Circuito cuántico variacional | circuito-cuantico-variacional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Circunloquio | circunloquio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cita de fuentes | cita-de-fuentes | concepto | activo | básico | — | 2 | — | 249 | ampliar |
| Cita inventada | cita-inventada | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Clarificación de la spec | clarificacion-de-la-spec | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Clase abstracta | clase-abstracta | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Clase de hipótesis | clase-de-hipotesis | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Clase P | clase-p | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Clasificación de cobertura del suelo | clasificacion-de-cobertura-del-suelo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Clasificación de imágenes | clasificacion-de-imagenes | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Clasificación sensible al costo | clasificacion-sensible-al-costo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Clasificación temporal conexionista | clasificacion-temporal-conexionista | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Clasificación zero-shot | clasificacion-zero-shot | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Clasificador | clasificador | concepto | activo | básico | — | 2 | — | 238 | ampliar |
| Clasificador de calidad | clasificador-de-calidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Clasificador de intención | clasificador-de-intencion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Clasificador de recompensa | clasificador-de-recompensa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Clasificador de seguridad | clasificador-de-seguridad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Clasificador de texto | clasificador-de-texto | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Clasificador lineal | clasificador-lineal | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Claude | claude | modelo | activo | completo | — | 2 | 2026-12-18 | 203 | nada |
| Claude Code | claude-code | herramienta | activo | básico | falta | pendiente | — | 113 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Claude Console | consola-de-claude | herramienta | activo | básico | falta | pendiente | — | 8 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Claude Cowork | claude-cowork | herramienta | activo | básico | falta | pendiente | — | 9 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Claude Duet | claude-duet | herramienta | activo | básico | falta | pendiente | — | 7 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Claude in Chrome | claude-in-chrome | herramienta | activo | básico | falta | pendiente | — | 2 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Cláusula de Horn | clausula-de-horn | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Cláusula HAVING | clausula-having | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Clausura de congruencia | clausura-de-congruencia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Clave candidata | clave-candidata | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Clave compuesta | clave-compuesta | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Clave de API | clave-de-api | concepto | activo | básico | — | pendiente | — | 93 | ampliar, videos |
| Clave de cifrado | clave-de-cifrado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Clave natural | clave-natural | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Clave primaria | clave-primaria | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Clave SSH | clave-ssh | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Clave sustituta | clave-sustituta | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Clics sobre aperturas (CTOR) | ctor | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cliente MCP | cliente-mcp | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Cliente-servidor | cliente-servidor | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Cliffhanger | cliffhanger | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| CLIP | clip | modelo | activo | básico | — | pendiente | — | 48 | ampliar, fecha de revisión, videos |
| Clonación de comportamiento | clonacion-de-comportamiento | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Clonación de voz | clonacion-de-voz | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Clonación instantánea de voz | clonacion-instantanea-de-voz | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cloud Build | cloud-build | herramienta | activo | básico | falta | pendiente | — | 1 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Cloud Run | cloud-run | herramienta | activo | básico | falta | pendiente | — | 4 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Clustering (agrupamiento) | clustering | concepto | activo | básico | — | pendiente | — | 99 | ampliar, videos |
| Clustering jerárquico | clustering-jerarquico | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Co-aprendizaje | co-aprendizaje | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Co-científico de IA | co-cientifico-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Coalescencia de memoria | coalescencia-de-memoria | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cobertura de código | cobertura-de-codigo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cobertura del contexto | cobertura-del-contexto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cobertura secuencial | cobertura-secuencial | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| COCOMO | cocomo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| CodeAct | codeact | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Códec neuronal de audio | codec-neuronal-de-audio | concepto | activo | completo | — | pendiente | — | 4 | videos |
| Codificación abierta | codificacion-abierta | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Codificación axial | codificacion-axial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Codificación de caracteres | codificacion-de-caracteres | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Codificación dispersa | codificacion-dispersa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Codificación one-hot | codificacion-one-hot | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Codificación por objetivo | codificacion-por-objetivo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Codificación posicional | codificacion-posicional | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Codificación posicional sinusoidal | codificacion-posicional-sinusoidal | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Codificación visual | codificacion-visual | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Codificador de preguntas | codificador-de-preguntas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Código de estado HTTP | codigo-de-estado-http | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Código de Hamming | codigo-de-hamming | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Código de Huffman | codigo-de-huffman | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Código de salida | codigo-de-salida | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Código de tiempo | codigo-de-tiempo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Código heredado | codigo-heredado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Código muerto | codigo-muerto | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Coeficiente binomial | coeficiente-binomial | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Coeficiente de agrupamiento | coeficiente-de-agrupamiento | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Coeficiente de correlación de Pearson | correlacion-de-pearson | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Coeficiente de determinación (R²) | coeficiente-de-determinacion | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| Coeficiente de Gini | coeficiente-de-gini | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Coeficiente de silueta | coeficiente-de-silueta | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Coeficiente de variación | coeficiente-de-variacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Coentrenamiento | coentrenamiento | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Coerción de tipos | coercion-de-tipos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Coevaluación | coevaluacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Coevolución problema-solución | coevolucion-problema-solucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cognado | cognado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Coherencia de caché | coherencia-de-cache | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Coherencia visual | coherencia-visual | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Cohesión | cohesion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Coincidencia exacta | coincidencia-exacta | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Cola (FIFO) y pila (LIFO) | fifo-lifo | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Cola de anotación (annotation queue) | cola-de-anotacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cola de mensajes muertos (DLQ) | dead-letter-queue | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cola de prioridad | cola-de-prioridad | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Cola doble (deque) | cola-doble | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Colapso de enrutamiento | colapso-de-enrutamiento | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Colapso de entropía | colapso-de-entropia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Colapso de modos | colapso-de-modos | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Colapso de representaciones | colapso-de-representaciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Colapso del modelo | colapso-del-modelo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| colcon | colcon | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| ColumnTransformer | column-transformer | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Comando compuesto | comando-compuesto | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Comando de barra (/comando) | comando-de-barra | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Combinación | combinacion-combinatoria | concepto | activo | básico | — | 2 | — | 309 | ampliar |
| Combinación lineal | combinacion-lineal | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Comentario fijado | comentario-fijado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Comercio electrónico | comercio-electronico | concepto | activo | básico | — | pendiente | — | 42 | ampliar, videos |
| ComfyUI | comfyui | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Comité de IA | comite-de-ia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Comité de tesis | comite-de-tesis | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Commit | commit | concepto | activo | básico | — | pendiente | — | 97 | ampliar, videos |
| Commit en dos fases | commit-en-dos-fases | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Common Crawl | common-crawl | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Comodín | comodin | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Compacidad | compacidad | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Compactación | compactacion | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Compactación por umbral | compactacion-por-umbral | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Comparación con cortina | comparacion-con-cortina | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Comparación de salidas | comparacion-de-salidas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Comparación pareada | comparacion-pareada | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Comparator (Lean) | comparator-lean | herramienta | activo | completo | sí | pendiente | 2027-01-02 | 2 | videos |
| Compartimento digital | compartimento-digital | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Compilador | compilador | concepto | activo | básico | — | pendiente | — | 54 | ampliar, videos |
| Complacencia (sycophancy) | sycophancy | concepto | activo | básico | — | 2 | — | 4 | ampliar |
| Complejidad ciclomática | complejidad-ciclomatica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Complejidad computacional | complejidad-computacional | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Complejidad de Rademacher | complejidad-de-rademacher | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Complejidad muestral | complejidad-muestral | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Complejo de Vietoris-Rips | complejo-de-vietoris-rips | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Complemento a dos | complemento-a-dos | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Completación de Knuth-Bendix | completacion-de-knuth-bendix | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Completitud probabilística | completitud-probabilistica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Componente fuertemente conexa | componente-fuertemente-conexa | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Componentes conexas | componentes-conexas | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Composabilidad | composabilidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Composición | composicion-de-objetos | concepto | activo | básico | — | pendiente | — | 93 | ampliar, videos |
| Composición alfa | composicion-alfa | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Composición algorítmica | composicion-algoritmica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Compra como invitado | compra-como-invitado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Compra dentro de la app | compra-dentro-de-la-app | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Comprensión de listas | comprension-de-listas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Compresión de caché KV | compresion-de-cache-kv | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Compresión de contexto | compresion-de-contexto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Compresión de gradientes | compresion-de-gradientes | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Comprobación hacia adelante | comprobacion-hacia-adelante | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Compromiso sesgo-varianza | compromiso-sesgo-varianza | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Compuerta de calidad | compuerta-de-calidad | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Compuerta de etapa | compuerta-de-etapa | concepto | activo | básico | — | pendiente | — | 85 | ampliar, videos |
| Compuerta de Hadamard | compuerta-de-hadamard | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Compuerta de interrupción | compuerta-de-interrupcion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Compuerta de olvido | compuerta-de-olvido | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Compuerta lógica | compuerta-logica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Computación en la nube | computacion-en-la-nube | concepto | activo | básico | — | pendiente | — | 154 | ampliar, videos (candidatos cargados) |
| Computación heterogénea | computacion-heterogenea | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Computación urbana | computacion-urbana | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Computadora cuántica | computadora-cuantica | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Cómputo elástico | computo-elastico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cómputo en tiempo de inferencia | computo-en-tiempo-de-inferencia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Comunalidad | comunalidad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Comunicación all-to-all | comunicacion-all-to-all | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Comunicación asincrónica | comunicacion-asincronica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Concentración de la medida | concentracion-de-la-medida | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Concepto creativo | concepto-creativo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Conciencia compartida | conciencia-compartida | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Conciencia de evaluación | conciencia-de-evaluacion | concepto | activo | básico | — | 2 | — | 1 | ampliar |
| Condición CFL | condicion-cfl | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Condición de carrera | condicion-de-carrera | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Condiciones KKT | condiciones-kkt | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Conducta clave | conducta-clave | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Conducta de afrontamiento | conducta-de-afrontamiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Conector | conector | concepto | activo | básico | — | pendiente | — | 58 | ampliar, videos |
| Conector personalizado | conector-personalizado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Conexión preferencial | conexion-preferencial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Conexión residual | conexion-residual | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Conexión sideband | conexion-sideband | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Confiabilidad (de una medición) | confiabilidad-de-una-medicion | concepto | activo | básico | — | pendiente | — | 70 | ampliar, videos |
| Confianza calibrada | confianza-calibrada | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Confianza visual | confianza-visual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Configuración administrada | configuracion-administrada | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Conflict-Based Search | conflict-based-search | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Conflicto de bancos | conflicto-de-bancos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Conflicto de fusión | conflicto-de-merge | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Confluencia | confluencia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Congelar capas | congelar-capas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Conjunto de prueba | conjunto-de-prueba | concepto | activo | básico | — | pendiente | — | 137 | ampliar, videos |
| Conjunto de validación | conjunto-de-validacion | concepto | activo | básico | — | pendiente | — | 51 | ampliar, videos |
| Conjunto frecuente de ítems | conjunto-frecuente-de-items | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Conjunto potencia | conjunto-potencia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Conjunto retenido | conjunto-retenido | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Conjunto train-dev | conjunto-train-dev | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cono de fricción | cono-de-friccion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Conocimiento inyectado | conocimiento-inyectado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cons@k | cons-k | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Consecuencia lógica | consecuencia-logica | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Consistencia de arcos (AC-3) | consistencia-de-arcos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Consistencia de ciclo | consistencia-de-ciclo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Consistencia de marca | consistencia-de-marca | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Consistencia de personaje | consistencia-de-personaje | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Consistencia eventual | consistencia-eventual | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Consolidación de memoria | consolidacion-de-memoria | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Constelación de hechos | constelacion-de-hechos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Constitución de un modelo | constitucion-de-un-modelo | concepto | activo | completo | — | 2 | — | 1 | nada |
| Constitución del proyecto | constitucion-del-proyecto | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Construcción de mundo | construccion-de-mundo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Construir o comprar | construir-o-comprar | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Construir sobre ideas ajenas | piggybacking | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Consulta al final | consulta-al-final | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Consulta parametrizada | consulta-parametrizada | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Consultas, claves y valores | consultas-claves-valores | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Consumidor no declarado | consumidor-no-declarado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Consumidores competidores | consumidores-competidores | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Consumo sin límites | consumo-sin-limites | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Contaminación de datos | contaminacion-de-datos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Contaminación entre entrenamiento y prueba | contaminacion-entrenamiento-prueba | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Contenedor (Docker) | contenedor-de-software | concepto | activo | básico | — | pendiente | — | 65 | ampliar, videos |
| Contenedor prediseñado | contenedor-predisenado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Contenido citable | contenido-citable | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Contenido no confiable | contenido-no-confiable | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Content Understanding | content-understanding | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Conteo de tokens | conteo-de-tokens | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Context rot (degradación del contexto) | context-rot | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Contexto | contexto-ia | concepto | activo | básico | — | 2 | — | 554 | ampliar |
| Contexto de fila | contexto-de-fila | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Contexto de filtro | contexto-de-filtro | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Contexto delimitado | contexto-delimitado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Contradicción técnica | contradiccion-tecnica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Contrato de datos | contrato-de-datos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Contrato de delegación | contrato-de-delegacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Contrato de herramienta | contrato-de-herramienta | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Contrato inteligente | contrato-inteligente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Control anticipativo | control-anticipativo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Control de acceso basado en roles | control-de-acceso-basado-en-roles | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Control de acceso roto | control-de-acceso-roto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Control de concurrencia multiversión (MVCC) | mvcc | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Control de congestión | control-de-congestion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Control de egreso | control-de-egreso | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Control de entrega | control-de-entrega | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Control de IA | control-de-ia | concepto | activo | completo | — | 2 | — | 2 | nada |
| Control de tres vías | control-de-tres-vias | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Control de versiones | control-de-versiones | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Control dual | control-dual | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Control escalonado por riesgo | control-escalonado-por-riesgo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Control híbrido de movimiento y fuerza | control-hibrido-de-movimiento-y-fuerza | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Control interno | control-interno | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Control LQG | control-lqg | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Control por par calculado | control-por-par-calculado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Control predictivo por modelo (MPC) | control-predictivo-por-modelo | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Controlabilidad | controlabilidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Controlador PID | controlador-pid | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Controlador Stanley | controlador-stanley | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Controles creativos | controles-creativos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| ControlNet | controlnet | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Convención de llamada | convencion-de-llamada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Convenio básico mínimo de la WGA (MBA) | convenio-basico-minimo-wga | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Conventional Commits | conventional-commits | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Convergencia uniforme | convergencia-uniforme | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Conversación multiturno | conversacion-multiturno | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Conversión de voz | conversion-de-voz | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Convolución | convolucion | concepto | activo | básico | — | pendiente | — | 71 | ampliar, videos |
| Convolución larga | convolucion-larga | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Convolución separable en profundidad | convolucion-separable-en-profundidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Convolución transpuesta | convolucion-transpuesta | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Coordenadas exponenciales | coordenadas-exponenciales | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Coordenadas homogéneas | coordenadas-homogeneas | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Coordenadas paralelas | coordenadas-paralelas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Copia en escritura | copia-en-escritura | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Copilot en Power BI | copilot-en-power-bi | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Copyleft | copyleft | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Copywriting | copywriting | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Corchete de Lie | corchete-de-lie | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Corporación de beneficio público | corporacion-de-beneficio-publico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Corpus | corpus | concepto | activo | básico | — | pendiente | — | 99 | ampliar, videos |
| Corpus mínimo viable | corpus-minimo-viable | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Correlación de Spearman | correlacion-de-spearman | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Correlación espuria | correlacion-espuria | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Correlación intraclase (ICC) | correlacion-intraclase | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Correlación vs causalidad | correlacion-vs-causalidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Corrigibilidad | corrigibilidad | concepto | activo | completo | — | pendiente | — | 2 | videos |
| Corrupción de tramos | corrupcion-de-tramos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Corrutina | corrutina | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| CORS | cors | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Cortafuegos (firewall) | cortafuegos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Corte a tempo | corte-a-tempo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Corte normalizado | corte-normalizado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cosechar ahora, descifrar después | cosechar-ahora-descifrar-despues | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Costo amortizado | costo-amortizado | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Costo de cambio | costo-de-cambio | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Costo de coordinación | costo-de-coordinacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Costo por adquisición (CPA) | costo-por-adquisicion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Costo por consulta | costo-por-consulta | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Costo por imagen útil | costo-por-imagen-util | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Costo por pieza aprobada | costo-por-pieza-aprobada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Costo por tarea | costo-por-tarea | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Costo total de propiedad (TCO) | costo-total-de-propiedad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cota de Cramér-Rao | cota-de-cramer-rao | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Cota inferior de la evidencia (ELBO) | cota-inferior-de-la-evidencia | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Count-Min Sketch | count-min-sketch | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Covarianza | covarianza | concepto | activo | básico | — | pendiente | — | 55 | ampliar, videos |
| CPU (microprocesador) | cpu | concepto | activo | básico | — | pendiente | — | 77 | ampliar, videos |
| Creación en lote | creacion-en-lote | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Creador de mercado | creador-de-mercado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Creatividad computacional | creatividad-computacional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Creatividad con C grande | creatividad-big-c | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Creatividad transformacional | creatividad-transformacional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Credencial | credencial | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Credenciales de contenido (C2PA) | c2pa | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Credenciales durables | credenciales-durables | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Créditos generativos | creditos-generativos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| CrewAI | crewai | herramienta | activo | básico | sí | pendiente | — | 21 | ampliar, fecha de revisión, videos |
| Criptoanálisis | criptoanalisis | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Criptografía basada en retículos | criptografia-basada-en-reticulos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Criptografía de clave pública | criptografia-de-clave-publica | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Criptografía post-cuántica | post-cuantica | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| CRISP-DM | crisp-dm | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Criterio BIC | criterio-bic | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Criterio de abandono | criterio-de-abandono | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Criterio de decisión (prueba) | criterio-de-decision | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Criterio de éxito | criterio-de-exito | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| Criterio de información de Akaike | criterio-de-akaike | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Criterio de parada | criterio-de-parada | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Criterio excluyente | criterio-excluyente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Criterios de aceptación | criterios-de-aceptacion | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| CRM | crm | concepto | activo | básico | — | pendiente | — | 41 | ampliar, videos |
| Cron | cron | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Cronograma 1F1B | cronograma-1f1b | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cross-site scripting | cross-site-scripting | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Crowdsourcing | crowdsourcing | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cruce genético | cruce-genetico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| CSAT | csat | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| CTE recursiva | cte-recursiva | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cuaderno de experimentos | cuaderno-de-experimentos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cuadricóptero | cuadricoptero | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cuadro de mando integral | cuadro-de-mando-integral | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cuantificador | cuantificador | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Cuantil | cuantil | concepto | activo | básico | — | pendiente | — | 98 | ampliar, videos |
| Cuantización | cuantizacion | concepto | activo | básico | — | pendiente | — | 77 | ampliar, videos |
| Cuantización absmax | cuantizacion-absmax | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Cuantización binaria | cuantizacion-binaria | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Cuantización con punto cero | cuantizacion-con-punto-cero | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Cuantización consciente del entrenamiento | cuantizacion-consciente-del-entrenamiento | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cuantización de ondas | cuantizacion-de-ondas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cuantización de producto | cuantizacion-de-producto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cuantización por bloques | cuantizacion-por-bloques | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cuantización por grupos | cuantizacion-por-grupos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cuantización por vector | cuantizacion-por-vector | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Cuantización posterior al entrenamiento (PTQ) | cuantizacion-posterior-al-entrenamiento | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Cuantización vectorial residual | cuantizacion-vectorial-residual | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cuarentena de datos | cuarentena-de-datos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Cuarteto de Anscombe | cuarteto-de-anscombe | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Cubeta de tokens (token bucket) | cubeta-de-tokens | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| cuBLAS | cublas | herramienta | activo | básico | falta | pendiente | — | 5 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Cuboide | cuboide | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| CUDA | cuda | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Cuello de botella | cuello-de-botella | concepto | activo | básico | — | pendiente | — | 142 | ampliar, videos |
| Cuerpo finito | cuerpo-finito | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cultura data-driven | cultura-data-driven | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Cultura organizacional | cultura-organizacional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Cuota de voz | cuota-de-voz | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Curador de assets de IA | curador-de-assets-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Curaduría | curaduria | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Curaduría de imágenes generadas | curaduria-de-imagenes | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Currículum de fracasos | curriculum-de-fracasos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Curso puente | curso-puente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Curva de aprendizaje | curva-de-aprendizaje | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Curva de Bézier | curva-de-bezier | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Curva de ganancia | curva-de-ganancia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Curva de nivel | curva-de-nivel | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Curva de validación | curva-de-validacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Curva emocional | curva-emocional | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Curva límite de velocidad | curva-limite-de-velocidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Curva logística | curva-logistica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Curva ROC | curva-roc | concepto | activo | básico | — | pendiente | — | 47 | ampliar, videos |
| CUSUM | cusum | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Cypher | cypher | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| D* Lite | d-estrella-lite | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| DAgger | dagger | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| DAPO | dapo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Darwin Gödel Machine | darwin-godel-machine | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Data mart | data-mart | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| DataFrame | dataframe | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Dataset de preferencias | dataset-de-preferencias | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Datificación | datificacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Datos abiertos | datos-abiertos | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Datos de entrenamiento | datos-de-entrenamiento | concepto | activo | básico | — | 2 | — | 292 | ampliar |
| Datos de panel | datos-de-panel | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Datos estructurados | datos-estructurados | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Datos etiquetados | datos-etiquetados | concepto | activo | básico | — | pendiente | — | 52 | ampliar, videos |
| Datos no IID | datos-no-iid | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Datos no tabulares | datos-no-tabulares | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Datos ordenados | datos-ordenados | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Datos personales | datos-personales | concepto | activo | básico | — | 2 | — | 206 | ampliar |
| Datos secundarios | datos-secundarios | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Datos semiestructurados | datos-semiestructurados | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Datos sensibles | datos-sensibles | concepto | activo | básico | — | pendiente | — | 75 | ampliar, videos |
| Datos sintéticos | datos-sinteticos | concepto | activo | básico | — | pendiente | — | 76 | ampliar, videos |
| DAX | dax | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| DBSCAN | dbscan | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| DE-9IM | de-9im | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Debate multiagente | debate-multiagente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Debida diligencia de proveedores | debida-diligencia-de-proveedores | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Decaimiento coseno | decaimiento-coseno | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Decaimiento de pesos | decaimiento-de-pesos | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Decil | decil | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Decisión automatizada | decision-automatizada | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Declaración de afirmación | declaracion-de-afirmacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Declaración de autoría | declaracion-de-autoria | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Declaración de identidad profesional | declaracion-de-identidad-profesional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Declaración de posicionamiento | declaracion-de-posicionamiento | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Declaración de uso de IA | declaracion-de-uso-de-ia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Decodificación | decodificacion | concepto | activo | básico | — | pendiente | — | 47 | ampliar, videos |
| Decodificación autorregresiva | decodificacion-autorregresiva | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Decodificación con salto hacia adelante | decodificacion-con-salto-hacia-adelante | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Decodificación restringida | decodificacion-restringida | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Decoherencia | decoherencia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Decorador | decorador | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Deducción natural | deduccion-natural | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Deduplicación | deduplicacion | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Deduplicación exacta por líneas | deduplicacion-exacta-por-lineas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Deep agent (agente de largo plazo) | deep-agent | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Deepfake | deepfake | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| DeepSeek | deepseek | modelo | activo | completo | — | pendiente | 2026-12-19 | 41 | videos |
| DeepWiki | deepwiki | herramienta | activo | básico | falta | pendiente | — | 1 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Defensa de tesis | defensa-de-tesis | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Defensa en profundidad | defensa-en-profundidad | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Defensa oral | defensa-oral | concepto | activo | básico | — | pendiente | — | 41 | ampliar, videos |
| Déficit esperado | deficit-esperado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Definición de herramienta | definicion-de-herramienta | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Definición de terminado | definicion-de-terminado | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Deflactar | deflactar | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Degeneración del texto | degeneracion-del-texto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Degradación elegante | degradacion-elegante | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Delegación jerárquica | delegacion-jerarquica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Delimitador | delimitador | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Demanda intermitente | demanda-intermitente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Demo Day | demo-day | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Demo en vivo | demo-en-vivo | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Demo grabada | demo-grabada | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Demora de etiquetas | demora-de-etiquetas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Demosaicing | demosaicing | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Demostración humana | demostracion-humana | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Dendrograma | dendrograma | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Denegación de servicio (DoS) | denegacion-de-servicio | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Densidad espectral de potencia | densidad-espectral-de-potencia | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Dependencia de atributos | dependencia-de-atributos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Dependencia del proveedor | dependencia-del-proveedor | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Dependencia funcional | dependencia-funcional | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Dependencia transitiva | dependencia-transitiva | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Depuración | depuracion | concepto | activo | básico | — | pendiente | — | 102 | ampliar, videos |
| Depurador | depurador | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Derecho a la propia imagen | derecho-a-la-propia-imagen | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Deriva de atribuciones | deriva-de-atribuciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Deriva de criterios | deriva-de-criterios | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Deriva de datos | deriva-de-datos | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Deriva de objetivos | deriva-de-objetivos | concepto | activo | completo | — | pendiente | — | 4 | videos |
| Deriva del enunciado | deriva-del-enunciado | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Derivación de clave a partir de contraseña | derivacion-de-clave-a-partir-de-contrasena | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Derivación simbólica | derivacion-simbolica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Derivada | derivada | concepto | activo | básico | — | pendiente | — | 122 | ampliar, videos |
| Derivada direccional | derivada-direccional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Derivada parcial | derivada-parcial | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Desafío efectivo | desafio-efectivo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Desagregación de prefill y decode | desagregacion-prefill-decode | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Desalineación emergente | desalineacion-emergente | concepto | activo | básico | — | 2 | — | 1 | ampliar |
| Desambiguación del sentido de las palabras | desambiguacion-del-sentido | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Desaprendizaje automático | desaprendizaje-automatico | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Desarrollador de frontera | desarrollador-de-frontera | concepto | activo | completo | — | pendiente | — | 0 | videos |
| Desarrollo guiado por comportamiento (BDD) | desarrollo-guiado-por-comportamiento | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Desarrollo guiado por evals | desarrollo-guiado-por-evals | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Desarrollo guiado por pruebas (TDD) | desarrollo-guiado-por-pruebas | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Desarrollo seguro | desarrollo-seguro | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Desbalance de clases | desbalance-de-clases | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Desbloqueo con anuncios | desbloqueo-con-anuncios | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Desbordamiento de búfer | desbordamiento-de-bufer | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Desbordamiento de enteros | desbordamiento-de-enteros | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Desborde de la ventana de contexto | desborde-de-la-ventana-de-contexto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Descarga a CPU | descarga-a-cpu | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Descarga cognitiva | descarga-cognitiva | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Descarga de aprendizajes | descarga-de-aprendizajes | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Descarga de caché KV | descarga-de-cache-kv | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Descarga de resultados de herramientas | descarga-de-resultados-de-herramientas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Descarte de tokens | descarte-de-tokens | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Descenso con momento | descenso-con-momento | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Descenso por gradiente | descenso-por-gradiente | concepto | activo | básico | — | pendiente | — | 125 | ampliar, videos |
| Descenso por gradiente con minilotes | descenso-por-gradiente-con-minilotes | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Descenso recursivo | descenso-recursivo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Descomposición de consultas | descomposicion-de-consultas | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Descomposición de tareas | descomposicion-de-tareas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Descomposición en valores singulares | descomposicion-en-valores-singulares | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Descomposición funcional | descomposicion-funcional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Descubrimiento causal | descubrimiento-causal | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Descubrimiento de skills | descubrimiento-de-skills | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Descubrimiento del servidor | descubrimiento-del-servidor | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Descubrimiento no supervisado de habilidades | descubrimiento-no-supervisado-de-habilidades | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Deseabilidad, factibilidad y viabilidad | deseabilidad-factibilidad-viabilidad | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Desempeño complementario | desempeno-complementario | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Desempleo tecnológico | desempleo-tecnologico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Deseo y necesidad (de un personaje) | deseo-y-necesidad | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Desestacionalización | desestacionalizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Desfase entre entrenamiento y servicio | desfase-entrenamiento-servicio | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Desfusificación | desfusificacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Desglose de VFX | desglose-de-vfx | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Design sprint | design-sprint | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Desigualdad de concentración | desigualdad-de-concentracion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Desigualdad de Fano | desigualdad-de-fano | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Desigualdad de Hoeffding | desigualdad-de-hoeffding | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Desigualdad de Jensen | desigualdad-de-jensen | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Desintermediación | desintermediacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Desorden informativo | desorden-informativo | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Desplazamiento de covariables | desplazamiento-de-covariables | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Despliegue (deploy) | despliegue | concepto | activo | básico | — | 2 | — | 201 | ampliar |
| Despliegue arcoíris | despliegue-arcoiris | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Despliegue canario | despliegue-canario | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Despliegue de vista previa | despliegue-de-vista-previa | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Destilación de conocimiento | destilacion-de-conocimiento | concepto | activo | básico | — | pendiente | — | 35 | ampliar, videos |
| Destilación no autorizada | destilacion-no-autorizada | concepto | activo | básico | — | 2 | — | 1 | ampliar |
| Destilación on-policy | destilacion-on-policy | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Desvanecimiento y explosión del gradiente | desvanecimiento-del-gradiente | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Desviación estándar | desviacion-estandar | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Detección de actividad de voz | deteccion-de-actividad-de-voz | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Detección de anomalías | deteccion-de-anomalias | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Detección de bordes | deteccion-de-bordes | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Detección de fraude | deteccion-de-fraude | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Detección de objetos | deteccion-de-objetos | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Detección de puntos de cambio | deteccion-de-puntos-de-cambio | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Detección de relevancia | deteccion-de-relevancia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Detección y corrección de errores | deteccion-de-errores | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Detector de atascos | detector-de-atascos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Detector de Canny | detector-de-canny | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Detector de deepfakes | detector-de-deepfakes | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Detector de esquinas de Harris | detector-de-esquinas-de-harris | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Detector de Neyman-Pearson | detector-de-neyman-pearson | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Determinante de una matriz | determinante | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Deuda de procesos | deuda-de-procesos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Deuda técnica | deuda-tecnica | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Devin | devin | herramienta | activo | básico | falta | pendiente | — | 9 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Diagnóstico de visibilidad | diagnostico-de-visibilidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Diagonalización | diagonalizacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Diagrama de actividad | diagrama-de-actividad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Diagrama de afinidad | diagrama-de-afinidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Diagrama de arquitectura | diagrama-de-arquitectura | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Diagrama de caja | diagrama-de-caja | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Diagrama de clases | diagrama-de-clases | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Diagrama de confiabilidad | diagrama-de-confiabilidad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Diagrama de flujo | diagrama-de-flujo | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Diagrama de Gantt | diagrama-de-gantt | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Diagrama de Pareto | diagrama-de-pareto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Diagrama de secuencia | diagrama-de-secuencia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Diagrama entidad-relación | diagrama-entidad-relacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Diagrama nodo-enlace | diagrama-nodo-enlace | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Diálogo explícito | dialogo-explicito | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Diamante de la creatividad | diamante-de-la-creatividad | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Diapositiva de respaldo | diapositiva-de-respaldo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Diario de ideas | diario-de-ideas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Diario de proceso | diario-de-proceso | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Diarización | diarizacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Diccionario | diccionario | concepto | activo | básico | — | 2 | — | 200 | ampliar |
| Diccionario de datos | diccionario-de-datos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Diccionario de métricas | diccionario-de-metricas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Diccionario de Python | diccionario-de-python | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Diferencia de gaussianas | diferencia-de-gaussianas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Diferencia simétrica | diferencia-simetrica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Diferenciación automática | diferenciacion-automatica | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Diferenciación automática en modo reverso | autodiferenciacion-en-modo-reverso | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Diferencial de compra y venta | diferencial-de-compra-y-venta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Diferencias en diferencias | diferencias-en-diferencias | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Diferencias finitas | diferencias-finitas | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Diff | diff | concepto | activo | básico | — | pendiente | — | 45 | ampliar, videos |
| Diffusion Policy | diffusion-policy | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Difusión enmascarada | difusion-enmascarada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Difusión por bloques | difusion-por-bloques | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| DigitalSourceType (IPTC) | digitalsourcetype | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Dígito verificador | digito-verificador | concepto | activo | básico | — | pendiente | — | 44 | ampliar, videos |
| Dilema del prisionero | dilema-del-prisionero | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Dilema social | dilema-social | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Dimensión atípica de activación | dimension-atipica-de-activacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Dimensión conformada | dimension-conformada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Dimensión de rol | dimension-de-rol | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Dimensión degenerada | dimension-degenerada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Dimensión espacial | dimension-espacial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Dimensión lentamente cambiante (SCD) | dimension-lentamente-cambiante | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Dimensión VC | dimension-vc | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Dinámica de Langevin | dinamica-de-langevin | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Dinámica de sistemas | dinamica-de-sistemas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Dinámica directa | dinamica-directa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Dirección de arte | direccion-de-arte | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Dirección del filtro cruzado | direccion-de-filtro-cruzado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Dirección IP | direccion-ip | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Direccionamiento de activaciones | direccionamiento-de-activaciones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Directorio adicional | directorio-adicional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Discontinuidad | discontinuidad | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Discriminación indirecta | discriminacion-indirecta | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Discriminador | discriminador | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Diseño de experimentos | diseno-de-experimentos | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Diseño de mecanismos | diseno-de-mecanismos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Diseño de movimiento (motion design) | motion-design | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Diseño de voz | diseno-de-voz | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Diseño generativo | diseno-generativo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Diseño responsivo | diseno-responsivo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Diseño social | diseno-social | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Disparador | disparador | concepto | activo | básico | — | pendiente | — | 75 | ampliar, videos |
| Disparador de escritura de memoria | disparador-de-escritura-de-memoria | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Disparidad | disparidad | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Dispositivo de prominencia textual | dispositivo-de-prominencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Distancia de Chamfer | distancia-de-chamfer | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Distancia de edición | distancia-de-edicion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Distancia de Fréchet Inception | distancia-de-frechet-inception | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Distancia de Mahalanobis | distancia-de-mahalanobis | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Distancia de variación total | distancia-de-variacion-total | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Distancia euclídea | distancia-euclidea | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Distancia focal | distancia-focal | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Distancia geodésica | distancia-geodesica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Distancia L-infinito | distancia-l-infinito | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Distancia Manhattan | distancia-manhattan | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Distinción académica | distincion-academica | concepto | activo | básico | — | pendiente | — | 45 | ampliar, videos |
| Distorsión radial | distorsion-radial | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Distractor | distractor | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Distribución beta | distribucion-beta | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Distribución binomial | distribucion-binomial | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Distribución conjunta | distribucion-conjunta | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Distribución cuántica de claves | distribucion-cuantica-de-claves | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Distribución de Bernoulli | distribucion-de-bernoulli | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Distribución de cola larga | distribucion-de-cola-larga | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Distribución de Dirichlet | distribucion-de-dirichlet | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Distribución de Poisson | distribucion-de-poisson | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Distribución estacionaria | distribucion-estacionaria | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Distribución normal | distribucion-normal | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Distribución normal multivariada | distribucion-normal-multivariada | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Distribución predictiva posterior | distribucion-predictiva-posterior | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| DistributedDataParallel (DDP) | distributed-data-parallel | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Divergencia contrastiva | divergencia-contrastiva | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Divergencia de Jensen-Shannon | divergencia-de-jensen-shannon | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Divergencia KL | divergencia-kl | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Divergencia KL inversa | divergencia-kl-inversa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Diversidad creativa | diversidad-creativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Diversificación ingenua (1/N) | diversificacion-ingenua | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Divide y vencerás | divide-y-venceras | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Dividendo del mentiroso | dividendo-del-mentiroso | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Dividir, aplicar, combinar | split-apply-combine | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| División de tráfico | division-de-trafico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| División temporal | division-temporal | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Divisor de texto | divisor-de-texto | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Divulgación progresiva | divulgacion-progresiva | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Divulgación responsable | divulgacion-responsable | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Django | django | herramienta | activo | básico | falta | pendiente | — | 4 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| DMA (acceso directo a memoria) | dma | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| DMARC | dmarc | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| DNS | dns | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Doble cuantización | doble-cuantizacion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Doble descenso | doble-descenso | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Doble opt-in | doble-opt-in | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Docstring | docstring | concepto | activo | básico | — | pendiente | — | 38 | ampliar, videos |
| Documento completo en el prompt | documento-completo-en-el-prompt | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Documento de alcance | documento-de-alcance | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Documento de requisitos de producto (PRD) | documento-de-requisitos-de-producto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Documento vinculado | documento-vinculado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Documento vivo | documento-vivo | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| DOM | dom | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Dominio de una función | dominio-de-una-funcion | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| DoRA | dora | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Dosis variable | dosis-variable | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Downcasting | downcasting | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| DPO | dpo | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| DQN (deep Q-network) | dqn | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Dr. GRPO | dr-grpo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Dropout | dropout | concepto | activo | básico | — | pendiente | — | 34 | ampliar, videos |
| DSPy | dspy | herramienta | activo | básico | falta | pendiente | — | 7 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Dualidad lagrangiana | dualidad-lagrangiana | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Dueño humano del agente | dueno-humano-del-agente | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Duración media de plano | duracion-media-de-plano | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Dyna-Q | dyna-q | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| E-E-A-T | e-e-a-t | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| E-valor | e-valor | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| EARS | ears | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Easing | easing | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Economía unitaria | economia-unitaria | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ecuación de Bellman | ecuacion-de-bellman | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Ecuación de renderizado | ecuacion-de-renderizado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ecuación de Riccati | ecuacion-de-riccati | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Ecuación diferencial ordinaria | ecuacion-diferencial-ordinaria | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Ecuación en derivadas parciales | ecuacion-en-derivadas-parciales | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Ecuación rígida | ecuacion-rigida | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Ecuaciones normales | ecuaciones-normales | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Ecualización de histograma | ecualizacion-de-histograma | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Edición de conocimiento | edicion-de-conocimiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Edición de contexto | edicion-de-contexto | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Edición en el dominio del gradiente | edicion-en-el-dominio-del-gradiente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Edición episódica | edicion-episodica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Edición no destructiva | edicion-no-destructiva | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Edmonds-Karp | edmonds-karp | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Efecto 9x | efecto-9x | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efecto condicional del tratamiento | efecto-condicional-del-tratamiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efecto de aprendizaje | efecto-de-aprendizaje | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Efecto de diseño | efecto-de-diseno | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Efecto de la asignación | efecto-de-la-asignacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Efecto de red | efecto-de-red | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Efecto de red de datos | efecto-de-red-de-datos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efecto del evaluador | efecto-del-evaluador | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efecto dotación | efecto-dotacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efecto en cascada | efecto-en-cascada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efecto en quienes cumplen | efecto-en-quienes-cumplen | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Efecto látigo | efecto-latigo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Efecto local promedio del tratamiento | efecto-local-promedio-del-tratamiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efecto loto | efecto-loto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efecto mínimo detectable | efecto-minimo-detectable | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Efecto precio-volumen-mezcla | efecto-precio-volumen-mezcla | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Efector final | efector-final | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Efectos de Firefly | efectos-de-firefly | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Efectos de texto generativos | efectos-de-texto-generativos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Efectos fijos | efectos-fijos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Eficiencia de escalado | eficiencia-de-escalado | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Eficiencia de flujo | eficiencia-de-flujo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Eficiencia de navegación de tareas | eficiencia-de-navegacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| einops | einops | herramienta | activo | básico | falta | pendiente | — | 3 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Eje (axis) | eje-numpy | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Eje de tornillo | eje-de-tornillo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Eje truncado | eje-truncado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ejecución de código | ejecucion-de-codigo | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Ejecución desatendida | ejecucion-desatendida | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ejecución durable | ejecucion-durable | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Ejecución empoderada | ejecucion-empoderada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ejecución fuera de orden | ejecucion-fuera-de-orden | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ejecución imperativa | ejecucion-imperativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ejecución paralela de herramientas | ejecucion-paralela-de-herramientas | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Ejecución vectorizada | ejecucion-vectorizada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ejemplo adversarial | ejemplo-adversarial | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Ejemplo mínimo reproducible | ejemplo-minimo-reproducible | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ejes de exploración | ejes-de-exploracion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Elaboración de ideas | elaboracion-de-ideas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Elección de modelo generativo | eleccion-de-modelo-generativo | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Electiva general | electiva-general | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Electrocardiograma | electrocardiograma | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Electroencefalografía (EEG) | electroencefalografia | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Elefante y jinete | elefante-y-jinete | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Elementos secundarios | elementos-secundarios | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Elicitación de métricas | elicitacion-de-metricas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Elicitación de requerimientos | elicitacion-de-requerimientos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Eliminación de código muerto | eliminacion-de-codigo-muerto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Eliminación de variables | eliminacion-de-variables | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Eliminación gaussiana | eliminacion-gaussiana | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Elipsoide de manipulabilidad | elipsoide-de-manipulabilidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| ELT (extraer, cargar, transformar) | elt | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Email de retención | email-de-retencion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Embedding | embedding | concepto | activo | básico | — | 2 | — | 208 | ampliar |
| Embudo de conversión | embudo-de-conversion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Empaquetado de secuencias | empaquetado-de-secuencias | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Emparejamiento bipartito en línea | emparejamiento-bipartito-en-linea | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Emparejamiento de flujo | emparejamiento-de-flujo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Emparejamiento de puntaje | emparejamiento-de-puntaje | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Emparejamiento estable | emparejamiento-estable | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Empresa AI-first | empresa-ai-first | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Empresa aumentada | empresa-aumentada | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Empresa nativa de IA | empresa-nativa-de-ia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Empuje de predicados | empuje-de-predicados | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Encabezado de escena | encabezado-de-escena | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Encabezado retry-after | encabezado-retry-after | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Encadenamiento de herramientas creativas | encadenamiento-de-herramientas | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Encadenamiento de prompts | encadenamiento-de-prompts | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Encadenamiento hacia adelante | encadenamiento-hacia-adelante | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Encadenamiento hacia atrás | encadenamiento-hacia-atras | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Encapsulamiento | encapsulamiento | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Encuadre del problema | encuadre-del-problema | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Encuesta de pulso | encuesta-de-pulso | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Endpoint | endpoint | concepto | activo | básico | — | pendiente | — | 80 | ampliar, videos |
| Endpoint de VPC | endpoint-de-vpc | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Endpoint privado | endpoint-privado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Enfoque sistémico | enfoque-sistemico | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Enjambre de agentes | enjambre-de-agentes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Enlace entrante | backlink | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Enlace mágico | enlace-magico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Enlace wiki | enlace-wiki | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Enlazador | enlazador | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Enmascaramiento de observaciones | enmascaramiento-de-observaciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Enmascaramiento de PII | enmascaramiento-de-pii | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| eNPS | enps | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Enrutador semántico | enrutador-semantico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Enrutamiento | enrutamiento | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Ensamblado de contexto | ensamblado-de-contexto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ensamble profundo | ensamble-profundo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ensamble temporal | ensamble-temporal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Entorno | entorno | concepto | activo | básico | — | 2 | — | 341 | ampliar |
| Entorno creativo | entorno-creativo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Entorno de desarrollo agéntico | entorno-de-desarrollo-agentico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Entorno VICA | entorno-vica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Entorno virtual | entorno-virtual | concepto | activo | básico | — | pendiente | — | 32 | ampliar, videos |
| Entregable | entregable | concepto | activo | básico | — | pendiente | — | 81 | ampliar, videos |
| Entrelazamiento cuántico | entrelazamiento | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Entrenamiento | entrenamiento | concepto | activo | básico | — | 2 | — | 614 | ampliar |
| Entrenamiento adversarial | entrenamiento-adversarial | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Entrenamiento con escenarios mezclados | entrenamiento-con-escenarios-mezclados | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Entrenamiento con lotes grandes | entrenamiento-con-lotes-grandes | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Entrenamiento con precisión mixta | precision-mixta | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Entrenamiento continuo | entrenamiento-continuo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Entrenamiento de carácter | entrenamiento-de-caracter | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Entrenamiento distribuido | entrenamiento-distribuido | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Entrenamiento por liga | entrenamiento-por-liga | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Entrevista estructurada | entrevista-estructurada | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Entrevista semiestructurada | entrevista-semiestructurada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Entropía | entropia | concepto | activo | básico | — | pendiente | — | 53 | ampliar, videos |
| Entropía cruzada | entropia-cruzada | concepto | activo | básico | — | pendiente | — | 81 | ampliar, videos |
| Entropía normalizada | entropia-normalizada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Enum (lista cerrada de valores) | enum | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Enunciado de insight | enunciado-de-insight | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Enunciado formal | enunciado-formal | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Envenenamiento de datos | envenenamiento-de-datos | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Envenenamiento de herramientas | envenenamiento-de-herramientas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Envenenamiento de memoria | envenenamiento-de-memoria | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Envoltorio de LLM | envoltorio-de-llm | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Épica | epica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Época de entrenamiento | epoca-de-entrenamiento | concepto | activo | básico | — | pendiente | — | 103 | ampliar, videos |
| Epoch AI | epoch-ai | empresa | activo | completo | — | pendiente | 2026-12-24 | 2 | videos |
| Epoch Capabilities Index (ECI) | indice-de-capacidades-de-epoch | concepto | activo | completo | — | pendiente | — | 0 | videos |
| Épsilon de máquina | epsilon-de-maquina | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Equilibrio correlacionado | equilibrio-correlacionado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Equilibrio de Hardy-Weinberg | equilibrio-de-hardy-weinberg | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Equilibrio de Nash | equilibrio-de-nash | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Equilibrio de Stackelberg | equilibrio-de-stackelberg | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Equilibrio minimax | equilibrio-minimax | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Equilibrio perfecto en subjuegos | equilibrio-perfecto-en-subjuegos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Equipo de agentes | equipo-de-agentes | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Equipo híbrido (personas y agentes) | equipo-hibrido | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Equivariancia | equivariancia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| ERP | erp | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Error absoluto medio | error-absoluto-medio | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Error compuesto | error-compuesto | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Error de calibración esperado (ECE) | error-de-calibracion-esperado | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Error de estado estacionario | error-de-estado-estacionario | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Error de generalización | error-de-generalizacion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Error de modo común | error-de-modo-comun | concepto | activo | completo | — | pendiente | — | 2 | videos |
| Error de reconstrucción | error-de-reconstruccion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Error de redondeo | error-de-redondeo | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| Error de reproyección | error-de-reproyeccion | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Error de truncamiento | error-de-truncamiento | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Error estándar | error-estandar | concepto | activo | básico | — | pendiente | — | 56 | ampliar, videos |
| Error estándar agrupado | error-estandar-agrupado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Error estándar robusto | error-estandar-robusto | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Error optimista | error-optimista | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Error por uno | error-por-uno | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Errores de tipo I y II | error-de-tipo-i | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Escala de usabilidad del sistema (SUS) | escala-sus | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Escala Likert | escala-likert | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Escala ordinal | escala-ordinal | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Escalada de privilegios | escalada-de-privilegios | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Escalado creativo | escalado-creativo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Escalado de campañas | escalado-de-campanas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Escalado de Platt | escalado-de-platt | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Escalado de temperatura | escalado-de-temperatura | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Escalado de variables | escalado-de-variables | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Escalado generativo | escalado-generativo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Escalado min-max | escalado-min-max | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Escalado robusto | escalado-robusto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Escalamiento a una persona | escalamiento-a-una-persona | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Escalera causal de Pearl | escalera-causal-de-pearl | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Escalera de abstracción | escalera-de-abstraccion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Escaleta | escaleta | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Escaneo de secretos | escaneo-de-secretos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Escena de planificación | escena-de-planificacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Escritura atómica | escritura-atomica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Escudo de seguridad | escudo-de-seguridad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Esfera de Bloch | esfera-de-bloch | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Espacio de acciones latente | espacio-de-acciones-latente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Espacio de color HSV | espacio-de-color-hsv | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Espacio de configuraciones | espacio-de-configuraciones | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Espacio de estados | espacio-de-estados | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Espacio de Hilbert | espacio-de-hilbert | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Espacio de trabajo de ROS | espacio-de-trabajo-de-ros | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Espacio de trabajo del agente | espacio-de-trabajo-del-agente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Espacio de versiones | espacio-de-versiones | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Espacio latente | espacio-latente | concepto | activo | básico | — | pendiente | — | 41 | ampliar, videos |
| Espacio métrico | espacio-metrico | concepto | activo | básico | — | 2 | — | 275 | ampliar |
| Espacio muestral | espacio-muestral | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Espacio nulo | espacio-nulo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Espacio para el texto | espacio-para-el-texto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Espacio vectorial | espacio-vectorial | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Espacio-escala | espacio-escala | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Especificación | especificacion | concepto | activo | básico | — | pendiente | — | 153 | ampliar, videos |
| Especificación de funcionalidad | especificacion-de-funcionalidad | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Espectrograma | espectrograma | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Espera exponencial (exponential backoff) | espera-exponencial | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Esperanza condicional | esperanza-condicional | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Esqueleto andante | esqueleto-andante | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Esquema BIO | esquema-bio | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Esquema copo de nieve | esquema-copo-de-nieve | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Esquema de base de datos | esquema-de-base-de-datos | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Esquema estrella | esquema-estrella | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Estabilización de video | estabilizacion-de-video | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Estacionalidad | estacionalidad | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Estacionariedad | estacionariedad | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Estadístico KS | estadistico-ks | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Estadístico suficiente | estadistico-suficiente | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Estado absorbente | estado-absorbente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estado de creencia | estado-de-creencia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Estado de enlace | estado-de-enlace | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Estado del arte | estado-del-arte | concepto | activo | básico | — | pendiente | — | 42 | ampliar, videos |
| Estado oculto | estado-oculto | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Estado por niveles | estado-por-niveles | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estados del optimizador | estados-del-optimizador | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Estandarización | estandarizacion | concepto | activo | básico | — | pendiente | — | 58 | ampliar, videos |
| Estandarizar el stack | estandarizar-el-stack | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estatus de estreno | estatus-de-estreno | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estéreo fotométrico | estereo-fotometrico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estilo arquitectónico | estilo-arquitectonico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Estilo cognitivo | estilo-cognitivo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Estilo de citas | estilo-de-citas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Estimación contrastiva de ruido (NCE) | estimacion-contrastiva-de-ruido | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Estimación de densidad por núcleo | estimacion-de-densidad-kernel | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Estimación de pose | estimacion-de-pose | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Estimación PERT | estimacion-pert | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Estimador | estimador | concepto | activo | básico | — | pendiente | — | 99 | ampliar, videos |
| Estocástico | estocastico | concepto | activo | básico | — | pendiente | — | 153 | ampliar, videos |
| Estrategia de salida al mercado | estrategia-de-salida-al-mercado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Estrategia del océano azul | estrategia-del-oceano-azul | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estrategia simple de referencia | estrategia-simple-de-referencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Estrategia transnacional | estrategia-transnacional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estrategias genéricas de Porter | estrategias-genericas-de-porter | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Estratificación | estratificacion | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Estratificación de riesgo | estratificacion-de-riesgo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estratos de instrucciones | estratos-de-instrucciones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Estrella de Kleene | estrella-de-kleene | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estructura a partir del movimiento (SfM) | structure-from-motion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Estructura algebraica | estructura-algebraica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Estructura condicional | estructura-condicional | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Estructura de datos | estructura-de-datos | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Estructura de desglose del trabajo (EDT) | estructura-de-desglose-del-trabajo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Estructura de Kripke | estructura-de-kripke | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Estructura en tres actos | estructura-en-tres-actos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Estructura matricial | estructura-matricial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estudio con usuarios | estudio-con-usuarios | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Estudio de caso | estudio-de-caso | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Estudio de casos y controles | estudio-de-casos-y-controles | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Estudio longitudinal | estudio-longitudinal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Etalonaje | etalonaje | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Etiqueta sustituta | etiqueta-sustituta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Etiqueta title | etiqueta-title | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Etiquetado de contenido sintético | etiquetado-de-contenido-sintetico | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Etiquetado de datos | etiquetado-de-datos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Etiquetado gramatical (POS) | etiquetado-gramatical | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Etiquetas XML en prompts | etiquetas-xml | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| ETL (extraer, transformar, cargar) | etl | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Eval (evaluación de un sistema de IA) | eval | concepto | activo | básico | — | pendiente | — | 108 | ampliar, videos |
| Eval de regresión | eval-de-regresion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Evaluación a ciegas | evaluacion-a-ciegas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Evaluación basada en ejecución | evaluacion-basada-en-ejecucion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Evaluación binaria | evaluacion-binaria | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Evaluación de capacidad | eval-de-capacidad | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Evaluación de consistencia cruzada | evaluacion-de-consistencia-cruzada | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Evaluación de impacto algorítmico | evaluacion-de-impacto-algoritmico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Evaluación de seguridad | evaluacion-de-seguridad | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Evaluación fuera de línea | evaluacion-fuera-de-linea | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Evaluación heurística | evaluacion-heuristica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Evaluación multiturno | evaluacion-multiturno | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Evaluación perezosa | evaluacion-perezosa | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Evaluación por componentes | evaluacion-por-componentes | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Evaluación por pares | evaluacion-por-pares | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Evaluación puntual | evaluacion-puntual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Evaluador de selección de herramientas | evaluador-de-seleccion-de-herramientas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Evaluador independiente integrado | evaluador-independiente | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Evaluador por código | evaluador-por-codigo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Evaluador-optimizador | evaluador-optimizador | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Event sourcing | event-sourcing | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Evento clave | evento-clave | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Eventos enviados por el servidor (SSE) | eventos-enviados-por-el-servidor | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Evolución abierta | evolucion-abierta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Exactitud (accuracy) | exactitud | concepto | activo | básico | — | 2 | — | 265 | ampliar |
| Exactitud balanceada | exactitud-balanceada | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Exactitud por ejecución | exactitud-por-ejecucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Examen de calificación | examen-de-calificacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Examen de exención | examen-de-exencion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Excepción | excepcion | concepto | activo | básico | — | pendiente | — | 162 | ampliar, videos |
| Excepción personalizada | excepcion-personalizada | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Exclusión mutua | exclusion-mutua | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| ExecPlan (PLANS.md) | execplan | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Exfiltración de datos | exfiltracion-de-datos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Exfiltración de modelos | exfiltracion-de-modelos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| EXP3 | exp3 | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Expandir un nodo | expandir-nodo | concepto | activo | básico | — | pendiente | — | 72 | ampliar, videos |
| Expansión del alcance | expansion-del-alcance | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Expansión generativa | expansion-generativa | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Expectimax | expectimax | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Experiencia de desarrollador (DX) | experiencia-de-desarrollador | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Experiencia de empatía | experiencia-de-empatia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Experiencia de usuario (UX) | experiencia-de-usuario | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Experiencia del empleado | experiencia-del-empleado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Experto de acciones | experto-de-acciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Experto del dominio | experto-del-dominio | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Expertos compartidos | expertos-compartidos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Expertos de grano fino | expertos-de-grano-fino | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Explicabilidad | explicabilidad | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Explicar por otra causa | explicar-por-otra-causa | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Exploit | exploit | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Exploración segura | exploracion-segura | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Exploración y explotación | exploracion-explotacion | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Explorar barato, terminar con calidad | explorar-barato-terminar-con-calidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Explosión combinatoria | explosion-combinatoria | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Explosión de inteligencia de software | explosion-de-inteligencia-de-software | concepto | activo | básico | — | 2 | — | 2 | ampliar |
| Explotabilidad | explotabilidad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Expresión de n8n | expresion-de-n8n | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Expresión de tabla común (CTE) | expresion-de-tabla-comun | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Expresión diferencial | expresion-diferencial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Expresión lambda | expresion-lambda | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Expresión regular | expresion-regular | concepto | activo | básico | — | pendiente | — | 63 | ampliar, videos |
| Extensión de CLI | extension-de-cli | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Extensión de video | extension-de-video | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Extracción de información | extraccion-de-informacion | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Extracción de modelos | extraccion-de-modelos | concepto | activo | básico | — | 2 | — | 2 | ampliar |
| Extracción de relaciones | extraccion-de-relaciones | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Extracción del contenido principal | extraccion-del-contenido-principal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Extractor de características | extractor-de-caracteristicas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Extranjerización | extranjerizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Extrapolación | extrapolacion | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| f-string | f-string | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| F1 macro | f1-macro | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Fábrica de IA | fabrica-de-ia | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Fabricación aditiva | fabricacion-aditiva | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Facetas (small multiples) | facetado | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| FACS | facs | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Factor c | factor-c | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Factor de amortiguamiento | factor-de-amortiguamiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Factor de capacidad | factor-de-capacidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Factor de carga | factor-de-carga | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Factor de descuento | factor-de-descuento | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Factor de mentira | factor-de-mentira | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Factor de ramificación | factor-ramificacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Factor local de atipicidad (LOF) | factor-local-de-atipicidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Factorización de matrices | factorizacion-de-matrices | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Factorización de matrices no negativas (NMF) | nmf | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Factorización QR | factorizacion-qr | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Factura electrónica | factura-electronica | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Fairwashing | fairwashing | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| FAISS | faiss | herramienta | activo | básico | falta | pendiente | — | 12 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Falacia de la tasa base | falacia-de-la-tasa-base | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Falla de especificación | falla-de-especificacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Falla de generalización | falla-de-generalizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fallback (respaldo entre modelos) | fallback | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Fallo de página | fallo-de-pagina | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Falsabilidad | falsabilidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Falseo de alineación | falseo-de-alineacion | concepto | activo | básico | — | 2 | — | 1 | ampliar |
| Falso amigo | falso-amigo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| FastAPI | fastapi | herramienta | activo | básico | falta | pendiente | — | 34 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| FastMCP | fastmcp | herramienta | activo | básico | falta | pendiente | — | 4 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| fastText | fasttext | herramienta | activo | básico | falta | pendiente | — | 4 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Fatiga creativa | fatiga-creativa | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Fatiga de aprobación | fatiga-de-aprobacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Feature flag | feature-flag | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Feature Store | feature-store | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Fecha de corte de conocimiento | fecha-de-corte-de-conocimiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Federación de identidad | federacion-de-identidad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fee por entregable | fee-por-entregable | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fenómeno de Gibbs | fenomeno-de-gibbs | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Fenómeno de Runge | fenomeno-de-runge | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fertilidad del tokenizador | fertilidad-del-tokenizador | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ficha de generación | ficha-de-generacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ficha de personaje | ficha-de-personaje | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Ficha de producto | ficha-de-producto | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Fictitious play | fictitious-play | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fideicomiso de Beneficio a Largo Plazo | fideicomiso-de-beneficio-a-largo-plazo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fidelidad (faithfulness) | fidelidad | concepto | activo | básico | — | pendiente | — | 56 | ampliar, videos |
| Figure AI | figure-ai | empresa | activo | completo | — | pendiente | 2026-12-24 | 1 | videos |
| Fijación creativa | fijacion-creativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fijación funcional | fijacion-funcional | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fijar versiones | fijar-versiones | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Files API | files-api | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Filtrado colaborativo | filtrado-colaborativo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Filtrado de datos | filtrado-de-datos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Filtrado por dificultad | filtrado-por-dificultad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Filtro adaptativo | filtro-adaptativo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Filtro bayesiano | filtro-bayesiano | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Filtro de Bloom | filtro-de-bloom | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Filtro de Kalman | filtro-de-kalman | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Filtro de Kalman extendido | filtro-de-kalman-extendido | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Filtro de Kalman unscented | filtro-de-kalman-unscented | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Filtro de mediana | filtro-de-mediana | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Filtro de partículas | filtro-de-particulas | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Filtro de Wiener | filtro-de-wiener | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Filtro FIR | filtro-fir | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Filtro gaussiano | filtro-gaussiano | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Filtro IIR | filtro-iir | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Filtro por metadatos | filtro-por-metadatos | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Filtros de calidad de Gopher | filtros-de-calidad-gopher | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Filtros de seguridad | filtros-de-seguridad | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Financial Conduct Authority (FCA) | fca | empresa | activo | básico | — | pendiente | 2027-01-01 | 1 | ampliar, videos |
| Firefly Boards | firefly-boards | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Firefly para celular | firefly-para-celular | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Firma de calor | firma-de-calor | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Firma de DSPy | firma-dspy | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Firma de pensamiento | firma-de-pensamiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Firma digital | firma-digital | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Firma espectral | firma-espectral | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| fixture de prueba | fixture-de-prueba | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| FlashAttention | flashattention | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Flip-flop | flip-flop | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| FLOPs (cómputo de entrenamiento) | flops | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Fluidez con IA | fluidez-ia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Flujo (workflow) | flujo | concepto | activo | básico | — | 2 | — | 488 | ampliar |
| Flujo de documentos con agentes | flujo-de-documentos-con-agentes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Flujo de errores | flujo-de-errores | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Flujo de escena | flujo-de-escena | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Flujo de escritorio | flujo-de-escritorio | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Flujo de fondos descontado | flujo-de-fondos-descontado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Flujo de memoria | flujo-de-memoria | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Flujo del gradiente | flujo-del-gradiente | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Flujo normalizante | flujo-normalizante | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Flujo óptico | flujo-optico | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Flujo pull | flujo-pull | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Flujo push | flujo-push | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| FoFBench | fofbench | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Fork | fork | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Forma a partir del sombreado | forma-a-partir-del-sombreado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Forma cuadrática | forma-cuadratica | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Forma normal de Boyce-Codd (FNBC) | forma-normal-de-boyce-codd | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Forma normal de Chomsky | forma-normal-de-chomsky | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Formación de palabras | formacion-de-palabras | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Formante | formante | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Formateador de código | formateador-de-codigo | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Formato CSR | formato-csr | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Formato largo | formato-largo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Formato WARC | formato-warc | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Fórmula AIDA | formula-aida | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fórmula de Erlang C | formula-de-erlang-c | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fórmula de Grübler | formula-de-grubler | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fórmula de Trotter | formula-de-trotter | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fórmula del haversine | formula-del-haversine | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Formulario de presentación | formulario-de-presentacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Forward Deployed Engineer (FDE) | forward-deployed-engineer | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Forzado del maestro | forzado-del-maestro | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Foso competitivo | foso-competitivo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Foso de datos | foso-de-datos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Foso de IA | foso-de-ia | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Foto de memoria | snapshot-de-memoria | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Foto de producto (packshot) | packshot | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Fotograma clave | fotograma-clave | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Fountain (formato de guion) | formato-fountain | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| FPGA | fpga | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fracaso rápido inteligente | fracaso-rapido-inteligente | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Fractura de Voronoi | fractura-de-voronoi | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fragmentación de acciones | fragmentacion-de-acciones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fragmentación de memoria | fragmentacion-de-memoria | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fragmentación horizontal | fragmentacion-horizontal | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Framework de agentes | framework-de-agentes | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Framework de deep learning | framework-de-deep-learning | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Frase memorable | frase-memorable | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Frecuencia fundamental | frecuencia-fundamental | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Frecuencia publicitaria | frecuencia-publicitaria | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Frecuencia relativa | frecuencia-relativa | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Frontera | frontera | concepto | activo | básico | — | pendiente | — | 104 | ampliar, videos |
| Frontera de decisión | frontera-de-decision | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Frontera de Pareto | frontera-de-pareto | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Frontera tecnológica irregular | frontera-tecnologica-irregular | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Frontmatter | frontmatter | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| FSDP (Fully Sharded Data Parallel) | fsdp | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Fuga de datos | fuga-de-datos | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Fuga de memoria | fuga-de-memoria | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fuga del objetivo | fuga-del-objetivo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fuga por grupos | fuga-por-grupos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fulfillment | fulfillment | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Función continua | funcion-continua | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Función convexa | funcion-convexa | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Función de activación | funcion-de-activacion | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Función de agregación | funcion-de-agregacion | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Función de aptitud | funcion-de-aptitud | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Función de aptitud de arquitectura | funcion-de-aptitud-de-arquitectura | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Función de collate | funcion-de-collate | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Función de costo | funcion-de-costo | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Función de densidad | funcion-de-densidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Función de distorsión | funcion-de-distorsion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Función de distribución acumulada (CDF) | funcion-de-distribucion-acumulada | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Función de evaluación | funcion-de-evaluacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Función de Lyapunov | funcion-de-lyapunov | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Función de masa de probabilidad (PMF) | funcion-de-masa-de-probabilidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Función de orden superior | funcion-de-orden-superior | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Función de partición | funcion-de-particion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Función de pertenencia | funcion-de-pertenencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Función de recompensa | funcion-de-recompensa | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Función de riesgo | funcion-de-riesgo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Función de utilidad | funcion-de-utilidad | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Función de valor | funcion-de-valor | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Función de ventaja | funcion-de-ventaja | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Función de ventana | funcion-de-ventana | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Función generatriz | funcion-generatriz | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Función iteradora | funcion-iteradora | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Función lipschitziana | funcion-lipschitziana | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Función prefijo | funcion-prefijo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Función premium | funcion-premium | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Función pura | funcion-pura | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Función sigmoide | funcion-sigmoide | concepto | activo | básico | — | pendiente | — | 44 | ampliar, videos |
| Función submodular | funcion-submodular | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Funciones centrales del marketing | funciones-centrales-del-marketing | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Funciones de Propp | funciones-de-propp | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| FunctionTransformer | function-transformer | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Fundamentación en fuentes (grounding) | fundamentacion-en-fuentes | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Fusión de adaptadores | fusion-de-adaptadores | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Fusión de kernels | fusion-de-kernels | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Fusión de rangos recíprocos (RRF) | fusion-de-rangos-reciprocos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fusión de sensores | fusion-de-sensores | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Fusión por puntaje relativo | fusion-por-puntaje-relativo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Fusión por rango recíproco (RRF) | fusion-por-rango-reciproco | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Fusión tardía | fusion-tardia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Fusión temprana | fusion-temprana | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| G-code | g-code | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| GAIA | gaia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ganadería de precisión | ganaderia-de-precision | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ganancia de información | ganancia-de-informacion | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Ganancia de Kalman | ganancia-de-kalman | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Ganancia FOIL | ganancia-foil | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ganancia rápida | ganancia-rapida | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Gated DeltaNet | gated-deltanet | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Gateway de IA | gateway-de-ia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Gaussian splatting | gaussian-splatting | concepto | activo | básico | — | 2 | — | 5 | ampliar |
| Gazebo | gazebo | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Gem | gem | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Gemelo digital | gemelo-digital | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Gemelo malvado | gemelo-malvado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Gemelo vocal | gemelo-vocal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Gemini | gemini | modelo | activo | completo | — | 2 | 2026-12-18 | 111 | nada |
| Gemini Enterprise Agent Platform | gemini-enterprise-agent-platform | herramienta | activo | básico | falta | pendiente | — | 15 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Gemini Helium | gemini-helium | modelo | activo | completo | — | pendiente | 2026-12-21 | 0 | videos |
| Gemini Live | gemini-live | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Gemini Titanium | gemini-titanium | modelo | activo | completo | — | pendiente | 2026-12-23 | 1 | videos |
| GEMINI.md | gemini-md | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Generación jerárquica de guiones | generacion-jerarquica-de-guiones | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Generación multiplano | generacion-multiplano | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Generalización de débil a fuerte | debil-a-fuerte | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Generalización de herramientas | generalizacion-de-herramientas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Generalización errónea de objetivos | generalizacion-erronea-de-objetivos | concepto | activo | completo | — | 2 | — | 2 | nada |
| Genéricos | genericos | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| GEO | geo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| GeoJSON | geojson | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Geometría epipolar | geometria-epipolar | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| GEPA | gepa | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Gestión de la continuidad del negocio (BCM) | gestion-de-la-continuidad-del-negocio | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Gestión de la experiencia del cliente | gestion-de-la-experiencia-del-cliente | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Gestión de procesos de negocio (BPM) | gestion-de-procesos-de-negocio | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Gestión del cambio | gestion-del-cambio | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Gestión del riesgo de modelos | gestion-del-riesgo-de-modelos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Gestor de buffer | gestor-de-buffer | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Gestor de referencias | gestor-de-referencias | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| GGUF | gguf | concepto | activo | completo | — | 2 | — | 0 | nada |
| Git | git | herramienta | activo | básico | falta | pendiente | — | 120 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| git revert | git-revert | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| GitHub Actions | github-actions | herramienta | activo | básico | falta | pendiente | — | 19 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| GitHub Pages | github-pages | herramienta | activo | básico | falta | pendiente | — | 8 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| GitHub Spec Kit | github-spec-kit | herramienta | activo | básico | falta | pendiente | — | 17 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Given-When-Then | given-when-then | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| GloVe | glove | modelo | activo | básico | — | pendiente | — | 5 | ampliar, fecha de revisión, videos |
| GMapping | gmapping | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Gobernanza de agentes | gobernanza-de-agentes | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Gobernanza de IA | gobernanza-de-ia | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Gobierno de datos | gobierno-de-datos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Golden set (conjunto dorado) | golden-set | concepto | activo | básico | — | pendiente | — | 53 | ampliar, videos |
| Golpe musical | golpe-musical | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Goodput | goodput | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Google Colab | google-colab | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Google DeepMind | google-deepmind | empresa | activo | completo | — | 2 | 2026-12-18 | 37 | nada |
| Google Trends | google-trends | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Gorilla | gorilla | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| GPipe | gpipe | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| GPT | gpt | modelo | activo | completo | — | 2 | 2026-12-18 | 197 | nada |
| GPT personalizado | gpt-personalizado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| GPT-6.2 Cyber | gpt-6-2-cyber | modelo | activo | completo | — | pendiente | 2026-12-23 | 1 | videos |
| GPT-Ada | gpt-ada | modelo | activo | completo | — | pendiente | 2026-12-22 | 3 | videos |
| GPTQ | gptq | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| GPU | gpu | concepto | activo | básico | — | 2 | — | 218 | ampliar |
| Gradiente | gradiente | concepto | activo | básico | — | 2 | — | 215 | ampliar |
| Gradiente conjugado | gradiente-conjugado | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Gradiente de política | gradiente-de-politica | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Gradientes integrados | gradientes-integrados | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Gradio | gradio | herramienta | activo | básico | falta | pendiente | — | 4 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Grado de autonomía | grado-de-autonomia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Grado de un vértice | grado-de-un-vertice | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Grados de libertad | grados-de-libertad | concepto | activo | básico | — | pendiente | — | 54 | ampliar, videos |
| Gráfico burndown | grafico-burndown | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Gráfico de cascada | grafico-de-cascada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Gráfico de mosaico | grafico-de-mosaico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Gráfico de violín | grafico-de-violin | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Gráfico vectorial | grafico-vectorial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Grafo | grafo | concepto | activo | básico | — | 2 | — | 193 | ampliar |
| Grafo acíclico dirigido (DAG) | dag | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Grafo de cómputo | grafo-de-computo | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Grafo de conocimiento | grafo-de-conocimiento | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Grafo de dependencias | grafo-de-dependencias-de-negocio | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Grafo de factores | grafo-de-factores | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Grafo de restricciones | grafo-de-restricciones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Grafo de tareas | grafo-de-tareas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Grafo estático | grafo-estatico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Gramática categorial combinatoria | gramatica-categorial-combinatoria | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Gramática libre de contexto | gramatica-libre-de-contexto | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Gramática libre de contexto probabilística | gramatica-libre-de-contexto-probabilistica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Gran idea | gran-idea | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Granularidad | granularidad | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| GraphRAG | graphrag | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Greenfield | greenfield | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Grilla de bloques | grilla-cuda | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Grilla de ocupación | grilla-de-ocupacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Grok | grok | modelo | activo | básico | — | 2 | 2026-12-31 | 13 | ampliar |
| Grounding (anclaje en fuentes) | grounding | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Grounding contextual | grounding-contextual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| GRPO | grpo | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| GRU | gru | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Grupo (álgebra) | grupo-algebraico | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Grupo de control | grupo-de-control | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Grupo de filas | grupo-de-filas | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Grupo de recursos | grupo-de-recursos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Grupo holdout | grupo-holdout | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Grupo nominal | grupo-nominal | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Guarda de calidad | guarda-de-calidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Guardrail (baranda de seguridad) | guardrail | concepto | activo | básico | — | pendiente | — | 57 | ampliar, videos |
| Guía de entrevista | guia-de-entrevista | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Guía de fotografía de marca | guia-de-fotografia-de-marca | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Guía de inicio rápido | guia-de-inicio-rapido | concepto | activo | básico | — | pendiente | — | 45 | ampliar, videos |
| Guía por imagen | guia-por-imagen | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Guía sin clasificador | guia-sin-clasificador | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Guion AV | guion-av | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Guion spec | guion-spec | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Gusano informático | gusano-informatico | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Habilidad transferible | habilidad-transferible | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Hack de verificador | hack-de-verificador | concepto | activo | completo | — | pendiente | — | 2 | videos |
| Hackeo de recompensa | hackeo-de-recompensa | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Half-duplex | half-duplex | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Handshake de cuatro vías | handshake-de-cuatro-vias | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Harbor | harbor-framework | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Harmonize | harmonize | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Harness mínimo | harness-minimo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| HARS (búsqueda autorregresiva jerárquica) | hars | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hash join | hash-join | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Hash perceptual | hash-perceptual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hash rodante | hash-rodante | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hashing consistente | hashing-consistente | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Hashing sensible a la localidad | hashing-sensible-a-la-localidad | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| HDBSCAN | hdbscan | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Hecho semiaditivo | hecho-semiaditivo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hedging (atenuación) | hedging | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Herencia | herencia | concepto | activo | básico | — | pendiente | — | 104 | ampliar, videos |
| Herramienta alojada | herramienta-alojada | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Herramienta alucinada | herramienta-alucinada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Herramienta bash | herramienta-bash | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Herramienta con esquema de Anthropic | herramienta-con-esquema-de-anthropic | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Herramienta de editor de texto | herramienta-editor-de-texto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Herramienta de servidor | herramienta-de-servidor | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Herramienta del cliente | herramienta-del-cliente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Herramienta por lotes | herramienta-por-lotes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Herramientas preaprobadas | herramientas-preaprobadas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Heterocedasticidad condicional | heterocedasticidad-condicional | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Heurística | heuristica | concepto | activo | básico | — | pendiente | — | 84 | ampliar, videos |
| Heurística admisible | heuristica-admisible | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Heurística consistente | heuristica-consistente | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Heurísticas de Nielsen | heuristicas-de-nielsen | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| HIL-SERL | hil-serl | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Hill climbing (ascenso de colinas) | hill-climbing | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Hilo de ejecución | hilo-de-ejecucion | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Hiperautomatización | hiperautomatizacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Hiperconectividad | hiperconectividad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Hiperparámetro | hiperparametro | concepto | activo | básico | — | pendiente | — | 118 | ampliar, videos |
| Hiperplano | hiperplano | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Hipótesis auxiliar | hipotesis-auxiliar | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hipótesis de Riemann | hipotesis-de-riemann | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Hipótesis distribucional | hipotesis-distribucional | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Hipótesis nula | hipotesis-nula | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Histograma | histograma | concepto | activo | básico | — | pendiente | — | 49 | ampliar, videos |
| Histograma de gradientes orientados (HOG) | histograma-de-gradientes-orientados | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Histograma de una imagen | histograma-de-imagen | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Historia de usuario | historia-de-usuario | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Historial de conversación | historial-de-conversacion | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Historial de generaciones | historial-de-generaciones | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| HiveQL | hiveql | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| HMAC | hmac | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| HNSW | hnsw | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Hoja de concepto | hoja-de-concepto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hoja de datos del dataset | hoja-de-datos-del-dataset | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hoja de ruta | hoja-de-ruta | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Hoja de spotting | hoja-de-spotting | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hold rate | hold-rate | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Holgura complementaria | holgura-complementaria | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Holgura de una tarea | holgura-de-una-tarea | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Hombrecitos inteligentes | hombrecitos-inteligentes | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Homocedasticidad | homocedasticidad | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Homogeneización creativa | homogeneizacion-creativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Homogeneización cultural | homogeneizacion-cultural | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Homografía | homografia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Homología persistente | homologia-persistente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Homomorfismo de grupos | homomorfismo-de-grupos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Hook (guarda) | hook | concepto | activo | básico | — | pendiente | — | 67 | ampliar, videos |
| Hook de video | hook-de-video | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Hook rate | hook-rate | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Horizonte temporal de tareas | horizonte-temporal-de-tareas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Host MCP | host-mcp | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| hreflang | hreflang | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| HTTP | http | concepto | activo | básico | — | pendiente | — | 114 | ampliar, videos |
| Huella de carbono | huella-de-carbono | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Huella de configuración | huella-de-configuracion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Huella de inferencia | huella-de-inferencia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Huella de pedido | huella-de-pedido | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Huella de voz | huella-de-voz | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Huella digital del contenido | huella-digital-del-contenido | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Huella digital del dispositivo | huella-digital-del-dispositivo | concepto | activo | básico | — | 2 | — | 0 | ampliar |
| Hugging Face | hugging-face | herramienta | activo | básico | falta | pendiente | — | 71 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| HumanEval | humaneval | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Humano en el circuito | humano-en-el-circuito | concepto | activo | básico | — | pendiente | — | 90 | ampliar, videos |
| Humano sobre el circuito | humano-sobre-el-circuito | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Hy World (Tencent) | hy-world | modelo | activo | básico | — | 2 | 2026-12-28 | 1 | ampliar |
| HyDE (embeddings de documentos hipotéticos) | hyde | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| I de Moran | i-de-moran | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| I+D automatizada | id-automatizada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| IA asegurada | ia-asegurada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| IA constitucional | ia-constitucional | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| IA cooperativa | ia-cooperativa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| IA en el borde | ia-en-el-borde | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| IA en la sombra | ia-en-la-sombra | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| IA estrecha | ia-estrecha | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| IA generativa | modelo-generativo | concepto | activo | básico | — | 2 | — | 234 | ampliar |
| IA híbrida | ia-hibrida | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| IA neurosimbólica | ia-neurosimbolica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| IA responsable | ia-responsable | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| IA simbólica | ia-simbolica | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| ICP (punto más cercano iterativo) | iterative-closest-point | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| ID de modelo | id-de-modelo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Idempotencia | idempotencia | concepto | activo | básico | — | pendiente | — | 44 | ampliar, videos |
| Identidad administrada | identidad-administrada | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Identidad de marca | identidad-de-marca | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Identidad de Parseval | identidad-de-parseval | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Identidad sonora | identidad-sonora | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Identificación cruzada | identificacion-cruzada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Identificación de idioma | identificacion-de-idioma | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Identificación de sistemas | identificacion-de-sistemas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Igualdad de oportunidades | igualdad-de-oportunidades | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Iluminación basada en imagen | iluminacion-basada-en-imagen | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Imagen a video | imagen-a-video | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Imagen de contenedor | imagen-de-contenedor | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Imagen inicial y final | imagen-inicial-y-final | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Imagen madre | imagen-madre | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Imagen raster | imagen-raster | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| ImageNet | imagenet | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Imaginación con responsabilidad | imaginacion-con-responsabilidad | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Imaginación latente | imaginacion-latente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Impacto dispar | impacto-dispar | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Implicación material | implicacion-material | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Importación en CLAUDE.md | importacion-en-claude-md | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Importancia por permutación | importancia-por-permutacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Impuesto de alineación | impuesto-de-alineacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Impureza de Gini | impureza-de-gini | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Imputación de faltantes | imputacion-de-faltantes | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Incertidumbre aleatoria | incertidumbre-aleatoria | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Incertidumbre epistémica | incertidumbre-epistemica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Incrementalidad | incrementalidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Incubación creativa | incubacion-creativa | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Indagación contextual | indagacion-contextual | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Indemnidad | indemnidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Indemnización de propiedad intelectual | indemnizacion-de-propiedad-intelectual | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Indentación | indentacion | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Independencia condicional | independencia-condicional | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Independencia lineal | independencia-lineal | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Indexación | indexacion | concepto | activo | básico | — | pendiente | — | 58 | ampliar, videos |
| Indexación booleana | indexacion-booleana | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| indexación incremental | indexacion-incremental | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| indexador | indexador-de-busqueda | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Indicador clave de desempeño (KPI) | kpi | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Indicador de faltante | indicador-de-faltante | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Indicador de formato XML | indicador-de-formato-xml | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Indicador de manipulación | indicador-de-manipulacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Índice bitmap | indice-bitmap | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Índice de agua NDWI | indice-de-agua-ndwi | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Índice de base de datos | indice-de-base-de-datos | concepto | activo | básico | — | 2 | — | 252 | ampliar |
| Índice de estabilidad de la población | indice-de-estabilidad-de-la-poblacion | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Índice de estabilidad poblacional | indice-de-estabilidad-poblacional | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Índice de Jaccard | indice-de-jaccard | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Índice de Laspeyres | indice-de-laspeyres | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Índice de pandas | indice-pandas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Índice de Rand ajustado | indice-de-rand-ajustado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Índice estacional | indice-estacional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Índice invertido | indice-invertido | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Índice plano | indice-plano | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Indistinguibilidad ante texto elegido | indistinguibilidad-ante-texto-elegido | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inducción hacia atrás | induccion-hacia-atras | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Inducción matemática | induccion-matematica | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Industria 4.0 | industria-4-0 | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Inercia (k-means) | inercia-kmeans | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Inercia psicológica | inercia-psicologica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Inercia reflejada | inercia-reflejada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inferencia | inferencia | concepto | activo | básico | — | 2 | — | 202 | ampliar |
| Inferencia asíncrona | inferencia-asincrona | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Inferencia bayesiana | inferencia-bayesiana | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Inferencia de intención | inferencia-de-intencion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Inferencia de pertenencia | inferencia-de-pertenencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inferencia en lenguaje natural (NLI) | inferencia-en-lenguaje-natural | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inferencia entre regiones | inferencia-entre-regiones | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Inferencia lógica | inferencia-logica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inferencia optimizada para latencia | inferencia-optimizada-para-latencia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Inferencia por aleatorización | inferencia-por-aleatorizacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inferencia por enumeración | inferencia-por-enumeracion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inferencia potenciada por predicción | inferencia-potenciada-por-prediccion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Inferencia probabilística | inferencia-probabilistica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Inferencia variacional | inferencia-variacional | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Influencer virtual | influencer-virtual | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| InfoNCE | infonce | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Información de Fisher | informacion-de-fisher | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Información imperfecta | informacion-imperfecta | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Información mutua | informacion-mutua | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Informe de reflexión | informe-de-reflexion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| infoType | infotype | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ingeniería de características | ingenieria-de-caracteristicas | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Ingeniería de contexto | ingenieria-de-contexto | concepto | activo | básico | — | pendiente | — | 32 | ampliar, videos |
| Ingeniería de datos | ingenieria-de-datos | concepto | activo | básico | — | pendiente | — | 45 | ampliar, videos |
| Ingeniería de entornos | ingenieria-de-entornos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ingeniería de IA (AI engineering) | ingenieria-de-ia | concepto | activo | básico | — | 2 | — | 206 | ampliar |
| Ingeniería de prompts | ingenieria-de-prompts | concepto | activo | básico | — | pendiente | — | 85 | ampliar, videos |
| Ingeniería de requerimientos | ingenieria-de-requerimientos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Ingeniería del arnés | ingenieria-del-arnes | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Ingeniería del conocimiento | ingenieria-del-conocimiento | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ingeniero de machine learning (ML Engineer) | ingeniero-de-ml | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Ingesta de documentos | ingesta-de-documentos | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Inicialización de pesos | inicializacion-de-pesos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Iniciativa mixta | iniciativa-mixta | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inmersión | inmersion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Inmutabilidad | inmutabilidad | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Innovación abierta | innovacion-abierta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Innovación como imperativo moral | imperativo-moral-de-la-innovacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Innovación de proceso de negocio | innovacion-de-proceso-de-negocio | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Innovación de sostenimiento | innovacion-de-sostenimiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Innovación descentralizada | innovacion-descentralizada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Innovación disruptiva | innovacion-disruptiva | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Innovación incremental | innovacion-incremental | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Innovación radical | innovacion-radical | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Innovación recombinante | innovacion-recombinante | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Inpainting | inpainting | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Insight de negocio | insight-de-negocio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Insight de usuario | insight-de-usuario | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Insight del consumidor | insight-del-consumidor | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Insight único | insight-unico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Inspección del entorno | inspeccion-del-entorno | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Instrucción determinística | instruccion-deterministica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Instrucción en positivo | instruccion-en-positivo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Instrucciones dinámicas | instrucciones-dinamicas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Instrucciones globales y del proyecto | instrucciones-globales | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Instrucciones personalizadas | instrucciones-personalizadas | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Instrucciones por ruta | instrucciones-por-ruta | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| InstructLab | instructlab | herramienta | activo | básico | falta | pendiente | — | 2 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Integración continua | integracion-continua | concepto | activo | básico | — | pendiente | — | 44 | ampliar, videos |
| Integración punto a punto | integracion-punto-a-punto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Integral de Lebesgue | integral-de-lebesgue | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Integral definida | integral-definida | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Integral múltiple | integral-multiple | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Integrar y disparar con fuga | integrar-y-disparar-con-fuga | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Integridad académica | integridad-academica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Integridad contextual | integridad-contextual | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Integridad referencial | integridad-referencial | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Inteligencia artificial | inteligencia-artificial | concepto | activo | básico | — | pendiente | — | 151 | ampliar, videos |
| Inteligencia artificial general (AGI) | agi | concepto | activo | completo | — | 2 | — | 9 | nada |
| Inteligencia colectiva | inteligencia-colectiva | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inteligencia de tiempo | inteligencia-de-tiempo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Intención de búsqueda | intencion-de-busqueda | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Intensidad aritmética | intensidad-aritmetica | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Interacción invertida | interaccion-invertida | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Interacción tardía | interaccion-tardia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Intercalación | intercalacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Intercambio de claves híbrido | intercambio-de-claves-hibrido | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Intercambio de rostros | intercambio-de-rostros | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Interconexión entre chips (ICI) | interconexion-entre-chips | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Interés compuesto | interes-compuesto | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Interfaz agente-computadora (ACI) | interfaz-agente-computadora | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Interfaz cerebro-máquina | interfaz-cerebro-maquina | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Interfaz generativa | interfaz-generativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Interferencia prefill-decode | interferencia-prefill-decode | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Intermediación | intermediacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Internet industrial de las cosas | iiot | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Interpolación de imagen | interpolacion-de-imagen | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Interpolación espacial | interpolacion-espacial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Interpretabilidad | interpretabilidad | concepto | activo | básico | — | pendiente | — | 32 | ampliar, videos |
| Intérprete sintético | interprete-sintetico | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Interrupción | interrupcion | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| Interruptor de apagado | interruptor-de-apagado | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Interruptor de circuito | interruptor-de-circuito | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Intervalo creíble | intervalo-creible | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Intervalo de confianza | intervalo-de-confianza | concepto | activo | básico | — | pendiente | — | 93 | ampliar, videos |
| Intervalo de confianza bootstrap | intervalo-de-confianza-bootstrap | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Intervalo de Wilson | intervalo-de-wilson | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Invariante de ciclo | invariante-de-ciclo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Invariante de clase | invariante-de-clase | concepto | activo | básico | — | pendiente | — | 43 | ampliar, videos |
| Inventario de sistemas de IA | inventario-de-sistemas-de-ia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Investigación correlacional | investigacion-correlacional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Investigación de capacidades | investigacion-de-capacidades | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Investigación de escritorio | investigacion-de-escritorio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Investigación de palabras clave | investigacion-de-palabras-clave | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Investigación profunda | investigacion-profunda | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Investigación reproducible | investigacion-reproducible | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Invocación implícita | invocacion-implicita | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Inyección de dependencias | inyeccion-de-dependencias | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Inyección de prompt indirecta | inyeccion-de-prompt-indirecta | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Inyección de prompts | inyeccion-de-prompts | concepto | activo | básico | — | pendiente | — | 69 | ampliar, videos |
| Inyección dinámica de contexto | inyeccion-dinamica-de-contexto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Inyección SQL | inyeccion-sql | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| IoU (intersección sobre unión) | iou | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| iPaaS | ipaas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Irradiancia | irradiancia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Issue subespecificado | issue-subespecificado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Item de n8n | item-de-n8n | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Iteración de Newton-Schulz | iteracion-de-newton-schulz | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Iteración de políticas | iteracion-de-politicas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Iteración de valores | iteracion-de-valores | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Iteración de valores ajustada | iteracion-de-valores-ajustada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Iteración de valores por puntos | iteracion-de-valores-por-puntos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Iteración dirigida | iteracion-dirigida | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Iteración experta | iteracion-experta | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Iterador fail-fast | iterador-fail-fast | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| IVF (índice de archivo invertido) | ivf | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Jacobiano | jacobiano | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Jacobiano del cuerpo | jacobiano-del-cuerpo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Jacobiano del robot | jacobiano-del-robot | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Jacobiano espacial | jacobiano-espacial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Jailbreak | jailbreak | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| JAX | jax | herramienta | activo | básico | falta | pendiente | — | 22 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Jerarquía de Chomsky | jerarquia-de-chomsky | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Jerarquía de memoria | jerarquia-de-memoria | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Jerarquía visual | jerarquia-visual | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| joblib | joblib | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Join (unión de tablas) | join-de-tablas | concepto | activo | básico | — | pendiente | — | 51 | ampliar, videos |
| JSON | json | concepto | activo | básico | — | 2 | — | 273 | ampliar |
| JSON Lines | json-lines | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| JSON-LD | json-ld | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| JSON-RPC | json-rpc | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| JSX | jsx | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Juego bayesiano | juego-bayesiano | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Juego de especificación | juego-de-especificacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Juego de potencial | juego-de-potencial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Juego de roles (prototipo) | juego-de-roles-prototipo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Juego de suma cero | juego-de-suma-cero | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| JuMP | jump | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Jupyter Notebook | jupyter-notebook | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| k vecinos más cercanos (k-NN) | k-vecinos | concepto | activo | básico | — | pendiente | — | 57 | ampliar, videos |
| k-anonimato | k-anonimato | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| k-means | k-means | concepto | activo | básico | — | pendiente | — | 56 | ampliar, videos |
| Kanban | kanban | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Kappa de Cohen | kappa-de-cohen | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Keras | keras | herramienta | activo | básico | falta | pendiente | — | 9 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Kernel de GPU | kernel-de-gpu | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Kernel gaussiano (RBF) | kernel-gaussiano | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Key visual | key-visual | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Keyword stuffing | keyword-stuffing | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Kimi | kimi | modelo | activo | completo | — | pendiente | 2026-12-21 | 11 | videos |
| Kiro | kiro | herramienta | activo | básico | falta | pendiente | — | 8 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Kit de prensa electrónico | kit-de-prensa-electronico | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Kriging | kriging | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| KSampler | ksampler | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Kubeflow Pipelines | kubeflow-pipelines | herramienta | activo | básico | falta | pendiente | — | 3 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Kubernetes | kubernetes | herramienta | activo | básico | falta | pendiente | — | 22 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| La lección amarga | leccion-amarga | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Lago de datos | lago-de-datos | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| LAMB | lamb | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| LangChain | langchain | herramienta | activo | completo | sí | 2 | 2026-12-18 | 51 | nada |
| Langfuse | langfuse | herramienta | activo | básico | falta | pendiente | — | 6 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| LangGraph | langgraph | herramienta | activo | básico | sí | pendiente | — | 44 | ampliar, fecha de revisión, videos |
| LangSmith | langsmith | herramienta | activo | básico | falta | pendiente | — | 30 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Lanzamiento de avisos (trafficking) | lanzamiento-de-avisos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lanzamiento de kernel | lanzamiento-de-kernel | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Laplaciano cotangente | laplaciano-cotangente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Laplaciano del gaussiano | laplaciano-del-gaussiano | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Laplaciano del grafo | laplaciano-del-grafo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| LARS | lars | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Las 5 P de la creatividad | cinco-p-de-la-creatividad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Latencia de cola | latencia-de-cola | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| LATS | lats | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Lavado agéntico | lavado-agentico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lazos débiles | lazos-debiles | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| LCEL (LangChain Expression Language) | lcel | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Lead | lead | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Lead scoring | lead-scoring | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Lean | lean | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Lean startup | lean-startup | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Lectura en tres pasadas | lectura-en-tres-pasadas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Lectura lateral | lectura-lateral | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Legibilidad del movimiento | legibilidad-del-movimiento | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Lema de Burnside | lema-de-burnside | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Lema de descenso | lema-de-descenso | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Lema de Johnson-Lindenstrauss | lema-de-johnson-lindenstrauss | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Lematización | lematizacion | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Lengua común del equipo (lingua franca) | lengua-comun-del-equipo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lenguaje de definición de datos (DDL) | lenguaje-de-definicion-de-datos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Lenguaje de descripción de hardware | lenguaje-de-descripcion-de-hardware | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lenguaje formal | lenguaje-formal | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Lenguaje M | lenguaje-m | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lenguaje natural | lenguaje-natural | concepto | activo | básico | — | pendiente | — | 152 | ampliar, videos |
| Lenguaje regular | lenguaje-regular | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Lente de logits | lente-de-logits | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| LeRobotDataset | lerobotdataset | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Léxico de sentimiento | lexico-de-sentimiento | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ley 25.326 (Protección de los Datos Personales) | ley-25326 | concepto | activo | básico | — | pendiente | — | 71 | ampliar, videos |
| Ley de Amdahl | ley-de-amdahl | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Ley de Brooks | ley-de-brooks | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ley de Conway | ley-de-conway | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ley de escalado | ley-de-escalado | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Ley de Fitts | ley-de-fitts | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ley de Goodhart | ley-de-goodhart | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Ley de Heaps | ley-de-heaps | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ley de IA de China | ley-de-ia-de-china | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Ley de IA de la UE | ley-de-ia-de-la-ue | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Ley de Little | ley-de-little | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Ley de los grandes números | ley-de-los-grandes-numeros | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Ley de Marchenko-Pastur | ley-de-marchenko-pastur | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ley de Medidas de Seguridad de IA de Illinois | ley-aisma-illinois | concepto | activo | completo | — | pendiente | — | 0 | videos |
| Ley de potencias | ley-de-potencias | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Ley de Zipf | ley-de-zipf | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Ley RAISE de Nueva York | ley-raise | concepto | activo | completo | — | pendiente | — | 0 | videos (candidatos cargados) |
| Leyes de De Morgan | leyes-de-de-morgan | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Libreta de un solo uso | libreta-de-un-solo-uso | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Libro de aportes | libro-de-aportes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Licencia Apache 2.0 | licencia-apache | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Licencia de sincronización | licencia-de-sincronizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Licencia permisiva | licencia-permisiva | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| LiDAR | lidar | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Lienzo de modelo de negocio | lienzo-de-modelo-de-negocio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lienzo infinito | lienzo-infinito | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Lift | lift | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Lift por decil | lift-por-decil | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| LightSeq | lightseq | herramienta | activo | básico | falta | pendiente | — | 5 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Limitación de la finalidad | limitacion-de-la-finalidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Límite de autonomía | limite-de-autonomia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Límite de pasos | limite-de-pasos | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Límite de tasa (rate limit) | limite-de-tasa | concepto | activo | básico | — | pendiente | — | 35 | ampliar, videos |
| Límite de turnos | limite-de-turnos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Límite de una función | limite-de-una-funcion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Límites articulares | limites-articulares | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Límites de uso | limites-de-uso | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Límites en tres niveles | limites-en-tres-niveles | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Limpieza de datos | limpieza-de-datos | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Limpieza de resultados de herramientas | limpieza-de-resultados-de-herramientas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Línea de acción | linea-de-accion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Línea de asunto | linea-de-asunto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Línea de base | linea-de-base | concepto | activo | básico | — | pendiente | — | 153 | ampliar, videos |
| Línea de base de clase mayoritaria | linea-de-base-de-clase-mayoritaria | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Línea de fuga | linea-de-fuga | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Línea de visibilidad | linea-de-visibilidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Linealmente separable | linealmente-separable | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Linter | linter | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Lista de bloqueados | lista-de-bloqueados | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Lista de decisión | lista-de-decision | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lista de frases | lista-de-frases | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Lista de permitidos | lista-de-permitidos | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Lista de skills habilitadas | lista-de-skills-habilitadas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lista de tareas | lista-de-tareas | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Lista de tareas del agente | lista-de-tareas-del-agente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Lista de tomas | lista-de-tomas | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Lista de verificación de Osborn | lista-de-verificacion-de-osborn | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Lista de verificación de reproducibilidad | lista-de-verificacion-de-reproducibilidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lista enlazada | lista-enlazada | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Lista N-mejores | lista-n-mejores | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Listado cruzado | listado-cruzado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Listo cuando | listo-cuando | concepto | activo | básico | — | pendiente | — | 91 | ampliar, videos |
| llama.cpp | llama-cpp | herramienta | activo | completo | sí | 2 | 2026-12-18 | 4 | nada |
| Llamada al sistema | llamada-al-sistema | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| LlamaIndex | llamaindex | herramienta | activo | básico | falta | pendiente | — | 14 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| LLaVA | llava | modelo | activo | básico | — | pendiente | — | 6 | ampliar, fecha de revisión, videos |
| Llenado de ranuras | llenado-de-ranuras | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| LLM aumentado | llm-aumentado | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| LLM.int8() | llm-int8 | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| LLMOps | llmops | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| llms.txt | llms-txt | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Lluvia de ideas | lluvia-de-ideas | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| LMCache | lmcache | herramienta | activo | básico | falta | pendiente | — | 2 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Log-odds | log-odds | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Logging estructurado | logging-estructurado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Lógica de Herbrand | logica-de-herbrand | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Lógica de primer orden | logica-de-primer-orden | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Lógica de tres valores | logica-de-tres-valores | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Lógica descriptiva | logica-descriptiva | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Lógica difusa | logica-difusa | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Lógica proposicional | logica-proposicional | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Lógica temporal lineal (LTL) | logica-temporal-lineal | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Lógica temporal ramificada | logica-temporal-ramificada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Logit | logit | concepto | activo | básico | — | pendiente | — | 66 | ampliar, videos |
| Logline | logline | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Logo sonoro | logo-sonoro | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Logprob | logprob | concepto | activo | completo | — | pendiente | — | 14 | videos |
| Logsumexp | logsumexp | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Longitud máxima de secuencia | longitud-maxima-de-secuencia | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Look development | look-development | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| LoRA | lora | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Lote económico | lote-economico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Lottie | lottie | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| LRTA* | lrta-estrella | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| LSTM | lstm | concepto | activo | básico | — | pendiente | — | 34 | ampliar, videos |
| LSTM bidireccional | lstm-bidireccional | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| M-RoPE | m-rope | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| MAAN | maan | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Makespan | makespan | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mala conducta científica | mala-conducta-cientifica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Maldición de la dimensionalidad | maldicion-dimensionalidad | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Maldición del conocimiento | maldicion-del-conocimiento | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Maldición del multilingüismo | maldicion-del-multilinguismo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Malla 3D | malla-3d | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Malla de dispositivos | malla-de-dispositivos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mamba | mamba | concepto | activo | completo | — | 2 | 2026-12-18 | 4 | nada |
| Mamba-2 | mamba-2 | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| MAML | maml | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Manejo inadecuado de salidas | manejo-inadecuado-de-salidas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Manifiesto C2PA | manifiesto-c2pa | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Manipulación de la recompensa | manipulacion-de-la-recompensa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Manipulación no prensil | manipulacion-no-prensil | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Manipulador móvil | manipulador-movil | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| MANOVA | manova | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mantenimiento predictivo | mantenimiento-predictivo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Mantra de Shneiderman | mantra-de-shneiderman | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Manual de identidad visual | manual-de-identidad-visual | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| mAP (precisión media promedio) | map-deteccion | concepto | activo | básico | — | pendiente | — | 47 | ampliar, videos |
| Mapa autoorganizado | mapa-autoorganizado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Mapa coroplético | mapa-coropletico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Mapa de calor | mapa-de-calor | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Mapa de características | mapa-de-caracteristicas | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Mapa de colores | mapa-de-colores | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Mapa de contenido | mapa-de-contenido | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Mapa de contenidos | mapa-de-contenidos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mapa de costos | mapa-de-costos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mapa de empatía | mapa-de-empatia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Mapa de Karnaugh | mapa-de-karnaugh | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mapa del recorrido del cliente | mapa-del-recorrido-del-cliente | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Mapa funcional | mapa-funcional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| MAPE | mape | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Mapeo de tonos | mapeo-de-tonos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mapeo estructural | mapeo-estructural | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| MapReduce | mapreduce | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Máquina de Boltzmann | maquina-de-boltzmann | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Máquina de Boltzmann restringida | maquina-de-boltzmann-restringida | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Máquina de estados | maquina-de-estados | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Máquina de Helmholtz | maquina-de-helmholtz | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Máquina de Turing | maquina-de-turing | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Máquina de vectores de soporte | maquina-de-vectores-de-soporte | concepto | activo | básico | — | pendiente | — | 48 | ampliar, videos |
| Máquina virtual | maquina-virtual | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Máquina virtual de Java (JVM) | maquina-virtual-de-java | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Marca de agua (SynthID) | marca-de-agua | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Marca de agua de audio | marca-de-agua-de-audio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marca de agua de tiempo de evento | marca-de-agua-de-eventos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marca de agua invisible | marca-de-agua-invisible | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Marca empleadora | marca-empleadora | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Marca personal | marca-personal | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Marcador ArUco | marcador-aruco | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marcador de tracking | marcador-de-tracking | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marcha de compás | marcha-de-compas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marco (frame) | marco-frame | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marco CAGE | marco-cage | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Marco de ataque agéntico | marco-de-ataque-agentico | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Marco de ciberseguridad del NIST | marco-de-ciberseguridad-del-nist | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marco de diálogo | marco-de-dialogo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marco de las 4 D's | marco-de-las-4d | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marco de pila | marco-de-pila | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Marco de ventana | marco-de-ventana | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Margen blando | margen-blando | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Margen bruto | margen-bruto | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Margen de clasificación | margen-de-clasificacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Margen de contribución | margen-de-contribucion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Marketplace de plugins | marketplace-de-plugins | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Máscara causal | mascara-causal | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Máscara de atención | mascara-de-atencion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Máscara de edición | mascara-de-edicion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Máscara de transición | mascara-de-transicion | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| MASE | mase | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Matchmoving | matchmoving | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| matplotlib | matplotlib | herramienta | activo | básico | falta | pendiente | — | 22 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Matriz competitiva | matriz-competitiva | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Matriz creativa | matriz-creativa | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Matriz de adaptaciones | matriz-de-adaptaciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Matriz de adyacencia | matriz-de-adyacencia | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Matriz de calibración de la cámara | matriz-de-calibracion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Matriz de colisiones permitidas | matriz-de-colisiones-permitidas | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Matriz de confusión | matriz-de-confusion | concepto | activo | básico | — | pendiente | — | 104 | ampliar, videos |
| Matriz de contradicciones | matriz-de-contradicciones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Matriz de costos | matriz-de-costos | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Matriz de covarianza | matriz-de-covarianza | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Matriz de decisión ponderada | matriz-de-decision-ponderada | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Matriz de evaluación de ideas | matriz-de-evaluacion-de-ideas | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Matriz de Gram | matriz-de-gram | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Matriz de masa | matriz-de-masa | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Matriz de pesos espaciales | matriz-de-pesos-espaciales | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Matriz de piezas | matriz-de-piezas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Matriz de priorización | matriz-de-priorizacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Matriz de riesgos | matriz-de-riesgos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Matriz de rotación | matriz-de-rotacion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Matriz de sustitución | matriz-de-sustitucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Matriz de Toeplitz | matriz-de-toeplitz | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Matriz dispersa | matriz-dispersa | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Matriz esencial | matriz-esencial | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Matriz fundamental | matriz-fundamental | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Matriz Hessiana | matriz-hessiana | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Matriz inversa | matriz-inversa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Matriz Monarch | matriz-monarch | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Matriz morfológica | matriz-morfologica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Matriz RACI | matriz-raci | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Matriz simétrica | matriz-simetrica | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Matriz singular | matriz-singular | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Matriz término-documento | matriz-termino-documento | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Matriz valor-factibilidad | matriz-valor-factibilidad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Matte painting | matte-painting | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Máxima utilidad esperada (MEU) | maxima-utilidad-esperada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Máxima verosimilitud | maxima-verosimilitud | concepto | activo | básico | — | pendiente | — | 65 | ampliar, videos |
| Maximización de influencia | maximizacion-de-influencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Máximo a posteriori | maximo-a-posteriori | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Máximo de tokens (max_tokens) | max-tokens | concepto | activo | básico | — | pendiente | — | 47 | ampliar, videos |
| MCMC (Monte Carlo por cadenas de Markov) | mcmc | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| MCP (Model Context Protocol) | mcp | concepto | activo | básico | — | pendiente | — | 94 | ampliar, videos |
| MCP Inspector | mcp-inspector | herramienta | activo | básico | falta | pendiente | — | 6 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| MDN-RNN | mdn-rnn | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mean shift | mean-shift | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mecanismo de encapsulamiento de claves (KEM) | kem | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mecanismo paralelo | mecanismo-paralelo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Media aritmética | media-aritmetica | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Media intercuartil | media-intercuartil | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Media móvil | media-movil | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Media recortada | media-recortada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mediana | mediana | concepto | activo | básico | — | pendiente | — | 124 | ampliar, videos |
| Medida de desempeño | medida-desempeno | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Medida espacial | medida-espacial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Medios pagos, propios y ganados | medios-pagos-propios-y-ganados | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Medios sintéticos | medios-sinteticos | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Megakernel | megakernel | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Megatron-LM | megatron-lm | herramienta | activo | básico | falta | pendiente | — | 10 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Mejor subconjunto | mejor-subconjunto | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| MemGPT | memgpt | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Memoización | memoizacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Memoria agéntica | memoria-agentica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Memoria caché | memoria-cache | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Memoria compartida (GPU) | memoria-compartida-gpu | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Memoria de corto plazo (agentes) | memoria-de-corto-plazo | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Memoria de equipo | memoria-de-equipo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Memoria de largo plazo (agentes) | memoria-de-largo-plazo | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Memoria de preferencias | memoria-de-preferencias | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Memoria de repositorio | memoria-de-repositorio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Memoria de trabajo | memoria-de-trabajo | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Memoria del asistente | memoria-asistente | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Memoria duradera de sesión | memoria-duradera-de-sesion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Memoria episódica | memoria-episodica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Memoria HBM | memoria-hbm | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Memoria indexada con vectores | memoria-indexada-con-vectores | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Memoria paramétrica | memoria-parametrica | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Memoria procedimental | memoria-procedimental | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Memoria semántica | memoria-semantica | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Memoria virtual | memoria-virtual | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Memorización de datos de entrenamiento | memorizacion-de-datos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mención de marca | mencion-de-marca | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mensaje de commit | mensaje-de-commit | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Mensaje de resultado | mensaje-de-resultado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Mensaje interactivo | mensaje-interactivo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mentira del personaje | mentira-del-personaje | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mercado de abajo hacia arriba | mercado-de-abajo-hacia-arriba | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Merge (fusión de ramas) | merge-git | concepto | activo | básico | — | pendiente | — | 42 | ampliar, videos |
| Messages API | api-de-mensajes | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Meta descripción | meta-descripcion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Meta Llama | meta-llama | modelo | activo | completo | — | pendiente | 2026-12-19 | 35 | videos |
| Meta-herramienta | meta-herramienta | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Metaaprendizaje | metaaprendizaje | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Metadatos de una skill | metadatos-de-una-skill | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Metadatos EXIF | metadatos-exif | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Metaheurística | metaheuristica | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Método de bisección | metodo-de-biseccion | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Método de clase | metodo-de-clase | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Método de Croston | metodo-de-croston | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Método de elementos finitos | metodo-de-elementos-finitos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Método de Euler | metodo-de-euler | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Método de kernel | metodo-de-kernel | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Método de la potencia | metodo-de-la-potencia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Método de los momentos | metodo-de-los-momentos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Método de Lucas-Kanade | metodo-de-lucas-kanade | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Método de Newton | metodo-de-newton | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Método de Otsu | metodo-de-otsu | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Método de punto interior | metodo-de-punto-interior | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Método de Runge-Kutta | runge-kutta | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Método de soluciones manufacturadas | metodo-de-soluciones-manufacturadas | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Método de Ward | metodo-de-ward | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Método del codo | metodo-del-codo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Método del potencial | metodo-del-potencial | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Método del signo del gradiente | metodo-del-signo-del-gradiente | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Método Delphi | metodo-delphi | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Método HTTP | metodo-http | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Método ICE | metodo-ice | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Método no paramétrico | metodo-no-parametrico | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Método PARA | metodo-para | concepto | activo | básico | — | pendiente | — | 44 | ampliar, videos |
| Método playoff | metodo-playoff | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Método SIFT | metodo-sift | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Método símplex | metodo-simplex | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Método socrático | metodo-socratico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Método STAR | metodo-star | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Metodología en cascada | metodologia-en-cascada | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| METR | metr | empresa | activo | básico | — | 2 | 2026-12-29 | 10 | ampliar |
| Métrica ADD | metrica-add | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Métrica de éxito | metrica-de-exito | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Métrica de satisfacción | metrica-de-satisfaccion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Métrica de vanidad | metrica-de-vanidad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Métrica lineal-fraccional | metrica-lineal-fraccional | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Métricas de DORA | metricas-de-dora | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Metropolis-Hastings | metropolis-hastings | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Mezcla de datos | mezcla-de-datos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Mezcla de Expertos | mezcla-de-expertos | concepto | activo | básico | — | pendiente | — | 32 | ampliar, videos |
| Mezcla de gaussianas | mezcla-de-gaussianas | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Mezcla de recursiones | mezcla-de-recursiones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Micro-lote | micro-lote | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Microcontrolador | microcontrolador | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Microdrama | microdrama | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Microservicios | microservicios | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Microsoft Agent Framework | microsoft-agent-framework | herramienta | activo | completo | sí | 2 | 2026-12-18 | 5 | nada |
| Microsoft Foundry | microsoft-foundry | herramienta | activo | básico | falta | pendiente | — | 18 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Microtonalidad | microtonalidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mid-training | mid-training | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Middleware de agentes | middleware-de-agentes | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Migración de base de datos | migracion-de-base-de-datos | concepto | activo | básico | — | pendiente | — | 64 | ampliar, videos |
| Minado de soluciones | minado-de-soluciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mind Warping | mind-warping | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Minería de procesos | mineria-de-procesos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Minería de texto | mineria-de-texto | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| MinHash | minhash | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Mini-proyecto de investigación | mini-proyecto-de-investigacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| miniF2F | minif2f | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Minimax | minimax | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| MiniMax (empresa china de IA) | minimax-empresa | empresa | activo | básico | — | 2 | 2026-12-31 | 1 | ampliar |
| Minimización de datos | minimizacion-de-datos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Minimización del riesgo empírico | minimizacion-riesgo-empirico | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Mínimo cacheable | minimo-cacheable | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Mínimo privilegio | minimo-privilegio | concepto | activo | básico | — | 1 | — | 45 | ampliar |
| Mínimos conflictos | minimos-conflictos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mínimos cuadrados | minimos-cuadrados | concepto | activo | básico | — | pendiente | — | 83 | ampliar, videos |
| Mínimos cuadrados ordinarios | minimos-cuadrados-ordinarios | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Mínimos valores restantes (MRV) | mrv | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| MiniTorch | minitorch | herramienta | activo | básico | falta | pendiente | — | 6 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| MIPROv2 | miprov2 | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mistral AI | mistral | modelo | activo | completo | — | pendiente | 2026-12-21 | 21 | videos |
| Mitigación en capas | mitigacion-en-capas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| ML Metadata | ml-metadata | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| ML-DSA | ml-dsa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| ML-KEM | ml-kem | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| MLflow | mlflow | herramienta | activo | completo | sí | 2 | 2026-12-18 | 6 | nada |
| MLOps | mlops | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| MMLU | mmlu | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| mock (objeto simulado) | mock-objeto-simulado | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Moda | moda | concepto | activo | básico | — | pendiente | — | 87 | ampliar, videos |
| Model Armor | model-armor | herramienta | activo | básico | falta | pendiente | — | 3 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Model checking acotado | model-checking-acotado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Model Garden | model-garden | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Model Spec | model-spec | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelado causal del lenguaje | modelado-causal-del-lenguaje | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelado de amenazas | modelado-de-amenazas | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Modelado de lenguaje enmascarado | modelado-de-lenguaje-enmascarado | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Modelado de negocio | modelado-de-negocio | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Modelado de tópicos | modelado-de-topicos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Modelfile (Ollama) | modelfile | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo aditivo generalizado | modelo-aditivo-generalizado | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Modelo ARMA | modelo-arma | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Modelo autorregresivo | modelo-autorregresivo | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Modelo base | modelo-base | concepto | activo | básico | — | pendiente | — | 62 | ampliar, videos |
| Modelo C4 | modelo-c4 | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo causal estructural | modelo-causal-estructural | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo CENTER | modelo-center | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo crudo | modelo-crudo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo dar para recibir | modelo-dar-para-recibir | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de Bass | modelo-de-bass | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de bicicleta | modelo-de-bicicleta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de Bradley-Terry | modelo-de-bradley-terry | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Modelo de calidad ISO/IEC 25010 | modelo-de-calidad-iso-25010 | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de cascada independiente | modelo-de-cascada-independiente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de chat | modelo-de-chat | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Modelo de comportamiento de Fogg | modelo-de-comportamiento-de-fogg | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Modelo de consistencia | modelo-de-consistencia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Modelo de Cox | modelo-de-cox | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Modelo de decisión | modelo-de-decision | concepto | activo | completo | — | pendiente | — | 3 | videos |
| Modelo de delegación en IA | modelo-de-delegacion-en-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de difusión | modelo-de-difusion | concepto | activo | básico | — | pendiente | — | 47 | ampliar, videos |
| Modelo de dinámica inversa | modelo-de-dinamica-inversa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de dominio | modelo-de-dominio | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo de ejemplares | modelo-de-ejemplares | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de embeddings | modelo-de-embeddings | concepto | activo | básico | — | pendiente | — | 59 | ampliar, videos |
| Modelo de espacio de estados | modelo-de-espacio-de-estados | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Modelo de factores latentes | modelo-de-factores-latentes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de frontera | modelo-de-frontera | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Modelo de Hodgkin-Huxley | modelo-de-hodgkin-huxley | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo de Jukes-Cantor | modelo-de-jukes-cantor | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo de las cuatro C | modelo-de-las-cuatro-c | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo de lenguaje | modelo-de-lenguaje | concepto | activo | básico | — | 2 | — | 603 | ampliar |
| Modelo de lenguaje de proteínas | modelo-de-lenguaje-de-proteinas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de lenguaje hablado | modelo-de-lenguaje-hablado | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Modelo de lenguaje neuronal | modelo-de-lenguaje-neuronal | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Modelo de lenguaje y visión (VLM) | modelo-de-lenguaje-y-vision | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Modelo de madurez de IA empresarial | modelo-de-madurez-de-ia-empresarial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de mezcla de medios (MMM) | modelo-de-mezcla-de-medios | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de nivel de pulsaciones | modelo-de-nivel-de-pulsaciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de Plackett-Luce | modelo-de-plackett-luce | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de plataforma | modelo-de-plataforma | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de razonamiento | modelo-de-razonamiento | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Modelo de recompensa | modelo-de-recompensa | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Modelo de recompensa de proceso | modelo-de-recompensa-de-proceso | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Modelo de sensor | modelo-de-sensor | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Modelo de socio | modelo-de-socio | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Modelo de Thurstone | modelo-de-thurstone | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo de trabajo y profundidad | modelo-de-trabajo-y-profundidad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo de transición | modelo-de-transicion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Modelo de Wallas | modelo-de-wallas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Modelo del mundo | modelo-del-mundo | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Modelo denso | modelo-denso | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Modelo discriminativo | modelo-discriminativo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Modelo estenopeico | modelo-estenopeico | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Modelo fuente-filtro | modelo-fuente-filtro | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo full-duplex | modelo-full-duplex | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Modelo fundacional | modelo-fundacional | concepto | activo | básico | — | pendiente | — | 35 | ampliar, videos |
| Modelo Geneplore | modelo-geneplore | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo general de usuario (GUM) | modelo-general-de-usuario | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo gráfico probabilístico | modelo-grafico-probabilistico | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Modelo híbrido CNN-Transformer | modelo-hibrido-cnn-transformer | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo inverso del sensor | modelo-inverso-del-sensor | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo jerárquico | modelo-jerarquico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Modelo local | modelo-local | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Modelo mental | modelo-mental | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Modelo no paramétrico | modelo-no-parametrico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo oculto de Markov (HMM) | modelo-oculto-de-markov | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Modelo omni | modelo-omni | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Modelo operativo | modelo-operativo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Modelo operativo federado | modelo-operativo-federado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Modelo paramétrico | modelo-parametrico | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Modelo personalizado de Firefly | modelo-personalizado-de-firefly | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo preentrenado | modelo-preentrenado | concepto | activo | básico | — | pendiente | — | 35 | ampliar, videos |
| Modelo propietario (cerrado) | modelo-propietario | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Modelo relacional | modelo-relacional | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Modelo remoto | modelo-remoto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modelo semántico | modelo-semantico | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Modelo solo codificador | modelo-solo-codificador | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Modelo solo decodificador | modelo-solo-decodificador | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Modelo sustituto | modelo-sustituto | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Modelo uniciclo | modelo-uniciclo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modelo visión-lenguaje-acción | modelo-vision-lenguaje-accion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| ModelRetry | model-retry | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modernización de sistemas heredados | modernizacion-de-sistemas-heredados | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modo arena | modo-arena | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modo bare | modo-bare | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modo de activación (de una regla) | modo-de-activacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modo de aprobación | modo-de-aprobacion | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Modo de falla del agente | modo-de-falla-del-agente | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Modo de permisos | modo-de-permisos | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Modo de sandbox | modo-de-sandbox | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Modo estricto (herramientas) | modo-estricto | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Modo estricto del sandbox | modo-estricto-del-sandbox | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Modo JSON | modo-json | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Modo kernel | modo-kernel | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Modo no interactivo | modo-no-interactivo | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Modo plan | modo-plan | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Modo sin preguntas | modo-sin-preguntas | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Modulación | modulacion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Módulo electivo | modulo-electivo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Modus ponens | modus-ponens | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Momento ajá | momento-aja | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Momento de la verdad | momento-de-la-verdad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Momento de Nesterov | momento-de-nesterov | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Momento de predicción | momento-de-prediccion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Monitoreo de ejecución | monitoreo-de-ejecucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Monitoreo de modelos | monitoreo-de-modelos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Monólogo interno | monologo-interno | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Monotributo | monotributo | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Monte Carlo hamiltoniano | monte-carlo-hamiltoniano | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Montículo | monticulo | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| MOOC (curso online masivo y abierto) | mooc | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Moodboard | moodboard | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Moore Threads | moore-threads | empresa | activo | básico | — | pendiente | 2027-01-01 | 1 | ampliar, videos |
| Moralización | moralizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Morfología matemática | morfologia-matematica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| MOTA | mota | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Motivo de parada (stop_reason) | motivo-de-parada | concepto | activo | básico | — | pendiente | — | 34 | ampliar, videos |
| Motor de inferencia | motor-de-inferencia | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Motor de reglas | motor-de-reglas | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Motor generativo | motor-generativo | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| MoveIt | moveit | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Movida sin arrepentimiento | movida-sin-arrepentimiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Movilidad interna | movilidad-interna | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Movimiento de cámara | movimiento-de-camara | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| MPhil | mphil | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| MQTT | mqtt | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| MRR (rango recíproco medio) | mrr | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Muestreo a priori | muestreo-a-priori | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Muestreo antidestilación | muestreo-antidestilacion | concepto | activo | básico | — | 2 | — | 1 | ampliar |
| Muestreo de Gibbs | muestreo-de-gibbs | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Muestreo de Gibbs colapsado | muestreo-de-gibbs-colapsado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Muestreo de reservorio | muestreo-de-reservorio | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Muestreo de revisión | muestreo-de-revision | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Muestreo de Thompson | muestreo-de-thompson | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Muestreo dinámico | muestreo-dinamico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Muestreo especulativo | muestreo-especulativo | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Muestreo negativo | muestreo-negativo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Muestreo por conglomerados | muestreo-por-conglomerados | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Muestreo por importancia | muestreo-por-importancia | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Muestreo por rechazo | muestreo-por-rechazo | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Muestreo top-p | muestreo-top-p | concepto | activo | básico | — | pendiente | — | 42 | ampliar, videos |
| Multicolinealidad | multicolinealidad | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Multihoming | multihoming | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| MultiIndex | multiindex | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Multimodal | multimodal | concepto | activo | básico | — | pendiente | — | 65 | ampliar, videos |
| Multiplicación de filas en un join | multiplicacion-de-filas-en-join | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Multiplicador de cómputo | multiplicador-de-computo | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Multiplicador de Lagrange | multiplicador-de-lagrange | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Multiplicar y acumular | multiplicar-y-acumular | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Multiprocesador de streaming (SM) | multiprocesador-de-streaming | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Multitenencia | multitenencia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Mundo de bloques | mundo-de-bloques | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Mundos alternativos | mundos-alternativos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Muon | muon | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Muro de pago | muro-de-pago | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Música generativa | musica-generativa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Musicalidad robótica | musicalidad-robotica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Mutabilidad | mutabilidad | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| MVVM | mvvm | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| N-grama | n-grama | concepto | activo | básico | — | pendiente | — | 58 | ampliar, videos |
| N-gramas de caracteres | n-gramas-de-caracteres | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| n8n | n8n | herramienta | activo | completo | sí | 2 | 2026-12-18 | 32 | nada |
| Naive Bayes | naive-bayes | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Name mangling | name-mangling | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Namespace (de un índice vectorial) | namespace-vectorial | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| NASA-TLX | nasa-tlx | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Nav2 | nav2 | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Navegador en la nube | navegador-en-la-nube | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| NCCL | nccl | herramienta | activo | básico | falta | pendiente | — | 4 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| nDCG | ndcg | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| NDVI | ndvi | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Necesidad latente | necesidad-latente | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Negación por falla | negacion-por-falla | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Neo4j | neo4j | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| NeRF | nerf | concepto | activo | básico | — | 2 | — | 9 | ampliar |
| Net Promoter Score (NPS) | nps | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| NetworkX | networkx | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Neuroevolución | neuroevolucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Neurona artificial | neurona-artificial | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Neurona polisemántica | neurona-polisemantica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Newton-Euler recursivo | newton-euler-recursivo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| NIST AI RMF (marco de riesgos de IA) | nist-ai-rmf | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Nivel cognitivo | nivel-cognitivo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Nivel de aislamiento | nivel-de-aislamiento | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Nivel de autonomía (de un agente) | nivel-de-autonomia | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Nivel de esfuerzo | nivel-de-esfuerzo | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Nivel de madurez tecnológica (TRL) | nivel-de-madurez-tecnologica | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Nivel de significación | nivel-de-significacion | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Niveles de análisis de Marr | niveles-de-marr | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Niveles de seguridad de los pesos (SL1 a SL5) | niveles-de-seguridad-de-pesos | concepto | activo | básico | — | 2 | — | 1 | ampliar |
| nn.Module | nn-module | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Noche oscura | noche-oscura | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Nodo con ciclo de vida | nodo-con-ciclo-de-vida | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Nodo de decisión | nodo-de-decision | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Nodo de n8n | nodo-n8n | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Nodo de ROS | nodo-ros | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Norma de un vector | norma-de-un-vector | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Norma nuclear | norma-nuclear | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Normalización de bases de datos | normalizacion-bd | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Normalización de capa | normalizacion-de-capa | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Normalización de texto | normalizacion-de-texto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Normalización por largo de documento | normalizacion-por-largo-de-documento | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Normalización por lotes | normalizacion-por-lotes | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Normalización Unicode NFKC | normalizacion-unicode-nfkc | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Norte y sur global | norte-y-sur-global | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| NoSQL (bases de datos no relacionales) | nosql | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Nota diaria | nota-diaria | concepto | activo | básico | — | pendiente | — | 108 | ampliar, videos |
| Notación O grande | notacion-o-grande | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| NP-completo | np-completo | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| NP-difícil | np-dificil | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Nube de puntos | nube-de-puntos | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Núcleo de confianza | nucleo-de-confianza | concepto | activo | completo | — | pendiente | — | 2 | videos |
| Núcleo de Jupyter | nucleo-de-jupyter | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Núcleo externo | nucleo-externo | concepto | activo | completo | — | pendiente | — | 1 | videos (candidatos cargados) |
| Numericalización | numericalizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Número complejo | numero-complejo | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Número de condición | numero-de-condicion | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Número de cubrimiento | numero-de-cubrimiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Número de Froude | numero-de-froude | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Número mágico | numero-magico | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| NumPy | numpy | herramienta | activo | básico | falta | 2 | — | 446 | ampliar, tabla de tecnologías, fecha de revisión |
| Nurturing de leads | nurturing-de-leads | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| OAI-SearchBot | oai-searchbot | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| OAuth 2.0 | oauth-2 | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| OBIA | obia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Objeción de Lovelace | objecion-de-lovelace | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Objetivo de aprendizaje (prototipo) | objetivo-de-aprendizaje | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Objetivo de nivel de servicio (SLO) | slo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Objetivo de punto de recuperación (RPO) | objetivo-de-punto-de-recuperacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Objetivo específico | objetivo-especifico | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Objetivo recortado | objetivo-recortado | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Objetivo SMART | objetivo-smart | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Objetivos blandos | objetivos-blandos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Objeto de valor | objeto-de-valor | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Obligaciones de transparencia | obligaciones-de-transparencia | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Observabilidad | observabilidad | concepto | activo | básico | — | pendiente | — | 53 | ampliar, videos |
| Observación estructurada | observacion-estructurada | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Observador de Luenberger | observador-de-luenberger | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Obsoleto (deprecated) | obsoleto | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Obstáculo C | obstaculo-en-el-espacio-de-configuraciones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Octavo desperdicio | octavo-desperdicio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ocultamiento de información | ocultamiento-de-informacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Odometría | odometria | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Odometría visual | odometria-visual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| OEE | oee | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ojo por ojo | ojo-por-ojo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| OLAP | olap | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Ollama | ollama | herramienta | activo | básico | falta | pendiente | — | 13 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Olor de código | olor-de-codigo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| OLTP | oltp | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Olvido catastrófico | olvido-catastrofico | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| ONNX | onnx | herramienta | activo | básico | falta | pendiente | — | 6 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Ontología | ontologia | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Opción de compra (de un guion) | opcion-de-compra | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Opción real | opcion-real | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| OpenAI | openai | empresa | activo | completo | — | 2 | 2026-12-18 | 216 | nada |
| OpenAPI | openapi | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| OpenTelemetry | opentelemetry | herramienta | activo | básico | falta | pendiente | — | 14 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Operación colectiva | operacion-colectiva | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Operación elemento a elemento | operacion-elemento-a-elemento | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Operador de Sobel | operador-de-sobel | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Operador morsa | operador-morsa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Operador neuronal | operador-neuronal | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Operador over | operador-over | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Operador proximal | operador-proximal | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| OPRO | opro | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Optimización bayesiana | optimizacion-bayesiana | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Optimización de calidad-diversidad | calidad-diversidad | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Optimización de prompts | optimizacion-de-prompts | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Optimización multiobjetivo | optimizacion-multiobjetivo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Optimización por enjambre de partículas | optimizacion-por-enjambre-de-particulas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Optimización robusta | optimizacion-robusta | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Optimización sin derivadas | optimizacion-sin-derivadas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Optimización topológica | optimizacion-topologica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Optimizador Adam | optimizador-adam | concepto | activo | básico | — | pendiente | — | 59 | ampliar, videos |
| Optimizador Catalyst | optimizador-catalyst | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Optimizador de consultas | optimizador-de-consultas | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Optimizador de DSPy | optimizador-dspy | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Optimizador paginado | optimizador-paginado | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Óptimo de Pareto | optimo-de-pareto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Óptimo local | optimo-local | concepto | activo | básico | — | pendiente | — | 54 | ampliar, videos |
| Oración de relativo | oracion-de-relativo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Oráculo de tests | oraculo-de-tests | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Orden de resolución de métodos | orden-de-resolucion-de-metodos | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Orden del prompt de video | orden-del-prompt-de-video | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Orden lógico de ejecución | orden-logico-de-ejecucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Orden parcial | orden-parcial | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ordenamiento de burbuja | ordenamiento-de-burbuja | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ordenamiento estable | ordenamiento-estable | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ordenamiento externo | ordenamiento-externo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Ordenamiento por inserción | ordenamiento-por-insercion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ordenamiento por mezcla | ordenamiento-por-mezcla | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Ordenamiento por selección | ordenamiento-por-seleccion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Organigrama | organigrama | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Organización ambidiestra | organizacion-ambidiestra | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Organización automática | organizacion-automatica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| ORM (mapeo objeto-relacional) | orm | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Orquestación de agentes | orquestacion-de-agentes | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Orquestación de datos | orquestacion-de-datos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Orquestador-trabajadores | orquestador-trabajadores | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Ortogonalización | ortogonalizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| OSS Scanner | oss-scanner | herramienta | activo | completo | sí | pendiente | 2026-12-24 | 1 | videos |
| OWASP Top 10 | owasp-top-10 | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| P-hacking | p-hacking | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| PageRank | pagerank | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Página pilar | pagina-pilar | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paginación | paginacion | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Paginación de memoria | paginacion-de-memoria | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Páginas finales | paginas-finales | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paisaje sonoro | paisaje-sonoro | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Palabra clave | palabra-clave | concepto | activo | básico | — | pendiente | — | 99 | ampliar, videos |
| Palabra fuera de vocabulario | palabra-fuera-de-vocabulario | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Palabras clave de requisitos (RFC 2119) | palabras-clave-de-requisitos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Palabras emocionales | palabras-emocionales | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Palabras vacías | palabras-vacias | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Palancas de transformación | palancas-de-transformacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paleta de color | paleta-de-color | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Pallas | pallas | herramienta | activo | básico | falta | pendiente | — | 3 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| pandas | pandas | herramienta | activo | básico | falta | pendiente | — | 79 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Panorama equirectangular | panorama-equirectangular | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paper MCP | paper-mcp | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paper y arXiv | paper-arxiv | concepto | activo | básico | — | 2 | — | 339 | ampliar |
| Paper2Agent | paper2agent | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| paquete alucinado | paquete-alucinado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paquete de ROS | paquete-de-ros | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paquete de SSIS | paquete-ssis | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Par crítico | par-critico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Parada prematura del agente | parada-prematura-del-agente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Parada temprana | parada-temprana | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Paradigma de programación | paradigma-de-programacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Paradoja analítica-innovación | paradoja-analitica-innovacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paradoja de Braess | paradoja-de-braess | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Paradoja de la exactitud | paradoja-de-la-exactitud | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Paradoja de Moravec | paradoja-de-moravec | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paradoja de Simpson | paradoja-de-simpson | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Paráfrasis | parafrasis | concepto | activo | básico | — | pendiente | — | 34 | ampliar, videos |
| Paralelismo de contexto | paralelismo-de-contexto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Paralelismo de datos | paralelismo-de-datos | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Paralelismo de expertos | paralelismo-de-expertos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Paralelismo de modelo | paralelismo-de-modelo | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Paralelización por votación | paralelizacion-por-votacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Parametrización estándar | parametrizacion-estandar | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Parametrización temporal | parametrizacion-temporal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Parámetro tool_choice | parametro-tool-choice | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Parámetros | parametros | concepto | activo | básico | — | 2 | — | 736 | ampliar |
| Parámetros activos | parametros-activos | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Parámetros compartidos | parametros-compartidos | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Parámetros de consulta | parametros-de-consulta | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Parámetros sin embeddings | parametros-sin-embeddings | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Parámetros UTM | parametros-utm | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Paratexto | paratexto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Parche de imagen | parche-de-imagen | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Parche de seguridad | parche-de-seguridad | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Parche dorado | parche-dorado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Parche espaciotemporal | parche-espaciotemporal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Parcheo de activaciones | parcheo-de-activaciones | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Parcialmente observable | parcialmente-observable | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Paridad de riesgo jerárquica | paridad-de-riesgo-jerarquica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Paridad demográfica | paridad-demografica | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Paridad entre implementaciones | paridad-entre-implementaciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Parpadeo de la luz | parpadeo-de-la-luz | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Parquet | parquet | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Parte interesada (stakeholder) | parte-interesada | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Partición de equivalencia | particion-de-equivalencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Partición entrenamiento-prueba | particion-entrenamiento-prueba | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pasantía | pasantia | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Pasantía curricular | pasantia-curricular | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pasos aplicados | pasos-aplicados | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pasos de reproducción | pasos-de-reproduccion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| pass@k y pass^k | pass-k | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Patrón Adapter | patron-adapter | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Patrón binario local | patron-binario-local | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Patrón de diseño | patron-de-diseno | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Patrón de enrutamiento (routing) | patron-de-enrutamiento | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Patrón de paralelización | patron-de-paralelizacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Patrón de persona | patron-de-persona | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Patrón de reflexión | patron-de-reflexion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Patrón Decorator | patron-decorator | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Patrón LLM dual | patron-llm-dual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Patrón Observer | patron-observer | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Patrón oscuro | patron-oscuro | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Patrón Repository | patron-repository | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Patrón Strangler Fig | patron-strangler-fig | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Patrón Strategy | patron-strategy | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Patrón supervisor (multiagente) | patron-supervisor | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Patrones de diseño agénticos | patrones-de-diseno-agenticos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Patrones de Hearst | patrones-de-hearst | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Patrones espaciales comunes | patrones-espaciales-comunes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| PAWC (visibilidad ajustada por posición) | pawc | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| PCA robusto | pca-robusto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| PDDL | pddl | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| PEAS | peas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pedido de aclaración | pedido-de-aclaracion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Pedido de evidencia | pedido-de-evidencia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| PEFT (ajuste fino eficiente en parámetros) | peft | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Penalización por longitud | penalizacion-por-longitud | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Péndulo invertido con resorte (SLIP) | pendulo-invertido-con-resorte | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Péndulo invertido móvil | pendulo-invertido-movil | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pensamiento adaptativo | pensamiento-adaptativo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Pensamiento artístico | pensamiento-artistico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pensamiento convergente | pensamiento-convergente | concepto | activo | básico | — | pendiente | — | 53 | ampliar, videos |
| Pensamiento crítico | pensamiento-critico | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Pensamiento de diseño | pensamiento-de-diseno | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Pensamiento divergente | pensamiento-divergente | concepto | activo | básico | — | pendiente | — | 25 | ampliar, videos |
| Pensamiento extendido | pensamiento-extendido | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Pensamiento inferencial | pensamiento-inferencial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pensamiento inventivo sistemático | pensamiento-inventivo-sistematico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pensamiento visual | pensamiento-visual | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pequeño teorema de Fermat | pequeno-teorema-de-fermat | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Percepción | percepcion | concepto | activo | básico | — | pendiente | — | 175 | ampliar, videos |
| Perceptrón | perceptron | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Perceptrón multicapa (MLP) | perceptron-multicapa | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Perceptrón multiclase | perceptron-multiclase | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Perceptrón promediado | perceptron-promediado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pérdida bisagra | perdida-bisagra | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Pérdida de balanceo (MoE) | perdida-de-balanceo-moe | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Pérdida de tripletes | perdida-de-tripletes | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pérdida de validación | perdida-de-validacion | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Pérdida esperada | perdida-esperada | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Pérdida focal | perdida-focal | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Pérdida irreducible | perdida-irreducible | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pérdida solo en la respuesta | perdida-solo-respuesta | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Perdido en el medio | perdido-en-el-medio | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Perfil de configuración | perfil-de-configuracion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Perfil de envío | perfil-de-envio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Perfil de rendimiento | perfil-de-rendimiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Perfil de Seatbelt | perfil-de-seatbelt | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Perfil IsoFLOP | perfil-isoflop | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Perfilado de código | perfilado-de-codigo | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Perfilado de datos | perfilado-de-datos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Período de espera (modelo nuevo) | periodo-de-espera | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Período de recuperación | periodo-de-recuperacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Permanencia de objetos | permanencia-de-objetos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Permiso para jugar | permiso-para-jugar | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Permutación | permutacion | concepto | activo | básico | — | pendiente | — | 41 | ampliar, videos |
| Perplejidad | perplejidad | concepto | activo | básico | — | pendiente | — | 45 | ampliar, videos |
| Persecución pura | persecucion-pura | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Persistencia de modelos | persistencia-de-modelos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Persistencia del índice | persistencia-del-indice | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Persona sintética | persona-sintetica | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Persona-Tarea-Contexto (ficha de un agente) | persona-tarea-contexto | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Personalización a escala | personalizacion-a-escala | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Perspectiva aérea | perspectiva-aerea | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Peso de importancia | peso-de-importancia | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Peso del estilo | peso-del-estilo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Peso muestral | peso-muestral | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pesos abiertos | pesos-abiertos | concepto | activo | básico | — | pendiente | — | 71 | ampliar, videos |
| Pesos de skinning | pesos-de-skinning | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pesos multiplicativos | pesos-multiplicativos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| pgvector | pgvector | herramienta | activo | completo | sí | 2 | 2026-12-18 | 19 | nada |
| Pico verdadero | pico-verdadero | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pieza especulativa (spec) | pieza-especulativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pieza madre | pieza-madre | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Pig Latin | pig-latin | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pila de contexto | pila-de-contexto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pila de llamadas | pila-de-llamadas | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Pila TCP/IP | pila-tcp-ip | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Pilares de contenido | pilares-de-contenido | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Piloto en sombra | piloto-en-sombra | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Pinecone | pinecone | herramienta | activo | completo | sí | 2 | 2026-12-18 | 20 | nada |
| Pipeline de ML | pipeline-de-ml | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Pipeline de scikit-learn | pipeline-sklearn | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Pipeline de Transformers | pipeline-de-transformers | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pipeline de VFX | pipeline-de-vfx | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pipeline de voz en cascada | pipeline-en-cascada | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Pipeline intercalado | pipeline-intercalado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pipeline multi-índice | pipeline-multi-indice | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Pirámide de Minto | piramide-de-minto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pirámide de pruebas | piramide-de-pruebas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pitch | pitch | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| Pitch deck | pitch-deck | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Pivotar | pivotar | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Píxel | pixel | concepto | activo | básico | — | pendiente | — | 151 | ampliar, videos |
| Píxeles por pulgada | pixeles-por-pulgada | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| PKCE | pkce | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Placa final (end card) | placa-final | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Placa limpia | placa-limpia | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Plagio en mosaico | plagio-en-mosaico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plan B de demo | plan-b-de-demo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plan de adopción de IA | plan-de-adopcion-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plan de consulta | plan-de-consulta | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Plan de contenido narrativo | plan-de-contenido-narrativo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Plan de continuidad del negocio (BCP) | plan-de-continuidad-del-negocio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plan de investigación | plan-de-investigacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Plan de respuesta a incidentes | plan-de-respuesta-a-incidentes | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Plan de visibilidad en IA | plan-de-visibilidad-en-ia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Plan maestro de IA | plan-maestro-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plan técnico | plan-tecnico | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Planificación automática | planificacion-automatica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Planificación con código | planificacion-con-codigo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Planificación de movimiento con realimentación | planificacion-con-realimentacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Planificación de procesos | planificacion-de-procesos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Planificación inversa bayesiana | planificacion-inversa-bayesiana | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Planificación jerárquica (HTN) | planificacion-jerarquica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Planificación por escenarios | planificacion-por-escenarios | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Planilla de entrega | planilla-de-entrega | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Planilla de licencias | planilla-de-licencias | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Planitud diferencial | planitud-diferencial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Plano del equipo | plano-del-equipo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Plantilla de chat | plantilla-de-chat | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Plantilla de mensaje (WhatsApp) | plantilla-whatsapp | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Plantilla de prompt | plantilla-de-prompt | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Plantilla de recurso | plantilla-de-recurso | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plantilla y anclaje | plantilla-y-anclaje | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plasticidad dependiente del tiempo de disparo | plasticidad-dependiente-del-tiempo-de-disparo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Plataforma de campaña | plataforma-de-campana | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plataforma de Stewart-Gough | plataforma-de-stewart-gough | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Playwright MCP | playwright-mcp | herramienta | activo | básico | falta | pendiente | — | 3 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| pLDDT | plddt | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Plegado de constantes | plegado-de-constantes | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Plegado de consultas | plegado-de-consultas | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Plugin | plugin | concepto | activo | básico | — | pendiente | — | 41 | ampliar, videos |
| PnP (Perspective-n-Point) | perspective-n-point | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Pod | pod | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Poda alfa-beta | poda-alfa-beta | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Poda de modelos | poda-de-modelos | concepto | activo | básico | — | pendiente | — | 42 | ampliar, videos |
| Poda de particiones | poda-de-particiones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Poda de salidas de herramientas | poda-de-salidas-de-herramientas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Poda estructurada | poda-estructurada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Poka-yoke | poka-yoke | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Polimorfismo | polimorfismo | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Polimorfismo de un nucleótido (SNP) | polimorfismo-de-un-nucleotido | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Polinomio característico | polinomio-caracteristico | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Política de aprobación | politica-de-aprobacion | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Política de observación | politica-de-observacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Política de reentrenamiento | politica-de-reentrenamiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Política de referencia | politica-de-referencia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Política de uso aceptable de IA | politica-de-uso-aceptable-de-ia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Política del agente | politica-del-agente | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Política del mismo origen | politica-del-mismo-origen | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Política generalista | politica-generalista | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Política óptima | politica-optima | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| POMDP | pomdp | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Ponderación por verosimilitud | ponderacion-por-verosimilitud | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Pooling | pooling | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Pooling promedio | pooling-promedio | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Por qué ahora | por-que-ahora | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Portafolio de guionista | portafolio-de-guionista | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Portfolio | portfolio | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| Post-entrenamiento | post-entrenamiento | concepto | activo | básico | — | pendiente | — | 40 | ampliar, videos |
| Póster académico | poster-academico | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Póster científico | poster-cientifico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Póster de concepto | poster-de-concepto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Potencia estadística | potencia-estadistica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Potenciación del gradiente | potenciacion-del-gradiente | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Potencial relacionado con eventos | potencial-relacionado-con-eventos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Power BI Service | power-bi-service | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Power Query | power-query | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| PPO | ppo | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Práctica creativa | practica-creativa | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Pre-norm | pre-norm | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Pre-tokenización | pre-tokenizacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Prealimentación | prealimentacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Precedencia de configuración | precedencia-de-configuracion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Precedencia de reglas de permiso | precedencia-de-reglas-de-permiso | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Precio de la anarquía | precio-de-la-anarquia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Precio de reserva | precio-de-reserva | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Precio por tramos de largo de prompt | precio-por-tramos-de-largo-de-prompt | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Precisión (precision) | precision-metrica | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Precisión de citas | precision-de-citas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Precisión de contexto | precision-de-contexto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Precisión de llamadas a herramientas | precision-de-llamadas-a-herramientas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Precisión en k | precision-at-k | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Precisión promedio | precision-promedio | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Precondición | precondicion | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Predecir y optimizar | predecir-y-optimizar | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Predicción de la próxima acción | prediccion-de-la-proxima-accion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Predicción de la siguiente oración | prediccion-de-la-siguiente-oracion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Predicción de saltos | prediccion-de-saltos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Predicción de trayectorias | prediccion-de-trayectorias | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Predicción lineal | prediccion-lineal | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Predicción multitoken | prediccion-multitoken | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Preencabezado | preencabezado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Preentrenamiento | preentrenamiento | concepto | activo | básico | — | pendiente | — | 95 | ampliar, videos |
| Preferencia de entrenamiento y uso de IA generativa | preferencia-de-entrenamiento-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prefill | prefill | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Prefill por partes | prefill-por-partes | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Pregunta de doble cañón | pregunta-de-doble-canon | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pregunta de investigación | pregunta-de-investigacion | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Pregunta de negocio | pregunta-de-negocio | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Pregunta dramática | pregunta-dramatica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pregunta sugestiva | pregunta-sugestiva | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pregunta y respuesta | pregunta-y-respuesta | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Pregunta ¿Cómo podríamos...? | pregunta-como-podriamos | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Premultiplicación | premultiplicacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Preparación de los datos | preparacion-de-datos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Preparación para la IA | preparacion-para-la-ia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Presencia informativa | presencia-informativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Preset de Boards | preset-de-boards | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Presupuesto de atención | presupuesto-de-atencion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Presupuesto de contexto | presupuesto-de-contexto | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Presupuesto de créditos | presupuesto-de-creditos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Prevalencia | prevalencia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Primera mirada | primera-mirada | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Primitivas de MCP | primitiva-mcp | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Principio de inclusión y exclusión | principio-de-inclusion-exclusion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Principio de localidad | principio-de-localidad | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Principio de separación | principio-de-separacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Principio del mundo cerrado | principio-del-mundo-cerrado | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Principio del palomar | principio-del-palomar | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Principio del tamaño | principio-del-tamano | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Principio DRY | principio-dry | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Principios de ética de IA | principios-de-etica-de-ia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Principios inventivos | principios-inventivos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Principios SOLID | principios-solid | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Prior conjugado | prior-conjugado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Priorización de contexto | priorizacion-de-contexto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Priorización MoSCoW | priorizacion-moscow | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Privacidad al usar IA | privacidad-ia | concepto | activo | básico | — | pendiente | — | 172 | ampliar, videos |
| Privacidad diferencial | privacidad-diferencial | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Private Service Connect | private-service-connect | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Probabilidad a posteriori | probabilidad-a-posteriori | concepto | activo | básico | — | pendiente | — | 132 | ampliar, videos |
| Probabilidad a priori | probabilidad-a-priori | concepto | activo | básico | — | pendiente | — | 56 | ampliar, videos |
| Probabilidad condicional | probabilidad-condicional | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Probabilidad de absorción | probabilidad-de-absorcion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Probabilidad de cierre | probabilidad-de-cierre | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Probabilidad neutral al riesgo | probabilidad-neutral-al-riesgo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Problema AdWords | problema-adwords | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Problema de apertura | problema-de-apertura | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Problema de la parada | problema-de-la-parada | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Problema de la última milla (IA) | problema-de-la-ultima-milla | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Problema de satisfacción de restricciones (CSP) | csp | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Problema del huevo y la gallina de la IA | problema-del-huevo-y-la-gallina-de-la-ia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Problema del marco | problema-del-marco | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Problema del viajante | problema-del-viajante | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Problema inverso | problema-inverso | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Problema perverso | problema-perverso | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Problema relajado | problema-relajado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Problema SAT | problema-sat | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Problema XOR | problema-xor | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| Procedencia de contenido | procedencia-de-contenido | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Procedencia de datos | procedencia-de-datos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Procesamiento incremental | procesamiento-incremental | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Procesamiento masivamente paralelo | procesamiento-masivamente-paralelo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Procesamiento por lotes (batch) | procesamiento-por-lotes | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Procesamiento Privado (WhatsApp) | procesamiento-privado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proceso (sistema operativo) | proceso-so | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Proceso candidato | proceso-candidato | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Proceso de decisión de Markov (MDP) | proceso-de-decision-de-markov | concepto | activo | básico | — | pendiente | — | 49 | ampliar, videos |
| Proceso de Dirichlet | proceso-de-dirichlet | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Proceso de negocio | proceso-de-negocio | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Proceso del restaurante chino | proceso-del-restaurante-chino | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proceso estocástico | proceso-estocastico | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Proceso gaussiano | proceso-gaussiano | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Proceso KDD | proceso-kdd | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Producción creativa | produccion-creativa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Product backlog | product-backlog | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Producto cartesiano | producto-cartesiano | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Producto de exponenciales (PoE) | producto-de-exponenciales | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Producto de matrices | producto-de-matrices | concepto | activo | básico | — | pendiente | — | 44 | ampliar, videos |
| Producto escalar | producto-escalar | concepto | activo | básico | — | pendiente | — | 72 | ampliar, videos |
| Producto mínimo viable | producto-minimo-viable | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Producto vector-Jacobiano | producto-vector-jacobiano | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Producto vectorial | producto-vectorial | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Producto virtual | producto-virtual | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Profundidad de campo | profundidad-de-campo | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Profundización iterativa | profundizacion-iterativa | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Profundización técnica | profundizacion-tecnica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Programa de Langlands | programa-de-langlands | concepto | activo | completo | — | pendiente | — | 1 | videos (candidatos cargados) |
| Programa de lealtad | programa-de-lealtad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Programa estocástico en dos etapas | programa-estocastico-en-dos-etapas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Programación asíncrona (async/await) | programacion-asincrona | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Programación de conjuntos de respuestas | programacion-de-conjuntos-de-respuestas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Programación dinámica | programacion-dinamica | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Programación dinámica diferencial | programacion-dinamica-diferencial | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Programación extrema | programacion-extrema | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Programación funcional | programacion-funcional | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Programación lineal | programacion-lineal | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Programación lineal entera | programacion-lineal-entera | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Programación lógica | programacion-logica | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Programación N-versión | programacion-n-version | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Programación no determinista | programacion-no-determinista | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Programación orientada a objetos | programacion-orientada-a-objetos | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Prolog | prolog | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Promedio ponderado | promedio-ponderado | concepto | activo | básico | — | pendiente | — | 57 | ampliar, videos |
| Promesa | promesa | concepto | activo | básico | — | pendiente | — | 102 | ampliar, videos |
| Prompt (pedido) | prompt | concepto | activo | básico | — | 2 | — | 428 | ampliar |
| Prompt aumentado | prompt-aumentado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Prompt con integridad | prompt-con-integridad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prompt de imagen | prompt-de-imagen | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Prompt de inoculación | prompt-de-inoculacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prompt de movimiento | prompt-de-movimiento | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Prompt de rol | prompt-de-rol | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prompt de sistema | prompt-de-sistema | concepto | activo | básico | — | pendiente | — | 132 | ampliar, videos |
| Prompt dinámico | prompt-dinamico | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Prompt multimodal | prompt-multimodal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prompt tuning | prompt-tuning | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Prompts como código | prompts-como-codigo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Pronóstico de series de tiempo | pronostico-de-series-de-tiempo | concepto | activo | básico | — | pendiente | — | 57 | ampliar, videos |
| Pronóstico ingenuo | pronostico-ingenuo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Propagación de afinidad | propagacion-de-afinidad | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Propagación de creencias | propagacion-de-creencias | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Propagación de errores | propagacion-de-errores | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Propagación de etiquetas | propagacion-de-etiquetas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Propagación de expectativas | propagacion-de-expectativas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Propagación de intervalos | propagacion-de-intervalos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Propagación hacia adelante | propagacion-hacia-adelante | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Propensión y eficacia | propension-y-eficacia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Propiedad (property) | propiedad-python | concepto | activo | básico | — | pendiente | — | 196 | ampliar, videos |
| Propiedad de Markov | propiedad-de-markov | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Propiedad de vivacidad | propiedad-de-vivacidad | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Propiocepción | propiocepcion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Proposiciones como tipos | curry-howard | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Propuesta de proyecto | propuesta-de-proyecto | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Propuesta de tesis | propuesta-de-tesis | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Propuesta de valor | propuesta-de-valor | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Propuesta de valor al empleado | propuesta-de-valor-al-empleado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prosodia | prosodia | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Prospectiva tecnológica | prospectiva-tecnologica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Protección de push | proteccion-de-push | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Protocolo (typing.Protocol) | protocolo-python | concepto | activo | básico | — | pendiente | — | 103 | ampliar, videos |
| Protocolo de evaluación | protocolo-de-evaluacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Protocolo de respuesta | protocolo-de-respuesta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prototipado con IA | prototipado-con-ia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Prototipado en paralelo | prototipado-en-paralelo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Prototipo | prototipo | concepto | activo | básico | — | pendiente | — | 123 | ampliar, videos |
| Prototipo de conserje | prototipo-de-conserje | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proveedor de modelos | proveedor-de-modelos | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Provocación creativa | provocacion-creativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proxémica | proxemica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Próxima mejor acción | proxima-mejor-accion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Proxy de edición | proxy-de-edicion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proyección de cámara | proyeccion-de-camara | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proyección de presión | proyeccion-de-presion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proyección perspectiva | proyeccion-perspectiva | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proyecciones de índice | proyecciones-de-indice | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proyecto integrador | proyecto-integrador | concepto | activo | básico | — | pendiente | — | 34 | ampliar, videos |
| Proyector visual | proyector-visual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Proyectos (Claude y ChatGPT) | proyecto-asistente | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Prueba A/B | prueba-a-b | concepto | activo | básico | — | pendiente | — | 52 | ampliar, videos |
| Prueba de aceptación | prueba-de-aceptacion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Prueba de carga | prueba-de-carga | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Prueba de concepto | prueba-de-concepto | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Prueba de escritorio | prueba-de-escritorio | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Prueba de extremo a extremo | prueba-de-extremo-a-extremo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Prueba de hipótesis | prueba-de-hipotesis | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Prueba de humo | prueba-de-humo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Prueba de integración | prueba-de-integracion | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Prueba de McNemar | prueba-de-mcnemar | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Prueba de mutación | prueba-de-mutacion | concepto | activo | básico | — | 2 | — | 5 | ampliar |
| Prueba de participación | prueba-de-participacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Prueba de penetración | prueba-de-penetracion | concepto | activo | básico | — | 2 | — | 2 | ampliar |
| Prueba de permutación | prueba-de-permutacion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Prueba de razón de verosimilitudes | prueba-de-razon-de-verosimilitudes | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Prueba de regresión | prueba-de-regresion | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Prueba de signos | prueba-de-signos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Prueba de tarjeta | prueba-de-tarjeta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prueba de trabajo | prueba-de-trabajo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Prueba de Turing | prueba-de-turing | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Prueba de usabilidad | prueba-de-usabilidad | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Prueba de valor | prueba-de-valor | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prueba de Weisfeiler-Lehman | prueba-de-weisfeiler-lehman | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prueba del colega | prueba-del-colega | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Prueba del email | prueba-del-email | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prueba diferencial | prueba-diferencial | concepto | activo | completo | — | pendiente | — | 2 | videos |
| Prueba enfocada | prueba-enfocada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Prueba formal | prueba-formal | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Prueba HSD de Tukey | prueba-de-tukey | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prueba inestable | prueba-inestable | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Prueba log-rank | prueba-log-rank | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Prueba piloto | prueba-piloto | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Prueba t de Student | prueba-t | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Prueba t de Welch | prueba-t-de-welch | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Prueba T² de Hotelling | prueba-t2-de-hotelling | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Prueba U de Mann-Whitney | prueba-u-de-mann-whitney | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Prueba unitaria | prueba-unitaria | concepto | activo | básico | — | pendiente | — | 45 | ampliar, videos |
| Prueba z de dos proporciones | prueba-z-de-dos-proporciones | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Pruebas basadas en propiedades | pruebas-basadas-en-propiedades | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Pruebas metamórficas | pruebas-metamorficas | concepto | activo | completo | — | 2 | — | 1 | nada |
| Pseudocódigo | pseudocodigo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Pseudoinversa de Moore-Penrose | pseudoinversa-de-moore-penrose | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Pseudoverosimilitud | pseudoverosimilitud | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| PUCT | puct | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Puente entre redes | puente-entre-redes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Puerta de enlace de datos local | puerta-de-enlace-de-datos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Puerta trasera | puerta-trasera | concepto | activo | completo | — | pendiente | — | 14 | videos |
| Pull request | pull-request | concepto | activo | básico | — | pendiente | — | 70 | ampliar, videos |
| Puntaje de opinión media (MOS) | puntaje-de-opinion-media | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Puntaje de similitud | puntaje-de-similitud | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Puntaje Elo | puntaje-elo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Puntaje F1 | puntaje-f1 | concepto | activo | básico | — | pendiente | — | 60 | ampliar, videos |
| Puntaje por lotes | puntaje-por-lotes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Puntero | puntero | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Puntero inteligente | puntero-inteligente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Punto crítico | punto-critico | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Punto de caché | punto-de-cache | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Punto de control (checkpoint) | punto-de-control | concepto | activo | básico | — | pendiente | — | 93 | ampliar, videos |
| Punto de cresta | punto-de-cresta | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Punto de enganche del bucle | punto-de-enganche-del-bucle | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Punto de equilibrio | punto-de-equilibrio | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Punto de fuga | punto-de-fuga | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Punto de interrupción | punto-de-interrupcion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Punto de pedido | punto-de-pedido | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Punto de silla | punto-de-silla | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Punto en polígono | punto-en-poligono | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Punto flotante | punto-flotante | concepto | activo | básico | — | pendiente | — | 71 | ampliar, videos |
| Punto núcleo | punto-nucleo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Puntos de historia | puntos-de-historia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Puntos porcentuales | puntos-porcentuales | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Puntuación de Brier | puntuacion-de-brier | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Puntuación z | puntuacion-z | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Purgatorio de pilotos | purgatorio-de-pilotos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Pydantic | pydantic | herramienta | activo | básico | falta | pendiente | — | 36 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| PydanticAI | pydantic-ai | herramienta | activo | básico | falta | pendiente | — | 8 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| pytest | pytest | herramienta | activo | básico | falta | pendiente | — | 32 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| PyTorch | pytorch | herramienta | activo | básico | falta | pendiente | — | 118 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Q-learning | q-learning | concepto | activo | básico | — | pendiente | — | 32 | ampliar, videos |
| Qdrant | qdrant | herramienta | activo | completo | sí | 2 | 2026-12-18 | 14 | nada |
| QK-Clip | qk-clip | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| QK-norm | qk-norm | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| QLoRA | qlora | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Query fan-out (dividir la búsqueda) | query-fan-out | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Questorming | questorming | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Quicksort | quicksort | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Qwen | qwen | modelo | activo | completo | — | pendiente | 2026-12-19 | 29 | videos |
| R-hat | r-hat | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Raccord | raccord | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Racionalidad | racionalidad | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Radiancia | radiancia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| RadixAttention | radixattention | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Raft | raft | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| RAG (generación aumentada por recuperación) | rag | concepto | activo | básico | — | 2 | — | 202 | ampliar |
| RAG agéntico | rag-agentico | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| RAG multisalto | rag-multisalto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| RAGAS | ragas | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Ragged Paged Attention | ragged-paged-attention | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Raíces escribibles | raices-escribibles | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| RAII | raii | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Raíz de la unidad | raiz-de-la-unidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Raíz del error cuadrático medio | raiz-del-error-cuadratico-medio | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Ralph Loop | ralph-loop | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Rama de Git | rama-git | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Rama protegida | rama-protegida | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Ramificación y acotamiento | ramificacion-y-acotamiento | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Rango bajo | rango-bajo | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Rango de LoRA | rango-de-lora | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Rango de una matriz | rango-de-una-matriz | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Rango dinámico alto (HDR) | rango-dinamico-alto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Rango intercuartílico (IQR) | rango-intercuartilico | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Rango intrínseco | rango-intrinseco | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Rango NVTX | nvtx | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ranking de menciones | ranking-de-menciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| RANSAC | ransac | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Ranura | ranura | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| RAPTOR | raptor | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Rasterización | rasterizacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Rastreo web | rastreo-web | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Razón actualización/peso | relacion-actualizacion-peso | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Razón de contraste | razon-de-contraste | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Razón de ganancia | razon-de-ganancia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Razón de odds | razon-de-odds | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Razonamiento | razonamiento | concepto | activo | básico | — | 2 | — | 229 | ampliar |
| Razonamiento automatizado | razonamiento-automatizado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Razonamiento deductivo | razonamiento-deductivo | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Razonamiento inductivo | razonamiento-inductivo | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| RDF | rdf | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Re-enmascarado | re-enmascarado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| ReAct | react | concepto | activo | básico | — | pendiente | — | 48 | ampliar, videos |
| README | readme | concepto | activo | básico | — | pendiente | — | 102 | ampliar, videos |
| Reasignación de parámetros | reasignacion-de-parametros | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Rebanada vertical | rebanada-vertical | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Recall (exhaustividad) | recall | concepto | activo | básico | — | pendiente | — | 123 | ampliar, videos |
| Recall de contexto | recall-de-contexto | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Recall@k | recall-at-k | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Receptor IMSI | receptor-imsi | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Rechazo sin revisión | rechazo-sin-revision | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Recocido de la tasa de aprendizaje | recocido-de-la-tasa-de-aprendizaje | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Recocido simulado | recocido-simulado | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Recoloreado generativo | recoloreado-generativo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Recompensa | recompensa | concepto | activo | básico | — | pendiente | — | 104 | ampliar, videos |
| Recompensa de formato | recompensa-de-formato | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Recompensa implícita | recompensa-implicita | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Recompensas verificables | recompensas-verificables | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Recómputo selectivo de KV | recomputo-selectivo-de-kv | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Reconocimiento de emociones | reconocimiento-de-emociones | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Reconocimiento de entidades nombradas (NER) | ner | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Reconocimiento de voz | reconocimiento-voz | concepto | activo | básico | — | pendiente | — | 100 | ampliar, videos |
| Reconocimiento óptico de caracteres (OCR) | ocr | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Recorte de gradiente | recorte-de-gradiente | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Recreación facial | recreacion-facial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Recuperación ante caídas | recuperacion-ante-caidas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Recuperación contextual (contextual retrieval) | recuperacion-contextual | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Recuperación densa | recuperacion-densa | concepto | activo | básico | — | pendiente | — | 44 | ampliar, videos |
| Recuperación dispersa (léxica) | recuperacion-dispersa | concepto | activo | básico | — | pendiente | — | 40 | ampliar, videos |
| Recuperación en dos etapas | recuperacion-en-dos-etapas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Recuperación entre modalidades | recuperacion-entre-modalidades | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Recuperación jerárquica | recuperacion-jerarquica | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Recuperación justo a tiempo | recuperacion-justo-a-tiempo | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Recuperación multiconsulta (multi-query) | recuperacion-multiconsulta | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Recuperador (retriever) | recuperador | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Recuperador de autoconsulta | recuperador-de-autoconsulta | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Recursión | recursion | concepto | activo | básico | — | pendiente | — | 71 | ampliar, videos |
| Recurso vinculado | recurso-vinculado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Red bayesiana | red-bayesiana | concepto | activo | básico | — | pendiente | — | 35 | ampliar, videos |
| Red bayesiana dinámica | red-bayesiana-dinamica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Red convolucional (CNN) | red-convolucional | concepto | activo | básico | — | pendiente | — | 86 | ampliar, videos |
| Red convolucional de grafos | red-convolucional-de-grafos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Red de contratos | red-de-contratos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Red de decisión | red-de-decision | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Red de funciones de base radial | red-de-funciones-de-base-radial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Red de Hopfield | red-de-hopfield | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Red de mundo pequeño | red-de-mundo-pequeno | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Red de paso de mensajes | red-de-paso-de-mensajes | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Red de Petri | red-de-petri | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Red de política | red-de-politica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Red de valor | red-de-valor | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Red generativa adversarial (GAN) | red-generativa-adversarial | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Red libre de escala | red-libre-de-escala | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Red neuronal | red-neuronal | concepto | activo | básico | — | 2 | — | 210 | ampliar |
| Red neuronal de grafos (GNN) | red-neuronal-de-grafos | concepto | activo | completo | — | pendiente | — | 13 | videos |
| Red neuronal informada por la física (PINN) | red-neuronal-informada-por-la-fisica | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Red objetivo | red-objetivo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Red prototípica | red-prototipica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Red recurrente (RNN) | red-recurrente | concepto | activo | básico | — | pendiente | — | 57 | ampliar, videos |
| Red residual | red-residual | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Red semántica | red-semantica | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Red siamesa | red-siamesa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Red teaming | red-teaming | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Redacción de secretos | redaccion-de-secretos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Redes definidas por software | redes-definidas-por-software | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Redirección en curso | redireccion-en-curso | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Redis | redis | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Rediseño de flujos de trabajo | rediseno-de-flujos-de-trabajo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Reducción absoluta del riesgo | reduccion-absoluta-del-riesgo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Reducción de dimensionalidad | reduccion-de-dimensionalidad | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Reducción entre problemas | reduccion-de-problemas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Reducción sucesiva a la mitad | reduccion-sucesiva-a-la-mitad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Reductor (reducer) | reductor | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| reductor de estado (reducer) | reductor-de-estado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Reencuadre | reencuadre | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Reescritura de consultas | reescritura-de-consultas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Reescritura de página uno | reescritura-de-pagina-uno | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Reescritura de términos | reescritura-de-terminos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Reetiquetado retrospectivo | reetiquetado-retrospectivo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Refactorización | refactorizacion | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Referencia anafórica | referencia-anaforica | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Referencia de composición | referencia-de-composicion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Referencia de estilo | referencia-de-estilo | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Referencia de estructura | referencia-de-estructura | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Referencia de personaje | referencia-de-personaje | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Reflectancia lambertiana | reflectancia-lambertiana | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Reflection AI | reflection-ai | empresa | activo | completo | — | pendiente | 2026-12-23 | 1 | videos |
| Reflexion | reflexion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Región de atracción | region-de-atraccion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Registro de auditoría | registro-de-auditoria | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Registro de decisiones de arquitectura | registro-de-decisiones-de-arquitectura | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Registro de decisiones éticas | registro-de-decisiones-eticas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Registro de escritura anticipada | registro-de-escritura-anticipada | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Registro de herramientas | registro-de-herramientas | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Registro de imágenes | registro-de-imagenes | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Registro de invocaciones | registro-de-invocaciones | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Registro de modelos | registro-de-modelos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Registro de postulaciones | registro-de-postulaciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Registro de recuperación | registro-de-recuperacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Registro de riesgos | registro-de-riesgos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Registro de tareas | registro-de-tareas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Registro de usos de IA | registro-de-usos-de-ia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Registro MCP | registro-mcp | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Regla 10-20-70 | regla-10-20-70 | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Regla de Bayes | regla-de-bayes | concepto | activo | básico | — | pendiente | — | 38 | ampliar, videos |
| Regla de denegación | regla-de-denegacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Regla de despacho | regla-de-despacho | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Regla de escalado lineal | regla-de-escalado-lineal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Regla de Freedman-Diaconis | regla-de-freedman-diaconis | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Regla de L'Hôpital | regla-de-lhopital | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Regla de la cadena | regla-de-la-cadena | concepto | activo | básico | — | pendiente | — | 47 | ampliar, videos |
| Regla de los 180 grados | regla-de-los-180-grados | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Regla de los tercios | regla-de-los-tercios | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Regla de Mosca | regla-de-mosca | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Regla de negocio | regla-de-negocio | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Regla de permiso | regla-de-permiso | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Regla de producción | regla-de-produccion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Regla de saturación | regla-de-saturacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Regla de seis | regla-de-seis | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Regla de Simpson | regla-de-simpson | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Regla de tres | regla-de-tres | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Regla de Tukey | regla-de-tukey | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Regla de uso | regla-de-uso | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Regla por ruta | regla-por-ruta | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Reglas de asociación | reglas-de-asociacion | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Reglas de Cursor | reglas-de-cursor | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Regresión de Nadaraya-Watson | regresion-de-nadaraya-watson | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Regresión discontinua | regresion-discontinua | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Regresión hedónica | regresion-hedonica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Regresión isotónica | regresion-isotonica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Regresión lineal | regresion-lineal | concepto | activo | básico | — | pendiente | — | 72 | ampliar, videos |
| Regresión localmente ponderada | regresion-localmente-ponderada | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Regresión logística | regresion-logistica | concepto | activo | básico | — | pendiente | — | 118 | ampliar, videos |
| Regresión polinómica | regresion-polinomica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Regresión ridge con kernel | regresion-ridge-con-kernel | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Regret matching | regret-matching | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Regulador lineal cuadrático | regulador-lineal-cuadratico | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Regularización | regularizacion | concepto | activo | básico | — | pendiente | — | 93 | ampliar, videos |
| Regularización por consistencia | regularizacion-por-consistencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Reidentificación | reidentificacion | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Reiluminación | reiluminacion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Reinicio por velocidad | reinicio-por-velocidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Relación binaria | relacion-binaria | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Relación datos-tinta | relacion-datos-tinta | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Relación de aspecto | relacion-de-aspecto | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Relación de aspecto del ojo | relacion-de-aspecto-del-ojo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Relación de equivalencia | relacion-de-equivalencia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Relación señal-ruido | relacion-senal-ruido | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Relaciones públicas digitales | relaciones-publicas-digitales | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Relajación de borrados | relajacion-de-borrados | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Relajación lineal | relajacion-lineal | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Relativa reducida | relativa-reducida | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Relevancia de la respuesta | relevancia-de-la-respuesta | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Relevancia del contexto | relevancia-del-contexto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Relevancia marginal máxima (MMR) | relevancia-marginal-maxima | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Relleno dinámico | relleno-dinamico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Relleno generativo | relleno-generativo | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Reloj de Lamport | reloj-de-lamport | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Reloj vectorial | reloj-vectorial | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| ReLU (unidad lineal rectificada) | relu | concepto | activo | básico | — | pendiente | — | 49 | ampliar, videos |
| Remarketing dinámico | remarketing-dinamico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Remix de imágenes | remix-de-imagenes | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Remuestreo de baja varianza | remuestreo-de-baja-varianza | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Remuestreo temporal | remuestreo-temporal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Renderizado volumétrico | renderizado-volumetrico | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Rendición de cuentas | rendicion-de-cuentas | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Rendición de cuentas algorítmica | rendicion-de-cuentas-algoritmica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Rendimiento aprovisionado | rendimiento-aprovisionado | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Rendimiento logarítmico | rendimiento-logaritmico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Rendimientos crecientes a escala | rendimientos-crecientes | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Rendimientos decrecientes de los datos | rendimientos-decrecientes-de-los-datos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Renta básica universal | renta-basica-universal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Reparto de ingresos | reparto-de-ingresos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Repetición de experiencia | repeticion-de-experiencia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Replanificación | replanificacion | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Réplica digital | replica-digital | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Replicación de bases de datos | replicacion-de-bases-de-datos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Reporte de clasificación | reporte-de-clasificacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Repositorio | repositorio | concepto | activo | básico | — | 2 | — | 286 | ampliar |
| Repositorio sombra | repositorio-sombra | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Representación coordinada | representacion-coordinada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Representación del conocimiento | representacion-del-conocimiento | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Representación intermedia | representacion-intermedia | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Reproducibilidad | reproducibilidad | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Requerimiento funcional | requerimiento-funcional | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Requerimiento no funcional | requerimiento-no-funcional | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Requisito no negociable | requisito-no-negociable | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Reranker semántico | reranker-semantico | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Reranking (reordenamiento) | reranking | concepto | activo | básico | — | pendiente | — | 54 | ampliar, videos |
| Reseña falsa | resena-falsa | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Reseteo creativo | reseteo-creativo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Residuo de la regresión | residuo-de-regresion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Resolución de conflictos (reglas) | resolucion-de-conflictos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Resolución de correferencias | resolucion-de-correferencias | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Resolución de la intención | resolucion-de-la-intencion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Resolución dinámica | resolucion-dinamica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Resolvedor SMT | resolvedor-smt | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Resonancia emocional | resonancia-emocional | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Responsabilidad | responsabilidad | concepto | activo | básico | — | pendiente | — | 134 | ampliar, videos |
| Responsable del despliegue | responsable-del-despliegue | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Responses API | api-de-respuestas | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Respuesta a los revisores | respuesta-a-revisores | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Respuesta a preguntas extractiva | respuesta-a-preguntas-extractiva | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Respuesta visual a preguntas | respuesta-visual-a-preguntas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Restricción blanda | restriccion-blanda | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Restricción creativa | restriccion-creativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Restricción de precedencia | restriccion-de-precedencia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Restricción de rango | restriccion-de-rango | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Restricción holonómica | restriccion-holonomica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Restricción no holonómica | restriccion-no-holonomica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Restricciones duras | restricciones-duras | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Restricciones naturales y artificiales | restricciones-naturales | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Resultado de herramienta | resultado-de-herramienta | concepto | activo | básico | — | pendiente | — | 49 | ampliar, videos |
| Resultado de herramienta con error | resultado-de-herramienta-con-error | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Resultados potenciales | resultados-potenciales | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Resumen de audio | resumen-de-audio | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Resumen de cinco números | resumen-de-cinco-numeros | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Resumen ejecutivo | resumen-ejecutivo | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Retargeting | retargeting | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Retención cero de datos | retencion-cero-de-datos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Retención de audiencia | retencion-de-audiencia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Retención de datos del proveedor | retencion-de-datos-del-proveedor | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Retorno de la inversión (ROI) | retorno-de-la-inversion | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Retorno descontado | retorno-descontado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Retornos a la I+D de software | retornos-a-la-id-de-software | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Retroalimentación | retroalimentacion | concepto | activo | básico | — | pendiente | — | 52 | ampliar, videos |
| Retroalimentación externa | retroalimentacion-externa | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Retroalimentación implícita | retroalimentacion-implicita | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Retroceso catastrófico | retroceso-catastrofico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Retropropagación | retropropagacion | concepto | activo | básico | — | pendiente | — | 72 | ampliar, videos |
| Retropropagación en el tiempo | retropropagacion-en-el-tiempo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Retrospectiva del sprint | retrospectiva-del-sprint | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Retrotraducción | retrotraduccion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Reunión de preproducción (PPM) | reunion-de-preproduccion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Reunir, actuar y verificar | ciclo-reunir-actuar-verificar | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Reutilización adaptativa | reutilizacion-adaptativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Revaloración de lo artesanal | revaloracion-de-lo-artesanal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Revisión adversarial | revision-adversarial | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Revisión cruzada | revision-cruzada | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Revisión de código | revision-de-codigo | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Revisión de código con IA | revision-de-codigo-con-ia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Revisión de diseño | revision-de-diseno | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Revisión de literatura | revision-de-literatura | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Revisión de seguridad | revision-de-seguridad | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Revisión del sprint | revision-del-sprint | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Revisión doble ciego | revision-doble-ciego | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Revisión por pares | revision-por-pares | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| ReWOO | rewoo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Riesgo crediticio | riesgo-crediticio | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Riesgo minimax | riesgo-minimax | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Riesgo moral | riesgo-moral | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Riesgo relativo | riesgo-relativo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Riesgo reputacional | riesgo-reputacional | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Riesgo residual | riesgo-residual | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| RIPPER | ripper | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| RL asíncrono | rl-asincrono | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| RL basado en modelos | rl-basado-en-modelos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| RL condicionado a metas | rl-condicionado-a-metas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| RL fuera de política | rl-fuera-de-politica | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| RL sin modelo | rl-sin-modelo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| RLAIF | rlaif | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| RLHF | rlhf | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| RMSNorm | rmsnorm | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| RMSprop | rmsprop | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Roadmap de adopción | roadmap-de-adopcion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| ROAS | roas | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| ROAS incremental | roas-incremental | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Robot colaborativo (cobot) | robot-colaborativo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Robot móvil autónomo (AMR) | robot-movil-autonomo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| robot_state_publisher | robot-state-publisher | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Robótica blanda | robotica-blanda | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Robótica como servicio | robotica-como-servicio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| robots.txt | robots-txt | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Rollback | rollback | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Rollout | rollout | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Ronda de preguntas | ronda-de-preguntas | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Rondas de cambios | rondas-de-cambios | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Room tone | room-tone | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| RoPE (codificación posicional rotatoria) | rope | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| ROS | ros | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Rotación varimax | rotacion-varimax | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Rotación voluntaria | rotacion-voluntaria | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Rotoscopia | rotoscopia | concepto | activo | básico | — | pendiente | — | 79 | ampliar, videos |
| ROUGE | rouge | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Round robin | round-robin | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Router (red de compuertas) | router | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Routing de modelos | routing-de-modelos | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| RPA | rpa | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| RRT | rrt | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| RTT (tiempo de ida y vuelta) | rtt | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Rúbrica de evaluación | rubrica-de-evaluacion | concepto | activo | básico | — | pendiente | — | 86 | ampliar, videos |
| Rueda mecanum | rueda-mecanum | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Rueda omni | rueda-omni | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ruido blanco | ruido-blanco | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| RunContext | runcontext | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ruptura del palo | ruptura-del-palo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ruta de festivales | ruta-de-festivales | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ruteo de vehículos con ventanas horarias | ruteo-de-vehiculos-con-ventanas-horarias | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Rutina de servicio de interrupción | rutina-de-servicio-de-interrupcion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| SAFE (acuerdo de inversión) | safe | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sal criptográfica | sal-criptografica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Salida de error | salida-de-error | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Salida de tipos seguros | salida-de-tipos-seguros | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Salida estructurada | salida-estructurada | concepto | activo | básico | — | pendiente | — | 108 | ampliar, videos |
| Sandbagging | sandbagging | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sandbox (entorno aislado) | sandbox | concepto | activo | básico | — | pendiente | — | 88 | ampliar, videos |
| Sandbox del sistema operativo | sandbox-del-sistema-operativo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Sándwich de instrucciones | sandwich-de-instrucciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sangrado | sangrado-de-imprenta | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Saturación de frecuencia de término | saturacion-de-frecuencia-de-termino | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Saturación de un benchmark | saturacion-de-benchmark | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Saturación teórica | saturacion-teorica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| SCAMPER | scamper | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| scikit-learn | scikit-learn | herramienta | activo | básico | falta | pendiente | — | 102 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Scratchpad | scratchpad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Scrum | scrum | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| SDK | sdk | concepto | activo | básico | — | pendiente | — | 114 | ampliar, videos |
| SDK de agentes | sdk-de-agentes | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Search Console | google-search-console | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Secreto (credencial) | secreto-credencial | concepto | activo | básico | — | pendiente | — | 112 | ampliar, videos |
| Secreto de red | secreto-de-red | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Secreto del repositorio | secreto-del-repositorio | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Secuencia de parada | secuencia-de-parada | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Secure AI Framework (SAIF) | saif | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Segmentación de clientes | segmentacion-de-clientes | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Segmentación de imágenes | segmentacion-de-imagenes | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Segmentación de la lista | segmentacion-de-listas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Segmentación de oraciones | segmentacion-de-oraciones | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Segregación de funciones | segregacion-de-funciones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Seguimiento de experimentos | seguimiento-de-experimentos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Seguimiento de flujo de información | seguimiento-de-flujo-de-informacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Seguimiento del estado del diálogo | seguimiento-del-estado-del-dialogo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Seguimiento posventa | seguimiento-posventa | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Segundo cerebro | segundo-cerebro | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Seguridad a nivel de fila | seguridad-a-nivel-de-fila | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Seguridad desde el diseño | seguridad-desde-el-diseno | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Seguridad en IA | seguridad-ia | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Seguridad psicológica | seguridad-psicologica | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Seis componentes del harness | seis-componentes-del-harness | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Selección adversa | seleccion-adversa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Selección automática de escala | seleccion-automatica-de-escala | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Selección de características | seleccion-de-caracteristicas | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Selección de herramientas creativas | seleccion-de-herramientas-creativas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Selección de modelo | seleccion-de-modelo | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Selección generativa (GenSelect) | seleccion-generativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Selección y ordenamiento | seleccion-y-ordenamiento | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Selector de ejemplos | selector-de-ejemplos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Semántica de modelos estables | semantica-de-modelos-estables | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Semi-join | semi-join | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Semianillo | semianillo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Semilla aleatoria | semilla-aleatoria | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Semivariograma | semivariograma | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Señal de escucha (backchannel) | senal-de-escucha | concepto | activo | completo | — | pendiente | — | 2 | videos |
| Señal de seguimiento | senal-de-seguimiento | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Señalización discursiva | senalizacion-discursiva | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Sensado comprimido | sensado-comprimido | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Sensibilidad de una consulta | sensibilidad-de-una-consulta | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| SentencePiece | sentencepiece | herramienta | activo | básico | falta | pendiente | — | 4 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Sentencia match | sentencia-match | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Sentir-planificar-actuar | sentir-planificar-actuar | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Señuelo (honeypot) | senuelo-honeypot | concepto | activo | básico | — | 2 | — | 2 | ampliar |
| SEO | seo | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| SEO basado en entidades | seo-de-entidades | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Separabilidad de un benchmark | separabilidad-de-benchmark | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Separación de privilegios | separacion-de-privilegios | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Separación de variables | separacion-de-variables | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Separador decimal | separador-decimal | concepto | activo | básico | — | pendiente | — | 21 | ampliar, videos |
| Seq2seq | seq2seq | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Serendipia | serendipia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Serializabilidad | serializabilidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Serialización | serializacion | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Serie convergente | serie-convergente | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Serie de Fourier | serie-de-fourier | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Serie de pandas | serie-pandas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Serie de Taylor | serie-de-taylor | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Serie geométrica | serie-geometrica | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Servicio de ROS | servicio-ros | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Servidor de parámetros | servidor-de-parametros | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Servidor de parámetros de ROS | servidor-de-parametros-ros | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Servidor de referencia de MCP | servidor-de-referencia-mcp | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Servidor MCP | servidor-mcp | concepto | activo | básico | — | pendiente | — | 65 | ampliar, videos |
| Sesgo algorítmico | sesgo-algoritmico | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Sesgo cognitivo | sesgo-cognitivo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sesgo cultural | sesgo-cultural | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sesgo de automatización | sesgo-de-automatizacion | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Sesgo de confirmación | sesgo-de-confirmacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Sesgo de deseabilidad social | sesgo-de-deseabilidad-social | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sesgo de exposición | sesgo-de-exposicion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Sesgo de fusión | sesgo-de-fusion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sesgo de logits | sesgo-de-logits | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sesgo de popularidad | sesgo-de-popularidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sesgo de reloj | sesgo-de-reloj | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sesgo de selección | sesgo-de-seleccion | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Sesgo de selección en contratación | sesgo-de-seleccion-en-contratacion | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Sesgo del giróscopo | sesgo-del-giroscopo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sesgo del statu quo | sesgo-del-statu-quo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sesgo evitable | sesgo-evitable | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sesgo inductivo | sesgo-inductivo | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Sesgos del LLM juez | sesgos-del-juez | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Seudonimización | seudonimizacion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| SGD local | sgd-local | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| SGLang | sglang | herramienta | activo | básico | falta | pendiente | — | 7 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Shapley muestreado | shapley-muestreado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Shuffle | shuffle | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Siete tramas básicas | siete-tramas-basicas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| SigLIP | siglip | modelo | activo | básico | — | pendiente | — | 3 | ampliar, fecha de revisión, videos |
| Símbolos de Christoffel | simbolos-de-christoffel | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| SIMD | simd | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| SimHash | simhash | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Similitud coseno | similitud-coseno | concepto | activo | básico | — | pendiente | — | 54 | ampliar, videos |
| Similitud semántica | similitud-semantica | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Simulación de eventos discretos | simulacion-de-eventos-discretos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Simulación de Monte Carlo | simulacion-de-monte-carlo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Simulación de multitudes | simulacion-de-multitudes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Simulación de voz | simulacion-de-voz | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sincronización CUDA | sincronizacion-cuda | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sincronización de hilos | sincronizacion-de-hilos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sincronización labial | sincronizacion-labial | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Sinéctica | sinectica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Singularidad cinemática | singularidad-cinematica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Síntesis con IA | sintesis-con-ia | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Síntesis concatenativa | sintesis-concatenativa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Síntesis de cuerpo completo | sintesis-de-cuerpo-completo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Síntesis de datos agénticos | sintesis-de-datos-agenticos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Síntesis de programas | sintesis-de-programas | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Síntesis de vistas nuevas | sintesis-de-vistas-nuevas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Síntesis de voz | sintesis-de-voz | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Síntesis lógica | sintesis-logica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sintonía coseno | sintonia-coseno | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Sistema agéntico | sistema-agentico | concepto | activo | básico | — | pendiente | — | 29 | ampliar, videos |
| Sistema basado en reglas | sistema-basado-en-reglas | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Sistema binario | sistema-binario | concepto | activo | básico | — | pendiente | — | 82 | ampliar, videos |
| Sistema ciberfísico | sistema-ciberfisico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Sistema cognitivo | sistema-cognitivo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Sistema con estado | sistema-con-estado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sistema de archivos | sistema-de-archivos | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Sistema de archivos distribuido | sistema-de-archivos-distribuido | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Sistema de diálogo orientado a tareas | sistema-de-dialogo-orientado-a-tareas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sistema de diseño | sistema-de-diseno | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Sistema de ecuaciones lineales | sistema-de-ecuaciones-lineales | concepto | activo | básico | — | pendiente | — | 35 | ampliar, videos |
| Sistema de gestión de bases de datos (SGBD) | sgbd | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Sistema de gestión de IA | sistema-de-gestion-de-ia | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Sistema de IA compuesto | sistema-de-ia-compuesto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sistema de IA de alto riesgo | sistema-de-ia-de-alto-riesgo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sistema de información | sistema-de-informacion | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Sistema de recomendación | sistema-de-recomendacion | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Sistema de referencia de coordenadas | sistema-de-referencia-de-coordenadas | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Sistema de registro único | sistema-de-registro | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Sistema de seguimiento de candidatos (ATS) | ats | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sistema de segundo orden | sistema-de-segundo-orden | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sistema de un solo agente | sistema-de-un-solo-agente | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Sistema distribuido | sistema-distribuido | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Sistema experto | sistema-experto | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Sistema hexadecimal | sistema-hexadecimal | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Sistema multiagente | multiagente | concepto | activo | básico | — | pendiente | — | 91 | ampliar, videos |
| Sistema operativo | sistema-operativo | concepto | activo | básico | — | pendiente | — | 77 | ampliar, videos |
| Sistema operativo de tiempo real | sistema-operativo-de-tiempo-real | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sistema subactuado | sistema-subactuado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Sitemap | sitemap | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Sitio estático | sitio-estatico | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Sizzle reel | sizzle-reel | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Skill | skill | concepto | activo | básico | — | pendiente | — | 93 | ampliar, videos |
| Skill bifurcada | skill-bifurcada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Skill de invocación manual | skill-de-invocacion-manual | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Skillset | skillset | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Skinning por mezcla lineal | skinning-por-mezcla-lineal | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Skolemización | skolemizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| SLAM | slam | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| SLH-DSA | slh-dsa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Slice de TPU | slice-de-tpu | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Slicing | slicing | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Slurm | slurm | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| smolagents | smolagents | herramienta | activo | básico | falta | pendiente | — | 1 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| SmolVLA | smolvla | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| SMTP | smtp | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Snapshot de modelo | snapshot-de-modelo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| SNMP | snmp | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Soberanía vocal | soberania-vocal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Soberbia de AutoML | soberbia-de-automl | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sobreajuste | sobreajuste | concepto | activo | básico | — | pendiente | — | 117 | ampliar, videos |
| Sobreajuste a la validación | sobreajuste-a-la-validacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sobreajuste al arnés | sobreajuste-al-arnes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sobredependencia | sobredependencia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sobremuestreo | sobremuestreo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Sobrepico | sobrepico | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Sobrerrechazo | sobrerrechazo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sobrescritura de métodos | sobrescritura-de-metodos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sobresuavizado | sobresuavizado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sobretokenización | sobretokenizacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sobretrazado | sobretrazado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Soft Actor-Critic (SAC) | soft-actor-critic | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Softmax | softmax | concepto | activo | básico | — | pendiente | — | 109 | ampliar, videos |
| Softmax en línea | softmax-en-linea | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Software como dispositivo médico | software-como-dispositivo-medico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Software efímero | software-efimero | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| SOLAP | solap | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Solapamiento entre chunks | solapamiento-entre-chunks | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Solicitud compilada | solicitud-compilada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Solicitud de propuesta (RFP) | solicitud-de-propuesta | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Solución de sistema | solucion-de-sistema | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Solución oráculo | solucion-oraculo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Solución puntual | solucion-puntual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Solver de optimización | solver-de-optimizacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sombra de contacto | sombra-de-contacto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Sombras clásicas | sombras-clasicas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sonda de luz | sonda-de-luz | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sonda lineal | sonda-lineal | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Span | span | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| SPARQL | sparql | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| SparseCore | sparsecore | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Spec drift | spec-drift | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Spike sorting | spike-sorting | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Splash Attention | splash-attention | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Spline cúbico | spline-cubico | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Spline de suavizado | spline-de-suavizado | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Spotlighting | spotlighting | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sprint | sprint | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| SQL | sql | concepto | activo | básico | — | pendiente | — | 119 | ampliar, videos |
| SRAM en chip | sram-en-chip | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| SRDF | srdf | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| SSML | ssml | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Stack de aplicaciones LLM | stack-de-aplicaciones-llm | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Stack de datos moderno | stack-de-datos-moderno | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Stemming | stemming | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Stems de mezcla | stems-de-mezcla | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Stock de seguridad | stock-de-seguridad | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Storyboard | storyboard | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Storytelling con datos | storytelling-con-datos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Storytelling de marca | storytelling-de-marca | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| STP (segmentación, targeting y posicionamiento) | stp-marketing | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Streaming (tiempo real) | streaming | concepto | activo | básico | — | pendiente | — | 151 | ampliar, videos |
| Streaming fino de herramientas | streaming-fino-de-herramientas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Streamlit | streamlit | herramienta | activo | básico | falta | pendiente | — | 5 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Stride y padding | stride-y-padding | concepto | activo | básico | — | pendiente | — | 24 | ampliar, videos |
| STRIPS | strips | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Student Project Tracker | student-project-tracker | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Styleframe | styleframe | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Suavizado aleatorizado | suavizado-aleatorizado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Suavizado de etiquetas | suavizado-de-etiquetas | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Suavizado de Laplace | suavizado-de-laplace | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Suavizado exponencial | suavizado-exponencial | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Suavizador lineal | suavizador-lineal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sub-prompts | sub-prompts | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Subagente | subagente | concepto | activo | básico | — | pendiente | — | 82 | ampliar, videos |
| Subagente Explore | subagente-explore | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Subagente personalizado | subagente-personalizado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Subajuste | subajuste | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Subasta generalizada de segundo precio | subasta-de-segundo-precio-generalizada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Subespacio | subespacio | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| Submuestreo de palabras frecuentes | submuestreo-de-palabras-frecuentes | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Subpalabra | subpalabra | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Subtexto | subtexto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Subtitulado de imágenes | subtitulado-de-imagenes | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Subtitulado denso | subtitulado-denso | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| SUCI | suci | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sufijo adversarial | sufijo-adversarial | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Suite de evaluación | suite-de-evaluacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Suma de Minkowski | suma-de-minkowski | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Suma de Riemann | suma-de-riemann | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Suma prefija (scan) | suma-prefija | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Sumador completo | sumador-completo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Sumador de acarreo anticipado | sumador-de-acarreo-anticipado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Sumador de acarreo en cascada | sumador-de-acarreo-en-cascada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Superficie de costo | superficie-de-costo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Supermente | supermente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Superpíxel | superpixel | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Superpoblación | superpoblacion-de-preguntas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Superposición (de características) | superposicion | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| Superresolución | superresolucion | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Supervisión de resultados | supervision-de-resultados | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Supervisión distante | supervision-distante | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Supervisión escalable | supervision-escalable | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Supervisión humana | supervision-humana | concepto | activo | básico | — | pendiente | — | 33 | ampliar, videos |
| Supresión de derrame | despill | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Supresión de no máximos | supresion-de-no-maximos | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Supuesto más riesgoso | supuesto-mas-riesgoso | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Supuesto sobre el entorno | supuesto-sobre-el-entorno | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sustantivo compuesto | sustantivo-compuesto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Sustracción de fondo | sustraccion-de-fondo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| SVD aleatorizada | svd-aleatorizada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| SWE-bench | swe-bench | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| SwiGLU | swiglu | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| t-SNE | t-sne | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Tabla de bloques | tabla-de-bloques | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Tabla de calendario | tabla-de-calendario | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tabla de clasificación | tabla-de-clasificacion | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Tabla de consulta (LUT) | tabla-de-consulta-lut | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Tabla de contingencia | tabla-de-contingencia | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Tabla de decisión | tabla-de-decision | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Tabla de dimensión | tabla-de-dimension | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tabla de probabilidad condicional (CPT) | tabla-de-probabilidad-condicional | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Tabla de símbolos | tabla-de-simbolos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Tabla de verdad | tabla-de-verdad | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Tabla dinámica | tabla-dinamica | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Tabla hash | tabla-hash | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| Tabla intermedia | tabla-intermedia | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Tablero de control | tablero-de-control | concepto | activo | básico | — | pendiente | — | 141 | ampliar, videos |
| Tablero de marca | tablero-de-marca | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Táctica de demostración | tactica-de-demostracion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tagline | tagline | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tamaño de lote crítico | tamano-de-lote-critico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Tamaño de muestra | tamano-de-muestra | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Tamaño de plano | tamano-de-plano | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Tamaño del efecto | tamano-del-efecto | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Tangente hiperbólica | tangente-hiperbolica | concepto | activo | básico | — | pendiente | — | 32 | ampliar, videos |
| Tarea pretexto | tarea-pretexto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tarea programada | tarea-programada | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Tarea repetitiva | tarea-repetitiva | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Tarjeta de agente (Agent Card) | tarjeta-de-agente | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Tarjeta de modelo | tarjeta-de-modelo | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Tarjeta de puntuación AI-first | tarjeta-de-puntuacion-ai-first | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tarjeta de reporte del prototipo | tarjeta-de-reporte-del-prototipo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tasa base | tasa-base | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Tasa de aceptación | tasa-de-aceptacion | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Tasa de acierto | hit-rate | concepto | activo | básico | — | pendiente | — | 35 | ampliar, videos |
| Tasa de alucinación | tasa-de-alucinacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tasa de aprendizaje | tasa-de-aprendizaje | concepto | activo | básico | — | pendiente | — | 94 | ampliar, videos |
| Tasa de aprendizaje WSD | tasa-de-aprendizaje-wsd | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tasa de clics (CTR) | tasa-de-clics | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Tasa de compresión del tokenizador | tasa-de-compresion-del-tokenizador | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Tasa de contención | tasa-de-contencion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tasa de conversión | tasa-de-conversion | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Tasa de crecimiento semanal | tasa-de-crecimiento-semanal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tasa de curaduría | tasa-de-curaduria | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tasa de descubrimientos falsos | tasa-de-descubrimientos-falsos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Tasa de desocupación | tasa-de-desocupacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tasa de engagement | tasa-de-engagement | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tasa de error de ranuras | tasa-de-error-de-ranuras | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tasa de error por palabra | wer | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Tasa de escalamiento | tasa-de-escalamiento | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Tasa de éxito de ataque | tasa-de-exito-de-ataque | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tasa de fallas de recuperación | tasa-de-fallas-de-recuperacion | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Tasa de finalización de tareas | tasa-de-finalizacion-de-tareas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tasa de mención | tasa-de-mencion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Tasa de paso | tasa-de-paso | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tasa de resolución | tasa-de-resolucion | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Tasa de respuesta | tasa-de-respuesta | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Tasa de reversión | tasa-de-reversion | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Tasa de spam | tasa-de-spam | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tasa de transferencia de información | tasa-de-transferencia-de-informacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tasa de verdaderos negativos (TNR) | tasa-de-verdaderos-negativos | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Tasa interna de retorno | tasa-interna-de-retorno | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Tau de Kendall | tau-de-kendall | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| tau-bench (τ-bench) | tau-bench | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Tautología | tautologia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Taxonomía de habilidades | taxonomia-de-habilidades | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Taxonomía MAST | taxonomia-mast | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| TCP | tcp | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| TD-PSOLA | td-psola | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Teachable Machine | teachable-machine | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Teaser | teaser | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Teaser de concepto | teaser-de-concepto | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Técnica de evaluación consensuada | tecnica-de-evaluacion-consensuada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tecnólogo creativo | tecnologo-creativo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Teledetección | teledeteccion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Teleoperación | teleoperacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Teleportación cuántica | teleportacion-cuantica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Temp track | temp-track | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Temperatura de muestreo | temperatura-de-muestreo | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Tenacidad | tenacidad | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Tendencias paralelas | tendencias-paralelas | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tensión de un insight | tension-del-insight | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Tensión del consumidor | tension-del-consumidor | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Tensor | tensor | concepto | activo | básico | — | pendiente | — | 59 | ampliar, videos |
| Tensor Core | tensor-core | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| TensorFlow | tensorflow | herramienta | activo | básico | falta | pendiente | — | 30 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| TensorFlow Playground | tensorflow-playground | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| TensorRT | tensorrt | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Teorema CAP | teorema-cap | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Teorema central del límite | teorema-central-del-limite | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Teorema de aproximación universal | teorema-de-aproximacion-universal | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Teorema de Bolzano | teorema-de-bolzano | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Teorema de Brent | teorema-de-brent | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Teorema de Cook-Levin | teorema-de-cook-levin | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Teorema de Eckart-Young | teorema-de-eckart-young | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Teorema de flujo máximo y corte mínimo | teorema-de-flujo-maximo-y-corte-minimo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Teorema de Green | teorema-de-green | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Teorema de Lagrange | teorema-de-lagrange-grupos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Teorema de muestreo | teorema-de-muestreo | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Teorema de no clonación | teorema-de-no-clonacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Teorema del punto fijo de Banach | teorema-del-punto-fijo-de-banach | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Teorema del representante | teorema-del-representante | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Teorema del valor medio | teorema-del-valor-medio | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Teorema fundamental del álgebra | teorema-fundamental-del-algebra | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Teorema fundamental del cálculo | teorema-fundamental-del-calculo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Teorema maestro | teorema-maestro | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Teorema matriz-árbol | teorema-matriz-arbol | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Teoría de Adaptación-Innovación | teoria-adaptacion-innovacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Teoría de conjuntos | teoria-de-conjuntos | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Teoría de juegos | teoria-de-juegos | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Teoría de respuesta al ítem | teoria-de-respuesta-al-item | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Teoría de restricciones | teoria-de-restricciones | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Teoría del aprendizaje | teoria-del-aprendizaje | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Terminal (línea de comandos) | terminal | concepto | activo | básico | — | pendiente | — | 164 | ampliar, videos |
| Terminal-Bench | terminal-bench | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Tesis de Church-Turing | tesis-de-church-turing | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tesis de maestría | tesis-de-maestria | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Tesis por compilación de artículos | tesis-por-compilacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Test (prueba automática) | test-software | concepto | activo | básico | — | 2 | — | 197 | ampliar |
| Test adaptativo computarizado | test-adaptativo-computarizado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Test de intercambiabilidad | test-de-intercambiabilidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| TestModel | testmodel | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tests FAIL_TO_PASS y PASS_TO_PASS | fail-to-pass-y-pass-to-pass | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Texto a imagen | texto-a-imagen | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Texto a SQL | texto-a-sql | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Texto a vector | texto-a-vector | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Texto a video | texto-a-video | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Texto alternativo | texto-alternativo | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Texto largo | texto-largo-publicitario | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| TF-IDF | tf-idf | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Thinking Machines Lab | thinking-machines-lab | empresa | activo | básico | — | pendiente | 2026-12-25 | 6 | ampliar, videos |
| Throughput | throughput | concepto | activo | básico | — | pendiente | — | 39 | ampliar, videos |
| Tiempo al primer token (TTFT) | tiempo-al-primer-token | concepto | activo | básico | — | pendiente | — | 20 | ampliar, videos |
| Tiempo de ciclo | tiempo-de-ciclo | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Tiempo de duplicación | tiempo-de-duplicacion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tiempo de establecimiento | tiempo-de-establecimiento | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Tiempo límite de ejecución | tiempo-limite-de-ejecucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tiempo máximo tolerable de inactividad (MTD) | tiempo-maximo-tolerable-de-inactividad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tikún olam | tikun-olam | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tiling | tiling | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| TinyML | tinyml | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| TinyStories | tinystories | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tipado dinámico | tipado-dinamico | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Tipado pato | tipado-pato | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Tipo abstracto de datos | tad | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Tipo categórico | tipo-categorico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tipo de dato | tipo-de-dato | concepto | activo | básico | — | pendiente | — | 75 | ampliar, videos |
| Titular publicitario | titular-publicitario | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Título de acción | titulo-de-accion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| TLB | tlb | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| TLS | tls | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| tMap | tmap | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Token | token | concepto | activo | básico | — | 2 | — | 508 | ampliar |
| Token bearer | token-bearer | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Token de acceso | token-de-acceso | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Token de audio | token-de-audio | concepto | activo | completo | — | pendiente | — | 5 | videos |
| Token de clase | token-de-clase | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Token de tarea | token-de-tarea | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Token de verificación | token-de-verificacion | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Token desconocido | token-desconocido | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Token efímero | token-efimero | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Token especial | token-especial | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Token visual | token-visual | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Tokenización | tokenizacion | concepto | activo | básico | — | pendiente | — | 99 | ampliar, videos |
| Tokenización de pagos | tokenizacion-de-pagos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tokenización Unigram | tokenizacion-unigram | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Tokens de diseño | tokens-de-diseno | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tokens de razonamiento | tokens-de-razonamiento | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| tokens por minuto | tokens-por-minuto | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Tokens por parámetro | tokens-por-parametro | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Tolerancia a fallas | tolerancia-a-fallas | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Tolerancia a fallas bizantinas | tolerancia-a-fallas-bizantinas | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Toma de notas estructurada | notas-estructuradas | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Toma de turnos | toma-de-turnos | concepto | activo | completo | — | pendiente | — | 2 | videos |
| Tono de voz | tono-de-voz | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Tonotopía | tonotopia | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Toolformer | toolformer | modelo | activo | básico | — | pendiente | — | 2 | ampliar, fecha de revisión, videos |
| Toolset | toolset | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Top K | muestreo-top-k | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Tope de frecuencia | tope-de-frecuencia | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Tope de gasto | tope-de-gasto | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| Tópico de ROS | topico-ros | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| torchvision | torchvision | herramienta | activo | básico | falta | pendiente | — | 6 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Torrance Test of Creative Writing (TTCW) | torrance-test-of-creative-writing | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| TPU (unidad de procesamiento tensorial) | unidad-de-procesamiento-tensorial | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Trabajo de campo | trabajo-de-campo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Trabajo en equipo humano-máquina | equipo-humano-maquina | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Trabajo por encargo | trabajo-por-encargo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Traceback | traceback | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Tracking planar | tracking-planar | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Traducción automática | traduccion-automatica | concepto | activo | básico | — | pendiente | — | 31 | ampliar, videos |
| Traducción de voz | traduccion-de-voz | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Tramo de control | tramo-de-control | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Trampa de la fidelidad | trampa-de-la-fidelidad | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transacción (bases de datos) | transaccion-bd | concepto | activo | básico | — | pendiente | — | 79 | ampliar, videos |
| Transact-SQL | transact-sql | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Transductor finito ponderado | transductor-finito-ponderado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| TransE | transe | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transfer learning | transfer-learning | concepto | activo | básico | — | pendiente | — | 26 | ampliar, videos |
| Transferencia de color | transferencia-de-color | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transferencia de estilo neuronal | transferencia-de-estilo-neuronal | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Transferencia del caché KV | transferencia-de-cache-kv | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transferencia translingüe | transferencia-translingue | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transferir elementos | transferir-elementos | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Transformación bloqueante | transformacion-bloqueante | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transformación homogénea | transformacion-homogenea | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Transformación lineal | transformacion-lineal | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Transformación lineal directa (DLT) | transformacion-lineal-directa | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Transformada cuántica de Fourier | transformada-cuantica-de-fourier | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transformada de Fourier | transformada-de-fourier | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Transformada de Hough | transformada-de-hough | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Transformada de Laplace | transformada-de-laplace | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Transformada discreta del coseno | transformada-discreta-del-coseno | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Transformada z | transformada-z | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Transformer | transformer | concepto | activo | básico | — | 2 | — | 199 | ampliar |
| Transformer en bucle | transformer-en-bucle | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transición de contexto | transicion-de-contexto | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Transporte MCP | transporte-mcp | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Transporte óptimo | transporte-optimo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Traspaso en caliente | traspaso-en-caliente | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Traspaso entre agentes (handoff) | traspaso-entre-agentes | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Tratamiento (guion) | tratamiento | concepto | activo | básico | — | pendiente | — | 64 | ampliar, videos |
| Tratamiento del director | tratamiento-del-director | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Trayectoria de mínimo snap | trayectoria-de-minimo-snap | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Trayectoria de referencia | trayectoria-de-referencia | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Trayectoria de un agente | trayectoria-de-agente | concepto | activo | básico | — | pendiente | — | 104 | ampliar, videos |
| Traza | traza | concepto | activo | básico | — | pendiente | — | 137 | ampliar, videos |
| Trazabilidad | trazabilidad | concepto | activo | básico | — | pendiente | — | 36 | ampliar, videos |
| Trazado de rayos | trazado-de-rayos | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Treemap | treemap | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Tríada CIA | triada-cia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tríada letal | triada-letal | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Triangulación | triangulacion | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Tricoma | tricoma | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Trie | trie | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Triton | triton | herramienta | activo | básico | falta | pendiente | — | 12 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| TRIZ | triz | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Tropo narrativo | tropo-narrativo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Truco casero (workaround) | truco-casero | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Truco de Gumbel-max | truco-gumbel-max | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Truco de la derivada logarítmica | truco-de-la-derivada-logaritmica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Truco de reparametrización | truco-de-reparametrizacion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Truco del hashing | truco-del-hashing | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Truncamiento de dimensiones | truncamiento-de-dimensiones | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Tupla | tupla | concepto | activo | básico | — | pendiente | — | 46 | ampliar, videos |
| Tupla de tarea | tupla-de-tarea | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Turnaround de personaje | turnaround-de-personaje | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Turno del agente | turno-del-agente | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Turno pausado | turno-pausado | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Twist | twist | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| U-Net | u-net | concepto | activo | básico | — | pendiente | — | 17 | ampliar, videos |
| UCT | uct | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| UDP | udp | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| UGC (contenido generado por usuarios) | ugc | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| UGC sintético | ugc-sintetico | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Último cuadro | ultimo-cuadro | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| UMAP | umap | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Umbral de compactación | umbral-de-compactacion | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Umbral de confianza | umbral-de-confianza | concepto | activo | completo | — | pendiente | — | 12 | videos |
| Umbral de decisión | umbral-de-decision | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Umbral de similitud | umbral-de-similitud | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Umbral suave | umbral-suave | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| UML | uml | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Una variable por vez | una-variable-por-vez | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Unidad de análisis | unidad-de-analisis | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Unidad de Carnegie Mellon | unidad-carnegie-mellon | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Unidad de medición inercial | unidad-de-medicion-inercial | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Unidades de la WGA | unidades-de-la-wga | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Unificación | unificacion | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Unión a un punto en el tiempo | union-a-un-punto-en-el-tiempo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| UNION ALL | union-all | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Union-find | union-find | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Universo de Herbrand | universo-de-herbrand | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Uno contra el resto | uno-contra-el-resto | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Upcycling de MoE | upcycling-moe | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Upsert | upsert | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| URDF | urdf | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| URL canónica | url-canonica | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Usabilidad | usabilidad | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Uso de herramientas | llamadas-herramientas | concepto | activo | básico | — | pendiente | — | 127 | ampliar, videos |
| Uso de la computadora | uso-de-la-computadora | concepto | activo | básico | — | pendiente | — | 9 | ampliar, videos |
| Uso de una pieza publicitaria | uso-de-una-pieza-publicitaria | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Uso después de liberar | uso-despues-de-liberar | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Uso dual | uso-dual | concepto | activo | básico | — | 2 | — | 10 | ampliar |
| Uso justo | uso-justo | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Usuario extremo | usuario-extremo | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Usuario simulado | usuario-simulado | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| UTF-8 | utf-8 | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Utilidad esperada | utilidad-esperada | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Utilización de FLOPs del modelo (MFU) | utilizacion-de-flops-del-modelo | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Uvicorn | uvicorn | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| V de Cramér | v-de-cramer | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Vacuidad | vacuidad | concepto | activo | completo | — | pendiente | — | 1 | videos |
| Validación con ventana que avanza | validacion-con-ventana-que-avanza | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Validación cruzada | validacion-cruzada | concepto | activo | básico | — | pendiente | — | 68 | ampliar, videos |
| Validación cruzada anidada | validacion-cruzada-anidada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Validación cruzada espacial | validacion-cruzada-espacial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Validación de datos | validacion-de-datos | concepto | activo | básico | — | pendiente | — | 13 | ampliar, videos |
| Validación de esquema | validacion-de-esquema | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Validación de modelo | validacion-de-modelo | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Validación externa | validacion-externa | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Validación por ejecución | validacion-por-ejecucion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Validador | validador | concepto | activo | básico | — | pendiente | — | 60 | ampliar, videos |
| Validez consecuencial | validez-consecuencial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Validez de constructo | validez-de-constructo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Validez del resultado | validez-del-resultado | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Validez ecológica | validez-ecologica | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Validez externa | validez-externa | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Validez interna | validez-interna | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Valor actual neto | valor-actual-neto | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Valor atípico | valor-atipico | concepto | activo | básico | — | pendiente | — | 30 | ampliar, videos |
| Valor de la información perfecta (VPI) | valor-de-la-informacion | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Valor de vida del cliente (CLV) | valor-de-vida-del-cliente | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Valor en riesgo | valor-en-riesgo | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Valor esperado | valor-esperado | concepto | activo | básico | — | pendiente | — | 52 | ampliar, videos |
| Valor ganado | valor-ganado | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Valor p | valor-p | concepto | activo | básico | — | pendiente | — | 37 | ampliar, videos |
| Valor Q | valor-q | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Valor virtual | valor-virtual | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Variabilidad en producción | variabilidad-en-produccion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Variable aleatoria | variable-aleatoria | concepto | activo | básico | — | pendiente | — | 28 | ampliar, videos |
| Variable cualitativa | variable-cualitativa | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Variable de confusión | variable-de-confusion | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Variable de entorno | variable-de-entorno | concepto | activo | básico | — | pendiente | — | 113 | ampliar, videos |
| Variable instrumental | variable-instrumental | concepto | activo | básico | — | pendiente | — | 38 | ampliar, videos |
| Variable objetivo | variable-objetivo | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Variable ordinal | variable-ordinal | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Variable sustituta | variable-sustituta | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Variación porcentual | variacion-porcentual | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Variación total | variacion-total | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Varianza | varianza | concepto | activo | básico | — | 2 | — | 195 | ampliar |
| Varianza explicada | varianza-explicada | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Variedad intrínseca | variedad-intrinseca | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| VDA 5050 | vda-5050 | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Vector alfa | vector-alfa | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Vector autorregresivo | vector-autorregresivo | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Vector de características | vector-de-caracteristicas | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Vector de contexto | vector-de-contexto | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Vector de distancias | vector-de-distancias | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Vector de población | vector-de-poblacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Vector normal | vector-normal | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Vectores de palabras | vectores-de-palabras | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Vectorización | vectorizacion | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| Vectorizador | vectorizador | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Vehículo de guiado automático (AGV) | vehiculo-de-guiado-automatico | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Venta cruzada | venta-cruzada | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ventaja relativa de grupo | ventaja-relativa-de-grupo | concepto | activo | básico | — | pendiente | — | 4 | ampliar, videos |
| Ventana de atención | ventana-de-atencion | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Ventana de contexto | ventana-de-contexto | concepto | activo | básico | — | pendiente | — | 113 | ampliar, videos |
| Ventana de exposición | ventana-de-exposicion | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Ventana deslizante de mensajes | ventana-deslizante | concepto | activo | básico | — | pendiente | — | 22 | ampliar, videos |
| Verbo frasal | verbo-frasal | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Verbo modal | verbo-modal | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Verdad de terreno | verdad-de-terreno | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Verificación de afirmaciones | verificacion-de-afirmaciones | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Verificación del resultado de la tarea | verificacion-del-resultado-de-la-tarea | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Verificación determinística | verificacion-deterministica | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Verificación facial | verificacion-facial | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Verificación por devolución de llamada | verificacion-por-devolucion-de-llamada | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Verificación y validación (V&V) | verificacion-y-validacion | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Verificador | verificador | concepto | activo | básico | — | pendiente | — | 80 | ampliar, videos |
| Verosimilitud | verosimilitud | concepto | activo | básico | — | pendiente | — | 82 | ampliar, videos |
| Versión corta (cutdown) | cutdown | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Versionado de prompts | versionado-de-prompts | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Versionado semántico | versionado-semantico | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Viaje del héroe | viaje-del-heroe | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Vibe coding | vibe-coding | concepto | activo | básico | — | pendiente | — | 19 | ampliar, videos |
| Vibe eval | vibe-eval | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Vinculación con el esquema | vinculacion-con-el-esquema | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Visema | visema | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Visión por computadora | vision-computadora | concepto | activo | básico | — | pendiente | — | 80 | ampliar, videos |
| Vision Transformer (ViT) | vision-transformer | concepto | activo | básico | — | pendiente | — | 16 | ampliar, videos |
| Visionado crítico | visionado-critico | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Visita guiada (investigación de diseño) | visita-guiada | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| Vista materializada | vista-materializada | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| vLLM | vllm | herramienta | activo | básico | falta | pendiente | — | 21 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| Vocabulario | vocabulario | concepto | activo | básico | — | pendiente | — | 175 | ampliar, videos |
| Vocoder | vocoder | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Volante de datos | volante-de-datos | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Volante de la IA | volante-de-la-ia | concepto | activo | básico | — | pendiente | — | 2 | ampliar, videos |
| VOLT | volt | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Votación por puntos | votacion-por-puntos | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Voto filtrado por confianza (DeepConf) | voto-filtrado-por-confianza | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Voto por mayoría en self-consistency | autoconsistencia-voto | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Vóxel | voxel | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Voz a efectos de sonido | voz-a-efectos-de-sonido | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Voz de marca | voz-de-marca | concepto | activo | básico | — | pendiente | — | 10 | ampliar, videos |
| Voz del cliente | voz-del-cliente | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Voz en off | voz-en-off | concepto | activo | básico | — | pendiente | — | 7 | ampliar, videos |
| Voz pasiva | voz-pasiva | concepto | activo | básico | — | pendiente | — | 18 | ampliar, videos |
| Voz sintética | voz-sintetica | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| VPN (red privada virtual) | vpn | concepto | activo | básico | — | pendiente | — | 12 | ampliar, videos |
| VQ-VAE | vq-vae | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| VRAM | vram | concepto | activo | básico | — | pendiente | — | 27 | ampliar, videos |
| Vuelo estacionario | vuelo-estacionario | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| Vulnerabilidad de día cero | vulnerabilidad-de-dia-cero | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| WAIC | waic | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| WAPE | wape | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Warp | warp | concepto | activo | básico | — | pendiente | — | 11 | ampliar, videos |
| Web scraping | web-scraping | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| WebArena | webarena | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| Webhook | webhook | concepto | activo | básico | — | pendiente | — | 23 | ampliar, videos |
| WebRTC | webrtc | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Weights & Biases | weights-and-biases | herramienta | activo | completo | sí | 2 | 2026-12-18 | 3 | nada |
| Whisper | whisper | modelo | activo | completo | sí | 2 | 2026-12-18 | 9 | nada |
| Winnow | winnow | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Word2vec | word2vec | modelo | activo | básico | — | pendiente | — | 10 | ampliar, fecha de revisión, videos |
| WordPiece | wordpiece | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Workflow agéntico | workflow-agentico | concepto | activo | básico | — | pendiente | — | 6 | ampliar, videos |
| Workflow con LLM | workflow-llm | concepto | activo | básico | — | pendiente | — | 0 | ampliar, videos |
| Workflow por nodos | workflow-por-nodos | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| Worktree | worktree | concepto | activo | básico | — | pendiente | — | 14 | ampliar, videos |
| Wrench | wrench | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Xacro | xacro | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| XLA | xla | herramienta | activo | básico | falta | pendiente | — | 6 | ampliar, tabla de tecnologías, fecha de revisión, videos |
| YaRN | yarn | concepto | activo | básico | — | pendiente | — | 8 | ampliar, videos |
| YMYL | ymyl | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| YOLO | yolo | modelo | activo | básico | — | pendiente | — | 11 | ampliar, fecha de revisión, videos |
| Z-buffer | z-buffer | concepto | activo | básico | — | pendiente | — | 1 | ampliar, videos |
| z-loss del router | z-loss-del-router | concepto | activo | básico | — | pendiente | — | 3 | ampliar, videos |
| ZeRO (Zero Redundancy Optimizer) | zero-redundancy-optimizer | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| Zero-shot y few-shot | zero-shot-few-shot | concepto | activo | básico | — | pendiente | — | 52 | ampliar, videos |
| ε-greedy | epsilon-greedy | concepto | activo | básico | — | pendiente | — | 15 | ampliar, videos |
| μP (Maximal Update Parametrization) | mup | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
| π0 | pi0 | concepto | activo | básico | — | pendiente | — | 5 | ampliar, videos |
