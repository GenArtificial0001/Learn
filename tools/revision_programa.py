#!/usr/bin/env python3
"""Revisión de profundidad del Programa de Estudio Learn, tema por tema (pedido del responsable, 23-24/12/2026).

Objetivo: que todo lo que enseñan los programas que sigue Learn esté dentro del Programa de Estudio Learn y al nivel
del programa de origen. Se revisa cada tema oficial (data/carreras.json, menos los programas síntesis y los temas
marcados como requisito) contra las lecciones que lo cubren.

Estado en status/revision-programa-learn.json (datos) y status/revision-programa-learn.md (lo arma este script).
Cualquier IA que siga con la revisión usa estos comandos:

    python3 tools/revision_programa.py estado              # resumen y próxima tanda libre
    python3 tools/revision_programa.py tomar <tanda> --por "<nombre>"   # candado: luego commit y push SOLO del status
    python3 tools/revision_programa.py temas <tanda>       # los temas de la tanda, con materia y lecciones (para revisar)
    python3 tools/revision_programa.py cargar <resultados.json> --por "<nombre>"  # suma resultados y cierra la tanda
    python3 tools/revision_programa.py soltar <tanda>      # libera una tanda tomada que no se terminó
    python3 tools/revision_programa.py md                  # vuelve a armar el .md

Formato de <resultados.json>: lista de {"id", "calificacion", "falta", "donde", "completan", "importancia"}
(ver "criterios" e "importancia" en el JSON). Una tanda "en curso" con más de 6 horas se puede volver a tomar.
"""
import datetime
import json
import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
EST = RAIZ / "status" / "revision-programa-learn.json"
MD = RAIZ / "status" / "revision-programa-learn.md"
ORDEN_ESC = ["maestrias", "posgrados", "doctorado", "universitario", "certificaciones", "terciario", "cursos"]
TAM_TANDA = 40
CALIF = ["completo", "superficial", "mal_vinculado", "sin_leccion"]
IMPORT = ["importante", "a_medias", "omitir"]
ZONA = datetime.timezone(datetime.timedelta(hours=-3))


def ahora():
    return datetime.datetime.now(ZONA).isoformat(timespec="minutes")


def cargar_json(p):
    return json.loads(pathlib.Path(p).read_text(encoding="utf-8"))


def guardar(d):
    EST.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    MD.write_text(armar_md(d), encoding="utf-8")


def todos_los_temas():
    """{id: {...}} de cada tema revisable, con id estable programa/Mmm/Ttt."""
    C = cargar_json(RAIZ / "data" / "carreras.json")
    out = {}
    for p in C["programas"]:
        if p.get("sintesis"):
            continue
        for mi, m in enumerate(p.get("modulos", []), 1):
            tl = m.get("temas_lecciones") or []
            for ti, t in enumerate(m.get("temas", []), 1):
                if (ti - 1) in (m.get("temas_requisito") or []):
                    continue
                ls = list(tl[ti - 1]) if ti - 1 < len(tl) else []
                if m.get("leccion") and m["leccion"] not in ls:
                    ls.append(m["leccion"])
                out[f"{p['id']}/M{mi:02d}/T{ti:02d}"] = {"escalon": p.get("escalon", ""), "programa": p["id"],
                    "institucion": str(p.get("institucion", "")).split(",")[0], "nivel": p.get("nivel", ""),
                    "materia": m["titulo"], "tema": t, "lecciones": ls}
    return out


def armar_tandas(temas):
    tandas = []
    for esc in ORDEN_ESC:
        n = 0
        progs = []
        for tid, t in temas.items():
            if t["escalon"] == esc and t["programa"] not in progs:
                progs.append(t["programa"])
        for pid in progs:
            ids = [tid for tid, t in temas.items() if t["programa"] == pid]
            for k in range(0, len(ids), TAM_TANDA):
                n += 1
                tandas.append({"id": f"{esc}-{n:02d}", "escalon": esc, "programa": pid, "temas": ids[k:k + TAM_TANDA],
                               "estado": "pendiente", "por": "", "inicio": "", "fin": ""})
    return tandas


