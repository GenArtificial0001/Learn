# «Estudiá en Learn los programas de»: los 7 escalones

- **Estado:** En curso (estructura hecha en 1.46.0; faltan programas en Doctorado, carreras de grado en Universitario y más posgrados)
- **Última revisión:** 25/12/2026
- **Decisión:** [0020](../decisiones/0020-menu-por-escalones.md)

## Qué es

Los programas de otras escuelas, universidades y empresas (antes todos juntos en "Carreras de AI Engineer", agrupados por origen) se ordenan en 7 escalones, del más alto al más corto. Los nombres los dio el responsable de Learn el 19/12/2026 y van **tal cual** en el menú:

| Carpeta | Nombre en el menú | Qué entra |
|---|---|---|
| `doctorado/` | 01. Doctorado (PhD / Investigación) | Doctorados y programas de investigación |
| `maestrias/` | 02. Maestrías (MSc / Másters / MBA) | Maestrías de universidad |
| `posgrados/` | 03. Posgrados (Especializaciones y Diplomaturas) | Especializaciones, diplomaturas universitarias y certificados de posgrado (*Graduate Certificate*) |
| `universitario/` | 04. Universitario (Grado y Pregrado) | Licenciaturas, ingenierías y tecnicaturas universitarias; también materias universitarias sueltas con temario público |
| `terciario/` | 05. Terciario | Tecnicaturas superiores y carreras de analista de institutos no universitarios |
| `certificaciones/` | 06. Certificaciones (Exámenes oficiales de industria) | Exámenes de AWS, Microsoft, Google Cloud y similares |
| `cursos/` | 07. Cursos (Rutas, Bootcamps, Talleres y MOOCs) | Todo lo demás, aunque la escuela lo llame "carrera" o "diplomatura" |

Se clasifica por **lo que el programa es** (lo que da y quién lo emite), no por cómo se llama: la "Carrera de Data Scientist" de Coderhouse y la "Diplomatura" de Coderhouse son bootcamps, van a Cursos.

## Cómo está armado

- **Menú (2.0.0):** Inicio · Programa Completo Learn (acceso principal al temario y continuar estudiando; debajo, Programas que alimentan Learn: los siete escalones, más Programas de empresas) · Al día · Mi avance · Learn. Dentro de 04. Universitario están los Trayectos Learn, separados de los programas externos: Ciclo básico, AI Engineer y Ciencia de Datos. Todas las páginas y los ids anteriores se mantienen.
- Cada escalón del menú es un `<details class="m-esc" data-esc="…">` que se abre y muestra: "Ver todo …" (la página del escalón) y **un submenú con sus programas**, que `app.js` (`llenarMenuEscalones`) arma desde `data/carreras.json`. Se abre solo el escalón de la página que estás viendo.
- **Carpeta y página propia por escalón** (`doctorado/index.html`, …): las arma `tools/paginas.py`; la ruta está en `assets/js/rutas.js` (`SECCIONES`) y la dibuja `vistaEscalon` en `app.js`.
- **Datos:** todo sigue en `data/carreras.json`.
  - `escalones`: lista fija de 7, en este orden, cada uno con `id`, `n` ("01"), `titulo`, `sub` (el paréntesis) y `md` (qué es el escalón, desarrollado: qué es, cuánto dura, qué da, cómo se entra). `validar.py` controla el orden y que el texto no sea corto.
  - Cada programa lleva `escalon` (uno de los 7 ids). `validar.py` lo controla. El campo viejo `grupo` sigue (lo usan otras partes), pero ya no ordena la página.
- La página `carreras/` es ahora solo la **Carrera de AI Engineer** de Learn (lecciones E-, perfiles, stack, diferencia con ML Engineer, canales). Las direcciones viejas `carreras/?modulo=…` y `programa/?id=…` siguen iguales; el avance y las certificaciones no cambian porque los ids de programa no cambian.

## Ficha de un programa (para quien sume programas a un escalón)

