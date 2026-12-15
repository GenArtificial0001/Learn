#!/usr/bin/env python3
"""Graba el audio de las lecciones y novedades con Piper (texto a voz libre que corre sin internet).

Uso (desde la raíz del repo):
    node tools/audio/segmentos.js > /tmp/segmentos.json
    python3 tools/audio/grabar.py /tmp/segmentos.json --modelo voces/es_AR-daniela-high.onnx

Solo graba lo que falta o cambió (compara la "huella" del texto) y borra el audio de lo que ya no existe.
Escribe audio/lecciones/*.mp3, audio/noticias/*.mp3 y audio/indice.json, que lee la web.
Necesita: pip install piper-tts  y  ffmpeg.
--prueba graba tonos en vez de voz (para probar sin el modelo; no subir ese audio).
"""
import argparse
import array
import json
import math
import os
import re
import subprocess
import sys
import tempfile
import time
import wave
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
INDICE = RAIZ / "audio" / "indice.json"
KBPS = "40k"  # mp3 mono: buena calidad para voz y archivos chicos (unos 300 KB por minuto)

VOCES = {
    "es_AR-daniela-high": {"nombre": "Daniela", "pais": "Argentina"},
    "es_MX-claude-high": {"nombre": "Claude", "pais": "México"},
    "es_ES-davefx-medium": {"nombre": "Davefx", "pais": "España"},
}


def leer_json(p, defecto):
    try:
        return json.loads(Path(p).read_text(encoding="utf-8"))
    except FileNotFoundError:
        return defecto


class VozPrueba:
    """Tonos en vez de voz: un segundo cada 15 letras."""

    sample_rate = 22050

    def pcm(self, texto):
        n = int(self.sample_rate * max(0.4, len(texto) / 15))
        return array.array("h", (int(3000 * math.sin(2 * math.pi * 330 * k / self.sample_rate)) for k in range(n))).tobytes()


class VozPiper:
    def __init__(self, modelo):
        from piper_tts import PiperVoice  # import tardío: solo hace falta para grabar de verdad

        self.voz = PiperVoice.load(modelo)
        self.sample_rate = self.voz.config.sample_rate

    def pcm(self, texto):
        return b"".join(c.audio_int16_bytes for c in self.voz.synthesize(texto))


def grabar_item(voz, item, destino):
    sr = voz.sample_rate
    pcm = bytearray()
    marcas = []
    for s in item["segmentos"]:
        marcas.append(round(len(pcm) / 2 / sr, 2))
        pcm += voz.pcm(s["texto"])
        pcm += b"\x00\x00" * int(sr * float(s.get("pausa", 0.45)))
    dur = round(len(pcm) / 2 / sr, 2)
    destino.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "a.wav"
        with wave.open(str(wav), "wb") as f:
            f.setnchannels(1)
            f.setsampwidth(2)
            f.setframerate(sr)
            f.writeframes(bytes(pcm))
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav), "-ac", "1", "-codec:a", "libmp3lame", "-b:a", KBPS,
             "-metadata", "title=" + item["titulo"], "-metadata", "artist=Learn · Inteligencia artificial", str(destino)],
            check=True,
        )
    return dur, marcas


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("segmentos")
    ap.add_argument("--modelo", help="archivo .onnx de la voz Piper")
    ap.add_argument("--prueba", action="store_true")
    ap.add_argument("--maximo", type=int, default=0, help="grabar como mucho N ítems en esta corrida (0 = todos)")
    ap.add_argument("--minutos", type=float, default=0, help="dejar de empezar ítems nuevos pasados N minutos (0 = sin límite); lo que falta queda para la próxima corrida")
    a = ap.parse_args()

    datos = leer_json(a.segmentos, None)
    if not datos or not isinstance(datos.get("items"), list):
        sys.exit("segmentos inválidos")
    if a.prueba:
        voz, modelo = VozPrueba(), "prueba"
    else:
        if not a.modelo:
            sys.exit("falta --modelo")
        voz, modelo = VozPiper(a.modelo), Path(a.modelo).name.removesuffix(".onnx")

    idx = leer_json(INDICE, {"voz": {}, "items": {}})
    items_idx = idx.setdefault("items", {})
    vigentes = set()
    pendientes = []
    for it in datos["items"]:
        clave, archivo = it["clave"], it["archivo"]
        if not re.fullmatch(r"audio/(lecciones|noticias)/[A-Za-z0-9._-]+\.mp3", archivo):
            print("archivo inválido, se saltea:", archivo, file=sys.stderr)
            continue
        vigentes.add(clave)
        ya = items_idx.get(clave)
        if ya and ya.get("huella") == it["huella"] and ya.get("modelo") == modelo and ya.get("archivo") == archivo and (RAIZ / archivo).exists():
            continue
        if it["segmentos"]:
            pendientes.append(it)

    # lo que ya no está en la web
    for clave in [c for c in items_idx if c not in vigentes]:
        viejo = items_idx.pop(clave)
        p = RAIZ / viejo.get("archivo", "")
        if viejo.get("archivo", "").startswith("audio/") and p.is_file():
            p.unlink()
        print("borrado:", clave)

    if a.maximo:
        pendientes = pendientes[: a.maximo]
    inicio, grabados = time.monotonic(), []
    for n, it in enumerate(pendientes, 1):
        if a.minutos and time.monotonic() - inicio > a.minutos * 60:
            print(f"se terminó el tiempo de esta corrida: quedan {len(pendientes) - len(grabados)} para la próxima", flush=True)
            break
        grabados.append(it["clave"])
        print(f"[{n}/{len(pendientes)}] grabando {it['clave']} ({len(it['segmentos'])} partes)", flush=True)
        dur, marcas = grabar_item(voz, it, RAIZ / it["archivo"])
        items_idx[it["clave"]] = {
            "archivo": it["archivo"], "tipo": it["tipo"], "titulo": it["titulo"], "dur": dur,
            "huella": it["huella"], "modelo": modelo, "marcas": marcas,
        }

    if not a.prueba:
        idx["voz"] = dict(VOCES.get(modelo, {"nombre": modelo, "pais": ""}), modelo=modelo, motor="Piper")
    else:
        idx["voz"] = {"nombre": "Prueba", "pais": "", "modelo": "prueba", "motor": "tonos"}
    idx["items"] = dict(sorted(items_idx.items()))
    INDICE.parent.mkdir(parents=True, exist_ok=True)
    INDICE.write_text(json.dumps(idx, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    total = sum(os.path.getsize(RAIZ / v["archivo"]) for v in idx["items"].values() if (RAIZ / v["archivo"]).exists())
    quedan = len(pendientes) - len(grabados)
    if os.environ.get("GITHUB_ENV"):
        with open(os.environ["GITHUB_ENV"], "a") as f:
            f.write(f"QUEDAN={quedan}\n")
    print(f"listo: {len(grabados)} grabados, quedan {quedan}, {len(idx['items'])} con audio, {total / 1e6:.1f} MB en total")


if __name__ == "__main__":
    main()
