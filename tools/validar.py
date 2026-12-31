"""Valida los datos de la web antes de subir una actualización.

Uso: python3 tools/validar.py
Sale con código 1 si encuentra errores. Correlo siempre antes de hacer commit.
"""
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(RAIZ, "data")
TIPOS_TERMINO = ("concepto", "modelo", "herramienta", "empresa")
ESTADOS_TERMINO = ("activo", "renombrado", "discontinuado")
MAX_VIDEOS_TERMINO = 2
WIDGETS = {"mundo-aspiradora", "busqueda-grilla", "crecimiento-arbol", "router-moe", "ajustar-parametros", "calculadora-tokens"}
TIPOS = {"texto", "idea", "analogia", "diagrama", "grafico", "formula", "codigo", "tabla", "interactivo", "pasos", "ejercicio", "prompt", "sesion"}
ROLES_SESION = {"usuario", "ia", "herramienta", "resultado", "sistema"}
errores, avisos = [], []


def cargar(rel):
    ruta = os.path.join(DATA, rel)
    try:
        with open(ruta, encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:  # noqa: BLE001
        errores.append(f"{rel}: JSON inválido o faltante ({e})")
        return None


YOUTUBE_URL = re.compile(r"https://www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11}")


def validar_videos(donde, videos):
    """Videos de YouTube de una lección (opcional): solo enlaces verificados, sin parámetros extra."""
    if videos is None:
        return
    if not isinstance(videos, list):
        errores.append(f"{donde}: 'videos' tiene que ser una lista")
        return
    if len(videos) > 4:
        errores.append(f"{donde}: más de 4 videos; elegí los mejores")
    vistos = set()
    for v in videos:
        url = str(v.get("url", ""))
        if not YOUTUBE_URL.fullmatch(url):
            errores.append(f"{donde}: video con URL inválida (tiene que ser https://www.youtube.com/watch?v=ID de 11 caracteres, sin nada más): {url}")
        if url in vistos:
            errores.append(f"{donde}: video repetido {url}")
        vistos.add(url)
        if not str(v.get("titulo", "")).strip():
            errores.append(f"{donde}: video sin 'titulo' (el título real del video)")
        if v.get("idioma") not in ("es", "en"):
            errores.append(f"{donde}: video con 'idioma' distinto de es o en")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(v.get("verificado", ""))):
            errores.append(f"{donde}: video sin fecha 'verificado' (AAAA-MM-DD en que se comprobó que existe)")
        for k in ("vistas", "me_gusta", "suscriptores"):
            if k in v and not (isinstance(v[k], int) and v[k] >= 0):
                errores.append(f"{donde}: video con '{k}' que no es un número entero (lo mide tools/verificar_videos.py; nunca a mano)")
        if ("vistas" in v) != ("medido" in v):
            errores.append(f"{donde}: video con 'vistas' sin 'medido' (o al revés)")


def validar_bloque(donde, b):
    if b.get("tipo") not in TIPOS:
        errores.append(f"{donde}: bloque con tipo desconocido {b.get('tipo')}")
    if b.get("tipo") == "interactivo" and b.get("widget") not in WIDGETS:
        errores.append(f"{donde}: widget desconocido {b.get('widget')}")
    if b.get("tipo") == "grafico" and "chart" not in b:
        errores.append(f"{donde}: gráfico sin 'chart'")
    if b.get("tipo") == "diagrama" and not b.get("mermaid"):
        errores.append(f"{donde}: diagrama sin 'mermaid'")
    if b.get("tipo") == "formula" and not b.get("tex"):
        errores.append(f"{donde}: fórmula sin 'tex'")
    if b.get("tipo") == "pasos" and not b.get("pasos"):
        errores.append(f"{donde}: bloque 'pasos' sin la lista 'pasos'")
    if b.get("tipo") == "ejercicio" and not (b.get("md") or b.get("pasos")):
        errores.append(f"{donde}: ejercicio sin 'md' ni 'pasos'")
    if b.get("tipo") == "codigo" and not b.get("codigo"):
        errores.append(f"{donde}: bloque de código sin código")
    if b.get("tipo") == "codigo" and "salida" in b and not isinstance(b["salida"], str):
        errores.append(f"{donde}: la salida del código tiene que ser texto")
    if b.get("tipo") == "codigo" and b.get("lenguaje") not in (None, "python", "bash", "json", "yaml", "markdown", "csv", "diff", "sql", "texto", "javascript", "typescript", "swift"):
        errores.append(f"{donde}: lenguaje de código desconocido {b.get('lenguaje')}")
    if b.get("tipo") == "sesion":
        pasos = b.get("pasos")
        if not isinstance(pasos, list) or len(pasos) < 2:
            errores.append(f"{donde}: la sesión necesita al menos 2 pasos")
        else:
            for k, p in enumerate(pasos):
                if p.get("rol") not in ROLES_SESION:
                    errores.append(f"{donde}: paso {k + 1} de la sesión con rol desconocido {p.get('rol')}")
                if not str(p.get("texto", "")).strip():
                    errores.append(f"{donde}: paso {k + 1} de la sesión sin texto")
                if "tokens" in p and not (isinstance(p["tokens"], int) and p["tokens"] >= 0):
                    errores.append(f"{donde}: paso {k + 1} de la sesión con 'tokens' que no es un entero")
        if "ventana" in b and not (isinstance(b["ventana"], int) and b["ventana"] > 0):
            errores.append(f"{donde}: la 'ventana' de la sesión tiene que ser un entero positivo")
    if b.get("tipo") == "prompt" and not b.get("texto"):
        errores.append(f"{donde}: prompt sin 'texto'")
    texto = json.dumps(b, ensure_ascii=False)
    if re.search(r"sk-ant-[A-Za-z0-9]|sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{20,}|EAA[A-Za-z0-9]{20,}", texto):
        errores.append(f"{donde}: parece haber una clave de API real; en los ejemplos usá variables de entorno")


