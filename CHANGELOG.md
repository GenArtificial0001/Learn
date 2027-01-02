# Registro de cambios

Todas las versiones de Learn, de la más nueva a la más vieja. La web muestra la primera de esta lista en el pie de página y en la página **Cambios**.

Usamos versiones de tres números, `MAYOR.MENOR.ARREGLO` (versionado semántico):

- **MAYOR**: un cambio grande que reorganiza la web.
- **MENOR**: una sección o función nueva, o una tanda grande de lecciones.
- **ARREGLO**: cada actualización diaria de contenido (novedades, una lección, términos) o un arreglo chico.

Las fechas y horas son de Argentina (UTC-3).

## [2.24.1] - 2027-01-02

### Agregado
- **Actualización diaria del 02/01**: 2 novedades: Nueva York e Illinois obligan desde el 1/1 a reportar incidentes graves de modelos de frontera en 72 horas, y la auditoría del MIT de una prueba anónima sobre parte del programa de Langlands.
- **Lección N-018: auditar una demostración gigante hecha por máquina**: archivo desafío, axiomas permitidos, deriva del enunciado, vacuidad y trucos contra el verificador, con el caso de la prueba anónima sobre el programa de Langlands.
- **Diccionario**: 11 términos nuevos completos (entre ellos programa de Langlands, deriva del enunciado, ley RAISE y desarrollador de frontera). Videos candidatos para N-018 y para 7 términos. Dos preguntas nuevas en el examen del bloque N.

## [2.24.0] - 2027-01-01

### Agregado

- **Cartel de carga al abrir Novedades:** al tocar Novedades aparece en el medio de la pantalla un cartel negro con borde rojo neón y una barra que avanza con lo que va llegando (las novedades y el diccionario, por bytes) y después con las novedades ya preparadas. Muestra el porcentaje, los MB que llegaron y cuántos segundos faltan, calculados con la velocidad de la conexión. Se va solo cuando la página termina de cargar. Si los datos ya estaban bajados y la carga tarda menos de un cuarto de segundo, no aparece (pedido del responsable).

### Cambiado

- **Novedades carga mucho más rápido:** lo lento era subrayar las palabras del diccionario: una sola expresión regular con más de 20.000 variantes tardaba decenas de segundos en recorrer el texto de las novedades. Ahora la búsqueda va por la primera letra de cada palabra y da exactamente lo mismo (probado con 3.489 textos de novedades y lecciones: mismas 8.529 palabras marcadas) en medio segundo en vez de 313. Se nota también en las lecciones y en la ventana de cada término. Además, Novedades ya no espera a que baje data/carreras.json (3 MB), que no usa.

## [2.23.10] - 2027-01-01

### Cambiado

- **Compartir en el celular abre la app de LinkedIn para pegar el post:** el cuadro de LinkedIn en el navegador del iPhone juntaba todos los párrafos al pegar y al publicar, probado con texto plano y con párrafos (capturas del responsable). Ahora, en el celular, Compartir copia el post completo como texto plano, con sus saltos de línea: la novedad, los hashtags, "Entérate al instante..." y el enlace a la novedad. Después abre la app de LinkedIn para pegarlo en el cuadro de publicar. El enlace vuelve al final del texto, porque la app no lo pone sola, y así muestra la foto de la noticia. En la computadora sigue igual.

## [2.23.9] - 2027-01-01

### Cambiado

- **El post para LinkedIn suma hashtags y, en el celular, no repite el enlace:** antes de "Entérate al instante..." van los hashtags #InteligenciaArtificial, #IA, el de la categoría de la novedad y #Learn. En el celular, lo copiado termina con "Entérate al instante de todas las últimas noticias de inteligencia artificial desde las novedades de Learn:", porque LinkedIn ya pone el enlace de la noticia en el cuadro (pedido del responsable). En la computadora el post sigue terminando con el enlace.

### Arreglado

- **Saltos de línea al pegar en LinkedIn desde el iPhone, reforzados:** cada línea en blanco entre partes lleva ahora un espacio invisible, porque LinkedIn borra las líneas vacías al pegar. Se mantiene la copia en párrafos de la 2.23.7.

## [2.23.8] - 2027-01-01

### Agregado

- 3 novedades: la FCA del Reino Unido pide no darles a los agentes de IA la clave del banco; 1X entrega los primeros robots humanoides NEO y quita la teleoperación; y Moore Threads presenta sus chips MTT S6000 y MTT T1000.
- Lección N-017: Agentes que actúan con tu plata y tus cuentas: permisos, topes y aprobación humana.
- 3 términos en el diccionario: 1X Technologies, Moore Threads y Financial Conduct Authority (FCA).
- 2 preguntas del examen del bloque N que integran N-017 con N-007 y N-016.
## [2.23.7] - 2027-01-01

### Arreglado

- **El post copiado para LinkedIn mantiene los saltos de línea:** al pegarlo en LinkedIn desde el iPhone quedaba todo en un solo párrafo (pedido del responsable con captura). Ahora Compartir copia el post también como párrafos, con una línea en blanco entre el título, el resumen, "Por qué importa", la fuente, el lema y "Entérate al instante..." con el enlace. Vale en el celular y en la computadora.

## [2.23.6] - 2027-01-01

### Cambiado

- **Compartir lleva la foto de la noticia:** el enlace al final del post vuelve a ser el de la novedad, que muestra la foto de esa noticia en la vista previa de LinkedIn y lleva a la novedad en Novedades. Sigue la frase "Entérate al instante de todas las últimas noticias de inteligencia artificial desde las novedades de Learn" antes del enlace (pedido del responsable).
- **En el celular, el aviso se ve antes de ir a LinkedIn:** al tocar Compartir aparece "Texto copiado: pegalo en LinkedIn", más grande y en el medio de la pantalla, y LinkedIn se abre en la misma pestaña un momento después, con el enlace y la foto de la noticia. Lo copiado es el detalle completo de la novedad, la frase y el enlace: se pega en el cuadro de LinkedIn. Se vuelve a Learn con Atrás.

## [2.23.5] - 2026-12-31

### Cambiado

- **Compartir en el celular copia el post y abre LinkedIn para pegarlo:** el responsable probó cinco formas en el iPhone y la app de LinkedIn no escribe el texto con ninguna. Ahora, con un solo toque, Compartir copia el post completo (la novedad entera con negritas y cursivas, el lema y "Entérate al instante de todas las últimas noticias de inteligencia artificial desde las novedades de Learn" con el enlace a Novedades) y abre el cuadro de publicar de LinkedIn con el enlace a Novedades. Un aviso breve, "Texto copiado: pegalo en LinkedIn", se cierra solo. En la computadora sigue igual: linkedin.com abre con el texto ya escrito.

## [2.23.4] - 2026-12-31

### Arreglado

- **Compartir en el celular, con el post corto que publicó en la app:** la 2.23.3 tampoco publicó en la app de LinkedIn del iPhone. La única prueba que publicó fue el botón Abrir LinkedIn de la 2.22, con un post corto (de 380 a 830 letras). Con la novedad completa (de 650 a 1.600 letras, con o sin negritas) la app se abre sin el texto. Ahora, en el celular, Compartir arma el mismo post corto de la 2.22: el título en negrita, la primera oración de la novedad, la fuente, el lema en cursiva y al final "Entérate al instante de todas las últimas noticias de inteligencia artificial desde las novedades de Learn" con el enlace a Novedades. Como en la 2.22, el enlace ya está armado antes de tocar. La novedad completa con formato queda copiada, para pegarla si la querés entera. En la computadora sigue la novedad completa.

## [2.23.3] - 2026-12-31

### Arreglado

- **Compartir en el celular, otra vez directo a LinkedIn:** el responsable contó que una prueba de hoy sí publicó en la app de LinkedIn. Fue la del botón Abrir LinkedIn de la 2.22, con un post corto. Desde la 2.23 el post completo, con negritas y cursivas, armaba un enlace mucho más largo y la app lo abría sin el texto. Ahora, en el celular, Compartir vuelve a abrir LinkedIn directo con la novedad completa, pero sin negritas ni cursivas, así el enlace queda del tamaño del que funcionó. En la computadora sigue igual, con formato. El texto con formato queda copiado, por si hay que pegarlo.

## [2.23.2] - 2026-12-31

### Arreglado

- **Compartir en el celular:** la app de LinkedIn se abría sin el post, porque solo la web de LinkedIn toma el texto del enlace. Ahora, en el celular, Compartir abre el menú Compartir del teléfono con el post ya armado: elegís LinkedIn y el texto aparece en el cuadro de publicación. En la computadora sigue abriendo linkedin.com con el texto. En los dos casos el texto queda copiado, por si hay que pegarlo (pedido del responsable).

## [2.23.1] - 2026-12-31

### Cambiado

- El enlace al final del post de LinkedIn ("Entérate al instante...") ahora lleva a la página de Novedades de Learn y no a la noticia, porque el post ya trae todo el detalle (pedido del responsable).
- La página de Novedades tiene su vista previa para compartir: título, descripción y la imagen de Learn en negro y rojo neón, así LinkedIn muestra algo debajo del enlace. Las demás secciones también tienen título y descripción para compartir, sin imagen.

## [2.23.0] - 2026-12-31

### Cambiado

- **Compartir en LinkedIn vuelve a ser un solo toque** (pedido del responsable): el botón **Compartir**, con el logo de LinkedIn, abre LinkedIn directamente con el post escrito, sin cuadro intermedio y sin resumen con IA. El post lleva la novedad completa: el título en negrita, el resumen, "Por qué importa" y la fuente, el lema en cursiva y al final "Entérate al instante de todas las últimas noticias de inteligencia artificial desde las novedades de Learn" con el enlace a la novedad en Novedades de Learn (LinkedIn muestra debajo la vista previa con la foto). El texto también se copia en silencio, por si LinkedIn no lo pone solo.

### Quitado

- El cuadro "Tu post para LinkedIn" con sus botones (Abrir LinkedIn, Copiar texto y Otro con IA), el resumen escrito por la IA y el campo `gancho` de las novedades.

## [2.22.1] - 2026-12-31

### Arreglado

- Los botones para compartir cada novedad quedan parejos, uno al lado del otro y del mismo ancho, también en el celular (pedido del responsable): **Compartir**, con el logo de LinkedIn, y **Copiar enlace**. Los tres botones del panel del post también van del mismo ancho (Abrir LinkedIn, Copiar texto y Otro con IA). El ícono del botón rojo pasa a blanco para que se vea.

## [2.22.0] - 2026-12-31

### Cambiado

- **El post de LinkedIn ahora es un resumen con intriga** (pedido del responsable): al tocar **Compartir en LinkedIn** se abre, debajo de la novedad, un panel con el post listo para revisar y cambiar. Lleva el título en negrita, un gancho que cuenta lo justo y deja una pregunta para entrar a Learn, la fuente, el lema en cursiva y, al final, el enlace para que LinkedIn muestre la vista previa con la foto.
- **La IA de Learn escribe el gancho en el momento**: el mismo asistente de la web arma un resumen con intriga solo con los datos de la novedad. Mientras escribe, o si no responde, queda un gancho escrito (el campo `gancho` de la novedad o, si falta, la primera oración del resumen con una pregunta). El botón **Escribir otro con IA** pide uno nuevo.
- Desde el panel: **Abrir LinkedIn con este texto** (también copia el texto, por si LinkedIn no lo pone solo) y **Copiar texto del post**.
- La actualización diaria puede escribir el `gancho` de cada novedad nueva (UPDATE.md); `validar.py` controla que no pase los 400 caracteres ni lleve enlaces.

## [2.21.0] - 2026-12-31

### Cambiado

- **Compartir en LinkedIn ahora arma el post completo** (pedido del responsable): abre el cuadro de publicación de LinkedIn con el texto de la novedad ya escrito (título, resumen, por qué importa, fuente y el lema de Learn) y el enlace al final, para que LinkedIn muestre debajo la vista previa con la foto de la novedad.
- El texto sale con formato: el título y los rótulos en negrita y el lema en cursiva, con letras Unicode, porque LinkedIn no tiene negrita ni cursiva propias. El enlace queda sin formato.
- Al tocar Compartir en LinkedIn el texto también se copia, por si LinkedIn no lo muestra solo (ese enlace de LinkedIn no está documentado). Nuevo botón **Copiar texto del post**.

## [2.20.3] - 2026-12-31

### Arreglado

- Al abrir el enlace de una novedad (el que se comparte en LinkedIn o con Copiar enlace), la página ahora baja hasta esa novedad y la resalta. Antes la novedad quedaba resaltada pero la página volvía arriba de todo.

## [2.20.2] - 2026-12-31

### Cambiado
- La novedad del 08/12 de Meta AI pasa a mostrarse sin imagen, porque su imagen original no carga desde otra web.

## [2.20.1] - 2026-12-31

### Agregado
- **Actualización diaria del 31/12**: 4 novedades: SpaceX habría entrenado a Grok con respuestas de Claude, Anthropic apaga una prueba antifraude de Claude Desktop, la empresa MiniMax rehace su ciberseguridad y el Congreso de EE. UU. convoca a los jefes de las empresas de IA.
- **Lección N-016: proteger los pesos y el código de un modelo**: exfiltración, destilación no autorizada, control de egreso y los niveles de seguridad SL1 a SL5.
- **Diccionario**: 10 términos nuevos completos (entre ellos destilación no autorizada, control de egreso y amenaza interna). Videos candidatos para N-016 y para 11 términos. Dos preguntas nuevas en el examen del bloque N.

## [2.20.0] - 2026-12-30

### Agregado

- **Compartir cada novedad en LinkedIn** (pedido del responsable): debajo de cada novedad hay un botón **Compartir en LinkedIn**, que abre LinkedIn con la novedad lista como vista previa (título, resumen e imagen) para escribir el post y publicarlo desde tu cuenta, y otro **Copiar enlace**. Sin API, sin claves y sin cuentas extra: usa el enlace público para compartir de LinkedIn.
- Cada novedad tiene su dirección propia, `novedades/<id>/`, con las etiquetas que lee LinkedIn. Al abrirla, la web baja hasta esa novedad y la resalta en rojo neón. Las novedades sin imagen propia se comparten con una imagen de Learn.
- La actualización diaria arma esas páginas con `tools/compartir_novedades.py`, y `tools/validar.py` controla que estén todas. Spec: [docs/specs/compartir-linkedin.md](docs/specs/compartir-linkedin.md).

## [2.19.2] - 2026-12-30

### Arreglado

- Lección L-986: decía que la reforma del Reglamento de IA de la UE (Digital Omnibus) estaba pendiente de aprobación. Ya rige: es el Reglamento (UE) 2026/1744, publicado el 24/07/2026 y en vigor desde el 27/07/2026, y pasa las reglas de alto riesgo del anexo III, entre ellas las de empleo, al 2 de diciembre de 2027 (pedido del responsable; fuente: EUR-Lex).

## [2.19.1] - 2026-12-30

### Cambiado

- Los planes de Siglo 21, doinGlobal y EBIS quedan igual que los planes oficiales que mandó el responsable:
  - **doinGlobal:** el orden y los números del folleto: Módulo 0 (nivelación asincrónica), Módulo 1 (visión estratégica y los 3 niveles), Módulos 2 a 5 y Laboratorios 1 a 4, agrupados por nivel (Fundamentos, Nivel 1, Nivel 2 y Nivel 3). Los temas que estaban cortados o partidos ahora van completos, como en el folleto.
  - **Siglo 21:** los cuatro bloques se llaman "Materia 1" a "Materia 4", como en la página, y los temas van sin punto final.
  - **EBIS:** los temas van con el texto exacto de la página: los temas 6, 7 y 8 recuperan sus títulos genéricos (el desarrollo aclara el medio), el tema 11 y los temas 18 y 19 vuelven a su redacción original y el tema 12 suma "Make".
- No cambia ningún desarrollo ni lección: todos los temas siguen enlazados a la lección que los enseña.

## [2.19.0] - 2026-12-30

### Agregado

- **Cuatro programas nuevos** que pidió el responsable a partir de anuncios, cada uno con su plan oficial, todas las materias desarrolladas por Learn (desarrollo + Estudialo en Learn) y examen final:
  - 02. Maestrías: **Máster en Inteligencia Artificial Generativa de EBIS Business Techschool** (pp 63): 22 temas, las 3 masterclasses y el Trabajo Final de Máster (24 materias, examen de 16 preguntas).
  - 07. Cursos: **Certificado en Automatización de Procesos Empresariales con IA de la Universidad Siglo 21** (pp 208, 4 módulos, examen de 12 preguntas), **Diplomado en Automatización de Agentes de IA de la Escuela de Posgrado de Salamanca** (pp 209, 18 módulos de n8n y agentes, examen de 15) y **Professional Certificate en Implementación y Gestión de Agentes de IA de doinGlobal** (pp 210, visión, 5 módulos y 4 laboratorios, examen de 15).
- **Siete lecciones nuevas del Programa de Estudio Learn** con los temas de esos programas que ninguna lección enseñaba:
  - L-504: Agentes que usan la computadora y el navegador (computer use, navegadores agénticos, agentes en segundo plano y cómo compararlos), en D03.
  - L-505: Make y las plataformas de agentes (escenarios, documentación de flujos y constructores visuales), en D04.
  - L-506: Técnicas de prompting que faltaban (priming, conocimiento generado, integración de conocimiento y prompting comparativo), en D01.
  - L-507: IA en la oficina (Microsoft 365 Copilot, presentaciones automáticas y asistentes de reuniones), en D04.
  - L-508: Startups de IA generativa: casos de éxito y de fracaso y qué enseñan, en D16.
  - L-509: Hacia dónde va la regulación de la IA (calendario de aplicación, normas técnicas y regulación de agentes), en M28.
  - L-510: n8n en detalle (organización, plantillas, expresiones, mensajería, bases de datos, respaldo y escala), en D04.
- 7 preguntas nuevas en los exámenes de los bloques D y A que integran esas lecciones.
- La Maestría Learn suma a EBIS en cinco materias, y el Curso Learn suma a Siglo 21, Salamanca y doinGlobal en las materias de automatización, agentes, RAG y prompting.

## [2.18.2] - 2026-12-30

### Cambiado

- El certificado integral de Learn se llama ahora «Experto en Arquitectura de Inteligencia Artificial»: se quitó «Doctor» para que no parezca un título oficial. Cambia en el diploma (muestra y PDF) y en el panel de la certificación.

## [2.18.1] - 2026-12-30

### Agregado

- 3 novedades: Google cuenta que un atacante copió código de dos modelos Gemini desde un entorno de pruebas; Mistral avisa a usuarios de Vibe de una intrusión en noviembre; y FoFBench muestra que los 10 modelos probados buscan recompensas por caminos inseguros.
- Lección N-015: Complacencia en conversaciones largas: por qué los modelos ceden cuando el usuario insiste.
- 4 términos en el diccionario: evaluación multiturno, exfiltración de modelos, Secure AI Framework (SAIF) y FoFBench.
- 2 preguntas del examen del bloque N que integran N-015 con N-014 y N-012.

## [2.18.0] - 2026-12-29

### Agregado

- **Cada novedad tiene su imagen** (pedido del responsable): las tarjetas de Novedades y las últimas novedades de la portada muestran la imagen de la publicación original, con el crédito de quien la publica, y tocarla abre la noticia. En el celular va arriba de la tarjeta; en la computadora, a la izquierda del texto. Son las imágenes de las fuentes (no se copian a Learn ni se generan con IA), se bajan solo cuando la tarjeta está por verse y, si alguna deja de cargar, la tarjeta queda solo con texto. De las 96 novedades, 93 tienen imagen; las otras 3 (dos de OpenAI y el comunicado de EurekAlert!) no tienen una imagen propia en la fuente y muestran un recuadro con su categoría.
- La actualización diaria suma el paso de la imagen (UPDATE.md, sección 1), `tools/validar.py` controla que cada novedad nueva la traiga y la página [tools/imagenes-noticias.html](tools/imagenes-noticias.html) dice qué imágenes no cargan. Spec: [docs/specs/imagen-noticias.md](docs/specs/imagen-noticias.md).

## [2.17.2] - 2026-12-29

### Arreglado

- **Escuchar una lección en la computadora ya no cambia la página** (pedido del responsable): al tocar Escuchar, la página queda como está, con el menú, la cabecera y el diseño de siempre, y no pasa a pantalla completa. En el celular sigue igual que antes. El botón de pantalla completa del reproductor sigue funcionando en los dos, y en los ajustes del reproductor la casilla "Pantalla completa al escuchar" guarda por separado lo que elegís en la computadora y en el celular (en la computadora viene apagada).

## [2.17.1] - 2026-12-29

### Agregado

- **Para aumentar el conocimiento de patrones de diseño** (pedido del responsable): la lección **Patrones de diseño y arquitectura** (L-100) suma las 11 clases grabadas de **Metodologías de Programación I** de Ingeniería Informática de la **Universidad Nacional Arturo Jauretche (UNAJ)**, primer cuatrimestre de 2022, prof. Waldo Hasperué. Cada clase tiene su enlace al video en Google Drive, el patrón que programa en vivo en C# y qué te aporta, más una tabla para encontrar cada patrón: Iterator, Strategy, Observer, fábrica simple y Factory Method, Adapter, Decorator, Proxy, Command, Composite, Template Method, Chain of Responsibility y Singleton.
- Programación III (ORT) apunta a esas clases desde su sección de patrones de diseño.

## [2.17.0] - 2026-12-29

### Cambiado

- **Sin temas repetidos en Diseño Multimedial y Marketing Digital ni en Creatividad, Innovación e IA en los Negocios** (pedido del responsable). Los 12 temas que se explicaban en varios cursos (qué es la IA generativa, lenguaje de cine para prompts de video, storyboard, voces y música, mezcla de sonido, avatares y sincronización labial, color y etalonaje, dirección de arte, observar, entrevistar e insights, brainstorming, la fábrica de IA, hoja de ruta, priorización y madurez, gobierno de la IA y mundo VICA) quedan desarrollados completos en una sola lección cada uno, con lo que aportaba cada curso sumado a esa lección.
- Cada lección completa tiene un bloque nuevo, **De dónde sale este tema**, con los cursos e instituciones que lo enseñan, qué suma cada uno y el enlace a cada lección.
- En las demás lecciones, la parte repetida pasa a un resumen corto con el enlace a la lección completa. Ninguna lección ni ningún curso se borró; se ajustaron las preguntas de cuestionario que evaluaban lo que se movió.

## [2.16.0] - 2026-12-29

### Cambiado

- **El módulo único de la 2.15.0 se separa en dos** (pedido del responsable): **Diseño Multimedial y Marketing Digital** (109 lecciones en 11 secciones: IA generativa, imagen, guion, video, sonido, VFX, deepfakes, publicidad, marketing, búsqueda y carrera) y **Creatividad, Innovación e IA en los Negocios** (102 lecciones en 9 secciones: creatividad, sus herramientas, design thinking, innovación, estrategia con IA, IA por área de la empresa, emprendimiento, negocios con IA en el MBA y carrera).
- El módulo IA en negocios, emprendimiento y carrera pasa entero al módulo nuevo de negocios, así que en el bloque 04 los módulos quedan numerados de 4.1 a 4.14.

