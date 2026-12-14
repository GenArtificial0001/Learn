"""Genera data/temario.json a partir del plan en Markdown (uso único o para regenerar).

Uso: python3 tools/generar_temario.py ruta/plan.md data/temario.json
"""
import json, re, sys

FUENTES = {
    "Berkeley": "UC Berkeley CS188",
    "Stanford229": "Stanford CS229",
    "Stanford224N": "Stanford CS224N",
    "MIT": "MIT 6.S191",
    "Tokio": "Universidad de Tokio (Matsuo-Iwasawa)",
    "Tsinghua": "Universidad Tsinghua (IIIS)",
    "UTN": "UTN, Licenciatura en IA (Plan 2026)",
}

def main(src, dst):
    bloques, bloque, modulo = [], None, None
    for line in open(src, encoding="utf-8"):
        line = line.rstrip()
        m = re.match(r"^## (Bloque \w+): (.+)$", line)
        if m:
            bloque = {"id": m.group(1).split()[1], "titulo": m.group(2), "modulos": []}
            bloques.append(bloque)
            continue
        m = re.match(r"^### (.+?)(?: \((.+)\)| \[(.+)\])?$", line)
        if m and bloque:
            modulo = {"titulo": m.group(1), "base": (m.group(2) or m.group(3) or ""), "lecciones": [], "nota": ""}
            modulo["id"] = f"M{len([x for b in bloques for x in b['modulos']]) + 1:02d}"
            bloque["modulos"].append(modulo)
            continue
        m = re.match(r"^- (L-\d{3}) (.+?)(?: \[(.+)\])?$", line)
        if m and modulo:
            fuentes = [f.strip() for f in (m.group(3) or "").split(",") if f.strip()]
            modulo["lecciones"].append({"id": m.group(1), "titulo": m.group(2), "fuentes": fuentes})
            continue
        m = re.match(r"^- (Sin lecciones propias.+|La ordenanza.+)$", line)
        if m and modulo:
            modulo["nota"] = m.group(1)
    out = {
        "titulo": "Temario de Inteligencia Artificial",
        "descripcion": "Programas internacionales como base (Berkeley, Stanford, MIT, Tokio, Tsinghua) y la Licenciatura en IA de la UTN como referencia local.",
        "fuentes": FUENTES,
        "bloques": bloques,
    }
    # Bloque N: temas nuevos salidos de las noticias
    out["bloques"].append({"id": "N", "titulo": "Temas nuevos salidos de las noticias", "modulos": [
        {"id": "MN", "titulo": "Novedades convertidas en lección", "base": "noticias del día", "lecciones": [], "nota": ""}]})
    json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    n = sum(len(m["lecciones"]) for b in bloques for m in b["modulos"])
    print(f"{len(bloques)} bloques, {n} lecciones")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