def validar_diccionario(publicadas, lecciones):
    d = cargar("diccionario.json")
    if d is None:
        return
    ids, variantes = set(), {}
    for t in d.get("terminos", []):
        i = t.get("id", "")
        donde = f"diccionario {i or '?'}"
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", i):
            errores.append(f"{donde}: id inválido (usá minúsculas, números y guiones)")
        if i in ids:
            errores.append(f"{donde}: id repetido")
        ids.add(i)
        for k in ("termino", "en", "categoria", "variantes", "corto", "explicacion", "visual"):
            if not t.get(k):
                errores.append(f"{donde}: falta '{k}'")
        for v in [t.get("termino", "")] + t.get("variantes", []):
            k = v.lower().strip()
            if not k:
                errores.append(f"{donde}: variante vacía")
            elif k in variantes and variantes[k] != i:
                errores.append(f"{donde}: la variante '{v}' ya es de '{variantes[k]}' (cada forma tiene que llevar a un solo término)")
            else:
                variantes[k] = i
        for b in t.get("visual", []):
            validar_bloque(donde, b)
        if t.get("leccion") and t["leccion"] not in publicadas:
            errores.append(f"{donde}: la lección {t['leccion']} no está publicada")
        for a in t.get("ambito", []):
            if a not in ("lecciones", "noticias"):
                errores.append(f"{donde}: ámbito inválido {a}")
        if t.get("tipo", "concepto") not in TIPOS_TERMINO:
            errores.append(f"{donde}: tipo inválido {t.get('tipo')} (usá {', '.join(TIPOS_TERMINO)})")
        if t.get("estado", "activo") not in ESTADOS_TERMINO:
            errores.append(f"{donde}: estado inválido {t.get('estado')} (usá {', '.join(ESTADOS_TERMINO)})")
        if t.get("estado", "activo") != "activo" and not t.get("estado_nota"):
            errores.append(f"{donde}: está {t.get('estado')} y falta 'estado_nota' (qué pasó, cuándo y con qué fuente)")
        if "revisado" in t and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(t["revisado"])):
            errores.append(f"{donde}: 'revisado' tiene que ser AAAA-MM-DD")
        validar_videos(donde, t.get("videos"))
        if t.get("videos") and len(t["videos"]) > MAX_VIDEOS_TERMINO:
            errores.append(f"{donde}: más de {MAX_VIDEOS_TERMINO} videos; un término lleva 1 o 2")
    for t in d.get("terminos", []):
        for r in t.get("relacionados", []):
            if r not in ids:
                errores.append(f"diccionario {t.get('id')}: relacionado '{r}' no existe")
        if t.get("reemplazo") and t["reemplazo"] not in ids:
            errores.append(f"diccionario {t.get('id')}: el reemplazo '{t['reemplazo']}' no existe en el diccionario")
        if t.get("tipo") == "herramienta" and t.get("revisado") and not any(b.get("tipo") == "tabla" and "ecnolog" in str(b.get("titulo", "")) for b in t.get("visual", [])):
            errores.append(f"diccionario {t.get('id')}: herramienta revisada sin la tabla 'Tecnologías utilizadas'")
    validar_diccionario_extras(d, ids, variantes)
    for lid, L in lecciones:
        for g in L.get("glosario", []):
            es = g.get("es", "").lower()
            formas = {es} | {x.strip() for x in re.split(r"\s*/\s*", es)}
            if not formas & set(variantes):
                avisos.append(f"{lid}: el término de glosario '{g.get('es')}' no está en el diccionario")


def normalizar_forma(s):
    """Minúsculas, sin tildes y sin signos: así 'Weights & Biases' y 'weights and biases' chocan."""
    import unicodedata
    s = unicodedata.normalize("NFKD", str(s).lower())
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = s.replace("&", " and ")
    return re.sub(r"[^a-z0-9]+", "", s)


def validar_diccionario_extras(d, ids, variantes):
    """Cola de pendientes y conteo de usos del diccionario (ver docs/specs/diccionario.md)."""
    pend = cargar("diccionario_pendientes.json")
    if pend is not None:
        normal = {normalizar_forma(v): i for v, i in variantes.items()}
        vistos = set()
        for p in pend.get("pendientes", []):
            nombre = p.get("termino", "")
            donde = f"diccionario_pendientes.json '{nombre}'"
            for k in ("termino", "tipo", "motivo", "detectado"):
                if not p.get(k):
                    errores.append(f"{donde}: falta '{k}'")
            if p.get("tipo") not in TIPOS_TERMINO:
                errores.append(f"{donde}: tipo inválido {p.get('tipo')}")
            propias = {normalizar_forma(f) for f in [nombre] + p.get("alias", [])}
            for n in propias:
                if n in normal:
                    errores.append(f"{donde}: '{n}' ya está en el diccionario como '{normal[n]}'; sacalo de pendientes")
                if n in vistos:
                    errores.append(f"{donde}: '{n}' está repetido en otra entrada de pendientes")
            vistos |= propias
    usos = cargar("diccionario_usos.json")
    if usos is not None:
        sobran = set(usos.get("usos", {})) - ids
        if sobran:
            avisos.append(f"diccionario_usos.json tiene términos que ya no existen ({', '.join(sorted(sobran)[:5])}); corré python3 tools/diccionario_usos.py")


def validar_practica():
    """data/practica.json: niveles y rutas de la sección "Aprendé a usar". Devuelve los ids de sus lecciones."""
    p = cargar("practica.json")
    if p is None:
        return set()
    niveles = {n.get("id") for n in p.get("niveles", [])}
    if not niveles:
        errores.append("practica.json: faltan los niveles")
    ids, rutas = set(), set()
    for r in p.get("rutas", []):
        rid = r.get("id", "")
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", rid) or rid in rutas:
            errores.append(f"practica.json: id de ruta inválido o repetido: {rid}")
        rutas.add(rid)
        for k in ("titulo", "descripcion", "fuentes", "lecciones"):
            if not r.get(k):
                errores.append(f"practica.json ruta {rid}: falta '{k}'")
        for f in r.get("fuentes", []):
            if not str(f.get("url", "")).startswith("https://"):
                errores.append(f"practica.json ruta {rid}: fuente sin URL https")
        for l in r.get("lecciones", []):
            i = l.get("id", "")
            if not re.fullmatch(r"P-\d{3}", i):
                errores.append(f"practica.json: id de lección inválido {i} (usá P-001, P-002…)")
            if i in ids:
                errores.append(f"practica.json: lección repetida {i}")
            ids.add(i)
            if l.get("nivel") not in niveles:
                errores.append(f"practica.json {i}: nivel desconocido {l.get('nivel')}")
            if not l.get("titulo"):
                errores.append(f"practica.json {i}: falta 'titulo'")
    return ids


