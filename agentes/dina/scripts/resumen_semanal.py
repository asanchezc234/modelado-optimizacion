#!/usr/bin/env python3
"""Dina Mica · arma las cifras del resumen semanal a partir de la carpeta privada del equipo.

Uso: python3 resumen_semanal.py CARPETA_PRIVADA [--hasta AAAA-MM-DD] [--rubrica ruta/rubrica_complementarias.json] > cifras.md
Lee (si existen; lo que falte se marca "sin datos"):
  maximus/*.json            notas de Maximus por entrega (formato en la skill maximus)
  resultados.json         intentos de preparciales calificados por Julián
  esfuerzo.json           intentos por estudiante (uso del sitio)
  consumo/registro.jsonl  corridas de todos los agentes con tokens estimados
  calidad.json            opcional: {"maximus": {"revisadas": n, "cambiadas": n, "dif_prom": x}} medido en Bloque Neón
  analitica.json          opcional: {"visitas": n, "visitantes": n, "paginas": {"#preparciales": n, ...}} (herramienta de analítica)
  correo/resumen.md       opcional: resumen del correo del curso escrito por Dina (cuando el correo esté habilitado)
Escribe Markdown. Dina agrega después la lectura en palabras y lo entrega al equipo."""
import argparse, datetime as dt, glob, json, os, statistics as st
from collections import Counter, defaultdict
ap = argparse.ArgumentParser(); ap.add_argument('carpeta'); ap.add_argument('--hasta'); ap.add_argument('--rubrica')
a = ap.parse_args(); P = os.path.expanduser(a.carpeta)
hasta = dt.date.fromisoformat(a.hasta) if a.hasta else dt.date.today(); desde = hasta - dt.timedelta(days=6)
en = lambda f: f and desde <= dt.date.fromisoformat(str(f)[:10]) <= hasta
ld = lambda n, d=None: json.load(open(os.path.join(P, n))) if os.path.exists(os.path.join(P, n)) else d
num = lambda x, k=2: f"{x:,.{k}f}".replace(',', 'X').replace('.', ',').replace('X', '.')
ent = lambda x: f"{round(x):,}".replace(',', '.')
nombres = {}
if a.rubrica and os.path.exists(a.rubrica): nombres = {c['id']: c['nombre'] for c in json.load(open(a.rubrica))['criterios']}
out = [f"# Resumen semanal · {desde:%d/%m} al {hasta:%d/%m/%Y}", '']

# 1. Complementarias
out += ['## Cómo salieron las complementarias', '']
filas = []
for f in sorted(glob.glob(os.path.join(P, 'maximus', '*.json'))):
    if en(os.path.basename(f)[:10]): filas += json.load(open(f))
if not filas: out += ['Sin datos de Maximus esta semana.', '']
for act in sorted({r['actividad'] for r in filas}):
    rs = [r for r in filas if r['actividad'] == act]; notas = [r['puntos'] for r in rs]
    out += [f"### {act}", f"- Entregas calificadas: **{len(rs)}** · promedio **{num(st.mean(notas))}** / 5 · mediana {num(st.median(notas))} · bajo 3: {sum(n < 3 for n in notas)}"]
    sec = defaultdict(list); [sec[r['seccion']].append(r['puntos']) for r in rs]
    out.append('- Por sección: ' + ' · '.join(f"{s} {num(st.mean(v))} ({len(v)})" for s, v in sorted(sec.items())))
    lg = defaultdict(list)
    for r in rs:
        for cid, pts, mx in r['criterios']: lg[cid].append(pts / mx if mx else 0)
    pct = sorted(((st.mean(v) * 100, nombres.get(c, c)) for c, v in lg.items()))
    if pct:
        out.append('- Puntos más débiles: ' + ', '.join(f"{n} ({p:.0f} %)" for p, n in pct[:2]))
        out.append('- Puntos más fuertes: ' + ', '.join(f"{n} ({p:.0f} %)" for p, n in pct[::-1][:2]))
    errs = Counter(e for r in rs for e in r.get('errores_comunes', []))
    if errs: out.append('- Errores más repetidos: ' + '; '.join(f"{e} ({c})" for e, c in errs.most_common(4)))
    baja = sum(r.get('confianza') == 'baja' for r in rs); nocorre = sum(not r.get('corrio', True) for r in rs)
    out += [f"- Confianza baja: {baja} · código que no corrió: {nocorre}", '']

# 2. Preparciales y uso del sitio
out += ['## Preparciales y uso del sitio', '']
res = [r for r in (ld('resultados.json', []) or []) if en(r.get('fecha'))]
if res:
    porp = defaultdict(list); [porp[r['prob']].append(r['nota']) for r in res]
    out.append(f"- Intentos corregidos por Julián: **{len(res)}** de **{len({r['codigo'] for r in res})}** estudiantes distintos · promedio {num(st.mean(r['nota'] for r in res))}")
    out.append('- Por problema: ' + ' · '.join(f"{p} {num(st.mean(v))} ({len(v)})" for p, v in sorted(porp.items(), key=lambda kv: -len(kv[1]))))
else: out.append('- Sin intentos de preparciales esta semana.')
esf = ld('esfuerzo.json', []) or []
if esf: out.append(f"- Estudiantes que han practicado alguna vez: **{len(esf)}** · intentos acumulados: {sum(e.get('intentos', 0) for e in esf)}")
an = ld('analitica.json')
if an:
    out.append(f"- Visitas al sitio: **{an.get('visitas', '?')}** de {an.get('visitantes', '?')} visitantes")
    if an.get('paginas'): out.append('- Secciones más vistas: ' + ', '.join(f"{k} ({v})" for k, v in sorted(an['paginas'].items(), key=lambda kv: -kv[1])[:5]))
