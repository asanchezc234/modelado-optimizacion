#!/usr/bin/env python3
"""Julián · convierte cada página de un PDF en PNG para mirarla antes de ubicar las marcas.
Uso: python3 ver_paginas.py intento.pdf carpeta_salida   -> pagina1.png, pagina2.png, ...
Las marcas de anotar_pdf.py usan x, y entre 0 y 1 desde la esquina superior izquierda,
así que basta leer la posición en la imagen y dividir por su ancho y su alto."""
import os, sys, pypdfium2 as pdfium
d = pdfium.PdfDocument(sys.argv[1]); os.makedirs(sys.argv[2], exist_ok=True)
for i in range(len(d)):
    im = d[i].render(scale=1.5).to_pil(); p = os.path.join(sys.argv[2], f'pagina{i+1}.png'); im.save(p)
    print(p, im.size)
