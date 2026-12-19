"""Arma la carpeta de trabajo para escribir módulos de programas pendientes.

Uso, desde la raíz del repo:  python3 tools/modulos/armar_entrada.py
Carpeta: variable LEARN_TRABAJO (por defecto /tmp/learnwork/c). Escribe ahí:
- todos.json: un registro por módulo de carreras.json (id C-PPMM, programa, url, temas oficiales, lista de módulos).
- terminos_existentes.json y variantes_existentes.json: para no repetir términos del diccionario.
- out/ vacía para las lecciones nuevas.
"""
import json, os

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
T = os.environ.get("LEARN_TRABAJO", "/tmp/learnwork/c")
os.makedirs(os.path.join(T, "out"), exist_ok=True)
car = json.load(open(os.path.join(R, "data", "carreras.json")))
todos = []
for pos, p in enumerate(car["programas"], 1):
    pi = p.get("pp", pos)  # número de programa: el campo "pp" si lo tiene, si no su posición
    nombres = [m["titulo"] for m in p.get("modulos", [])]
    for mi, m in enumerate(p.get("modulos", []), 1):
        todos.append({
            "id": f"C-{pi:02d}{mi:02d}", "programa_id": p["id"], "programa": p["nombre"],
            "institucion": p["institucion"], "url_programa": p["url"], "nota_programa": p.get("nota", ""),
            "modulo_numero": mi, "modulo_titulo": m["titulo"], "temas": m.get("temas", []),
            "modulos_del_programa": nombres,
        })
json.dump(todos, open(os.path.join(T, "todos.json"), "w"), ensure_ascii=False, indent=1)
dic = json.load(open(os.path.join(R, "data", "diccionario.json")))["terminos"]
json.dump([t["id"] for t in dic], open(os.path.join(T, "terminos_existentes.json"), "w"), ensure_ascii=False)
var = sorted({t["termino"].lower() for t in dic} | {v.lower() for t in dic for v in t.get("variantes", [])})
json.dump(var, open(os.path.join(T, "variantes_existentes.json"), "w"), ensure_ascii=False)
pend = [l.split()[0] for l in open(os.path.join(R, "tools", "pendientes_programas.txt")) if l.startswith("C-")]
print(f"{len(todos)} módulos en todos.json · {len(dic)} términos · pendientes: {len(pend)}, el próximo es {pend[0] if pend else 'ninguno'}")