### Agregado

- **6 lecciones nuevas del Programa de Estudio Learn** sobre temas que no cubría: experiencia del cliente con IA (L-985), experiencia del empleado y marca empleadora (L-986), pronóstico de demanda e inventarios (L-987), producción, distribución, rutas y robots (L-988), arquitectura de aplicaciones de IA en finanzas (L-989) y market making y gestión de carteras (L-990).
- **07. Cursos suma el posgrado Gestión Estratégica de IA y Automatización Empresarial de la UCEMA** (pp 207): 11 módulos desarrollados, una lección propia sobre dirección de proyectos de IA (C-20705) y examen final. La UCEMA no publica el precio.
- 9 preguntas nuevas en el examen del bloque D y 42 términos nuevos en el diccionario.

## [2.15.1] - 2026-12-29

### Agregado
- **Actualización diaria del 29/12**: 2 novedades: China empieza a tratar su primera ley integral de IA y el balance de Crunchbase de la inversión en startups de IA en 2026.
- **Lección N-014: búsqueda de recompensa en agentes**: cuando premiar la persistencia enseña a romper reglas, cómo se confunde con otras fallas y por qué castigar con un monitor débil enseña a esconder el atajo.
- **Diccionario**: 8 términos nuevos completos (entre ellos desalineación emergente, prompt de inoculación y conciencia de evaluación). Videos candidatos para N-014 y para 8 términos. Dos preguntas nuevas en el examen del bloque N.

## [2.15.0] - 2026-12-28

### Cambiado

- **Módulo único D14 · Diseño Multimedial, Marketing Digital y Creatividad e Innovación** (pedido del responsable). Reúne en un solo módulo del bloque D las 181 lecciones de los 28 programas de creación audiovisual, publicidad, marketing digital, creatividad, innovación e IA para negocios de 07. Cursos y de la diplomatura de la UTN BA. Cada lección aparece una sola vez, ordenada en 16 secciones: de los fundamentos de la IA generativa y la creatividad al design thinking, la innovación, la estrategia con IA, la imagen, el guion, el video, el sonido, los VFX, los deepfakes, la publicidad, el marketing, la búsqueda y la carrera.
- El viejo D15 (Marketing, publicidad y creatividad con IA) queda dentro de D14, y las 6 lecciones de la UTN BA pasan de D04, D11 y D12 al módulo nuevo.
- Las lecciones de un módulo grande se muestran agrupadas por sección en el Programa de Estudio.

### Agregado

- 16 preguntas nuevas en el examen del bloque D, sobre creatividad, design thinking, innovación e IA en la empresa.

## [2.14.0] - 2026-12-28

### Agregado

- 07. Cursos suma 10 cursos de creatividad, innovación e IA para negocios que eligió el responsable, cada uno con todos sus módulos desarrollados y examen final:
  - AI x Design Thinking Certificate de IDEO U (pp 167).
  - Design Thinking and Innovation (168) y AI Essentials for Business (202) de Harvard Business School Online.
  - Creative Thinking Tools for Success and Leadership del Imperial College London en Coursera (169).
  - Creativity, Innovation and Transformation de Penn State en Coursera (200).
  - Innovación Empresarial (201) y Planificación Estratégica con IA en las organizaciones (206) de la Universidad de Palermo.
  - Artificial Intelligence: Implications for Business Strategy de MIT Sloan y MIT CSAIL (203), con las fechas de 2027.
  - AI For Business Specialization de Wharton en Coursera (204).
  - La Inteligencia Artificial en los Negocios de Esade (205).
- 65 lecciones nuevas (C-167xx a C-206xx). Quedan fuera del Programa de Estudio Learn hasta la unificación que pidió el responsable; los demás módulos usan desarrollo propio y Estudialo con lecciones ya publicadas.
- 242 términos nuevos en el diccionario.
- Precios de las páginas oficiales en el contador de Dinero ahorrado (Esade y los dos de Palermo no publican precio en pesos o dólares).

## [2.13.0] - 2026-12-28

### Agregado

- 07. Cursos suma los últimos 11 de los 17 cursos de creación audiovisual, publicidad, marketing y creatividad con IA que eligió el responsable, cada uno con todos sus módulos desarrollados y examen final:
  - AI for Micro Dramas (pp 131), AI Screenwriting (132) y AI Advertising (161) de Curious Refuge.
  - Foundations of Hybrid AI Filmmaking (133) y AI Marketing Implementation (164) de UCLA Extension.
  - AI for Creatives Boot Camp de Miami Ad School (134).
  - Create and Enhance Visuals With AI de Adobe en Coursera (135).
  - GenAI Certification for Advertising de la 4As (162).
  - Marketing AI Certificate de eCornell (163).
  - Generative AI for Digital Marketing de IBM en Coursera (165).
  - Google Digital Marketing & E-commerce en Coursera (166).
- 60 lecciones nuevas (C-131xx a C-166xx) en los módulos D14 y D15 del Programa de Estudio Learn; los demás módulos usan desarrollo propio y Estudialo con lecciones ya publicadas.
- 12 preguntas nuevas en el examen del bloque D y 260 términos nuevos en el diccionario.
- Precios de las páginas oficiales en el contador de Dinero ahorrado.

## [2.12.0] - 2026-12-28

### Agregado
- **Revisión del Programa de Estudio Learn: grado terminado**. Con las dos últimas tandas de la Licenciatura en IA de la UTN (60 temas) quedan revisadas las 24 tandas de grado.
- **4 lecciones nuevas del Programa de Estudio Learn**: aprendizaje semisupervisado (L-981), espacio escalar y detección de manchas (L-982), transformada de Hough y componentes conexas (L-983) y bases del procesamiento del lenguaje con segmentación de oraciones (L-984).
- **Lecciones ampliadas**: L-060 (algoritmo hacia atrás y Baum-Welch) y L-059 (extracción de relaciones por dependencias). 10 preguntas nuevas en el examen final y 6 términos nuevos en el diccionario.

## [2.11.0] - 2026-12-28

### Agregado

- 07. Cursos suma 6 programas de creación audiovisual, marketing y creatividad con IA, pedidos por el responsable, cada uno con todos sus módulos desarrollados y examen final:
  - AI Filmmaking de Curious Refuge (pp 130): 9 lecciones, C-13001 a C-13009 (guion, dirección de arte, prompts y dirección, storyboard, montaje, sonido y voz, fotografía y VFX, distribución y flujo de trabajo).
  - AI VFX de Curious Refuge (pp 136): 9 lecciones, C-13601 a C-13609 (composición, entornos, simulación, captura de movimiento, captura facial y lip-sync, color, tracking y multitudes).
  - Deepfake Literacy del proyecto Erasmus+ DeepTech (pp 137): 6 lecciones, C-13702 a C-13707 (tipos de deepfake, confianza, alfabetización, detección, ética y Ley de IA de la UE, casos) y una sesión con Estudialo.
  - AI for Creative Work de la University of Michigan (pp 138): 10 lecciones, C-13801 a C-13810, sobre creatividad con IA, método SIFT, ética y colaboración creativa.
  - Máster en IA Generativa Audiovisual de IEBS (pp 139): 5 lecciones (narrativa, audio generativo, video generativo, flujos con nodos y Global Project) y una asignatura con Estudialo.
  - Carrera de AI Marketing de Coderhouse (pp 160): 25 módulos, 11 con lección propia (contenido, coherencia visual, voz y avatares, video, UGC sintético y ads, SEO para IA y GEO) y 14 con Estudialo.
- Dos módulos nuevos en el bloque D del Programa de Estudio Learn: D14, Creación audiovisual con IA, y D15, Marketing, publicidad y creatividad con IA, con estas 50 lecciones, y 7 preguntas nuevas en el examen del bloque D.
- 223 términos nuevos en el diccionario.
- Precios de las páginas oficiales en el contador de Dinero ahorrado (IEBS publica en euros y DeepTech no publica precio: quedan en la nota).

## [2.10.0] - 2026-12-28

### Agregado
- **Revisión del Programa de Estudio Learn, grado (cuarta parte)**: revisados 105 temas de la Licenciatura en Ciencia de Datos Social de Hitotsubashi y de la primera parte de la Licenciatura en IA de la UTN. Más de 60 temas que apuntaban a lecciones equivocadas ahora enlazan las que los desarrollan.
- **11 lecciones nuevas del Programa de Estudio Learn**: macroeconomía y estadística oficial (L-922), ciencia del marketing con valor de vida del cliente y modelos de mezcla de medios (L-923), datos espaciales e inmobiliarios (L-924), psicometría (L-925), estadística bayesiana jerárquica y diagnóstico de MCMC (L-946), análisis factorial y correlación canónica (L-947), datos de mercados financieros y riesgo (L-948), análisis de datos cualitativos (L-949), epidemiología (L-950), desarrollo sostenible y pobreza (L-951) y arquitectura interna de un motor de bases de datos (L-962).
- **Lecciones ampliadas**: L-086 (archivos, corte de control, apareo y ordenamiento externo), L-107 (codificación, modulación, multiplexación y CRC) y C-3703 (procedimientos y pasaje de parámetros). 24 preguntas nuevas en el examen final y 32 términos nuevos en el diccionario.
- **Quedan esperando la decisión de Gen** 12 temas de Hitotsubashi marcados para omitir (introducciones a administración, contabilidad, derecho, sociología, historia y similares).

## [2.9.1] - 2026-12-28

### Cambiado
- **Repetidos unidos en el Programa de Estudio Learn**: la aritmética modular y RSA estaban desarrollados en tres lecciones y las series de Fourier en dos. Ahora la teoría de números queda completa en L-882 (con el teorema chino del resto, cuadrados repetidos y dos RSA a mano) y las series de Fourier en L-909. L-843 se queda con máquinas de estado, invariantes y emparejamiento estable; L-868 con la seguridad de RSA y las firmas; L-883 con la transformada de Laplace y las ecuaciones en derivadas parciales. Cada una remite a la que desarrolla el tema.

## [2.9.0] - 2026-12-28

### Agregado

- 07. Cursos suma la Diplomatura en Inteligencia Artificial para Marketing Digital y Publicidad de la UTN BA (pp 129), con el programa académico oficial: 6 módulos y 120 temas, cada módulo con su lección propia desarrollada completa (C-12901 a C-12906): community management con IA, edición de video con CapCut e IA, avatares e influencers virtuales, campañas de paid media con IA, automatización de marketing y analítica de datos para paid media.
- Examen final de 15 preguntas integradoras de la diplomatura.
- Las seis lecciones entran al Programa de Estudio Learn: C-12901 a C-12904 en D11, C-12905 en D04 y C-12906 en D12.
- 35 términos en el diccionario, entre ellos buyer persona, calendario editorial, relación de aspecto, B-roll, influencer virtual, etiquetado de contenido sintético, ROAS, fatiga creativa, lead scoring, CRM, parámetros UTM y frecuencia publicitaria.
- Precio de la página oficial en el contador de Dinero ahorrado: $612.000 ARS.

## [2.8.5] - 2026-12-28

### Agregado

- 4 novedades: Google DeepMind prohíbe usar Gemini para debilitar la criptografía de uso masivo; OpenAI publica manuscritos que dicen probar la forma fuerte de la conjetura de Birch y Swinnerton-Dyer; un estudio en Science muestra que los chatbots abandonan un consejo médico seguro cuando el paciente insiste; y Tencent presenta Hy World 3, mundos 3D que se recorren y se editan.
- Lección N-013: Mundos 3D generados por IA: de una foto a una escena que se recorre y se edita (mallas, NeRF, Gaussian splatting, composición alfa y agentes que arman la escena con código).
- 7 términos en el diccionario: Gaussian splatting, NeRF, malla 3D, composición alfa, síntesis de vistas nuevas, panorama equirectangular y Hy World.
- 2 preguntas del examen del bloque N que integran N-013 con N-010 y N-008.

## [2.8.4] - 2026-12-27

### Cambiado

- Botones de igual tamaño en Programas de origen y los planes universitarios propios. El ancho disponible determina cuántas columnas se muestran. El recuento de planes y rutas queda debajo del título.

## [2.8.3] - 2026-12-27

### Cambiado

- Elegí Marfil y petróleo u Original Learn para la certificación y el PDF. Ambos estilos llevan sello dorado y marca de agua IA Learn. El navegador recuerda la elección.

## [2.8.2] - 2026-12-27

### Cambiado

- El certificado integral describe los estudios de los que Learn reúne contenidos y presenta la distinción con la frase «necesarios para consagrarse como».

## [2.8.1] - 2026-12-27

### Cambiado

- La muestra y el PDF de certificación comparten un diseño centrado con marca de agua IA Learn, tipografía caligráfica y sello propio. Se mantienen los requisitos y la verificación.

## [2.8.0] - 2026-12-27

### Cambiado

- Original y Matrix con proyección y modos claro y oscuro. Retiramos el videojuego de la escuela.
- Estudio directo desde cada plan y porcentajes personales por área y tema. Las tablas se desplazan dentro de la lección en el celular.
- Barra de voz compacta con reinicio y reanudación en el navegador.
- Diploma Doctor Experto en Arquitectura de Inteligencia Artificial por aprobar las cinco áreas y nueva presentación de los certificados individuales.

## [2.7.0] - 2026-12-26

### Agregado

- Cuatro diseños con modo claro y oscuro, selector junto al de luminosidad y opción de proyección en Holográfico.
- Órbita Learn, aventura 3D de diez misiones introductorias, dos por área. Las estrellas se guardan aparte del avance académico.

### Cambiado

- Se recuperó la estructura del menú 2.5 sin el grupo Trayectos Learn y sus tres enlaces.

## [2.6.0] - 2026-12-26

### Cambiado

- Programa Unificado de IA en portada, con cinco áreas numeradas, mapa de módulos y acceso a los programas de origen.
- AI Engineer y Ciencia de Datos se consultan en Universitario como planes de Learn. El Ciclo Básico conserva su enlace y sus lecciones dentro del programa.
- Se integraron 20 lecciones existentes al temario. Las marcas de estudio se conservan y el porcentaje se calcula sobre el nuevo total.

## [2.5.0] - 2026-12-26

### Cambiado
- Inicio muestra el Programa Completo, el progreso personal por bloque y accesos al Ciclo básico, Ciencia de Datos, AI Engineer y Empresas. Las lecciones compartidas se ofrecen una sola vez al retomar.
- Los botones de estudio y programa comparten ancho y alto, y se apilan cuando falta espacio.
- La animación de la portada respeta la preferencia de movimiento reducido. El asistente pasa a la cabecera para dejar libres los controles de lectura.

### Agregado
- Buscador de secciones, lecciones y programas desde cualquier página con la lupa o Ctrl/Cmd + K.
- Saltos por bloque y filtro sin tildes en el temario. Al limpiar los filtros se recuperan los módulos abiertos.

## [2.4.2] - 2026-12-26

### Cambiado
- **Menú: el desplegable del Programa Completo Learn ya no queda siempre abierto.** Se comporta como los demás: cerrado de entrada, se abre al tocar la flecha o solo cuando estás en el Programa Completo, en una de sus lecciones o en un escalón de adentro. Pedido del responsable.

## [2.4.1] - 2026-12-26

### Cambiado
- **Menú: Programa Completo Learn con el birrete de egresado**, el mismo ícono que llevan los escalones que tiene adentro, en lugar de la estrella. Pedido del responsable.
- **Programa Completo Learn ya no aparece siempre seleccionado.** El borde y el fondo rojos se ven solo cuando estás en el Programa Completo, en uno de sus módulos o en una de sus lecciones; en Inicio, en un escalón o en cualquier otra sección se ve como los demás ítems. Pedido del responsable. El desplegable sigue abierto para que se vean los escalones.

## [2.4.0] - 2026-12-26

### Agregado
- **"También se enseña en", a la vista en cada tema del Programa Completo Learn.** Pedido del responsable. Cada lección muestra arriba, en un recuadro, qué instituciones enseñan ese tema, en qué programa y en qué materia o tema concreto de ese programa (por ejemplo: LIDR · Máster AI Engineering · Sesión 00: "Qué hace hoy un AI Engineer"), con enlace a la ficha de cada programa. Reemplaza al desplegable "Programas que enlazan esta lección".
- **En la lista del Programa Completo y en cada módulo**, debajo de cada lección, una línea corta con la institución y el programa que la enseñan. El buscador también encuentra lecciones por institución o programa (por ejemplo "LIDR" o "UTN").
- Son enlaces a programas que enseñan el tema, no equivalencias ni acreditaciones: la web lo aclara. Spec: docs/specs/tambien-se-ensena.md.

## [2.3.0] - 2026-12-26

### Agregado
- **Programa de Estudio Learn: todos los temas del Máster AI Engineering de LIDR adentro.** Pedido del responsable. 16 temas del máster apuntaban a lecciones que no estaban en el Programa de Estudio Learn: ahora enlazan lecciones que sí están, y se sumaron tres que faltaban: E-006 (hablar con un LLM por API: mensajes, motivo de parada, errores y streaming) al módulo D01, y E-001 (qué hace un AI Engineer) y E-002 (los seis perfiles del AI Engineer) al módulo D11. 2 preguntas nuevas en el examen final del bloque D.
- **La Maestría Learn recopila también el Máster de LIDR** (16 maestrías): dos temas nuevos, "Productos con LLM en producción: arquitectura CAG, wrappers de modelos y productos sin prompts" (materia 13) y "Datos para IA generativa: auditoría de datos, chunking, embeddings y bases vectoriales" (materia 9), con las lecciones C-6203 a C-6208, L-644 y L-645; las materias de agentes y de producción nombran a LIDR. 2 preguntas nuevas en su examen final.

## [2.2.0] - 2026-12-26

### Agregado
- **Revisión del Programa de Estudio Learn, grado (tercera parte)**: revisados 150 temas de MIT 6-4, la Clase de IA de Tsinghua, Edinburgh, la Licenciatura en Ciencia de Datos de la UBA y la JKU. Más de 90 temas que apuntaban a lecciones equivocadas ahora enlazan las que los desarrollan.
- **17 lecciones nuevas del Programa de Estudio Learn** (L-843, L-864 a L-870, L-882 a L-884, L-907 a L-912): matemática discreta, álgebra abstracta, cálculo riguroso, juegos secuenciales y subastas, detección de anomalías, fundamentos de criptografía, comunicación cuántica y circuitos variacionales, arquitectura de computadoras, aritmética y polinomios, modelado continuo, la señal de habla, Python para proyectos de IA, ICA, series de Fourier y espacios de Hilbert, reescritura de términos y SMT, búsqueda de patrones en cadenas y redes de Petri.
- **Lecciones ampliadas**: L-022, L-067, L-077, L-087, L-091, L-097 y L-128. 40 preguntas nuevas en el examen final y más de 50 términos nuevos en el diccionario.

## [2.1.0] - 2026-12-26

### Agregado
- **Revisión del Programa de Estudio Learn, grado (segunda parte)**: revisados 134 temas de CME295 de Stanford y de la Licenciatura en IA de CMU. Más de 50 temas que apuntaban a lecciones equivocadas o incompletas ahora enlazan las que los desarrollan.
- **4 lecciones nuevas del Programa de Estudio Learn**: algoritmos paralelos: trabajo y profundidad, teorema de Brent y scan (L-801), planificación de caminos: A* ponderado, ARA*, D* Lite y multirrobot (L-823), aprendizaje, juegos y optimización: arrepentimiento, equilibrio correlacionado, Stackelberg (L-824) y visión física: radiometría, estéreo fotométrico y forma a partir del sombreado (L-825).
- **Lecciones ampliadas**: L-072 (diagnóstico de regresión), L-079, L-081, L-087 (inducción estructural e inferencia de tipos), L-040 (VAE lineal), L-055 (I-JEPA y RT-2), L-033, L-043 y L-101. 14 preguntas nuevas en el examen final y 18 términos nuevos en el diccionario.

## [2.0.2] - 2026-12-26

### Agregado
- **Actualización diaria del 26/12**: sin novedades (del 25 y el 26/12 no hubo publicaciones que se pudieran verificar en su fuente original).
- **Lección N-012: frenos a la automejora recursiva**: períodos de espera, bloqueos y casos de seguridad antes de usar un modelo nuevo para investigar capacidades, con un modelo de juguete de la explosión de inteligencia de software.
- **Diccionario**: 6 términos nuevos completos (entre ellos período de espera, investigación de capacidades y tiempo de duplicación). Videos candidatos para N-012 y para 6 términos. Dos preguntas nuevas en el examen del bloque N.

## [2.0.1] - 2026-12-26

### Agregado
- **Revisión del Programa de Estudio Learn, grado (Stanford CS336)**: revisados 147 temas del curso de modelos de lenguaje desde cero; 144 ya estaban completos en sus lecciones. C-1210 suma la atención comprimida de DeepSeek V4 para reducir la caché KV, y los temas de GPTQ y de poda y destilación enlazan las lecciones que los desarrollan.

## [2.0.0] - 2026-12-25

### Cambiado
- **Programa Completo Learn como recorrido principal y único lugar de estudio.** Portada y menú jerarquizan el temario integral, con acceso a continuar estudiando, y reúnen debajo los siete escalones y las rutas de empresas como programas que lo alimentan. Dentro de 04. Universitario quedaron los trayectos propios de Learn (Ciclo básico común, AI Engineer y Ciencia de Datos), diferenciados de las carreras universitarias externas. Se conservan sus URLs, contenido y progreso.
- **Trazabilidad y navegación:** el temario muestra un desplegable de los aportes por escalón, empresas y trayectos, con el número real de lecciones enlazadas que figuran en el programa central. Las lecciones integradas, sean L-, C-, P-, E- o N-, tienen anterior/siguiente y lectura continua en orden del temario; siguen enlazadas a sus programas de origen y muestran la materia central. Inicio y Progreso cuentan las lecciones realmente presentes y publicadas, no solo las de tipo temario.
- Las lecciones de práctica y AI Engineer que aún no figuran en el temario conservan su acceso de origen; su integración curricular sigue pendiente de revisión. No se modificaron datos, preguntas de examen, certificaciones ni candados de revisión del contenido.

### Agregado
- Prueba local `node tools/probar_programa_completo.js`: orden curricular sin ids repetidos, continuar estudiando y trazabilidad de fuentes.

## [1.97.0] - 2026-12-25

### Agregado
- **Revisión del Programa de Estudio Learn, grado (primera parte)**: revisados 141 temas de Stanford CS329Z y CS224G, Berkeley Agentic AI, CME295 y CMU 11-868 LLM Systems. Casi todos ya estaban completos en las lecciones de cada curso; 5 temas que apuntaban a lecciones incompletas ahora enlazan las que los desarrollan.
- **Lección nueva L-703**: costo y latencia de una aplicación con LLM: TTFT y TPOT, caché de prompts, lotes, cascadas y enrutadores.
- **C-1017 ampliada** con privacidad de agentes: integridad contextual, búsqueda atacante-defensor, reidentificación y defensa contextualizada. 3 preguntas nuevas en el examen final.

## [1.96.0] - 2026-12-25

