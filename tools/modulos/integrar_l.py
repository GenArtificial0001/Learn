"""Integra lecciones nuevas del Programa completo Learn (L-110 en adelante) escritas en <TRABAJO>/out/ (L-xxx.json + L-xxx.meta.json).

Uso, desde la raíz del repo:  python3 tools/modulos/integrar_l.py L-113 L-117 ...
Carpeta de trabajo: variable LEARN_TRABAJO_L (por defecto /tmp/learnwork/l), con plan.json / plan_ingles.json
(cada lección: id, bloque, modulo, titulo y los temas oficiales que cubre, con su programa).
Hace: suma la lección al módulo de data/temario.json (crea el módulo en su bloque si no existe), al índice,
agrega términos nuevos al diccionario sin repetir ids ni variantes, suma candidatos de video, y en
tools/cobertura_manual.json cambia "falta" por "lecciones": [id] en los temas que cubre. Después hay que correr
python3 tools/cobertura_temas.py y python3 tools/modulos/temas_sin_cubrir.py.
"""
import datetime, json, os, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
W = os.environ.get('LEARN_TRABAJO_L', '/tmp/learnwork/l').rstrip('/') + '/'
HOY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).date().isoformat()
def guardar(ruta, obj):
    """Guarda respetando la sangría y el salto final del archivo que ya existe (así el diff toca solo lo nuevo)."""
    ind, fin = 2, '\n'
    if os.path.exists(ruta):
        txt = open(ruta).read(); l2 = txt.split('\n')[1] if '\n' in txt else ''
        ind = (len(l2) - len(l2.lstrip(' '))) or 2; fin = '\n' if txt.endswith('\n') else ''
    open(ruta, 'w').write(json.dumps(obj, ensure_ascii=False, indent=ind) + fin)
plan = {}
for f in ('plan.json', 'plan_ingles.json'):
    if os.path.exists(W + f):
        for p in json.load(open(W + f)): plan[p['id']] = p
tem = json.load(open(R + 'data/temario.json'))
dic = json.load(open(R + 'data/diccionario.json'))
idx = json.load(open(R + 'data/lecciones/indice.json'))
vc = json.load(open(R + 'data/videos_candidatos.json'))
man = json.load(open(R + 'tools/cobertura_manual.json'))
car = json.load(open(R + 'data/carreras.json'))
esc = {p['id']: p.get('escalon') for p in car['programas']}
uni = {i for i, e in esc.items() if e == 'universitario'}
NOMBRE = {'doctorado': 'doctorados', 'maestrias': 'maestrías', 'posgrados': 'posgrados', 'universitario': 'grados',
          'terciario': 'terciarios', 'certificaciones': 'certificaciones', 'cursos': 'cursos'}
lista = idx['lecciones'] if isinstance(idx, dict) else idx
existentes = {t['id'] for t in dic['terminos']}
variantes = {}
for t in dic['terminos']:
    for v in t.get('variantes', []) + [t['termino']]: variantes[v.lower()] = t['id']
nuevos = cands = cubiertos = 0; quitados = []
ultimo = max(int(m['id'][1:]) for b in tem['bloques'] for m in b['modulos'] if m['id'][1:].isdigit())
for i in sys.argv[1:]:
    p = plan[i]
    les = json.load(open(W + 'out/' + i + '.json')); meta = json.load(open(W + 'out/' + i + '.meta.json'))
    les['modulo'] = p['modulo']
    bl = next(b for b in tem['bloques'] if b['id'] == p['bloque'])
    mod = next((m for m in bl['modulos'] if m['titulo'] == p['modulo']), None)
    progs = []
    for t in p['temas']:
        if t['programa'] not in progs: progs.append(t['programa'])
    if mod is None:
        ultimo += 1
        mod = {'titulo': p['modulo'], 'base': '', 'lecciones': [], 'nota': '', 'id': f'M{ultimo}'}
        bl['modulos'].append(mod)
    if not mod.get('nota'):
        mod['nota'] = 'Temas que piden programas que Learn publica y que ninguna otra lección cubría (regla del 19/12/2026: el Programa completo Learn enseña todo).'
    de = [x for x in progs if x in uni]
    if de: mod['de'] = list(dict.fromkeys((mod.get('de') or []) + de))
    if not mod.get('base') or mod['base'].startswith('Lo piden'):
        escs = []
        for l in mod['lecciones'] + [{'id': i}]:
            for t in plan.get(l['id'], {}).get('temas', []):
                n = NOMBRE.get(esc.get(t['programa']), 'programas')
                if n not in escs: escs.append(n)
        mod['base'] = 'Lo piden ' + (', '.join(escs[:-1]) + ' y ' + escs[-1] if len(escs) > 1 else escs[0])
    if not any(l['id'] == i for l in mod['lecciones']):
        mod['lecciones'].append({'id': i, 'titulo': les['titulo'], 'fuentes': []})
        if mod['id'][1:].isdigit() and int(mod['id'][1:]) > 25: mod['lecciones'].sort(key=lambda l: l['id'])
    guardar(R + f'data/lecciones/{i}.json', les)
    if not any(e['id'] == i for e in lista):
        orden = max(e['orden'] for e in lista if e['orden'] < 1000) + 1  # único: los C- usan 1000+, las N- 4000+
        lista.append({'id': i, 'titulo': les['titulo'], 'tipo': 'temario', 'fecha': HOY, 'orden': orden, 'archivo': i + '.json'})
    for t in meta.get('terminos', []):
        if t['id'] in existentes: quitados.append((i, t['id'], 'id existe')); continue
        if t['termino'].lower() in variantes: quitados.append((i, t['id'], 'nombre ya es de ' + variantes[t['termino'].lower()])); continue
        t['variantes'] = [v for v in t.get('variantes', []) if v.lower() not in variantes]
        t['relacionados'] = [r for r in t.get('relacionados', []) if r in existentes]
        t.setdefault('leccion', i)
        dic['terminos'].append(t); existentes.add(t['id']); nuevos += 1
        for v in t['variantes'] + [t['termino']]: variantes[v.lower()] = t['id']
    L = vc['lecciones'].setdefault(i, []); urls = {c['url'] for c in L}
    for c in meta.get('candidatos', []):
        if c['url'] not in urls: L.append(c); urls.add(c['url']); cands += 1
    for t in p['temas']:
        for x in man['temas']:
            if x.get('falta') and x['programa'] == t['programa'] and x['materia'] == t['materia'] and x['tema'] == t['tema']:
                del x['falta']; x['lecciones'] = [i]; cubiertos += 1
for ruta, obj in (('data/temario.json', tem), ('data/diccionario.json', dic), ('data/lecciones/indice.json', idx),
                  ('data/videos_candidatos.json', vc), ('tools/cobertura_manual.json', man)):
    guardar(R + ruta, obj)
print('términos nuevos', nuevos, 'candidatos', cands, 'temas cubiertos', cubiertos, 'quitados', quitados)
