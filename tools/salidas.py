"""Genera la "salida" de los bloques de código Python de las lecciones.

Corre cada bloque `codigo` que parece Python, en una carpeta temporal y con tiempo
límite, y guarda lo que imprime en el campo `salida` del bloque. La web la muestra
debajo del código, como en una terminal.

- Solo agrega o actualiza `salida`; si un bloque no corre (le falta una biblioteca,
  pide una clave de API, usa internet o tarda demasiado) lo deja como está.
- No corre bloques que llaman a servicios de afuera (Claude, OpenAI, Gemini, etc.).
- Uso: python3 tools/salidas.py [ID-de-leccion ...]
"""
import json, os, pathlib, re, subprocess, sys, tempfile

RAIZ = pathlib.Path(__file__).resolve().parent.parent
LECCIONES = RAIZ / "data" / "lecciones"
NO_CORRER = re.compile(r"\b(anthropic|openai|google|genai|voyageai|flask|requests|datasets|peft|trl|transformers|torch|mcp|input\()", re.I)
PLANTILLA = re.compile(r"^\s*\.\.\.\s*(#.*)?$|\.glob\(|pathlib\.Path\(", re.M)
MAX_LINEAS, MAX_ANCHO = 30, 160


def es_python(codigo):
    if re.search(r"^\s*(curl|git|claude|export|npm|ollama|codex|pip)\b", codigo, re.M) and "def " not in codigo:
        return False
    if codigo.lstrip().startswith(("{", "[", "---", "#!/bin", "name:", "<")):
        return False
    return bool(re.search(r"^\s*(import |from \w+ import|def |class |print\()", codigo, re.M))


def correr(codigo):
    with tempfile.TemporaryDirectory() as tmp:
        archivo = pathlib.Path(tmp, "bloque.py")
        archivo.write_text(codigo, encoding="utf-8")
        env = {"PATH": os.environ.get("PATH", ""), "HOME": tmp, "MPLBACKEND": "Agg",
               "PYTHONHASHSEED": "0", "PYTHONIOENCODING": "utf-8", "LANG": "C.UTF-8"}
        try:
            r = subprocess.run([sys.executable, "-I", str(archivo)], cwd=tmp, env=env,
                               capture_output=True, text=True, timeout=30)
        except subprocess.TimeoutExpired:
            return None, "tardó demasiado"
    if r.returncode != 0:
        ult = (r.stderr.strip().splitlines() or ["error"])[-1]
        return None, ult[:120]
    texto = r.stdout
    if not texto.strip() and "unittest" in codigo:
        texto = r.stderr
    texto = "\n".join(l.rstrip() for l in texto.rstrip().splitlines())
    if not texto.strip():
        return None, "no imprime nada"
    lineas = texto.splitlines()
    lineas = [l if len(l) <= MAX_ANCHO else l[:MAX_ANCHO - 1] + "…" for l in lineas]
    if len(lineas) > MAX_LINEAS:
        lineas = lineas[:MAX_LINEAS] + [f"… ({len(lineas) - MAX_LINEAS} líneas más)"]
    return "\n".join(lineas), None


def main(ids):
    total = cambios = 0
    for ruta in sorted(LECCIONES.glob("*.json")):
        if ids and ruta.stem not in ids:
            continue
        texto = ruta.read_text(encoding="utf-8")
        datos = json.loads(texto)
        sangria = 1 if texto.startswith('{\n "') else 2   # se respeta el formato de cada archivo
        fin = "\n" if texto.endswith("\n") else ""
        tocado = False
        for b in datos.get("bloques", []):
            if b.get("tipo") != "codigo" or not es_python(b.get("codigo", "")):
                continue
            # plantillas para completar (una función con "...") o código que lee archivos del proyecto
            if NO_CORRER.search(b["codigo"]) or PLANTILLA.search(b["codigo"]):
                continue
            total += 1
            salida, motivo = correr(b["codigo"])
            if salida is None:
                print(f"  {ruta.stem} · {b.get('titulo', '')[:50]}: sin salida ({motivo})")
                continue
            if b.get("salida") != salida:
                b["salida"] = salida
                tocado = True
                cambios += 1
        if tocado:
            ruta.write_text(json.dumps(datos, ensure_ascii=False, indent=sangria) + fin, encoding="utf-8")
    print(f"Bloques Python corridos: {total}. Salidas nuevas o cambiadas: {cambios}.")


if __name__ == "__main__":
    main(set(sys.argv[1:]))