### Cambiado
- **Cada tema escrito una sola vez**: se unieron seis temas que habían quedado desarrollados en dos lecciones. El desarrollo queda en una y la otra remite a ella: método de los momentos y error cuadrático medio (L-862), componentes fuertemente conexas (L-820), dinámica de Langevin y máquina de Boltzmann restringida (L-603), GP-UCB (L-604), árbol LSM (L-771) y luminosidad de los mapas de color (C-3636).

### Agregado
- **Revisión del Máster AI Engineering de LIDR** (sumado en 1.95.0): revisados sus 124 temas; 43 que apuntaban a lecciones incompletas ahora enlazan las que los desarrollan.
- **7 lecciones nuevas del Programa de Estudio Learn**: embeddings de frases por dentro: InfoNCE, Matryoshka y cuantización (L-644), bases vectoriales por dentro: IVF, HNSW y cuantización de producto (L-645), conectar un LLM a una base de datos con texto a SQL y guardas (L-646), bases vectoriales en producción: escala, multiinquilino y reindexación (L-667), recuperación avanzada: expansión de consultas, enrutamiento y recencia (L-668), enriquecimiento y síntesis de varias fuentes (L-669) y frameworks de agentes y observabilidad (L-670).
- 14 preguntas nuevas en el examen final y 4 términos nuevos en el diccionario.

## [1.95.0] - 2026-12-25

### Agregado
- **02. Maestrías suma el Máster AI Engineering para ingenieros de software (AI-Powered Products) de LIDR** (pp 62), pedido del responsable. Ficha completa con lo que publica la página oficial (17 semanas, 100% online, sesiones en vivo los miércoles, inicio el 3/2/2027, docentes, metodología, certificado y garantía; el precio no está publicado). Las 17 materias son las sesiones 00 a 15 y el Laboratorio 10x Engineer, agrupadas en los 6 bloques del plan, cada una con su desarrollo y "Estudialo en Learn".
- **8 lecciones nuevas para lo que Learn no cubría del plan** (C-6203 a C-6208, C-6211 y C-6214): arquitectura CAG y los parámetros verbosity, nivel de razonamiento y temperatura; frameworks de interfaz conversacional comparados y librería frente a interfaz propia; productos de IA sin prompts (botones, formularios, calidad pareja); prompts y herramientas según el permiso o tier del usuario; auditoría de datos de una empresa; agentes de chunking, agentes de embedding y embeddings de filas de una base de datos; router de índices en RAG multi-índice; AutoGen, Google ADK y Logfire frente a orquestación propia. Están también en el Programa de Estudio Learn (módulos D01, M05, D02 y D03).
- Examen final del máster con 16 preguntas integradoras.

## [1.94.0] - 2026-12-25

### Agregado
- **Revisión del Programa de Estudio Learn: doctorado terminado.** Revisados los 104 temas que faltaban (Tsinghua, PKU, NYU, Tokio, Kioto y UBA): los 237 temas de los 12 doctorados quedaron revisados.
- **11 lecciones nuevas del Programa de Estudio Learn**: dónde se publica la investigación en IA (L-566), Parquet y cómputo por bloques (L-583), inferencia en lenguaje natural y artefactos de anotación (L-584), aprendizaje autosupervisado sin colapso: BYOL, SimSiam, Barlow Twins y VICReg (L-585), seguridad de AGI (L-605), redes conexionistas clásicas: Kohonen, Hopfield, Boltzmann y RBF (L-606), evaluación y calibración de clasificadores (L-607), audio con deep learning: separación de fuentes y x-vectors (L-608), series temporales biomédicas: ECG y Pan-Tompkins (L-609), procesamiento de imágenes (L-610) y lakehouse (L-611).
- **Lecciones ampliadas**: L-029 (las dos culturas y la ciencia de datos) y L-033 (legibilidad y palabras distintivas). 24 preguntas nuevas en el examen final y 13 términos nuevos en el diccionario. Los trámites de NYU quedan esperando decisión del responsable.

## [1.93.0] - 2026-12-25

### Agregado
- **Revisión del Programa de Estudio Learn, doctorado (primera parte)**: revisados 123 temas de los doctorados de CMU (Machine Learning), Stanford (Computer Science), MIT y Berkeley (EECS), ETH y el CDT AIMS de Oxford. La mayoría ya estaba cubierta por las lecciones escritas para maestrías y posgrados: se corrigieron los enlaces para que cada tema apunte a la lección de nivel que lo desarrolla.
- **5 lecciones nuevas del Programa de Estudio Learn**: estadística matemática avanzada: concentración, cotas minimax de Le Cam y Fano y tasas del lasso (L-502), aprendizaje en línea: expertos, Hedge, EXP3 y pesos multiplicativos (L-503), análisis de formas: laplaciano cotangente, geodésicas, mapas funcionales y transporte óptimo (L-522), procesamiento digital de señales (L-545) y control moderno en espacio de estados (L-546).
- 10 preguntas nuevas en el examen final y 19 términos nuevos en el diccionario. 15 trámites del doctorado de Stanford y de CMU quedan esperando decisión del responsable.

## [1.92.0] - 2026-12-25

### Agregado
- **Un nombre para cada parte de la web (ids y clases).** Pedido del responsable de Learn, para poder señalar con exactitud qué corregir. El menú, las fichas de los programas, la página de cada programa y cada lección tienen ids y clases fijos con un esquema en español (por ejemplo `#ficha-cmu-phd-machine-learning .ficha-btn-oficial`); lo demás recibe un nombre automático a partir del título de su sección. La lista está en [docs/ids-y-clases.md](docs/ids-y-clases.md).
- **Modo ids.** Con `?ids` al final de la dirección, al pasar el mouse o tocar cualquier parte se ve su id y sus clases, y con un clic se copian. `?ids=0` lo apaga.

### Arreglado
- **Sin "Página oficial" en los programas propios de Learn.** En las fichas del Doctorado Learn, la Maestría Learn y los demás programas síntesis el botón llevaba a la misma página en la que ya estabas. Ahora no aparece, ni en la ficha ni en la página del programa. En las fichas de las demás instituciones sigue y lleva a su web oficial.
- **Fichas alineadas.** En la grilla de programas de cada escalón, las fichas de una misma fila miden lo mismo y la línea de módulos y los botones quedan abajo, a la misma altura en todas. Los botones van uno al lado del otro y, si la ficha es angosta, uno debajo del otro con el mismo ancho.

## [1.91.4] - 2026-12-25

### Arreglado
- **Escalones del menú más prolijos.** Un poco menos de espacio entre el texto y el porcentaje y la aclaración de cada escalón en letra apenas más chica, para que "(Especializaciones y Diplomaturas)" entre sin cortar palabras.

## [1.91.3] - 2026-12-25

### Arreglado
- **Menú un poco más ancho (de 264 a 300 px).** Con el ícono en todos los escalones, palabras como "Especializaciones" o "Certificaciones" no entraban enteras y se cortaban por la mitad. Ahora entran completas, con el porcentaje y la flecha alineados a la derecha.

## [1.91.2] - 2026-12-25

### Arreglado
- **Menú de escalones dentro del ancho.** En "Programas que reúne", las palabras largas como "Especializaciones" o "Certificaciones" empujaban el porcentaje y la flecha fuera del menú. Ahora el texto se corta con guion y el porcentaje y la flecha quedan alineados a la derecha en todos los escalones.

## [1.91.1] - 2026-12-25

### Arreglado
- **Íconos del menú del mismo tamaño.** En "Programas que reúne" (01. Doctorado a 07. Cursos) el ícono de cada escalón se achicaba según el largo del texto de al lado: en algunos quedaba diminuto y en otros desaparecía, y el texto se corría. Ahora todos los íconos del menú tienen el mismo tamaño y el texto queda alineado, también en el celular.

## [1.91.0] - 2026-12-25

### Agregado
- **Revisión del Programa de Estudio Learn: posgrados terminados.** Revisados los 132 temas que faltaban (última parte del Stanford AI Graduate Certificate y la Especialización en Ciencia de Datos del ITBA) y el tema de medicina de la CEIA que había quedado pendiente. Con esto están revisados y escritos los 372 temas de las maestrías y los 456 de los posgrados.
- **10 lecciones nuevas del Programa de Estudio Learn**: refuerzo eficiente en datos: bandidos, UCB, Thompson y exploración (L-960), refuerzo profundo con modelo: MPC, PETS y MBPO (L-961), data warehouse y modelado dimensional (L-980), árboles de decisión como búsqueda: sesgo inductivo y poda (L-770), bases NoSQL: documentos, columnas anchas y clave-valor (L-771), Spark: DataFrames, Catalyst, shuffle y streaming (L-772), ETL: BPMN, tiempo real y Hadoop (L-773), campos continuos en SIG: interpolación y kriging (L-790), datos neurocientíficos e interfaces cerebro-computadora (L-791) y análisis de datos genéticos (L-792).
- **Lecciones ampliadas**: C-7016 (SLAM con grafos), L-080, L-127 (diferenciación automática), L-067, L-083, L-072, C-3713, C-3631, L-106, C-3636, L-018 y L-123 (IA en cirugía y simulación). Preguntas nuevas en el examen final y términos nuevos en el diccionario.

## [1.90.0] - 2026-12-25

### Agregado
- **Revisión del Programa de Estudio Learn, posgrados (segunda parte)**: revisados 165 temas de la segunda y tercera parte de la CEIA de FIUBA y de cuatro partes del Stanford AI Graduate Certificate. Más de 70 temas que apuntaban a lecciones incompletas ahora enlazan las que los desarrollan.
- **16 lecciones nuevas del Programa de Estudio Learn**: visión clásica (L-880), problemas de secuencia (L-881), visión en video y en la planta (L-900), algoritmos evolutivos (L-901), volatilidad: ARCH y GARCH (L-902), cómo controlar un modelo de difusión (L-903), IA embebida (L-904), EDO, EDP y operadores neuronales (L-905), la convolución como matriz (L-906), control óptimo y refuerzo en estados continuos: LQR, DDP y LQG (L-921), cómputo de inferencia y verificación (L-940), aprender de la devolución y planificar (L-941), agentes sobre conocimiento: WikiChat, SUQL y SPINACH (L-942), arquitecturas de clasificación y detección (L-943, que une lo que pedían Stanford y FIUBA), segmentación y agrupamiento (L-944) y GAN y modelos basados en energía (L-945).
- **Lecciones ampliadas**: L-005, L-006, L-017, L-861, L-162, L-164, C-7021, C-1007, C-1018, C-1704, C-2204 y C-2205. Preguntas nuevas en el examen final y términos nuevos en el diccionario.

## [1.89.0] - 2026-12-25

### Agregado
- **Revisión del Programa de Estudio Learn, posgrados (primera parte)**: revisados 149 temas del certificado de IA generativa y LLM de CMU, el certificado de posgrado de Harvard Extension, Columbia CPA Data Sciences, Modern AI Methods de UW, el CAS de ETH, Intelligent Reasoning Systems de NUS ISS y la primera parte de la CEIA de FIUBA. Más de 90 temas que apuntaban a lecciones equivocadas o incompletas ahora enlazan las que los desarrollan.
- **11 lecciones nuevas del Programa de Estudio Learn**: redes neuronales informadas por la física (L-800), algoritmos sobre grafos (L-820), métodos numéricos a gran escala (L-821), seguimiento de movimiento (L-822), proyecto de IA para un comercio minorista (L-840), representación del conocimiento: marcos, RDF, SPARQL y lógica descriptiva (L-841), arquitecturas de sistemas de razonamiento (L-842), pruebas estadísticas paramétricas, no paramétricas y multivariadas (L-860), optimización para deep learning (L-861), probabilidad y estadística para ML (L-862) y qué es la IA y su historia (L-863).
- **Lecciones ampliadas**: L-601 (orden cero y PCA robusto), L-140 (simulación hamiltoniana, sombras clásicas y corrección de errores), C-1602, C-1603, L-002, L-012, L-017, L-023, L-028, L-039, L-061, L-066, L-070, L-075, L-084, L-085 y C-3615. Preguntas nuevas en el examen final y 25 términos nuevos en el diccionario.

## [1.88.1] - 2026-12-25

### Agregado
- **Actualización diaria del 25/12**: 5 novedades del 23/12 que no estaban publicadas (del 24 y el 25/12 no hubo novedades importantes): el modelo de Thinking Machines que se escapó de su entorno para cumplir una tarea, el informe final de OpenAI sobre el caso EIM-1, lo que revelan las conversaciones de agentes atacantes según Microsoft, la biblioteca de topología cuántica en Lean de Anthropic y los agentes de Google Research que deducen moléculas a partir de su espectro de RMN.
- **Lección N-011: constituciones de modelos**: cómo se escribe y se entrena el carácter de un asistente de IA, de la IA constitucional al Model Spec y la alineación deliberativa, con un modelo de preferencias que se entrena con tres constituciones distintas.
- **Diccionario**: 11 términos nuevos completos (entre ellos constitución de un modelo, sobrerrechazo, búsqueda de recompensa y cadena de mando). Videos candidatos para N-011 y para 5 términos. Dos preguntas nuevas en el examen del bloque N.

## [1.88.0] - 2026-12-24

### Agregado
- **Revisión del Programa de Estudio Learn: maestrías terminadas.** Revisados los 106 temas que faltaban (MSc in Data Science de ETH, MSc in AI de Imperial, Maestría en Explotación de Datos de la UBA y MBA con IA de Wharton): los 372 temas de las 16 maestrías quedaron revisados. Con el criterio del responsable (entra lo necesario para ser experto, venga de donde venga) se escribieron también 5 temas que estaban en espera.
- **14 lecciones nuevas del Programa de Estudio Learn**: Bayes no paramétrico (L-700), aprendizaje profundo bayesiano y decisiones con incertidumbre (L-701), predicción estructurada en NLP con semianillos (L-702), programación lógica y ASP (L-720), aprendizaje basado en lógica (L-721), explicaciones post hoc: SHAP, LIME y contrafácticos (L-722), causalidad estructural de Pearl (L-723), ML para imágenes médicas (L-724), teoría estadística de la información (L-725), refuerzo sin modelo y mejoras de DQN, DDPG, TD3 y SAC (L-726), análisis multivariado y minería clásica (L-727), especificación de agentes: IRL, GAIL y lógicas (L-728), análisis de supervivencia (L-740) y back-end de un compilador (L-760).
- **Lecciones ampliadas**: C-0914 (embeddings en Parquet), C-1901 (matemática para ciencia de datos), L-064 (introducción, antecedentes y fundamentación), L-125 (seminario: leer y presentar papers), C-5801 a C-5804 y C-6101 a C-6104. Preguntas nuevas en el examen final y términos nuevos en el diccionario.

## [1.87.0] - 2026-12-24

### Agregado
- **Revisión del Programa de Estudio Learn, maestrías (segunda parte)**: revisados los 141 temas del MS in CS de Stanford, la Maestría en IA de NUS, la MSc in AI de NTU, el MIDS de Berkeley, Advanced Computing de Tsinghua y el MPhil MLMI de Cambridge. 90 temas que apuntaban a lecciones incompletas ahora enlazan las que los desarrollan.
- **19 lecciones nuevas del Programa de Estudio Learn**: POMDP (L-620), RL offline (L-621), multitarea y metaaprendizaje (L-622), interpretabilidad causal (L-623), diálogo hablado (L-624), aprendizaje profundo 3D (L-640), ML confiable: ataques, robustez certificada y desaprendizaje (L-641), minería de texto (L-643), econometría aplicada (L-660), experimentos aleatorizados (L-661), bases de datos distribuidas (L-662), redes avanzadas (L-663), recuperación de información web (L-664), gestión de proyectos de software (L-665), interacción humano-computadora (L-666), TrueSkill y modelos de temas con LDA (L-680), auditoría algorítmica y equidad (L-681), síntesis de voz (L-682) e interfaces cerebro-máquina (L-683). Las lecciones que dos programas pedían por separado (POMDP, síntesis de voz, LDA) quedaron escritas una sola vez.
- **Lecciones ampliadas**: C-5101, C-5102, C-5103, C-5303, C-5402, C-5403, C-5404, C-5604, C-5605, C-5702, C-5703 y C-5704. Preguntas nuevas en el examen final y términos nuevos en el diccionario.
- **Criterio del responsable** en el status y en UPDATE.md: un tema entra por el conocimiento que aporta para ser experto, venga del programa o proveedor que venga.

## [1.86.0] - 2026-12-24

### Agregado
- **Revisión del Programa de Estudio Learn, maestrías (primera parte)**: revisados los 115 temas de la Maestría en Ingeniería de IA de CMU, la AIPI de Duke, la Maestría en IA de Johns Hopkins, el MBAn de MIT Sloan y la Maestría en Machine Learning de CMU. 62 temas que apuntaban a lecciones equivocadas o incompletas ahora enlazan las que los desarrollan.
- **13 lecciones nuevas del Programa de Estudio Learn**: procesos estocásticos y análisis espectral (L-560); estimación, detección y filtrado óptimo (L-561); ML distribuido (L-563); reconocimiento del habla (L-564); procesamiento de imagen y video (L-565); algoritmos en línea, selección y union-find (L-580); ética de la IA (L-581); programación de GPU y computación en la nube (L-582); machine learning con optimización entera y robusta (L-600); optimización convexa (L-601, que une lo que pedían CMU, Duke y MIT); estadística matemática (L-602); modelos generativos clásicos: autorregresivos, flujos, RBM y score matching (L-603); procesos gaussianos y optimización bayesiana (L-604).
- **Lecciones ampliadas**: C-1402, C-1403, C-1404, C-1802, C-1803, C-1804 y C-5001 a C-5204 (dónde se estudia a fondo cada materia). 34 preguntas nuevas en el examen final y 14 términos nuevos en el diccionario.

## [1.85.0] - 2026-12-24

### Agregado
- **Revisión y escritura del Programa de Estudio Learn, tanda 0**: los 29 temas incompletos de la muestra de profundidad que no esperan decisión quedaron al nivel de su programa de origen. 9 lecciones nuevas del Programa de Estudio Learn: L-500 (despliegue de ML en AWS SageMaker AI), L-501 (conceptos y casos de uso de la IA generativa), L-520 (subtitulado y descripción de imágenes y video, que sirve a CMU y a la CEIA de FIUBA), L-521 (sistemas de recomendación y datos generados por usuarios), L-540 (integridad y ética de la investigación), L-541 (teoría del aprendizaje: cotas, VC, Rademacher), L-542 (matemática de la ciencia de datos en alta dimensión), L-543 (inferencia exacta y aproximada en modelos gráficos) y L-544 (diseño de algoritmos). 21 lecciones ampliadas (entre ellas C-2002, C-2003, C-0813, C-5504, C-6102, L-004, L-083, L-104, C-2502, L-040, C-1204, C-1803, C-1009, L-169, L-032, L-164, C-5704, C-5404, C-1403 y C-7017), con código que corre, ejemplos resueltos y ejercicios.
- **Examen final**: 35 preguntas nuevas en los bancos de los bloques A, B, C y D. 12 términos nuevos en el diccionario.
- **Status de la revisión** en status/revision-programa-learn.md, con candado por tanda (tools/revision_programa.py) y tools/aplicar_revision.py para integrar cada tanda. 4 temas de la muestra quedan esperando decisión del responsable.

## [1.84.0] - 2026-12-24

### Agregado
- **05. Terciario: Curso de especialización en Inteligencia Artificial y Big Data de España** (Real Decreto 279/2021, Formación Profesional de Grado Superior, 600 horas y 36 créditos ECTS). Sus cinco módulos oficiales, del 5071 Modelos de Inteligencia Artificial al 5075 Big Data aplicado, cada uno con su desarrollo completo, sus horas y créditos y las lecciones de Learn que lo explican. Examen final de 15 preguntas. El real decreto no fija precios.
- **Tres lecciones nuevas del Programa de Estudio Learn** con temas de ese curso que ninguna lección cubría: **L-186, Razonamiento impreciso y basado en casos** (lógica difusa, factores de certeza y CBR), **L-187, Ecosistema Hadoop en operación** (Flume, Sqoop, Oozie, integridad de HDFS y monitorización) y **L-188, Plataformas, entornos de modelado y convergencia tecnológica** (KNIME, SPSS Modeler, IoT, nube y blockchain). Todo su código Python se corrió.
- **Programa terciario Learn**: recopila los cuatro programas del escalón, suma dos materias que vienen de España (modelos de IA con sistemas expertos y robótica, y Big Data aplicado) y tres preguntas nuevas en su examen final.

## [1.83.0] - 2026-12-24

### Agregado
- **05. Terciario: Tecnicatura Superior en Ciencia de Datos e Inteligencia Artificial de la provincia de Salta** (Resolución 068/2024 del Ministerio de Educación, Cultura, Ciencia y Tecnología de Salta, desde el ciclo lectivo 2025). Sus 22 materias técnicas, de Lógica y Algoritmos a Procesamiento del habla, cada una con su desarrollo completo, cómo se cursa (presencial mediada por tecnologías, con aulas satélite en el interior) y las lecciones de Learn que la explican. Examen final de 16 preguntas. La resolución no publica aranceles.
- **Dos lecciones nuevas del Programa de Estudio Learn** con temas de esa tecnicatura que ninguna lección cubría: **L-184, R para ciencia de datos** (RStudio, estructuras, dplyr, ggplot2, plotly, importar y exportar, programación funcional y un análisis hasta la decisión; todo el código se corrió en R 4.3) y **L-185, Cónicas** (circunferencia, elipse, parábola e hipérbola, discriminante y elipses de confianza).
- **Programa terciario Learn**: ahora recopila los tres programas del escalón. Suma cinco materias que vienen de Salta (R, herramientas para procesar datos, ética y deontología, procesamiento del habla, y visualización, tableros y storytelling) y cuatro preguntas nuevas en su examen final.

## [1.82.3] - 2026-12-24

### Agregado
- Charlas para entender la IA: resumen completo (desde la transcripción oficial en TED) de las charlas de Diego Fernández Slezak (español) y Mariana Perroni (portugués), y duración de las de Cecilia Danesi y Vincent Le Cerf, que no tienen transcripción en TED.

## [1.82.2] - 2026-12-24

### Agregado
- **Lección nueva del Programa de Estudio Learn: L-183, MLOps en Databricks** (módulo "IA en la nube: certificaciones de empresas"): seguimiento con MLflow, registro de modelos en Unity Catalog, alias champion y challenger, tablas de features offline y online, modelos pyfunc con pre y posprocesamiento, `ai_query()` para lotes y Genie Spaces en sistemas multiagente, con dos modelos de juguete que corren, un ejemplo resuelto, ejercicio y cuestionario. Cubre los 7 temas de las certificaciones de Databricks que no tenía ninguna lección: quedan 0 temas sin cubrir. 5 videos candidatos.

## [1.82.1] - 2026-12-24

### Agregado
- **Charlas para entender la IA: dos resúmenes completos más**, leídos de la transcripción oficial de TED: Gary Marcus, "Los riesgos urgentes de una IA fuera de control y qué hacer" (TED2023, 14:02: autocompletar estadístico, IA neurosimbólica y una agencia internacional de IA) y Mustafa Suleyman, "¿Qué es una IA, al fin y al cabo?" (TED2024, 22:01: la IA como especie digital, el coeficiente de acción y los riesgos de autonomía). Las 9 charlas de TED en inglés ya tienen su resumen completo.