def validar_carreras():
    """data/carreras.json: roles, stack, programas y módulos de la carrera de AI Engineer. Devuelve los ids de sus lecciones."""
    c = cargar("carreras.json")
    if not c:
        return set()
    ids = set()
    for k in ("titulo", "diferencia", "roles", "stack", "grupos", "programas", "modulos"):
        if not c.get(k):
            errores.append(f"carreras.json: falta '{k}'")
    def https(donde, u):
        if not str(u or "").startswith("https://"):
            errores.append(f"carreras.json {donde}: URL que no es https")
    for f in c.get("diferencia", {}).get("fuentes", []):
        https("diferencia", f.get("url"))
    for r in c.get("roles", []):
        for k in ("id", "nombre", "que_hace"):
            if not r.get(k):
                errores.append(f"carreras.json rol {r.get('id')}: falta '{k}'")
        for f in r.get("fuentes", []):
            https("rol " + str(r.get("id")), f.get("url"))
    for a in c.get("stack", []):
        for t in a.get("tecnologias", []):
            https("stack " + str(t.get("nombre")), t.get("url"))
    grupos = {g.get("id") for g in c.get("grupos", [])}
    # los 7 escalones de "«Estudiá en Learn los programas de»" (docs/specs/escalones.md): cada uno con su texto desarrollado
    ESCALONES = ["doctorado", "maestrias", "posgrados", "universitario", "terciario", "certificaciones", "cursos"]
    ids_esc = [e.get("id") for e in c.get("escalones", [])]
    if ids_esc != ESCALONES:
        errores.append(f"carreras.json: 'escalones' tiene que ser, en este orden, {', '.join(ESCALONES)}")
    for e in c.get("escalones", []):
        for k in ("id", "n", "titulo", "md"):
            if not e.get(k):
                errores.append(f"carreras.json escalón {e.get('id')}: falta '{k}'")
        if len(str(e.get("md", ""))) < 400:
            errores.append(f"carreras.json escalón {e.get('id')}: el texto 'md' es muy corto (nunca solo el título)")
    SINTESIS_PP = {e: 170 + i for i, e in enumerate(ESCALONES)}  # doctorado 170 … cursos 176
    sintesis_vistas = set()
    pids = set()
    for p in c.get("programas", []):
        if p.get("id") in pids:
            errores.append(f"carreras.json: programa repetido {p.get('id')}")
        pids.add(p.get("id"))
        for k in ("id", "nombre", "institucion", "grupo", "url"):
            if not p.get(k):
                errores.append(f"carreras.json programa {p.get('id')}: falta '{k}'")
        if "lineas" in p and (not isinstance(p["lineas"], list) or not 3 <= len(p["lineas"]) <= 20 or not all(isinstance(x, str) and len(x.split()) >= 2 for x in p["lineas"])):
            errores.append(f"carreras.json programa {p.get('id')}: 'lineas' tiene que ser una lista de 3 a 20 líneas de investigación, cada una con al menos dos palabras")
        if p.get("sintesis"):
            # programa síntesis de Learn: recopila los temas de los programas de su escalón (docs/specs/escalones.md)
            pp_s = SINTESIS_PP.get(p.get("escalon"))
            if p.get("institucion") != "Learn":
                errores.append(f"carreras.json {p.get('id')}: un programa síntesis lleva institucion 'Learn'")
            if p.get("pp") != pp_s:
                errores.append(f"carreras.json {p.get('id')}: el programa síntesis de {p.get('escalon')} lleva pp {pp_s}")
            if p.get("escalon") in sintesis_vistas:
                errores.append(f"carreras.json {p.get('id')}: ya hay un programa síntesis en {p.get('escalon')}")
            sintesis_vistas.add(p.get("escalon"))
            del_escalon = {q.get("id") for q in c.get("programas", []) if q.get("escalon") == p.get("escalon") and not q.get("sintesis")}
            usados = set()
            for mi, m in enumerate(p.get("modulos", []), 1):
                de = m.get("de") or []
                if not de:
                    errores.append(f"carreras.json {p.get('id')} módulo {mi}: falta 'de' (de qué programas del escalón sale)")
                for x in de:
                    if x not in del_escalon:
                        errores.append(f"carreras.json {p.get('id')} módulo {mi}: 'de' nombra {x}, que no es un programa de {p.get('escalon')}")
                usados |= set(de)
            if len(del_escalon) >= 2 and len(usados) < 2:
                errores.append(f"carreras.json {p.get('id')}: un programa síntesis tiene que recopilar temas de al menos 2 programas del escalón")
        if p.get("escalon") not in ESCALONES:
            errores.append(f"carreras.json programa {p.get('id')}: escalón desconocido {p.get('escalon')} (uno de {', '.join(ESCALONES)})")
        if p.get("grupo") not in grupos:
            errores.append(f"carreras.json programa {p.get('id')}: grupo desconocido {p.get('grupo')}")
        https("programa " + str(p.get("id")), p.get("url"))
        # precio oficial para el contador "Dinero ahorrado": con monto, moneda, fuente y fecha, o marcado sin precio
        k = p.get("costo")
        donde = f"carreras.json programa {p.get('id')} costo"
        if not isinstance(k, dict):
            errores.append(f"{donde}: falta (usá sin_precio: true si la institución no lo publica)")
        elif k.get("sin_precio"):
            if not k.get("nota"):
                errores.append(f"{donde}: sin precio necesita una 'nota' con qué páginas se revisaron")
        else:
            if not isinstance(k.get("monto"), (int, float)) or isinstance(k.get("monto"), bool) or k["monto"] < 0:
                errores.append(f"{donde}: 'monto' tiene que ser un número mayor o igual a 0")
            if k.get("moneda") not in ("ARS", "USD"):
                errores.append(f"{donde}: moneda desconocida {k.get('moneda')} (ARS o USD)")
            https(donde, k.get("fuente"))
            if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(k.get("consultado", ""))):
                errores.append(f"{donde}: falta 'consultado' (AAAA-MM-DD)")
            # estimado: la institución no publica precio y se toma el de un curso similar, nombrado y con su fuente
            if k.get("estimado") is not None and k.get("estimado") is not True:
                errores.append(f"{donde}: 'estimado' va true o no va")
            if k.get("estimado") and (not k.get("comparable") or not k.get("nota")):
                errores.append(f"{donde}: un precio estimado necesita 'comparable' (qué curso se usó) y 'nota' (por qué y qué se tomó)")
            if "buscar" in k and (not isinstance(k["buscar"], (int, float)) or isinstance(k["buscar"], bool) or k["buscar"] <= 0):
                errores.append(f"{donde}: 'buscar' tiene que ser un número mayor que 0")
    pl = c.get("precio_learn")
    if not isinstance(pl, dict) or not isinstance(pl.get("monto"), (int, float)) or pl["monto"] < 0 or pl.get("moneda") not in ("ARS", "USD"):
        errores.append("carreras.json: falta 'precio_learn' con monto (0 si es gratis) y moneda ARS o USD")
    if any((p.get("costo") or {}).get("moneda") == "USD" for p in c.get("programas", [])):
        q = c.get("cotizacion") or {}
        if not isinstance(q.get("usd_ars"), (int, float)) or q.get("usd_ars", 0) <= 0:
            errores.append("carreras.json cotizacion: falta 'usd_ars' (pesos por dólar)")
        https("cotizacion", q.get("fuente"))
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(q.get("fecha", ""))):
            errores.append("carreras.json cotizacion: falta 'fecha' (AAAA-MM-DD)")
    for m in c.get("modulos", []):
        for l in m.get("lecciones", []):
            i = l.get("id", "")
            if not re.fullmatch(r"E-\d{3}", i):
                errores.append(f"carreras.json: id de lección inválido {i} (usá E-001, E-002…)")
            if i in ids:
                errores.append(f"carreras.json: lección repetida {i}")
            ids.add(i)
            if l.get("nivel") not in ("inicial", "intermedio", "avanzado"):
                errores.append(f"carreras.json {i}: nivel desconocido {l.get('nivel')}")
    todas = ids
    for grupo in (c.get("roles", []), c.get("stack", []), c.get("programas", [])):
        for x in grupo:
            for i in x.get("lecciones", []):
                if i not in todas:
                    errores.append(f"carreras.json: {x.get('id') or x.get('area')} nombra la lección {i}, que no está en los módulos")
    fu = cargar("fuentes.json") or {}
    fids = {f.get("id") for f in fu.get("fuentes", [])}
    for i in c.get("youtube", []):
        if i not in fids:
            errores.append(f"carreras.json: el canal {i} no está en fuentes.json")
    return ids


# Regla fija de Jorge (15/12/2026): "Nunca más me pongas solo el título". Todo curso, módulo,
# tema o subtema que se agregue va desarrollado completo y didáctico. Estos mínimos lo controlan.
MIN_PALABRAS = {"temario": 2600, "programa": 2600, "practica": 1800, "carrera": 1200, "novedad": 500, "materia": 300}


