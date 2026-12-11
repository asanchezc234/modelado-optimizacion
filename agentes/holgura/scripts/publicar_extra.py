#!/usr/bin/env python3
"""Holgura · valida y copia al repositorio los datos públicos que preparan los agentes.

Uso: python3 publicar_extra.py CARPETA_PRIVADA REPO/data
Copia de carpeta_privada/publico/ a REPO/data/ solo estos archivos, y solo si pasan la validación:
  semana.json y novedades.json  (los arma Holgura). El sitio ya no muestra «El error de la semana».
Validación: JSON con las claves esperadas; los campos *_html no pueden tener <script>, <iframe>, <style>,
atributos on...= ni enlaces javascript:; ningún texto puede tener códigos de estudiante ni correos.
Después corre SIEMPRE revisar_privacidad.py sobre todo el repositorio."""
import json, os, re, shutil, sys
CLAVES = {'semana.json': {'semestre', 'semana', 'tema', 'entregas', 'proximo_parcial'},
          'novedades.json': {'items'}}
MALO = re.compile(r'(?i)<\s*(script|iframe|style|object|embed)|\bon[a-z]+\s*=|javascript:|(?<!\d)20\d{7}(?!\d)|[\w.+-]+@[\w-]+\.[\w.]+')
P, D = os.path.expanduser(sys.argv[1]), sys.argv[2]; ok = True
for f, claves in CLAVES.items():
    src = os.path.join(P, 'publico', f)
    if not os.path.exists(src): print(f'{f}: no hay (el sitio usa su respaldo)'); continue
    try: d = json.load(open(src))
    except Exception as e: print(f'{f}: JSON inválido ({e})'); ok = False; continue
    falta = claves - set(d)
    if f == 'novedades.json' and isinstance(d.get('items'), list):
        d['items'] = d['items'][:4]
        falta |= {f'items[{i}].{k}' for i, it in enumerate(d['items']) for k in ('fecha', 'titulo', 'enlace') if k not in it}
    malos = [m.group(0) for m in MALO.finditer(json.dumps(d, ensure_ascii=False))]
    if falta or malos: print(f'{f}: NO se publica (faltan {sorted(falta)}; contenido no permitido: {malos[:3]})'); ok = False; continue
    json.dump(d, open(os.path.join(D, f), 'w'), ensure_ascii=False, indent=1); print(f'{f}: ok')
sys.exit(0 if ok else 1)