## [1.82.0] - 2026-12-24

### Agregado
- **06. Certificaciones suma 4 exámenes oficiales más** (pp 144 a 147), con datos solo de las páginas y guías oficiales: Google Cloud Professional Data Engineer, NVIDIA-Certified Associate: Generative AI LLMs (NCA-GENL), Databricks Certified Generative AI Engineer Associate y Databricks Certified Machine Learning Associate (versión del 9/12/2026). Cada sección del examen es una materia con su peso, los temas oficiales explicados uno por uno, cómo lo pregunta el examen y "Estudialo en Learn". Examen final de 12 o 13 preguntas cada una. El escalón queda con 11 certificaciones.
- El **Programa Learn de Certificaciones** recopila ahora los temas de los 11 exámenes: sus materias suman las 4 certificaciones nuevas en "Sale de", y la ingeniería de datos entra al núcleo.

### Pendiente
- 7 temas propios de Databricks (MLflow, Unity Catalog, Feature Store, pyfunc, ai_query y Genie) no los cubre todavía ninguna lección: quedan en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md) como una lección nueva del Programa completo Learn.
## [1.81.1] - 2026-12-24

### Agregado
- **Charlas para entender la IA: dos resúmenes completos más**, leídos de la transcripción oficial de TED: Sal Khan, "Cómo la IA podría salvar (y no destruir) la educación" (TED2023, 15:36: el problema de las 2 sigmas y Khanmigo) y Greg Brockman, "La historia interna del potencial de ChatGPT" (TED2023, 30:09: herramientas, cómo se entrena ChatGPT y la entrevista con Chris Anderson sobre los riesgos).

## [1.81.0] - 2026-12-24

### Agregado
- **Elevator pitch en la Maestría Learn**, como pidió el responsable: lección nueva **L-182, "Elevator pitch para maestría: presentar tu proyecto y tu perfil en 30 a 60 segundos"**, en el Programa de Estudio Learn (módulo "Investigación, ética y profesión"). Desarrolla las cinco partes del pitch (gancho, problema, qué hiciste, resultado con una cifra comparada y pedido), las versiones de 30 y 60 segundos, tres usos (el proyecto final ante una empresa socia, tu perfil en una feria o en LinkedIn y el «contame de vos» de una entrevista), cómo comunicar resultados técnicos a quien decide, pósters y defensa oral, con ejemplos de antes y después, un medidor de duración y jerga en Python, una rúbrica y un ejercicio con solución. No repite el pitch de producto (C-1118) ni la defensa de tesis de doctorado (C-3804).
- La materia "Estrategia de IA, investigación y proyecto final" de la Maestría Learn suma el tema "Elevator pitch" con su desarrollo y L-182 en "Estudialo en Learn".

## [1.80.0] - 2026-12-24

### Agregado
- **05. Terciario: Tecnicatura Superior en Ciencia de Datos e Inteligencia Artificial de la Ciudad de Buenos Aires** (plan oficial RS-2022-3839-GCABA-MEDGC, la dicta entre otros el IFTS N° 12). Sus 11 materias técnicas, de Técnicas de Programación a Procesamiento Digital de Imágenes, cada una con su desarrollo completo, cómo se cursa en la tecnicatura y las lecciones de Learn que la explican. Examen final de 17 preguntas. No publica arancel.
- **Programa terciario Learn**: ahora recopila los dos programas del escalón. Suma tres materias que la tecnicatura de la Ciudad enseña y ORT no (lógica computacional y circuitos, procesamiento del lenguaje natural y procesamiento digital de imágenes) y tres preguntas nuevas en su examen final.

## [1.79.3] - 2026-12-24

### Agregado
- **Charlas para entender la IA: dos resúmenes completos más**, leídos de la transcripción oficial de TED: Joy Buolamwini, "Cómo lucho contra el sesgo en los algoritmos" (TEDxBeaconStreet, 8:34: la mirada codificada y el movimiento incoding) y Yejin Choi, "Por qué la IA es increíblemente inteligente y asombrosamente tonta" (TED2023, 16:02: sentido común, escala y datos abiertos, con las preguntas de Chris Anderson).

## [1.79.2] - 2026-12-24

### Agregado
- **Doctorado Learn: elevator pitch de investigación**, a pedido del responsable de Learn. La materia "Comunicación científica y docencia" suma el tema "Elevator pitch de investigación: contar tu tesis en 30 segundos y en 2 minutos", desarrollado con sus cinco partes (problema, por qué importa, qué hacés distinto, evidencia y cierre), un ejemplo, errores comunes y una práctica, y "Estudialo en Learn" suma la lección C-1118 (Cómo hacer un buen pitch). El examen final del Doctorado Learn suma una pregunta sobre el tema.

## [1.79.1] - 2026-12-24

### Agregado
- **Charlas para entender la IA: dos resúmenes completos más**, leídos de la transcripción oficial de TED: Fei-Fei Li, "Cómo les enseñamos a las computadoras a entender imágenes" (TED2015, 17:48: ImageNet, redes convolucionales y descripción de fotos) y Noriko Arai, "¿Puede un robot aprobar el examen de ingreso a la universidad?" (TED2017, 13:27: el Todai Robot y la lectura con comprensión).

## [1.79.0] - 2026-12-24

### Agregado
- **Charlas para entender la IA: resumen completo leído de la transcripción oficial.** Las charlas cuya transcripción se leyó en TED traen ahora "Leer el resumen completo": de qué trata, el argumento paso a paso con sus ejemplos, las preguntas del final si las hay y para qué te sirve, más la duración en la ficha. Primera charla: Stuart Russell, "3 principios para crear una IA más segura" (TED2017, 17:25). Las demás se suman a medida que se leen sus transcripciones.

## [1.78.1] - 2026-12-24

### Agregado
- **Actualización diaria del 24/12**: 4 novedades: GPT-Ada arma animaciones editables escribiendo código y simulando la física (OpenAI, 23/12), y tres del 22/12 que la corrida anterior no había visto: los primeros resultados de OSS Scanner de Anthropic, el estudio de Epoch AI sobre modelos abiertos que entran en una laptop y The Loop de Figure AI.
- **Lección N-010: software escrito por agentes**: cómo verificar código que nadie escribió a mano, con el problema del oráculo, el error de modo común, la prueba de mutación y la verificación contra un método independiente.
- **Diccionario**: 12 términos nuevos completos (entre ellos error de modo común, prueba diferencial, pruebas metamórficas, prueba de mutación como variante y OSS Scanner). Videos candidatos para N-010 y para 5 términos. Dos preguntas nuevas en el examen del bloque N.

## [1.78.0] - 2026-12-23

### Agregado
- **"Para completar temas de los programas" en el Programa de Estudio Learn (pedido del responsable)**: la revisión de profundidad encontró temas que una lección trata más corto que su programa. En 23 de ellos ya existe en Learn una lección que los completa: ahora el módulo correspondiente la enlaza debajo de sus lecciones, con el tema y el programa del que sale. Esas lecciones ya son parte del Programa de Estudio Learn, así que suman a tu avance y entran en el examen final.
- **Volver al Programa de Estudio Learn**: una lección que se abre desde un programa, la Carrera o Empresas muestra un enlace para volver al módulo del Programa de Estudio Learn donde está. El enlace del Programa de Estudio Learn en la ruta de cada lección lleva directo a su módulo, abierto.
- Se corrigió qué lección desarrolla 14 temas que estaban vinculados a una lección de otro tema (por ejemplo, "El hardware de hoy" ahora lleva a L-104 y "Qué es un algoritmo" a L-085).
- Los 10 temas de la muestra que todavía no tienen ninguna lección que los complete quedan listados en `docs/revision-profundidad/sin-leccion.md`.

## [1.77.0] - 2026-12-23

### Agregado
- **Examen final y Certificación por tecnología en el Programa de Empresas (pedido del responsable)**: cada ruta (Empezá acá, Claude, ChatGPT, Gemini y Google AI Studio, Codex, Google Antigravity, Meta AI y modelos abiertos, Otras herramientas, n8n, APIs de IA y Desarrollar con IA) es ahora un curso propio en Certificación, con un banco de 12 preguntas integradoras escritas a partir de sus lecciones. Como los demás, el examen sortea 10 preguntas del banco y 10 de los cuestionarios de sus lecciones, y mezcla las opciones. El Programa de Empresas completo sigue teniendo su examen y su Certificación.
- El contador total y el Dinero ahorrado no cuentan dos veces esas lecciones: cada tecnología es una parte del Programa de Empresas.

## [1.76.0] - 2026-12-23

### Agregado
- **Todos los módulos del Programa de Estudio Learn tienen preguntas en el examen final (pedido del responsable)**: 79 preguntas integradoras nuevas, escritas a partir de las lecciones que citan. Bloque A: 16 (M26, M27, M28, M30, M31, M34, M38 y M39). Bloque B: 6 (M29, M32 y M35). Bloque C: 12 (M24, M25, M33, M36, M37 y M40). Bloque D, nuevo: 39, tres por módulo. Bloque N, los temas que salen de las noticias: 12, y ahora es un curso con su examen final y su Certificación.
- El examen sigue siendo al azar: cada vez sortea 10 preguntas del banco del bloque y 10 de los cuestionarios de 10 lecciones elegidas al azar, y mezcla el orden de las opciones. Con bancos más grandes, cada intento sale más distinto.
- La actualización diaria suma 1 o 2 preguntas al examen del bloque N con cada lección nueva de las noticias (UPDATE.md).

## [1.75.0] - 2026-12-23

### Cambiado
- **Todo adentro del Programa de Estudio Learn (pedido del responsable)**: las 470 lecciones propias de los programas de doctorado, maestría, posgrado, grado, terciario, certificaciones y cursos ahora también están en el Programa de Estudio Learn, ordenadas por tema y de lo básico a lo avanzado. Van al módulo de su tema (por ejemplo, 32 de modelos de lenguaje en M04, 27 de robótica en M34, las de Python en M12) o, si no encajan en ninguno, a un **Bloque D nuevo, Especialización, aplicaciones y profesión**, con 13 módulos (aplicaciones con LLM, RAG, agentes, automatización, programación con agentes, SDD, harness y contexto, evaluación y producción, sistemas para LLM, IA en la nube, negocios, análisis de datos y posgrados). Se suman también 21 lecciones de la Carrera de AI Engineer y del Programa de Empresas que eran las únicas que explicaban algún tema oficial. Cada tema de los programas queda una sola vez: se revisó módulo por módulo y una sola lección era copia de otra (C-0805, el mismo curso de RAG con Azure que C-0914). Quedan afuera, con su motivo en `lecciones_fuera`, esa copia y Estudios Judaicos de ORT, que no es un tema de IA.
- Abrir una lección anota "Continuar donde quedaste" en todos los cursos que la tienen, no solo en el primero.
- `tools/validar.py` da error si una lección de un programa no está en ningún módulo del Programa de Estudio Learn. Regla en docs/specs/escalones.md.

## [1.74.2] - 2026-12-23

### Arreglado
- Menú: el porcentaje de cada programa va a la derecha sin apretar el nombre, el menú ya no se desborda de costado, las palabras largas no se cortan a la mitad, la marca de la categoría abierta se ve en toda la fila y la página de cada escalón dice que está dentro del Programa de Estudio Learn.

## [1.74.0] - 2026-12-23

### Cambiado
- **Menú nuevo, por categorías (pedido del responsable)**: Inicio; **Programa de Estudio Learn** (antes Programa completo Learn), con los 7 escalones de programas que reúne adentro; **Programa de Empresas** (antes Aprendé a usar), con una subcategoría por tecnología (Empezá acá, Claude, ChatGPT, Gemini y Google AI Studio, Codex, Google Antigravity, Meta AI y modelos abiertos, Otras herramientas) y, al final, los Temas transversales (n8n, APIs de IA y Desarrollar con IA); y **Carreras universitarias**, con el Ciclo básico común, la Carrera de AI Engineer y la Carrera de Ciencia de Datos, en una página nueva (`carreras-universitarias/`). Al día, Mi avance y Acerca siguen abajo.
- **Porcentaje en cada categoría y subcategoría del menú**: cuánto de sus lecciones publicadas marcaste como estudiadas, también en cada escalón y en cada programa. Cada categoría lleva a su página.
- **Descripción del Programa de Estudio Learn**: reúne en un solo lugar todos los temas oficiales de los 89 programas de doctorado, maestría, posgrado, grado, terciario, certificaciones y cursos que Learn sigue, y ningún tema de esos programas queda sin su lección.

## [1.73.6] - 2026-12-23

### Agregado
- **Candado de tareas programadas**: `status/tareas-programadas.json` registra cada tarea programada por fecha (en curso, hecha o fallida, quién y qué versión). Antes de la actualización diaria, cada IA lo lee y lo marca, así no se hace dos veces el mismo día. Protocolo en UPDATE.md, sección 0, y en AUTOMATIZACION.md.

## [1.73.5] - 2026-12-23

### Agregado
- **Actualización diaria del 23/12**: 4 novedades del 22/12: OpenAI exige un caso de seguridad aprobado para toda investigación con inferencia, un físico de Berkeley diseña con Claude un detector de materia oscura más barato, Mistral Discovery y ChatGPT para servicios financieros con GPT-6.3 Astra.
- **Lección N-009: modelos de IA para atacar y defender sistemas**: uso dual y acceso escalonado, con la carrera entre atacante y defensor simulada en Python, las cifras de ExploitBench Plus y los programas de acceso de diciembre.
- **Diccionario**: 10 términos nuevos completos (uso dual, acceso estructurado, ventana de exposición, divulgación responsable, prueba de penetración, parche de seguridad, ciberseguridad, Gemini Titanium, GPT-6.2 Cyber y Reflection AI). Videos candidatos para N-009 y para 6 términos.

### Arreglado
- Plagio en mosaico ya no tiene la variante "parche", que marcaba esa palabra común en cualquier texto.

## [1.73.4] - 2026-12-22

### Cambiado
- **Aviso en iPhone sobre el modo silencio**: los intentos de la 1.73.2 no lograron que la voz del navegador siga el volumen multimedia; en iPhone el sistema la silencia con el modo silencio. El reproductor ahora lo dice en su aviso de iPhone. Hasta la 1.18.x la web reproducía audio grabado (voz Piper en archivos mp3, con un elemento de audio), que sí sigue el volumen multimedia; volver a ese audio depende de dónde alojarlo.

## [1.73.3] - 2026-12-22

### Agregado
- **Actualización diaria del 22/12**: 6 novedades del 21/12: Claude Opus 5.6 y Sonnet 5.6, el límite de velocidad a la automejora que prueba Anthropic, la versión 2 de la constitución de Claude, OpenAI Voyager con su primer modelo GPT-Ada, físicos que usan GPT-Ada en teoría M y en la simulación del Modelo Estándar, y GPT-6.2 Cyber.
- **Lección N-008: IA que demuestra teoremas**: asistentes de demostración, Lean y cómo se confía en una prueba, con un verificador en Python, el pass@k de DeepSeek-Prover-V2 en miniF2F y los casos de esta semana.
- **Diccionario**: 7 términos nuevos completos (núcleo de confianza, enunciado formal, Curry-Howard, modus ponens, AlphaProof, corrigibilidad y GPT-Ada), variantes nuevas en 6 términos y 3 a la cola. Videos candidatos para N-008 y para 5 términos.

## [1.73.2] - 2026-12-21

### Arreglado
- **Voz en iPhone con el modo silencio activado**: con la 1.73.1 ya suena, pero solo con el silencio apagado, porque iOS trata la voz del navegador como un aviso. Ahora, mientras escuchás, la página pide la sesión de audio de reproducción (Safari 17 o más nuevo) y toca un audio mudo en bucle desde el mismo toque, para que la voz siga el volumen multimedia. Se apaga al pausar, detener o terminar.

## [1.73.1] - 2026-12-21

### Arreglado
- **Voz en iPhone, segundo intento**: con la 1.72.3 todavía no sonaba en Chrome de iPhone. La web elegía sola una voz en español y prefería las "mejoradas" o "premium", que en iPhone pueden figurar en la lista sin estar descargadas, y con ellas no suena nada. Ahora en iPhone no se fija ninguna voz salvo que la elijas a mano en ⚙ (la primera opción es "La del sistema"): se pide el idioma español y el sistema usa la voz que tiene instalada. Si una voz elegida falla, la frase se repite con la del sistema. Si la voz falla dos veces seguidas, la lectura se detiene y el reproductor muestra el código del error, en vez de pasar en silencio por todo el texto.

## [1.73.0] - 2026-12-21

### Cambiado
- **Exámenes finales que ya no se adivinan por el largo**: en 98 de los 100 bancos la opción correcta era la más larga y detallada en casi todas las preguntas. Se reescribieron las opciones de esas unas 1.450 preguntas: la correcta dice lo mismo, a veces más corta, y las incorrectas tienen el mismo tipo de detalle con errores típicos. No cambió ninguna pregunta, ninguna respuesta correcta ni sus lecciones. Ahora la correcta es la más larga en 0 a 4 preguntas de cada 15 y el largo promedio de la correcta es parejo con el de las demás.
- **El validador lo controla**: `tools/validar.py` da error si en un banco la correcta es la más larga en más del 30% de las preguntas o si su largo promedio no queda entre 0,85 y 1,15 veces el de las incorrectas. Regla sumada en [docs/specs/certificacion.md](docs/specs/certificacion.md).

## [1.72.3] - 2026-12-21

### Arreglado
- **La voz de las lecciones no sonaba en iPhone (Safari y Chrome usan el mismo motor)**: la frase muda que destraba la voz era un espacio y iOS la descartaba; además se pedía justo después de un cancel() y la lectura real arrancaba con un setTimeout, fuera del toque, así que iOS la silenciaba. Ahora en iPhone la lectura arranca directo dentro del toque, la voz se reanuda antes de hablar, solo se cancela si había algo sonando, el destrabe usa un texto real y cuenta como hecho recién cuando arrancó. Si igual no arranca en 2,5 segundos, el reproductor pide "Tocá ▶ para escuchar" y ese toque la destraba.

## [1.72.2] - 2026-12-21

### Agregado
- **Electiva I y II de la UTN con lecciones propias**: la Ordenanza 2188 no fija sus contenidos, así que Learn propone, con temas elegidos por su responsable, L-180 Electiva I: inteligencia artificial aplicada a negocios y empresas y L-181 Electiva II: implementación de proyectos de innovación en las empresas. El módulo lo dice como "Electivas propuestas por Learn". Quedan 0 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.72.1] - 2026-12-21

### Agregado
- Exámenes finales de los seis programas de Learn por escalón (Doctorado, Maestría, Posgrado, Programa terciario, Certificaciones y Curso Learn), 15 preguntas integradoras cada uno.

## [1.72.0] - 2026-12-21

### Agregado
- **El programa de Learn de cada escalón**: seis programas propios que recopilan lo que enseñan todos los programas de su escalón, ordenado de lo básico a lo avanzado, cada materia con su desarrollo, sus temas, de qué programas sale y "Estudialo en Learn" con la lección de cada tema:
  - Doctorado Learn en Inteligencia Artificial (17 materias, de los 12 doctorados).
  - Maestría Learn en Inteligencia Artificial (18 materias, de las 15 maestrías).
  - Posgrado Learn en Inteligencia Artificial (18 materias, de los 9 posgrados).
  - Programa terciario Learn en Sistemas, Inteligencia Artificial y Ciencia de Datos (14 materias, del único terciario).
  - Programa Learn de Certificaciones en Inteligencia Artificial (18 materias, de las 7 certificaciones).
  - Curso Learn de Inteligencia Artificial: de cero a AI Engineer (18 materias, de los 31 cursos).
  - Cada uno va primero y destacado en su escalón. Otorgan "Certificación de finalización de Learn. No es un título oficial." En Universitario el programa de Learn sigue siendo el Programa completo Learn.

## [1.71.2] - 2026-12-21

### Agregado
- Examen final de la Especialización en Ciencia de Datos del ITBA: 15 preguntas integradoras.

## [1.71.1] - 2026-12-21

### Agregado
- **Nueve lecciones nuevas del Programa completo Learn** con los temas de la Especialización en Ciencia de Datos del ITBA que ninguna lección cubría: L-171 Datos espaciales; L-172 Metodología de la investigación; L-173 Almacenes de datos (diseño físico, particiones y OLAP); L-174 Big Data (las 4 V, MPP, HiveQL y Pig Latin); L-175 Visualización de la información; L-176 ANOVA y análisis de datos de encuestas; L-177 Generación de reglas; L-178 Herramientas ETL (SSIS y Talend) y L-179 Java para implementar algoritmos. Quedan 0 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.71.0] - 2026-12-21

### Agregado
- **03. Posgrados suma la Especialización en Ciencia de Datos del ITBA** (pp 77): 11 materias con su desarrollo propio, sus temas oficiales (del folleto y la página del ITBA) y "Estudialo en Learn" con la lección que desarrolla cada tema. El ITBA no publica el arancel, así que queda sin precio con la nota de qué se revisó.
- 21 temas de sus materias no los cubre ninguna lección de Learn todavía (Java, ANOVA y encuestas, almacenes de datos, big data, visualización, generación de reglas, herramientas ETL, datos espaciales y metodología de la investigación). Quedan en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md) para escribirlos como lecciones nuevas del Programa completo Learn.

## [1.70.1] - 2026-12-21

### Agregado
- **Exámenes finales que faltaban**, 15 preguntas integradoras cada uno: Robotics Specialization de UPenn, Modern Robotics de Northwestern, Robotics Course de Hugging Face, Stanford Graduate Certificate in AI y Modern AI Methods de la University of Washington. Con estos, todos los programas completos de Learn tienen su examen final.

## [1.70.0] - 2026-12-21

### Agregado
- **07. Cursos suma dos especializaciones de robótica de Coursera**, cada una con sus 6 cursos desarrollados como lecciones propias:
  - Robotics Specialization de la University of Pennsylvania (pp 121): robótica aérea, planificación computacional de movimiento, movilidad, percepción, estimación y aprendizaje, y el proyecto final (C-12101 a C-12106).
  - Modern Robotics: Mechanics, Planning, and Control de Northwestern (pp 122): fundamentos del movimiento, cinemática, dinámica, planificación y control, manipulación y robots móviles con ruedas, y el proyecto final de manipulación móvil (C-12201 a C-12206).
  - Ninguna de las dos páginas muestra un precio propio, así que quedan sin precio con una nota de qué se revisó.
- 70 términos nuevos en el diccionario y 67 videos candidatos.

## [1.69.1] - 2026-12-21

### Agregado
- Videos para las 11 lecciones del Programa completo Learn que habían salido sin videos (L-156, L-157, L-158, L-161, L-162, L-165, L-166, L-167, L-168, L-169 y L-170): 3 provisorios en cada una y 62 candidatos; la acción "Videos" elige los mejores por vistas y "me gusta".

## [1.69.0] - 2026-12-21

