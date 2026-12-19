"""Integra lecciones de módulos de programas escritas en <TRABAJO>/out/ (C-PPMM.json + C-PPMM.meta.json).

Uso, desde la raíz del repo:  python3 tools/modulos/integrar.py C-2104 C-2105 ...
Carpeta de trabajo: variable LEARN_TRABAJO (por defecto /tmp/learnwork/c).
Suma la lección al índice, marca el módulo en carreras.json, agrega términos nuevos al diccionario sin repetir
ids ni variantes, suma candidatos de video y saca los ids de tools/pendientes_programas.txt.
Después: python3 tools/validar.py, CHANGELOG, ?v= en index.html y python3 tools/paginas.py.
"""
import datetime, json, os, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
O = os.environ.get('LEARN_TRABAJO', '/tmp/learnwork/c').rstrip('/') + '/out/'
ids = sys.argv[1:]
HOY = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3))).date().isoformat()
car=json.load(open(R+'data/carreras.json'))
dic=json.load(open(R+'data/diccionario.json'))
idx=json.load(open(R+'data/lecciones/indice.json'))
vc=json.load(open(R+'data/videos_candidatos.json'))
lista = idx['lecciones'] if isinstance(idx,dict) else idx
existentes={t['id'] for t in dic['terminos']}
variantes={}
for t in dic['terminos']:
    for v in t.get('variantes',[]): variantes[v.lower()]=t['id']
nuevos=0; cands=0; quitados=[]
for i in ids:
    les=json.load(open(O+i+'.json')); meta=json.load(open(O+i+'.meta.json'))
    pi,mi=int(i[2:-2]),int(i[-2:])  # C-PPMM o C-PPPMM
    # el programa con ese número: el campo "pp" si lo tiene, si no su posición
    prog=next(p for pos,p in enumerate(car['programas'],1) if p.get('pp',pos)==pi)
    mod=prog['modulos'][mi-1]
    if not mod.get('temas'): mod['temas']=meta['temas_oficiales']
    mod['leccion']=i
    json.dump(les,open(R+f'data/lecciones/{i}.json','w'),ensure_ascii=False,indent=2)
    if not any(e['id']==i for e in lista):
        lista.append({"id":i,"titulo":les['titulo'],"tipo":"programa","fecha":HOY,"orden":1000+pi*100+mi,"archivo":i+".json"})
    for t in meta.get('terminos',[]):
        if t['id'] in existentes: quitados.append((i,t['id'],'id existe')); continue
        vs=[v for v in t.get('variantes',[]) if v.lower() not in variantes]
        if t['termino'].lower() in variantes: quitados.append((i,t['id'],'nombre ya es de '+variantes[t['termino'].lower()])); continue
        t['variantes']=vs
        t['relacionados']=[r for r in t.get('relacionados',[]) if r in existentes]
        dic['terminos'].append(t); existentes.add(t['id']); nuevos+=1
        for v in vs: variantes[v.lower()]=t['id']
    L=vc['lecciones'].setdefault(i,[])
    urls={c['url'] for c in L}
    for c in meta.get('candidatos',[]):
        if c['url'] not in urls: L.append(c); urls.add(c['url']); cands+=1
json.dump(car,open(R+'data/carreras.json','w'),ensure_ascii=False,indent=1)
json.dump(dic,open(R+'data/diccionario.json','w'),ensure_ascii=False,indent=1)
json.dump(idx,open(R+'data/lecciones/indice.json','w'),ensure_ascii=False,indent=2)
json.dump(vc,open(R+'data/videos_candidatos.json','w'),ensure_ascii=False,indent=2)
p=open(R+'tools/pendientes_programas.txt').read().splitlines()
p=[l for l in p if not any(l.startswith(i) for i in ids)]
open(R+'tools/pendientes_programas.txt','w').write('\n'.join(p)+'\n')
print('terminos nuevos',nuevos,'candidatos',cands,'quitados',quitados)
print('pendientes', sum(1 for l in p if l.startswith('C-')))
