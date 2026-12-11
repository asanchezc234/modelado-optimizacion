#!/usr/bin/env python3
"""Factibilius · dibuja la gráfica de UN estudiante con SUS propios resultados, con los colores del curso.

Uso: python3 grafica.py datos.json salida.png
datos.json:
 {"titulo": "Tu plan de inventario", "tipo": "barras_apiladas" | "lineas" | "barras",
  "x": ["Mes 1", "Mes 2", ...], "xlabel": "...", "ylabel": "toneladas",
  "series": {"Espresso": [..], "Latte": [..]}, "linea_ref": {"valor": 260, "texto": "Capacidad"}}
Los valores salen de correr el código del estudiante, nunca de la solución oficial ni de otro estudiante."""
import json, sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
PAL = ['#00A79D', '#0E2A47', '#D9705E', '#6CC8BD', '#F2B544', '#7A8C99']

def main(src, out):
    d = json.load(open(src)); x = d['x']; tipo = d.get('tipo', 'barras')
    plt.rcParams.update({'font.size': 11, 'axes.spines.top': False, 'axes.spines.right': False,
                         'axes.edgecolor': '#9AA7B2', 'axes.labelcolor': '#0E2A47', 'xtick.color': '#3E5163', 'ytick.color': '#3E5163'})
    fig, ax = plt.subplots(figsize=(8, 4.2), dpi=110)
    base = [0] * len(x); n = len(d['series']); ancho = 0.8 / (n if tipo == 'barras' else 1)
    for i, (nom, vals) in enumerate(d['series'].items()):
        c = PAL[i % len(PAL)]
        if tipo == 'barras_apiladas':
            ax.bar(x, vals, bottom=base, color=c, label=nom, width=0.65); base = [a + b for a, b in zip(base, vals)]
        elif tipo == 'lineas':
            ax.plot(x, vals, marker='o', color=c, label=nom, linewidth=2.2)
        else:
            ax.bar([j + (i - (n - 1) / 2) * ancho for j in range(len(x))], vals, width=ancho, color=c, label=nom)
            ax.set_xticks(range(len(x)), x)
    if d.get('linea_ref'):
        ax.axhline(d['linea_ref']['valor'], color='#D9705E', linestyle='--', linewidth=1.4)
        ax.text(len(x) - 0.5, d['linea_ref']['valor'], ' ' + d['linea_ref']['texto'], color='#D9705E', va='bottom', ha='right')
    ax.set_title(d['titulo'], loc='left', color='#0E2A47', fontweight='bold')
    ax.set_xlabel(d.get('xlabel', '')); ax.set_ylabel(d.get('ylabel', ''))
    ax.grid(axis='y', color='#E3E8EC'); ax.set_axisbelow(True)
    if n > 1: ax.legend(frameon=False, ncol=min(n, 4), loc='upper left', bbox_to_anchor=(0, -0.14))
    fig.tight_layout(); fig.savefig(out); print('ok', out)

if __name__ == '__main__':
    main(*sys.argv[1:3])
