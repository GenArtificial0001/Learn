"""Arma el listado alfabético con el estado de cada término del diccionario.

Uso:
  python3 tools/diccionario_estado.py            # escribe docs/diccionario-estado.md
  python3 tools/diccionario_estado.py --revisar  # sale con 1 si el listado no está al día

Sirve para retomar el trabajo del diccionario desde cualquier sesión (persona u otra IA):
dice, palabra por palabra, qué tiene y qué le falta, cuál es la próxima tanda de videos
y qué términos esperan en la cola de pendientes. No se edita a mano: se regenera después
de cada tanda (ver docs/specs/diccionario.md).
"""
import json
import os
import sys
import unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(RAIZ, "data")
SALIDA = os.path.join(RAIZ, "docs", "diccionario-estado.md")
TANDA_VIDEOS = 25  # términos por tanda de videos de YouTube


def leer(nombre, defecto=None):
    try:
        with open(os.path.join(DATA, nombre), encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return defecto


def clave_alfabetica(s):
    s = unicodedata.normalize("NFKD", s.lower())
    return "".join(c for c in s if not unicodedata.combining(c))


def celda(s):
    return str(s).replace("|", "\\|").replace("\n", " ")


def tiene_tabla_tecnologias(t):
    return any(b.get("tipo") == "tabla" and "ecnolog" in str(b.get("titulo", "")) for b in t.get("visual", []))


def tiene_fuentes(t):
    texto = t.get("explicacion", "") + " ".join(str(b.get("pie", "")) for b in t.get("visual", []))
    return "https://" in texto


def desarrollo(t):
    """completo: corto, explicación larga, analogía, un visual y fuentes. básico: le falta algo de eso."""
    ok = (t.get("corto") and len(t.get("explicacion", "")) >= 400 and t.get("analogia")
          and t.get("visual") and tiene_fuentes(t))
    return "completo" if ok else "básico"


def armar():
    d = leer("diccionario.json")
    usos = leer("diccionario_usos.json", {"usos": {}}).get("usos", {})
    pend = leer("diccionario_pendientes.json", {"pendientes": []}).get("pendientes", [])
    cand = leer("videos_candidatos.json", {}).get("terminos", {})
    terminos = sorted(d["terminos"], key=lambda t: (clave_alfabetica(t["termino"]), t["id"]))

    filas, faltan_videos = [], []
    cuenta = {"total": len(terminos), "completo": 0, "videos": 0, "tabla": 0, "herr_sin_tabla": 0, "revisado": 0}
    for t in terminos:
        tipo = t.get("tipo", "concepto")
        estado = t.get("estado", "activo")
        dev = desarrollo(t)
        tabla = tiene_tabla_tecnologias(t)
        nv = len(t.get("videos", []))
        n_usos = usos.get(t["id"], {}).get("total", 0)
        falta = []
        if dev == "básico":
            falta.append("ampliar")
        if tipo == "herramienta" and not tabla:
            falta.append("tabla de tecnologías")
            cuenta["herr_sin_tabla"] += 1
        if tipo in ("herramienta", "modelo", "empresa") and not t.get("revisado"):
            falta.append("fecha de revisión")
        if not nv:
            falta.append("videos" + (" (candidatos cargados)" if t["id"] in cand else ""))
            faltan_videos.append((n_usos, t))
        cuenta["completo"] += dev == "completo"
        cuenta["videos"] += nv > 0
        cuenta["tabla"] += tabla
        cuenta["revisado"] += bool(t.get("revisado"))
        estado_txt = estado if estado == "activo" else f"{estado} → {t['reemplazo']}" if t.get("reemplazo") else estado
        filas.append("| " + " | ".join(celda(x) for x in (
            t["termino"], t["id"], tipo, estado_txt, dev, "sí" if tabla else ("falta" if tipo == "herramienta" else "—"),
            nv or "pendiente", t.get("revisado", "—"), n_usos, ", ".join(falta) or "nada")) + " |")

    # Próxima tanda de videos: los más usados en lecciones primero (desempate alfabético).
    faltan_videos.sort(key=lambda x: (-x[0], clave_alfabetica(x[1]["termino"])))
    proxima = faltan_videos[:TANDA_VIDEOS]

    L = []
    L.append("# Estado del diccionario, palabra por palabra")
    L.append("")
    L.append("Este archivo lo genera `python3 tools/diccionario_estado.py`; no lo edites a mano. "
             "Se regenera después de cada tanda de términos o de videos, así cualquier sesión (persona u otra IA) "
             "sabe exactamente qué tiene y qué le falta a cada palabra. Cómo se trabaja: "
             "[docs/specs/diccionario.md](specs/diccionario.md).")
    L.append("")
    L.append(f"Generado con los datos del diccionario actualizados al {d.get('actualizado', '?')}.")
    L.append("")
    L.append("## Resumen")
    L.append("")
    L.append(f"- **Términos**: {cuenta['total']}.")
    L.append(f"- **Con enlaces de YouTube**: {cuenta['videos']}. **Sin enlaces todavía**: {cuenta['total'] - cuenta['videos']}.")
    L.append(f"- **Desarrollo completo** (explicación larga, analogía, visual y fuentes): {cuenta['completo']}. "
             f"**Básico** (tiene definición, explicación y un visual, pero le falta analogía, fuentes o extensión): {cuenta['total'] - cuenta['completo']}.")
    L.append(f"- **Con tabla de tecnologías utilizadas**: {cuenta['tabla']}. Herramientas que todavía no la tienen: {cuenta['herr_sin_tabla']}.")
    L.append(f"- **Con fecha de revisión**: {cuenta['revisado']}.")
    L.append(f"- **En la cola de pendientes** (todavía no están en el diccionario): {len(pend)}.")
    L.append("")
    L.append("## Próxima tanda de videos")
    L.append("")
    L.append(f"Los {len(proxima)} términos sin videos que más aparecen en las lecciones. "
             "Se buscan candidatos reales en YouTube, se cargan en `data/videos_candidatos.json` → `terminos` "
             "y la acción Videos elige los mejores con el mismo criterio que las lecciones.")
    L.append("")
    for n, t in proxima:
        extra = " (candidatos ya cargados)" if t["id"] in cand else ""
        L.append(f"1. {t['termino']} (`{t['id']}`), en {n} lecciones{extra}")
    L.append("")
    L.append("## Cola de pendientes")
    L.append("")
    L.append("Palabras y herramientas detectadas que todavía no están en el diccionario (`data/diccionario_pendientes.json`). "
             "Al publicar una, sale de la cola.")
    L.append("")
    for p in sorted(pend, key=lambda p: clave_alfabetica(p["termino"])):
        alias = f" (también: {', '.join(p.get('alias', []))})" if p.get("alias") else ""
        L.append(f"- {p['termino']}{alias}: {p['tipo']}, detectado {p['detectado']}")
    L.append("")
    L.append("## Listado alfabético")
    L.append("")
    L.append("Columnas: tipo (concepto, modelo, herramienta o empresa), estado (activo, renombrado o discontinuado), "
             "desarrollo, tabla de tecnologías (solo para herramientas), cantidad de videos, fecha de la última revisión, "
             "en cuántas lecciones aparece y qué le falta.")
    L.append("")
    L.append("| Término | id | Tipo | Estado | Desarrollo | Tabla de tecnologías | Videos | Revisado | Lecciones | Le falta |")
    L.append("|---|---|---|---|---|---|---|---|---|---|")
    L.extend(filas)
    return "\n".join(L) + "\n"


def main():
    texto = armar()
    if "--revisar" in sys.argv:
        try:
            actual = open(SALIDA, encoding="utf-8").read()
        except FileNotFoundError:
            actual = ""
        if actual != texto:
            print("docs/diccionario-estado.md no está al día: corré python3 tools/diccionario_estado.py")
            sys.exit(1)
        print("OK: docs/diccionario-estado.md al día")
        return
    with open(SALIDA, "w", encoding="utf-8") as f:
        f.write(texto)
    print(f"Listo: {SALIDA}")


if __name__ == "__main__":
    main()
