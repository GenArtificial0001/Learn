#!/usr/bin/env python3
"""Pone la clave del asistente de IA en assets/js/asistente-config.js, solo en la copia que se publica.

Lo corre la acción "Publicar" (.github/workflows/publicar.yml) después de bajar el repositorio y antes de
subir la web a GitHub Pages. La clave sale del secreto del repositorio GEMINI_API_KEY (variable de entorno).
El archivo del repositorio no cambia: en main "clave" queda siempre vacía.

    GEMINI_API_KEY=... python3 tools/asistente_clave.py     # completa la clave
    python3 tools/asistente_clave.py --revisar              # solo revisa que en el repo esté vacía (lo usa validar.py)

Ver docs/specs/asistente.md.
"""
import os
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
CONFIG = RAIZ / "assets" / "js" / "asistente-config.js"
LINEA = re.compile(r'^(\s*clave:\s*)"(.*)"(,.*)$', re.M)
FORMATO = re.compile(r"^[A-Za-z0-9_\-.]{20,200}$")


def revisar() -> list:
    s = CONFIG.read_text(encoding="utf-8")
    m = LINEA.findall(s)
    if len(m) != 1:
        return [f"{CONFIG.relative_to(RAIZ)}: tiene que haber una sola línea 'clave: \"\",'"]
    if m[0][1]:
        return [f"{CONFIG.relative_to(RAIZ)}: la clave tiene que quedar vacía en el repositorio (la pone la acción Publicar con el secreto GEMINI_API_KEY)"]
    return []


def main() -> int:
    if "--revisar" in sys.argv:
        errores = revisar()
        for e in errores:
            print("ERROR:", e)
        return 1 if errores else 0
    clave = os.environ.get("GEMINI_API_KEY", "").strip()
    if not clave:
        print("Sin secreto GEMINI_API_KEY: el asistente se publica sin clave (responde solo con el diccionario y las lecciones).")
        return 0
    if not FORMATO.match(clave):
        print("ERROR: el secreto GEMINI_API_KEY no tiene formato de clave (solo letras, números, guiones y puntos). No se publica la clave.")
        return 1
    s = CONFIG.read_text(encoding="utf-8")
    nuevo, n = LINEA.subn(lambda m: f'{m.group(1)}"{clave}"{m.group(3)}', s)
    if n != 1:
        print("ERROR: no encontré la línea de la clave en asistente-config.js.")
        return 1
    CONFIG.write_text(nuevo, encoding="utf-8")
    print("Clave del asistente puesta en la copia que se publica.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