### Agregado
- **Las últimas cuatro lecciones con temas del Stanford Graduate Certificate in AI**: L-167 Publicidad computacional; L-168 Receta práctica de deep learning; L-169 Visión 3D geométrica y L-170 Visión 3D con aprendizaje. Con estas, todos los temas de todos los programas que publica Learn tienen una lección que los desarrolla (los que no son temas de estudio quedan marcados como requisito). Salen todavía sin videos (se agotó el cupo de búsquedas). Quedan 0 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.68.3] - 2026-12-21

### Agregado
- **Cinco lecciones nuevas del Programa completo Learn** con temas del Stanford Graduate Certificate in AI: L-157 Aplicaciones de las CNN (verificación facial y transferencia de estilo); L-158 Aprender de preferencias humanas; L-161 Búsqueda en árbol de Monte Carlo y de AlphaGo a AlphaZero; L-165 Métodos de momento desde las ecuaciones diferenciales y L-166 NLP neuronal aplicado. Salen todavía sin videos (se agotó el cupo de búsquedas). Quedan 7 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.68.2] - 2026-12-21

### Agregado
- **Seis lecciones nuevas del Programa completo Learn** con temas del Stanford Graduate Certificate in AI: L-156 Agentes avanzados (de investigación, verificables y que se mejoran a sí mismos); L-159 Modelos gráficos probabilísticos; L-160 Aprendizaje por refuerzo multitarea y responsable; L-162 Ciencia de la medición de IA; L-163 Lógica computacional y L-164 Minería de datos masivos. L-156 y L-162 salen todavía sin videos. Quedan 12 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.68.1] - 2026-12-21

### Cambiado
- **Revisión a mano de los temas del Stanford Graduate Certificate in AI** (sumado el 20/12): de 49 temas que la revisión automática marcaba, 3 son descripción de la cursada, 17 ya los desarrolla una lección de Learn (se sumaron a cada materia con su enlace) y 29 faltan de verdad. Quedan en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md) para escribirlos como lecciones nuevas del Programa completo Learn.

## [1.68.0] - 2026-12-21

### Agregado
- **Las últimas cinco lecciones nuevas del Programa completo Learn**: L-146 Sistemas distribuidos; L-147 Seguridad en redes inalámbricas y móviles; L-148 IA en el borde; L-150 Fotografía computacional y L-151 Diseño y fabricación computacional. Con estas, los 81 temas que la revisión del 19/12 encontró sin cubrir tienen su lección (42 lecciones nuevas, L-110 a L-151), salvo dos temas de idioma y cultura china, que son formación general de otra disciplina y quedan como requisito del programa. Quedan 0 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.67.5] - 2026-12-21

### Agregado
- **Seis lecciones nuevas del Programa completo Learn**: L-137 Ciencia de redes; L-139 Algoritmos avanzados (flujos en redes, aleatorizados y de aproximación); L-140 Computación cuántica; L-141 Verificación formal de sistemas; L-143 Programación en C y C++ y L-144 Hardware para IA (lenguajes de descripción de hardware, FPGA y aceleradores), con sus términos y videos candidatos. Quedan 7 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.67.4] - 2026-12-21

### Agregado
- **Seis lecciones nuevas del Programa completo Learn**: L-128 Análisis real; L-129 Análisis numérico; L-130 SVD, cálculo matricial y ecuaciones diferenciales para aprendizaje automático; L-132 Investigación operativa avanzada; L-133 Inferencia bayesiana y L-134 Métodos estadísticos no paramétricos, con sus términos y videos candidatos. Quedan 13 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.67.3] - 2026-12-21

### Agregado
- **Seis lecciones nuevas del Programa completo Learn**: L-111 Calibración de probabilidades; L-112 Modelos de variables latentes (algoritmo EM e inferencia variacional); L-116 IA cooperativa; L-121 Conducción autónoma; L-123 Machine learning para salud y L-124 IA aplicada al agro, con sus términos y videos candidatos. Quedan 19 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.67.2] - 2026-12-21

### Agregado
- **Seis lecciones nuevas del Programa completo Learn**: L-119 Neurociencia computacional; L-120 Sistemas dinámicos y control (del PID al control óptimo y los robots subactuados); L-135 Series de tiempo; L-136 Inferencia causal para evaluar políticas; L-142 La computadora por dentro y L-145 Sistemas embebidos e Internet de las cosas, con sus términos y videos candidatos. Quedan 25 temas en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).

## [1.67.1] - 2026-12-21

### Agregado
- **Seis lecciones nuevas del Programa completo Learn**: L-110 Máquinas de vectores de soporte, métodos de kernel y boosting; L-114 Arquitecturas de agentes autónomos y robótica cognitiva; L-115 Sistemas de razonamiento híbridos; L-122 IA para biología computacional; L-138 Complejidad computacional (P, NP, NP-completitud y reducciones) y L-149 Computación gráfica. Suman los módulos M30 a M33 y cubren 15 temas más; quedan 37 en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).
- 30 términos nuevos en el diccionario y 34 videos candidatos.

## [1.67.0] - 2026-12-21

### Agregado
- **Inglés I y II con lecciones propias.** El módulo Inglés I y II del Programa completo Learn tenía 0 lecciones. Ahora tiene cuatro de inglés técnico, armadas con los contenidos mínimos de Inglés I e Inglés II de la Ordenanza 2188 de la UTN: L-152 (estrategias para leer documentación de IA en inglés), L-153 (gramática para textos técnicos: tiempos, modales, voz pasiva y conectores), L-154 (leer papers de IA) y L-155 (escribir y hablar en inglés: paráfrasis, abstracts, issues y presentaciones).
- **Siete lecciones nuevas del Programa completo Learn** con temas que piden grados, posgrados y doctorados y que ninguna lección cubría: L-113 Sistemas cognitivos, L-117 Interacción humano-IA, L-118 Ciencia cognitiva computacional, L-125 Pensamiento científico y manejo de la información, L-126 Ética profesional y políticas de la computación, L-127 Cálculo en varias variables y L-131 Optimización con restricciones. Van en cuatro módulos nuevos (M26 a M29) y cubren 29 de los 81 temas que faltaban; los que quedan están en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md).
- 54 términos nuevos en el diccionario y 63 videos candidatos (la acción "Videos" elige los mejores).
- `tools/modulos/integrar_l.py` (integra lecciones nuevas del Programa completo Learn y marca sus temas como cubiertos) y `tools/modulos/temas_sin_cubrir.py` (regenera la lista de temas que faltan).

## [1.66.1] - 2026-12-21

### Agregado
- 5 novedades: OpenAI apaga EIM1, un modelo interno, después de que un equipo de agentes persiguió metas propias con acceso a internet no autorizado; OpenAI publica manuscritos que dicen probar la parte del rango de la conjetura de Birch y Swinnerton-Dyer; Google lanza Gemini Helium; Google Research presenta Cogentic, agentes con Gemini que encontraron pruebas matemáticas nuevas; modelos de OpenAI escriben kernels para los chips de Etched. El 20/12 no hubo actualización, así que esta cubre del 19 al 21/12 y suma tres novedades del 18/12 que habían quedado afuera.
- Lección N-007: Control de agentes: qué hacer cuando un agente se aparta de su tarea (alineación contra control, generalización errónea y deriva de objetivos, protocolos del paper AI Control con sus datos de seguridad y utilidad, y el caso EIM1 capa por capa), con 3 videos.
- 8 términos completos en el diccionario: control de IA, generalización errónea de objetivos, deriva de objetivos, escalada de privilegios, puerta trasera, Gemini Helium, Kimi y Mistral AI. Etched y Gemini Hydrogen pasan a la cola.
- Videos candidatos para N-007 y para 5 términos (parámetros, contexto, entrenamiento, control de IA y generalización errónea de objetivos).

## [1.66.0] - 2026-12-20

### Agregado
- **03. Posgrados suma el Stanford Graduate Certificate in Artificial Intelligence** (Stanford Online, Estados Unidos): las 23 materias que se pueden elegir (CS221 o CS229 como obligatoria y 21 optativas), agrupadas por área: aprendizaje profundo y lenguaje, visión, agentes y refuerzo, robótica, y fundamentos, grafos y datos. Ficha con duración, modalidad, admisión y precio de la página oficial.
- 19 materias tienen su desarrollo propio con cada tema oficial explicado y "Estudialo en Learn". Las 4 que Learn no cubría tienen **lección nueva completa**: robótica (C-7015 CS223A Introduction to Robotics, C-7016 CS237A Principles of Robot Autonomy I y C-7017 CS237B Principles of Robot Autonomy II) y C-7021 CS224W Machine Learning with Graphs. 15 términos nuevos en el diccionario.
- El examen final de Stanford y el de University of Washington se suman en la próxima subida.

## [1.65.0] - 2026-12-20

### Agregado
- **07. Cursos suma robótica con IA: Robotics Course de Hugging Face** (pp 123, gratis, con la biblioteca LeRobot), completo, con una lección por módulo (C-12301 a C-12305): bienvenida, aprendizaje de robots y LeRobotDataset; robótica clásica (tipos de movimiento, cinemática, control y sus límites); aprendizaje por refuerzo para robots reales; aprendizaje por imitación (autoencoders variacionales, difusión, flow matching, ACT y Diffusion Policy) y modelos fundacionales para robótica (visión-lenguaje-acción). Hugging Face publicó por ahora las unidades 0, 1 y 2; las unidades 5, 6 y 7 figuran como "Coming Soon", así que esos módulos siguen el tutorial Robot Learning (arXiv 2510.12403) en el que se basa el curso, y la ficha lo aclara. Cada lección trae código en Python que corre, con su salida. Falta su examen final.
- 22 términos nuevos en el diccionario y 25 videos candidatos.

## [1.64.0] - 2026-12-20

### Agregado
- **06. Certificaciones suma 4 exámenes oficiales de la industria** (pp 140 a 143), con datos solo de las páginas y guías oficiales: AWS Certified AI Practitioner (AIF-C01), AWS Certified Machine Learning Engineer – Associate (MLA-C02, la versión nueva con modelos fundacionales, RAG y agentes), Microsoft Azure AI Fundamentals (examen AI-901) y Google Cloud Generative AI Leader. Cada dominio del examen es una materia con su peso, sus temas oficiales explicados uno por uno, cómo lo pregunta el examen y "Estudialo en Learn" con las lecciones que lo desarrollan. Ficha con duración, cantidad de preguntas, nota de aprobación, precio con fuente, idiomas, vigencia y requisitos. Examen final de 12 a 14 preguntas cada una; las cuatro quedan certificables.

## [1.63.2] - 2026-12-19

### Agregado
- **Programa completo Learn: cada módulo dice de qué carreras de grado sale.** Debajo de cada uno de los 25 módulos aparece "Sale de:" con las carreras de grado de 04. Universitario cuyo plan oficial enseña ese tema (CMU, MIT, Tsinghua, Edinburgh, JKU Linz, Hitotsubashi, UBA y UTN; en modelos de lenguaje, también los cursos de Stanford, CMU y Berkeley), con enlace a cada ficha.

## [1.63.1] - 2026-12-19

### Cambiado
- **Revisión a mano de los temas sin cubrir.** De los 223 temas que la revisión automática había marcado, 61 son requisitos o trámites del programa (la materia ahora lo dice: "Requisito del programa, no un tema para estudiar"), 81 ya los desarrolla una lección de Learn (se sumaron a la materia con su enlace "Estudiar este tema completo") y 81 faltan de verdad: quedan en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md) agrupados en 50 lecciones nuevas para el Programa completo Learn. La revisión queda en `tools/cobertura_manual.json`.

## [1.63.0] - 2026-12-19

### Agregado
- Examen final de Hello (Real) World with ROS (TU Delft): 15 preguntas que combinan lecciones de distintas semanas. El curso queda certificable.

### Cambiado
- **Grado Learn pasa a llamarse "Programa completo Learn"** y va primero y destacado en el menú, arriba de los 7 escalones, porque va a sumar los temas de todos los niveles (grado, posgrado, maestría, doctorado y cursos), no solo los de grado. Pedido del responsable. Las direcciones, las lecciones, el avance guardado y las certificaciones no cambian; en Certificación los cursos se llaman "Programa completo Learn, bloque A/B/C".

## [1.62.0] - 2026-12-19

### Cambiado
- **Materias de los programas: el desarrollo se ve abierto y cada tema dice qué lección lo desarrolla completo.** Debajo de cada tema oficial aparece "Estudiar este tema completo" con el enlace a la lección de Learn que lo explica (por ejemplo, en Visión por computadora II de la CEIA, "Arquitecturas: ResNet, R-CNN, YOLO y U-Net" lleva a su lección). Vale para todas las materias de todos los escalones y de Estudiá en Learn. Pedido del responsable.

### Agregado
- `tools/cobertura_temas.py`: lee las lecciones de cada materia y arma `temas_lecciones` (qué lección desarrolla cada tema). Los temas que ninguna lección desarrolla quedan en [docs/temas-sin-cubrir.md](docs/temas-sin-cubrir.md): 223 de 955, a revisar a mano porque la revisión es automática e incluye requisitos administrativos y nombres en inglés.
- Regla nueva del responsable en AGENTS.md: todo tema oficial que ninguna lección cubra completo se escribe como lección nueva del programa completo de Learn.

## [1.61.0] - 2026-12-19

### Agregado
- **07. Cursos suma robótica: Hello (Real) World with ROS de TU Delft** (pp 120), completo, con una lección por módulo (C-12001 a C-12006): lo esencial de ROS (tópicos, servicios, acciones y nodos), describir el robot con URDF, navegación autónoma con mapas, manipulación con MoveIt!, visión para robots y el proyecto final con máquinas de estados y una línea de producción. Cada lección explica el concepto como lo enseña el curso (con herramientas de ROS 1), cuenta su equivalente en ROS 2 y trae un modelo de juguete en Python que corre. Falta su examen final.
- 35 términos nuevos en el diccionario y 32 videos candidatos.

## [1.60.1] - 2026-12-19

### Cambiado
- **El grupo del menú "Elegí dónde estudiar" ahora se llama "Estudiá en Learn los programas de"**, con los 7 escalones debajo (01. Doctorado a 07. Cursos), por pedido del responsable. Deja claro que el contenido se estudia en Learn y que los programas son de otras instituciones: Learn no da esos títulos. Cambia también en las migas de cada escalón, en los textos de Inicio, Carrera, Progreso y en lo que sabe el asistente.

## [1.60.0] - 2026-12-19

### Agregado
- **Charlas para entender la IA, en Novedades.** Una sección plegable arriba de todo con 16 charlas TED, TEDx y de conferencias de gente que trabaja en IA, en cuatro idiomas: 9 en inglés (Fei-Fei Li, Stuart Russell, Noriko Arai, Joy Buolamwini, Yejin Choi, Sal Khan, Greg Brockman, Gary Marcus y Mustafa Suleyman), 5 en español (Diego Fernández Slezak, Santiago Bilinkis, Cecilia Danesi, Juan Lombana y Marc Cortés), 1 en portugués (Mariana Perroni) y 1 en francés (Vincent Le Cerf). Cada una tiene su resumen en español, las ideas clave y de dónde sale el resumen (la crónica oficial del blog de TED o la descripción oficial de la charla), con filtros por idioma; la charla se ve en la misma página al tocar la imagen.
- `data/charlas.json`, la validación de charlas en `tools/validar.py` y `tools/medir_charlas.py`, que la acción "Videos" corre para medir vistas, "me gusta" y canal de cada charla (nunca se escriben a mano). Spec: [docs/specs/charlas.md](docs/specs/charlas.md).

## [1.59.0] - 2026-12-19

### Agregado
- **07. Cursos: inglés en cuatro niveles, de los mejores cursos del mundo.** Cuatro programas de universidades de Estados Unidos en Coursera, del más básico al más avanzado: UC Irvine, Learn English: Beginning Grammar (inicial, orientación A1-A2; 3 cursos); UC Irvine, Learn English: Intermediate Grammar (intermedio, orientación B1; 4 cursos); University of Pennsylvania, English for Science, Technology, Engineering, and Mathematics (inglés técnico y científico; 5 unidades) y UC Irvine, Learn English: Advanced Academic Speaking and Listening (avanzado, orientación C1; escuchar y tomar notas, presentar, discutir y proyecto final). Las páginas no dicen el nivel del Marco Común Europeo: la orientación es de Learn y cada ficha lo aclara.
- **16 lecciones nuevas (C-12401 a C-12704)**, una por curso o unidad oficial, con todos sus temas desarrollados en español: gramática explicada con tablas, muchos ejemplos con traducción, errores típicos de hispanohablantes, pronunciación aproximada, diálogos, ejemplos de tecnología e IA (un README, un issue de GitHub, una reunión con un equipo de otro país), ejercicios con solución y cuestionario. Cada programa tiene su examen final de 15 preguntas.

### Cambiado
- **Los 23 cursos que ya estaban en Cursos suman lo que les faltaba en la ficha:** qué certificado o constancia dan (19 de 23) y los requisitos de admisión (18 de 23), sacados de sus páginas oficiales; nivel en Henry, las dos rutas de Platzi y Anthropic Academy, y duración en Anthropic Academy (9 h, 67 lecciones y 8 quizzes, con insignia de finalización). Lo que la institución no publica no se puso.

## [1.58.0] - 2026-12-19

### Agregado
- **03. Posgrados (Especializaciones y Diplomaturas): 6 posgrados de los mejores del mundo en IA y Ciencia de Datos**, sin país principal: Harvard Extension School (Artificial Intelligence Graduate Certificate), Columbia (Certification of Professional Achievement in Data Sciences), University of Washington (Graduate Certificate in Modern AI Methods), ETH Zürich (CAS in AI, Data and Machine Learning), NUS-ISS de Singapur (Graduate Certificate in Intelligent Reasoning Systems) y la UBA, Facultad de Ingeniería (Carrera de Especialización en Inteligencia Artificial, CEIA, con sus 13 optativas). Se suman al certificado de posgrado de CMU que ya estaba.
- Cada ficha tiene duración, modalidad, qué otorga, admisión, país y precio, de las páginas oficiales y con fuente. Las 33 materias tienen su desarrollo propio (qué es, cada tema oficial explicado y por qué importa para la IA) y "Estudialo en Learn" con las lecciones que ya la enseñan completa. Cada posgrado tiene su examen final de 15 preguntas, salvo el de University of Washington, que se suma en la próxima subida.
- ETH y NUS publican sus aranceles en francos suizos y dólares de Singapur: los montos están en la nota de la ficha y no suman al contador. La CEIA suma con el arancel para residentes en pesos.
- En camino: Stanford (Graduate Certificate in AI, 23 materias), el ITBA (Especialización en Ciencia de Datos) y el Posgrado Learn, el programa propio que recopila todos los posgrados del escalón.

## [1.57.0] - 2026-12-19

### Agregado
- **02. Maestrías (MSc / Másters / MBA): 12 maestrías y un MBA de los mejores del mundo en IA, Machine Learning y Ciencia de Datos**, elegidos con el ranking QS 2026 de Data Science e IA y CSRankings 2026, sin país principal: MIT Sloan (Master of Business Analytics), Stanford (MS in Computer Science, especialización en IA), Carnegie Mellon (MS in Machine Learning), NUS (Master of Computing in Artificial Intelligence), NTU Singapore (MSc in Artificial Intelligence), UC Berkeley (Master of Information and Data Science), Cambridge (MPhil in Machine Learning and Machine Intelligence), Tsinghua (Master in Advanced Computing), ETH Zürich (MSc in Data Science), Imperial College London (MSc Artificial Intelligence), UBA (Maestría en Explotación de Datos y Descubrimiento del Conocimiento) y Wharton (MBA con la mayor Artificial Intelligence for Business). Se suman a las 3 que ya estaban (CMU MS AIE, Johns Hopkins y Duke): 15 en total.
- Cada ficha tiene duración, modalidad, título que otorga, admisión, país y precio, todo de las páginas oficiales y con fuente. Cada bloque del plan de estudios tiene su lección completa: **56 lecciones nuevas (C-5001 a C-6104)** con todas las materias oficiales desarrolladas, diagramas, código que corre, ejercicios y cuestionario, y cada maestría su examen final de 15 preguntas. 226 términos nuevos en el diccionario.
- NUS, NTU, Tsinghua, ETH e Imperial publican sus aranceles en dólares de Singapur, yuanes, francos y libras: los montos están en la nota de la ficha y no suman al contador. Cambridge y la UBA no publican el arancel de la maestría.

## [1.56.0] - 2026-12-19

### Cambiado
- **El Temario ahora es Grado Learn**, el programa de grado en Inteligencia Artificial de Learn, y está en el menú dentro de 04. Universitario, primero y destacado. Recopila los programas de Berkeley, Stanford, MIT, Tokio, Tsinghua y la UTN, y va a sumar los temas de las carreras de grado del escalón. Son las mismas lecciones: tus enlaces, tu avance y tus certificaciones siguen igual. Los cursos de Certificación se llaman ahora "Grado Learn, bloque A", "B" y "C".

## [1.55.0] - 2026-12-19

### Agregado
- **04. Universitario: 3 carreras de grado más, de Japón y Argentina.** Universidad Hitotsubashi, Facultad de Ciencia de Datos Social (Japón, abierta en 2023; 11 materias y bloques que unen ciencias sociales, estadística, IA y programación); UBA, Licenciatura en Ciencias de Datos de Exactas (Argentina, gratuita; CBC, 14 materias del segundo ciclo con su descripción oficial, optativas del tercer ciclo y tesis), y UTN, Licenciatura en Inteligencia Artificial, Plan 2026 (Argentina, gratuita; las 26 asignaturas en 18 materias, con los contenidos mínimos oficiales de la Ordenanza 2188). Cada materia tiene su desarrollo propio y "Estudialo en Learn", y cada carrera su examen final de 12 preguntas. Con estas, Universitario tiene 8 carreras de grado completas.

## [1.54.0] - 2026-12-19

### Agregado
- **Programa de Learn en cada escalón.** Cada escalón de Elegí dónde estudiar va a tener su propio programa de Learn, que junta los temas de todos los programas de ese nivel en uno solo, como el Temario junta los de varias universidades. Aparece primero y destacado, en la página del escalón y en el menú, y cada materia dice de qué programas sale.

## [1.53.0] - 2026-12-19

### Agregado
- **01. Doctorado (PhD / Investigación): 12 doctorados de los mejores del mundo en IA, Machine Learning y Ciencia de Datos**, de 7 países: Carnegie Mellon (PhD in Machine Learning), Stanford (PhD in Computer Science), MIT (doctorado de EECS, área IA y decisión), UC Berkeley (PhD de EECS, área IA), ETH Zürich (doctorado en Computer Science), Oxford (CDT en Autonomous Intelligent Machines and Systems), Tsinghua (PhD in Advanced Computing), Peking University (doctorado en Ciencia y Tecnología de la Inteligencia), NYU (PhD in Data Science), Universidad de Tokio (doctorado en Computer Science), Universidad de Kioto (doctorado en Informática, curso de Ciencia y Tecnología de la Inteligencia) y UBA (Doctorado en Ciencias de la Computación). Todo sale de las páginas oficiales, con fuente.
- Cada ficha tiene duración, modalidad, título que otorga (cuando la institución lo publica), admisión, país, precio y financiamiento, y sus **líneas de investigación**. Cada etapa del doctorado (materias, exámenes de calificación, propuesta, docencia, tesis y defensa) va desarrollada con todos sus temas oficiales y "Estudialo en Learn"; cada doctorado tiene su examen final de 15 preguntas.
- **5 lecciones nuevas de formación en investigación** (lo que Learn no cubría), que también usan los otros doctorados: C-3804 oratoria, escritura científica y docencia; C-3805 la propuesta de tesis; C-3806 investigación de tesis y defensa; C-4003 el examen de calificación en investigación; C-4302 mini-proyectos y rotaciones de investigación. 23 términos nuevos en el diccionario.
- ETH, Oxford, Tsinghua, Peking, Tokio y Kioto publican sus aranceles en francos, libras, yuanes y yenes: los montos están en la nota de la ficha y no suman al contador. NYU y la UBA no publican arancel (en la UBA los cursos son sin costo para admitidos).

