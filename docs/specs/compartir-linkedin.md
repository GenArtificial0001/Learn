# Compartir cada novedad en LinkedIn

**Estado:** hecha · 2.23.4 (31/12/2026): en el celular abre LinkedIn con el post corto de la 2.22 (título, primera oración, fuente, lema, final y enlace a Novedades); en la computadora, la novedad completa

## Qué es

Pedido del responsable de Learn (30/12/2026): "Podemos poner un botón después de cada novedad como para insertar el post en LinkedIn de cualquier novedad que quiera hacer conocer al mundo de LinkedIn? Tenemos alguna API de LinkedIn con la que podamos hacer esto?"

Debajo de cada novedad (en Novedades, en el Archivo y en las últimas novedades de la portada) hay dos botones:

- **Compartir en LinkedIn**: abre LinkedIn en otra pestaña con la novedad ya cargada como vista previa (título, resumen e imagen). Quien comparte escribe su texto y publica desde su propia cuenta.
- **Copiar enlace**: copia la dirección propia de la novedad, para pegarla en LinkedIn, en un mensaje o donde sea.

## Por qué sin API

LinkedIn tiene una API para publicar (Share on LinkedIn / Posts API), pero pide una app registrada en LinkedIn, inicio de sesión OAuth de cada persona y un servidor que guarde los permisos y las claves. Learn es una web estática en GitHub Pages, sin servidor, y el repositorio es público (AGENTS.md: nada de claves). Por eso se usa el **enlace público para compartir** de LinkedIn, que no necesita API, claves ni cuentas extra:

```
https://www.linkedin.com/sharing/share-offsite/?url=<dirección de la novedad, codificada>
```

LinkedIn ya no acepta texto precargado en ese enlace (solo la dirección): el texto del post lo escribe quien publica. Decisión: [0028](../decisiones/0028-compartir-sin-api.md).

## La dirección de cada novedad

LinkedIn no ejecuta JavaScript: para armar la vista previa lee las etiquetas Open Graph del HTML. Como Learn arma las novedades con JavaScript, cada novedad tiene además su **página para compartir**:

- `novedades/<id>/index.html` → `https://genartificial0001.github.io/Learn/novedades/<id>/`
- Lleva `og:title` (título de la novedad), `og:description` (el resumen, cortado a unos 200 caracteres), `og:image` (la imagen de la novedad, la de la publicación original; ver [imagen-noticias.md](imagen-noticias.md)), `og:url`, `og:type` `article` y las mismas etiquetas para X/Twitter.
- Si la novedad no tiene imagen propia (`sin_imagen`), usa `assets/img/compartir-learn.png` (1200×627, negro y rojo neón, con el lema "Inteligencia Artesanal para Dominar la Era Artificial").
- Quien abre esa dirección en el navegador pasa enseguida a `novedades/#noticia-<id>`: la web baja hasta esa novedad y la resalta con borde rojo neón (`irANoticiaDelEnlace()` en app.js, que se llama después de que la navegación ubica la página, para que no la vuelva arriba). Si la novedad ya está en el Archivo, lo abre primero.

Las páginas las arma **`tools/compartir_novedades.py`** a partir de `data/noticias.json` y `data/noticias-archivo.json`. No se editan a mano. `tools/validar.py` (función `validar_compartir`) da error si falta la página de alguna novedad, si quedó vieja o si un id tiene caracteres que no sirven para una dirección (solo letras, números y guiones).

## Cómo se muestra

- `compartirNoticia()` y `urlCompartirNoticia()` en `assets/js/app.js`, dentro de `tarjetaNoticia()`; la dirección sale de `Rutas.raiz`.
- Estilos en `assets/css/style.css`: `.n-compartir`, `.btn-compartir-li` (rojo neón lleno, con brillo), `.btn-copiar-n` (borde rojo neón) y `.n-destacada` (la novedad a la que se llegó por un enlace).
- La voz del navegador no lee los botones (`.no-voz`).

## Actualización diaria

Después de sumar novedades, correr `python3 tools/compartir_novedades.py` y subir también la carpeta `novedades/` (UPDATE.md, secciones 1, 5 y 6).

## Cómo revisar la vista previa

