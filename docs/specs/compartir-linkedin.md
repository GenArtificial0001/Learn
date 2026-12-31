# Compartir cada novedad en LinkedIn

**Estado:** hecha · 2.20.0 (30/12/2026), arreglo 2.20.3 y post con texto 2.21.0 (31/12/2026)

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
