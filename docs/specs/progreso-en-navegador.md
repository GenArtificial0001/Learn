# Progreso en el navegador: avance por curso, "Continuar donde quedaste" y ahorro desglosado

- **Estado:** Hecha · publicada en la 1.38.0 y probada en el sitio publicado (1.38.1)
- **Desde:** 17/12/2026 · **Última revisión:** 17/12/2026
- **Decisión:** [0015](../decisiones/0015-progreso-en-el-navegador.md)
- **Relacionadas:** [contador-ahorro.md](contador-ahorro.md) (el total no cambia), [certificacion.md](certificacion.md) (la lista de cursos), [cuentas-y-base-de-datos.md](cuentas-y-base-de-datos.md) (lo que viene después)

## Qué pidió el responsable

"Podemos generar una base de datos en el navegador para memorizar también El Progreso individual de cada curso y recordar dónde quedó para que no haga el curso de cero cada vez que entra a la página. Y además ver el ahorro por dividido por cada curso o carrera y demás tomado pero también El Progreso final".

## Qué hace

- **Avance de cada curso.** Los cursos son los mismos de la Certificación (`cursosCertificables()` en app.js, `tools/cursos.py`): los bloques A, B y C del temario, la Carrera, Aprendé a usar y cada programa de Carreras. Se ve:
  - en **Progreso**, tarjeta "Tu avance por curso": una tabla con los cursos de Learn y el **progreso final**, y otra con los programas que empezaste;
  - en la página de cada curso: cada bloque del **Temario**, **Aprendé a usar**, la sección "La carrera, lección por lección" de **Carreras**, la página de cada **programa** y la de cada curso en **Certificación**. Las tarjetas de los programas en Carreras dicen el avance si ya empezaste.
  - Texto: "Tu avance: 13% · 1 de 8 módulos estudiados · Ahorro en este programa: $31.213 de $240.100", con una barra.
- **Cómo se cuenta.** Con las lecciones marcadas como estudiadas (`learn.estudiadas`), igual que la barra de abajo. En los cursos de Learn: lecciones estudiadas de las lecciones del curso. En los programas: módulos con su lección estudiada de los módulos del programa, incluidos los que todavía no tienen lección publicada (así un programa incompleto no llega al 100 %). El porcentaje usa el mismo redondeo que el contador (`pctRedondo()`).
- **Continuar donde quedaste.**
  - En la **portada**, una tarjeta con la última lección que abriste (de cualquier curso, también del bloque N), su curso, hasta dónde la leíste y tu avance en ese curso. Abajo, hasta 3 cursos más que empezaste.
  - En cada **curso**, un botón "Continuar donde quedaste" que abre la última lección que abriste de ese curso. El botón que ya había ("Empezar…", "Seguir con el módulo…") queda al lado, como secundario.
  - Si esa lección dejó de estar publicada, no se ofrece.
- **Volver a la posición dentro de la lección.** Al abrir una lección, la página baja hasta donde la dejaste. No lo hace si la lección ya está marcada como estudiada (se abre arriba, para repasarla), si habías bajado menos de 120 píxeles, ni cuando la voz está por leer o está leyendo esa lección (ahí manda la voz). Si la ventana tiene el mismo ancho que cuando la dejaste, se usan los píxeles; si no, la fracción de la página. Se reintenta a los 0,35, 1 y 2 segundos porque los gráficos y diagramas agrandan la página; si te movés vos, deja de hacerlo.
- **Volver dentro de la pestaña** sigue como antes: `sessionStorage` → `learn.posiciones` guarda la posición y los grupos abiertos de cada paso del historial. Si hay posición del historial (atrás, adelante o recargar), se usa esa; si no, la de la lección.
- **Borrar mi avance** (página Progreso) borra `learn.estudiadas`, `learn.quiz` y `learn.avance`. Como antes, no borra los exámenes ni las Certificaciones generadas.
- **Código:** `assets/js/avance.js` (lógica sin DOM: guardar, migrar, calcular; se prueba con `node tools/probar_avance.js`) y `assets/js/app.js` (bloque "avance por curso", `tarjetaContinuar`, `tarjetaPorCurso`, `guardarLectura`, `restaurarLectura` y las vistas).

## Claves y formato de datos

