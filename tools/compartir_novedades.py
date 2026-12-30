#!/usr/bin/env python3
"""Arma una página para compartir cada novedad: novedades/<id>/index.html.

Para qué: el botón "Compartir en LinkedIn" de cada novedad abre LinkedIn con la dirección propia de esa novedad
(…/Learn/novedades/<id>/). LinkedIn no ejecuta JavaScript: lee las etiquetas Open Graph (og:title,
og:description, og:image) del HTML. Por eso cada novedad necesita una página estática con sus etiquetas. Quien
abre esa dirección en el navegador pasa enseguida a Novedades, a la tarjeta de esa novedad (#noticia-<id>).

Sin API, sin claves y sin cuentas: el enlace para compartir de LinkedIn es público. Spec: docs/specs/compartir-linkedin.md

    python3 tools/compartir_novedades.py           # arma o actualiza las páginas
    python3 tools/compartir_novedades.py --revisar # solo revisa que estén al día (lo usa validar.py)

La actualización diaria lo corre después de sumar novedades (UPDATE.md, sección 1).
"""
import html
import json
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SITIO = "https://genartificial0001.github.io/Learn/"
# imagen de Learn para las novedades sin imagen propia (1200×627, la medida que recomienda LinkedIn)
IMAGEN_LEARN = SITIO + "assets/img/compartir-learn.png"
ID_VALIDO = re.compile(r"[A-Za-z0-9][A-Za-z0-9-]*")
LEMA = "Inteligencia Artesanal para Dominar la Era Artificial"


def recortar(texto, largo=200):
    t = " ".join(str(texto or "").split())
    if len(t) <= largo:
        return t
    corte = t[:largo].rsplit(" ", 1)[0].rstrip(",.;:")
    return corte + "…"


def novedades():
    """Todas las novedades (las de los últimos meses y las del archivo), sin repetir id."""
    vistas, lista = set(), []
    for archivo in ("noticias.json", "noticias-archivo.json"):
        ruta = RAIZ / "data" / archivo
        if not ruta.exists():
            continue
        for n in json.loads(ruta.read_text(encoding="utf-8")).get("noticias", []):
            if n.get("id") and n["id"] not in vistas:
                vistas.add(n["id"])
                lista.append(n)
    return lista


def url_de(nid):
    return f"{SITIO}novedades/{nid}/"


def armar(n):
    nid = n["id"]
    e = lambda s: html.escape(str(s or ""), quote=True)
    im = n.get("imagen") or {}
    img = im.get("url") if str(im.get("url", "")).startswith("https://") else IMAGEN_LEARN
    alt = im.get("alt") if img != IMAGEN_LEARN else "Learn: novedades de Inteligencia Artificial en español"
    titulo = n.get("titulo", "")
    desc = recortar(n.get("resumen", ""))
    destino = f"../#noticia-{nid}"
    return f"""<!DOCTYPE html>
<!-- Página para compartir una novedad, armada por tools/compartir_novedades.py: no la edites a mano. -->
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{e(titulo)} · Learn</title>
  <meta name="description" content="{e(desc)}">
  <link rel="canonical" href="{e(url_de(nid))}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Learn · Novedades de IA">
  <meta property="og:locale" content="es_AR">
  <meta property="og:title" content="{e(titulo)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:url" content="{e(url_de(nid))}">
  <meta property="og:image" content="{e(img)}">
  <meta property="og:image:alt" content="{e(alt)}">
  <meta property="article:published_time" content="{e(n.get('fecha', ''))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{e(titulo)}">
  <meta name="twitter:description" content="{e(desc)}">
  <meta name="twitter:image" content="{e(img)}">
  <meta name="theme-color" content="#050507">
  <style>
    body {{ margin: 0; min-height: 100vh; display: grid; place-items: center; background: #050507; color: #f4f5f9; font: 16px/1.5 system-ui, sans-serif; }}
    main {{ max-width: 640px; margin: 24px; padding: 24px; border: 1px solid #ff2d55; border-radius: 16px; box-shadow: 0 0 24px rgba(255, 45, 85, .35); }}
    h1 {{ font-size: 20px; margin: 0 0 10px; }}
    p {{ color: #c9cbd6; }}
    a {{ color: #ff2d55; font-weight: 600; }}
    small {{ color: #8b8d99; }}
  </style>
  <script>location.replace({json.dumps(destino)});</script>
</head>
<body>
  <main>
    <small>Learn · Novedades de IA · {e(n.get('fecha', ''))}</small>
    <h1>{e(titulo)}</h1>
    <p>{e(desc)}</p>
    <p><a href="{e(destino)}">Leer la novedad completa en Learn →</a></p>
    <small>{e(LEMA)}</small>
  </main>
</body>
</html>
"""


def main():
    revisar = "--revisar" in sys.argv
    problemas, escritas = [], 0
    for n in novedades():
        nid = n["id"]
        if not ID_VALIDO.fullmatch(nid):
            problemas.append(f"novedad {nid!r}: el id solo puede tener letras, números y guiones (es parte de la dirección)")
            continue
        destino = RAIZ / "novedades" / nid / "index.html"
        nuevo = armar(n)
        actual = destino.read_text(encoding="utf-8") if destino.exists() else None
        if actual == nuevo:
            continue
        if revisar:
            problemas.append(f"novedades/{nid}/index.html no está al día (corré python3 tools/compartir_novedades.py)")
        else:
            destino.parent.mkdir(parents=True, exist_ok=True)
            destino.write_text(nuevo, encoding="utf-8")
            escritas += 1
    for p in problemas:
        print("ERROR:", p)
    if not revisar:
        print(f"páginas para compartir armadas o actualizadas: {escritas}")
    return 1 if problemas else 0


if __name__ == "__main__":
    sys.exit(main())
