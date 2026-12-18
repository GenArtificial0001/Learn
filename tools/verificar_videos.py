"""Verifica y elige los videos de YouTube de las lecciones. Corre en GitHub (acción "Videos"), sin gastar tokens.

Qué hace:
- Comprueba cada video de cada lección con el oEmbed de YouTube:
    200 = existe y se puede insertar en la página; 401 = el dueño no deja insertarlo; 400/403/404 = borrado o privado.
  Los que no se pueden ver o insertar cuentan como ROTOS. Un error de red (429, 5xx, sin conexión) NO cuenta
  como roto: se deja el video y se vuelve a mirar la semana siguiente.
- Mide vistas y "me gusta", y con la API también los suscriptores del canal (solo para desempatar):
    con la variable YOUTUBE_API_KEY (secreto del repo) usa la API de datos de YouTube (lo más confiable);
    sin clave, lee la página del video (puede fallar; entonces quedan sin cifra, nunca se inventan).
- Si un video está roto, lo saca y pone en su lugar el mejor candidato sin usar de data/videos_candidatos.json.
  Si anda, se queda el mismo ("si está roto buscar otro, si no sigue el mismo").
- Escribe data/videos_rotos.json: lo que se sacó esta vez, los reemplazos y las lecciones que perdieron videos
  sin reserva que ande ("necesitan_busqueda"). La rutina de Claude de los domingos lee ese archivo y busca videos nuevos solo para eso.

Modos:
  python3 tools/verificar_videos.py            revisión semanal (rotos y cifras)
  python3 tools/verificar_videos.py --elegir   además elige ("licita") los videos de las lecciones que todavía
                                               no se eligieron por cifras: entre todos sus candidatos que se
                                               pueden insertar, gana el de más vistas y mejor proporción de
                                               "me gusta" (ver puntaje()), primero los que están en español.
                                               Los suscriptores del canal solo desempatan entre videos con
                                               puntaje casi igual (ver ordenar() y DESEMPATE).
Opciones: --solo L-001,L-002 (solo esas lecciones o términos), --sin-red (no consulta nada; para probar el formato).

Términos del diccionario (data/diccionario.json): mismo criterio, con dos diferencias. Cada término lleva
como máximo MAX_VIDEOS_TERMINO (2) videos, y como la web los muestra como enlace y no insertados, un video
que el dueño no deja insertar (401) NO cuenta como roto: solo se saca si está borrado o es privado.
Los candidatos de cada término están en data/videos_candidatos.json → "terminos", y los que se descartaron
en "descartados_terminos". Los términos que perdieron sus videos sin reserva van a "terminos_necesitan_busqueda"
de data/videos_rotos.json.
"""
import datetime
import json
import math
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

RAIZ = pathlib.Path(__file__).resolve().parent.parent
DATA = RAIZ / "data"
LECCIONES = DATA / "lecciones"
CANDIDATOS = DATA / "videos_candidatos.json"
ROTOS = DATA / "videos_rotos.json"
DICC = DATA / "diccionario.json"
MAX_VIDEOS = 3
MAX_VIDEOS_TERMINO = 2
NO_INSERTA = "el dueño no deja insertarlo en otras páginas"
MIN_VISTAS_ES = 1000  # un video en español con menos vistas que esto no pasa adelante de uno en inglés
# Regla de Jorge (17/12/2026): los suscriptores del canal solo desempatan. Un video pasa adelante de otro
# por tener un canal con más suscriptores solo si su puntaje es al menos el 97 % del puntaje del otro.
DESEMPATE = 0.97
URL_OK = re.compile(r"https://www\.youtube\.com/watch\?v=([A-Za-z0-9_-]{11})")
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
HOY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).date().isoformat()


def leer(p, defecto):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return defecto


def escribir(p, datos):
    p.write_text(json.dumps(datos, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def pedir(url, cabeceras=None, tiempo=20):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "es-AR,es;q=0.9,en;q=0.8", **(cabeceras or {})})
    try:
        with urllib.request.urlopen(req, timeout=tiempo) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception:  # noqa: BLE001  (sin red, tiempo agotado...)
        return None, ""