[Post Inspector de LinkedIn](https://www.linkedin.com/post-inspector/): pegás la dirección `…/Learn/novedades/<id>/` y muestra qué toma LinkedIn. Si una imagen de la fuente no deja que LinkedIn la baje, la vista previa sale sin imagen; LinkedIn guarda la vista previa unos días, y el Post Inspector la vuelve a leer.

## Registro

- 30/12/2026 (2.20.0, Claude): primera versión. 99 páginas para compartir (97 novedades y 2 del archivo).
- 31/12/2026 (2.20.3, Claude): revisado en la web publicada: el botón y Copiar enlace aparecen en cada novedad y el enlace propio lleva a Novedades, pero la página volvía arriba (la restauración de posición corría después). Ahora la novedad se ubica después de esa restauración.
- 31/12/2026 (2.21.0, Claude): pedido del responsable: "no tienen que ir solamente el enlace, sino que tiene que ir también el texto y debajo del enlace que traiga la foto", con palabras en negrita y cursiva. El botón pasa a `https://www.linkedin.com/feed/?shareActive=true&text=<texto>` (abre el cuadro de publicación con el texto; no está documentado por LinkedIn y no se pudo probar desde el navegador de la sesión). El texto lo arma `textoPostNoticia()`: título en negrita, resumen, "Por qué importa:" y "Fuente:" en negrita, el lema en cursiva y, al final, el enlace `novedades/<id>/` (LinkedIn pone la vista previa con la foto debajo del texto). Negrita y cursiva con letras Unicode sin serifa (`letraUnicode()`), solo en título, rótulos y lema: los lectores de pantalla y el buscador de LinkedIn no leen bien esas letras. Al tocar el botón el texto también se copia (aviso debajo), y hay un botón Copiar texto del post.
- 31/12/2026 (2.22.0, Claude): pedido del responsable: "que la gente no tenga que entrar al enlace, sino que pueda ver el detalle [...] dejar como una intriga o hacer un resumen", y que lo arme "la inteligencia artificial integrada en la página web" al presionar el botón. Ahora el botón abre un panel (`.n-post`, `abrirPanelPost()`) con el post en un cuadro editable: título en negrita, gancho, "Fuente:", lema en cursiva y el enlace al final. El gancho: primero el escrito (`gancho` de la novedad, opcional, lo escribe la actualización diaria; si falta, `ganchoEscrito()` usa la primera oración del resumen y una pregunta) y enseguida la IA de Learn (`ganchoConIA()`, por `LearnIA.preguntar` de asistente-servicio.js) escribe uno nuevo con instrucciones de usar solo los datos de la novedad, voseo, 2 o 3 oraciones y como máximo dos palabras clave con `**` que pasan a negrita. Si el texto ya se cambió a mano, la IA no lo pisa. Si el asistente no tiene clave o no responde, queda el escrito. Se eligió el panel porque LinkedIn tiene que abrirse en el mismo toque (un navegador bloquea la pestaña si se abre después de esperar a la IA) y porque así el responsable revisa lo que escribió la IA antes de publicar. Botones: Abrir LinkedIn con este texto (también copia), Copiar texto del post y Escribir otro con IA.
- 31/12/2026 (2.22.1, Claude): pedido del responsable con captura del celular: los botones quedaban uno debajo del otro y de distinto ancho. Ahora `.n-compartir` es una grilla de dos columnas iguales (hasta 420 px de ancho total): Compartir, con el logo "in" de LinkedIn dibujado en línea (`LOGO_LI`, sin cargar nada de afuera), y Copiar enlace; cada botón dice su acción completa en `aria-label`. Los botones del panel van en tres columnas iguales (dos en pantallas de 420 px o menos, con Abrir LinkedIn a todo el ancho).
- 31/12/2026 (2.23.0, Claude): pedido del responsable: "No me gustó [...] el botón compartir debería hacer como el botón abrir en LinkedIn que envía el texto directamente [...] comparte la noticia sin resumen directamente todo el detalle [...] con el enlace diciendo entérate al instante de todas las últimas noticias de inteligencia artificial desde las novedades de Learn". Se quitaron el panel `.n-post`, la IA (`ganchoConIA`), el gancho escrito y el campo `gancho`. El botón `.btn-compartir-li` es otra vez un enlace a `feed/?shareActive=true&text=` con `textoPostNoticia()`: título en negrita, resumen, "Por qué importa:" y "Fuente:" en negrita, el lema en cursiva y la línea "Entérate al instante..." con el enlace `novedades/<id>/` (es la dirección de la novedad en Novedades y la que trae la foto en la vista previa). Al tocarlo, el texto se copia en silencio. El post más largo de hoy tiene 1624 caracteres, debajo del límite de 3000 de LinkedIn.
- 31/12/2026 (2.23.1, Claude): pedido del responsable: "Mejor a la página de novedades [...] ya la noticia ya dice todo el detalle". La línea final del post lleva a `…/Learn/novedades/` (`urlNovedades()` en app.js). `index.html` suma etiquetas Open Graph y `tools/paginas.py` pone en cada sección su título, descripción y dirección; la imagen `assets/img/compartir-learn.png` queda solo en Novedades (dice "Novedades de Inteligencia Artificial"). Las páginas `novedades/<id>/` siguen: las usa Copiar enlace y llevan a la novedad con su foto.
- 31/12/2026 (2.23.2, Claude): el responsable probó en iPhone: "Abre la app de LinkedIn pero no publica". El enlace `feed/?shareActive=true&text=` lo abre la app de LinkedIn (enlace universal) y la app no lee el parámetro `text`. En pantallas táctiles (`(hover: none) and (pointer: coarse)`) con `navigator.share`, el toque abre el menú Compartir del sistema con `{ text }` (el post entero, con el enlace a Novedades dentro del texto, para que no se pierda el orden) y el texto también se copia antes, de respaldo. En la computadora no cambia nada. No se pudo probar con la app de LinkedIn desde la sesión.
- 31/12/2026 (2.23.3, Claude): el responsable: "hoy en una de las pruebas publicó directamente en la aplicación". En el historial, todas las versiones desde la 2.21.0 usan el mismo enlace `feed/?shareActive=true&text=`; la que publicó en la app fue, con más probabilidad, Abrir LinkedIn del panel de la 2.22, con un post de unos 580 caracteres (unos 2600 una vez codificado en el enlace). Desde la 2.23.0 el post completo con letras Unicode (cada una ocupa 12 caracteres codificada) llega a 3700–4500, y con eso la app abría sin texto. Se quita `navigator.share` de la 2.23.2. En pantallas táctiles el toque usa `data-movil`: el mismo enlace con `textoPostNoticia(n, true)`, la novedad completa sin negrita ni cursiva (930 a 2292 caracteres codificados en las 103 novedades de hoy, todas debajo de los 2600 que funcionaron). La computadora sigue con formato. En los dos casos se copia el texto con formato. No se pudo probar con la app desde la sesión.
- 31/12/2026 (2.23.4, Claude): el responsable probó la 2.23.3 en la app: "Sigue sin funcionar"; la prueba que publicó fue en la app, no en Safari. Revisado el botón Abrir LinkedIn de la 2.22 (7cf62f2e): un `<a target="_blank" rel="noopener noreferrer">` con `href` = `feed/?shareActive=true&text=` armado antes del toque (al abrir el panel), y un clic que solo copiaba el texto. Su post, con el gancho escrito, medía 383 a 829 caracteres (1805 a 3190 codificados). La 2.23.3 era más corta codificada (930 a 2292) pero más larga en caracteres (654 a 1608), y no publicó: lo que cuenta para la app es el largo del texto, no el del enlace. Ahora en pantallas táctiles el `href` se arma al dibujar la novedad con `textoPostCorto()`: título en negrita, primera oración del resumen (hasta 320 caracteres), "Fuente:", lema en cursiva y `FINAL_POST` con `urlNovedades()` (375 a 782 caracteres). Se quitó `data-movil` y el cambio de `href` al tocar. El clic copia la novedad completa con formato. La computadora sigue con `textoPostNoticia()`. No se pudo probar con la app desde la sesión. Si tampoco publica, la otra diferencia con la 2.22 es el estado de la app: probar con LinkedIn cerrada del todo antes de tocar.
