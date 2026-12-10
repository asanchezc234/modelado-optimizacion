#!/usr/bin/env python3
"""Genera los datos del sitio (carpeta data/) a partir de archivos privados del equipo.

Uso: python3 tools/build.py --privado RUTA
RUTA es una carpeta privada (nunca dentro del repositorio) con:
  resultados.json   lista de {codigo, clave, prob, fecha, nota, cr:[[criterio,pts,max,comentario]], fortaleza, mejorar}
  esfuerzo.json     lista de {codigo, seccion, intentos, prom, ultimo}  (sale del buzón «Preparciales» de Bloque Neón)
  tablero.json      opcional: agregados por sección y semana (sin estudiantes)
  soluciones.json   soluciones de referencia por id de problema
Escribe en data/: resultados.json (cifrado por estudiante), equipo.json (cifrado con la llave del equipo), tablero.json.
Nada legible de un estudiante queda en el repositorio."""
import json,os,sys,hashlib,base64,datetime,argparse
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes
B=lambda b:base64.b64encode(b).decode()
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));DATA=os.path.join(ROOT,'data')
ap=argparse.ArgumentParser();ap.add_argument('--privado',required=True);ap.add_argument('--demo',action='store_true',help='agrega el resultado de ejemplo 202600000 / demo12')
a=ap.parse_args();PV=a.privado
ld=lambda n,d=None:json.load(open(os.path.join(PV,n))) if os.path.exists(os.path.join(PV,n)) else d
def resultados():
    sol=ld('soluciones.json',{});rows=ld('resultados.json',[])
    if a.demo: rows=rows+[DEMO]
    by={}
    for r in rows:
        e={k:r[k] for k in ('prob','fecha','nota','cr','fortaleza','mejorar')};e['sol']=sol.get(r['prob'],'')
        by.setdefault((str(r['codigo']).strip(),str(r['clave']).strip()),[]).append(e)
    out=[]
    for (c,k),l in by.items():
        pw=f'opti|{c}|{k}'.encode();h=hashlib.sha256(pw).hexdigest()[:24]
        key=hashlib.pbkdf2_hmac('sha256',pw,('opti-iind2501-'+h).encode(),200000,32);iv=os.urandom(12)
        out.append({'h':h,'iv':B(iv),'ct':B(AESGCM(key).encrypt(iv,json.dumps(l,ensure_ascii=False).encode(),None))})
    meta={'corrida':datetime.datetime.now().strftime('%Y-%m-%d %H:%M'),'n':len(rows)-(1 if a.demo else 0)}
    if a.demo: meta['demo']=['202600000','demo12']
    json.dump({'meta':meta,'res':out},open(os.path.join(DATA,'resultados.json'),'w'))
    return len(out)
def equipo():
    lp=os.path.join(DATA,'llave.json')
    if not os.path.exists(lp): print('Sin data/llave.json: el equipo aún no creó su clave; no se genera equipo.json'); return
    pub=ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(),base64.b64decode(json.load(open(lp))['pub']))
    eph=ec.generate_private_key(ec.SECP256R1());shared=eph.exchange(ec.ECDH(),pub)
    key=HKDF(algorithm=hashes.SHA256(),length=32,salt=b'opti-iind2501',info=b'equipo').derive(shared)
    from cryptography.hazmat.primitives import serialization
    ephraw=eph.public_key().public_bytes(serialization.Encoding.X962,serialization.PublicFormat.UncompressedPoint)
    body={'generado':datetime.datetime.now().strftime('%Y-%m-%d %H:%M'),'esfuerzo':ld('esfuerzo.json',[]),'cuestionarios':ld('cuestionarios.json',[])}
    iv=os.urandom(12)
    json.dump({'v':1,'eph':B(ephraw),'iv':B(iv),'ct':B(AESGCM(key).encrypt(iv,json.dumps(body,ensure_ascii=False).encode(),None))},open(os.path.join(DATA,'equipo.json'),'w'))
    print('equipo.json cifrado con la llave del equipo')
def tablero():
    t=ld('tablero.json')
    if t: json.dump(t,open(os.path.join(DATA,'tablero.json'),'w'),ensure_ascii=False)
DEMO={'codigo':'202600000','clave':'demo12','prob':'b03','fecha':'2026-12-10','nota':3.4,
 'cr':[['Conjuntos y parámetros',0.75,0.75,'Define bien V, T y todos los parámetros.'],['Variables de producción e inventario',1,1,'x[v,t] e I[v,t] continuas y no negativas.'],['Función objetivo',1,1,'Correcta.'],['Balance del primer mes',0.25,0.75,'Usa I[v,0] sin definirlo y olvida la pérdida (1 − p[1]).'],['Balance de los meses 2 a 6',0.5,0.75,'Falta multiplicar la producción por (1 − p[t]).'],['Capacidad del congelador',0.5,0.5,'Bien: suma sobre sabores para cada mes.'],['Inventario mínimo final',0,0.25,'Escribe Σ I ≥ o; se pide I[v,6] ≥ o[v] para cada sabor.']],
 'fortaleza':'Notación limpia y función objetivo completa.','mejorar':'Revise cómo entra la pérdida de producción en el balance.'}
os.makedirs(DATA,exist_ok=True)
print('resultados:',resultados());equipo();tablero()