def sincronizar(d):
    """Suma tandas para programas nuevos (otra IA puede agregar programas) y quita temas que ya no existen."""
    temas = todos_los_temas()
    en_tanda = {i for t in d["tandas"] for i in t["temas"]}
    faltan = {i: v for i, v in temas.items() if i not in en_tanda}
    if faltan:
        for t in armar_tandas(faltan):
            esc = t["escalon"]
            n = sum(1 for x in d["tandas"] if x["escalon"] == esc) + 1
            t["id"] = f"{esc}-{n:02d}"
            d["tandas"].append(t)
    for t in d["tandas"]:
        t["temas"] = [i for i in t["temas"] if i in temas]


def tanda(d, tid):
    for t in d["tandas"]:
        if t["id"] == tid:
            return t
    sys.exit(f"No existe la tanda {tid}")


def libre(t):
    if t["estado"] == "pendiente":
        return True
    if t["estado"] == "en curso" and t["inicio"]:
        try:
            return (datetime.datetime.now(ZONA) - datetime.datetime.fromisoformat(t["inicio"])).total_seconds() > 6 * 3600
        except ValueError:
            return True
    return False


def cmd_tomar(d, tid, por):
    t = tanda(d, tid)
    if not libre(t):
        sys.exit(f"La tanda {tid} está {t['estado']} por {t['por']} desde {t['inicio']}: no la tomes.")
    t.update({"estado": "en curso", "por": por, "inicio": ahora(), "fin": ""})
    guardar(d)
    print(f"Tomaste {tid}. Ahora: git add status/ && git commit && git push (solo el status), antes de revisar.")


def cmd_soltar(d, tid):
    t = tanda(d, tid)
    t.update({"estado": "pendiente", "por": "", "inicio": "", "fin": ""})
    guardar(d)


def cmd_temas(d, tid):
    temas = todos_los_temas()
    t = tanda(d, tid)
    print(json.dumps([dict(id=i, **temas[i]) for i in t["temas"] if i in temas], ensure_ascii=False, indent=1))


def cmd_cargar(d, archivo, por):
    temas = todos_los_temas()
    res = cargar_json(archivo)
    nuevos = 0
    num = max([r.get("numero") or 0 for r in d["resultados"].values()] + [0])
    for r in res:
        i = r["id"]
        if i not in temas:
            sys.exit(f"Tema desconocido: {i}")
        if r["calificacion"] not in CALIF:
            sys.exit(f"{i}: calificación inválida {r['calificacion']}")
        if r.get("importancia") not in IMPORT + [None, ""]:
            sys.exit(f"{i}: importancia inválida {r.get('importancia')}")
        viejo = d["resultados"].get(i, {})
        e = {"calificacion": r["calificacion"], "falta": r.get("falta", ""), "donde": r.get("donde", ""),
             "completan": r.get("completan", []), "importancia": r.get("importancia") or None,
             "resuelto": r.get("resuelto") or viejo.get("resuelto"), "numero": viejo.get("numero"), "por": por, "fecha": ahora()[:10]}
        if e["calificacion"] != "completo" and not e["numero"] and not e["resuelto"]:
            num += 1
            e["numero"] = num
        d["resultados"][i] = e
        nuevos += 1
    for t in d["tandas"]:
        if t["id"].startswith("muestra"):
            listo = all(d["resultados"].get(i, {}).get("resuelto") or d["resultados"].get(i, {}).get("importancia") == "omitir" for i in t["temas"])
        else:
            listo = all(i in d["resultados"] for i in t["temas"])
        if t["estado"] != "hecha" and listo:
            t.update({"estado": "hecha", "fin": ahora()})
            t["por"] = t["por"] or por
    guardar(d)
    print(f"Cargados {nuevos} resultados.")


def resumen(d):
    temas = todos_los_temas()
    r = d["resultados"]
    por = {c: 0 for c in CALIF}
    for v in r.values():
        por[v["calificacion"]] += 1
    tot_esc = {}
    for tid, t in temas.items():
        e = tot_esc.setdefault(t["escalon"], [0, 0])
        e[0] += 1
        if tid in r:
            e[1] += 1
    return temas, por, tot_esc