def _norm(x):
    import unicodedata
    return re.sub(r"\s+", " ", unicodedata.normalize("NFKD", x).encode("ascii", "ignore").decode().lower()).strip()


def validar_programas(publicadas, lecciones):
    """Cada módulo de un programa de carreras.json tiene su lección C-PPMM publicada que desarrolla sus temas.
    Los módulos que todavía no la tienen solo pueden estar en tools/pendientes_programas.txt, una lista
    que solo se achica: un módulo nuevo nunca entra con el título solo."""
    c = cargar("carreras.json") or {}
    ruta = os.path.join(RAIZ, "tools", "pendientes_programas.txt")
    pend = set()
    if os.path.exists(ruta):
        pend = {x.split("#")[0].strip() for x in open(ruta, encoding="utf-8") if x.split("#")[0].strip()}
    texto = dict(lecciones)
    usadas = set()
    # número de programa (PP de C-PPMM): el campo "pp" si lo tiene, si no su posición (docs/specs/escalones.md)
    numeros = {}
    for pos, p in enumerate(c.get("programas", []), 1):
        pp = p.get("pp", pos)
        if not isinstance(pp, int) or isinstance(pp, bool) or not 1 <= pp <= 999:
            errores.append(f"carreras.json {p.get('id')}: 'pp' tiene que ser un número entero de 1 a 999")
            continue
        if pp in numeros:
            errores.append(f"carreras.json {p.get('id')}: número de programa {pp} repetido con {numeros[pp]} (poné otro 'pp')")
        numeros[pp] = p.get("id")
        if len(p.get("modulos", [])) > 99:
            errores.append(f"carreras.json {p.get('id')}: más de 99 módulos no entran en C-PPMM")
    for pos, p in enumerate(c.get("programas", []), 1):
        pi = p.get("pp", pos) if isinstance(p.get("pp", pos), int) else pos
        for mi, m in enumerate(p.get("modulos", []), 1):
            cid = f"C-{pi:02d}{mi:02d}"
            donde = f"carreras.json {p.get('id')} módulo {mi} ({cid})"
            if not m.get("titulo"):
                errores.append(f"{donde}: falta el título")
            if not m.get("leccion") and (m.get("desarrollo") or m.get("estudialo")):
                # materia con desarrollo propio + "Estudialo en Learn" (decisión 0021, docs/specs/escalones.md)
                des = str(m.get("desarrollo") or "")
                if len(des.split()) < MIN_PALABRAS["materia"]:
                    errores.append(f"{donde}: el 'desarrollo' tiene {len(des.split())} palabras; tiene que tener al menos {MIN_PALABRAS['materia']} (nunca solo el título)")
                for t in ("¿Qué es", "Qué aprendés", "Por qué importa"):
                    if _norm(t).strip("¿") not in _norm(des):
                        errores.append(f"{donde}: al 'desarrollo' le falta la parte '{t}'")
                if not m.get("temas"):
                    errores.append(f"{donde}: faltan sus temas oficiales")
                else:
                    faltan = [t for t in m["temas"] if _norm(t)[:30] not in _norm(des)]
                    if faltan:
                        errores.append(f"{donde}: el 'desarrollo' no explica estos temas oficiales: {faltan[:3]}")
                ests = m.get("estudialo") or []
                if not ests:
                    errores.append(f"{donde}: falta 'estudialo' (las lecciones de Learn que desarrollan la materia)")
                for e in ests:
                    if e not in publicadas:
                        errores.append(f"{donde}: 'estudialo' nombra {e}, que no está publicada")
                    if re.fullmatch(r"C-\d{4,5}", str(e)) and str(e).startswith(f"C-{pi:02d}"):
                        errores.append(f"{donde}: 'estudialo' no puede usar lecciones de este mismo programa")
                tl = m.get("temas_lecciones")
                if tl is not None and (len(tl) != len(m.get("temas", [])) or any(x not in ests for xs in tl for x in xs) or any(not (isinstance(k, int) and 0 <= k < len(tl)) for k in m.get("temas_requisito", []))):
                    errores.append(f"{donde}: 'temas_lecciones' no coincide con 'temas' o 'estudialo'; corré python3 tools/cobertura_temas.py")
                if cid in pend:
                    errores.append(f"{donde}: ya está desarrollado; sacalo de tools/pendientes_programas.txt")
                continue
            if not m.get("leccion"):
                if cid not in pend:
                    errores.append(f"{donde}: '{m.get('titulo')}' está solo con el título. Escribí su lección {cid} completa (regla: nunca solo el título)")
                continue
            if m["leccion"] != cid:
                errores.append(f"{donde}: su lección tiene que ser {cid}, no {m['leccion']}")
            usadas.add(m["leccion"])
            if cid in pend:
                errores.append(f"{donde}: ya tiene lección; sacalo de tools/pendientes_programas.txt")
            if m["leccion"] not in publicadas:
                errores.append(f"{donde}: la lección {m['leccion']} no está publicada")
                continue
            if not m.get("temas"):
                errores.append(f"{donde}: faltan sus temas oficiales")
                continue
            L = texto.get(m["leccion"], {})
            B = L.get("bloques") or [{}]
            primero = _norm(B[0].get("md", ""))
            faltan = [t for t in m["temas"] if _norm(t)[:30] not in primero]
            if faltan:
                errores.append(f"{donde}: el primer bloque de {cid} no lista estos temas: {faltan[:3]}")
    for i, _ in lecciones:
        if i.startswith("C-") and i not in usadas:
            errores.append(f"{i}: lección de programa que ningún módulo de carreras.json usa")


def validar_grado():
    """El Programa completo Learn (data/temario.json, antes Grado Learn) también es el programa de Learn del escalón Universitario: el campo opcional "de"
    de cada módulo nombra programas de carreras.json con escalon "universitario" (docs/specs/escalones.md)."""
    t = cargar("temario.json") or {}
    c = cargar("carreras.json") or {}
    uni = {p.get("id") for p in c.get("programas", []) if p.get("escalon") == "universitario"}
    for b in t.get("bloques", []):
        for m in b.get("modulos", []):
            for x in m.get("de", []) or []:
                if x not in uni:
                    errores.append(f"temario.json {m.get('id')}: 'de' nombra {x}, que no es un programa de Universitario")