Un programa nuevo entra **completo** como cualquier programa de `data/carreras.json` ([modulos-programas.md](modulos-programas.md), kit en [tools/modulos/LEEME.md](../../tools/modulos/LEEME.md)): cada módulo o materia con su lección `C-PPMM` desarrollada, fuentes oficiales, precio con fuente (o `sin_precio` con nota) y el banco de su examen final. Nunca solo el título. Además:

- `escalon`: el id del escalón (por ejemplo `"doctorado"`).
- La etiqueta de la ficha sale de estos campos, en este orden: `duracion`, `modalidad`, `otorga` (opcional: qué título o certificado da, tal como lo dice la institución), `admision` (opcional: requisitos de admisión en un texto corto, tomado de la página oficial), `pais`, `costo` (precio) y `nivel`. Si un dato no está publicado, no se pone.
- `lineas` (opcional, sobre todo en Doctorado y Maestrías): lista de 3 a 20 líneas de investigación del programa, cada una un texto corto tomado de la página oficial (por ejemplo "Aprendizaje por refuerzo"). Se muestran en la ficha del escalón (desplegable) y en la página del programa, debajo de la etiqueta.
- **Número de programa (`pp`).** El PP de los ids `C-PPMM` es el campo `pp` del programa si lo tiene; si no, su posición en `programas` (los 37 de hoy no lo tienen y usan su posición). Todo programa nuevo lleva `pp`, del rango de su escalón, para que dos tareas en paralelo no choquen: Doctorado 38–49, Maestrías 50–69, Posgrados 70–89, Universitario 90–119, y del 120 en adelante Cursos (120–139, 160–169 y, desde el 28/12/2026, 200–299), Certificaciones (140–159) y Terciario (177–199; 170–176 son de los programas síntesis). Con PP de 3 cifras el id queda `C-PPPMM` (por ejemplo `C-10501`). El orden en el índice es `1000 + PP×100 + MM`. `validar.py` controla que no se repita, `armar_entrada.py` e `integrar.py` lo usan.
- El programa nuevo va **al final** de `programas`; no se reordena la lista (cambiaría el número de los que no tienen `pp`).
- El submenú y la página del escalón lo muestran solos: no hace falta tocar `index.html` ni `app.js`.

**Regla del 23/12/2026 (pedido del responsable): todo adentro del Programa de Estudio Learn.** Cada lección C- que se escriba para un programa también se suma, en `data/temario.json`, al módulo de su tema (o a un módulo del Bloque D, Especialización, aplicaciones y profesión, si no encaja en ninguno), con `{"id", "titulo", "fuentes": [institución]}`. Si es copia de otra que ya está o no es un tema de IA, datos, programación ni de la profesión, va en `lecciones_fuera` con su motivo. `tools/validar.py` da error si una C- no está en ningún lado.

## El programa de Learn de cada escalón (síntesis)

Pedido del responsable de Learn (19/12/2026): en cada escalón, Learn arma **su propio programa**, un híbrido que recopila los temas de todos los programas de ese escalón para hacer "el mejor curso del mundo" de ese nivel, igual que el Temario recopila temas de distintas universidades. Ejemplos: "Maestría Learn en Inteligencia Artificial", "Posgrado Learn …".

- Es un programa más de `programas`, con `"sintesis": true`, `"institucion": "Learn"`, su `escalon` y un **`pp` reservado**: doctorado 170, maestrias 171, posgrados 172, universitario 173, terciario 174, certificaciones 175, cursos 176. Hay uno solo por escalón. `validar.py` controla todo esto.
- Va al final de `programas`, como cualquier programa nuevo. La página del escalón y el submenú lo muestran **primero y destacado** ("Programa de Learn · Recopila N programas de este escalón"); no cuenta en el Dinero ahorrado (no es un precio de afuera).
- Cada módulo o materia lleva **`de`**: la lista de ids de los programas del mismo escalón de los que sale ese tema (al menos uno; el programa entero tiene que recopilar de al menos 2 programas si el escalón tiene 2 o más). La página del programa lo muestra como "Sale de: CMU · Johns Hopkins …".
- Lo demás es igual que cualquier programa: cada materia con su lección C-PPPMM completa o con `desarrollo` + `estudialo` (lo que Learn ya enseña), `temas`, etiqueta (`duracion`, `modalidad`, `otorga` = "Certificación de finalización de Learn. No es un título oficial.", `admision`, `pais` = "Online", `nivel`), `url` = la página del escalón en Learn (por ejemplo `https://genartificial0001.github.io/Learn/maestrias/`), `costo` = `{"monto": 0, "moneda": "ARS", "fuente": "https://genartificial0001.github.io/Learn/", "consultado": "AAAA-MM-DD"}` y banco de examen final.
- **Cómo se arma:** juntá los temas de todos los programas del escalón, agrupá los que se repiten (eso es el núcleo), ordená de lo básico a lo avanzado y sumá lo valioso que aparece en uno solo. Cada materia nombra en `de` todos los programas que la enseñan.

