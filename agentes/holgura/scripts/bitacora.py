#!/usr/bin/env python3
"""Holgura · arma data/agentes.json (la bitácora de los agentes que el sitio muestra como tabla).

Uso: python3 bitacora.py CARPETA_PRIVADA REPO/data/agentes.json
Lee carpeta_privada/consumo/registro.jsonl (corridas de todos los agentes) y carpeta_privada/notas_agentes.json
(la nota de 1 a 5 que Dina Mica le pone a cada agente). Solo totales de los últimos 7 días: nada de estudiantes."""
import datetime as dt, json, os, sys
AG = [('maximus', 'Maximus'), ('julian', 'Julián'), ('factibilius', 'Factibilius'), ('holgura', 'Holgura'), ('dina', 'Dina Mica')]
P, dst = os.path.expanduser(sys.argv[1]), sys.argv[2]
rp = os.path.join(P, 'consumo', 'registro.jsonl')
reg = [json.loads(l) for l in open(rp) if l.strip()] if os.path.exists(rp) else []
notas = json.load(open(os.path.join(P, 'notas_agentes.json'))) if os.path.exists(os.path.join(P, 'notas_agentes.json')) else {}
hace7 = (dt.datetime.now() - dt.timedelta(days=7)).strftime('%Y-%m-%d %H:%M')
out = []
for k, n in AG:
    rs = [r for r in reg if r['agente'] == k]; sem = [r for r in rs if r['fin'] >= hace7]
    ult = max(rs, key=lambda r: r['fin']) if rs else None
    estado = 'sin correr' if not ult else ('con errores' if ult.get('errores') else 'ok')
    out.append({'clave': k, 'nombre': n, 'ultima': ult['fin'] if ult else None, 'estado': estado,
                'ensayo': bool(ult and 'ensayo' in (ult.get('nota') or '')),
                'corridas_semana': len(sem), 'procesados_semana': sum(r['procesados'] for r in sem),
                'tokens_semana': sum(r.get('tokens_reales') or r['tokens_total_est'] for r in sem),
                'nota': (notas.get(k) or {}).get('nota')})
json.dump({'actualizado': dt.datetime.now().strftime('%Y-%m-%d %H:%M'), 'agentes': out}, open(dst, 'w'), ensure_ascii=False, indent=1)
print('ok', dst)
