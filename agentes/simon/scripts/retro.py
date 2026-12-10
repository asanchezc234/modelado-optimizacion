#!/usr/bin/env python3
"""Simón Plex · arma la retroalimentación de UNA entrega y la valida contra la rúbrica.

Uso:  python3 retro.py calificacion.json rubrica.json  > salida.json
calificacion.json:
  {"actividad": "Complementaria 5", "criterios": [["datos", 0.5, "comentario..."], ...],
   "resumen": "1-2 frases", "para_pensar": "pregunta con sus resultados",
   "corrio": true, "fo_estudiante": 123.4, "fo_oficial": 123.4, "confianza": "alta|media|baja"}
Salida: {"puntos": x, "html": "...", "privado": "...", "errores": [...]}
Si hay errores (criterio que no existe, puntaje que no es un nivel de la rúbrica, falta un criterio)
NO se debe subir la nota: hay que corregir la calificación primero."""
import json, sys, html

def main(cal_path, rub_path):
    cal = json.load(open(cal_path)); rub = json.load(open(rub_path))
    crit = {c["id"]: c for c in rub["criterios"]}
    errores, filas, total = [], [], 0.0
    vistos = set()
    for cid, pts, com in cal["criterios"]:
        c = crit.get(cid)
        if not c: errores.append(f"Criterio desconocido: {cid}"); continue
        niveles = [n[0] for n in c["niveles"]]
        if not any(abs(pts - n) < 1e-9 for n in niveles):
            errores.append(f"{c['nombre']}: {pts} no es un nivel de la rúbrica {niveles}")
        vistos.add(cid); total += pts
        filas.append(f"<li><strong>{html.escape(c['nombre'])} ({fmt(pts)}/{fmt(c['max'])}).</strong> {html.escape(com)}</li>")
    for cid in crit:
        if cid not in vistos: errores.append(f"Falta calificar: {crit[cid]['nombre']}")
    total = round(total, 2)
    h = (f"<p><strong>{html.escape(cal['actividad'])} · {fmt(total)} / {fmt(rub['escala_max'])}</strong></p>"
         f"<p>{html.escape(cal['resumen'])}</p><ol>{''.join(filas)}</ol>"
         f"<p><strong>Para pensar:</strong> {html.escape(cal['para_pensar'])}</p>"
         "<p><em>Retroalimentación preparada por Simón Plex, el corrector del curso, y revisada por tu asistente.</em></p>")
    priv = (f"Rúbrica: {'aprobada' if rub.get('aprobada') else 'PROPUESTA (sin aprobar)'}. "
            f"Código corrió: {'sí' if cal.get('corrio') else 'no'}. "
            f"FO estudiante: {cal.get('fo_estudiante')} / oficial: {cal.get('fo_oficial')}. "
            f"Confianza: {cal.get('confianza', 'media')}.")
    return {"puntos": total, "html": h, "privado": priv, "errores": errores}

def fmt(x):
    return (f"{x:.2f}".rstrip("0").rstrip(".")).replace(".", ",")

if __name__ == "__main__":
    out = main(sys.argv[1], sys.argv[2])
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
    sys.exit(1 if out["errores"] else 0)
