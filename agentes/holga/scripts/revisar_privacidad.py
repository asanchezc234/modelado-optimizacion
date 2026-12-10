#!/usr/bin/env python3
"""Holga Gura · revisión obligatoria ANTES de cada commit/push al repositorio público del sitio.

Uso: python3 revisar_privacidad.py RUTA_DEL_REPOSITORIO   (sale con código 1 si encuentra algo)
Busca en todos los archivos de texto: códigos de estudiante (20 + 7 dígitos), correos, logins de
Uniandes, identificadores de Bloque Neón (orgUnit, userId, quizId, OrgUnitId) y tokens o claves.
Ignora los bloques cifrados (campos ct, iv, eph, pub, sal, wrap), el código de ejemplo 202600000 y
lo que esté en la lista de permitidos (correos públicos del equipo docente): un valor por línea en
RAIZ/tools/permitidos_publicos.txt o en el archivo que se pase con --permitidos RUTA."""
import json, os, re, sys
PATRONES = {
    'código de estudiante': re.compile(r'(?<!\d)20[0-9]{7}(?!\d)'),
    'correo': re.compile(r'[A-Za-z0-9._%+-]+@(?:uniandes\.edu\.co|[A-Za-z0-9-]+\.[A-Za-z]{2,})'),
    'login Uniandes': re.compile(r'\b[a-z]{1,3}\.[a-z]{3,}[0-9]{0,4}\b(?=[^\w.]|$)'),
    'identificador de Bloque Neón': re.compile(r'(?i)\b(ou|orgUnit|userId|quizId|OrgUnitId|folderId)\b["\']?\s*[:=]\s*\d{3,}'),
    'token o clave': re.compile(r"(?i)(bearer\s+[A-Za-z0-9._-]{20,}|XSRF[^\n]{0,20}[A-Za-z0-9]{24,}|ghp_[A-Za-z0-9]{20,}|github_pat_\w{20,}|password\s*[:=]\s*(?!null\b|''|\"\"|undefined\b)[^\s,}]+)"),
}
PERMITIDOS = {'202600000'}
CIFRADO = {'ct', 'iv', 'eph', 'pub', 'sal', 'salt', 'wrap', 'wrapped', 'h'}
EXT = {'.html', '.js', '.json', '.css', '.md', '.txt', '.py', '.csv', '.svg', '.yml', '.yaml'}
LOGIN_OK = re.compile(r'^(www|cdn|api|raw|docs|fonts|assets|data|tools|site|app|index|window|document|console|github|location|localStorage|crypto|math|json|ses|store|el|e|r|t|s|a|d|o|x)\.')

def limpiar(o):
    if isinstance(o, dict): return {k: ('' if k in CIFRADO else limpiar(v)) for k, v in o.items()}
    if isinstance(o, list): return [limpiar(v) for v in o]
    return o

def revisar(raiz):
    hallazgos = []
    for base, dirs, files in os.walk(raiz):
        dirs[:] = [x for x in dirs if x not in ('.git', 'node_modules')]
        for f in files:
            p = os.path.join(base, f)
            if os.path.splitext(f)[1].lower() not in EXT: continue
            txt = open(p, encoding='utf-8', errors='ignore').read()
            if f.endswith('.json'):
                try: txt = json.dumps(limpiar(json.loads(txt)), ensure_ascii=False)
                except Exception: pass
            for nombre, rx in PATRONES.items():
                for m in rx.finditer(txt):
                    s = m.group(0)
                    if s in PERMITIDOS: continue
                    if nombre == 'login Uniandes' and (LOGIN_OK.match(s) or f.endswith(('.js', '.css', '.py', '.svg'))): continue
                    if nombre == 'correo' and f.endswith('.svg'): continue
                    hallazgos.append((os.path.relpath(p, raiz), nombre, s[:40]))
    return hallazgos

if __name__ == '__main__':
    a = sys.argv[1:]; extra = os.path.join(a[0], 'tools', 'permitidos_publicos.txt')
    if '--permitidos' in a: extra = a[a.index('--permitidos') + 1]
    if os.path.exists(extra): PERMITIDOS |= {l.strip() for l in open(extra) if l.strip() and not l.startswith('#')}
    h = revisar(a[0])
    for r in h: print(f'{r[0]}: {r[1]} → {r[2]}')
    print('Sin hallazgos: se puede publicar.' if not h else f'{len(h)} hallazgos: NO publicar hasta revisarlos.')
    sys.exit(1 if h else 0)
