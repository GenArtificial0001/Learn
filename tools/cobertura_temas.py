"""Qué lección de "Estudialo en Learn" desarrolla cada tema oficial de una materia.

Para cada materia con `estudialo` (data/carreras.json), lee el texto completo de sus lecciones y, para
cada tema oficial, busca sus palabras clave (siglas, nombres propios y palabras técnicas del tema).
Guarda en la materia `temas_lecciones`: una lista paralela a `temas`, con los ids de las lecciones que
nombran la mayor parte de las palabras clave de ese tema. Una lista vacía es un tema que ninguna
lección de la materia desarrolla: va a la lista de temas sin cubrir (regla del responsable, 19/12/2026:
se escribe una lección nueva en el Programa completo Learn y se suma a la materia).

    python3 tools/cobertura_temas.py            # escribe temas_lecciones y muestra el resumen
    python3 tools/cobertura_temas.py --informe  # además lista los temas sin cubrir, por escalón

Revisión a mano: tools/cobertura_manual.json manda sobre la búsqueda automática. Cada entrada se identifica por
programa, materia (título) y tema (texto exacto) y dice "lecciones": [ids publicados que lo desarrollan completo]
(se suman al estudialo de la materia si no estaban) o "requisito": true (es un trámite o requisito del programa,
no un tema para estudiar) o "falta": true con "propuesta" (el título de la lección nueva del Programa completo Learn que
lo va a cubrir). Así una revisión hecha por una persona o una IA no se pierde al volver a correr esto.
"""
import json
import pathlib
import re
import sys
import unicodedata

RAIZ = pathlib.Path(__file__).resolve().parent.parent
DATA = RAIZ / "data"
VACIAS = set("""de del la las el los y o u e a en con sin para por que como su sus un una unos unas al lo se es son
entre sobre desde hasta ante bajo tras mas más muy también otros otras otro otra cada todo toda todos todas
introducción introduccion fundamentos aplicaciones aplicación aplicacion conceptos concepto básicos basicos
básicas basicas general generales parte partes uso usos tema temas caso casos práctica practica prácticas
practicas trabajo proyecto final modelos modelo métodos metodos método metodo técnicas tecnicas técnica
tecnica análisis analisis sistemas sistema datos dato problemas problema herramientas herramienta ejemplos
and of the to for in with on an its""".split())


def norm(s):
    s = unicodedata.normalize("NFD", str(s).lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


def claves(tema):
    t = re.sub(r"\([^)]*\)", lambda m: " " + m.group(0)[1:-1] + " ", str(tema))
    pal = re.findall(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9][\w\-\.\+]*", t)
    out = []
    for p in pal:
        n = norm(p).strip(".-")
        if len(n) < 3 and not re.fullmatch(r"[A-Z0-9]{2,}", p):
            continue
        if n in VACIAS:
            continue
        out.append(n)
    return list(dict.fromkeys(out))


def texto_leccion(lid, cache):
    if lid not in cache:
        p = DATA / "lecciones" / f"{lid}.json"
        try:
            L = json.loads(p.read_text(encoding="utf-8"))
            cache[lid] = norm(json.dumps({k: L.get(k) for k in ("titulo", "subtitulo", "objetivos", "bloques", "resumen", "glosario")}, ensure_ascii=False))
        except FileNotFoundError:
            cache[lid] = ""
    return cache[lid]


def esta(clave, texto):
    raiz = clave[:-1] if len(clave) > 5 and clave.endswith("s") else clave
    return re.search(r"(?<![a-z0-9])" + re.escape(raiz), texto) is not None


def cubrir(tema, lecciones, cache):
    """Elige, con la menor cantidad de lecciones, las que nombran más palabras clave del tema.
    Devuelve ([], fracción) si ni juntas llegan a la mitad de las palabras clave."""
    ks = claves(tema)
    if not ks:
        return lecciones[:1], 1.0
    por = {l: set(k for k in ks if esta(k, texto_leccion(l, cache))) for l in lecciones}
    elegidas, union = [], set()
    while True:
        mejor = max(lecciones, key=lambda l: (len(por[l] - union), -lecciones.index(l)))
        gana = por[mejor] - union
        if not gana or mejor in elegidas:
            break
        elegidas.append(mejor)
        union |= gana
        if len(union) == len(ks):
            break
    frac = len(union) / len(ks)
    return (elegidas if frac >= 0.5 else []), frac


def materias(doc):
    """Las materias con desarrollo + estudialo de carreras.json (programas) y escuela.json (carreras)."""
    for prog in doc.get("programas", []) + doc.get("carreras", []):
        for m in prog.get("modulos", []):
            if not m.get("leccion") and m.get("estudialo"):
                yield prog, m


def main():
    informe = "--informe" in sys.argv
    cache = {}
    try:
        manual = json.loads((RAIZ / "tools" / "cobertura_manual.json").read_text(encoding="utf-8")).get("temas", [])
    except FileNotFoundError:
        manual = []
    man = {(x["programa"], x["materia"], x["tema"]): x for x in manual}
    publicadas = {x["id"] for x in json.loads((DATA / "lecciones" / "indice.json").read_text(encoding="utf-8"))["lecciones"]}
    sin = []
    total = 0
    for nombre in ("carreras.json", "escuela.json"):
        p = DATA / nombre
        raw = p.read_text(encoding="utf-8")
        d = json.loads(raw)
        for prog, m in materias(d):
            tl, req = [], []
            for i, tema in enumerate(m.get("temas", [])):
                total += 1
                x = man.get((prog["id"], m["titulo"], tema))
                if x and x.get("requisito"):
                    tl.append([])
                    req.append(i)
                    continue
                if x and x.get("falta"):
                    el = []
                elif x and x.get("lecciones"):
                    el = [l for l in x["lecciones"] if l in publicadas]
                    for l in el:
                        if l not in m["estudialo"]:
                            m["estudialo"].append(l)
                else:
                    el, _ = cubrir(tema, m["estudialo"], cache)
                tl.append(el)
                if not el:
                    sin.append((prog.get("escalon", "escuela"), prog["id"], m["titulo"], tema))
            m["temas_lecciones"] = tl
            if req:
                m["temas_requisito"] = req
            else:
                m.pop("temas_requisito", None)
        p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + ("\n" if raw.endswith("\n") else ""), encoding="utf-8")
    print(f"temas: {total}, sin lección que los desarrolle según el texto: {len(sin)}")
    if informe:
        orden = ["doctorado", "maestrias", "posgrados", "universitario", "terciario", "certificaciones", "cursos", "escuela"]
        for e, pid, mat, tema in sorted(sin, key=lambda x: (orden.index(x[0]) if x[0] in orden else 99, x[1])):
            print(f"{e}\t{pid}\t{mat}\t{tema}")


if __name__ == "__main__":
    main()