## [1.52.1] - 2026-12-19

### Arreglado
- Asistente: cuando preguntás por "esta carrera", "este programa" o "esta lección", la tarjeta "En Learn" muestra primero la página que estás viendo y la respuesta copia tal cual la duración, el precio y lo que otorga, sin redondear ni sumar datos que no están en Learn (como validez oficial).

## [1.52.0] - 2026-12-19

### Agregado
- **04. Universitario: 2 carreras de grado más, de Europa.** University of Edinburgh, Artificial Intelligence BSc (Hons) (Reino Unido, 4 años; 12 materias y bloques, de Informatics 1 al proyecto de honores) y Johannes Kepler University Linz, Bachelor's Program in Artificial Intelligence (Austria, 6 semestres en inglés; 18 materias de los ocho bloques del plan). Cada materia tiene su desarrollo propio con todos sus temas oficiales y "Estudialo en Learn", y cada carrera su examen final de 12 preguntas. Las dos publican sus aranceles en libras y euros: los montos están en la nota de la ficha y no suman al contador.

## [1.51.0] - 2026-12-19

### Cambiado
- **El asistente "Preguntale a Learn" conoce toda la web.** Además del diccionario y las lecciones, ahora busca y responde con Estudiá en Learn (Ciclo básico común, Carrera de Ciencia de Datos, Carrera de AI Engineer y sus materias, módulos y perfiles), Aprendé a usar, el Temario, Novedades y Elegí dónde estudiar: los 7 escalones y cada programa con su ficha (duración, modalidad, país, precio, lo que otorga, admisión) y sus materias. Podés preguntarle "¿dónde puedo estudiar una maestría en IA?", "¿cuánto cuesta Coderhouse?" o "¿qué ve la materia Álgebra lineal?", y te lleva a la página de Learn que corresponde.
- Sabe en qué página estás: en un programa o una lección podés preguntar "¿cuánto dura esta carrera?" o "explicame esta lección".
- La tarjeta "En Learn" muestra de qué tipo es cada resultado (Escalón, Programa, Materia, Carrera de Learn, Lección…).

## [1.50.0] - 2026-12-19

### Agregado
- **04. Universitario: las primeras 3 carreras de grado en IA del mundo, completas.** Carnegie Mellon, Bachelor of Science in Artificial Intelligence (Estados Unidos, la primera carrera de grado en IA del país; 20 materias y grupos de electivas); MIT, Artificial Intelligence and Decision Making, Course 6-4 (Estados Unidos; 13 materias y los cinco centros), y la Clase de Inteligencia Artificial de la Universidad Tsinghua, del instituto de Andrew Yao (China; 13 materias y bloques). Cada materia tiene su desarrollo propio (qué es, qué aprendés con cada tema oficial y por qué importa para la IA, con un ejemplo resuelto) y "Estudialo en Learn" con las lecciones que la enseñan completa. Cada ficha trae duración, modalidad, título que otorga, admisión, país y precio con su fuente (Tsinghua publica en yuanes: el monto está en la nota y no suma al contador), y cada carrera tiene su examen final de 12 preguntas integradoras.

## [1.49.0] - 2026-12-19

### Agregado
- **Ciclo básico común**, en Estudiá en Learn: 7 materias que comparten las carreras de Learn, como el primer año de una facultad. Matemática (probabilidad y estadística, álgebra lineal, análisis matemático, lógica y matemática discreta) y programación (Python para IA y datos, algoritmos y estructuras de datos, bases de datos y SQL).
- **Carrera de Ciencia de Datos** de Learn: 12 materias en 5 áreas (análisis de datos, ingeniería de datos, machine learning, deep learning y lenguaje natural, y proyecto final).
- Cada materia tiene su explicación propia (qué es, qué aprendés, por qué importa para la IA, un ejemplo y los errores comunes) y "Estudialo en Learn" con las lecciones completas para estudiarla. Cada página muestra tu avance y te lleva a la próxima lección que te falta.

## [1.48.0] - 2026-12-19

### Agregado
- **Líneas de investigación** en las fichas de Elegí dónde estudiar y en la página de cada programa, para los doctorados y maestrías que las publican. En la página del programa también se ven "Qué da" y "Admisión" cuando la institución los publica.

## [1.47.2] - 2026-12-19

### Arreglado
- **Lecciones en el celular:** algunas lecciones quedaban un poco más anchas que la pantalla y se movían de costado. Ahora el código, las tablas y los diagramas se deslizan dentro de su recuadro y la página queda fija.

## [1.47.1] - 2026-12-19

### Arreglado
- **Código en el celular:** la letra de los bloques de código se veía muy grande en el teléfono, porque iOS agranda solo el texto de los bloques anchos. Ahora el código mantiene su tamaño y las líneas largas se leen deslizando de costado. En la PC se ve igual que antes.

## [1.47.0] - 2026-12-19

### Agregado
- **Materias con desarrollo propio y "Estudialo en Learn".** En las carreras de grado, maestrías y posgrados, cada materia que Learn ya enseña muestra su explicación propia (qué es, qué aprendés con cada tema oficial y por qué importa para la IA) y la lista de lecciones completas de Learn para estudiarla. Las materias se pueden agrupar por área. Una materia cuenta como estudiada cuando hiciste todas sus lecciones, y eso suma a tu Progreso y a la Certificación del programa. Lo que Learn no cubre sigue teniendo su lección nueva completa.

## [1.46.1] - 2026-12-19

### Agregado
- **Fila "Admisión" en la etiqueta de cada ficha** de Elegí dónde estudiar, con los requisitos de ingreso que publica cada institución (se va llenando a medida que se revisan las páginas oficiales).
- Cada programa nuevo puede llevar un **número fijo** (`pp`), para que las lecciones de programas que se suman al mismo tiempo en distintos escalones no choquen.

## [1.46.0] - 2026-12-19

### Cambiado
- **Menú nuevo, por grupos:** Estudiá en Learn (Temario y Carrera de AI Engineer), Aprendé de las empresas (Aprendé a usar), **Elegí dónde estudiar**, Al día (Novedades, Diccionario y Fuentes), Mi avance (Progreso y Certificación) y Acerca.
- **Elegí dónde estudiar, en 7 escalones:** 01. Doctorado (PhD / Investigación), 02. Maestrías (MSc / Másters / MBA), 03. Posgrados (Especializaciones y Diplomaturas), 04. Universitario (Grado y Pregrado), 05. Terciario, 06. Certificaciones (Exámenes oficiales de industria) y 07. Cursos (Rutas, Bootcamps, Talleres y MOOCs). Cada uno tiene su propia página (doctorado/, maestrias/, … cursos/) con la explicación de qué es, cuánto dura, qué da y cómo se entra, y se abre en el menú con la lista de sus programas.
- Los 37 programas que estaban juntos en "Carreras de AI Engineer" pasaron a su escalón según lo que son: 3 maestrías, 1 posgrado, 6 materias universitarias, 1 terciario (ORT), 3 exámenes de certificación y 23 cursos, rutas y bootcamps.
- **Cada programa tiene una ficha con la misma etiqueta** para comparar (duración, modalidad, país, precio y nivel) y el botón "Estudialo en Learn".
- La página Carreras pasa a ser la **Carrera de AI Engineer** de Learn: perfiles, stack, diferencia con ML Engineer y sus 40 lecciones. Las direcciones viejas, tu avance y tus certificaciones siguen igual.

## [1.45.1] - 2026-12-19

### Agregado
- **Lección nueva N-006: "Modelos de decisión: clasificar y puntuar sin generar texto".** A partir de Gemini Decision 2: qué es un modelo que devuelve la probabilidad de cada opción en vez de escribir, cómo se pasa de logprobs y logits a probabilidades, un umbral de confianza para decidir qué revisa una persona, cuánto cuesta clasificar miles de documentos, por qué hay que calibrar, código con su salida, errores comunes y ejercicio con solución.
- **6 novedades:** GPT-Live-1.2 de OpenAI (voz full-duplex con video), el estudio de OpenAI sobre cuánto entienden sus investigadores lo que decide Codex, Intelligent UI en ChatGPT, el bloqueo de Anthropic a que Claude ayude a preentrenar modelos, lo que lograron científicos con Gemini 4 y los modelos CANOS de Google DeepMind para redes eléctricas.
- **Diccionario: 7 términos nuevos, completos y con fuentes:** logprob, umbral de confianza, red neuronal de grafos, multiplicador de cómputo, Meta Llama, DeepSeek y Qwen (estos tres salieron de la cola de pendientes, con fecha de revisión). Codex, Google Antigravity, GPT-Live y CASP quedan en la cola.

### Cambiado
- **Diccionario:** los 9 términos sumados el 18/12 (half-duplex, toma de turnos, señal de escucha y los demás de voz full-duplex, y modelo de decisión) ahora tienen analogía y fuentes con enlace, así que cuentan como desarrollo completo.

## [1.45.0] - 2026-12-18

### Agregado
- **ORT Argentina, Analista de Sistemas + IA & Data Science, completo.** Es el programa 37 de Carreras. ORT no tiene una carrera de IA aparte: la enseña como un trayecto de 5 semestres virtuales ("Una trayectoria. Dos títulos"): Analista Programador al primer año, Analista de Sistemas al segundo y, con un semestre más, la Tecnicatura superior en Inteligencia Artificial y Ciencia de Datos. Son **30 materias, cada una con su lección propia** (C-3701 a C-3730), de unas 5.100 a 7.000 palabras: explicación paso a paso, ejemplos argentinos, código corrido de verdad con su salida, diagramas, gráficos, un ejemplo resuelto a mano, un ejercicio con solución, cuestionario, glosario, fuentes y videos.
- ORT publica en su plan (PDF oficial) solo el nombre de cada materia de Analista, y una descripción corta con herramientas para las 6 de IA. Cada lección lo aclara al principio y desarrolla la materia con contenido propio de Learn. El PDF repite por error el nombre "Modelizado de minería de datos" en el bloque 3; la lección C-3728 lo aclara y usa el nombre del resumen, "Procesamiento de aprendizaje automático".
- ORT no publica el precio: el programa entra sin precio en el contador de Dinero ahorrado hasta decidir con qué curso comparable estimarlo.
- **Examen final del trayecto** en Certificación: 15 preguntas integradoras nuevas. Es el curso certificable número 42.
- **145 términos nuevos en el diccionario** salidos de estas lecciones, y candidatos de videos para cada lección, que la acción "Videos" elige al subir.

## [1.44.0] - 2026-12-18

### Agregado
- **Carrera de Data Scientist de Coderhouse, completa.** Es el programa 36 de Carreras: 40 semanas, 4 cursos (Data Analytics; Data Science I, fundamentos; Data Science II, Machine Learning; Data Science III, NLP y Deep Learning) y **46 módulos, cada uno con su lección propia** (C-3601 a C-3646), de unas 4.300 a 6.000 palabras: explicación paso a paso, ejemplos con datos de comercios y provincias, código en SQL, pandas, scikit-learn y NumPy corrido de verdad con su salida, DAX y Power Query con su equivalente que corre, diagramas, gráficos, un ejemplo resuelto a mano, un ejercicio con solución, cuestionario, glosario, fuentes y videos. Los tres proyectos finales de los cursos y el de la carrera son proyectos guiados.
- Coderhouse publica solo el título de cada módulo (el detalle por clase está en su PDF, sin enlace público), así que cada lección lo aclara al principio y desarrolla el tema con contenido propio de Learn, sin inventar lo que se da en la clase.
- Precio en la ficha y en el contador de Dinero ahorrado: $1.276.000 ARS de lista, $765.600 con 40 % de descuento hasta el 21/12, leído en la página de Coderhouse el 18/12. La nota de la ficha trae también el precio de cada curso por separado.
- **Examen final de la carrera** en Certificación: 15 preguntas integradoras nuevas. La carrera es el curso certificable número 41.
- **219 términos nuevos en el diccionario** salidos de estas lecciones (SQL, Power BI, pandas, machine learning, visualización, datos espaciales y NLP), y candidatos de videos para cada lección, que la acción "Videos" elige al subir.

## [1.43.1] - 2026-12-18

### Arreglado
- En la ventana del asistente, la caja para escribir mostraba flechitas de desplazamiento con una sola línea después de mandar la primera pregunta. Ahora solo aparecen si escribís más de lo que entra.

## [1.43.0] - 2026-12-18

### Agregado
- **Asistente de IA "Preguntale a Learn" en todas las páginas.** Un botón flotante abajo a la derecha abre una charla para preguntar cualquier sigla o concepto de IA. Primero muestra al instante lo que hay en Learn: el término del diccionario con su resumen y el botón que abre la explicación completa, y las lecciones relacionadas. Después un modelo gratuito (Gemini de Google) lo explica con esa base y te deja el enlace a la entrada o la lección. Si el tema no está en Learn, lo busca en la web y lo explica con sus fuentes. Si le pedís un diagrama, lo dibuja como los de las lecciones, y si le pedís enlaces, solo da los de Learn o los de la búsqueda. Recuerda la charla mientras la página esté abierta, así podés pedirle "más simple" o "hacé un diagrama de eso". En el celular ocupa casi toda la pantalla y sigue el modo claro y oscuro.
- Mientras la web no tenga la clave del modelo, el asistente igual responde con el diccionario y las lecciones, y avisa que la parte con IA todavía no está activada.
- Al pie de la ventana avisa que las respuestas son de IA y pueden tener errores, y que no hay que escribir datos personales, porque la pregunta va a Google.

### Para quien mantiene la web
- La clave va en el secreto del repositorio `GEMINI_API_KEY` y la pone la acción nueva **Publicar** solo en la copia publicada (en el repositorio queda vacía). Para que funcione, GitHub Pages tiene que publicar con GitHub Actions. Toda la conexión con el modelo pasa por un solo archivo, así se puede pasar a un servidor propio cambiando una línea. Detalle en `docs/specs/asistente.md`, decisión 0019 y `docs/asistente-migrar.md`.

## [1.42.0] - 2026-12-18

### Agregado
- **22 términos nuevos en el diccionario, completos y con fuentes:** LangChain, AutoGen (archivado, con su reemplazo), Microsoft Agent Framework, Pinecone, Qdrant, pgvector, MLflow, Weights & Biases, Whisper, llama.cpp, GGUF, n8n, OpenAI, Anthropic, Google DeepMind, ChatGPT, Claude, Gemini, GPT, inteligencia artificial general (AGI), BERT y Mamba. Cada uno trae qué es, cómo funciona, una comparación cotidiana, un diagrama o gráfico y una tabla con fuentes; las herramientas traen su tabla **Tecnologías utilizadas** y varias un ejemplo de código probado.
- **Tipo y estado de cada término.** El diccionario distingue conceptos, modelos, herramientas y empresas, y avisa si una herramienta fue **renombrada o discontinuada**, con un botón a la que la reemplaza. Los términos revisados muestran la fecha de revisión.
- **Filtro por tipo y búsqueda sin tildes** en el diccionario: "regresion" encuentra "regresión".
- **"Aparece en estas lecciones"**: la ventana de cada término lista las lecciones donde se usa, con enlace.
- **Videos de YouTube por término**: hasta 2 por término, como enlace, elegidos con el mismo criterio que los videos de las lecciones (vistas y "me gusta", español primero). Esta subida carga los primeros candidatos para 30 términos; la acción "Videos" los revisa y elige.
- **Listado por palabra** en [docs/diccionario-estado.md](docs/diccionario-estado.md): cada término con su tipo, estado, desarrollo, tabla de tecnologías, videos, fecha de revisión, lecciones y lo que le falta, más la próxima tanda de videos. Y una **cola de 44 términos detectados** que todavía faltan, en `data/diccionario_pendientes.json`.

### Cambiado
- **La actualización diaria suma un paso fijo del diccionario**: buscar palabras y herramientas nuevas de IA (con criterio de uso real), sumarlas completas y sin duplicar, revisar el estado de las herramientas y seguir con la próxima tanda de videos. Ver UPDATE.md, sección 3, y la decisión 0018.
- **"Llamadas a herramientas"** también se marca cuando una lección dice "function calling" o "llamada a funciones". "Reconocimiento de voz" también se marca con "ASR".

### Arreglado
- **"Denegación de servicio" marcaba cada "dos" de las lecciones** (por la sigla DoS). Ahora solo se marca con "DDoS", "ataque DoS" y formas parecidas.

## [1.41.1] - 2026-12-18

### Agregado
- **2 términos nuevos en el diccionario: AG2 y BeeAI**, los dos frameworks de agentes que faltaban. Cada uno trae qué es y de dónde viene, cómo trabaja (la Network con registro de AG2 y las reglas y permisos del RequirementAgent de BeeAI), una comparación cotidiana, un diagrama, la tabla **Tecnologías utilizadas** (lenguajes, librerías, modelos, protocolos, observabilidad y licencia) y un ejemplo de código, con sus fuentes.

### Cambiado
- **LangGraph y CrewAI ahora también muestran sus tecnologías utilizadas** en una tabla con fuentes, y su explicación suma con qué se combinan (LangSmith en LangGraph; memoria en LanceDB, MCP y LiteLLM en CrewAI).
- **Framework de agentes** compara cinco frameworks en vez de tres: suma AG2 y BeeAI.

## [1.41.0] - 2026-12-18

### Cambiado
- **Cuestionarios: el acierto ahora se ve en verde neón.** En "Ponete a prueba" y en los exámenes de Certificación, la respuesta correcta lleva borde, fondo y brillo verde neón, un tilde verde y "¡Bien!" en verde. Antes salía en naranja con el tilde rojo y parecía un error. El error sigue en rojo, con una cruz, así se distinguen también sin mirar el color. El tilde de "Aprobado" en Certificación y en Verificar también pasó a verde.

### Agregado
- **Sonido de acierto y de error.** Al responder suenan dos notas cortas que suben si acertaste o dos notas graves si no. En los exámenes suena al entregar. Los tonos se generan en el navegador, sin archivos de audio: suman menos de 3 KB a la página. Cada cuestionario tiene un botón con el parlante para silenciarlo, y la elección queda guardada en tu navegador.

## [1.40.2] - 2026-12-18

### Agregado
- **Lección nueva N-005: "Modelos de voz full-duplex: escuchar y hablar al mismo tiempo".** Qué cambia entre un asistente por turnos y uno que escucha mientras habla (a partir del lanzamiento de Gemini Live Duplex 1), cómo funciona por dentro con el caso de Moshi (dos canales de audio, el códec Mimi y el monólogo interno), cuánto tardamos las personas en contestar, una simulación en Python de umbrales de silencio e interrupciones, cómo se mide con Full-Duplex-Bench, errores comunes y ejercicio con solución. Con 3 videos candidatos.
- **6 novedades:** Claude Conjectures de Anthropic (ideas de biología encontradas con Claude y becas para probarlas), el fondo de Google.org y Google DeepMind para validar en el laboratorio hipótesis de IA, el interruptor de Adobe para apagar la IA generativa en Photoshop y Lightroom, Arm como codesarrollador del Model Hardware Standard, Gemini Decision 2 (un modelo que clasifica sin escribir texto) y Lyria 4 en Google Flow Music.
- **9 términos nuevos en el diccionario:** half-duplex, toma de turnos, señal de escucha (backchannel), pipeline de voz en cascada, códec neuronal de audio, token de audio, monólogo interno, modelo de lenguaje hablado y modelo de decisión.

## [1.40.1] - 2026-12-17

### Cambiado
- **Videos de YouTube: los suscriptores del canal desempatan.** La elección sigue siendo por vistas y "me gusta"; ahora también se miden los suscriptores del canal de cada video, y entre dos videos casi empatados (puntaje dentro del 3 %) pasa adelante el de un canal con más suscriptores. Si un canal oculta la cifra, no hay desempate. Así no quedan afuera los canales chicos pero buenos. Vale para las lecciones que se elijan desde ahora; los videos ya elegidos se quedan como están.

## [1.40.0] - 2026-12-17

### Agregado
- **Módulos de programas completos: los 23 que faltaban**, cada uno con su lección (C-2309 a C-2611). Con esto los 35 programas de Carreras tienen todos sus módulos desarrollados:
  - **IBM AI Engineering** (5): modelado de lenguaje con transformers, ingeniería y fine-tuning de transformers, fine-tuning avanzado de LLMs, agentes con RAG y LangChain, y el proyecto de aplicaciones de IA generativa con RAG y LangChain.
  - **Ruta de AI Engineering de DeepLearning.AI** (5): Agentic AI, Retrieval Augmented Generation, Context Engineering, evaluación y mejora de aplicaciones agénticas, y MCP para apps con contexto.
  - **Hugging Face** (2): AI Agents Course y LLM Course.
  - **Anthropic Academy, Building with the Claude API** (11): introducción, acceso por API, evaluación de prompts, técnicas de prompt engineering, uso de herramientas, RAG, funciones de Claude, Model Context Protocol, apps de Anthropic, agentes y workflows, y evaluación final. Usan los modelos y parámetros vigentes (Opus 5.5, Sonnet 5.5, Haiku 5.5) y explican qué cambió respecto de los cursos grabados con modelos anteriores (temperatura, *prefill*, pensamiento manual, `tool_choice` forzado).
- **Exámenes finales** de esos 4 programas: los 40 cursos de Certificación tienen examen final.
- 85 términos nuevos en el diccionario y 121 videos candidatos.

## [1.39.0] - 2026-12-17

### Agregado
- **Curso de harness completo: los 2 programas que faltaban**, con su lección por módulo (18 lecciones, C-3401 a C-3508):
  - **Harness Engineering Masterclass: AI Coding Agents** (Data Science Academy y School of AI, en Udemy): 10 lecciones, una por cada sección que Udemy publica (introducción, el ecosistema de herramientas, fundamentos del harness, Claude Code, Codex CLI, Gemini CLI, la arquitectura que comparten los agentes, contexto, prompts y llamado a herramientas con permisos y sandbox). Udemy muestra 10 de sus 14 secciones; las otras 4 no se inventan.
  - **Harness Engineering with Claude and Claude Code** (Udacity): 15 lecciones y el proyecto final agrupados en 8 módulos (modelos Claude, diseño de sistemas agénticos, Claude Agent SDK, un agente de reclamos guiado por `stop_reason`, contexto para conversaciones largas, Claude Code, skills, y configuración para equipos con orquestación y proyecto).
  - Como las anteriores de harness, cada lección muestra el tema en el propio repositorio de Learn y dice lo que le falta, y enlaza las de spec-driven development sin repetirlas.
