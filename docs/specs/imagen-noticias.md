# Imagen de cada novedad

**Estado:** hecha · 2.18.0 (29/12/2026)

## Qué es

Pedido del responsable de Learn (29/12/2026): "Súmale una imagen a las noticias". Cada tarjeta de Novedades (y las últimas novedades de la portada) muestra la imagen de la publicación original, con el crédito de quien la publica y enlace a la noticia.

## Qué imagen

- La que la propia fuente eligió para presentar esa publicación: `og:image` (o `twitter:image`) de la página original. Si es solo el logo genérico del sitio y el artículo tiene una foto o gráfico propio arriba, se usa ese.
- Siempre de la fuente de la noticia o del comunicado oficial que cita. Nunca de otra noticia, de un banco de fotos elegido por nosotros ni generada por nosotros. No se usan fotos hechas con IA que parezcan reales; una ilustración que publicó la fuente sí, y el `alt` dice que es una ilustración.
- Si la publicación no tiene ninguna imagen, la novedad lleva `sin_imagen` con el motivo y la tarjeta muestra un recuadro con la categoría.

## Datos

En `data/noticias.json` y `data/noticias-archivo.json`, cada novedad lleva, después de `url`:

```json
"imagen": {
  "url": "https://… imagen de la publicación original",
  "alt": "Qué se ve, en español",
  "credito": "Quién publica la imagen",
  "encuadre": "contener"
}
```

`encuadre` es opcional: `contener` para logos e imágenes cuadradas (se ven enteras sobre fondo blanco en vez de recortadas). O, en lugar de `imagen`, `"sin_imagen": "La publicación original no tiene imagen."`.

`tools/validar.py` (función `validar_imagen_noticia`) da error si falta `imagen` y `sin_imagen`, si están los dos, si la URL no es https, si faltan `alt` o `credito`, si `encuadre` tiene otro valor o si la URL es de un video o un `.svg`.

## Cómo se muestra

- `imagenNoticia()` en `assets/js/app.js`, dentro de `tarjetaNoticia()`. Estilos en `assets/css/style.css` (clases `.n-imagen`, `.n-sin-imagen`, `.contener`, `.no-cargo`).
- **No se copia al repositorio**: la imagen se muestra desde el servidor de la fuente (así el repo no crece y el crédito queda claro). Para que no pese: `loading="lazy"` (solo se baja cuando la tarjeta está por verse), `decoding="async"`, `width` y `height` para que la página no salte, `referrerpolicy="no-referrer"`.
- **Control**: [tools/imagenes-noticias.html](../../tools/imagenes-noticias.html), publicada en la web, carga todas las imágenes de una vez y dice cuáles no cargan.
- **Si no carga** (la fuente la movió o no deja mostrarla), un manejador de `error` en app.js le pone `.no-cargo` y la tarjeta queda solo con texto, sin hueco.
- Celular: la imagen va arriba de la tarjeta, a todo el ancho, en proporción 1200×630. Computadora (760 px o más): a la izquierda, hasta 300 px de ancho, y el texto a la derecha.
- El crédito ("Imagen: …") va sobre la esquina de la imagen; la imagen enlaza a la noticia original. La voz del navegador no lee la imagen ni el crédito (`.no-voz`).

## Actualización diaria

El paso está en [UPDATE.md](../../UPDATE.md), sección 1, campo `imagen`.

## Registro

- 29/12/2026 (2.18.0, Claude): primera versión. 96 novedades revisadas: 93 con la imagen de su fuente y 3 sin imagen propia en la fuente (2026-12-23-05 y 2026-06-26-01 de OpenAI, y 2026-12-24-01, el comunicado de EurekAlert!, que solo tiene el logo del sitio). Algunas usan la tarjeta genérica que eligió la fuente (arXiv, GOV.UK, DeepSeek, GitHub). Con el control, cargaron 92 de 93; la de 2026-12-08-05 (Meta AI) no se pudo comprobar porque el navegador de la revisión no abre ese sitio, y si no carga la web la oculta sola.
