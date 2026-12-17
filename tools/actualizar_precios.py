#!/usr/bin/env python3
"""Revisión semanal de los precios del contador "Dinero ahorrado" (data/carreras.json).

Corre los domingos en la acción de GitHub "Videos", sin gastar tokens:

1. Actualiza la cotización del dólar oficial (valor vendedor) desde DolarApi.
2. Abre la página oficial de cada programa con precio y se fija si el monto todavía aparece:
   - si aparece, le pone la fecha de hoy en "consultado";
   - si la página carga pero el monto ya no está, lo marca con "revisar" (fecha) para que se revise a mano;
   - si la página no carga (o arma el precio con JavaScript), no toca nada.
   Nunca cambia un monto por su cuenta: un precio nuevo lo carga una persona (o Claude) leyendo la página.
   Si el costo tiene "buscar", busca esa cifra (la cuota o la tarifa que publica la fuente) en vez del monto.
   Los precios "estimado" (curso similar para un programa que no publica precio) se revisan igual, en la página del curso similar.
3. Deja el resumen en data/precios_revision.json.

Uso: python3 tools/actualizar_precios.py
"""
import datetime
import html
import json
import os
import re
import urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARRERAS = os.path.join(RAIZ, "data", "carreras.json")
RESUMEN = os.path.join(RAIZ, "data", "precios_revision.json")
DOLAR = "https://dolarapi.com/v1/dolares/oficial"
AR = datetime.timezone(datetime.timedelta(hours=-3))
HOY = datetime.datetime.now(AR).date().isoformat()
UA = "Mozilla/5.0 (X11; Linux x86_64) LearnPrecios/1.0"


def pedir(url, tiempo=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "es-AR,es;q=0.9,en;q=0.8"})
    with urllib.request.urlopen(req, timeout=tiempo) as r:
        return r.read().decode(r.headers.get_content_charset() or "utf-8", "replace")


def formas(monto):
    """Cómo puede estar escrito el monto en una página: 240.100, 240,100, 240100, 240 100."""
    n = int(round(monto))
    base = f"{n:,}"
    return {base, base.replace(",", "."), base.replace(",", " "), base.replace(",", "\u202f"), str(n)}


def aparece(monto, texto):
    for f in formas(monto):
        if re.search(r"(?<![\d.,])" + re.escape(f) + r"(?![\d])", texto):
            return True
    return False


def main():
    raw = open(CARRERAS, encoding="utf-8").read()
    c = json.loads(raw)
    resumen = {"revisado": HOY, "cotizacion": None, "confirmados": [], "revisar": [], "sin_respuesta": []}

    # 1) dólar oficial
    try:
        d = json.loads(pedir(DOLAR))
        venta = float(d["venta"])
        fecha = str(d.get("fechaActualizacion", ""))[:10] or HOY
        if venta > 0:
            c["cotizacion"] = {
                "usd_ars": int(venta) if venta == int(venta) else venta,
                "tipo": "dólar oficial, valor vendedor",
                "fuente": DOLAR,
                "fecha": fecha,
            }
            resumen["cotizacion"] = c["cotizacion"]
    except Exception as e:  # sin red o la API cambió: queda la cotización anterior
        resumen["cotizacion"] = f"sin respuesta ({type(e).__name__}); queda la anterior"

    # 2) precios
    cache = {}
    for p in c.get("programas", []):
        k = p.get("costo") or {}
        if k.get("sin_precio") or not k.get("fuente") or not k.get("monto"):
            continue  # sin precio o gratis: nada que comparar
        url = k["fuente"]
        if url not in cache:
            try:
                texto = html.unescape(pedir(url))
                cache[url] = re.sub(r"<[^>]+>", " ", texto)
            except Exception as e:
                cache[url] = None
        texto = cache[url]
        if texto is None:
            resumen["sin_respuesta"].append(p["id"])
        elif aparece(k.get("buscar") or k["monto"], texto):  # 'buscar': la cifra que publica la fuente (cuota, tarifa) cuando el monto es una cuenta
            k["consultado"] = HOY
            k.pop("revisar", None)
            resumen["confirmados"].append(p["id"])
        else:
            # cuentas armadas (unidades × tarifa, meses × cuota) no aparecen como total: se revisa la tarifa a mano
            k["revisar"] = HOY
            resumen["revisar"].append(p["id"])

    nuevo = json.dumps(c, ensure_ascii=False, indent=1)
    if nuevo != raw:
        open(CARRERAS, "w", encoding="utf-8").write(nuevo)
    with open(RESUMEN, "w", encoding="utf-8") as f:
        json.dump(resumen, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"Cotización: {resumen['cotizacion']}")
    print(f"Confirmados: {len(resumen['confirmados'])} · a revisar: {len(resumen['revisar'])} · sin respuesta: {len(resumen['sin_respuesta'])}")


if __name__ == "__main__":
    main()