def validar_escuela(publicadas):
    """data/escuela.json: carreras propias de "Estudiá en Learn" (ciclo básico común y Ciencia de Datos). Cada
    materia va con desarrollo propio + "estudialo" (decisión 0021), con las mismas reglas que en los programas."""
    e = cargar("escuela.json")
    if not e:
        return
    ids = [c.get("id") for c in e.get("carreras", [])]
    if ids != ["ciclo-basico", "ciencia-de-datos"]:
        errores.append("escuela.json: las carreras tienen que ser ciclo-basico y ciencia-de-datos (cada una tiene su carpeta)")
    for c in e.get("carreras", []):
        if len(str(c.get("md", "")).split()) < 80:
            errores.append(f"escuela.json {c.get('id')}: falta la presentación 'md' desarrollada")
        if not c.get("modulos"):
            errores.append(f"escuela.json {c.get('id')}: no tiene materias")
        for i, m in enumerate(c.get("modulos", []), 1):
            donde = f"escuela.json {c.get('id')} materia {i} ({m.get('titulo')})"
            des = str(m.get("desarrollo") or "")
            if len(des.split()) < MIN_PALABRAS["materia"]:
                errores.append(f"{donde}: el 'desarrollo' tiene {len(des.split())} palabras; tiene que tener al menos {MIN_PALABRAS['materia']}")
            for t in ("¿Qué es", "Qué aprendés", "Por qué importa"):
                if _norm(t).strip("¿") not in _norm(des):
                    errores.append(f"{donde}: al 'desarrollo' le falta la parte '{t}'")
            faltan = [t for t in m.get("temas", []) if _norm(t)[:30] not in _norm(des)]
            if not m.get("temas") or faltan:
                errores.append(f"{donde}: faltan temas o el desarrollo no los explica: {faltan[:3]}")
            if not m.get("estudialo"):
                errores.append(f"{donde}: falta 'estudialo'")
            for x in m.get("estudialo", []):
                if x not in publicadas:
                    errores.append(f"{donde}: 'estudialo' nombra {x}, que no está publicada")


def main():
    temario = cargar("temario.json")
    indice = cargar("lecciones/indice.json")
    noticias = cargar("noticias.json")
    progreso = cargar("progreso.json")
    if None in (temario, indice, noticias, progreso):
        return
    ids_temario = {l["id"] for b in temario["bloques"] for m in b["modulos"] for l in m["lecciones"]}
    # Programa de Estudio Learn (pedido del responsable, 23/12/2026): toda lección C- de un programa también está en algún
    # módulo del temario, salvo las de "lecciones_fuera" (con su motivo). Así ningún tema de los programas queda afuera.
    fuera = temario.get("lecciones_fuera") or {}
    for l in indice.get("lecciones", []):
        if str(l.get("id", "")).startswith("C-") and l["id"] not in ids_temario and l["id"] not in fuera:
            errores.append(f"{l['id']}: es lección de un programa y no está en ningún módulo del Programa de Estudio Learn (data/temario.json); sumala al módulo de su tema o anotá en 'lecciones_fuera' por qué queda afuera")
    ids_practica = validar_practica()
    ids_carrera = validar_carreras()
    vistos, ordenes, lecciones = set(), set(), []
    for l in indice["lecciones"]:
        i = l["id"]
        if i in vistos:
            errores.append(f"indice: lección repetida {i}")
        vistos.add(i)
        if l.get("orden") in ordenes:
            errores.append(f"indice: orden repetido {l.get('orden')} ({i})")
        ordenes.add(l.get("orden"))
        if l.get("tipo") == "practica":
            if i not in ids_practica:
                errores.append(f"indice: {i} es práctica pero no está en practica.json")
        elif l.get("tipo") == "programa":
            if not re.fullmatch(r"C-\d{4,5}", i):
                errores.append(f"indice: {i} es de programa pero su id no es C-PPMM")
        elif l.get("tipo") == "carrera":
            if i not in ids_carrera:
                errores.append(f"indice: {i} es de la carrera pero no está en carreras.json")
        elif i not in ids_temario:
            errores.append(f"indice: {i} no está en temario.json (las N-xxx van en el módulo MN del Bloque N)")
        if l.get("tipo") not in ("temario", "novedad", "practica", "carrera", "programa"):
            errores.append(f"indice: {i} tiene tipo inválido")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", l.get("fecha", "")):
            errores.append(f"indice: {i} tiene fecha inválida")
        L = cargar("lecciones/" + l.get("archivo", i + ".json"))
        if not L:
            continue
        if L.get("id") != i:
            errores.append(f"{i}: el id del archivo no coincide")
        for k in ("titulo", "bloques", "resumen", "glosario", "quiz", "fuentes"):
            if not L.get(k):
                errores.append(f"{i}: falta '{k}'")
        lecciones.append((i, L))
        palabras = len(re.findall(r"\w+", json.dumps(L.get("bloques", []), ensure_ascii=False)))
        minimo = MIN_PALABRAS.get(l.get("tipo"), 500)
        if palabras < minimo:
            errores.append(f"{i}: {palabras} palabras en sus bloques; una lección {l.get('tipo')} lleva al menos {minimo} (regla: nunca solo el título)")
        for b in L.get("bloques", []):
            validar_bloque(i, b)
        for q in L.get("quiz", []):
            if not (0 <= q.get("correcta", -1) < len(q.get("opciones", []))):
                errores.append(f"{i}: pregunta con 'correcta' fuera de rango: {q.get('pregunta', '')[:40]}")
        for f in L.get("fuentes", []):
            if not str(f.get("url", "")).startswith("https://"):
                errores.append(f"{i}: fuente sin URL https")
        validar_videos(i, L.get("videos"))
        if "videos_elegidos" in L and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(L["videos_elegidos"])):
            errores.append(f"{i}: videos_elegidos tiene que ser una fecha AAAA-MM-DD")
        tipos = {b.get("tipo") for b in L.get("bloques", [])}
        if not tipos & {"diagrama", "grafico", "interactivo"}:
            avisos.append(f"{i}: no tiene ningún gráfico, diagrama ni interactivo")
    urls, nids = set(), set()
    for n in noticias["noticias"]:
        for k in ("id", "fecha", "categoria", "titulo", "resumen", "fuente", "url"):
            if not n.get(k):
                errores.append(f"noticia {n.get('id')}: falta '{k}'")
        if n.get("id") in nids:
            errores.append(f"noticia repetida (id): {n.get('id')}")
        nids.add(n.get("id"))
        u = str(n.get("url", "")).split("#")[0].rstrip("/")
        if u in urls:
            errores.append(f"noticia repetida (url): {n.get('url')}")
        urls.add(u)
        if not str(n.get("url", "")).startswith("https://"):
            errores.append(f"noticia {n.get('id')}: la URL debe ser https")
        if n.get("leccion") and n["leccion"] not in vistos:
            errores.append(f"noticia {n.get('id')}: la lección relacionada {n['leccion']} no está publicada")
        validar_imagen_noticia(n, "noticia")
    validar_archivo_noticias(noticias, urls, nids)
    validar_diccionario(vistos, lecciones)
    validar_programas(vistos, lecciones)
    validar_escuela(vistos)
    validar_grado()
    prox = progreso.get("proximo", {})
    if prox.get("temario") and prox["temario"] in vistos:
        errores.append(f"progreso: próxima lección {prox['temario']} ya está publicada")
    if prox.get("temario") and prox["temario"] not in ids_temario:
        errores.append(f"progreso: próxima lección {prox['temario']} no existe en el temario")
    for a in progreso.get("actualizaciones", []):
        for x in a.get("lecciones", []):
            if x not in vistos:
                errores.append(f"progreso: actualización {a.get('fecha')} menciona {x}, que no está publicada")



def corte_seis_meses(fecha):
    """Fecha (AAAA-MM-DD) de hace 6 meses, igual que corteNovedades() de app.js."""
    import datetime as dt
    a, m, d = (int(x) for x in fecha.split("-"))
    m -= 6
    while m < 1:
        m += 12
        a -= 1
    # JavaScript corre el día al mes siguiente si no existe (31 de junio = 1 de julio): acá se hace igual
    base = dt.date(a, m, 1)
    return (base + dt.timedelta(days=d - 1)).isoformat()