else: out.append('- Visitas al sitio: sin medición (el sitio aún no tiene analítica). La señal de uso son los intentos de arriba.')
out.append('')

# 3. Tokens
out += ['## Tokens gastados por los agentes', '']
reg = []
if os.path.exists(os.path.join(P, 'consumo', 'registro.jsonl')):
    reg = [json.loads(l) for l in open(os.path.join(P, 'consumo', 'registro.jsonl')) if l.strip()]
reg = [r for r in reg if en(r['fin'])]
if not reg: out += ['Sin corridas registradas esta semana.', '']
else:
    out += ['| Agente | Corridas | Procesados | Errores | Tokens estimados | Tokens por elemento | Reales |', '|---|---|---|---|---|---|---|']
    por = defaultdict(list); [por[r['agente']].append(r) for r in reg]
    for ag, rs in sorted(por.items()):
        tok = sum(r['tokens_total_est'] for r in rs); pr = sum(r['procesados'] for r in rs)
        reales = sum(r['tokens_reales'] or 0 for r in rs)
        out.append(f"| {ag} | {len(rs)} | {pr} | {sum(r['errores'] for r in rs)} | {ent(tok)} | {ent(tok / pr) if pr else '–'} | {ent(reales) if reales else '–'} |")
    out += [f"\nTotal estimado de la semana: **{ent(sum(r['tokens_total_est'] for r in reg))} tokens** (estimación; el dato real está en Configuración → Uso de la cuenta del curso).", '']

# 4. Evaluación de los agentes
out += ['## Evaluación de los agentes', '']
esperado = {'maximus': 1, 'julian': 7, 'holgura': 7, 'factibilius': None}  # Dina no se califica a sí misma
cal = ld('calidad.json', {}) or {}
porag = defaultdict(list); [porag[r['agente']].append(r) for r in reg]
out += ['| Agente | Puntualidad | Errores | Calidad | Nota (1 a 5) | Comentario |', '|---|---|---|---|---|---|']
notas_ag = {}
for ag, esp in esperado.items():
    rs = porag.get(ag, [])
    if esp is None and not rs: out.append(f"| {ag} | no le tocaba | – | – | – | Corre solo al cierre de proyectos. |"); continue
    punt = min(1, len(rs) / esp) if esp else 1
    pr = sum(r['procesados'] for r in rs); er = sum(r['errores'] for r in rs); terr = er / pr if pr else (1 if not rs else 0)
    c = cal.get(ag); q = None; com = []
    if c and c.get('revisadas'):
        q = 1 - c.get('cambiadas', 0) / c['revisadas']; com.append(f"el equipo cambió {c.get('cambiadas', 0)} de {c['revisadas']} notas (dif. prom. {num(c.get('dif_prom', 0))})")
    nota = 1 + 4 * (0.4 * punt + 0.3 * (1 - min(terr, 1)) + 0.3 * (q if q is not None else (1 - min(terr, 1))))
    if punt < 1: com.append(f"corrió {len(rs)} de {esp} veces")
    if er: com.append(f"{er} error" + ("es" if er > 1 else ""))
    notas_ag[ag] = {'nota': round(nota, 1), 'comentario': '; '.join(com) or 'sin novedades'}
    out.append(f"| {ag} | {len(rs)}/{esp} | {er} | {'–' if q is None else f'{q * 100:.0f} %'} | **{num(nota, 1)}** | {'; '.join(com) or 'sin novedades'} |")
json.dump(notas_ag, open(os.path.join(P, 'notas_agentes.json'), 'w'), ensure_ascii=False, indent=1)
out += ['', 'Nota = 40 % puntualidad + 30 % sin errores + 30 % calidad (notas que el equipo no tuvo que cambiar). Sin medición de calidad, ese 30 % usa la tasa de errores.', '']

# 5. Avisos de Julián y buzón anónimo
av = []
ap_ = os.path.join(P, 'avisos', 'errores_frecuentes.jsonl')
if os.path.exists(ap_): av = [json.loads(l) for l in open(ap_) if l.strip()]
av = [x for x in av if en(x['fecha'])]
out += ['## Errores repetidos en preparciales (avisos de Julián)', '']
out += [f"- {x['prob']}: «{x['error']}» en {x['veces']} de {x['de']} intentos ({x['fecha']})" for x in av] or ['- Ninguno esta semana.']
out += ['', '## Buzón anónimo', '']
bz = [f for f in sorted(glob.glob(os.path.join(P, 'buzon', '*.csv'))) if en(os.path.basename(f)[:10])]
if bz:
    import csv
    n = sum(max(0, len(list(csv.reader(open(f, encoding='utf-8-sig')))) - 1) for f in bz)
    out += [f"- Respuestas nuevas: **{n}** (archivos: {', '.join(os.path.basename(f) for f in bz)}). Resumen en palabras abajo, escrito por Dina Mica.", '']
else: out += ['- Sin respuestas nuevas (o el equipo aún no dejó el export en la carpeta privada buzon/).', '']

# 6. Correo
out += ['## Correo del curso', '']
cp = os.path.join(P, 'correo', 'resumen.md')
out += [open(cp).read() if os.path.exists(cp) else 'Pendiente: el correo del curso aún no está conectado.', '']
print('\n'.join(out))