def oembed(vid):
    """('ok', datos) | ('roto', motivo) | ('incierto', motivo)"""
    u = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(f"https://www.youtube.com/watch?v={vid}", safe="")
    for intento in range(3):
        cod, txt = pedir(u)
        if cod == 200:
            try:
                return "ok", json.loads(txt)
            except ValueError:
                return "incierto", "respuesta rara del oEmbed"
        if cod == 401:
            return "roto", "el dueño no deja insertarlo en otras páginas"
        if cod in (400, 403, 404):
            return "roto", "borrado o privado"
        time.sleep(2 * (intento + 1))
    return "incierto", f"no se pudo consultar (código {cod})"


def cifras_api(ids, clave):
    """{id: (vistas, me_gusta, insertable, suscriptores_del_canal)} con la API de datos de YouTube.
    suscriptores_del_canal es None si el canal los oculta o no se pudieron leer (nunca se inventa)."""
    res = {}
    canales = {}
    for k in range(0, len(ids), 50):
        q = urllib.parse.urlencode({"part": "statistics,status,snippet", "id": ",".join(ids[k:k + 50]), "key": clave})
        cod, txt = pedir("https://www.googleapis.com/youtube/v3/videos?" + q)
        if cod != 200:
            print(f"aviso: la API de YouTube respondió {cod}; sigo sin cifras para este grupo")
            continue
        for it in json.loads(txt).get("items", []):
            st, ss = it.get("statistics", {}), it.get("status", {})
            vistas = int(st["viewCount"]) if "viewCount" in st else None
            gusta = int(st["likeCount"]) if "likeCount" in st else None
            res[it["id"]] = (vistas, gusta, ss.get("embeddable", True) and ss.get("privacyStatus") == "public")
            canales[it["id"]] = it.get("snippet", {}).get("channelId")
    subs = suscriptores_api(sorted({c for c in canales.values() if c}), clave)
    return {vid: t + (subs.get(canales.get(vid)),) for vid, t in res.items()}


def suscriptores_api(ids_canal, clave):
    """{id_de_canal: suscriptores} con channels.list. Si el canal oculta la cifra, no entra (queda None)."""
    res = {}
    for k in range(0, len(ids_canal), 50):
        q = urllib.parse.urlencode({"part": "statistics", "id": ",".join(ids_canal[k:k + 50]), "key": clave})
        cod, txt = pedir("https://www.googleapis.com/youtube/v3/channels?" + q)
        if cod != 200:
            print(f"aviso: la API de YouTube respondió {cod} al pedir canales; sigo sin suscriptores para este grupo")
            continue
        for it in json.loads(txt).get("items", []):
            st = it.get("statistics", {})
            if st.get("hiddenSubscriberCount") or "subscriberCount" not in st:
                continue
            res[it["id"]] = int(st["subscriberCount"])
    return res


def _numero(s):
    s = re.sub(r"[^\d]", "", s or "")
    return int(s) if s else None


def cifras_pagina(vid):
    """(vistas, me_gusta) leyendo la página del video; None si no aparece."""
    html = ""
    for intento in range(3):  # YouTube a veces corta si se le piden muchas páginas seguidas: esperar y reintentar
        cod, html = pedir(f"https://www.youtube.com/watch?v={vid}&hl=en", {"Cookie": "CONSENT=YES+1; SOCS=CAI"})
        if cod == 200 and html and '"videoDetails"' in html:
            break
        time.sleep(5 * (intento + 1))
    if not html or '"videoDetails"' not in html:
        return None, None
    m = re.search(r'"videoDetails":\{.*?"viewCount":"(\d+)"', html, re.S)
    vistas = int(m.group(1)) if m else None
    gusta = None
    for pat in (r'"likeCountIfIndifferentNumber":"(\d+)"', r'"likeCount":"(\d+)"', r'"likeCount":(\d+)[,}]',
                r'along with ([\d,\.]+) other', r'"label":"([\d,\.]+) likes"'):
        m = re.search(pat, html)
        if m:
            gusta = _numero(m.group(1))
            break
    return vistas, gusta


