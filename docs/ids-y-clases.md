# Ids y clases de Learn

**Estado:** hecha · 25/12/2026 (1.92.0) · pedido del responsable de Learn: poder señalar con exactitud qué grupo o elemento corregir.

Cada parte de la web tiene un nombre para decir "cambiá esto": un **id** (único en la página, se escribe con `#`) o una **clase** (se repite en todos los elementos iguales, se escribe con `.`). Para señalar algo alcanza con copiar el nombre, por ejemplo `#ficha-cmu-phd-machine-learning .ficha-btn-oficial`.

## Cómo ver el nombre de cualquier cosa (modo ids)

Agregá `?ids` al final de la dirección de cualquier página, por ejemplo:

- https://genartificial0001.github.io/Learn/doctorado/?ids
- https://genartificial0001.github.io/Learn/leccion/?id=L-001&ids

Al pasar el mouse (o tocar, en el celular) cada elemento se marca con un borde celeste punteado y un cartelito muestra su id y sus clases. Con un clic en algo que no es enlace ni botón se copia el nombre; en un enlace o botón, Alt+clic o Mayús+clic lo copia sin abrirlo. Queda prendido mientras navegás por Learn en esa pestaña; `?ids=0` (o "Apagar" en la barrita de abajo) lo apaga. No cambia nada más de la página. Lo hace `assets/js/marcas.js`.

## Esquema de nombres

- En español, minúsculas, palabras separadas con guion, sin tildes: `ficha-btn-oficial`.
- **Id = `<zona>-<parte>`**: la zona es la página o el grupo (`escalon`, `programa`, `leccion`, `menu`, `ficha-…`) y la parte, qué es (`titulo`, `botones`, `navegacion`…).
- **Cosas que se repiten** (fichas, módulos, bloques, novedades) llevan una clase común (`ficha`, `prog-mod`, `bloque-l`, `noticia`) y un id con su clave o su número: `ficha-<id del programa>`, `modulo-3`, `bloque-5`, `noticia-<id>`.
- Las clases que ya existían (`card`, `btn`, `esc-ficha`, `m-esc`…) se dejaron: el CSS y el JS las usan. Las nuevas se sumaron al lado.
- **Nombres automáticos.** Lo que no tiene nombre fijo en el código lo recibe al dibujarse la página: `<sección>-<tipo>-<n>`. La sección es el id fijo más cercano que lo contiene o, si no hay, el título (h2) bajo el que está pasado a guiones (antes del primer título, `cabecera`); el tipo es `tarjeta`, `boton`, `enlace-boton`, `titulo`, `lista`, `tabla`, `datos`, `desplegable`, `grafico`, `campo`, `selector`, `grilla`, `botones`, `seccion`, `articulo`, `navegacion` o `figura`; n es el orden. Ejemplo: en Progreso, la segunda tarjeta bajo "Tu avance por curso" es `#tu-avance-por-curso-tarjeta-2`. Llevan `data-id-auto` y el modo ids dice "(automático)": dependen del título y del orden, así que pueden cambiar si cambia el contenido. Para encontrarlos en el código, buscá en `assets/js/app.js` el texto de ese título.

## En todas las páginas

| Nombre | Qué es |
|---|---|
| `#barra-superior` | La barra de arriba (clase `topbar`) |
| `#btn-menu` | El botón ☰ del menú |
| `#marca-learn`, `#marca-logo` | "IA Learn" (enlace al inicio) y el cuadrito "IA" |
| `#btn-tema` | El botón de modo claro u oscuro |
| `#sidecar`, `#menu` | El menú lateral y su lista |
| `#app` | El contenido de la página. Su atributo `data-vista` dice qué página es (`inicio`, `doctorado`, `programa`, `leccion`…) |
| `#pie` | El pie de página (`#ultima-act`, `#version-web`, `#empresa-web` adentro) |
| `#barra-curso` | La barra de avance de abajo (`#barra-curso-texto`, `#barra-curso-pista`, `#barra-curso-ahorro`) |
| `.asis-boton`, `#asistente-panel` | El botón y la ventana del asistente "Preguntale a Learn" |