### Programa completo Learn (antes Grado Learn y Temario)

El 19/12/2026 el responsable pidió que todo tema que ningún programa de Learn cubra completo se sume como lección nueva al programa propio de Learn, para que estudiando en un solo lugar se llegue a experto en IA, y aceptó cambiarle el nombre: **Grado Learn pasa a llamarse "Programa completo Learn"** (1.63.0), porque va a tener temas de todos los niveles, no solo de grado. Sale de 04. Universitario y va **primero y destacado** en el grupo "Estudiá en Learn los programas de". No cambia nada técnico: sigue siendo `data/temario.json`, la dirección `temario/`, las lecciones L- y los ids de curso `temario-a`, `temario-b` y `temario-c`, así que el avance guardado y las certificaciones siguen andando; en Certificación los cursos se llaman "Programa completo Learn, bloque A/B/C". La página de Universitario lo sigue mostrando como referencia al plan central, no como un grado oficial. Desde 2.0.0 contiene también los trayectos propios como recorridos prácticos de Learn.

### Universitario: el programa de Learn es Grado Learn (el antes llamado Temario) [histórico; ver arriba]

El responsable de Learn pidió (19/12/2026) que el Temario pase a Universitario como su programa de Learn, con el nombre "Grado Learn" (eligió entre "Universidad Learn" y "Grado Learn"; "Universidad" en el nombre puede traer problemas legales en Argentina). Por eso **en Universitario no hay un programa síntesis en `carreras.json` y el pp 173 queda sin usar**: Grado Learn es `data/temario.json`, con sus lecciones L-, la dirección `temario/` y los ids de curso `temario-a`, `temario-b` y `temario-c`, así no cambia ningún enlace, avance ni certificación. El menú lo muestra primero dentro de 04. Universitario y la página del escalón, arriba y destacado. Cada módulo de `temario.json` puede llevar `de` (ids de programas de Universitario de los que sale; `validar.py` lo controla) y se muestra como "Sale de: …". Los temas de las carreras de grado que Grado Learn no cubre se suman como módulos o lecciones L- nuevas, completas, siguiendo UPDATE.md.

## Materias de carreras largas: desarrollo propio + "Estudialo en Learn"

El responsable de Learn eligió el 19/12/2026 ("Desarrollo + lecciones de Learn") que en una carrera de grado, maestría o posgrado **no se escriba una lección nueva para cada materia que Learn ya enseña**. Decisión [0021](../decisiones/0021-materias-con-estudialo.md). Cada módulo de `modulos` de un programa va de una de estas dos formas:

1. **Con lección propia** (como hasta ahora): `leccion: "C-PPMM"`, completa (2.600 palabras o más). Es lo que se usa para lo que **Learn todavía no cubre** (por ejemplo robótica, ética o cognición).
2. **Con desarrollo propio + "Estudialo en Learn"**, para lo que Learn ya enseña en otras lecciones:
   - `titulo` y `temas` (los oficiales de la institución, como siempre).
   - `desarrollo`: texto en Markdown, escrito por Learn, **de 300 palabras o más**, con estas tres partes como títulos: `## ¿Qué es?`, `## Qué aprendés` (explica cada tema oficial; `validar.py` controla que los nombre todos) y `## Por qué importa para la IA`. Se puede sumar más (ejemplos, cómo se cursa). Didáctico, en voseo, nunca solo el título.
   - `estudialo`: lista de ids de lecciones **ya publicadas** de Learn que desarrollan la materia completa (L-, P-, E-, N- o C- de otro programa), en el orden en que conviene estudiarlas. Al menos una.
   - `area` (opcional): agrupa materias en la página del programa (por ejemplo "Matemática", "Programación", "Aprendizaje automático"). Las materias de una misma área van seguidas.
   - **Sin** `leccion`.

