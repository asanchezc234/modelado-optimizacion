#!/usr/bin/env python3
"""Holga Gura · convierte las notas privadas (leídas de Bloque Neón) en data/tablero.json del sitio.

Uso: python3 agregados.py notas_privadas.json SITIO/data/tablero.json [--estudiantes N]
notas_privadas.json (PRIVADO, nunca va al repositorio):
 {"semestre": "2026-20",
  "actividades": [{"w": 5, "name": "Complementaria 5", "kind": "comp|lab|proj", "done": true,
                   "secs": {"Sección 1": [4.2, 3.8, ...], ...},          # notas visibles, sin nombres
                   "crit": {"Lectura de datos y conjuntos": 92, ...}}],   # % promedio de logro por criterio
  "proyectos": [{"name": "Proyecto 1", "when": "Semanas 4 a 8", "state": "En curso", "step": 1}]}
Protección: solo notas ya VISIBLES para los estudiantes; secciones con menos de 5 notas salen vacías;
cada lista se ordena y se redondea a 0,1 (no conserva el orden de la clase ni decimales finos)."""
import json, sys, datetime
MIN_N = 5

def main(src, dst, estudiantes=None):
    d = json.load(open(src)); acts = []
    for a in d['actividades']:
        secs = []
        for s, g in sorted(a.get('secs', {}).items(), key=lambda kv: int(''.join(c for c in kv[0] if c.isdigit()) or 0)):
            g = [x for x in g if isinstance(x, (int, float))]
            secs.append({'sec': s, 'grades': sorted(round(x, 1) for x in g) if len(g) >= MIN_N and a.get('done') else []})
        crit = [[c, round(v) if v is not None else None] for c, v in a.get('crit', {}).items()]
        acts.append({'w': a['w'], 'name': a['name'], 'kind': a['kind'], 'done': bool(a.get('done')), 'secs': secs, 'crit': crit})
    out = {'ejemplo': False, 'semestre': d.get('semestre'), 'actualizado': datetime.datetime.now().strftime('%Y-%m-%d %H:%M'),
           'acts': sorted(acts, key=lambda a: a['w']), 'proj': d.get('proyectos', [])}
    if estudiantes: out['cifras'] = {'estudiantes': int(estudiantes)}
    json.dump(out, open(dst, 'w'), ensure_ascii=False)
    print('ok', dst, len(acts), 'actividades')

if __name__ == '__main__':
    a = sys.argv[1:]; n = None
    if '--estudiantes' in a: i = a.index('--estudiantes'); n = a[i + 1]; a = a[:i] + a[i + 2:]
    main(a[0], a[1], n)
