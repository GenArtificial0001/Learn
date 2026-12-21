"""Regenera docs/temas-sin-cubrir.md desde tools/cobertura_manual.json: los temas oficiales marcados "falta": true,
agrupados por la lección nueva que los va a cubrir ("propuesta"). Uso: python3 tools/modulos/temas_sin_cubrir.py"""
import collections, json, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
man = json.load(open(R + 'tools/cobertura_manual.json'))['temas']
F = [x for x in man if x.get('falta')]
hechos = [x for x in man if x.get('propuesta') and x.get('lecciones')]
g = collections.OrderedDict()
for x in sorted(F, key=lambda x: x['propuesta']): g.setdefault(x['propuesta'], []).append(x)
out = ['# Temas oficiales que ninguna lección de Learn cubre todavía', '',
       'Regla del responsable de Learn (19/12/2026): todo tema oficial de cualquier programa (grado, posgrado, maestría, doctorado, cursos) que ninguna lección de Learn cubra completo se agrega como **lección nueva del Programa completo Learn** (`data/temario.json`) y se suma a la materia, para que estudiando en un solo lugar se pueda llegar a experto en IA.', '',
       '**Cómo se armó (19/12/2026):** `tools/cobertura_temas.py` marcó 223 de 955 temas en los que ninguna lección de la materia nombraba las palabras clave. Una revisión a mano, leyendo las lecciones, separó los requisitos o trámites, los que ya cubría alguna lección y 81 que faltaban de verdad. Todo quedó en `tools/cobertura_manual.json`, que manda sobre la búsqueda automática.', '',
       f'**Avance:** {len(hechos)} de esos temas ya tienen su lección nueva publicada; quedan **{len(F)}**, agrupados en {len(g)} lecciones por escribir.', '',
       'Cuando una lección se publica, `tools/modulos/integrar_l.py` la suma al Programa completo Learn y cambia `"falta": true` por `"lecciones": ["L-xxx"]` en sus temas; después se corren `python3 tools/cobertura_temas.py` y este script.', '',
       f'## {len(g)} lecciones por escribir ({len(F)} temas)', '']
for k, (prop, xs) in enumerate(g.items(), 1):
    out.append(f'{k}. **{prop}** ({len(xs)} tema{"s" if len(xs) > 1 else ""})')
    for x in xs: out.append(f'   - `{x["programa"]}` · {x["materia"]} · {x["tema"][:160]}')
    if xs[0].get('nota'): out.append(f'   - Qué tiene que enseñar: {xs[0]["nota"]}')
open(R + 'docs/temas-sin-cubrir.md', 'w').write('\n'.join(out) + '\n')
print('faltan', len(F), 'en', len(g), 'lecciones; cubiertos con lección nueva', len(hechos))