La página del programa muestra cada materia con su desarrollo (desplegable), sus temas y la lista "Estudialo en Learn". Una materia cuenta como estudiada cuando estudiaste todas sus lecciones de `estudialo`; Certificación y Progreso usan esas mismas lecciones. El examen final del programa ([certificacion.md](certificacion.md)) sigue siendo obligatorio.

## Cada tema con su lección (1.62.0)

Pedido del responsable (19/12/2026): en una materia con desarrollo + "Estudialo en Learn" tiene que verse el desarrollo y, debajo de cada tema oficial, la lección que lo desarrolla completo. Por eso:

- El desarrollo de la materia se muestra **abierto**.
- Cada materia lleva `temas_lecciones`, una lista paralela a `temas` con los ids de `estudialo` que desarrollan ese tema. La arma `python3 tools/cobertura_temas.py`, leyendo el texto de las lecciones (busca las siglas, los nombres y las palabras técnicas de cada tema y elige las menos lecciones que las nombran). **Corrélo cada vez que cambien `temas` o `estudialo`**; `validar.py` avisa si no coincide.
- La página muestra debajo de cada tema "Estudiar este tema completo: …" con el enlace a esa lección. Si ninguna lección lo desarrolla, lo dice, y el tema va a [docs/temas-sin-cubrir.md](../temas-sin-cubrir.md).
- **Regla del responsable:** todo tema que ninguna lección cubra completo se escribe como lección nueva del programa completo de Learn y se suma al `estudialo` de la materia.

## Pendiente

- 01 Doctorado: 12 programas (pp 38 a 49), hecho en 1.53.0. Se pueden sumar más con los mismos números libres del rango (no queda ninguno: 38–49 está completo; si hace falta, acordar otro rango).
- 04 Universitario: solo materias sueltas (Stanford, CMU, Berkeley); faltan carreras de grado y pregrado.
- 02 Maestrías: 15 programas (3 de antes y 12 nuevos, pp 50–61), hecho en 1.57.0. El Máster AI Engineering de LIDR usa el 62 (1.95.0) y el Máster en IA Generativa de EBIS el 63 (2.19.0); quedan libres 64–69. Síntesis Maestría Learn (pp 171) hecha en 1.72.0.
- 03 Posgrados: CMU más 6 posgrados en 1.58.0 (pp 71 a 76: Harvard Extension, Columbia, UW, ETH, NUS-ISS y FIUBA CEIA). Stanford (pp 70) entró en 1.66.0 con sus lecciones C-7015, C-7016, C-7017 y C-7021. ITBA (pp 77, Especialización en Ciencia de Datos) entró en 1.71.0; los exámenes de UW y Stanford en 1.70.1 y el Posgrado Learn (pp 172) en 1.72.0.
- "Estudiá en Learn" (ciclo básico común y carrera de Ciencia de Datos): hecho en 1.49.0, ver [escuela.md](escuela.md).

## Programa integral y trazabilidad (2.0.0)

- El recorrido principal lee los ids del temario, en el orden de sus bloques y materias, sin repetirlos. El tipo original de la lección no limita su pertenencia.
- Inicio prioriza el Programa Completo. En Temario se puede continuar la última lección no estudiada de un bloque, o la primera pendiente publicada. Anterior/siguiente y voz continua del programa central usan ese orden.
- El desplegable de aportes muestra por fuente el número de ids de lección vinculados al temario respecto de los ids asociados a sus planes (excluye síntesis para contar fuentes). Es un indicador de vinculación, no de equivalencia académica ni de la profundidad de revisión.
- Los enlaces de cada programa siguen abriendo directamente la lección única; si está en el temario, su ubicación curricular prevalece y se muestran programas de origen relacionados. El avance se guarda por id compartido; no cambia ninguna clave de almacenamiento ni id de examen.
- Pendiente curricular: revisar los aportes P- y E- fuera de los módulos del temario (al 25/12/2026, 61 P- y 23 E-). Los recorridos siguen accesibles; usar UPDATE.md §0 y el candado de revisión al integrar contenido. No declarar que se completó la integración hasta comprobarla.
- Prueba: `node tools/probar_programa_completo.js`.