### Menú

| Nombre | Qué es |
|---|---|
| `#menu-inicio` | Inicio |
| `#menu-cat-learn` / `#menu-programa-de-estudio` | La categoría Programa Completo Learn (el desplegable / su enlace) |
| `#menu-continuar-learn` | Continuar estudiando el programa central |
| `#menu-grupo-universidades` | Rótulo de las fuentes externas en Universitario |
| `#menu-grupo-programas-que-reune` | El rótulo "Programas que alimentan Learn" |
| `#menu-esc-<escalón>` | Cada escalón: `#menu-esc-doctorado`, `-maestrias`, `-posgrados`, `-universitario`, `-terciario`, `-certificaciones`, `-cursos` (clase `m-esc`) |
| `#menu-<escalón>-ver-todo` | "Ver todo …" de cada escalón, por ejemplo `#menu-doctorado-ver-todo` |
| `#menu-prog-<id del programa>` | Cada programa dentro de un escalón, por ejemplo `#menu-prog-learn-doctorado` (los de Learn con clase `m-learn`) |
| `#menu-cat-empresas` / `#menu-programa-de-empresas` / `#menu-lista-empresas` | Programa de Empresas; cada ruta es `#menu-ruta-<id>`, por ejemplo `#menu-ruta-claude` |
| `#menu-cat-carreras-univ` / `#menu-carreras-universitarias` | Trayectos Learn, dentro de Universitario; adentro `#menu-ciclo-basico`, `#menu-carrera-ai-engineer`, `#menu-ciencia-de-datos` |
| `#menu-titulo-al-dia`, `#menu-titulo-mi-avance`, `#menu-titulo-learn` | Los rótulos de grupo (clase `m-titulo`) |
| `#menu-novedades`, `#menu-diccionario`, `#menu-fuentes`, `#menu-progreso`, `#menu-certificacion`, `#menu-acerca` | Los demás enlaces |
| `.m-pc` | El porcentaje estudiado al lado de cada ítem |

## Programa Completo Learn (temario/)

| Nombre | Qué es |
|---|---|
| `#temario-acciones` / `#programa-completo-continuar` | Acciones de estudio y acceso a la siguiente lección |
| `#temario-avance-integral` | Total estudiado y publicado en el recorrido principal |
| `#temario-fuentes-programas` / `.fuente-programa` | Desplegable y fichas de programas que aportan al temario |
| `#escalon-trayectos-learn` | Trayectos propios, dentro de Universitario |
| `#programa-conexion-learn` | Enlace al programa central desde un programa de origen |
| `#leccion-origen` | Procedencia de una lección |
| `#temario-ensenan-ayuda` | La explicación de "También se enseña en" arriba del temario |
| `.lista-ensenan` / `.ensenan-prog` | Debajo de cada lección del temario: "También se enseña en" con institución y programa (cada uno es un `.ensenan-prog`) |

## Un escalón (doctorado/, maestrias/, … cursos/)

