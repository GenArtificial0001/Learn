#!/usr/bin/env python3
"""Aplica al repo el paquete de una tanda de la revisión del Programa de Estudio Learn.

    python3 tools/aplicar_revision.py <carpeta-del-paquete> --por "<nombre>" [--sin-cobertura]

(--sin-cobertura: no corre cobertura_temas.py ni diccionario_usos.py, que tardan unos minutos; sirve para aplicar
varios paquetes seguidos y correrlos una sola vez al final. Aplicá primero el paquete que trae una lección que otro enlaza.)

La carpeta tiene:
  lecciones/<id>.json   lecciones nuevas (ids L-500 a L-799) y lecciones ampliadas, completas.
  cambios.json          {"nuevas": [{"id", "titulo", "modulo", "fuentes": [nombres de programas]}],
                         "enlaces": [{"tema": "<programa>/Mnn/Tnn", "lecciones": [ids que lo desarrollan completo]}],
                         "preguntas": {"temario-a": [preguntas con el formato de data/examenes/]},
                         "resultados": [ver tools/revision_programa.py]}
  terminos.json         (opcional) términos nuevos completos para data/diccionario.json.

Copia las lecciones, suma las nuevas al índice y a su módulo del temario, deja los enlaces en
tools/cobertura_manual.json (y actualiza "Para completar temas" del módulo si el tema estaba ahí), suma las
preguntas y los términos, vuelve a correr tools/cobertura_temas.py y tools/diccionario_usos.py y carga los
resultados en el status. No hace commit: después validá (tools/validar.py, tools/probar_avance.js) y subí.
"""
import datetime
import json
import pathlib
import shutil
import subprocess
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "tools"))
import revision_programa as R  # noqa: E402


def leer(p):
    return json.loads(pathlib.Path(p).read_text(encoding="utf-8"))


def escribir(p, o):
    p = pathlib.Path(p)
    ind, nl = 2, True
    if p.exists():
        t = p.read_text(encoding="utf-8")
        l2 = t.split("\n")[1] if "\n" in t else ""
        ind = (len(l2) - len(l2.lstrip(" "))) or None
        nl = t.endswith("\n")
    p.write_text(json.dumps(o, ensure_ascii=False, indent=ind) + ("\n" if nl else ""), encoding="utf-8")


def main():
    a = sys.argv[1:]
    if not a or "--por" not in a:
        sys.exit(__doc__)
    P = pathlib.Path(a[0])
    por = a[a.index("--por") + 1]
    hoy = datetime.datetime.now(R.ZONA).date().isoformat()
    c = leer(P / "cambios.json")
    D = RAIZ / "data"

    for f in sorted((P / "lecciones").glob("*.json")):
        shutil.copy(f, D / "lecciones" / f.name)

    idx = leer(D / "lecciones" / "indice.json")
    ya = {x["id"] for x in idx["lecciones"]}
    tem = leer(D / "temario.json")
    mods = {m["id"]: m for b in tem["bloques"] for m in b["modulos"]}
    for n in c.get("nuevas", []):
        if not ("L-500" <= n["id"] <= "L-799"):
            sys.exit(f"{n['id']} fuera del rango reservado L-500 a L-799")
        if n["modulo"] not in mods:
            sys.exit(f"Módulo inexistente {n['modulo']}")
        if n["id"] not in ya:
            orden = max(x["orden"] for x in idx["lecciones"]) + 1
            idx["lecciones"].append({"id": n["id"], "titulo": n["titulo"], "tipo": "temario", "fecha": hoy,
                                     "orden": orden, "archivo": n["id"] + ".json"})
        m = mods[n["modulo"]]
        if n["id"] not in [x["id"] for x in m["lecciones"]]:
            m["lecciones"].append({"id": n["id"], "titulo": n["titulo"], "fuentes": n.get("fuentes", [])})
    escribir(D / "lecciones" / "indice.json", idx)

    temas = R.todos_los_temas()
    man = leer(RAIZ / "tools" / "cobertura_manual.json")
    porclave = {(x["programa"], x["materia"], x["tema"]): x for x in man["temas"]}
    for e in c.get("enlaces", []):
        t = temas.get(e["tema"]) or sys.exit(f"Tema desconocido {e['tema']}")
        ls = list(dict.fromkeys(e["lecciones"]))
        k = (t["programa"], t["materia"], t["tema"])
        x = porclave.get(k)
        if x is None:
            x = {"programa": k[0], "materia": k[1], "tema": k[2]}
            man["temas"].append(x)
            porclave[k] = x
        x["lecciones"] = ls
        for q in ("falta", "propuesta", "requisito"):
            x.pop(q, None)
        for m in mods.values():
            for comp in m.get("complementos", []) or []:
                if comp.get("programa") == t["programa"] and comp.get("tema") == t["tema"]:
                    comp["lecciones"] = ls
                    comp.pop("falta", None)
    escribir(RAIZ / "tools" / "cobertura_manual.json", man)
    escribir(D / "temario.json", tem)

    for banco, ps in (c.get("preguntas") or {}).items():
        p = D / "examenes" / f"{banco}.json"
        b = leer(p)
        hechas = {q["pregunta"] for q in b["preguntas"]}
        b["preguntas"] += [q for q in ps if q["pregunta"] not in hechas]
        escribir(p, b)

    if (P / "terminos.json").exists():
        dic = leer(D / "diccionario.json")
        ids = {t["id"] for t in dic["terminos"]}
        dic["terminos"] += [t for t in leer(P / "terminos.json") if t["id"] not in ids]
        escribir(D / "diccionario.json", dic)

    for s in ([] if "--sin-cobertura" in a else ["cobertura_temas.py", "diccionario_usos.py"]):
        subprocess.run([sys.executable, str(RAIZ / "tools" / s)], check=True, stdout=subprocess.DEVNULL)

    if c.get("resultados"):
        tmp = P / ".resultados.json"
        tmp.write_text(json.dumps(c["resultados"], ensure_ascii=False), encoding="utf-8")
        subprocess.run([sys.executable, str(RAIZ / "tools" / "revision_programa.py"), "cargar", str(tmp), "--por", por], check=True)
    print("Paquete aplicado. Ahora: tools/validar.py, node tools/probar_avance.js, CHANGELOG, versión y subir.")


if __name__ == "__main__":
    main()
