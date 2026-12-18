"""Arma data/diccionario_usos.json: en qué lecciones aparece cada término del diccionario.

Uso:
  python3 tools/diccionario_usos.py            # regenera el archivo
  python3 tools/diccionario_usos.py --revisar  # solo dice si está al día (sale con 1 si no)

Busca las mismas formas que marca la web (el `termino` y sus `variantes`, sin distinguir
mayúsculas, como palabra completa) en el texto de cada lección publicada: títulos,
explicaciones, pasos, tablas, glosario, resumen y cuestionario. No mira código, diagramas,
fórmulas, videos ni fuentes, igual que la web, que tampoco los marca. Los términos con
`ambito: ["noticias"]` no cuentan en lecciones.

La web lo usa para mostrar, en la ventana de cada término, "Aparece en estas lecciones".
Correlo después de sumar lecciones o términos (la actualización diaria lo hace en el paso 3).
"""
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(RAIZ, "data")
SALIDA = os.path.join(DATA, "diccionario_usos.json")
MAXIMO = 8  # lecciones que se guardan por término (el total se guarda aparte)
TIPO_ORDEN = {"temario": 0, "novedad": 1, "carrera": 2, "programa": 3, "practica": 4}


def leer(ruta):
    with open(ruta, encoding="utf-8") as f:
        return json.load(f)


def textos_de_leccion(L):
    """Todo el texto visible de una lección que la web puede marcar."""
    out = [L.get("titulo", ""), L.get("subtitulo", "")]
    out += L.get("objetivos", []) + L.get("resumen", [])
    for b in L.get("bloques", []):
        for k in ("titulo", "md", "pie", "listo", "solucion", "ayuda"):
            if isinstance(b.get(k), str):
                out.append(b[k])
        for p in b.get("pasos", []) or []:
            if isinstance(p, str):
                out.append(p)
            elif isinstance(p, dict):
                out += [v for k, v in p.items() if k in ("texto", "nota", "titulo", "md") and isinstance(v, str)]
        out += [c for c in b.get("columnas", []) or [] if isinstance(c, str)]
        for fila in b.get("filas", []) or []:
            out += [c for c in fila if isinstance(c, str)]
    for g in L.get("glosario", []):
        out += [g.get("es", ""), g.get("def", "")]
    for q in L.get("quiz", []):
        out += [q.get("pregunta", ""), q.get("explicacion", "")] + [o for o in q.get("opciones", []) if isinstance(o, str)]
    texto = "\n".join(x for x in out if x)
    return re.sub(r"`[^`]*`", " ", texto)  # el código en línea no se marca


def calcular():
    dic = leer(os.path.join(DATA, "diccionario.json"))
    indice = leer(os.path.join(DATA, "lecciones", "indice.json"))["lecciones"]
    por_forma = {}
    for t in dic["terminos"]:
        if t.get("ambito") and "lecciones" not in t["ambito"]:
            continue
        for v in [t["termino"]] + t.get("variantes", []):
            por_forma.setdefault(v.lower(), t["id"])
    # Un solo regex con miles de alternativas es muy lento en Python: primero se filtra con
    # una búsqueda de texto simple y después se confirma cada forma como palabra completa.
    # Si dos formas se pisan (por ejemplo "claude code" y "claude"), gana la más larga
    # que empieza primero, igual que en la web.
    formas = {f: re.compile(r"(?<!\w)" + re.escape(f) + r"(?!\w)") for f in por_forma}
    explica = {t["id"]: t.get("leccion") for t in dic["terminos"]}
    orden = sorted(indice, key=lambda l: (TIPO_ORDEN.get(l.get("tipo"), 9), l.get("orden", 0)))
    usos = {}
    for l in orden:
        ruta = os.path.join(DATA, "lecciones", l["archivo"])
        if not os.path.exists(ruta):
            continue
        texto = textos_de_leccion(leer(ruta)).lower()
        tramos = []
        for f, rx in formas.items():
            if f in texto:
                tramos += [(m.start(), -len(f), m.end(), f) for m in rx.finditer(texto)]
        tramos.sort()
        vistos, hasta = set(), -1
        for ini, _, fin, f in tramos:
            if ini < hasta:
                continue
            hasta = fin
            tid = por_forma[f]
            if tid not in vistos:
                vistos.add(tid)
                usos.setdefault(tid, []).append(l["id"])
    salida = {}
    for tid in sorted(usos):
        lista = usos[tid]
        principal = explica.get(tid)
        if principal in lista:  # la lección que lo explica a fondo va primero
            lista = [principal] + [x for x in lista if x != principal]
        salida[tid] = {"total": len(lista), "lecciones": lista[:MAXIMO]}
    return {
        "descripcion": "Lecciones donde aparece cada término del diccionario. Lo arma tools/diccionario_usos.py; no se edita a mano.",
        "usos": salida,
    }


def main():
    nuevo = calcular()
    texto = json.dumps(nuevo, ensure_ascii=False, separators=(",", ":"))
    if "--revisar" in sys.argv:
        viejo = open(SALIDA, encoding="utf-8").read() if os.path.exists(SALIDA) else ""
        if viejo != texto:
            print("data/diccionario_usos.json no está al día: corré python3 tools/diccionario_usos.py")
            sys.exit(1)
        print("data/diccionario_usos.json al día")
        return
    with open(SALIDA, "w", encoding="utf-8") as f:
        f.write(texto)
    con = len(nuevo["usos"])
    print(f"OK: {con} términos aparecen en al menos una lección ({os.path.getsize(SALIDA) // 1024} KB)")


if __name__ == "__main__":
    main()
