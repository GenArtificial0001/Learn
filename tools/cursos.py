"""Los cursos certificables de Learn y sus módulos, armados a partir de los datos.

Es la misma lista que arma assets/js/app.js (función cursosCertificables) para la sección Certificación:
- temario-a, temario-b y temario-c: los bloques del temario, con sus módulos (el bloque N, de temas salidos de noticias, no es un curso: crece todos los días);
- carrera: la Carrera de AI Engineer, con sus módulos;
- practica: Aprendé a usar, con cada ruta como módulo;
- un curso por programa de Carreras (id del programa), con sus módulos.
Un curso se puede certificar cuando todas sus lecciones están publicadas.

Uso: python3 tools/cursos.py   (imprime la lista)
"""
import json
import os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _cargar(nombre):
    with open(os.path.join(RAIZ, "data", nombre), encoding="utf-8") as f:
        return json.load(f)


def cursos():
    tem = _cargar("temario.json")
    car = _cargar("carreras.json")
    pra = _cargar("practica.json")
    idx = _cargar(os.path.join("lecciones", "indice.json"))
    publicadas = {l["id"] for l in (idx["lecciones"] if isinstance(idx, dict) else idx)}
    out = []
    for i, b in enumerate(tem["bloques"], 1):
        # el bloque N (temas salidos de las noticias) crece todos los días; desde el 23/12/2026 también es un curso con
        # examen final (pedido del responsable: todos los módulos con preguntas de examen)
        out.append({"id": "temario-" + b["id"].lower(), "titulo": f"Programa Unificado de IA · {i}. {b['titulo']}",
                    "modulos": [{"id": m["id"], "titulo": m["titulo"], "lecciones": [l["id"] for l in m["lecciones"]]} for m in b["modulos"]]})
    out.append({"id": "carrera", "titulo": car["titulo"],
                "modulos": [{"id": m["id"], "titulo": m["titulo"], "lecciones": [l["id"] for l in m["lecciones"]]} for m in car["modulos"]]})
    out.append({"id": "practica", "titulo": "Programa de Empresas",
                "modulos": [{"id": r["id"], "titulo": r["titulo"], "lecciones": [l["id"] for l in r["lecciones"]]} for r in pra["rutas"]]})
    # una tecnología del Programa de Empresas = un curso con examen final y Certificación propios (23/12/2026)
    for r in pra["rutas"]:
        out.append({"id": "practica-" + r["id"], "titulo": f"Programa de Empresas: {r['titulo']}", "parte": True,
                    "modulos": [{"id": "M01", "titulo": r["titulo"], "lecciones": [l["id"] for l in r["lecciones"]]}]})
    for p in car["programas"]:
        mods = []
        for i, m in enumerate(p.get("modulos", []), 1):
            # materia con lección propia, o con desarrollo + "Estudialo en Learn" (lecciones que ya existen)
            mods.append({"id": f"M{i:02d}", "titulo": m["titulo"], "lecciones": [m["leccion"]] if m.get("leccion") else list(m.get("estudialo") or [])})
        out.append({"id": p["id"], "titulo": f"{p['institucion']} · {p['nombre']}", "modulos": mods,
                    "pendientes": sum(1 for m in p.get("modulos", []) if not m.get("leccion") and not m.get("estudialo"))})
    for c in out:
        todas = [l for m in c["modulos"] for l in m["lecciones"]]
        c["lecciones"] = todas
        c["completo"] = bool(todas) and all(l in publicadas for l in todas) and not c.get("pendientes")
    return out


if __name__ == "__main__":
    cs = cursos()
    for c in cs:
        print(f"{c['id']:40s} {len(c['modulos']):3d} módulos {len(c['lecciones']):4d} lecciones {'completo' if c['completo'] else 'incompleto'}")
    print(len(cs), "cursos,", sum(c["completo"] for c in cs), "completos")