| Nombre | Qué es |
|---|---|
| `#escalon-migas`, `#escalon-titulo`, `#escalon-subtitulo` | El camino de arriba, el título ("01. Doctorado") y la aclaración |
| `#escalon-explicacion` | La tarjeta que explica el escalón |
| `#escalon-programas-titulo`, `#escalon-programas-ayuda` | "Los 13 programas de este escalón" y el párrafo de abajo |
| `#escalon-fichas` | La grilla de fichas (clases `esc-fichas fichas`) |
| `#ficha-<id del programa>` | Una ficha, por ejemplo `#ficha-learn-doctorado` o `#ficha-cmu-phd-machine-learning`. Clases `ficha` (todas) y `ficha-learn` (las de los programas propios de Learn). Atributo `data-programa` con el id |
| `#ficha-programa-de-estudio` | En Universitario, la ficha del Programa de Estudio Learn |
| `.ficha-institucion` | La línea de arriba (institución, o "Programa de Learn · Recopila …") |
| `.ficha-nombre` | El nombre del programa |
| `.ficha-etiqueta` | La lista de datos. Cada fila es `.ficha-fila` y además `.ficha-fila-duracion`, `-modalidad`, `-que-da`, `-admision`, `-pais`, `-precio`, `-nivel` (y `-sale-de` en la del Programa de Estudio); el rótulo es `.ficha-dato` y el valor `.ficha-valor` |
| `.ficha-lineas` | El desplegable "Líneas de investigación" |
| `.ficha-pie` | El pie de la ficha: queda pegado abajo, alineado entre las fichas de la misma fila |
| `.ficha-modulos` | "N módulos · todas las lecciones listas" |
| `.ficha-botones` | La fila de botones |
| `.ficha-btn-estudiar` / `#ficha-<id>-estudiar` | El botón "Estudialo en Learn" |
| `.ficha-btn-oficial` / `#ficha-<id>-oficial` | El botón "Página oficial" (solo en los programas de otras instituciones) |
| `#escalon-navegacion`, `#escalon-anterior`, `#escalon-siguiente` | Los botones para ir al escalón de antes y al de después |

Ejemplo: el precio de la ficha de CMU es `#ficha-cmu-phd-machine-learning .ficha-fila-precio`; todos los botones "Página oficial" son `.ficha-btn-oficial`.

## Un programa (programa/?id=…)

| Nombre | Qué es |
|---|---|
| `#programa-migas`, `#programa-titulo`, `#programa-institucion` | Camino de arriba, nombre e institución |
| `#programa-datos` | Los datos sueltos (país, modalidad, duración…) |
| `#programa-nota`, `#programa-que-da`, `#programa-admision` | La nota, "Qué da" y "Admisión" |
| `#programa-lineas` | La tarjeta de líneas de investigación |
| `#programa-botones` | Continuar, Empezar, Escuchar y "Programa oficial" (`#programa-oficial`, que no aparece en los programas propios de Learn) |
| `#programa-numeros` | Las tres tarjetas con números |
| `#programa-modulos-titulo`, `#programa-modulos-ayuda`, `#programa-modulos` | "Los módulos", su explicación y la lista |
| `#modulo-<n>` | Cada módulo o materia, en orden: `#modulo-1`, `#modulo-2`… (clase `prog-mod`); su botón de estudiar es `.pm-btn-estudiar` |
| `#programa-repasar`, `#programa-revisado` | Los enlaces para repasar y la fecha de revisión |

## Una lección (leccion/?id=…)

| Nombre | Qué es |
|---|---|
| `#leccion` | Toda la lección |
| `#leccion-cabecera` | La parte de arriba: `#leccion-migas`, `#leccion-titulo`, `#leccion-subtitulo`, `#leccion-datos` (los chips) y `#leccion-escuchar` |
| `#leccion-ensenan` | "También se enseña en": `#leccion-ensenan-lista` (cada programa es un `.ensenan-item` con `.ensenan-inst`, `.ensenan-prog` y `.ensenan-materias`, donde van `.ensenan-materia` y `.ensenan-tema`) y `#leccion-ensenan-mas` ("Ver N programas más") |
| `#leccion-objetivos` | "Al terminar vas a poder" |
| `#bloques-l` | Los bloques del contenido. Cada uno es `#bloque-<n>` en orden, con la clase `bloque-l` y la de su tipo (`texto`, `idea`, `analogia`, `diagrama`, `grafico`, `formula`, `codigo`, `tabla`, `pasos`, `ejercicio`, `prompt`, `sesion`, `interactivo`) |
| `#leccion-resumen`, `#leccion-glosario`, `#quiz`, `#leccion-videos`, `#leccion-fuentes` | En resumen, glosario, cuestionario, videos y fuentes |
| `#leccion-marcar-fila`, `#marcar` | El botón "Marcar como estudiada" |
| `#leccion-navegacion`, `#leccion-anterior`, `#leccion-siguiente` | Lección anterior y siguiente |