Todo en `localStorage`, en este navegador. Sin cuentas y sin enviar nada a ningún servidor.

| Clave | Formato | Cambió |
|---|---|---|
| `learn.estudiadas` | `{"L-001": "2026-12-14", …}` | No |
| `learn.quiz` | `{"L-001": {aciertos, total, fecha}, …}` | No |
| `learn.examenes` | `{"<curso>:<módulo>": {aciertos, total, fecha, aprobado, nota}, "<curso>:final": {…}}` | No |
| `learn.certificados` | `{"<curso>": {codigo, nombre, fecha, nota}}` | No |
| `learn.tema`, `learn.voz`, `learn.menu` | configuración de la web | No |
| `learn.posiciones` (sessionStorage) | `{"<clave del historial>": {y, det}}`, hasta 80 | No |
| **`learn.avance`** (nueva) | ver abajo | Nueva |

```json
{
  "v": 1,
  "ultima":   { "id": "L-012", "t": 1766000000000 },
  "cursos":   { "temario-a": { "id": "L-012", "t": 1766000000000 }, "coderhouse-ai-engineering": { "id": "C-0102", "t": 1765990000000 } },
  "lecturas": { "L-012": { "y": 1834, "p": 0.432, "w": 390, "t": 1766000000000 } }
}
```

- `v`: versión del formato. `t`: milisegundos (`Date.now()`). `y`: píxeles bajados. `p`: fracción de la página (0 a 1, tres decimales). `w`: ancho de la ventana.
- `cursos` usa los ids de curso de la Certificación. Hay como mucho uno por curso (38 hoy).
- `lecturas` guarda las últimas **60** lecciones (`MAX_LECTURAS`); al pasar ese número se borran las más viejas. Si el navegador no tiene lugar, se deja en 10 y se prueba otra vez.
- Si el contenido está roto, se lee como vacío. Los campos que no se entienden se descartan y los de más se conservan (para una versión futura).
- **Tamaño:** unos 4 KB con las 60 lecturas. Por eso alcanza `localStorage` (unos 5 MB por sitio) y no hace falta IndexedDB.

## Migración

- Ninguna clave vieja cambia de nombre ni de formato, y nada se borra. El avance por curso y el ahorro desglosado se calculan con `learn.estudiadas`.
- `learn.avance` es nueva. La primera vez que alguien con lecciones estudiadas abre la web con esta versión, se arma sola: en cada curso se toma la última lección que marcó (por fecha y, el mismo día, la que va más adelante en el curso) y "Continuar" apunta a la siguiente publicada sin estudiar de ese curso (o a esa misma si no queda ninguna). La última en general es la del curso con la fecha más nueva. No hay posiciones de lectura viejas que pasar.
- `learn.posiciones` (sessionStorage) no se puede migrar: guarda claves del historial de la pestaña, no qué lección era. Sigue igual, para Volver.
- Si no hay nada estudiado, no se escribe nada hasta que se abre la primera lección.

## Cómo se calcula el ahorro por curso

El total no cambia ([contador-ahorro.md](contador-ahorro.md)): **Dinero ahorrado = neto × % redondeado**, con neto = máx(0, suma de precios en pesos, estimados incluidos − precio de Learn) y el % de la barra (lecciones estudiadas del temario A, B y C, la Carrera y Aprendé a usar).

1. **Cursos de Learn** (bloques A, B y C del temario, Carrera, Aprendé a usar). No tienen precio propio: el contador ya los compara, juntos, con todos los programas. Por eso **el total se reparte entre ellos según las lecciones estudiadas de cada uno**: la parte de un curso es total × (sus lecciones estudiadas / todas las estudiadas). Se reparte en pesos enteros con el método del mayor resto, así **la suma de las partes da exactamente el total** de la barra. La fila "Progreso final" de la tabla es la barra de abajo: mismo %, mismas lecciones y mismo dinero.
2. **Programas de Carreras.** Cada uno vale su precio en pesos (los dólares con la cotización de `carreras.json`) por neto / suma de precios, que resta a cada programa la parte proporcional del precio de Learn (hoy 0, así que vale su precio). Su ahorro es ese valor × su % redondeado. Ejemplo: Coderhouse, AI Engineering, $240.100, 1 de 8 módulos = 12,5 % → 13 % → $31.213.
   - Programas con **precio estimado**: no se muestra su monto uno por uno (decisión [0012](../decisiones/0012-precios-estimados.md)). Su ahorro va en una fila "Programas con precio estimado", como en la tabla de precios. En su página dice que su ahorro entra en el total con un precio estimado. Límite: si empezaste un solo programa estimado, esa fila muestra la parte de ese estimado. Queda para que lo confirme el responsable de Learn.
   - Programas **gratis** o **sin precio**: avance sí, ahorro 0 ("Es gratis", "Sin precio publicado").