def validar_orden(nombre, lista):
    """Las novedades se guardan de la más nueva a la más vieja (fecha y, el mismo día, id)."""
    claves = [(str(n.get("fecha", "")), str(n.get("id", ""))) for n in lista]
    for i in range(1, len(claves)):
        if claves[i] > claves[i - 1]:
            errores.append(f"{nombre}: el orden tiene que ser de la más nueva a la más vieja; {claves[i][1]} va antes que {claves[i - 1][1]}")
            return


def validar_archivo_noticias(noticias, urls, nids):
    """noticias.json tiene solo los últimos 6 meses; lo más viejo va a noticias-archivo.json, sin repetir."""
    hoy = str(noticias.get("actualizado", ""))[:10]
    if hoy:
        corte = corte_seis_meses(hoy)
        viejas = [n.get("id") for n in noticias.get("noticias", []) if str(n.get("fecha", "")) < corte]
        if viejas:
            errores.append(f"noticias.json: {len(viejas)} novedades son de antes del {corte}; movelas a noticias-archivo.json ({', '.join(map(str, viejas[:5]))}…)")
    validar_orden("noticias.json", noticias.get("noticias", []))
    archivo = cargar("noticias-archivo.json")
    if archivo is None:
        return
    validar_orden("noticias-archivo.json", archivo.get("noticias", []))
    for n in archivo.get("noticias", []):
        for k in ("id", "fecha", "categoria", "titulo", "resumen", "fuente", "url"):
            if not n.get(k):
                errores.append(f"archivo, noticia {n.get('id')}: falta '{k}'")
        if n.get("id") in nids:
            errores.append(f"archivo: noticia repetida (id): {n.get('id')}")
        nids.add(n.get("id"))
        u = str(n.get("url", "")).split("#")[0].rstrip("/")
        if u in urls:
            errores.append(f"archivo: noticia repetida (url): {n.get('url')}")
        urls.add(u)
        validar_imagen_noticia(n, "archivo, noticia")


def validar_imagen_noticia(n, donde):
    """Cada novedad lleva 'imagen' (la de la publicación original) o 'sin_imagen' con el motivo. Ver docs/specs/imagen-noticias.md."""
    im, sin = n.get("imagen"), n.get("sin_imagen")
    if im and sin:
        errores.append(f"{donde} {n.get('id')}: tiene 'imagen' y 'sin_imagen'; dejá uno solo")
    if not im and not (isinstance(sin, str) and sin.strip()):
        errores.append(f"{donde} {n.get('id')}: falta 'imagen' (la de la publicación original) o 'sin_imagen' con el motivo")
        return
    if im:
        if not isinstance(im, dict):
            errores.append(f"{donde} {n.get('id')}: 'imagen' tiene que ser un objeto con url, alt y credito")
            return
        if not str(im.get("url", "")).startswith("https://"):
            errores.append(f"{donde} {n.get('id')}: la URL de la imagen debe ser https")
        for k in ("alt", "credito"):
            if not str(im.get(k, "")).strip():
                errores.append(f"{donde} {n.get('id')}: a la imagen le falta '{k}'")
        if im.get("encuadre") not in (None, "contener"):
            errores.append(f"{donde} {n.get('id')}: 'encuadre' de la imagen solo puede ser 'contener'")
        if re.search(r"\.(mp4|webm|svg)(\?|$)", str(im.get("url", "")), re.I):
            errores.append(f"{donde} {n.get('id')}: la imagen tiene que ser una foto o gráfico (jpg, png, webp), no video ni svg")

def validar_audio(lecciones, noticias):
    """El audio grabado lo genera GitHub Actions (tools/audio). Acá solo se revisa que el índice no apunte a archivos que faltan."""
    from pathlib import Path
    raiz = Path(RAIZ)
    p = raiz / "audio" / "indice.json"
    if not p.exists():
        avisos.append("todavía no hay audio grabado (lo graba la acción 'Grabar audio' de GitHub)")
        return
    try:
        idx = json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:  # noqa: BLE001
        errores.append(f"audio/indice.json: JSON inválido ({e})")
        return
    for clave, it in idx.get("items", {}).items():
        arch = it.get("archivo", "")
        if not arch.startswith("audio/") or not (raiz / arch).is_file():
            errores.append(f"audio {clave}: falta el archivo {arch}")
        m = it.get("marcas", [])
        if not m or any(b < a for a, b in zip(m, m[1:])):
            errores.append(f"audio {clave}: marcas de tiempo inválidas")
    sin = [l for l in lecciones if l not in idx.get("items", {})] + [n.get("id") for n in noticias if "noticia:" + str(n.get("id")) not in idx.get("items", {})]
    if sin:
        avisos.append(f"{len(sin)} lecciones o novedades todavía sin audio grabado (se graban solas al subir a main): {', '.join(map(str, sin[:8]))}")


def validar_fuentes():
    doc = cargar("fuentes.json")
    if doc is None:
        return
    formatos = {f.get("id") for f in doc.get("formatos", [])}
    vistos = set()
    for f in doc.get("fuentes", []):
        fid = f.get("id")
        for k in ("id", "nombre", "formato", "plataforma", "idioma", "nivel", "trata", "para_quien", "url", "dato"):
            if not f.get(k):
                errores.append(f"fuentes: {fid} no tiene '{k}'")
        if fid in vistos:
            errores.append(f"fuentes: id repetido {fid}")
        vistos.add(fid)
        if f.get("formato") not in formatos:
            errores.append(f"fuentes: {fid} tiene formato desconocido {f.get('formato')}")
        if f.get("idioma") not in ("es", "en"):
            errores.append(f"fuentes: {fid} tiene idioma inválido")
        if f.get("nivel") not in ("inicial", "intermedio", "avanzado"):
            errores.append(f"fuentes: {fid} tiene nivel inválido")
        if not str(f.get("url", "")).startswith("https://"):
            errores.append(f"fuentes: {fid} necesita una URL https")