def armar_md(d):
    temas, por, tot_esc = resumen(d)
    r = d["resultados"]
    L = ["# Revisión del Programa de Estudio Learn: estado", "",
         "Este archivo lo arma `tools/revision_programa.py` a partir de `revision-programa-learn.json`. No lo edites a mano.", "",
         "## Objetivo", "", d["objetivo"], "", "## Método", "", d["metodo"], "", "## Criterios", ""]
    L += [f"- **{k}**: {v}" for k, v in d["criterios"].items()]
    L += ["", "**Importancia** (opinión de quien revisa, la decide el responsable):", ""]
    L += [f"- **{k}**: {v}" for k, v in d["importancia"].items()]
    L += ["", "## Avance", "", f"Temas a revisar: {len(temas)} (más {d['requisitos']} requisitos administrativos que no se revisan). Revisados: {len(r)}.", "",
          "| Escalón | Temas | Revisados |", "|---|---|---|"]
    L += [f"| {e} | {tot_esc.get(e, [0, 0])[0]} | {tot_esc.get(e, [0, 0])[1]} |" for e in ORDEN_ESC]
    L += ["", "Resultados: " + ", ".join(f"{k}: {v}" for k, v in por.items()) + ".", "",
          "## Tandas", "", "| Tanda | Programa | Temas | Estado | Por |", "|---|---|---|---|---|"]
    L += [f"| {t['id']} | {t['programa']} | {len(t['temas'])} | {t['estado']} | {t['por']} |" for t in d["tandas"]]
    L += ["", "## Incompletos (numerados)", "", "Estado: **hecho** (se escribió o amplió la lección), **espera decisión** (quien revisó propone omitirlo; decide el responsable) o **pendiente** (falta escribirlo).", "",
          "| N.º | Programa | Tema | Tipo | Importancia | Estado | Qué falta o qué se hizo |", "|---|---|---|---|---|---|---|"]
    inc = sorted([(v["numero"], k, v) for k, v in r.items() if v.get("numero")])
    for n, k, v in inc:
        t = temas.get(k, {})
        est = "hecho" if v.get("resuelto") else ("espera decisión" if v.get("importancia") == "omitir" else "pendiente")
        txt = v.get("resuelto") or v.get("falta", "")
        L.append(f"| {n} | {t.get('programa', k.split('/')[0])} | {str(t.get('tema', '')).replace('|', '/')[:90]} | {v['calificacion']} | {v.get('importancia') or ''} | {est} | {str(txt).replace('|', '/').replace(chr(10), ' ')[:200]} |")
    L += ["", "## Ids reservados", "", d["ids"]]
    if d.get("para_unir"):
        L += ["", "## Repetidos para unir (cada tema tiene que quedar escrito una sola vez)", ""] + [f"- {x}" for x in d["para_unir"]]
    L += ["", "## Decisiones del responsable", ""] + [f"- {x}" for x in d["decisiones"]]
    L += ["", "## Espera decisión del responsable", ""] + [f"- {x}" for x in d["pendiente_responsable"]]
    sig = next((t["id"] for t in d["tandas"] if libre(t)), "ninguna")
    L += ["", "## Próximo paso", "", d["proximo_paso"].replace("{tanda}", sig), ""]
    return "\n".join(L)


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        return
    por = a[a.index("--por") + 1] if "--por" in a else ""
    if a[0] == "init":
        if EST.exists():
            sys.exit("Ya existe el status.")
        temas = todos_los_temas()
        C = cargar_json(RAIZ / "data" / "carreras.json")
        req = sum(len(m.get("temas_requisito") or []) for p in C["programas"] if not p.get("sintesis") for m in p.get("modulos", []))
        d = cargar_json(a[1])
        d.update({"requisitos": req, "tandas": armar_tandas(temas), "resultados": {}})
        guardar(d)
        return
    d = cargar_json(EST)
    sincronizar(d)
    if a[0] == "estado":
        temas, por_c, tot = resumen(d)
        print(f"{len(d['resultados'])} de {len(temas)} temas revisados; {por_c}")
        print("Próxima tanda libre:", next((t["id"] for t in d["tandas"] if libre(t)), "ninguna"))
    elif a[0] == "tomar":
        cmd_tomar(d, a[1], por or sys.exit("Falta --por"))
    elif a[0] == "soltar":
        cmd_soltar(d, a[1])
    elif a[0] == "temas":
        cmd_temas(d, a[1])
    elif a[0] == "cargar":
        cmd_cargar(d, a[1], por or sys.exit("Falta --por"))
    elif a[0] == "md":
        guardar(d)
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