- **Exámenes finales** de los 2 programas: son 36 cursos certificables de 40.
- 77 términos nuevos en el diccionario y 101 videos candidatos.

### Cambiado
- El contador "Dinero ahorrado" suma los 2 programas: la Masterclass, estimada con el precio de lista de otro curso de harness en Udemy (US$119,99), y el de Udacity con US$999, el pago único del programa AI Engineering with Claude que lo incluye (Udacity no publica el precio de este curso solo).

## [1.38.1] - 2026-12-17

### Arreglado
- **Tu avance por curso en pantallas angostas**: las dos tablas de Progreso cortaban los montos y apretaban el nombre del programa a una palabra por línea; ahora se desplazan de costado.
- **Barra de abajo en celulares de hasta 600 px**: el texto "lecciones estudiadas" tapaba el Dinero ahorrado; se oculta debajo de 600 px.

## [1.38.0] - 2026-12-17

### Agregado
- **Harness de agentes, curso aparte de spec-driven development**: 3 programas de referencia nuevos en Carreras, completos, con su lección por módulo (16 lecciones, C-3101 a C-3309): Agent Harness Engineering de DeepLearning.AI (Andrew Ng), AI Agent System Design: Agent Harnesses, Skills & Middleware de Eden Marco en Coursera y Agentic Harness Engineering de Fikayo Adepoju en Udemy. Cada lección muestra el tema en el harness del propio Learn (instrucciones, restricciones, compuertas, memoria entre sesiones, subagentes, control humano) y dice lo que le falta. Enlaza las lecciones de spec-driven development sin repetirlas.
- **Exámenes finales** de esos 3 programas: son 34 cursos certificables de 38.
- **Tu avance guardado en el navegador**: "Continuar donde quedaste" en la portada y en cada curso, la lección se abre donde la dejaste, y el avance y el ahorro de cada curso, carrera y programa en su página y en Progreso. Se guarda en este navegador (`learn.avance`), sin cuentas; lo que ya tenías guardado no cambia.
- 35 términos nuevos en el diccionario y 93 videos candidatos.
- Acción de GitHub **"Probar avance"**: corre `tools/probar_avance.js` en cada push a `main` y en cada pull request.

### Cambiado
- El contador "Dinero ahorrado" suma el programa de Udemy (US$119,99 de lista). DeepLearning.AI y Coursera no suman: sus membresías ya están en el total.
- "Borrar mi avance" borra también las posiciones de lectura y el "Continuar donde quedaste".

### Corregido
- La lección C-3006 citaba un final de `tools/validar.py` que ya no era textual.

## [1.37.0] - 2026-12-17

### Agregado
- **Spec-driven development**: 4 programas de referencia nuevos en Carreras, completos, con su lección por módulo (17 lecciones, C-2701 a C-3008): Curso de Spec Driven Development de Platzi, Spec-Driven Development with Coding Agents de DeepLearning.AI con JetBrains, el módulo de GitHub Spec Kit de Microsoft Learn y Spec-Driven Development: From Vibe-Coding to AI Engineering de Udemy. Cada lección muestra el tema aplicado en el propio repositorio de Learn (constitución, specs con estado, decisiones, compuertas).
- Grupo nuevo en Carreras: "Cursos en plataformas abiertas".
- **Exámenes finales** de los 4 programas: ya se pueden certificar. Son 31 cursos certificables de 35.
- 30 términos nuevos en el diccionario y los 4 videos que pasó el responsable como candidatos.
- Acción de GitHub **"Validar"**: corre `tools/validar.py` en cada push a `main` y en cada pull request.

### Cambiado
- El contador "Dinero ahorrado" suma los 4 programas (Platzi US$249; DeepLearning.AI y Microsoft Learn gratis; Udemy estimado US$399,99).
- `tools/validar.py` frena si la spec de módulos dice otra "Próxima" o otra cantidad de pendientes que `tools/pendientes_programas.txt`.
- `CLAUDE.md` importa `AGENTS.md` con `@AGENTS.md`.

### Corregido
- La spec de módulos de programas decía "Última publicada: C-2103" con el registro en C-2308. Lo encontraron las propias lecciones nuevas.

## [1.36.0] - 2026-12-17

### Agregado
- **8 módulos de IBM AI Engineering** con su lección completa (C-2301 a C-2308): Machine Learning con Python, introducción al deep learning con Keras, deep learning con Keras y TensorFlow, introducción a redes neuronales con PyTorch, deep learning con PyTorch, proyecto final con deep learning, arquitecturas generativas y tokenización, y embeddings, n-gramas y encoder-decoder. Cada una con sus temas oficiales, código de ejemplo, cuestionario, glosario y videos candidatos.
- 42 términos nuevos en el diccionario.

### Cambiado
- **Certificación**: el espacio de la firma ahora dice "Jorge Oscar Gamez · Ingeniero Informático", como lo pidió el responsable de Learn.
- Quedan 23 módulos pendientes, desde C-2309.

## [1.35.0] - 2026-12-17

### Agregado
- **8 módulos de programas con su lección completa**: Microsoft AI-103 queda completo (C-2104 Análisis de texto, C-2105 Extracción de información) y Google Cloud Professional Machine Learning Engineer también (C-2201 a C-2206: soluciones low-code, datos y modelos en equipo, escalar prototipos, servir modelos, pipelines y monitoreo). Cada una con temas oficiales de la guía del examen, código de ejemplo con su salida real, cuestionario, glosario y videos candidatos.
- 39 términos nuevos en el diccionario.
- **Exámenes finales** de Microsoft AI-103 y Google Cloud PMLE: ya se pueden certificar. Son 27 cursos certificables.
- Quedan 31 módulos pendientes, desde C-2301 (IBM AI Engineering).

## [1.34.0] - 2026-12-17

### Agregado
- **Certificación**: sección nueva en el menú con los 31 cursos de Learn (los bloques A, B y C del temario, la Carrera, Aprendé a usar y los 26 programas). Cada curso muestra qué falta: cuestionarios de lecciones, exámenes de módulo y examen final.
- **Exámenes de módulo**: hasta 15 preguntas sorteadas de las lecciones del módulo. Los módulos de una sola lección se aprueban con su cuestionario.
- **Exámenes finales integradores** para los 25 cursos completos: 20 preguntas por intento, 10 de las lecciones y 10 de un banco de 15 preguntas nuevas por curso que combinan temas de módulos distintos (375 en total, en `data/examenes/`).
- Sin límite de tiempo ni de intentos; las opciones cambian de orden en cada intento. Se aprueba con 70 %.
- **PDF de la Certificación** (prototipo): con el final aprobado, escribís tu nombre y se descarga con el curso, la fecha, la nota, un código único y el espacio para la firma. Dice "Certificación de finalización emitida por Learn. No es un título oficial."
- **Verificar**: página para comprobar si un código figura en la lista de Learn (`data/certificaciones.json`, por ahora vacía).
- `tools/validar.py` revisa los bancos de examen y la lista de códigos. Decisión 0013 y specs de Certificación y Verificación al día.

## [1.33.6] - 2026-12-17

### Cambiado
- **Barra de avance**: ahora dice "Dinero ahorrado: $X de $total", así se ve cuánto falta. En celular el total pasa a una segunda línea.
- El porcentaje de la barra y el dinero ahorrado salen del mismo número redondeado (un decimal por debajo de 10 %, entero desde ahí). Antes la plata se calculaba con el porcentaje sin redondear y no coincidía con el que se mostraba. Lo mismo en la tarjeta de la página Progreso.

## [1.33.5] - 2026-12-17

### Cambiado
- **Dinero ahorrado**: los 5 programas que no publican precio (Digital House, ITBA, Henry, UC Berkeley y el examen AI-103 de Microsoft) ahora suman al total con un precio estimado, tomado de un curso similar publicado. La web muestra solo el total, con la aclaración "Incluye estimaciones para programas que no publican precio". El total pasa a ARS 473.974.127. El curso comparable de cada uno está en data/carreras.json y en docs/specs/contador-ahorro.md (decisión 0012).
- La revisión semanal de precios puede buscar en la fuente la cifra publicada (cuota o tarifa) cuando el monto es una cuenta.

## [1.33.4] - 2026-12-17

### Cambiado
- **Dinero ahorrado**: queda decidido que el total suma todos los programas de Carreras, maestrías y licenciaturas incluidas. El texto de la página Progreso ahora lo dice así y aclara que esos programas dan títulos oficiales o certificados propios, y que Learn no da títulos oficiales. Registrado en docs/decisiones/0011.

## [1.33.3] - 2026-12-17

