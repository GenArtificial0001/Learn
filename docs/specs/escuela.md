# Estudiá en Learn: ciclo básico común y carrera de Ciencia de Datos

- **Estado:** Hecha (1.49.0)
- **Última revisión:** 25/12/2026
- **Decisiones:** [0020](../decisiones/0020-menu-por-escalones.md), [0021](../decisiones/0021-materias-con-estudialo.md)

## Qué es

Desde 2.0.0 el grupo "Trayectos Learn" dentro de 04. Universitario reúne los recorridos de formación propios de Learn (no titulaciones universitarias oficiales): **Ciclo básico común** (`ciclo-basico/`), **Carrera de AI Engineer** (`carreras/`) y **Carrera de Ciencia de Datos** (`ciencia-de-datos/`). Se acordó con el responsable de Learn el 18/12/2026 (ciclo básico con matemática, estadística y Python; carreras de IA y de Ciencia de Datos).

## Datos

`data/escuela.json`: `titulo`, `frase` y `carreras` (en este orden: `ciclo-basico`, `ciencia-de-datos`). Cada carrera tiene `md` (presentación desarrollada) y `modulos`, que son **materias con desarrollo propio + "Estudialo en Learn"**, con el mismo formato y las mismas reglas que en [escalones.md](escalones.md): `titulo`, `area`, `temas`, `desarrollo` (300 palabras o más, con "¿Qué es?", "Qué aprendés", "Por qué importa para la IA") y `estudialo` (lecciones publicadas). `validar.py` (función `validar_escuela`) lo controla.

- Ciclo básico común: 7 materias (Matemática: probabilidad y estadística, álgebra lineal, análisis matemático, lógica y matemática discreta; Programación: Python, algoritmos y estructuras de datos, bases de datos y SQL).
- Carrera de Ciencia de Datos: 12 materias en 5 áreas (Análisis de datos, Ingeniería de datos, Machine learning, Deep learning y NLP, Proyecto), armadas con las lecciones de la Carrera de Data Scientist de Coderhouse (C-36xx) y del Temario.

La página la dibuja `vistaEscuela` en `app.js`. El avance cuenta las lecciones de `estudialo` que marcaste como estudiadas. Estas dos carreras todavía no son cursos certificables aparte: sus lecciones ya cuentan en los cursos donde están (Temario y programas).

## Pendiente

- Decidir si estas carreras tienen examen final y Certificación propios.
- El nombre de la escuela propia de Learn (se propusieron "Escuela de IA Learn" y "Academia Learn") no está decidido.

## Registro

- 25/12/2026: 2.0.0, se reubican bajo Universitario como vistas del Programa Completo, sin modificar datos ni identificadores.

- 19/12/2026: hecha (1.49.0).

### Navegación de estudio · 26/12/2026 · 2.5.0 implementada
La portada enlaza los cuatro recorridos y cuenta las lecciones estudiadas de cada bloque con los mismos ids de progreso. La barra inferior mide el total global. La lupa y Ctrl/Cmd + K abren un diálogo de búsqueda por sección, lección o programa. Enter abre el primer resultado y Escape cierra el diálogo. El temario abre inicialmente un módulo, respeta enlaces directos y recupera el estado de apertura al borrar los filtros. La animación se detiene al navegar o salir de pantalla.
En pantallas angostas, las acciones de inicio y temario se apilan con el mismo ancho y un alto mínimo de 48 px.

## Navegación vigente desde 2.6.0

El Programa Unificado de IA organiza las lecciones por tema en cinco áreas numeradas. Los programas de origen permiten consultar otras agrupaciones. AI Engineer y Ciencia de Datos son planes de Learn visibles en Universitario, sin atribuirlos a una universidad. Trayectos Learn y Ciclo Básico salen del menú principal. Sus enlaces previos siguen disponibles. El buscador del programa reconoce los nombres de los planes y del Ciclo Básico.