## Registro

- 30/12/2026: 02. Maestrías suma el Máster en IA Generativa de EBIS Business Techschool (pp 63; libres 64–69) y 07. Cursos suma Siglo 21 (pp 208), Escuela de Posgrado de Salamanca (209) y doinGlobal (210); libres en Cursos: 211 a 299. Sus temas nuevos entran al Programa de Estudio como L-504 a L-510 (2.19.0).
- 29/12/2026: el módulo único del 28/12 se separa en D14 · Diseño Multimedial y Marketing Digital y D16 · Creatividad, Innovación e IA en los Negocios, que también recibe todo el ex D11 (2.16.0). 07. Cursos suma el posgrado de la UCEMA (pp 207); libres en Cursos: 208 a 299. Un programa nuevo de estos temas suma sus lecciones a la sección que corresponda de D14 o D16.
- 28/12/2026: las lecciones de los 28 programas de multimedia, publicidad, marketing, creatividad, innovación e IA para negocios (pp 129–139, 160–169 y 200–206) quedan en un solo módulo del Programa de Estudio, D14 · Diseño Multimedial, Marketing Digital y Creatividad e Innovación, en 16 secciones (2.15.0). Un programa nuevo de estos temas suma sus lecciones a la sección que corresponda de D14.
- 28/12/2026: 07. Cursos suma 10 cursos de creatividad, innovación e IA para negocios (2.14.0): IDEO U AI x Design Thinking (pp 167), HBS Online Design Thinking and Innovation (168), Imperial Creative Thinking Tools (169), Penn State Creativity, Innovation and Transformation (200), Palermo Innovación Empresarial (201), HBS Online AI Essentials for Business (202), MIT Sloan AI: Implications for Business Strategy (203), Wharton AI For Business (204), Esade La IA en los Negocios (205) y Palermo Planificación Estratégica con IA (206). Con 160–169 lleno, Cursos sigue en 200–299 y Terciario queda en 177–199. Sus 65 lecciones (C-167xx a C-206xx) van en `lecciones_fuera` de data/temario.json, a pedido del responsable, hasta unificar todo en un módulo de Diseño Multimedial y Marketing Digital.
- 28/12/2026: 07. Cursos suma los pp 131 a 135 y 161 a 166 (2.13.0): con la 2.9.0 y la 2.11.0 quedan los 17 cursos de multimedia, cine, publicidad, marketing y creatividad con IA que pidió el responsable, más la diplomatura de la UTN BA. Libres en Cursos: 167 a 169.
- 28/12/2026: 07. Cursos suma AI Filmmaking (pp 130), AI VFX (136), Deepfake Literacy (137), AI for Creative Work (138), Máster IEBS (139) y Carrera de AI Marketing de Coderhouse (160) (2.11.0). El rango 120–139 de Cursos queda completo (el 128 sin usar, porque sus órdenes 13801–13806 los usan lecciones L- de la revisión) y Cursos sigue en 160–169.
- 28/12/2026: 07. Cursos suma la Diplomatura en IA para Marketing Digital y Publicidad de la UTN BA (pp 129), 6 módulos con lección propia (C-12901 a C-12906) y examen final (2.9.0). El pp 128 quedó sin usar porque los órdenes 13801 a 13806 del índice ya los usan lecciones L- de la revisión.
- 25/12/2026: 2.0.0, reorganización del menú, portada y temario central; trayectos dentro de Universitario y trazabilidad de aportes. Decisión [0022](../decisiones/0022-programa-completo-central.md).