def validar_charlas():
    """Charlas TED y de conferencias (data/charlas.json), que se muestran en Novedades."""
    doc = cargar("charlas.json")
    if doc is None:
        return
    vistos, urls = set(), set()
    for c in doc.get("charlas", []):
        cid = c.get("id")
        for k in ("id", "titulo", "titulo_es", "orador", "evento", "tipo", "fecha", "idioma", "url", "tema", "resumen", "base", "fuente_resumen", "verificado"):
            if not c.get(k):
                errores.append(f"charlas: {cid} no tiene '{k}'")
        if cid in vistos:
            errores.append(f"charlas: id repetido {cid}")
        vistos.add(cid)
        for u in [c.get("url", "")] + list(c.get("alternativas", [])):
            if not YOUTUBE_URL.fullmatch(str(u)):
                errores.append(f"charlas: {cid} con URL de YouTube inválida: {u}")
            if u in urls:
                errores.append(f"charlas: URL repetida {u}")
            urls.add(u)
        if c.get("idioma") not in ("es", "en", "pt", "fr", "it", "de", "ja", "zh"):
            errores.append(f"charlas: {cid} con idioma inválido")
        if c.get("tipo") not in ("TED", "TEDx", "Conferencia"):
            errores.append(f"charlas: {cid} con tipo inválido (TED, TEDx o Conferencia)")
        if c.get("base") not in ("transcripcion", "cronica", "descripcion"):
            errores.append(f"charlas: {cid}: 'base' dice de dónde sale el resumen (transcripcion, cronica o descripcion)")
        if not str((c.get("fuente_resumen") or {}).get("url", "")).startswith("https://"):
            errores.append(f"charlas: {cid}: la fuente del resumen necesita una URL https")
        if not re.fullmatch(r"\d{4}-\d{2}(-\d{2})?", str(c.get("fecha", ""))):
            errores.append(f"charlas: {cid}: fecha AAAA-MM o AAAA-MM-DD")
        for k in ("vistas", "me_gusta", "suscriptores"):
            if k in c and not (isinstance(c[k], int) and c[k] >= 0):
                errores.append(f"charlas: {cid}: '{k}' tiene que ser un entero (lo mide tools/medir_charlas.py; nunca a mano)")
        if ("vistas" in c) != ("medido" in c):
            errores.append(f"charlas: {cid}: 'vistas' sin 'medido' (o al revés)")
        if c.get("duracion") and not re.fullmatch(r"\d{1,2}:\d{2}(:\d{2})?", str(c["duracion"])):
            errores.append(f"charlas: {cid}: duracion como mm:ss")
        if c.get("base") == "transcripcion":
            if len(str(c.get("desarrollo", "")).split()) < 300:
                errores.append(f"charlas: {cid}: con base 'transcripcion' lleva 'desarrollo' de 300 palabras o más (el resumen completo)")
            if not c.get("duracion"):
                errores.append(f"charlas: {cid}: con base 'transcripcion' lleva 'duracion'")
        elif c.get("desarrollo"):
            errores.append(f"charlas: {cid}: 'desarrollo' solo va cuando se leyó la transcripción (base 'transcripcion')")
        if len(str(c.get("resumen", "")).split()) < 30:
            errores.append(f"charlas: {cid}: el resumen es muy corto (regla: nunca solo el título)")


def validar_cambios():
    ruta = os.path.join(RAIZ, "CHANGELOG.md")
    if not os.path.isfile(ruta):
        errores.append("falta CHANGELOG.md")
        return
    with open(ruta, encoding="utf-8") as f:
        texto = f.read()
    vers = re.findall(r"^## \[(\d+)\.(\d+)\.(\d+)\] - (\d{4}-\d{2}-\d{2})\s*$", texto, re.M)
    if not vers:
        errores.append("CHANGELOG.md: no hay ninguna versión con el formato '## [1.2.3] - AAAA-MM-DD'")
        return
    nums = [tuple(map(int, v[:3])) for v in vers]
    for a, b in zip(nums, nums[1:]):
        if not a > b:
            errores.append(f"CHANGELOG.md: las versiones tienen que ir de la más nueva a la más vieja y sin repetirse ({'.'.join(map(str, b))} después de {'.'.join(map(str, a))})")
    fechas = [v[3] for v in vers]
    if any(x < y for x, y in zip(fechas, fechas[1:])):
        errores.append("CHANGELOG.md: las fechas tienen que ir de la más nueva a la más vieja")
    if len(re.findall(r"^## \[", texto, re.M)) != len(vers):
        errores.append("CHANGELOG.md: hay un título de versión mal escrito")


def validar_paginas():
    """Cada sección tiene su página (temario/index.html, …) armada desde index.html por tools/paginas.py."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("paginas", os.path.join(RAIZ, "tools", "paginas.py"))
    pag = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(pag)
    with open(os.path.join(RAIZ, "index.html"), encoding="utf-8") as f:
        base = f.read()
    if '<base href="./">' not in base:
        errores.append('index.html: falta <base href="./">')
        return
    for carpeta in pag.PAGINAS:
        ruta = os.path.join(RAIZ, carpeta, "index.html")
        if not os.path.isfile(ruta):
            errores.append(f"falta {carpeta}/index.html (corré python3 tools/paginas.py)")
            continue
        with open(ruta, encoding="utf-8") as f:
            if f.read() != pag.armar(base, carpeta):
                errores.append(f"{carpeta}/index.html no está al día con index.html (corré python3 tools/paginas.py)")


def validar_compartir():
    """Cada novedad tiene su página para compartir (novedades/<id>/index.html), armada por tools/compartir_novedades.py."""
    import importlib.util, io, contextlib
    spec = importlib.util.spec_from_file_location("compartir_novedades", os.path.join(RAIZ, "tools", "compartir_novedades.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    for n in mod.novedades():
        nid = n["id"]
        if not mod.ID_VALIDO.fullmatch(nid):
            errores.append(f"novedad {nid!r}: el id solo puede tener letras, números y guiones (es parte de su dirección para compartir)")
            continue
        g = n.get("gancho")
        if g is not None:
            if not isinstance(g, str) or not g.strip():
                errores.append(f"novedad {nid}: 'gancho' tiene que ser un texto")
            elif len(re.sub(r"\*\*", "", g)) > 400:
                errores.append(f"novedad {nid}: el 'gancho' para LinkedIn pasa los 400 caracteres")
            elif re.search(r"https?://", g):
                errores.append(f"novedad {nid}: el 'gancho' no lleva enlaces (el enlace lo pone la web al final del post)")
        ruta = os.path.join(RAIZ, "novedades", nid, "index.html")
        if not os.path.isfile(ruta):
            errores.append(f"falta novedades/{nid}/index.html, la página para compartir la novedad (corré python3 tools/compartir_novedades.py)")
            continue
        with open(ruta, encoding="utf-8") as f:
            if f.read() != mod.armar(n):
                errores.append(f"novedades/{nid}/index.html no está al día con la novedad (corré python3 tools/compartir_novedades.py)")
    if not os.path.isfile(os.path.join(RAIZ, "assets", "img", "compartir-learn.png")):
        errores.append("falta assets/img/compartir-learn.png (imagen para compartir las novedades sin imagen propia)")


def validar_asistente():
    """El asistente de IA: la clave queda vacía en el repo (la pone la acción Publicar) y los 3 scripts están en index.html."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("asistente_clave", os.path.join(RAIZ, "tools", "asistente_clave.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    errores.extend(mod.revisar())
    with open(os.path.join(RAIZ, "index.html"), encoding="utf-8") as f:
        base = f.read()
    orden = [base.find(f"assets/js/{n}.js") for n in ("asistente-config", "asistente-servicio", "asistente")]
    if min(orden) < 0 or orden != sorted(orden):
        errores.append("index.html: tienen que estar asistente-config.js, asistente-servicio.js y asistente.js, en ese orden")