def puntaje(v):
    """Más vistas gana; una buena proporción de "me gusta" suma hasta el doble (así no gana solo lo más viejo)."""
    vistas, gusta = v.get("vistas"), v.get("me_gusta")
    if not vistas:
        return -1.0
    prop = min((gusta or 0) / vistas, 0.1)  # 10 % o más de "me gusta" es excelente
    return math.log10(1 + vistas) * (1 + 10 * prop)


def clave_orden(v, pos):
    es = v.get("idioma") == "es" and (v.get("vistas") is None or v["vistas"] >= MIN_VISTAS_ES)
    return (0 if es else 1, -puntaje(v), pos)


def ordenar(vivos):
    """vivos = [(clave_orden, video)]. Ordena por idioma y puntaje; después, dentro del mismo idioma, un video
    sube por encima de otro solo si su canal tiene más suscriptores y su puntaje es al menos DESEMPATE (97 %)
    del puntaje del otro. Si alguno de los dos canales oculta los suscriptores (o no hay cifra), no hay
    desempate y queda el orden por puntaje. Nunca sube por encima de uno al que le lleva más del 3 %."""
    res = []
    for k, v in sorted(vivos, key=lambda x: x[0]):
        i = len(res)
        while i > 0:
            k0, v0 = res[i - 1]
            p, p0 = puntaje(v), puntaje(v0)
            s, s0 = v.get("suscriptores"), v0.get("suscriptores")
            if k0[0] == k[0] and p > 0 and p0 > 0 and p >= DESEMPATE * p0 and s is not None and s0 is not None and s > s0:
                i -= 1
            else:
                break
        res.insert(i, (k, v))
    return res


