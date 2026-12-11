#!/usr/bin/env python3
"""Julián · avisa a Maximus (y a Dina Mica) de los errores que se repiten en los preparciales.

Uso: python3 avisar_errores.py CARPETA_PRIVADA [--fecha AAAA-MM-DD] [--minimo 3]
Lee carpeta_privada/resultados.json (intentos que Julián calificó; cada uno con "errores": ["etiqueta corta", ...])
y, si una misma etiqueta aparece en al menos --minimo intentos de esa noche (o en el 30 % o más con 5+ intentos),
agrega un aviso a carpeta_privada/avisos/errores_frecuentes.jsonl:
  {"fecha", "prob", "error", "veces", "de"}
Maximus lee esos avisos al empezar su corrida del jueves y Dina Mica los usa para «El error de la semana».
Sin nombres ni códigos: solo la etiqueta del error y cuántas veces apareció."""
import argparse, datetime as dt, json, os
from collections import Counter, defaultdict
ap = argparse.ArgumentParser(); ap.add_argument('carpeta'); ap.add_argument('--fecha'); ap.add_argument('--minimo', type=int, default=3)
a = ap.parse_args(); P = os.path.expanduser(a.carpeta); hoy = a.fecha or dt.date.today().isoformat()
res = [r for r in json.load(open(os.path.join(P, 'resultados.json'))) if str(r.get('fecha', ''))[:10] == hoy]
por = defaultdict(list); [por[r['prob']].append(r) for r in res]
os.makedirs(os.path.join(P, 'avisos'), exist_ok=True); n = 0
with open(os.path.join(P, 'avisos', 'errores_frecuentes.jsonl'), 'a') as f:
    for prob, rs in por.items():
        c = Counter(e for r in rs for e in set(r.get('errores', [])))
        for err, k in c.items():
            if k >= a.minimo or (len(rs) >= 5 and k / len(rs) >= 0.3):
                f.write(json.dumps({'fecha': hoy, 'prob': prob, 'error': err, 'veces': k, 'de': len(rs)}, ensure_ascii=False) + '\n'); n += 1
print(f'{len(res)} intentos de {hoy}; {n} avisos para Maximus')
