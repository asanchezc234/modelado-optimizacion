#!/usr/bin/env python3
"""Julián · devuelve el intento de un preparcial como PDF comentado.

Uso: python3 anotar_pdf.py INTENTO calificacion.json SALIDA.pdf
INTENTO: .pdf, .jpg/.jpeg/.png (foto) o .docx/.doc (Word; se convierte con LibreOffice si está instalado).
calificacion.json:
 {"titulo": "Preparcial 1 · Heladería Polar", "nota": 3.4, "max": 5,
  "cr": [["Conjuntos y parámetros", 0.75, 0.75, "Completos."], ...],
  "fortaleza": "...", "mejorar": "...",
  "marcas": [{"pagina": 1, "x": 0.62, "y": 0.41, "texto": "Falta (1 − p[t])"}]}
  x, y van de 0 a 1 medidos desde la esquina superior izquierda de la página.
Resultado: una hoja de portada con la nota y la tabla por criterio, y luego las páginas del
estudiante con marcas numeradas y su comentario en un recuadro."""
import io, json, os, subprocess, sys, tempfile
from pypdf import PdfReader, PdfWriter
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader, simpleSplit

NAVY, TEAL, CORAL, GRIS = HexColor('#0E2A47'), HexColor('#00A79D'), HexColor('#D9705E'), HexColor('#5B6B79')
F, FB = 'Helvetica', 'Helvetica-Bold'
for cand in ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/Library/Fonts/Arial Unicode.ttf',
             '/System/Library/Fonts/Supplemental/Arial Unicode.ttf']:
    if os.path.exists(cand):
        pdfmetrics.registerFont(TTFont('U', cand)); F = FB = 'U'
        b = cand.replace('DejaVuSans.ttf', 'DejaVuSans-Bold.ttf')
        if b != cand and os.path.exists(b): pdfmetrics.registerFont(TTFont('UB', b)); FB = 'UB'
        break
num = lambda x: (f"{x:.2f}".rstrip('0').rstrip('.')).replace('.', ',')

def a_pdf(ruta):
    ext = os.path.splitext(ruta)[1].lower()
    if ext == '.pdf': return PdfReader(ruta)
    if ext in ('.jpg', '.jpeg', '.png', '.heic', '.webp'):
        from PIL import Image, ImageOps
        im = ImageOps.exif_transpose(Image.open(ruta)).convert('RGB')
        buf = io.BytesIO(); w, h = im.size; s = min(letter[0] / w, letter[1] / h)
        c = canvas.Canvas(buf, pagesize=letter)
        c.drawImage(ImageReader(im), (letter[0] - w * s) / 2, (letter[1] - h * s) / 2, w * s, h * s)
        c.save(); buf.seek(0); return PdfReader(buf)
    if ext in ('.docx', '.doc', '.odt'):
        d = tempfile.mkdtemp()
        subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', d, ruta], check=True, capture_output=True)
        return PdfReader(os.path.join(d, os.path.splitext(os.path.basename(ruta))[0] + '.pdf'))
    raise SystemExit(f'Formato no soportado: {ext}')

def portada(cal):
    buf = io.BytesIO(); W, H = letter; c = canvas.Canvas(buf, pagesize=letter)
    c.setFillColor(NAVY); c.rect(0, H - 110, W, 110, fill=1, stroke=0)
    c.setFillColor(TEAL); c.rect(0, H - 116, W, 6, fill=1, stroke=0)
    c.setFillColor(white); c.setFont(F, 11); c.drawString(48, H - 42, 'Modelado en Optimización · Retroalimentación de Julián')
    c.setFont(FB, 20); c.drawString(48, H - 74, cal['titulo'][:60])
    total = sum(x[1] for x in cal['cr']); tmax = sum(x[2] for x in cal['cr'])
    c.setFont(FB, 34); c.drawRightString(W - 48, H - 78, num(cal['nota']))
    c.setFont(F, 10); c.drawRightString(W - 48, H - 96, f"de {num(cal.get('max', 5))} · {num(total)}/{num(tmax)} puntos")
    y = H - 160; c.setFillColor(NAVY); c.setFont(FB, 12); c.drawString(48, y, 'Por criterio'); y -= 22
    for nombre, pts, mx, com in cal['cr']:
        ok = pts >= mx - 1e-9
        c.setFillColor(TEAL if ok else CORAL); c.circle(54, y + 4, 4, fill=1, stroke=0)
        c.setFillColor(NAVY); c.setFont(FB, 10.5); c.drawString(66, y, nombre)
        c.drawRightString(W - 48, y, f'{num(pts)} / {num(mx)}')
        c.setFont(F, 9.5); c.setFillColor(GRIS)
        for ln in simpleSplit(com, F, 9.5, W - 130): y -= 14; c.drawString(66, y, ln)
        y -= 22
    for titulo, txt, col in (('Lo mejor', cal.get('fortaleza', ''), TEAL), ('Para mejorar', cal.get('mejorar', ''), CORAL)):
        if not txt: continue
        c.setFillColor(col); c.rect(48, y - 4, 4, 16, fill=1, stroke=0)
        c.setFillColor(NAVY); c.setFont(FB, 11); c.drawString(60, y, titulo); c.setFont(F, 10); c.setFillColor(GRIS)
        for ln in simpleSplit(txt, F, 10, W - 120): y -= 15; c.drawString(60, y, ln)
        y -= 26
    if cal.get('marcas'):
        c.setFillColor(GRIS); c.setFont(F, 9); c.drawString(48, y, 'En las páginas siguientes los números marcan dónde aplica cada comentario.')
    c.save(); buf.seek(0); return PdfReader(buf).pages[0]

def marcar(pagina, marcas):
    W, H = float(pagina.mediabox.width), float(pagina.mediabox.height)
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(W, H))
    for i, m in enumerate(marcas, 1):
        x, y = m['x'] * W, H - m['y'] * H
        c.setFillColor(CORAL); c.circle(x, y, 9, fill=1, stroke=0)
        c.setFillColor(white); c.setFont(FB, 9); c.drawCentredString(x, y - 3, str(m.get('n', i)))
        lines = simpleSplit(m['texto'], F, 8.5, 170)
        bw, bh = 182, 12 * len(lines) + 8
        bx = min(max(x + 14, 6), W - bw - 6); by = min(max(y - bh / 2, 6), H - bh - 6)
        c.setFillColor(HexColor('#FFF6F3')); c.setStrokeColor(CORAL); c.roundRect(bx, by, bw, bh, 4, fill=1, stroke=1)
        c.setFillColor(NAVY); c.setFont(F, 8.5)
        for k, ln in enumerate(lines): c.drawString(bx + 6, by + bh - 14 - 12 * k, ln)
    c.save(); buf.seek(0); return PdfReader(buf).pages[0]

def main(intento, cal_path, salida):
    cal = json.load(open(cal_path)); src = a_pdf(intento); out = PdfWriter()
    out.add_page(portada(cal))
    por_pag = {}
    for i, m in enumerate(cal.get('marcas', []), 1): m.setdefault('n', i); por_pag.setdefault(m['pagina'], []).append(m)
    for n, p in enumerate(src.pages, 1):
        if n in por_pag: p.merge_page(marcar(p, por_pag[n]))
        out.add_page(p)
    out.add_metadata({'/Title': cal['titulo'] + ' · retroalimentación', '/Author': 'Julián · Modelado en Optimización'})
    with open(salida, 'wb') as f: out.write(f)
    print('ok', salida, len(out.pages), 'páginas')

if __name__ == '__main__':
    main(*sys.argv[1:4])