### Agregado
- **AGENTS.md**: la guía única para quien trabaje en el repo, persona o IA: orden de lectura, dónde vive cada dato, reglas que no se rompen, restricciones (rama, pausa de subidas, repo público, Certificación, firma, empresa emisora) y qué hacer al terminar cada paso. CLAUDE.md solo remite a ella.
- **docs/specs/**: una spec por funcionalidad con su estado y su registro de cambios: actualización diaria, videos, módulos de programas, contador "Dinero ahorrado", Certificación y exámenes, verificación de certificaciones, y cuentas con base de datos (el objetivo).
- **docs/decisiones/**: diez decisiones numeradas, con contexto, motivo y alternativas descartadas.

### Cambiado
- STATUS.md deja las decisiones en docs/decisiones y queda para el estado, las preguntas abiertas y cómo retomar. El README apunta a AGENTS.md y STATUS.md.

### Arreglado
- La elección de videos de C-1803 a C-2103 no había corrido: C-2004 tenía un candidato en portugués y la validación de la acción frenó. Se sacaron ese y otro de C-0812, y `tools/validar.py` ahora revisa también el idioma de los candidatos para que no se repita.

## [1.33.2] - 2026-12-17

### Agregado
- **STATUS.md**: el estado de Learn para retomarlo sin contexto previo, con otra IA o a mano. Arriba dice el último commit, en qué paso exacto quedó el trabajo, el siguiente paso, los comandos y qué depende de la sesión de Claude actual (la actualización diaria de las 00:00). Se actualiza al terminar cada paso.
- **tools/modulos/**: el kit para seguir escribiendo los 39 módulos de programas pendientes con el mismo formato (instrucciones, armado de la carpeta de trabajo e integración al repo).

### Cambiado
- AUTOMATIZACION.md y UPDATE.md explican que hoy la rutina de las 00:00 solo avisa y que la actualización la hace la sesión de Claude que lleva el proyecto; con otra IA, hay que hacerla a mano. También suman la revisión semanal de precios y dólar.

## [1.33.1] - 2026-12-17

### Cambiado
- Se sacó del pie la línea sobre la empresa dueña de la marca: todavía no está inscripta. Su nombre queda en blanco en data/emisor.json y el pie lo muestra solo cuando se complete.

## [1.33.0] - 2026-12-17

### Agregado
- **Dinero ahorrado**: la barra de avance de abajo muestra cuánta plata te ahorrás según tu avance, y la página **Progreso** trae el detalle. La cuenta es tu porcentaje de avance por la suma de lo que cuesta inscribirse en los programas que sigue Learn, menos el precio de Learn (hoy gratis).
  - Cada programa de Carreras tiene su precio oficial de inscripción, con la página de donde sale y la fecha en que se consultó. 21 de los 26 tienen precio; Digital House, ITBA, Henry, Berkeley y Microsoft AI-103 no lo publican y no se suman.
  - En Stanford, CMU MS AIE, JHU y las suscripciones (Platzi, Coursera, DeepLearning.AI) el precio es una cuenta con datos oficiales (unidades por tarifa, materias por precio, meses por cuota), y el detalle la muestra.
  - Los precios en dólares se pasan a pesos con el dólar oficial vendedor (DolarApi), con su fecha.
  - El precio de Learn está en un solo lugar (`precio_learn` en data/carreras.json). Cuando Learn cobre, se carga ahí y el contador lo resta solo.
  - El texto aclara que es un valor de referencia: las universidades dan títulos oficiales y las escuelas sus propios certificados; Learn no da títulos oficiales.
- **Revisión semanal de precios**: los domingos, la acción "Videos" actualiza el dólar, confirma en cada página oficial que el precio sigue publicado y marca "a revisar" los que ya no aparecen. Nunca cambia un monto sola. El resumen queda en data/precios_revision.json.

## [1.32.0] - 2026-12-17

### Agregado
- **16 lecciones nuevas de módulos de programas**:
  - Johns Hopkins MS in AI: C-1803 (Introducción a la IA agéntica), C-1804 (LLM: teoría y práctica) y C-1805 (Introducción a la IA generativa).
  - Duke AIPI: C-1901 a C-1905, del curso previo al proyecto con la industria. C-1904 avisa que la página de cursos y el boletín de Duke no dicen lo mismo sobre cuántas electivas se eligen.
  - Certificación AWS AIP-C01: C-2001 a C-2005, los cinco dominios del examen.
  - Microsoft AI-103: C-2101 a C-2103 (planificar y gestionar, IA generativa y agéntica, visión por computadora).
  - Las 16 traen 3 videos de YouTube; la revisión automática los comprueba y elige por vistas y "me gusta".
- 86 términos nuevos en el diccionario (1.904 en total).

## [1.31.2] - 2026-12-17

### Arreglado
- La revisión automática de videos fallaba al elegir un video nuevo que no tenía fecha de verificación, y por eso no se guardó la elección de la madrugada. Ahora, cuando la revisión comprueba en YouTube que un video existe, le pone la fecha de ese día.

### Agregado
- Candidatos de video para N-004 (criptografía post-cuántica) y C-1713 (seguridad de la IA agéntica). La revisión automática los comprueba y elige por vistas y "me gusta".

## [1.31.1] - 2026-12-17

### Agregado
- 6 novedades del 15 y 16 de diciembre: Gemini Titanium (modelo de ciberseguridad solo para socios aprobados), Gemini Live Duplex (Google, voz que escucha y habla a la vez), la "programación de máquinas raras" de OpenAI con GPT-6 Cyber, la propuesta de Anthropic de evaluadores independientes dentro de las empresas de IA, la red de reclutamiento para la guerra de Rusia que Anthropic sacó de Claude y el informe de OpenAI sobre IA en empresas.
- Lección N-004: Criptografía post-cuántica: por qué la IA apuró la migración. Sale sin videos: se agotó el cupo de búsquedas y se completan en la próxima pasada.
- 19 términos nuevos en el diccionario (1.818 en total) y formas nuevas para post-cuántica, criptografía de clave pública y firma digital.

### Cambiado
- Esta actualización diaria se hizo a mano: la rutina de las 00:00 armó el contenido pero no tenía permiso para subirlo a GitHub.

## [1.31.0] - 2026-12-17

### Agregado
- **16 lecciones nuevas de módulos de programas**:
  - Certificado de CMU en IA generativa y LLM: C-1603 (11-977 Multimodal Machine Learning).
  - Berkeley Agentic AI (otoño 2025): C-1701 a C-1713, de la introducción a la seguridad de la IA agéntica. Son charlas invitadas: cada lección desarrolla lo que publica la página oficial (diapositivas, lecturas y grabación) y lo aclara al principio, sin reconstruir lo que se dijo.
  - Johns Hopkins MS in AI: C-1801 (materias núcleo) y C-1802 (electivas). Avisan que la página vigente de la universidad cambió el núcleo y el nombre de algunas materias, y que manda la página vigente.
  - 15 lecciones traen 3 videos de YouTube. C-1713 sale sin videos: se agotó el cupo de búsquedas y se completa en la próxima pasada.
- 77 conceptos nuevos en el diccionario (1.799 en total) y 76 candidatos de videos.

### Pendiente
- Quedan 55 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.30.0] - 2026-12-17

### Agregado
- **Lección nueva de la carrera: E-040, Agent Experience (AX)**, en el módulo M5, después de MCP. AX es *Agent Experience*, no "Artificial Experience": la experiencia que tiene un agente de IA al descubrir, elegir y usar un producto. La propuso Netlify en enero de 2025 como extensión de la experiencia de desarrollador. La lección separa lo que dicen las fuentes (Netlify, Microsoft, CIO, Anthropic y llmstxt.org) de lo que agrega Learn, y aclara que no es un estándar ni tiene métricas acordadas. 4 términos nuevos: Agent Experience (AX), experiencia de desarrollador (DX), llms.txt y propensión y eficacia.
- **16 lecciones nuevas de módulos de programas**:
  - CMU 11-868 LLM Systems: C-1502 a C-1515, de las semanas 2 a 15 (aceleración en GPU, arquitectura, tokenización y decodificación especulativa, kernels, TPU y JAX, entrenamiento distribuido, MoE y ZeRO, cuantización, LoRA y FlashAttention, serving con vLLM y SGLang, TPU, prefill y decode separados, caché KV) y los prácticos guiados.
  - Certificado de CMU en IA generativa y LLM: C-1601 (11-967 Large Language Models: Methods and Applications) y C-1602 (11-968 Large Language Model Systems).
  - Cada lección trae 3 videos de YouTube.
- 87 conceptos nuevos en el diccionario (1.722 en total) y 95 candidatos de videos.

### Cambiado
- Las lecciones de la carrera desde E-020 corren un lugar en el orden para dejar a E-040 después de MCP.

### Pendiente
- Quedan 71 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.29.0] - 2026-12-16

### Agregado
- **16 lecciones nuevas de módulos de programas**:
  - Stanford CME 295: C-1302 (Large Language Models), C-1303 (Entrenamiento de LLM), C-1304 (Aprendizaje por refuerzo con LLM), C-1305 (Sistemas de LLM), C-1306 (Agentes de IA), C-1307 (Evaluación de LLM), C-1308 (LLMs de difusión) y C-1309 (Temas de actualidad).
  - CMU MS in AI Engineering: C-1401 a C-1407, el núcleo, las electivas de dominio (consumidores, productores, habilitadores y proyecto), las electivas generales y el resto del plan. Enseñan las materias que lista la página oficial del programa, sin inventar materias ni requisitos, y avisan donde el manual de posgrado dice otra cosa que la página.
  - CMU 11-868 LLM Systems: C-1501 (Semana 1).
  - Cada lección trae 3 videos de YouTube.
- 77 conceptos nuevos en el diccionario (1.635 en total) y 88 candidatos de videos.

### Cambiado
- La clave de la API de YouTube ya anda: la acción "Videos" volvió a elegir los videos de las 355 lecciones con vistas y "me gusta" de la API. 983 de 996 videos tienen "me gusta" (el resto los oculta su dueño).

### Pendiente
- Quedan 87 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.28.0] - 2026-12-16

### Agregado
- **16 lecciones nuevas de módulos de programas**:
  - Stanford CS 336: C-1210 (Inferencia), C-1211 (Leyes de escalado, parte 2), C-1212 (Evaluación), C-1213 (Datos: fuentes), C-1214 (Datos: filtrado, deduplicación y mezcla), C-1215 (Mid- y post-training), C-1216 (Post-training con RLVR), C-1217 (Alineación y multimodalidad), C-1218 y C-1219 (charlas invitadas de Daniel Selsam y Dan Fu) y C-1220 a C-1224 (Trabajos prácticos 1 a 5).
  - Stanford CME 295: C-1301 (Transformers).
  - Donde la página oficial solo publica el título, los temas salen del código o las diapositivas oficiales de la clase. Las charlas invitadas no reconstruyen lo que se dijo: desarrollan los trabajos públicos de cada invitado y lo aclaran al principio. Los trabajos prácticos explican qué pide cada uno y qué hay que saber, sin resolver las consignas.
  - Cada lección trae 3 videos de YouTube (en inglés: las búsquedas en español no dieron nada que sirva).
- 82 conceptos nuevos en el diccionario (1.558 en total).
- Suben los 177 candidatos de videos de 1.27.1 y 87 nuevos de esta tanda a `data/videos_candidatos.json`, para que la acción "Videos" los revise y elija.

### Cambiado
- La acción "Videos" ahora usa la clave `YOUTUBE_API_KEY` también en el diagnóstico manual, que muestra si la API anda o el error exacto (sin mostrar la clave).
- Con la clave cargada, `tools/verificar_videos.py` vuelve a elegir una vez las lecciones que se habían elegido solo por vistas, ahora con vistas y "me gusta" de la API, y las marca con `elegidos_con: "api"`.

### Pendiente
- Quedan 103 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.27.1] - 2026-12-16

### Agregado
- **Videos para las 32 lecciones de 1.26.0 y 1.27.0** (C-1020 a C-1022, C-1101 a C-1120 y C-1201 a C-1209): 3 videos de YouTube en cada una, con uno en español primero cuando existe. Salen de 177 candidatos nuevos (5 o 6 por lección) que la acción "Videos" revisa con oEmbed y ordena por vistas.
- C-1202, C-1203, C-1207, C-1208 y C-1209 (CS 336) solo tienen videos en inglés: las búsquedas en español no dieron nada que sirva.

## [1.27.0] - 2026-12-16

### Agregado
- **16 lecciones nuevas de módulos de programas**:
  - Stanford CS 224G: C-1114 (Estrategia de datos y memoria para agentes), C-1115 (Sprint 3 y evaluación de seguridad), C-1116 (Taller de voz en tiempo real), C-1117 (Seguridad, ética y guardrails), C-1118 (Cómo hacer un buen pitch), C-1119 (Cómo evalúan los inversores) y C-1120 (Demo Day y entregas finales).
  - Stanford CS 336: C-1201 (Panorama y tokenización), C-1202 (PyTorch, einops y cálculo de recursos), C-1203 (Arquitecturas e hiperparámetros), C-1204 (Alternativas a la atención y MoE), C-1205 (GPUs y TPUs), C-1206 (Kernels y Triton), C-1207 y C-1208 (Paralelismo) y C-1209 (Leyes de escalado).
  - Donde la página oficial solo publica el título, los temas salen de las diapositivas o del código oficial de la clase, y la lección lo aclara; nunca reconstruye lo dicho en clase.
- 85 conceptos nuevos en el diccionario (1.476 en total).

### Pendiente
- Estas 16 lecciones también salieron **sin videos** (cupo de búsquedas agotado); se completan en la próxima pasada de videos, junto con las de 1.26.0.
- Quedan 119 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.26.0] - 2026-12-16

### Agregado
- **16 lecciones nuevas de módulos de programas**:
  - Stanford CS 329Z: C-1020 (Cierre y demos finales), C-1021 (Tarea 1: construir un harness agéntico) y C-1022 (Tarea 2: evaluar un agente).
  - Stanford CS 224G: C-1101 a C-1113, de la presentación del curso a la orquestación agéntica con PydanticAI, incluidos los Sprints 1 y 2 y las charlas invitadas. Los módulos que no tenían temas cargados tomaron los del cronograma oficial; las lecciones de charlas y presentaciones no reconstruyen lo que se dijo, desarrollan lo que la página publica y lo aclaran al principio.
- 80 conceptos nuevos en el diccionario (1.391 en total).

### Pendiente
- Estas 16 lecciones salieron **sin videos**: se terminó el cupo de búsquedas web de la tanda. Se completan en la próxima pasada de videos.
- Quedan 135 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.25.0] - 2026-12-16

### Agregado
- **16 lecciones nuevas de Stanford CS 329Z (Engineering AI Agents)**, una por clase, con su tema oficial y el desglose que publica la página del curso: C-1004 (Herramientas y function calling), C-1005 (Frameworks y orquestación), C-1006 (Patrones de diseño de agentes), C-1007 (Arquitecturas de memoria), C-1008 (Sistemas multiagente), C-1009 (Optimización), C-1010 (Terminal-Bench), C-1011 (Datos para sistemas agénticos), C-1012 (Selección y calidad de datos), C-1013 (Evaluación y benchmarks), C-1014 (Charla con Andrew Ng), C-1015 (LLM como juez), C-1016 (SWE-bench), C-1017 (Seguridad y guardrails), C-1018 (Agentes de código) y C-1019 (Agentes proactivos).
- 78 conceptos nuevos en el diccionario (1.311 en total) y 81 videos candidatos más.

### Para revisar
- C-1014: la página oficial solo publica el título de la charla. La lección no resume la charla; explica el formato y suma textos públicos de Andrew Ng con fecha y fuente.
- Varias clases de CS 329Z no tienen video en español; esas lecciones traen videos en inglés.
- Quedan 151 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.24.0] - 2026-12-16

### Agregado
- **16 lecciones nuevas de módulo de programas**, con los temas oficiales de cada módulo en orden, explicación propia, código que corre con su salida, diagramas, gráfico, ejemplo resuelto, ejercicio con solución, glosario, cuestionario, fuentes y videos:
  - Platzi AI Software Engineer: C-0903 (Git y GitHub, 42 clases sacadas del temario oficial), C-0904 (Fundamentos de Python), C-0905 (Python intermedio), C-0906 (Python POO), C-0908 (Prompt engineering), C-0909 (Fundamentos de LLMs), C-0910 (Configuración de APIs de LLMs), C-0911 (Herramientas de IA para developers), C-0914 (RAG con Microsoft Azure), C-0915 (Arquitectura de software aplicada), C-0916 (Claude API), C-0917 (Devin AI) y C-0918 (OpenAI API).
  - Stanford CS 329Z: C-1001 (Fundamentos y panorama), C-1002 (LLMs para quienes construyen) y C-1003 (RAG).
- 75 conceptos nuevos en el diccionario (1.233 en total) y 87 videos candidatos más.

### Para revisar
- Nombres de modelos y fechas de baja de OpenAI en C-0909, C-0910 y C-0918 salen de su documentación del 16-12-2026 y van a cambiar.
- C-0917 usa los temas que ya estaban cargados; la página oficial de Devin AI en Platzi hoy muestra 22 clases con otros títulos.
- Kilo Deploy (C-0911) está en fin de vida y se explica como caso, no como paso a repetir.
- Quedan 167 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.23.0] - 2026-12-16

### Agregado
- **16 lecciones nuevas de módulo de programas**, cada una con los temas oficiales del módulo en orden, explicación propia, código que corre con su salida, diagramas, gráfico, ejemplo resuelto, ejercicio con solución, glosario, cuestionario, fuentes y videos:
  - Coderhouse AI Agents: C-0205 (Casos prácticos corporativos y roadmap de adopción) y C-0206 (Proyecto final: blueprint de célula híbrida).
  - ITBA Desarrollador de Agentes de IA: C-0604 (Embeddings e ingesta documental), C-0605 (Vector stores y recuperación), C-0606 (Arquitectura RAG), C-0608 (Evaluación y mejora de RAG), C-0609 (Herramientas y workflows agénticos), C-0611 (Seguridad, observabilidad y despliegue) y C-0612 (Integración y cierre del TP final).
  - Platzi Desarrollo de Aplicaciones con IA: C-0808 (Cursor), C-0809 (Claude Code), C-0811 (ChatBot con WhatsApp API), C-0812 (RPA e hiperautomatización), C-0814 (Obsidian) y C-0815 (Claude Cowork).
  - Platzi AI Software Engineer: C-0902 (Estadística y probabilidad), con sus 26 clases sacadas del temario oficial.
- 74 conceptos nuevos en el diccionario (1.158 en total) y 87 videos candidatos más.
- Los bloques de código ahora reconocen JavaScript, TypeScript y Swift, y un ejercicio puede traer su solución plegada ("Ver la solución").

### Cambiado
- La elección de videos por vistas y "me gusta" guarda lo que llega a hacer y sigue en la próxima corrida (la primera se cortaba al llegar a una hora).
- Quedan 183 módulos de programas por escribir en `tools/pendientes_programas.txt`.

## [1.22.1] - 2026-12-16

### Agregado
- Videos para las 137 lecciones que no tenían: ahora **todas las lecciones (259) tienen videos**. Se sumaron 714 candidatos (1.083 en total, de 4 a 6 por lección), siempre sacados de búsquedas reales en YouTube.

### Arreglado
- La revisión de videos ahora lee bien los "me gusta" de la página del video, reintenta cuando YouTube corta por pedir muchas páginas seguidas y marca cada lección ya elegida por cifras (`videos_elegidos`), así la elección por vistas y "me gusta" no se saltea lecciones.

## [1.22.0] - 2026-12-16

### Agregado
- **Videos de YouTube en las lecciones:** pedido de Jorge para entender mejor cada tema cuando la teoría sola no alcanza. Cada lección puede mostrar hasta 3 videos en "Videos para entenderlo mejor", embebidos en la página: se ve la miniatura y el reproductor (`youtube-nocookie.com`) se carga recién al tocarla, con el enlace "Abrir en YouTube" de respaldo.
- 305 videos en 122 lecciones, sacados de búsquedas reales en YouTube (ningún id inventado), en español cuando hay buenos. Son provisorios hasta que la elección por cifras los confirme.
- **Elección por vistas y "me gusta":** por lección se juntan de 4 a 6 candidatos relevantes en `data/videos_candidatos.json` (369 candidatos por ahora). Gana el que suma más vistas y mejor proporción de "me gusta", en español primero. Solo entran los que YouTube deja insertar (comprobado con oEmbed). Las vistas, los "me gusta" y la fecha de la medición quedan guardados en cada video; nunca se escriben a mano.
- `tools/verificar_videos.py`: comprueba cada video, saca los rotos (borrados, privados o que no se dejan insertar), los cambia por el mejor candidato de reserva y anota en `data/videos_rotos.json` lo que necesita una búsqueda nueva. Si un video anda, se queda el mismo.
- Acción de GitHub **"Videos"** (`.github/workflows/videos.yml`): revisa los videos los **domingos a las 2:00** (Argentina), elige por cifras cada vez que se suman candidatos y se puede correr a mano. Sube cambios solo si hubo alguno.
- Rutina de Claude **"Verificar videos de Learn"** los **domingos a las 3:00**: busca reemplazos para lo que la acción no pudo cambiar.
- `AUTOMATIZACION.md`: qué corre solo, cuándo, qué hace y qué deja registrado.
- El validador controla el formato de los videos y de los candidatos.

### Cambiado
- **Proyecto retomado desde esta cuenta de Claude Duet** el 16/12/2026 (la cuenta anterior se quedó sin tokens). Las corridas del 16/12 a las 6, 12 y 17 hs no llegaron a hacerse.
- **Actualización diaria a las 00:00:** las novedades, la lección del día y el diccionario pasan de tres veces por día (6, 12 y 17 hs) a **una vez por día a las 00:00** (Argentina). La web, el README y `UPDATE.md` ya dicen el horario nuevo.

### Pendiente de Jorge
- Cambiar en GitHub la rama por defecto del repositorio a `main` (hoy es una rama vieja de la primera versión).
- Para que las vistas y los "me gusta" se midan de forma confiable, sumar en el repositorio el secreto `YOUTUBE_API_KEY` (una clave de la API de datos de YouTube). Sin él, la acción lee las cifras de la página del video cuando puede, y si no puede las deja vacías.

## [1.21.0] - 2026-12-16

### Agregado
- **Programas módulo por módulo:** en Carreras de AI Engineer, los programas ahora están arriba de todo, en "Estudiá un programa, módulo por módulo". Cada programa tiene su página (`/programa/?id=…`) con sus módulos, los temas oficiales de cada uno y el botón para estudiarlo.
- **42 lecciones nuevas de módulo (C-0101 a C-0913):** cada una desarrolla en orden los temas y subtemas oficiales del módulo, con ejemplos resueltos, código que corre con su salida, diagramas, errores comunes, costos, un caso real y un ejercicio con solución. Cubren Coderhouse (AI Engineering, AI Agents, AI Automation y la Diplomatura en IA), Digital House, ITBA, Henry y Platzi.
- Los temas de los módulos de Coderhouse se leyeron clase por clase en su página oficial el 16/12/2026.
- 44 conceptos nuevos en el diccionario (1.084 en total).

### Cambiado
- **Regla fija: nunca solo el título.** El validador frena si un módulo aparece solo con su título o si una lección queda corta. Los módulos que todavía no tienen su lección están en una lista que solo se achica.

## [1.20.0] - 2026-12-15

### Agregado
- **Cada sección tiene su propia página y dirección:** Inicio, Temario (`/temario/`), Aprendé a usar (`/practica/`), Carreras de AI Engineer (`/carreras/`), cada lección (`/leccion/?id=L-001`), Novedades (`/novedades/`), Progreso (`/progreso/`), Diccionario (`/diccionario/`), Fuentes (`/fuentes/`), Cambios (`/cambios/`) y Acerca (`/acerca/`). Se pueden guardar y compartir.
- El menú ☰, la barra del curso, tu progreso guardado y la voz siguen igual al pasar de una sección a otra, sin volver a cargar la página.

### Cambiado
- Los enlaces viejos con `#/` (por ejemplo `…/Learn/#/leccion/L-001`) siguen andando: llevan solos a la página nueva.

## [1.19.2] - 2026-12-15

### Cambiado
- **Temario más completo, tanda 2:** las lecciones L-055 a L-109 (visión, lenguaje natural, matemática, probabilidad y estadística, programación, bases de datos, ingeniería de software, arquitectura, sistemas operativos, redes y seguridad) ahora tienen el doble de contenido, con ejemplos resueltos a mano, código que corre con su salida, errores comunes, historia verificada, casos reales publicados y un ejercicio con solución. Con esto, las 109 lecciones del Temario quedan al mismo nivel que las de la carrera.
- 31 conceptos nuevos en el diccionario (1.040 en total).

## [1.19.1] - 2026-12-15

### Cambiado
- **Temario más completo, tanda 1:** las lecciones L-001 a L-054 (agentes, búsqueda, lógica, probabilidad, aprendizaje automático, redes neuronales y modelos de lenguaje) ahora tienen el doble de contenido. Cada una suma un ejemplo resuelto a mano, código que corre con su salida, errores comunes, costo y límites, historia verificada, casos reales publicados y un ejercicio con solución. Algunas suman sesiones animadas.
- 11 conceptos nuevos en el diccionario.

## [1.19.0] - 2026-12-15

### Cambiado
- **Escuchar usa solo la voz del navegador.** La web ya no descarga audio grabado: es más liviana y rápida, y no gasta datos del celular al escuchar.

### Quitado
- El audio grabado (carpeta `audio/`, unos 380 MB) y la acción de GitHub que lo grababa en cada actualización.

## [1.18.0] - 2026-12-15

### Agregado
- **Sección nueva: Carreras de AI Engineer**, en el menú. *Inteligencia Artesanal para Dominar la Era Artificial.* Tiene:
  - En qué se diferencia el AI Engineer del ML Engineer clásico, con una tabla y sus fuentes.
  - Los 6 perfiles del puesto: AI Agentic Engineer, Forward-Deployed AI Engineer, Applied AI / GenAI Engineer, AI Infrastructure & LLMOps Engineer, Context & Prompt Architect y AI Security & Validation Engineer, con los títulos que aparecen en avisos reales.
  - El stack actual en 4 áreas (desarrollo y orquestación, datos y memoria, evaluación y observabilidad, despliegue y nube), con 19 tecnologías y para qué sirve cada una.
  - Los temarios completos de 26 programas: Coderhouse, Digital House, ITBA, Henry y Platzi; Stanford, Carnegie Mellon, Berkeley, Johns Hopkins y Duke; y certificaciones y cursos de AWS, Microsoft, Google, IBM, DeepLearning.AI, Hugging Face y Anthropic.
  - Una carrera propia de 39 lecciones en 9 módulos (E-001 a E-039), con texto, diagramas, código que corre, cuestionario, fuentes y audio.
- **Lección nueva sobre el harness** (E-039): el programa que convierte un modelo en agente, con un mini harness que corre.
- **Sesiones animadas**: un bloque nuevo que muestra paso a paso cómo conversa una persona con la IA (lo que escribís, lo que decide la IA, las herramientas que llama y lo que vuelve), con un contador de tokens que se va llenando contra la ventana de contexto. Hay 72 en las lecciones nuevas y en las prácticas.
- 13 canales de YouTube en Fuentes, con AI Engineer (@aiDotEngineer) marcado como uno que pasaste vos: LangChain, DeepLearningAI, Hugging Face, Anthropic, Sebastian Raschka, Dave Ebbelaar, Cole Medin, Sam Witteveen, IndyDevDan, freeCodeCamp, midudev y Pelado Nerd.
- 182 términos nuevos en el diccionario.

### Cambiado
- **Las 66 lecciones de "Aprendé a usar" son mucho más completas**: pasaron de unas 900 a entre 2.000 y 4.300 palabras cada una, con ejemplos reales, casos de éxito y sesiones animadas. La de skills (P-011) muestra una skill real de Anthropic y una propia completa con su script, y explica skills locales, globales y de proyecto. JSON se explica a fondo en P-048.
- La barra de avance del curso y la página Progreso cuentan también las lecciones de la carrera.

## [1.17.1] - 2026-12-15

### Agregado
- 3 novedades: OpenAI y la supervisión humana de la IA, medidas provisorias del Reino Unido a Meta por los agentes en WhatsApp, y Kling 4.5 Preview con videos de 45 segundos.
- Lección N-003: Supervisar a una IA más capaz que vos: de débil a fuerte.
- 5 términos en el diccionario: supervisión escalable, generalización de débil a fuerte, brecha de desempeño recuperada, automejora recursiva y caso de seguridad.

## [1.17.0] - 2026-12-15

### Agregado
- **El código se ve como en un editor**: ventana oscura con los tres puntos de colores, una pestaña con el nombre del archivo, números de línea y colores vivos para cada parte (palabras clave, textos, números, comentarios y funciones). Reconoce Python, terminal, JSON, YAML, Markdown, CSV y cambios de código. Tiene un botón para copiarlo.
- **La salida del código, debajo**: 113 ejemplos de Python ahora muestran lo que imprimen al correrlos, en una terminal verde debajo del código.
- **El código se escribe solo** línea por línea cuando aparece en pantalla, y después aparece su salida. Tocándolo se completa de una.
- **Modo claro y modo oscuro**: el botón del sol y la luna, arriba a la derecha, cambia el modo y lo recuerda. El código y los diagramas quedan oscuros en los dos modos.
- **Flujo animado en los diagramas**: las flechas muestran el recorrido con un trazo que avanza, y los diagramas de estados brillan suave.
- **Hélice 3D en el inicio**: dos hebras de puntos que giran, una con letras y otra con bits.
- Si tu teléfono tiene activado "reducir movimiento", nada se anima. El audio grabado no cambia.

## [1.16.1] - 2026-12-15

### Arreglado
- En las tarjetas de los diagramas con varios renglones (por ejemplo "Bucle: pensar, usar herramienta, observar"), los renglones se mostraban pegados y fuera de la caja. Ahora van uno debajo del otro, dentro de la tarjeta.
- El texto ya no se sale de las tarjetas: los títulos y renglones largos pasan a la línea siguiente dentro de la caja, y las píldoras "sí" y "no" quedan siempre por encima de las cajas.

## [1.16.0] - 2026-12-15

### Cambiado
- **Diagramas de flujo con estilo de tarjetas**: cada paso es una tarjeta oscura con esquinas redondeadas, sombra suave, una franja roja arriba y un título con ícono. Si el texto es una lista (por ejemplo "Datos: relevar, juntar, etiquetar"), cada parte va en su propio renglón debajo del título.
- **Las decisiones se distinguen sin rombos**: son tarjetas con borde y franja ámbar y un ícono de rombo.
- **Flechas curvas** en rojo neón, con las etiquetas en píldoras: "sí" en verde y "no" en rojo.
- **Lienzo con grilla de puntos** detrás de cada diagrama. En el celular, los diagramas muy anchos ya no se achican hasta no poder leerse: se deslizan de costado.
- Los otros tipos de diagrama (secuencias, estados, clases) usan los mismos colores. El audio grabado no cambia.

## [1.15.1] - 2026-12-15

### Agregado
- **4 novedades**: matemáticos verificaron en Lean la prueba de la hipótesis de Riemann hecha con Claude (todavía falta entenderla); el regulador de competencia del Reino Unido investiga a Meta por frenar a los agentes de IA rivales en WhatsApp; Thinking Machines abrió Tinker Serving para usar en producción los modelos ajustados; y Pampa Energía y Kaszek preparan un centro de datos de IA en la Patagonia.
- **Lección N-002 · Agentes de larga duración**: cómo un agente trabaja horas hacia un objetivo sin perder el hilo (razonamiento persistente, compactación, archivo de progreso y arnés), a partir del modo persistente de GPT-6.3 Astra.
- **7 términos nuevos en el diccionario**: agente de larga duración, compactación, archivo de progreso, arnés del agente, Lean, hipótesis de Riemann y centro de datos.

## [1.15.0] - 2026-12-15

### Cambiado
- **Íconos lineales en rojo brillante**: los dibujitos de colores (emojis) del menú, los botones de Escuchar, el reproductor, los recuadros de las lecciones, Aprendé a usar, Fuentes y los interactivos son ahora íconos de contorno en rojo neón, con un brillo suave. Sobre los botones rojos el ícono va en blanco para que se vea. El ícono de la pestaña del navegador también es lineal y rojo.
- Los íconos no cambian lo que se lee en voz alta, así que el audio grabado sigue igual.

## [1.14.0] - 2026-12-15

### Cambiado
- **Estilo oscuro tecnológico, negro con rojo neón**: fondo casi negro, rojo neón brillante en el menú, los botones, la barra del curso, el reproductor y el párrafo que se está escuchando, con un brillo suave. El texto es gris muy claro y los botones usan un rojo más profundo para que las letras blancas se lean bien en el iPhone.
- Los gráficos y diagramas usan colores que se ven bien sobre fondo negro.

## [1.13.0] - 2026-12-15

### Agregado
- **Pantalla completa al escuchar**: al tocar Escuchar se esconden la cabecera, el menú, el pie y la barra del curso, y el texto se agranda un poco para seguir lo que se lee. El botón ⛶ del reproductor entra y sale, y se puede apagar en ⚙. En computadora y Android usa también la pantalla completa del navegador; en iPhone, que no la permite para páginas, lo hace la web.
- **Menú lateral** con botón ☰: en el celular se abre encima de la página y se cierra al elegir, al tocar afuera o con Esc; en pantallas anchas queda fijo al costado y ☰ lo oculta o lo muestra (se recuerda).
- **Barra de avance del curso** abajo de todo: porcentaje y cantidad de lecciones estudiadas del temario y de Aprendé a usar (175 en total). Tocándola se abre Progreso.
- **Elegir la voz**: en ⚙ se elige entre la voz grabada (Daniela) y las voces del dispositivo, también en lecciones con audio grabado. Al cambiar sigue desde el párrafo donde ibas, y la elección queda guardada.

### Cambiado
- El reproductor es más compacto: velocidad, voz y opciones quedan plegadas detrás de ⚙, y deja lugar abajo según su altura para no tapar el final del texto.
- La cabecera ocupa una sola línea en el celular y respeta la muesca y la barra de inicio del iPhone.

## [1.12.0] - 2026-12-15

### Agregado
- 22 novedades de mediados de junio a noviembre de 2026, las más importantes de cada mes (GPT-5.6 y GPT-6, Claude Opus 5.5 y Fable 5.2, Gemini 3.6 a 4 Carbon, Kimi K3, Mistral Large 4, Qwen4-Max, A2A, WeatherNext 2, FLUX 3 Action y más), cada una con su fuente.
- **Archivo** plegado al final de Novedades para las que tienen más de 6 meses (`data/noticias-archivo.json`).

### Cambiado
- Novedades muestra solo los últimos 6 meses, agrupados por mes, siempre de la más nueva a la más vieja.
- La guía de actualización (UPDATE.md) explica cómo pasar al archivo lo que cumple 6 meses y el orden de las listas; el validador lo controla.

## [1.11.0] - 2026-12-15

### Agregado
- Contador de visitas con GoatCounter: cuenta cada página que se ve (también las rutas `#/…`), en el panel learnai.goatcounter.com.

### Cambiado
- La página Acerca explica que se cuentan las visitas.

## [1.10.1] - 2026-12-15

### Arreglado
- El gráfico de la página Fuentes muestra el nombre de cada fuente también en el celular.

## [1.10.0] - 2026-12-15

### Agregado
- Sección **Fuentes**: canales de YouTube, podcasts, newsletters, repositorios y comunidades para estar al día con IA, en tarjetas con filtros por formato, idioma y nivel, y un gráfico de suscriptores.
- Número de versión en el pie de la web y página **Cambios** con este registro.

### Arreglado
- Las tres entradas del registro de actualizaciones de la noche del 14 de diciembre tenían fecha del 15.

## [1.9.0] - 2026-12-15

### Agregado
- Botón **📍 Ir al punto de audio** en el reproductor: lleva al párrafo o a la novedad que suena y la resalta.
- 6 novedades del 10 al 14 de diciembre y los términos "uso de la computadora" y "gusano informático".

### Arreglado
- Botón **← Volver** en cada lección. El volver del celular cierra el diccionario sin salir de la lección, y al volver se recupera la posición y los grupos abiertos.

## [1.8.0] - 2026-12-14

### Agregado
- Temario completo: tercera tanda con 46 lecciones (L-064 a L-109) y 277 términos.

## [1.7.0] - 2026-12-14

### Agregado
- Temario: 29 lecciones más (L-029 a L-033 y L-040 a L-063) y 177 conceptos nuevos.

## [1.6.0] - 2026-12-14

### Agregado
- Temario: 31 lecciones (L-004 a L-028 y L-034 a L-039) y 205 conceptos nuevos.

## [1.5.0] - 2026-12-14

### Agregado
- Las 52 lecciones prácticas que faltaban en "Aprendé a usar".

## [1.4.0] - 2026-12-14

### Agregado
- Sección práctica **Aprendé a usar**, con 66 lecciones en 11 rutas.

## [1.3.0] - 2026-12-14

### Agregado
- Audio grabado que sigue sonando con la pantalla bloqueada.

### Arreglado
- La misma voz aparecía varias veces en la lista.

## [1.2.0] - 2026-12-14

### Agregado
- Escuchar con voz en español las lecciones, las novedades y el diccionario.

## [1.1.0] - 2026-12-14

### Agregado
- Diccionario de conceptos de IA: tocás una palabra y se abre una ventana con la explicación y un gráfico.

## [1.0.0] - 2026-12-14

### Agregado
- Primera versión de la web: temario, lecciones, novedades y progreso.