3. **Por qué los programas no suman al total.** Son dos cuentas distintas. El contador mide cuánto avanzaste en el curso propio de Learn contra el precio de todos los programas juntos; la tabla de programas mide cuánto estudiaste de cada programa contra el precio de ese programa. Las lecciones C- de los programas no entran en la barra de abajo (nunca entraron). La página lo dice debajo de la tabla: "Es otra cuenta, aparte del Dinero ahorrado… No se suma al total de arriba".

## Criterios de aceptación

Verificables con `node tools/probar_avance.js` (extrae las funciones reales de app.js y las corre con datos de `data/`, sin navegador ni paquetes) o a mano en el navegador:

1. Con cualquier conjunto de lecciones estudiadas, la fila "Progreso final" muestra el mismo %, las mismas lecciones y el mismo dinero que la barra de abajo. *(Probado con node en 2.000 casos al azar.)*
2. La suma de "Dinero ahorrado" de los cursos de Learn es igual al total, al peso. *(Node, 2.000 casos.)*
3. El ahorro de un programa con precio publicado es round(precio en pesos × neto / suma × % redondeado / 100). Con todo estudiado, el total es el neto y los programas completos suman su valor. Con un precio de Learn mayor a 0, el valor de todos los programas suma el neto. *(Node.)*
4. Con `learn.estudiadas` viejo y sin `learn.avance`, al entrar aparece "Continuar donde quedaste" en la portada y en cada curso empezado, y ninguna clave vieja cambia. *(Node: claves viejas idénticas byte a byte; "Continuar" apunta a la siguiente sin estudiar.)*
5. Al abrir una lección se guarda como última en general y en su curso; al bajar se guarda la posición; con más de 60 lecciones quedan las 60 más nuevas. *(Node para la lógica; falta el navegador para el desplazamiento.)*
6. Cerrar el navegador, volver a entrar y abrir esa lección: la página baja a donde estaba. Si la lección está marcada como estudiada, abre arriba. *(Falta navegador.)*
7. "Borrar mi avance en este navegador" borra también `learn.avance`. *(Revisión de código; falta navegador.)*
8. Un programa con precio estimado no muestra su monto en su página ni en su fila. *(Node, sobre el HTML.)*
9. `python3 tools/validar.py` termina en "OK: datos válidos".

## Pendiente

- Probarla en un navegador real (en el entorno de esta tanda no había ninguno): portada, Temario, Aprendé a usar, Carreras, un programa, una lección (volver a la posición después de cerrar), Progreso y el botón Borrar, en modo claro y oscuro y en el celular.
- Que el responsable de Learn confirme la fila de programas con precio estimado (ver arriba).
- Cuando haya cuentas, pasar `learn.avance` a la base de datos junto con lo demás ([cuentas-y-base-de-datos.md](cuentas-y-base-de-datos.md)).

## Registro de estado

- 17/12/2026: pedido del responsable de Learn. Spec escrita, código en `assets/js/avance.js` y `assets/js/app.js`, pruebas con node. Sin publicar.
- 17/12/2026 09:44: publicada en la 1.38.0.
- 17/12/2026 09:45: probada en el sitio publicado, en un navegador en la nube (Chromium, sin datos previos): sin historial la portada no muestra la tarjeta; al abrir C-3302 y marcarla, la portada muestra "Continuar donde quedaste" con la lección, el programa y "11% (1 de 9 módulos)"; Progreso muestra la fila del programa con $21.712 de $197.384 (US$119,99 × 1.645, por el 11 % redondeado) y "Todos los programas 1 de 274". Modo claro y oscuro bien. A 500 px de ancho las tablas cortaban los montos y la barra de abajo tapaba el ahorro: arreglado en la 1.38.1. No se probó en un celular real ni en Safari.
