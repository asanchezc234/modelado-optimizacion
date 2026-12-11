#!/usr/bin/env python3
"""Factibilius · convierte las preguntas de UN estudiante en el CSV de importación de Brightspace.

Uso: python3 csv_cuestionario.py preguntas.json > preguntas.csv
preguntas.json:
 {"id": "LAB1-<clave interna>", "preguntas": [
    {"titulo": "...", "html": "<p>...</p>", "puntos": 1.25, "respuesta": "respuesta esperada y criterios de puntaje completo",
     "sustentacion": false}, ...]}
Reglas que verifica (si alguna falla, sale con error y NO se debe importar):
 - 3 o 4 preguntas; exactamente una de sustentación (uso de IA / explicar su propio código).
 - Cada pregunta trae respuesta esperada (AnswerKey) y puntos > 0; la suma de puntos se informa.
 - Las imágenes deben ser rutas de Bloque Neón (/content/enforced/...), nunca data: (Brightspace las borra)."""
import csv, io, json, sys

def main(path):
    d = json.load(open(path)); qs = d['preguntas']; err = []
    if not 3 <= len(qs) <= 4: err.append(f'Debe tener 3 o 4 preguntas (tiene {len(qs)})')
    if sum(1 for q in qs if q.get('sustentacion')) != 1: err.append('Debe tener exactamente una pregunta de sustentación')
    for i, q in enumerate(qs, 1):
        if not q.get('respuesta'): err.append(f'P{i} sin respuesta esperada')
        if not q.get('puntos', 0) > 0: err.append(f'P{i} sin puntos')
        if 'data:' in q['html']: err.append(f'P{i} tiene una imagen data: (súbela con bnUpload)')
    if err: print('\n'.join(err), file=sys.stderr); sys.exit(1)
    buf = io.StringIO(); w = csv.writer(buf, lineterminator='\n')
    for i, q in enumerate(qs, 1):
        w.writerows([['NewQuestion', 'WR', 'HTML', ''], ['ID', f"{d['id']}-Q{i}", '', ''], ['Title', q['titulo'], '', ''],
                     ['QuestionText', q['html'], 'HTML', ''], ['Points', q['puntos'], '', ''], ['Difficulty', q.get('dificultad', 3), '', ''],
                     ['InitialText', '', '', ''], ['AnswerKey', q['respuesta'], 'HTML', ''], ['Hint', '', '', ''], ['Feedback', '', '', '']])
    sys.stdout.write(buf.getvalue())
    print(f'ok: {len(qs)} preguntas, {sum(q["puntos"] for q in qs)} puntos', file=sys.stderr)

if __name__ == '__main__':
    main(sys.argv[1])