## Otras páginas

| Nombre | Qué es |
|---|---|
| `#inicio-portada` | La portada del inicio (clase `hero`); `#ultimas` son las últimas novedades |
| `#temario-bloque-<letra>` | Cada bloque del Programa de Estudio Learn (`#temario-bloque-a`…); cada módulo es `#mod-<id>` (por ejemplo `#mod-M01`) |
| `#ruta-<id>` | Cada ruta del Programa de Empresas (`#ruta-claude`…) |
| `#noticia-<id>` | Cada novedad (clase `noticia`); `#lista-noticias`, `#filtros`, `#charlas-n`, `#archivo-noticias` en Novedades |
| `#carga-novedades` | Cartel de carga de Novedades (clase `carga-fondo`): `.carga-cartel`, `.carga-titulo`, `.carga-barra` con `.carga-relleno`, `.carga-pct` y `.carga-detalle` (2.24.0) |
| `.n-imagen` | Imagen de cada novedad, con su crédito (`.n-sin-imagen` cuando la fuente no tiene imagen; `.contener` para logos; `.no-cargo` si no cargó) |
| `.n-compartir` | Botones para compartir cada novedad: `.btn-compartir-li` (Compartir, con el logo de LinkedIn `.ico-li`) y `.btn-copiar-n` (Copiar enlace) |
| `#n-aviso-copiado` (`.n-aviso`) | Aviso breve abajo de la pantalla al tocar Compartir en el celular: "Texto copiado: pegalo en LinkedIn"; se cierra solo |
| `#buscar`, `#filtro`, `#buscar-p`, `#filtro-nivel`, `#filtro-estado` | Buscadores y filtros del temario y del Programa de Empresas |

Lo demás (Progreso, Diccionario, Fuentes, Acerca, Certificación, Carreras) usa los nombres automáticos de arriba: abrí la página con `?ids` para verlos.

## Al sumar algo nuevo a la web

Ponele id o clase con este esquema a cada grupo nuevo y sumalo a esta lista. No cambies un id o una clase que ya usen el CSS o el JS sin cambiarlos en los dos lados.

## Registro

- 25/12/2026 (1.92.0): primera versión, con el modo ids y los nombres automáticos. Pedido del responsable de Learn.

### Estudio · 2.5.0
- Cabecera y diálogo de búsqueda: `#buscar-global`, `#busqueda-learn`, `#busqueda-lista`, `#asis-boton` y `#asis-panel`.
- Portada: `.inicio-texto`, `.inicio-marca`, `.inicio-pie`, `.inicio-areas`, `.inicio-actualidad` y `.inicio-avance`.
- Programa: `#temario-filtros`, `#temario-saltos`, `#temario-resultados` y `#temario-opciones`.

## Navegación vigente desde 2.6.0

Menú `#menu-plan`, `#menu-mapa`, `#menu-origen`. Mapa `#temario-mapa`, `.mapa-modulos`. Fuentes `#inicio-origenes`. Planes `#universitario-planes`.

## 2.7.0

Se retiran #menu-plan, #menu-mapa y #menu-origen. Se agregan #btn-estilo, #estilo-aviso, #btn-proyectar, #abrir-aventura y #orbita.

## 2.8.0

Se retiran #abrir-aventura, #orbita y #temario-saltos. .area-learn, .tema-directo, .rp-inicio, #diploma-integral y #modelo identifican las nuevas vistas.


### Certificación 2.8.3

La clase .cert-estilo identifica el selector de color del certificado y #modelo contiene la muestra integral.