def validar_candidatos_videos():
    """Candidatos de videos (los revisa y elige tools/verificar_videos.py): solo URLs limpias de YouTube."""
    if not os.path.exists(os.path.join(DATA, "videos_candidatos.json")):
        return
    cand = cargar("videos_candidatos.json") or {}
    for lid, lista in cand.get("lecciones", {}).items():
        for c in lista:
            if not YOUTUBE_URL.fullmatch(str(c.get("url", ""))):
                errores.append(f"videos_candidatos.json: {lid} tiene una URL inválida: {c.get('url')}")
            if c.get("idioma") not in ("es", "en"):
                errores.append(f"videos_candidatos.json: {lid} tiene un candidato con 'idioma' distinto de es o en: {c.get('url')}")
    ids_dicc = {t.get("id") for t in (cargar("diccionario.json") or {}).get("terminos", [])}
    for tid, lista in cand.get("terminos", {}).items():
        if tid not in ids_dicc:
            errores.append(f"videos_candidatos.json: el término '{tid}' no existe en el diccionario")
        urls = set()
        for c in lista:
            if not YOUTUBE_URL.fullmatch(str(c.get("url", ""))):
                errores.append(f"videos_candidatos.json: término {tid} tiene una URL inválida: {c.get('url')}")
            if c.get("url") in urls:
                errores.append(f"videos_candidatos.json: término {tid} repite el candidato {c.get('url')}")
            urls.add(c.get("url"))
            if c.get("idioma") not in ("es", "en"):
                errores.append(f"videos_candidatos.json: término {tid} tiene un candidato con 'idioma' distinto de es o en: {c.get('url')}")
            if not str(c.get("titulo", "")).strip():
                errores.append(f"videos_candidatos.json: término {tid} tiene un candidato sin 'titulo': {c.get('url')}")


def validar_examenes():
    """Bancos de preguntas integradoras del examen final (data/examenes/<curso>.json) y lista de códigos verificados."""
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import cursos as _cursos
    cs = {c["id"]: c for c in _cursos.cursos()}
    carpeta = os.path.join(DATA, "examenes")
    if os.path.isdir(carpeta):
        for nombre in sorted(os.listdir(carpeta)):
            donde = f"examenes/{nombre}"
            if not nombre.endswith(".json"):
                errores.append(f"{donde}: solo van archivos .json")
                continue
            cid = nombre[:-5]
            if cid not in cs:
                errores.append(f"{donde}: '{cid}' no es un curso de tools/cursos.py")
                continue
            d = cargar(os.path.join("examenes", nombre)) or {}
            if d.get("curso") != cid:
                errores.append(f"{donde}: 'curso' tiene que ser '{cid}'")
            ps = d.get("preguntas") or []
            if len(ps) < 10:
                errores.append(f"{donde}: necesita al menos 10 preguntas integradoras (tiene {len(ps)})")
            leccs = set(cs[cid]["lecciones"])
            vistas = set()
            for i, q in enumerate(ps, 1):
                op = q.get("opciones")
                if not str(q.get("pregunta", "")).strip() or not str(q.get("explicacion", "")).strip():
                    errores.append(f"{donde}: la pregunta {i} necesita 'pregunta' y 'explicacion'")
                if not isinstance(op, list) or len(op) != 4 or len(set(map(str, op))) != 4:
                    errores.append(f"{donde}: la pregunta {i} necesita 4 opciones distintas")
                if q.get("correcta") not in (0, 1, 2, 3):
                    errores.append(f"{donde}: la pregunta {i} tiene 'correcta' fuera de 0 a 3")
                ls = q.get("lecciones") or []
                if len(ls) < 2 and len(leccs) >= 2:
                    errores.append(f"{donde}: la pregunta {i} tiene que integrar al menos 2 lecciones")
                fuera = [x for x in ls if x not in leccs]
                if fuera:
                    errores.append(f"{donde}: la pregunta {i} cita lecciones que no son del curso: {', '.join(fuera)}")
                t = str(q.get("pregunta", "")).strip().lower()
                if t in vistas:
                    errores.append(f"{donde}: la pregunta {i} está repetida")
                vistas.add(t)
            # sesgo de largo: si la correcta suele ser la opción más larga, se adivina sin saber
            sesgo = [q for q in ps if isinstance(q.get("opciones"), list) and len(q["opciones"]) == 4 and q.get("correcta") in (0, 1, 2, 3)]
            if sesgo:
                larga = sum(1 for q in sesgo if max(range(4), key=lambda k: len(str(q["opciones"][k]))) == q["correcta"])
                razon = sum(len(str(q["opciones"][q["correcta"]])) / max(1, sum(len(str(o)) for k, o in enumerate(q["opciones"]) if k != q["correcta"]) / 3) for q in sesgo) / len(sesgo)
                if larga > 0.3 * len(sesgo) or not 0.85 <= razon <= 1.15:
                    errores.append(f"{donde}: la correcta es la opción más larga en {larga} de {len(sesgo)} preguntas (razón de largos {razon:.2f}); emparejá el largo de las opciones para que no se adivine (máximo 30% y razón entre 0,85 y 1,15)")
    for cid, c in cs.items():
        if c["completo"] and not os.path.exists(os.path.join(carpeta, cid + ".json")):
            avisos.append(f"el curso {cid} está completo y todavía no tiene examen final en data/examenes/")
    if os.path.exists(os.path.join(DATA, "certificaciones.json")):
        lista = cargar("certificaciones.json") or {}
        codigos = set()
        for x in lista.get("certificaciones", []):
            k = str(x.get("codigo", ""))
            if not re.fullmatch(r"LRN-\d{8}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}", k):
                errores.append(f"certificaciones.json: código inválido: {k}")
            if k in codigos:
                errores.append(f"certificaciones.json: código repetido: {k}")
            codigos.add(k)
            if x.get("curso") not in cs:
                errores.append(f"certificaciones.json: {k} tiene un curso que no existe: {x.get('curso')}")
            if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(x.get("fecha", ""))):
                errores.append(f"certificaciones.json: {k} necesita 'fecha' AAAA-MM-DD")


def validar_spec_modulos():
    # Compuerta contra el desvío de la spec: "Próxima:" de docs/specs/modulos-programas.md tiene que ser
    # el primer pendiente de tools/pendientes_programas.txt (o "ninguna" si no quedan).
    ruta = os.path.join(RAIZ, "docs", "specs", "modulos-programas.md")
    if not os.path.exists(ruta):
        return
    txt = open(ruta, encoding="utf-8").read()
    pend = [l.split()[0] for l in open(os.path.join(RAIZ, "tools", "pendientes_programas.txt"), encoding="utf-8") if l.startswith("C-")]
    m = re.search(r"^- Próxima: (\S+?)\.?$", txt, re.M)
    esperado = pend[0] if pend else "ninguna"
    if not m:
        errores.append("docs/specs/modulos-programas.md: falta la línea '- Próxima: C-XXXX.' en 'Dónde quedó'")
    elif m.group(1) != esperado:
        errores.append(f"docs/specs/modulos-programas.md dice 'Próxima: {m.group(1)}' y el primer pendiente es {esperado}: actualizá 'Dónde quedó'")
    m = re.search(r"(\d+) pendientes", txt)
    if m and int(m.group(1)) != len(pend):
        errores.append(f"docs/specs/modulos-programas.md dice {m.group(1)} pendientes y tools/pendientes_programas.txt tiene {len(pend)}")


main()
validar_examenes()
validar_spec_modulos()
validar_candidatos_videos()
validar_fuentes()
validar_charlas()
validar_cambios()
validar_paginas()
validar_compartir()
validar_asistente()
for a in avisos:
    print("AVISO:", a)
for e in errores:
    print("ERROR:", e)
print("OK: datos válidos" if not errores else f"{len(errores)} errores")
sys.exit(1 if errores else 0)