def diagnostico_api(vid):
    """Prueba la clave YOUTUBE_API_KEY con un video y muestra el resultado (nunca imprime la clave)."""
    clave = os.environ.get("YOUTUBE_API_KEY", "").strip()
    if not clave:
        print("API: no hay clave YOUTUBE_API_KEY en esta corrida")
        return
    q = urllib.parse.urlencode({"part": "statistics,status", "id": vid, "key": clave})
    req = urllib.request.Request("https://www.googleapis.com/youtube/v3/videos?" + q, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            cod, txt = r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        cod, txt = e.code, e.read().decode("utf-8", "replace")
    except Exception as e:  # noqa: BLE001
        print("API: no se pudo consultar:", type(e).__name__)
        return
    try:
        d = json.loads(txt)
    except ValueError:
        d = {}
    if cod == 200:
        it = (d.get("items") or [{}])[0]
        print("API: anda (código 200). Cifras de", vid, "=", it.get("statistics"))
    else:
        err = d.get("error", {})
        motivos = [x.get("reason") for x in err.get("errors", [])]
        print("API: error", cod, "-", err.get("message", "")[:200].replace(clave, "***"), motivos)


def diagnostico(vid):
    """Muestra qué devuelve YouTube al pedir la página del video (para ver por qué no salen las cifras)."""
    diagnostico_api(vid)
    for url in (f"https://www.youtube.com/watch?v={vid}&hl=en", f"https://m.youtube.com/watch?v={vid}&hl=en"):
        cod, html = pedir(url, {"Cookie": "CONSENT=YES+1; SOCS=CAI"})
        html = html or ""
        marcas = {m: (m in html) for m in ("videoDetails", "viewCount", "likeCount", "along with", "confirm you", "consent.youtube", "captcha")}
        print(url, "código", cod, "largo", len(html), marcas)
        for mm in list(re.finditer(r'likeCount', html))[:4]:
            print("   …", html[max(0, mm.start() - 40):mm.start() + 80].replace("\n", " "))
    print("cifras_pagina:", cifras_pagina(vid))


def main():
    args = sys.argv[1:]
    if "--diagnostico" in args:
        diagnostico(args[args.index("--diagnostico") + 1])
        return
    elegir, sin_red = "--elegir" in args, "--sin-red" in args
    solo = set()
    if "--solo" in args:
        solo = set(args[args.index("--solo") + 1].split(","))
    clave = os.environ.get("YOUTUBE_API_KEY", "").strip()
    cand_doc = leer(CANDIDATOS, {"lecciones": {}})
    cands = cand_doc.setdefault("lecciones", {})
    descartados = cand_doc.setdefault("descartados", {})
    rotos_prev = leer(ROTOS, {})
    tcands = cand_doc.setdefault("terminos", {})
    tdescartados = cand_doc.setdefault("descartados_terminos", {})
    dicc = leer(DICC, None)
    rotos, cambios, sin_video, inciertos = [], [], [], 0
    terminos_sin_video = []
    cache = {}

    def estado(vid):
        if sin_red:
            return "ok", {}
        if vid not in cache:
            cache[vid] = oembed(vid)
            time.sleep(0.3)
        return cache[vid]

    archivos = sorted(p for p in LECCIONES.glob("*.json") if p.name != "indice.json")
    # cifras de todo lo que se va a mirar, de una vez si hay clave
    todos = set()
    for p in archivos:
        L = leer(p, {})
        if solo and L.get("id") not in solo:
            continue
        for v in L.get("videos", []) + (cands.get(L.get("id"), []) if elegir else []):
            m = URL_OK.fullmatch(v.get("url", ""))
            if m:
                todos.add(m.group(1))
    for t in (dicc or {}).get("terminos", []):
        if solo and t.get("id") not in solo:
            continue
        for v in t.get("videos", []) + (tcands.get(t.get("id"), []) if elegir else []):
            m = URL_OK.fullmatch(v.get("url", ""))
            if m:
                todos.add(m.group(1))
    api = cifras_api(sorted(todos), clave) if (clave and not sin_red) else {}

    def medir(v):
        vid = URL_OK.fullmatch(v["url"]).group(1)
        if sin_red:
            return
        if vid in api:
            vistas, gusta, _, subs = api[vid]
            if subs is not None:
                v["suscriptores"] = subs  # del canal; solo desempata (ver ordenar())
            else:
                v.pop("suscriptores", None)  # el canal los oculta o no se pudieron leer: no queda una cifra vieja
        else:
            vistas, gusta = cifras_pagina(vid)  # sin API no se miden suscriptores (se deja lo que había)
            time.sleep(1.5)
        if vistas is not None:
            v["vistas"] = vistas
            v["medido"] = HOY
        if gusta is not None:
            v["me_gusta"] = gusta

    inicio = time.time()
    limite = float(os.environ.get("LIMITE_MIN", "0") or 0) * 60
    cortado = 0
    for p in archivos:
        if limite and time.time() - inicio > limite:
            cortado += 1  # se acabó el tiempo de esta corrida: la próxima sigue desde acá
            continue
        L = leer(p, {})
        lid = L.get("id")
        if not lid or (solo and lid not in solo):
            continue
        actuales = L.get("videos", [])
        usados = {v["url"] for v in actuales}
        malos = set(descartados.get(lid, []))
        cambio = False
        # 1) revisar los que están
        quedan = []
        for v in actuales:
            m = URL_OK.fullmatch(v.get("url", ""))
            est, info = ("roto", "URL inválida") if not m else estado(m.group(1))
            if m and est == "ok" and api.get(m.group(1), (0, 0, True))[2] is False:
                est, info = "roto", "privado o no se deja insertar (API)"
            if est == "roto":
                rotos.append({"leccion": lid, "tema": v.get("tema", ""), "titulo": v.get("titulo", ""), "url": v.get("url"), "motivo": info})
                descartados.setdefault(lid, []).append(v.get("url"))
                malos.add(v.get("url"))
                cambio = True
                continue
            if est == "incierto":
                inciertos += 1
            elif isinstance(info, dict) and info.get("author_name") and not v.get("canal"):
                v["canal"] = info["author_name"]
                cambio = True
            quedan.append(v)
        # 2) elegir ("licitar") si nunca se eligió por cifras, o completar si faltan por roturas
        # con la clave de la API se vuelve a elegir lo que se eligió sin "me gusta" (solo una vez por lección)
        nunca_elegida = not L.get("videos_elegidos") or (bool(api) and L.get("elegidos_con") != "api")
        reserva = [dict(c) for c in cands.get(lid, []) if c.get("url") not in malos]
        if elegir and nunca_elegida and reserva:
            pool = {v["url"]: v for v in quedan}
            for c in reserva:
                pool.setdefault(c["url"], c)
            vivos = []
            for pos, v in enumerate(pool.values()):
                m = URL_OK.fullmatch(v.get("url", ""))
                if not m:
                    continue
                est, info = estado(m.group(1))
                if est == "roto" or (m.group(1) in api and api[m.group(1)][2] is False):
                    malos.add(v["url"])
                    descartados.setdefault(lid, []).append(v["url"])
                    continue
                if isinstance(info, dict) and info.get("author_name"):
                    v["canal"] = info["author_name"]
                if est == "ok" and not sin_red and not isinstance(v.get("verificado"), str):
                    v["verificado"] = HOY  # se acaba de comprobar que existe
                medir(v)
                vivos.append((clave_orden(v, pos), v))
            vivos = ordenar(vivos)
            nuevos = [v for _, v in vivos[:MAX_VIDEOS]]
            if [v["url"] for v in nuevos] != [v["url"] for v in quedan] or nuevos != quedan:
                quedan, cambio = nuevos, True
            if any("medido" in v for v in nuevos):  # solo cuenta como elegida si hubo cifras para comparar
                L["videos_elegidos"] = HOY
                if any(URL_OK.fullmatch(v["url"]).group(1) in api for v in nuevos):
                    L["elegidos_con"] = "api"
                cambio = True
        else:
            for v in quedan:
                antes = (v.get("vistas"), v.get("me_gusta"), v.get("suscriptores"))
                medir(v)
                if (v.get("vistas"), v.get("me_gusta"), v.get("suscriptores")) != antes:
                    cambio = True
            while len(quedan) < MAX_VIDEOS and len(quedan) < len(actuales):
                libres = [c for c in reserva if c["url"] not in usados and c["url"] not in {v["url"] for v in quedan}]
                puesto = None
                for c in libres:
                    est, info = estado(URL_OK.fullmatch(c["url"]).group(1)) if URL_OK.fullmatch(c.get("url", "")) else ("roto", "")
                    if est == "ok":
                        if isinstance(info, dict) and info.get("author_name"):
                            c["canal"] = info["author_name"]
                        if not sin_red and not isinstance(c.get("verificado"), str):
                            c["verificado"] = HOY
                        medir(c)
                        puesto = c
                        break
                    descartados.setdefault(lid, []).append(c["url"])
                    malos.add(c["url"])
                if not puesto:
                    break
                quedan.append(puesto)
                cambios.append({"leccion": lid, "puesto": puesto["url"]})
                cambio = True
        for v in quedan:
            v.pop("busqueda", None)
        if len(quedan) < len(actuales):
            sin_video.append(lid)  # perdió videos y no había reserva que anduviera: la rutina busca nuevos
        if cambio:
            if quedan:
                L["videos"] = quedan
            else:
                L.pop("videos", None)
            escribir(p, L)
    # ---- términos del diccionario ----
    cambio_dicc = False
    for t in (dicc or {}).get("terminos", []):
        tid = t.get("id")
        if solo and tid not in solo:
            continue
        if limite and time.time() - inicio > limite:
            cortado += 1
            continue
        actuales = t.get("videos", [])
        malos = set(tdescartados.get(tid, []))
        reserva = [dict(c) for c in tcands.get(tid, []) if c.get("url") not in malos]
        if not actuales and not (elegir and reserva):
            continue
        quedan = []
        for v in actuales:
            m = URL_OK.fullmatch(v.get("url", ""))
            est, info = ("roto", "URL inválida") if not m else estado(m.group(1))
            if est == "roto" and info != NO_INSERTA:  # un enlace no necesita que lo dejen insertar
                rotos.append({"termino": tid, "titulo": v.get("titulo", ""), "url": v.get("url"), "motivo": info})
                tdescartados.setdefault(tid, []).append(v.get("url"))
                malos.add(v.get("url"))
                cambio_dicc = True
                continue
            if est == "incierto":
                inciertos += 1
            elif isinstance(info, dict) and info.get("author_name") and not v.get("canal"):
                v["canal"] = info["author_name"]
                cambio_dicc = True
            quedan.append(v)
        nunca_elegido = not t.get("videos_elegidos") or (bool(api) and t.get("elegidos_con") != "api")
        reserva = [c for c in reserva if c.get("url") not in malos]
        if elegir and nunca_elegido and reserva:
            pool = {v["url"]: v for v in quedan}
            for c in reserva:
                pool.setdefault(c["url"], c)
            vivos = []
            for pos, v in enumerate(pool.values()):
                m = URL_OK.fullmatch(v.get("url", ""))
                if not m:
                    continue
                est, info = estado(m.group(1))
                if est == "roto" and info != NO_INSERTA:
                    malos.add(v["url"])
                    tdescartados.setdefault(tid, []).append(v["url"])
                    continue
                if isinstance(info, dict) and info.get("author_name"):
                    v["canal"] = info["author_name"]
                if est in ("ok", "roto") and not sin_red and not isinstance(v.get("verificado"), str):
                    v["verificado"] = HOY  # existe (aunque no se deje insertar, como enlace sirve)
                medir(v)
                vivos.append((clave_orden(v, pos), v))
            nuevos = [v for _, v in ordenar(vivos)[:MAX_VIDEOS_TERMINO]]
            if nuevos != quedan:
                quedan, cambio_dicc = nuevos, True
            if any("medido" in v for v in nuevos):
                t["videos_elegidos"] = HOY
                if any(URL_OK.fullmatch(v["url"]).group(1) in api for v in nuevos):
                    t["elegidos_con"] = "api"
                cambio_dicc = True
        else:
            for v in quedan:
                antes = (v.get("vistas"), v.get("me_gusta"), v.get("suscriptores"))
                medir(v)
                if (v.get("vistas"), v.get("me_gusta"), v.get("suscriptores")) != antes:
                    cambio_dicc = True
            usados = {v["url"] for v in actuales}
            for c in reserva:
                if len(quedan) >= min(MAX_VIDEOS_TERMINO, len(actuales)):
                    break
                if c["url"] in usados or c["url"] in {v["url"] for v in quedan}:
                    continue
                m = URL_OK.fullmatch(c.get("url", ""))
                est, info = estado(m.group(1)) if m else ("roto", "")
                if est == "roto" and info != NO_INSERTA:
                    tdescartados.setdefault(tid, []).append(c["url"])
                    continue
                if est == "incierto":
                    continue
                if isinstance(info, dict) and info.get("author_name"):
                    c["canal"] = info["author_name"]
                if not sin_red and not isinstance(c.get("verificado"), str):
                    c["verificado"] = HOY
                medir(c)
                quedan.append(c)
                cambios.append({"termino": tid, "puesto": c["url"]})
                cambio_dicc = True
        for v in quedan:
            v.pop("busqueda", None)
        if len(quedan) < len(actuales):
            terminos_sin_video.append(tid)
        if quedan:
            t["videos"] = quedan
        else:
            t.pop("videos", None)
    if dicc is not None and cambio_dicc:
        DICC.write_text(json.dumps(dicc, ensure_ascii=False, indent=1), encoding="utf-8")  # formato del diccionario: sangría 1, sin salto final
    for k in list(tdescartados):
        tdescartados[k] = sorted(set(tdescartados[k]))
    for lid in list(descartados):
        descartados[lid] = sorted(set(descartados[lid]))
    escribir(CANDIDATOS, cand_doc)
    nuevo = {
        "revisado": HOY,
        "como": "tools/verificar_videos.py (acción de GitHub 'Videos'); oEmbed de YouTube" + (" + API de datos" if clave else " + página del video para las cifras"),
        "rotos": rotos,
        "reemplazos": cambios,
        "necesitan_busqueda": sorted(set(sin_video)),
        "terminos_necesitan_busqueda": sorted(set(terminos_sin_video)),
        "inciertos": inciertos,
    }
    viejo = {k: v for k, v in rotos_prev.items() if k != "revisado"}
    if {k: v for k, v in nuevo.items() if k != "revisado"} != viejo or not ROTOS.exists():
        escribir(ROTOS, nuevo)
    print(f"Lecciones que quedaron para la próxima corrida por tiempo: {cortado}")
    print(f"Rotos: {len(rotos)} · reemplazos: {len(cambios)} · lecciones que necesitan búsqueda: {len(set(sin_video))} · términos que necesitan búsqueda: {len(set(terminos_sin_video))} · sin respuesta: {inciertos}")


if __name__ == "__main__":
    main()
