"""Mide las charlas de data/charlas.json sin gastar tokens (lo corre la acción Videos).

Por cada charla comprueba con el oEmbed de YouTube su URL y sus alternativas (si las tiene),
mide vistas y "me gusta" (con la API de datos de YouTube si hay YOUTUBE_API_KEY; si no, leyendo
la página del video) y se queda con la que anda y tiene más vistas. Guarda canal, vistas,
me_gusta y medido. Si ninguna anda, marca "no_disponible": true y la web no la muestra.
Nunca inventa cifras: si no se pudieron leer, quedan sin cifra.

    python3 tools/medir_charlas.py            # todas
    python3 tools/medir_charlas.py --sin-red  # solo revisa el archivo
"""
import json
import os
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import verificar_videos as vv  # noqa: E402

ARCHIVO = vv.DATA / "charlas.json"


def main():
    sin_red = "--sin-red" in sys.argv
    doc = vv.leer(ARCHIVO, None)
    if not doc:
        print("No hay data/charlas.json")
        return
    clave = os.environ.get("YOUTUBE_API_KEY", "").strip()
    charlas = doc.get("charlas", [])
    ids = sorted({vv.URL_OK.fullmatch(u).group(1) for c in charlas for u in [c["url"], *c.get("alternativas", [])] if vv.URL_OK.fullmatch(u)})
    if sin_red:
        print(f"{len(charlas)} charlas, {len(ids)} videos (sin red, no se mide nada)")
        return
    api = vv.cifras_api(ids, clave) if clave else {}
    cambios = 0
    for c in charlas:
        opciones = []
        for u in [c["url"], *c.get("alternativas", [])]:
            m = vv.URL_OK.fullmatch(u)
            if not m:
                continue
            vid = m.group(1)
            est, dat = vv.oembed(vid)
            time.sleep(0.3)
            if est == "roto":
                continue
            if vid in api:
                vistas, gusta, insertable, subs = api[vid]
                if not insertable:
                    continue
            else:
                vistas, gusta = vv.cifras_pagina(vid) if est == "ok" else (None, None)
                subs = None
            opciones.append({"url": u, "canal": (dat or {}).get("author_name") if est == "ok" else None, "vistas": vistas, "me_gusta": gusta, "suscriptores": subs})
        antes = json.dumps(c, sort_keys=True)
        if not opciones:
            c["no_disponible"] = True
        else:
            c.pop("no_disponible", None)
            mejor = max(opciones, key=lambda o: o["vistas"] or -1)
            if mejor["url"] != c["url"]:
                c["alternativas"] = [u for u in [c["url"], *c.get("alternativas", [])] if u != mejor["url"]]
                c["url"] = mejor["url"]
            if mejor["canal"]:
                c["canal"] = mejor["canal"]
            for k in ("vistas", "me_gusta", "suscriptores"):
                if isinstance(mejor[k], int):
                    c[k] = mejor[k]
                else:
                    c.pop(k, None)
            if "vistas" in c:
                c["medido"] = vv.HOY
            else:
                c.pop("medido", None)
        if json.dumps(c, sort_keys=True) != antes:
            cambios += 1
    if cambios:
        doc["actualizado"] = vv.HOY
        vv.escribir(ARCHIVO, doc)
    print(f"charlas: {len(charlas)}, cambiaron {cambios}, sin video disponible {sum(1 for c in charlas if c.get('no_disponible'))}")


if __name__ == "__main__":
    main()
