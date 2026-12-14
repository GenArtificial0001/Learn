"""Valida los datos de la web antes de subir una actualización.

Uso: python3 tools/validar.py
Sale con código 1 si encuentra errores. Correlo siempre antes de hacer commit.
"""
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(RAIZ, "data")
WIDGETS = {"mundo-aspiradora", "busqueda-grilla", "crecimiento-arbol", "router-moe", "ajustar-parametros"}
TIPOS = {"texto", "idea", "analogia", "diagrama", "grafico", "formula", "codigo", "tabla", "interactivo"}
errores, avisos = [], []


def cargar(rel):
    ruta = os.path.join(DATA, rel)
    try:
        with open(ruta, encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:  # noqa: BLE001
        errores.append(f"{rel}: JSON inválido o faltante ({e})")
        return None


def validar_bloque(donde, b):
    if b.get("tipo") not in TIPOS:
        errores.append(f"{donde}: bloque con tipo desconocido {b.get('tipo')}")
    if b.get("tipo") == "interactivo" and b.get("widget") not in WIDGETS:
        errores.append(f"{donde}: widget desconocido {b.get('widget')}")
    if b.get("tipo") == "grafico" and "chart" not in b:
        errores.append(f"{donde}: gráfico sin 'chart'")
    if b.get("tipo") == "diagrama" and not b.get("mermaid"):
        errores.append(f"{donde}: diagrama sin 'mermaid'")
    if b.get("tipo") == "formula" and not b.get("tex"):
        errores.append(f"{donde}: fórmula sin 'tex'")


def validar_diccionario(publicadas, lecciones):
    d = cargar("diccionario.json")
    if d is None:
        return
    ids, variantes = set(), {}
    for t in d.get("terminos", []):
        i = t.get("id", "")
        donde = f"diccionario {i or '?'}"
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", i):
            errores.append(f"{donde}: id inválido (usá minúsculas, números y guiones)")
        if i in ids:
            errores.append(f"{donde}: id repetido")
        ids.add(i)
        for k in ("termino", "en", "categoria", "variantes", "corto", "explicacion", "visual"):
            if not t.get(k):
                errores.append(f"{donde}: falta '{k}'")
        for v in [t.get("termino", "")] + t.get("variantes", []):
            k = v.lower().strip()
            if not k:
                errores.append(f"{donde}: variante vacía")
            elif k in variantes and variantes[k] != i:
                errores.append(f"{donde}: la variante '{v}' ya es de '{variantes[k]}' (cada forma tiene que llevar a un solo término)")
            else:
                variantes[k] = i
        for b in t.get("visual", []):
            validar_bloque(donde, b)
        if t.get("leccion") and t["leccion"] not in publicadas:
            errores.append(f"{donde}: la lección {t['leccion']} no está publicada")
        for a in t.get("ambito", []):
            if a not in ("lecciones", "noticias"):
                errores.append(f"{donde}: ámbito inválido {a}")
    for t in d.get("terminos", []):
        for r in t.get("relacionados", []):
            if r not in ids:
                errores.append(f"diccionario {t.get('id')}: relacionado '{r}' no existe")
    for lid, L in lecciones:
        for g in L.get("glosario", []):
            es = g.get("es", "").lower()
            formas = {es} | {x.strip() for x in re.split(r"\s*/\s*", es)}
            if not formas & set(variantes):
                avisos.append(f"{lid}: el término de glosario '{g.get('es')}' no está en el diccionario")


def main():
    temario = cargar("temario.json")
    indice = cargar("lecciones/indice.json")
    noticias = cargar("noticias.json")
    progreso = cargar("progreso.json")
    if None in (temario, indice, noticias, progreso):
        return
    ids_temario = {l["id"] for b in temario["bloques"] for m in b["modulos"] for l in m["lecciones"]}
    vistos, ordenes, lecciones = set(), set(), []
    for l in indice["lecciones"]:
        i = l["id"]
        if i in vistos:
            errores.append(f"indice: lección repetida {i}")
        vistos.add(i)
        if l.get("orden") in ordenes:
            errores.append(f"indice: orden repetido {l.get('orden')} ({i})")
        ordenes.add(l.get("orden"))
        if i not in ids_temario:
            errores.append(f"indice: {i} no está en temario.json (las N-xxx van en el módulo MN del Bloque N)")
        if l.get("tipo") not in ("temario", "novedad"):
            errores.append(f"indice: {i} tiene tipo inválido")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", l.get("fecha", "")):
            errores.append(f"indice: {i} tiene fecha inválida")
        L = cargar("lecciones/" + l.get("archivo", i + ".json"))
        if not L:
            continue
        if L.get("id") != i:
            errores.append(f"{i}: el id del archivo no coincide")
        for k in ("titulo", "bloques", "resumen", "glosario", "quiz", "fuentes"):
            if not L.get(k):
                errores.append(f"{i}: falta '{k}'")
        lecciones.append((i, L))
        for b in L.get("bloques", []):
            validar_bloque(i, b)
        for q in L.get("quiz", []):
            if not (0 <= q.get("correcta", -1) < len(q.get("opciones", []))):
                errores.append(f"{i}: pregunta con 'correcta' fuera de rango: {q.get('pregunta', '')[:40]}")
        for f in L.get("fuentes", []):
            if not str(f.get("url", "")).startswith("https://"):
                errores.append(f"{i}: fuente sin URL https")
        tipos = {b.get("tipo") for b in L.get("bloques", [])}
        if not tipos & {"diagrama", "grafico", "interactivo"}:
            avisos.append(f"{i}: no tiene ningún gráfico, diagrama ni interactivo")
    urls, nids = set(), set()
    for n in noticias["noticias"]:
        for k in ("id", "fecha", "categoria", "titulo", "resumen", "fuente", "url"):
            if not n.get(k):
                errores.append(f"noticia {n.get('id')}: falta '{k}'")
        if n.get("id") in nids:
            errores.append(f"noticia repetida (id): {n.get('id')}")
        nids.add(n.get("id"))
        u = str(n.get("url", "")).split("#")[0].rstrip("/")
        if u in urls:
            errores.append(f"noticia repetida (url): {n.get('url')}")
        urls.add(u)
        if not str(n.get("url", "")).startswith("https://"):
            errores.append(f"noticia {n.get('id')}: la URL debe ser https")
        if n.get("leccion") and n["leccion"] not in vistos:
            errores.append(f"noticia {n.get('id')}: la lección relacionada {n['leccion']} no está publicada")
    validar_diccionario(vistos, lecciones)
    prox = progreso.get("proximo", {})
    if prox.get("temario") and prox["temario"] in vistos:
        errores.append(f"progreso: próxima lección {prox['temario']} ya está publicada")
    if prox.get("temario") and prox["temario"] not in ids_temario:
        errores.append(f"progreso: próxima lección {prox['temario']} no existe en el temario")
    for a in progreso.get("actualizaciones", []):
        for x in a.get("lecciones", []):
            if x not in vistos:
                errores.append(f"progreso: actualización {a.get('fecha')} menciona {x}, que no está publicada")
    validar_audio(vistos, noticias.get("noticias", []))


def validar_audio(lecciones, noticias):
    """El audio grabado lo genera GitHub Actions (tools/audio). Acá solo se revisa que el índice no apunte a archivos que faltan."""
    from pathlib import Path
    raiz = Path(RAIZ)
    p = raiz / "audio" / "indice.json"
    if not p.exists():
        avisos.append("todavía no hay audio grabado (lo graba la acción 'Grabar audio' de GitHub)")
        return
    try:
        idx = json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:  # noqa: BLE001
        errores.append(f"audio/indice.json: JSON inválido ({e})")
        return
    for clave, it in idx.get("items", {}).items():
        arch = it.get("archivo", "")
        if not arch.startswith("audio/") or not (raiz / arch).is_file():
            errores.append(f"audio {clave}: falta el archivo {arch}")
        m = it.get("marcas", [])
        if not m or any(b < a for a, b in zip(m, m[1:])):
            errores.append(f"audio {clave}: marcas de tiempo inválidas")
    sin = [l for l in lecciones if l not in idx.get("items", {})] + [n.get("id") for n in noticias if "noticia:" + str(n.get("id")) not in idx.get("items", {})]
    if sin:
        avisos.append(f"{len(sin)} lecciones o novedades todavía sin audio grabado (se graban solas al subir a main): {', '.join(map(str, sin[:8]))}")


main()
for a in avisos:
    print("AVISO:", a)
for e in errores:
    print("ERROR:", e)
print("OK: datos válidos" if not errores else f"{len(errores)} errores")
sys.exit(1 if errores else 0)
