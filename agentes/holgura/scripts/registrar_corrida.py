#!/usr/bin/env python3
"""Registro de cada corrida de un agente, con los tokens que gastó.

Uso (al FINAL de cada corrida, siempre, aunque haya fallado):
  python3 registrar_corrida.py CARPETA_PRIVADA --agente julian \
     --leido-caracteres 182000 --escrito-caracteres 24000 --imagenes 14 \
     --procesados 9 --errores 1 --nota "2 intentos sin clave" [--tokens-reales 123456]

Cómo se cuentan los tokens:
- Un agente no puede leer desde adentro cuántos tokens lleva gastados. Por eso este registro guarda una
  ESTIMACIÓN: lo que leyó (archivos, páginas de Bloque Neón, resultados de herramientas) y lo que escribió,
  a ~3,5 caracteres por token en español, más ~1.600 tokens por imagen o página vista como imagen.
  Además suma una base fija por corrida (instrucciones de la skill + herramientas, ~15.000 tokens) y
  multiplica la lectura por las vueltas de la conversación (cada paso vuelve a leer el contexto; factor 3).
- Si el equipo conoce el número real (en la cuenta: Configuración → Uso; o en la consola si se usa una
  clave de API), lo pasa con --tokens-reales y Ana Lisis lo usa para calibrar la estimación.
Escribe una línea en CARPETA_PRIVADA/consumo/registro.jsonl."""
import argparse, datetime, json, os
BASE, CPT, IMG, VUELTAS = 15000, 3.5, 1600, 3
ap = argparse.ArgumentParser()
ap.add_argument('carpeta'); ap.add_argument('--agente', required=True)
ap.add_argument('--leido-caracteres', type=int, default=0); ap.add_argument('--escrito-caracteres', type=int, default=0)
ap.add_argument('--imagenes', type=int, default=0); ap.add_argument('--procesados', type=int, default=0)
ap.add_argument('--errores', type=int, default=0); ap.add_argument('--nota', default='')
ap.add_argument('--tokens-reales', type=int); ap.add_argument('--inicio', help='hora de inicio AAAA-MM-DD HH:MM')
a = ap.parse_args()
entrada = round(BASE + VUELTAS * (a.leido_caracteres / CPT + a.imagenes * IMG))
salida = round(a.escrito_caracteres / CPT)
fila = {'agente': a.agente, 'inicio': a.inicio, 'fin': datetime.datetime.now().strftime('%Y-%m-%d %H:%M'),
        'procesados': a.procesados, 'errores': a.errores, 'tokens_entrada_est': entrada, 'tokens_salida_est': salida,
        'tokens_total_est': entrada + salida, 'tokens_reales': a.tokens_reales, 'nota': a.nota}
d = os.path.join(os.path.expanduser(a.carpeta), 'consumo'); os.makedirs(d, exist_ok=True)
with open(os.path.join(d, 'registro.jsonl'), 'a') as f: f.write(json.dumps(fila, ensure_ascii=False) + '\n')
print(f"{a.agente}: ~{entrada + salida:,} tokens estimados".replace(',', '.') + (f" (reales: {a.tokens_reales:,})".replace(',', '.') if a.tokens_reales else ''))