- 25/12/2026: 02 Maestrías suma el Máster AI Engineering de LIDR (pp 62): 17 materias con desarrollo + estudialo, 8 con lección propia (C-6203 a C-6208, C-6211, C-6214) para los temas que Learn no cubría (1.95.0).
- 24/12/2026: 06 Certificaciones suma Google Cloud Professional Data Engineer (pp 144), NVIDIA NCA-GENL (145), Databricks Generative AI Engineer Associate (146) y Databricks Machine Learning Associate (147); el Programa Learn de Certificaciones (pp 175) los suma en `de` (1.82.0).
- 24/12/2026: 05. Terciario suma el Curso de especialización en IA y Big Data de España (pp 179, Real Decreto 279/2021) y el Programa terciario Learn recopila cuatro programas (1.84.0).
- 24/12/2026: 05. Terciario suma la tecnicatura de Ciencia de Datos e IA de Salta (pp 178, Resolución 068/2024) y el Programa terciario Learn recopila tres programas (1.83.0).
- 24/12/2026: 05. Terciario suma la Tecnicatura Superior en Ciencia de Datos e IA de la Ciudad de Buenos Aires (pp 177, materias con desarrollo + estudialo) y el Programa terciario Learn pasa a recopilar dos programas (1.80.0).
- 21/12/2026: los 6 programas síntesis de Learn (pp 170, 171, 172, 174, 175 y 176) (1.72.0). ITBA Especialización en Ciencia de Datos en Posgrados (pp 77) (1.71.0). UPenn Robotics (pp 121) y Northwestern Modern Robotics (pp 122) en Cursos (1.70.0).

- 20/12/2026: 06 Certificaciones suma AWS AIF-C01 (pp 140), AWS MLA-C02 (141), Microsoft AI-901 (142) y Google Cloud Generative AI Leader (143) (1.64.0).
- 19/12/2026: Grado Learn pasa a llamarse Programa completo Learn y sube al principio del menú (1.63.0).

- 19/12/2026: 02 Maestrías con 12 programas nuevos (pp 50–61): MIT MBAn, Stanford MSCS IA, CMU MS ML, NUS MComp AI, NTU MSc AI, Berkeley MIDS, Cambridge MLMI, Tsinghua Advanced Computing, ETH MSc Data Science, Imperial MSc AI, UBA Explotación de Datos y Wharton MBA IA; cada bloque con lección propia (C-5001 a C-6104) y examen final (1.57.0).
- 19/12/2026: el Temario pasa a ser Grado Learn, el programa de Learn de Universitario (1.56.0).
- 19/12/2026: programa síntesis de Learn por escalón (`sintesis`, `de`, pp 170–176) (1.54.0).
- 19/12/2026: 01 Doctorado con 12 programas (pp 38–49): CMU, Stanford, MIT, Berkeley, ETH, Oxford AIMS, Tsinghua, Peking, NYU, Tokio, Kioto y UBA; 5 lecciones nuevas de investigación (C-3804, C-3805, C-3806, C-4003, C-4302) que usan como "Estudialo" los demás (1.53.0).
- 19/12/2026: campo `lineas` (líneas de investigación) en ficha y página del programa (1.48.0).
- 19/12/2026: materias con `desarrollo` + `estudialo` + `area` (1.47.0), por elección del responsable.
- 19/12/2026: campo `pp` (número de programa fijo, por rangos de escalón) y campo `admision` con su fila en la etiqueta (1.46.1).
- 19/12/2026: hecha la estructura (1.46.0): menú por grupos, 7 escalones con carpeta, submenú y ficha con etiqueta común.

## Navegación vigente desde 2.6.0

El Programa Unificado de IA organiza las lecciones por tema en cinco áreas numeradas. Los programas de origen permiten consultar otras agrupaciones. AI Engineer y Ciencia de Datos son planes de Learn visibles en Universitario, sin atribuirlos a una universidad. Trayectos Learn y Ciclo Básico salen del menú principal. Sus enlaces previos siguen disponibles. El buscador del programa reconoce los nombres de los planes y del Ciclo Básico.


### 2.8.4 · 27/12/2026

Los accesos de origen se alinean por columnas según el ancho de la tarjeta. Ver [decisión 0027](../decisiones/0027-grilla-origenes.md).
