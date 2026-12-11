{
if(location.protocol==='http:'&&/github\.io$/.test(location.hostname))location.replace('https:'+location.href.slice(5));
const O=window.OPTI,P=O.P,TEMAS=O.TEMAS;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f2=x=>x==null||isNaN(x)?'—':(+x).toFixed(2).replace('.',',');
const n1=x=>String(x).replace('.',',');
const mean=a=>a&&a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const med=a=>{if(!a.length)return null;const b=[...a].sort((x,y)=>x-y),m=b.length>>1;return b.length%2?b[m]:(b[m-1]+b[m])/2};
const VER='20261211a';
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1900)};
const getJSON=u=>fetch(u,{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);
/* Escala secuencial de un solo tono (verde azulado), de claro a oscuro */
const STOPS=[[2.5,[236,247,245]],[3.3,[183,229,223]],[3.8,[110,201,191]],[4.3,[0,150,141]],[4.8,[8,80,84]]];
function heatColor(v){if(v==null)return'#F0F3F4';if(v<=STOPS[0][0])return`rgb(${STOPS[0][1]})`;for(let i=1;i<STOPS.length;i++){if(v<=STOPS[i][0]){const[a,ca]=STOPS[i-1],[b,cb]=STOPS[i],k=(v-a)/(b-a);return`rgb(${ca.map((c,j)=>Math.round(c+(cb[j]-c)*k)).join(',')})`}}return`rgb(${STOPS[4][1]})`}
const inkOn=v=>v!=null&&v>=4.05?'#fff':'#0E2A47';
const gcol=v=>v==null?'#e9edf0':v<3?'#D9705E':v>=4?'#00A79D':'#6CC8BD';

/* ---------- Datos del tablero (agregados; se reemplazan con data/tablero.json) ---------- */
const SECS=Array.from({length:9},(_,i)=>'Sección '+(i+1));
const R=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)};
const CRIT={comp:['Lectura de datos y conjuntos','Parámetros','Variables y naturaleza','Función objetivo','Restricciones','Resultados e interpretación'],lab:['Datos y conjuntos','Parámetros','Variables','Función objetivo','Balance de inventario','Capacidad','Inventario mínimo final','Reportar resultados'],proj:['Planteamiento','Modelo matemático','Implementación','Análisis de resultados','Presentación','Cuestionario personalizado']};
function sample(){const acts=O.WEEKS.map(([w,name,k])=>{const done=w<=7,base=k=='proj'?3.9:k=='lab'?3.7:4.1;
 return{w,name,kind:k,done,secs:SECS.map((s,i)=>{const n=14+Math.floor(R(w,i)*14);return{sec:s,grades:done?Array.from({length:n},(_,j)=>Math.max(0,Math.min(5,+(base+(R(w*7+i,j)-.5)*2.4-(R(i,j)<.07?2:0)-(i==3?.35:0)+(i==6?.2:0)).toFixed(2)))):[]}}),crit:CRIT[k].map((c,ci)=>[c,done?Math.round(58+R(w,ci+40)*38):null])}});
 acts[5].crit=[['Datos y conjuntos',92],['Parámetros',68],['Variables',95],['Función objetivo',90],['Balance de inventario',61],['Capacidad',88],['Inventario mínimo final',57],['Reportar resultados',49]];
 return{ejemplo:true,acts,proj:[{name:'Proyecto 1',when:'Semanas 4 a 8',state:'En curso',step:1},{name:'Proyecto 2',when:'Semanas 12 a 16',state:'Por empezar',step:0}]}}
let T=sample(),A=5,S='Todas';
const allG=a=>a.secs.flatMap(s=>s.grades);
const done=()=>T.acts.filter(a=>a.done);

/* ---------- Sesión ---------- */
let AGJ=null;
let ses=store.get('opti.ses');let profKey=null,LLAVE=null,llaveLista=false,RES=[],RES_META={};
const isTeam=()=>!!ses&&(ses.rol==='prof'||ses.rol==='admin');
const ROL={est:'Estudiante',prof:'Equipo docente',admin:'Administrador'};
const ICO_U='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.6-3.8 3.4-6 7-6s6.4 2.2 7 6"/></svg>';
function grpH(id,t,items){return`<div class="grp"><button type="button" class="gb" id="gb${id}" aria-expanded="false" aria-controls="gm${id}">${t}</button><div class="gm" id="gm${id}">${items.map(([h,b,sm])=>`<a href="#${h}"><b>${b}</b><small>${sm}</small></a>`).join('')}</div></div>`}
const GEN=[['objetivo','El objetivo','Para qué hacemos esto'],['integrantes','Integrantes','Profesores, asistentes y monitores'],['reglamento','Reglamento','Evaluación, reglas e IA'],['calendario','Calendario','Semanas, entregas y exámenes']];
function navItems(){const r=ses&&ses.rol;
 if(!r)return'<a href="#inicio">Inicio</a>';
 if(r==='est')return'<a href="#inicio">Inicio</a>'+grpH(1,'Generalidades del curso',GEN)+'<a href="#preparciales">Preparciales</a><a href="#banco">Banco de problemas</a><a href="#resultados">Resultados</a>';
 return'<a href="#inicio">Inicio</a>'+grpH(1,'Generalidades del curso',GEN)+grpH(2,'Acompañamiento',[['tablero','Tablero','Cómo va el semestre'],['seguimiento','Seguimiento','Busca un estudiante y mira su avance']])+grpH(3,'Banco de problemas',[['preparciales','Preparciales','Parciales anteriores y simulacros'],['banco','Banco de problemas','Problemas por tema, con criterios']])+'<a href="#agentes">Agentes</a>'}
function setWho(){const r=ses&&ses.rol;
 document.body.classList.remove('r-none','r-est','r-prof','r-admin');document.body.classList.add('r-'+(r||'none'));document.body.classList.toggle('r-team',isTeam());
 $('#menu').innerHTML=navItems()+'<span class="who" id="who"></span>';const w=$('#who');
 if(!r){w.innerHTML=`<a class="btn-in" href="#ingresar">${ICO_U}<span>Ingresar</span></a>`}
 else{w.innerHTML=(r==='est'?`<span class="acct"><i>${ses.nombre?esc(iniN(ses.nombre)):ICO_U}</i><span><b>${esc(ses.nombre||'Estudiante')}</b><small>Código ${esc(ses.codigo||'')}</small></span></span>`:`<span class="acct prof"><i>${ICO_U}</i><span><b>${ROL[r]}</b><small>${r==='admin'?'Acceso completo':'Usuario '+esc(ses.u||'')}</small></span></span>`)+'<button class="out" id="out">Salir</button>';
  $('#out').onclick=()=>{ses=null;profKey=null;PKRAW=null;EQ=null;KDRAFT=null;store.del('opti.ses');setWho();location.hash='#inicio';route()}}
 $('#abar').hidden=r!=='admin';document.body.classList.toggle('adm',r==='admin');
 $('#heroActs').innerHTML=!r?'<a class="btn gold" href="#ingresar">Ingresar al curso</a><a class="btn ghost" href="#ingresar" data-rolsel="prof">Soy del equipo docente</a>':r==='est'?'<a class="btn gold" href="#preparciales">Practicar para el parcial</a><a class="btn ghost" href="#objetivo">Ver el objetivo</a>':'<a class="btn gold" href="#tablero">Ver el tablero</a><a class="btn ghost" href="#agentes">Los agentes</a>';
 const L=a=>a.map(([h,t])=>`<a href="${h}">${t}</a>`).join('');
 $('#ft2').innerHTML=r?'<b>Generalidades del curso</b>'+L(GEN.map(g=>['#'+g[0],g[1]]))+'<a href="assets/programa-IIND2501-2026-20.pdf" download>Programa del curso</a>':'<b>Ingreso</b><a href="#ingresar">Ingresar al curso</a><a href="https://bloqueneon.uniandes.edu.co/" target="_blank" rel="noopener">Bloque Neón</a>';
 $('#ft3').innerHTML=!r?'':r==='est'?'<b>Estudiante</b>'+L([['#preparciales','Preparciales'],['#banco','Banco de problemas'],['#resultados','Resultados']]):'<b>Equipo docente</b>'+L([['#tablero','Tablero'],['#seguimiento','Seguimiento'],['#preparciales','Preparciales'],['#banco','Banco de problemas'],['#agentes','Agentes']]);
 markNav()}
function markNav(){const h='#'+(location.hash.slice(1)||'inicio');$$('.menu a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')===h?'page':'false'));$$('.grp').forEach(g=>g.classList.toggle('cur',!!g.querySelector('a[aria-current=page]')))}
function logEv(tipo,id){if(!ses||ses.rol!=='est')return;const l=store.get('opti.log')||[];l.push({t:Date.now(),tipo,id});store.set('opti.log',l.slice(-400))}

/* ---------- Cripto (WebCrypto) ---------- */
const enc=new TextEncoder(),dec=new TextDecoder();
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
async function pbkdf(pw,salt,it,usage){const base=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},base,{name:'AES-GCM',length:256},false,usage)}
async function envolver(u,pw,pk){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const k=await pbkdf(u+'|'+pw,salt,310000,['encrypt']);return{u,salt:b64(salt),iv:b64(iv),wpk:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,pk))}}
async function crearLlave(u,pw){const kp=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
 const pub=await crypto.subtle.exportKey('raw',kp.publicKey),pk=await crypto.subtle.exportKey('pkcs8',kp.privateKey);
 return{v:2,curva:'P-256',pub:b64(pub),usuarios:[await envolver(u,pw,pk)]}}
let PKRAW=null;
async function abrirLlave(u,pw){const e=(LLAVE.usuarios||[]).find(x=>x.u===u);if(!e)throw 0;const k=await pbkdf(u+'|'+pw,ub64(e.salt),310000,['decrypt']);PKRAW=await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(e.iv)},k,ub64(e.wpk));try{return await crypto.subtle.importKey('pkcs8',PKRAW,{name:'ECDH',namedCurve:'P-256'},false,['deriveBits'])}catch(x){const y=new Error('import');y.claveOk=true;throw y}}
const normTxt=s=>String(s||'').normalize('NFKC').replace(/\s+/g,'');
const cargarLlave=()=>getJSON('data/llave.json?v='+Date.now()).then(k=>k&&k.pub&&k.usuarios?k:null);
async function abrirSobre(env){const eph=await crypto.subtle.importKey('raw',ub64(env.eph),{name:'ECDH',namedCurve:'P-256'},false,[]);
 const bits=await crypto.subtle.deriveBits({name:'ECDH',public:eph},profKey,256);const hk=await crypto.subtle.importKey('raw',bits,'HKDF',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:enc.encode('opti-iind2501'),info:enc.encode('equipo')},hk,{name:'AES-GCM',length:256},false,['decrypt']);
 return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(env.iv)},k,ub64(env.ct))))}
async function abrirResultado(cod,key){const pw='opti|'+cod.trim()+'|'+key.trim();const id=hex(await crypto.subtle.digest('SHA-256',enc.encode(pw))).slice(0,24);const e=RES.find(r=>r.h===id);if(!e)return null;
 const k=await pbkdf(pw,enc.encode('opti-iind2501-'+id),200000,['decrypt']);return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(e.iv)},k,ub64(e.ct))))}

/* ---------- Vistas públicas ---------- */
const foto=p=>'assets/fotos/'+((O.FOTOS||{})[p.id]||'tile-banco')+'.webp';
const byId=id=>P.find(p=>p.id===id),tot=p=>p.crit.reduce((a,c)=>a+c[1],0);
const resumen=p=>p.en.replace(/<table[\s\S]*?<\/table>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
function pcard(p,btn){return`<article class="nc"><div class="im"><img src="${foto(p)}" alt="" loading="lazy" onerror="this.remove()"></div><div class="bd"><span class="meta">${esc(TEMAS[p.tema])}<i>·</i><span style="white-space:nowrap">Parcial ${p.par}</span></span><h3>${esc(p.t)}</h3><p>${esc(resumen(p).slice(0,150))}…</p><div class="cf"><button class="ob" data-try="${p.id}">${btn||'Ver enunciado'}</button><span class="note">${n1(tot(p).toFixed(1))} puntos · ${p.crit.length} criterios</span>${ses&&ses.rol==='est'&&hecho().includes(p.id)?'<span class="rsv"><i></i>Lo resolviste</span>':''}</div></div></article>`}
const PRJIL=['<svg viewBox="8 2 188 132" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g stroke="#ffffff52" stroke-width="1.4" fill="none"><path d="M30 40L80 30L130 55L170 35M30 40L60 95L110 110L130 55M80 30L110 110M60 95L130 55M110 110L165 105L170 35"/></g><path d="M30 40L80 30L130 55L165 105" stroke="#F2A900" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g fill="#fff"><circle cx="30" cy="40" r="5.5"/><circle cx="80" cy="30" r="4.5"/><circle cx="130" cy="55" r="4.5"/><circle cx="170" cy="35" r="4.5"/><circle cx="60" cy="95" r="4.5"/><circle cx="110" cy="110" r="4.5"/><circle cx="165" cy="105" r="5.5"/></g><g fill="none" stroke="#F2A900" stroke-width="2"><circle cx="30" cy="40" r="10"/><circle cx="165" cy="105" r="10"/></g></svg>',
 '<svg viewBox="8 2 188 132" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path d="M26 14V130H192" stroke="#ffffff59" stroke-width="1.4" fill="none"/><g stroke="#ffffff42" stroke-width="1.3" stroke-dasharray="4 5"><path d="M14 22L190 57"/><path d="M118 8L188 118"/></g><path d="M26 130V60L76 32L140 45L172 96L172 130Z" fill="#00A79D" fill-opacity=".34" stroke="#7FD5CB" stroke-width="2" stroke-linejoin="round"/><g stroke="#F2A900" stroke-width="2" stroke-dasharray="5 4" opacity=".55"><path d="M56 70L134 125"/></g><path d="M88 9L190 80" stroke="#F2A900" stroke-width="2.6" stroke-linecap="round"/><circle cx="140" cy="45" r="5.5" fill="#F2A900"/><circle cx="140" cy="45" r="11" fill="none" stroke="#F2A900" stroke-width="1.6"/></svg>'];
const icS=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
function projCards(){const steps=['Enunciado','Entregas','Calificado','Cuestionarios'];
 return T.proj.map((p,k)=>`<article class="ec"><div class="eil">${PRJIL[k%2]}<span class="enum">0${k+1}</span></div><div class="bd"><span class="ew">${esc(p.when)}</span><h3>${esc(p.name)}</h3><span class="est${p.step>0?' on':''}">${esc(p.state)}</span>
 <ol class="stp">${steps.map((st,i)=>`<li class="${i<p.step?'ok':i===p.step&&p.step>0?'cur':''}"><i></i><span>${st}</span></li>`).join('')}</ol>
 <p class="ed">Cada estudiante recibe un cuestionario personalizado de 3 a 4 preguntas sobre su propio proyecto, con sus gráficas. Una pregunta por grupo sustenta las partes que van más allá de lo visto en clase.</p>
 <ul class="efe"><li>${icS('<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2.2-5 5-5s5 2 5 5M11 20c0-3 2.2-5 5-5s5 2 5 5"/>')}En pareja</li><li>${icS('<path d="M6 3h8l4 4v14H6Z"/><path d="m10 12-2 2 2 2M14 12l2 2-2 2"/>')}Informe y código</li><li>${icS('<path d="M4 5h16v10H9l-5 4Z"/><path d="M10 8.5a2 2 0 1 1 2.5 2c-.4.2-.5.5-.5 1"/><path d="M12 13.2v.3"/>')}Cuestionario personalizado</li></ul></div></article>`).join('')}
const nw=(img,t,attr)=>{const a=attr.startsWith('href');return`<${a?'a':'button type="button"'} class="nw" ${attr}><span class="im"><img src="assets/fotos/${img}.webp" alt="" loading="lazy"></span><span class="bd"><b>${esc(t)}</b><span class="lm">Leer más</span></span></${a?'a':'button'}>`};
const semKeys=()=>Object.keys(O.EQUIPO).sort();
function home(){
 const sp=semKeys().slice(-1)[0],C=O.CIFRAS||{};
 $('#statsHome').innerHTML=(isTeam()?[[C.estudiantes||0,'estudiantes en '+(C.semEst||'')],[RES_META.n||0,'intentos de preparciales calificados'],[P.length,'problemas en el banco'],[O.AGENTES.length,'agentes trabajando']]:[[O.PREP.length,'preparciales'],[P.length,'problemas en el banco'],[C.estudiantes||0,'estudiantes en '+(C.semEst||'')],[(O.EQUIPO[sp]||[]).filter(p=>p.g==='prof'&&!p.ph).length,'profesores en '+sp]]).map(([n,l])=>`<div><b data-to="${n}">${n}</b><span>${esc(l)}</span></div>`).join('');
 semana();novedades();errSemana();buzonA();if(ses&&ses.rol==='est')mapa();cuenta();reveal()}
/* ---------- Fechas ---------- */
const DMS=864e5;
const fD=x=>{const[y,m,d]=String(x).slice(0,10).split('-').map(Number);return new Date(y,m-1,d)};
const hoy0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const fCorta=x=>{const d=fD(x);return d.getDate()+' '+MES[d.getMonth()]};
const fLarga=x=>{const d=fD(x);return d.getDate()+' de '+MESL[d.getMonth()]};
/* ---------- Esta semana (data/semana.json, o calculada con el calendario) ---------- */
let SEMANA=null;
function semData(){const C=O.CAL,ini=fD(C.inicio),tot=O.WEEKS.length,fin=new Date(ini.getTime()+(tot+1)*7*DMS);
 if(SEMANA&&SEMANA.semana)return{sem:SEMANA.semestre||C.sem,n:+SEMANA.semana,tot,re:false,tema:SEMANA.tema||'',ent:SEMANA.entregas||[],par:SEMANA.proximo_parcial||null,ref:hoy0(),ej:false};
 let ref=hoy0(),ej=false;if(ref<ini||ref>=fin){ref=new Date(ini.getTime()+(6*7+2)*DMS);ej=true}
 const c=Math.floor((ref-ini)/DMS/7)+1,re=c===C.receso+1,n=c>C.receso?c-1:c,wk=O.WEEKS.find(x=>x[0]===n);
 const lun=new Date(ini.getTime()+(c-1)*7*DMS),dom=new Date(lun.getTime()+6*DMS);
 const ent=O.FECHAS.filter(f=>/^Entrega/.test(f[2])&&fD(f[0])>=lun&&fD(f[0])<=dom).map(f=>({nombre:f[2],fecha:f[0]}));
 if(wk&&!re)ent.unshift({nombre:(wk[2]==='comp'?'Complementaria: ':'')+wk[1],fecha:''});
 const px=O.FECHAS.find(f=>f[3]==='ex'&&fD(f[0])>=ref);
 return{sem:C.sem,n:re?C.receso:n,tot,re,tema:wk&&!re?wk[1]:'Semana de receso',ent,par:px?{nombre:px[2],fecha:px[0]}:null,ref,ej}}
function semana(){const S=semData(),ex=O.FECHAS.filter(f=>f[3]==='ex').map(f=>{const c=Math.floor((fD(f[0])-fD(O.CAL.inicio))/DMS/7)+1;return[c>O.CAL.receso?c-1:c,f[2].replace('Examen ','')]});
 $('#wkKick').textContent='Esta semana · '+S.sem;
 $('#wkT').textContent=S.re?'Semana de receso':'Semana '+S.n+' de '+S.tot;
 $('#wkMeta').textContent=S.ej?'Ejemplo con la semana '+S.n+' de '+S.sem+'. Se actualiza sola cuando empiece el próximo semestre.':(SEMANA?'Se actualiza cada noche desde Bloque Neón.':'Calculada con el calendario del curso.');
 $('#wkBar').innerHTML=Array.from({length:S.tot},(_,k)=>{const w=k+1,x=ex.find(e=>e[0]===w);return`<i class="${w<S.n||(S.re&&w<=S.n)?'d':w===S.n&&!S.re?'c':''}${x?' x':''}"${x?` data-l="${esc(x[1])}"`:''}></i>`}).join('');
 $('#wkTema').textContent=S.tema;const tm=O.WEEKS.find(x=>x[0]===S.n);
 $('#wkTemaS').textContent=S.re?'Sin clases. Buen momento para un preparcial.':tm&&tm[2]==='lab'?'Semana de laboratorio de implementación.':tm&&tm[2]==='proj'?'Semana de entrega de proyecto.':'Taller en la complementaria de esta semana.';
 $('#wkEnt').innerHTML=S.ent.length?S.ent.map(e=>`<li><span>${esc(e.nombre)}</span><em>${e.fecha?esc(fCorta(e.fecha)):'esta semana'}</em></li>`).join(''):'<li><span>Nada pendiente esta semana</span></li>';
 if(S.par&&S.par.fecha){const dd=Math.max(0,Math.round((fD(S.par.fecha)-S.ref)/DMS));$('#wkDias').innerHTML=dd===0?'Hoy':`${dd}<small>${dd===1?'día':'días'}</small>`;$('#wkPar').textContent=S.par.nombre+' · desde el '+fLarga(S.par.fecha)}
 else{$('#wkDias').textContent='—';$('#wkPar').textContent='No quedan parciales este semestre.'}}
/* ---------- Mapa de progreso (problemas marcados como resueltos, en este computador) ---------- */
const hecho=()=>store.get('opti.hecho')||[];
const TCORTO=['Modelado lineal','Entero y binario','Inventarios','Método gráfico','Simplex','Dualidad','Búsqueda local','Prog. dinámica'];
const MAPA_H=[[0,70,150],[1,235,72],[3,235,232],[2,400,46],[6,400,150],[4,400,256],[7,565,98],[5,565,256]],MAPA_E=[[0,1],[0,3],[1,2],[1,6],[3,4],[4,5],[2,7],[6,7]];
function mapa(){const g=$('#mapG');if(!g)return;const H=hecho(),V=g.clientWidth&&g.clientWidth<540;
 const st=TEMAS.map((_,i)=>{const ps=P.filter(p=>p.tema===i),dn=ps.filter(p=>H.includes(p.id)).length;return{t:ps.length,d:dn}});
 const pos={};MAPA_H.forEach(([i,x,y])=>pos[i]=V?[48+(y-46)*(244/210),40+(x-70)*.84]:[x,y]);
 const W=V?340:640,Hh=V?500:320,R=V?25:27,C=2*Math.PI*(R-2);
 const ed=MAPA_E.map(([a,b])=>{const[x1,y1]=pos[a],[x2,y2]=pos[b];const on=st[a].d&&st[b].d;const[a1,b1,a2,b2]=V?[x1,y1+R+28,x2,y2-R-4]:[x1+R+4,y1,x2-R-4,y2];return`<path class="me${on?' on':''}" d="M${a1} ${b1}${V?`C${a1} ${(b1+b2)/2} ${a2} ${(b1+b2)/2} ${a2} ${b2}`:`C${(a1+a2)/2} ${b1} ${(a1+a2)/2} ${b2} ${a2} ${b2}`}"/>`}).join('');
 const nd=TEMAS.map((t,i)=>{const[x,y]=pos[i],s=st[i],f=s.t?s.d/s.t:0,cl=f>=1?' full':f>0?' part':'';
  return`<g class="mn${cl}" tabindex="0" role="button" data-mt="${i}" aria-label="${esc(t)}: ${s.d} de ${s.t} problemas resueltos"><circle class="bg" cx="${x}" cy="${y}" r="${R}"/>${f>0&&f<1?`<circle class="rg" cx="${x}" cy="${y}" r="${R-2}" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}"/>`:''}<text class="ct" x="${x}" y="${y}">${f>=1?'✓':s.d+'/'+s.t}</text><text class="lb" x="${x}" y="${y+R+20}">${esc(TCORTO[i])}</text></g>`}).join('');
 g.innerHTML=`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Mapa de progreso por tema">${ed}${nd}</svg>`;
 const tot=P.length,dn=P.filter(p=>H.includes(p.id)).length,dom=st.filter(x=>x.t&&x.d>=x.t).length;
 const sig=P.find(p=>!H.includes(p.id)&&st[p.tema].d>0)||P.find(p=>!H.includes(p.id));
 $('#mapS').innerHTML=`<span class="ch3">Tu avance</span><b class="big">${dn}<small> de ${tot}</small></b><div class="bar"><i style="width:${(100*dn/tot).toFixed(1)}%"></i></div><p>${dn?`Problemas resueltos. ${dom?`Dominas ${dom} ${dom===1?'tema':'temas'} de ${TEMAS.length}.`:'Aún no dominas un tema completo: ¡vas en camino!'}`:'Todavía no has marcado problemas. Abre uno del banco, resuélvelo y marca «Lo resolví».'}</p>${sig?`<div class="nx"><span class="ch3">Te sugerimos</span><b>${esc(sig.t)}</b><button type="button" class="btn gold sm" data-try="${sig.id}">Abrir el problema</button></div>`:'<div class="nx"><b>Resolviste todo el banco.</b></div>'}`}
let mapRz;window.addEventListener('resize',()=>{clearTimeout(mapRz);mapRz=setTimeout(()=>{if(ses&&ses.rol==='est'&&!$('#v-inicio').hidden)mapa()},200)});
/* ---------- El error de la semana (data/error_semana.json, o el ejemplo) ---------- */
let ERRS=null;
const limpio=x=>String(x||'').replace(/<\s*\/?\s*(script|iframe|object|embed|style|link|meta)[^>]*>/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,'').replace(/javascript:/gi,'');
function errSemana(){const E=ERRS||O.ERROR_EJ;if(!E){$('#errS').hidden=true;return}
 $('#eK').textContent='El error de la semana'+(ERRS?'':' · ejemplo');$('#eT').textContent=E.titulo;$('#eAct').textContent=(E.semana?'Semana '+E.semana+' · ':'')+(E.actividad||'');
 $('#eD').innerHTML=limpio(E.descripcion_html);$('#ePct').textContent=(E.cuantos_pct!=null?E.cuantos_pct:'—')+' %';
 $('#eEj').innerHTML=limpio(E.ejercicio_html);$('#ePi').innerHTML=limpio(E.pista_html);$('#eSo').innerHTML=limpio(E.solucion_html);$$('#errS details').forEach(x=>x.open=false)}
/* ---------- Buzón anónimo ---------- */
function buzonA(){const u=O.BUZON_ANON,b=$('#bzGo');if(u){b.href=u;b.removeAttribute('aria-disabled');b.removeAttribute('tabindex');$('#bzNote').textContent='Se abre en una pestaña nueva. No pide tu nombre ni tu correo.'}
 else{b.removeAttribute('href');b.setAttribute('aria-disabled','true');b.setAttribute('tabindex','-1');$('#bzNote').textContent='El formulario se abre al empezar el semestre.'}}
/* ---------- Novedades (data/novedades.json, o las de respaldo) ---------- */
let NOVS=null;
function novedades(){const L=(NOVS&&NOVS.items&&NOVS.items.length?NOVS.items:O.NOVEDADES).slice(0,6);
 const ult=L.map(x=>x.fecha).sort().slice(-1)[0];
 $('#nvMeta').textContent=(NOVS?(isTeam()?'Las escribe Holgura cada noche desde Bloque Neón':'Se actualizan cada noche desde Bloque Neón'):'Novedades del sitio')+(ult?' · última del '+fLarga(ult):'');
 $('#newsHome').innerHTML=L.map(x=>{const d=fD(x.fecha),ext=x.enlace&&/^https?:/.test(x.enlace),inner=`<time datetime="${esc(x.fecha)}"><b>${d.getDate()}</b><span>${MES[d.getMonth()]}</span></time><div><h3>${esc(x.titulo)}</h3><p>${esc(x.texto||'')}</p>${x.enlace?'<span class="lm">'+(ext?'Abrir enlace':'Ver más')+'</span>':''}</div>`;
  return`<li>${x.enlace&&/^(https?:|#)/.test(x.enlace)?`<a href="${esc(x.enlace)}"${ext?' target="_blank" rel="noopener"':''}>${inner}</a>`:`<div>${inner}</div>`}</li>`}).join('')}
/* Contadores que suben al aparecer */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ioC='IntersectionObserver' in window&&!calm?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ioC.unobserve(e.target);const el=e.target,to=+el.dataset.to,t0=performance.now(),dur=1700;
 const step=t=>{const k=Math.min(1,(t-t0)/dur);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6}):null;
function cuenta(){if(!ioC)return;$$('[data-to]').forEach(el=>{el.textContent='0';ioC.observe(el)})}

/* ---------- En qué vamos ---------- */
function rumbo(){const E=O.EN_QUE_VAMOS;if(!E||!$('#rm'))return;const n=E.items.length,k=E.items.filter(x=>x[0]==='ok').length;
 $('#rmF').textContent='Lo que ya está probado y lo que falta, al '+fLarga(E.fecha)+' de '+E.fecha.slice(0,4)+'.';
 $('#rmS').innerHTML=`<b>${k}<small> de ${n}</small></b><span>pasos probados</span><div class="rmbar">${E.items.map(x=>`<i class="${x[0]}"></i>`).join('')}</div>`;
 $('#rm').style.setProperty('--k',k);$('#rm').style.setProperty('--n',n);
 $('#rm').innerHTML=E.items.map(([st,t,p],i)=>`<li class="${st}"><span class="rmn">${st==='ok'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12.5 4 4 8-9"/></svg>':String(i+1).padStart(2,'0')}</span><span class="rmt">${st==='ok'?'Probado':'En preparación'}</span><b>${esc(t)}</b><p>${esc(p)}</p></li>`).join('')}

/* ---------- Integrantes ---------- */
let sem=semKeys().slice(-1)[0];
const GRP=[[['prof'],'Profesores','teal'],[['asis'],'Asistentes graduados','white'],[['mon'],'Monitores','gray']];
const GTX={asis:['Llevan el trabajo asistido','Dirigen las complementarias, diseñan y califican los entrenamientos y responden tus dudas en su sección.','asistente graduado','asistentes graduados'],mon:['Te acompañan en la complementaria','Apoyan las complementarias, resuelven dudas y preparan los simulacros de parcial.','monitor','monitores']};
const iniN=n=>n.split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('');
const icoMail='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const full=p=>{if(p&&p.ref&&!p.cv){const o=(O.EQUIPO[p.ref[0]]||[]).find(x=>x.n===p.ref[1]);if(o)return{...p,cv:o.cv,t:p.t||o.t}}return p};
function team(){const ks=semKeys();$('#semSeg').innerHTML=[...ks].reverse().map(k=>`<button aria-pressed="${k===sem}" data-sem="${k}"><b>${esc(k)}</b>${(O.SEMLBL||{})[k]?`<small>${esc(O.SEMLBL[k])}</small>`:''}</button>`).join('');$('#semW').hidden=ks.length<2;
 const L=O.EQUIPO[sem];
 const card=(p,i)=>{if(p.ph)return`<div class="mc ph0" role="img" aria-label="${esc(p.r)}: por confirmar"><span class="ph"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></span><span class="ov"><b class="nm">Por confirmar</b><span class="rl">${esc(p.r)}</span></span></div>`;
  const ln=p.g==='prof'?p.mag:p.cs,tx=p.g==='prof'?p.ar:p.d;
  return`<button type="button" class="mc" data-pi="${i}" style="--c:${esc(p.c)}" aria-label="${esc(p.n+', '+p.r+'. Ver más')}"><span class="ph">${p.f?`<img src="${esc(p.f)}" alt="" loading="lazy" onerror="this.remove()">`:''}<span class="ini">${esc(iniN(p.n))}</span></span><span class="ov"><b class="nm">${esc(p.n)}</b><span class="rl">${esc(p.r)}</span><span class="mx"><span>${ln?`<span class="mg">${esc(ln)}</span>`:''}${tx?`<span class="ds">${esc(tx)}</span>`:''}${p.e?`<span class="em">${icoMail}${esc(p.e)}</span>`:''}<span class="vm">Ver más</span></span></span></span></button>`};
 const pp=(p,i)=>`<button type="button" class="pp" data-pi="${i}" style="--c:${esc(p.c)}" aria-label="${esc(p.n+', '+p.r+'. Ver perfil')}"><span class="av">${p.f?`<img src="${esc(p.f)}" alt="" loading="lazy" onerror="this.remove()">`:''}<span class="ini">${esc(iniN(p.n))}</span></span><span class="pb"><b>${esc(p.n)}</b><span class="pr${p.r==='Doble monitor'?' dm':''}">${esc(p.r)}</span>${p.cs?`<span class="ps">${esc(p.cs)}</span>`:''}${p.e?`<span class="pe">${icoMail}${esc(p.e)}</span>`:''}</span><span class="pv">Ver perfil</span></button>`;
 $('#teamWrap').innerHTML=GRP.map(([gs,t,cl])=>{const ps=L.map((p,i)=>[p,i]).filter(([p])=>gs.includes(p.g));if(!ps.length)return'';
  if(gs[0]==='prof')return`<section class="band ${cl} tg"><div class="in"><h2 class="h2">${t}</h2><div class="mcg">${ps.map(([p,i])=>card(p,i)).join('')}</div></div></section>`;
  const X=GTX[gs[0]],ok=ps.filter(([p])=>!p.ph),ph=ps.length-ok.length;
  return`<section class="band ${cl} tg2"><div class="in rg2"><div class="rgh"><span class="ch3">${t}</span><h2>${X[0]}</h2><p>${X[1]}</p><span class="rgn"><b>${ps.length}</b>${ps.length===1?X[2]:X[3]}${ph?` · ${ph} por confirmar`:''}</span></div><div class="pcg">${ok.map(([p,i])=>pp(p,i)).join('')}${ph?`<div class="pp ph"><span class="av"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></span><span class="pb"><b>${ph} ${ph===1?X[2]:X[3]} por confirmar</b><span class="ps">Sus nombres aparecen aquí cuando el equipo los confirme.</span></span></div>`:''}</div></div></section>`}).join('');
 reveal()}
let pdLast=null;
function openPerfil(i){const p=full(O.EQUIPO[sem][i]);if(!p||p.ph)return;pdLast=document.activeElement;const d=$('#pDlg');d.style.setProperty('--c',p.c);
 $('#pdPh').innerHTML=(p.f?`<img src="${esc(p.f)}" alt="Foto de ${esc(p.n)}" onerror="this.remove()">`:'')+`<span class="ini">${esc(iniN(p.n))}</span>`;
 $('#pdG').textContent=p.r;$('#pdN').textContent=p.n;$('#pdT').textContent=p.t||p.r;
 $('#pdE').innerHTML=p.e?`<a href="mailto:${esc(p.e)}">${icoMail}${esc(p.e)}</a>`:'';
 $('#pdD').textContent=(p.g==='prof'?p.mag:p.cs)||'';
 const cv=[...(p.ar?[['Áreas de interés',p.ar,'p']]:[]),...(p.cv||[])];
 $('#pdTabs').innerHTML=cv.map((c,k)=>`<button role="tab" id="pdt${k}" aria-controls="pdB" aria-selected="${k===0}" data-pt="${k}">${esc(c[0])}</button>`).join('');
 const show=k=>{$$('#pdTabs [role=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.pt==k));const c=cv[k];if(!c){$('#pdB').innerHTML=p.d?`<p>${esc(p.d)}</p>`:'';return}$('#pdB').setAttribute('aria-labelledby','pdt'+k);
  $('#pdB').innerHTML=c[2]==='p'?`<p style="margin:0;font-size:17px;font-weight:300;line-height:1.6">${esc(c[1])}</p>${p.d?`<p class="note" style="margin-top:14px">${esc(p.d)}</p>`:''}`:`<ol class="tl">${c[1].map(([y,w,o])=>`<li${y?'':' class="noy"'}><span class="yr">${esc(y)}</span><div><b>${esc(w)}</b>${o?`<span>${esc(o)}</span>`:''}</div></li>`).join('')}</ol>`};
 $('#pdTabs').onclick=e=>{const b=e.target.closest('[data-pt]');if(b)show(+b.dataset.pt)};
 $('#pdTabs').onkeydown=e=>{if(!/Arrow(Left|Right)/.test(e.key))return;const bs=$$('#pdTabs [role=tab]');let k=bs.findIndex(b=>b.getAttribute('aria-selected')==='true');k=(k+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;show(k);bs[k].focus()};
 show(0);d.hidden=false;document.body.style.overflow='hidden';$('#pdX').focus()}
function closePerfil(){const d=$('#pDlg');if(d.hidden)return;d.hidden=true;document.body.style.overflow='';if(pdLast&&pdLast.focus)pdLast.focus()}

/* ---------- Reglamento interactivo ---------- */
const regla=id=>(O.REGLAS.find(r=>r.id===id)||{l:[]});
let evSel=-1;
function arc(cx,cy,r0,r1,a0,a1){const p=(r,a)=>[(cx+r*Math.sin(a)).toFixed(2),(cy-r*Math.cos(a)).toFixed(2)];const L=a1-a0>Math.PI?1:0;const[x0,y0]=p(r1,a0),[x1,y1]=p(r1,a1),[x2,y2]=p(r0,a1),[x3,y3]=p(r0,a0);return`M${x0} ${y0}A${r1} ${r1} 0 ${L} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${L} 0 ${x3} ${y3}Z`}
function pie(){const E=O.EVAL;let a=0,o='';const gap=.012;
 E.forEach((e,i)=>{const da=e.w/100*2*Math.PI,a0=a+gap,a1=a+da-gap,m=(a0+a1)/2,on=i===evSel,off=on?9:0,dx=(off*Math.sin(m)).toFixed(1),dy=(-off*Math.cos(m)).toFixed(1);
  o+=`<path d="${arc(160,160,94,150,a0,a1)}" fill="${e.c}" data-ev="${i}" class="${evSel>=0&&!on?'dim':''}" style="transform:translate(${dx}px,${dy}px)"><title>${esc(e.k)}: ${e.w} %</title></path>`;
  const lr=172;o+=`<text x="${(160+lr*Math.sin(m)+ +dx).toFixed(1)}" y="${(164-lr*Math.cos(m)+ +dy).toFixed(1)}" text-anchor="middle">${e.w} %</text>`;a+=da});
 $('#pie').setAttribute('viewBox','-30 -30 380 380');$('#pie').innerHTML=`<title id="pieT">Distribución de la nota final por componente</title>`+o;
 const s=E[evSel];$('#pieC').innerHTML=s?`<b>${s.w} %</b><span>${esc(s.k)}</span>`:`<b>100 %</b><span>de tu nota final</span>`;
 $('#evList').innerHTML=E.map((e,i)=>`<button type="button" role="tab" aria-selected="${i===evSel}" data-ev="${i}" style="--c:${e.c}"><i></i><span>${esc(e.k)}<small>${esc(e.fecha)} · ${esc(e.modo)}</small></span><b>${e.w} %</b></button>`).join('');
 $('#evDet').innerHTML=s?`<h3>${esc(s.k)}</h3><div class="when"><span>${esc(s.cuando)}</span><span>${esc(s.modo)}</span></div><p>${esc(s.det)}</p>`:`<p>${esc(regla('evaluacion').p||'')} Toca un componente para ver los detalles.</p>`}
let tlSel=3;
const TLC={in:'#9FE3DB',ent:'#f2a600',ex:'#257de0',re:'#8FA3B5'};
function linea(){const L=O.LINEA,cols=[1,2,3,4,5,6,7,8,0,9,10,11,12,13,14,15,16];
 $('#tlx').innerHTML='<i class="prog"></i>'+cols.map(w=>{const ev=L.map((x,i)=>[x,i]).filter(([x])=>x[0]===w);const x=ev[0];return`<div class="wk${w?'':' re'}${x?' ev':''}"><span class="mk">${x?`<button type="button" data-tl="${x[1]}" aria-pressed="${x[1]===tlSel}" style="--c:${TLC[x[0][3]]}" aria-label="${esc((w?'Semana '+w:'Receso')+': '+x[0][1])}"></button>`:'<span class="dot"></span>'}</span>${x?`<span class="lb" data-tl="${x[1]}">${esc(x[0][4]||'')}</span>`:''}<span class="nu">${w||'R'}</span></div>`}).join('');
 const x=L[tlSel];$('#tlD').innerHTML=x?`<em>${x[0]?'Semana '+x[0]:'Receso'}</em><b>${esc(x[1])}</b><p>${esc(x[2])}</p>`:'';
 if(!$('#tll'))$('#tlD').insertAdjacentHTML('afterend',`<div class="tll" id="tll"><span><i style="--c:${TLC.ent}"></i>Entrenamientos</span><span><i style="--c:${TLC.ex}"></i>Exámenes</span><span><i style="--c:${TLC.in}"></i>Inicio</span><span><i style="--c:${TLC.re}"></i>Receso</span></div>`)}
const RT=[['examenes','Exámenes','<path d="M6 3h9l3 3v15H6Z"/><path d="M9 9h6M9 13h6M9 17h3"/>'],['entrenamientos','Entrenamientos','<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2.2-5 5-5s5 2 5 5M11 20c0-3 2.2-5 5-5s5 2 5 5"/>'],['sustentaciones','Sustentaciones','<path d="M4 5h16v10H9l-5 4Z"/><path d="M8 9h8M8 12h5"/>']];
let hot=[];
const R3K={examenes:['28 % + 28 %','Parcial y final, individuales y presenciales'],entrenamientos:['En pareja','10 % + 10 %, con sustentación individual'],sustentaciones:['Semanas 8 y 16','Por escrito, sobre tu propio entrenamiento']};
function rtab(){const E=O.EJ;
 const W={examenes:`<div class="play"><h4>Así se califica la parte abierta</h4><p class="lead">Restricción por restricción. Esta tiene dos errores típicos: tócalos.</p><div class="fx"><small>${esc(E.t)}</small><span>${E.fx}</span><button type="button" class="hot" data-hot="0" aria-expanded="${hot.includes(0)}">¿para qué j?</button></div><div class="fx" style="margin-top:10px"><span>${E.par}</span><button type="button" class="hot" data-hot="1" aria-expanded="${hot.includes(1)}">¿en qué unidades?</button></div>${hot.map(k=>`<p class="why">${E.e[k]}</p>`).join('')}${hot.length===2?`<p class="note" style="margin:14px 0 0">Bien escrita: ∑<sub>i∈I</sub> x<sub>ij</sub> ≤ Q<sub>j</sub> ∀ j ∈ J, con Q<sub>j</sub> en unidades de producto por semana.</p>`:''}</div>`,
  entrenamientos:`<div class="play"><h4>¿Y si entrego tarde?</h4><p class="lead">Mueve la barra y mira sobre cuánto se califica.</p><div class="sl"><input type="range" id="late" min="0" max="240" step="10" value="0" aria-label="Minutos de retraso"><div class="slv"><span>A tiempo</span><span>1 h</span><span>2 h</span><span>3 h</span><span>4 h</span></div></div><div class="slr" id="lateR"></div></div>`,
  sustentaciones:`<div class="play"><h4>¿A quién le toca sustentar?</h4><p class="lead">Cualquiera de los dos puede ser llamado, y esa nota reemplaza la del grupo.</p><div class="duo"><span id="dA">A</span><em>o</em><span id="dB">B</span></div><div class="dres" id="dRes" aria-live="polite">Toca «Sortear» y mira qué pasa.</div><p style="text-align:center;margin:8px 0 0"><button type="button" class="ob" id="dGo">Sortear</button></p></div>`};
 $('#r3').innerHTML=RT.map(([id,t,ic])=>{const items=[...regla(id).l];if(id==='sustentaciones'){const ex=regla('entrenamientos').l.find(x=>/sustentar/.test(x));if(ex)items.push(ex)}
  return`<article class="r3c"><header><i>${icS(ic)}</i><div><h3>${t}</h3><b>${R3K[id][0]}</b><span>${R3K[id][1]}</span></div></header><ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${W[id]}</article>`}).join('');
 late()}
function late(){const v=+$('#late').value,r=$('#lateR');const h=v>=60?`${Math.floor(v/60)} h${v%60?' '+(v%60)+' min':''}`:`${v} min`;
 if(!v){r.className='slr';r.innerHTML='<b>Sobre 5,0</b><span>Entrega a tiempo: se califica sobre la nota completa.</span>'}
 else if(v<=120){r.className='slr mid';r.innerHTML=`<b>Sobre 4,0</b><span>${h} de retraso: la nota máxima baja a 4,0.</span>`}
 else{r.className='slr no';r.innerHTML=`<b>No se recibe</b><span>${h} de retraso: después de dos horas la entrega ya no se recibe.</span>`}}
function sorteo(){const a=$('#dA'),b=$('#dB'),r=$('#dRes'),bt=$('#dGo');bt.disabled=true;let n=0;const fin=9+Math.floor(Math.random()*2);
 const t=setInterval(()=>{const on=n%2===0;a.classList.toggle('on',on);b.classList.toggle('on',!on);n++;if(n>fin){clearInterval(t);bt.disabled=false;r.innerHTML=`Le tocó a <b>${n%2?'A':'B'}</b>. Por eso los dos deben poder explicar todo el entrenamiento.`}},calm?0:140)}
let iaS=0;
const ICK='<path d="m6 12.5 4 4 8-9"/>',ICX='<path d="M7 7l10 10M17 7 7 17"/>';
function ia(){const A=O.IA_ACT||[];$('#iaSeg').innerHTML=A.map((a,i)=>`<button aria-pressed="${i===iaS}" data-ias="${i}">${esc(a[0])}</button>`).join('');const a=A[iaS];if(!a)return;
 $('#iaw').innerHTML=`<div class="iac si"><h3><i>${icS(ICK)}</i>Se vale</h3><ul>${a[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="iac no"><h3><i>${icS(ICX)}</i>No se vale</h3><ul>${a[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
 $('#iaw').style.animation='none';void $('#iaw').offsetWidth;$('#iaw').style.animation=''}
function reglamento(){pie();linea();rtab();ia();atencion();
 $('#facts').innerHTML=[['3,00','nota mínima para aprobar el curso'],['1,50 a 5,00','escala de la nota final, con dos decimales'],['Sobre 4,0','si entregas hasta 2 horas tarde; después ya no se recibe']].map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
 const G=O.PROGRAMA||{};if(G.pdf){$('#dlProg').href=G.pdf;$('#dlNote').textContent=`Programa ${G.sem} · PDF · ${G.kb} KB`}
 reveal()}
function atencion(){const B=O.BOOKINGS,A=O.ATENCION||[],g=k=>A.find(x=>x[2]===k)||['','',''];const mailL=t=>esc(t).replace(/([\w.]+@[\w.]+\.\w+)/,'<a href="mailto:$1">$1</a>');
 const slots=[[0,1],[0,3],[1,0],[1,2],[2,1],[2,4],[3,3],[4,0],[4,2]],on=[[1,2],[3,3]];
 const cal=`<svg class="atcal" viewBox="0 0 220 132" aria-hidden="true">${['L','M','M','J','V'].map((dd,c)=>`<text x="${22+c*44}" y="14">${dd}</text>`).join('')}${slots.map(([c,r])=>{const o=on.some(x=>x[0]===c&&x[1]===r);return`<rect x="${4+c*44}" y="${24+r*21}" width="36" height="15" rx="3" class="${o?'o':''}"/>`}).join('')}</svg>`;
 $('#atw').innerHTML=`<div class="atB"><span class="ch3">${esc(g('cal')[0])}</span><h3>Reserva una franja corta con alguien del equipo</h3><p>${esc(g('cal')[1])} Llega con tu duda concreta y, si puedes, con lo que ya intentaste.</p>${B?`<a class="btn gold" href="${esc(B)}" target="_blank" rel="noopener">Reservar en Bookings</a>`:'<span class="btn gold off" aria-disabled="true">Reservar en Bookings</span><p class="note">El enlace de Bookings se publica aquí al empezar el semestre.</p>'}${cal}</div>
 <div class="atS"><div class="atc"><i>${icS(ICA.mail)}</i><div><h3>${esc(g('mail')[0])}</h3><p>${mailL(g('mail')[1])}</p></div></div><div class="atc"><i>${icS(ICA.doc)}</i><div><h3>${esc(g('doc')[0])}</h3><p>${esc(g('doc')[1])}</p><a class="more" href="https://bloqueneon.uniandes.edu.co/" target="_blank" rel="noopener">Abrir Bloque Neón</a></div></div></div>`;
 const strip=(n,hab)=>{const ds=['L','M','M','J','V','S','D'];let o='<span class="d0">Día 0</span>',c=0,k=hab?3:0;while(c<n){const wd=ds[(k+1)%7];const we=hab&&(wd==='S'||wd==='D');o+=`<span class="${we?'we':'on'}">${we?wd:++c}</span>`;k++}return`<div class="strip">${o}</div>`};
 $('#atP').innerHTML=A.filter(x=>x[3]).map(([t,dd,ic,n,u])=>`<div class="atq"><div class="atqh"><b>${esc(n)}</b><span>${esc(u)}</span></div><h4>${esc(t)}</h4>${strip(+n,/hábiles/.test(u))}<p>${esc(dd)}</p></div>`).join('')}
const ICA={cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',doc:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'};

/* ---------- Resultados: calculadora de nota ---------- */
const leerNota=v=>{v=String(v).trim().replace(',','.');if(v==='')return null;const x=+v;return isNaN(x)||x<0||x>5?NaN:x};
function calc(){const E=O.EVAL,sv=store.get('opti.calc')||{};$('#calcSem').textContent='programa '+((O.PROGRAMA||{}).sem||'');
 $('#calcF').innerHTML=E.map((e,i)=>`<label class="crow" style="--c:${e.c}"><i></i><span><b>${esc(e.k)} · ${e.w} %</b><small>${esc(e.fecha)}</small></span><input type="text" inputmode="decimal" data-ci="${i}" placeholder="—" value="${sv[i]!=null?esc(n1(sv[i])):''}" aria-label="Nota de ${esc(e.k)}, de 0 a 5"></label>`).join('')+`<div class="cbtns"><button type="button" class="lk" id="calcClr">Borrar mis notas</button></div>`;calcOut()}
function cbar(acc,rest){const pc=x=>Math.min(100,x/5*100);return`<div class="cbar" role="img" aria-label="Acumulado ${f2(acc)} de 5,0"><i style="width:${pc(acc)}%"></i>${rest>0?`<s style="left:${pc(acc)}%;width:${pc(rest*5)}%"></s>`:''}<em style="left:60%" data-l="3,0 aprueba"></em><em class="mn" style="left:70%" data-l="3,5"></em><em style="left:80%" data-l="4,0"></em><em class="mn" style="left:90%" data-l="4,5"></em><em style="left:100%" data-l="5,0"></em></div>`}
function needs(acc,rw){return`<div class="need">${[[3,'#B7E5DF'],[3.5,'#6EC9BF'],[4,'#00968D'],[4.5,'#0E2A47']].map(([T,c])=>{const n=(T-acc)/rw;const[b,s]=n<=0?['Asegurado','aunque saques 0 en lo que falta']:n>5?['No alcanza','ni con 5,0 en todo lo que falta']:[f2(n),'de promedio en lo que falta'];return`<div style="--c:${c}"><small>Para un ${n1(T.toFixed(1))}</small><b>${b}</b><span>${s}</span></div>`}).join('')}</div>`}
function calcOut(){const E=O.EVAL,ins=$$('#calcF [data-ci]'),g=ins.map(el=>leerNota(el.value)),sv={};
 ins.forEach((el,i)=>{const bad=Number.isNaN(g[i]);el.style.borderColor=bad?'var(--lo)':'';el.title=bad?'Escribe una nota entre 0 y 5':''});
 let acc=0,wk=0,wp=0;E.forEach((e,i)=>{const x=g[i];if(x!=null&&!Number.isNaN(x)){acc+=e.w*x/100;wk+=e.w;sv[i]=x}else wp+=e.w});store.set('opti.calc',sv);
 const pend=E.filter((e,i)=>g[i]==null||Number.isNaN(g[i]));
 const lista=pend.length?`<p class="ch3" style="margin-top:4px">Lo que falta</p><ul class="pend">${pend.map(e=>`<li style="--c:${e.c}"><i></i>${esc(e.k)} · ${e.w} %<span>${esc(e.cuando)}</span></li>`).join('')}</ul>`:'';
 const o=$('#calcOut');
 if(!wk){o.innerHTML=`<p class="ch3">Tu nota</p><div class="cnow"><b>—</b><span>Escribe al menos una nota para empezar.</span></div>${cbar(0,1)}${needs(0,1)}${lista}`;return}
 if(!wp){const f=Math.max(1.5,Math.round(acc*100)/100);o.innerHTML=`<p class="ch3">Tu nota final</p><div class="cnow"><b>${f2(f)}</b><span>${f>=3?'Apruebas el curso.':'No alcanza el 3,00 para aprobar.'}</span></div>${cbar(acc,0)}`;return}
 const prom=acc/(wk/100),proj=Math.max(1.5,acc+prom*wp/100);
 o.innerHTML=`<p class="ch3">Llevas acumulado</p><div class="cnow"><b>${f2(acc)}</b><span>de ${f2(wk/20)} posibles en lo calificado (${wk} % de la nota)</span></div>${cbar(acc,wp/100)}<p style="margin:-6px 0 22px;color:var(--soft)">Si en lo que falta mantienes tu promedio actual (${f2(prom)}), terminas con <b style="color:var(--n);font-weight:500">${f2(proj)}</b>.</p>${needs(acc,wp/100)}${lista}`}

const io='IntersectionObserver' in window&&!calm?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(){const anim=$$('.flow,.tlx');if(!io){anim.forEach(e=>e.classList.add('in'));return}anim.forEach(e=>{if(!e.classList.contains('in'))io.observe(e)});
 $$('.nc,.ec,.mc,.nw,.pcd,.lkc,.slot,.play,.kp,.att>div,.facts>div').forEach(el=>{if(!el.classList.contains('rv')){el.classList.add('rv');io.observe(el)}})}
/* ---------- Tablero ---------- */
const charts={};const ro=new ResizeObserver(es=>es.forEach(e=>charts[e.target.id]&&charts[e.target.id]()));
function chart(id,fn){charts[id]=fn;const s=document.getElementById(id);ro.observe(s);fn()}
function tablero(){const d=done(),g=d.flatMap(allG),m=mean(g),last=d[d.length-1],prev=d[d.length-2];const ml=last?mean(allG(last)):null,mp=prev?mean(allG(prev)):null;const low=g.filter(x=>x<3).length;
 const best=d.length?[...d].sort((a,b)=>mean(allG(b))-mean(allG(a)))[0]:null;
 $('#tH1').textContent=d.length?`Promedio ${f2(m)} tras ${d.length} semanas`:'Tablero del semestre';
 $('#tLead').textContent=T.ejemplo?'Datos de ejemplo hasta la primera corrida del jueves. Maximus califica con las rúbricas del curso y cada asistente publica las notas en Bloque Neón.':'Calificación semanal con las rúbricas del curso, revisada por el equipo.';
 $('#tKick').textContent='Acompañamiento · vista del equipo docente';
 const dl=ml!=null&&mp!=null?ml-mp:null;
 $('#kpis').innerHTML=[[g.length.toLocaleString('es-CO'),'entregas calificadas',`${d.length} de 16 semanas`,''],[f2(m),'promedio general sobre 5,0',dl==null?'':`${dl>=0?'↑':'↓'} ${f2(Math.abs(dl))} frente a la semana anterior`,dl==null?'':dl>=0?'up':'dn'],[g.length?Math.round(low/g.length*100)+' %':'—','de las entregas por debajo de 3,0',`${low.toLocaleString('es-CO')} entregas`,''],[best?'Semana '+best.w:'—','la mejor semana',best?best.name:'','']].map(([n,l,e,c])=>`<div><b>${esc(n)}</b><span>${esc(l)}</span>${e?`<em class="${c}">${esc(e)}</em>`:''}</div>`).join('');
 chart('trend',drawTrend);heat();sel();act()}
function drawTrend(){const s=$('#trend'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=34,pr=46,pt=14,pb=30,xs=i=>pl+(W-pl-pr)*(i/15),ys=v=>pt+(H-pt-pb)*(1-(v-2)/3);
 let o='<defs><linearGradient id="tgA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00A79D" stop-opacity=".18"/><stop offset="1" stop-color="#00A79D" stop-opacity="0"/></linearGradient></defs>';
 [2,3,4,5].forEach(v=>{o+=`<line x1="${pl}" x2="${W-pr}" y1="${ys(v)}" y2="${ys(v)}" stroke="#EDF1F3"/><text x="${pl-10}" y="${ys(v)+4}" text-anchor="end" font-size="12" fill="#7A8791">${v},0</text>`});
 o+=`<line x1="${pl}" x2="${W-pr}" y1="${ys(3)}" y2="${ys(3)}" stroke="#D9705E" stroke-dasharray="3 5" stroke-width="1.5"/>`;
 const pts=T.acts.map((a,i)=>a.done?{i,m:mean(allG(a)),lo:Math.min(...a.secs.map(x=>mean(x.grades))),hi:Math.max(...a.secs.map(x=>mean(x.grades)))}:null).filter(Boolean);
 if(pts.length){const f=pts[0],l=pts[pts.length-1];
  o+=`<path d="M${pts.map(p=>`${xs(p.i)},${ys(p.hi)}`).join('L')}L${[...pts].reverse().map(p=>`${xs(p.i)},${ys(p.lo)}`).join('L')}Z" fill="#00A79D" opacity=".13"/>`;
  o+=`<path d="M${pts.map(p=>`${xs(p.i)},${ys(p.m)}`).join('L')}L${xs(l.i)},${ys(2)}L${xs(f.i)},${ys(2)}Z" fill="url(#tgA)"/>`;
  o+=`<path d="M${pts.map(p=>`${xs(p.i)},${ys(p.m)}`).join('L')}" fill="none" stroke="#00A79D" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
  pts.forEach(p=>o+=`<circle cx="${xs(p.i)}" cy="${ys(p.m)}" r="${p.i===A?6:4.5}" fill="${p.i===A?'#F2A900':'#fff'}" stroke="${p.i===A?'#fff':'#00A79D'}" stroke-width="2"><title>Semana ${p.i+1}: ${f2(p.m)}</title></circle>`);
  o+=`<text x="${xs(l.i)+12}" y="${ys(l.m)+5}" font-size="14" font-weight="500" fill="#0E2A47">${f2(l.m)}</text>`}
 T.acts.forEach((a,i)=>{if(W>560||i%2==0)o+=`<text x="${xs(i)}" y="${H-8}" text-anchor="middle" font-size="12" fill="${a.done?'#4A5863':'#B8C1C7'}">S${a.w}</text>`});s.innerHTML=o}
function heat(){const cols=T.acts.length;const h=$('#heat');h.style.gridTemplateColumns=`minmax(76px,auto) repeat(${cols},minmax(34px,1fr))`;h.style.minWidth=(76+cols*37)+'px';
 let o='<div></div>'+T.acts.map(a=>`<div class="h" style="justify-content:center">S${a.w}</div>`).join('');
 SECS.forEach((s,si)=>{o+=`<div class="h">${esc(s.replace('Sección ','Sec. '))}</div>`+T.acts.map((a,i)=>{const v=a.done?mean(a.secs[si].grades):null;return`<button class="c" style="background:${heatColor(v)};color:${inkOn(v)}" ${a.done?`data-cell="${i},${si}"`:'disabled'} aria-pressed="${i===A&&S===s}" title="${esc(s)} · Semana ${a.w}: ${v==null?'sin calificar':f2(v)}">${v==null?'':n1(v.toFixed(1))}</button>`}).join('')});h.innerHTML=o}
function sel(){$('#act').innerHTML=T.acts.map((a,i)=>`<option value="${i}" ${i===A?'selected':''} ${a.done?'':'disabled'}>Semana ${a.w} · ${esc(a.name)}</option>`).join('');$('#sec').innerHTML=['Todas',...SECS].map(s=>`<option ${s===S?'selected':''}>${esc(s)}</option>`).join('')}
function act(){const a=T.acts[A];$('#actTitle').textContent=`Semana ${a.w} · ${a.name}`;const g=(S==='Todas'?a.secs:a.secs.filter(x=>x.sec===S)).flatMap(x=>x.grades);
 $('#distSub').textContent=g.length?`${g.length} entregas${S==='Todas'?'':' · '+S} · mediana ${f2(med(g))} · ${g.filter(x=>x<3).length} por debajo de 3,0`:'Sin entregas calificadas.';
 chart('hist',()=>drawHist(g));
 $('#crit').innerHTML=[...a.crit].sort((x,y)=>(x[1]??0)-(y[1]??0)).map(c=>`<div class="row"><span>${esc(c[0])}</span><div class="bar" style="--c:${c[1]==null?'#e9edf0':c[1]>=80?'var(--t)':c[1]>=65?'var(--g)':'var(--lo)'}"><i style="width:${c[1]||0}%"></i><b style="left:80%"></b></div><span class="num">${c[1]==null?'—':c[1]+' %'}</span></div>`).join('');
 const mc=mean(allG(a)),lo=2.5,hi=5,px=v=>Math.max(0,Math.min(100,(v-lo)/(hi-lo)*100));
 $('#secs').innerHTML=`<div class="dots"><div class="drow dax"><span></span><div class="dtr">${[2.5,3,3.5,4,4.5,5].map(v=>`<em style="left:${px(v)}%">${n1(v.toFixed(1))}</em>`).join('')}<i class="mean" style="left:${px(mc)}%"><u>Curso ${f2(mc)}</u></i></div><span></span></div>`+[...a.secs].map(x=>({s:x.sec,v:mean(x.grades),n:x.grades.length})).sort((x,y)=>y.v-x.v).map(x=>`<div class="drow"><span>${esc(x.s)}<small>${x.n} entregas</small></span><div class="dtr"><i class="mean" style="left:${px(mc)}%"></i><s style="left:${Math.min(px(x.v),px(mc))}%;width:${Math.abs(px(x.v)-px(mc))}%"></s><b style="left:${px(x.v)}%;--c:${gcol(x.v)}" title="${esc(x.s)}: ${f2(x.v)}"></b></div><span class="num">${f2(x.v)}</span></div>`).join('')+'</div>'}
function drawHist(g){const s=$('#hist'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const b=10,cnt=Array(b).fill(0);g.forEach(x=>cnt[Math.min(b-1,Math.floor(x/5*b))]++);const mx=Math.max(1,...cnt),pl=4,pb=26,bw=(W-pl)/b;
 let o=`<line x1="${pl}" y1="${H-pb}" x2="${W}" y2="${H-pb}" stroke="#cdd5da"/>`;
 cnt.forEach((c,i)=>{const h=(H-pb-46)*c/mx,x=pl+i*bw+3,lo=i*.5;o+=`<rect x="${x}" y="${H-pb-h}" width="${bw-6}" height="${h}" rx="3" fill="${gcol(lo+.25)}"/>`;if(c)o+=`<text x="${x+(bw-6)/2}" y="${H-pb-h-6}" text-anchor="middle" font-size="12" fill="#263238">${c}</text>`;if(W>460||i%2==0)o+=`<text x="${pl+i*bw}" y="${H-8}" font-size="12" fill="#5F6B73">${n1(lo.toFixed(1))}</text>`});
 const m=mean(g);if(m!=null){const x=pl+(W-pl)*m/5;o+=`<line x1="${x}" y1="0" x2="${x}" y2="${H-pb}" stroke="#0E2A47" stroke-width="1.5" stroke-dasharray="5 4"/><rect x="${Math.min(x+6,W-104)}" y="0" width="98" height="20" rx="3" fill="#0E2A47"/><text x="${Math.min(x+6,W-104)+49}" y="14" text-anchor="middle" font-size="12" fill="#fff">promedio ${f2(m)}</text>`}s.innerHTML=o}

/* ---------- Preparciales, banco, resultados ---------- */
let prep=1,tStart=0,tInt=null,curP=null;
const how=()=>O.BUZON&&O.BUZON.startsWith('https://')?`en el <a href="${esc(O.BUZON)}">buzón «Preparciales» de Bloque Neón</a> con tu cuenta Uniandes`:'en el buzón «Preparciales» del curso en Bloque Neón, con tu cuenta Uniandes';
function prepR(){$('#prepTabs').innerHTML=O.PREP.map(x=>`<button aria-pressed="${x.n===prep}" data-prep="${x.n}">Preparcial ${x.n}</button>`).join('');const x=O.PREP.find(y=>y.n===prep),im=['slot-1','slot-2'];
  $('#prepBody').innerHTML=`<h2 class="h2">Preparcial ${x.n}</h2><p class="sub">${esc(x.temas)}</p><div class="slots">${x.slots.map((s,i)=>`<div class="slot"><img src="assets/fotos/${im[i%2]}.webp" alt="" loading="lazy"><div><span class="sk">Parcial real · 90 minutos</span><h3>${esc(s)}</h3><p class="sa">${['enunciado','criterios'].map(k=>{const u=((O.PARCIALES||{})[s]||{})[k];const t=k==='enunciado'?'Enunciado':'Criterios de calificación';return u?`<a class="sb" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:`<span class="sb off" title="Se publica cuando el equipo cargue el PDF">${t}</span>`}).join('')}</p></div></div>`).join('')}</div><h3 class="simh">Simulacro de práctica</h3><p>${x.sim.length} problemas · 90 minutos sugeridos</p><div class="news">${x.sim.map(id=>pcard(byId(id))).join('')}</div>`;setTimeout(reveal,0)}
function banco(){const t=$('#fTema').value,pa=$('#fPar').value,q=$('#fQ').value.toLowerCase().trim();const l=P.filter(p=>(t===''||p.tema==t)&&(pa===''||p.par==pa)&&(!q||(p.t+' '+p.en).toLowerCase().includes(q)));
 setTimeout(reveal,0);$('#bCount').textContent=`${l.length} de ${P.length} problemas`;$('#bancoList').innerHTML=l.length?l.map(p=>pcard(p)).join(''):'<p class="note">Ningún problema con esos filtros.</p>'}
function openP(id){curP=byId(id);$('#dlgT').textContent=curP.t;$('#dlgEn').innerHTML=curP.en;
 $('#dlgCr').innerHTML=`<b>Cómo se califica (${n1(tot(curP).toFixed(1))} puntos)</b><ul>${curP.crit.map(c=>`<li>${esc(c[0])}: ${n1(c[1])}</li>`).join('')}</ul>`;
 $('#dlgHow').innerHTML=`Para entregar: escribe «${esc(curP.t)}», tu código y tu clave en la primera hoja y súbelo ${how()}. La solución aparece en Resultados cuando se califique tu intento.`;
 dDone();$('#dlg').hidden=false;tStart=Date.now();clearInterval(tInt);$('#dlgTimer').textContent='Cronómetro iniciado.';tInt=setInterval(()=>{$('#dlgTimer').textContent=`Llevas ${Math.floor((Date.now()-tStart)/60000)} min en este problema.`},15000);logEv('abrir',id);$('#dlgX').focus()}
function dDone(){const on=!!curP&&hecho().includes(curP.id),b=$('#dlgDone');b.setAttribute('aria-pressed',on);b.textContent=on?'✓ Lo resolviste':'Lo resolví'}
function closeP(){if($('#dlg').hidden)return;$('#dlg').hidden=true;clearInterval(tInt);if(curP)logEv('cerrar:'+Math.round((Date.now()-tStart)/60000),curP.id)}
function myLog(){const l=(store.get('opti.log')||[]).filter(e=>e.tipo.startsWith('cerrar'));if(!l.length){$('#myLog').innerHTML='<p class="note">Aún no has abierto problemas.</p>';return}
 const by={};l.forEach(e=>{const m=+e.tipo.split(':')[1]||0;(by[e.id]=by[e.id]||{n:0,m:0,t:0});by[e.id].n++;by[e.id].m+=m;by[e.id].t=Math.max(by[e.id].t,e.t)});
 $('#myLog').innerHTML=`<div class="scroll"><table><thead><tr><th>Problema</th><th>Veces</th><th>Minutos</th><th>Última vez</th></tr></thead><tbody>${Object.entries(by).sort((a,b)=>b[1].t-a[1].t).map(([id,v])=>`<tr><td>${esc((byId(id)||{}).t||id)}</td><td class="num">${v.n}</td><td class="num">${v.m}</td><td>${esc(new Date(v.t).toLocaleDateString('es-CO'))}</td></tr>`).join('')}</tbody></table></div>`}
function showRes(list){$('#resBody').innerHTML=`<p><b>${list.length}</b> intentos calificados · promedio <b>${f2(list.reduce((a,r)=>a+r.nota,0)/list.length)}</b></p>`+list.sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(r=>{const p=byId(r.prob);return`<article class="pan" style="margin-bottom:20px"><h3>${esc(p?p.t:r.prob)} <span class="note">· ${esc(r.fecha)}</span></h3>
 <div class="big" style="color:${r.nota>=4?'var(--t)':r.nota>=3?'#b07a00':'var(--lo)'};margin:8px 0 12px">${f2(r.nota)} <small style="font-size:18px;color:var(--soft)">/ 5,0</small></div>
 <div class="scroll"><table><thead><tr><th>Criterio</th><th>Puntos</th><th>Comentario</th></tr></thead><tbody>${r.cr.map(c=>`<tr><td>${esc(c[0])}</td><td class="num">${f2(c[1])} / ${f2(c[2])}</td><td>${esc(c[3])}</td></tr>`).join('')}</tbody></table></div>
 <p><b>Lo mejor:</b> ${esc(r.fortaleza)}</p><p><b>Para mejorar:</b> ${esc(r.mejorar)}</p>${r.sol?`<details><summary>Ver solución de referencia</summary><div class="sol">${esc(r.sol)}</div></details>`:''}</article>`}).join('')}

/* ---------- Seguimiento (equipo) ---------- */
const fF=x=>{const m=/^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d))?/.exec(x||'');if(!m)return[x||'—',''];const ms=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];let h=+m[4];const ap=h>=12?'p. m.':'a. m.';h=h%12||12;return[`${+m[3]} ${ms[+m[2]-1]} ${m[1]}`,m[4]?`a las ${h}:${m[5]} ${ap}`:'']};
let EQ=null;
async function seguimiento(){const b=$('#segBody');$('#segAgg').hidden=true;if(!profKey)return;
 if(!EQ){const env=await getJSON('data/equipo.json');if(!env||!env.ct)return;try{EQ=await abrirSobre(env)}catch(e){return}}
 const L=EQ.esfuerzo||[],act=L.filter(x=>x.intentos>0);if(!L.length)return;$('#segAgg').hidden=false;
 b.innerHTML=`<h2 class="h2 l">El semestre en cifras</h2><div class="kpis"><div class="kp"><b>${act.length}</b><span>estudiantes con intentos</span><em>de ${L.length} inscritos</em></div><div class="kp"><b>${L.reduce((a,x)=>a+x.intentos,0)}</b><span>intentos en total</span></div><div class="kp"><b>${f2(mean(act.map(x=>x.prom)))}</b><span>nota media de los intentos</span></div><div class="kp"><b>${esc(fF(EQ.generado)[0])}</b><span>última corrida</span><em>${esc(fF(EQ.generado)[1])}</em></div></div>`}

/* Caras ilustradas de los agentes (SVG). Se comparte con app.js. */
function cara(a,id){
 const s=a.piel,sd=a.sombra,hc=a.pelo,cid='cl'+id;
 const ojos=`<g class="ey"><ellipse cx="68" cy="78" rx="4.2" ry="5.2" fill="#1B2733"/><ellipse cx="92" cy="78" rx="4.2" ry="5.2" fill="#1B2733"/><circle cx="69.6" cy="76.2" r="1.4" fill="#fff"/><circle cx="93.6" cy="76.2" r="1.4" fill="#fff"/></g>`;
 const cejas=a.cejas||`<path d="M61 67q7-4 13 0M86 67q7-4 13 0" stroke="${hc}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const boca=a.boca||`<path d="M70 95q10 9 20 0" stroke="#7A3328" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 return `<svg class="face" viewBox="0 0 160 160" role="img" aria-label="Ilustración de ${a.n}"><defs><clipPath id="${cid}"><circle cx="80" cy="80" r="80"/></clipPath></defs>
 <g clip-path="url(#${cid})"><rect width="160" height="160" fill="${a.fondo}"/>${a.deco||''}
 <path d="M14 168c3-34 28-50 66-50s63 16 66 50Z" fill="${a.ropa}"/>${a.cuello||''}
 <g class="hd">${a.atras||''}<rect x="68" y="98" width="24" height="24" rx="9" fill="${sd}"/>
 <circle cx="47" cy="80" r="7.5" fill="${s}"/><circle cx="113" cy="80" r="7.5" fill="${s}"/>
 <ellipse cx="80" cy="76" rx="33" ry="37" fill="${s}"/>${a.pelo2||''}
 <circle cx="61" cy="91" r="5.5" fill="#F08F8A" opacity=".35"/><circle cx="99" cy="91" r="5.5" fill="#F08F8A" opacity=".35"/>
 ${ojos}${cejas}<path d="M80 81q-3.5 8 1.5 9.5" stroke="${sd}" stroke-width="2.4" fill="none" stroke-linecap="round"/>${boca}${a.frente||''}</g></g></svg>`}
const AG_CARAS={
 julian:{n:'Julián',piel:'#E3A979',sombra:'#C98B5E',pelo:'#2B1D16',fondo:'#16395E',ropa:'#00A79D',
  deco:'<circle cx="128" cy="34" r="11" fill="#F2C04D"/><circle cx="133" cy="30" r="10" fill="#16395E"/><circle cx="30" cy="40" r="1.8" fill="#fff" opacity=".8"/><circle cx="42" cy="22" r="1.3" fill="#fff" opacity=".6"/><circle cx="112" cy="56" r="1.4" fill="#fff" opacity=".6"/>',
  cuello:'<path d="M62 120l18 14 18-14" stroke="#00857D" stroke-width="5" fill="none" stroke-linejoin="round"/>',
  pelo2:'<path d="M46 72c-2-26 14-40 36-40 20 0 34 12 33 36-6-10-16-16-30-17 4 4 5 8 4 11-12-8-28-8-43 10Z" fill="#2B1D16"/>',
  frente:'<g fill="none" stroke="#0E2A47" stroke-width="2.6"><circle cx="68" cy="78" r="10"/><circle cx="92" cy="78" r="10"/><path d="M78 78h4M58 76l-10-3M102 76l10-3"/></g>'},
 maximus:{n:'Maximus',piel:'#F2C8A2',sombra:'#D9A57C',pelo:'#1E1A1D',fondo:'#00A79D',ropa:'#0E2A47',
  deco:'<path d="M18 120l26-30 22 18 28-40 22 26 30-22" stroke="#ffffff55" stroke-width="2.5" fill="none"/><circle cx="66" cy="108" r="3" fill="#ffffff80"/><circle cx="94" cy="68" r="3" fill="#ffffff80"/>',
  cuello:'<path d="M66 121l14 10 14-10" stroke="#fff" stroke-width="4" fill="none"/>',
  pelo2:'<g fill="#1E1A1D"><circle cx="54" cy="56" r="11"/><circle cx="64" cy="44" r="12"/><circle cx="80" cy="40" r="13"/><circle cx="96" cy="44" r="12"/><circle cx="106" cy="56" r="11"/><circle cx="110" cy="68" r="7"/><circle cx="50" cy="68" r="7"/></g><path d="M48 84c2 22 14 34 32 34s30-12 32-34c-4 10-10 15-14 15-6-6-30-6-36 0-4 0-10-5-14-15Z" fill="#1E1A1D"/>',
  boca:'<path d="M71 99q9 7 18 0" stroke="#F2C8A2" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
  frente:'<path d="M42 82c-4-34 14-54 38-54s42 20 38 54" stroke="#F2A900" stroke-width="5" fill="none"/><rect x="36" y="74" width="12" height="18" rx="5" fill="#F2A900"/><path d="M42 92q4 14 20 12" stroke="#F2A900" stroke-width="3" fill="none"/><circle cx="64" cy="104" r="3.5" fill="#F2A900"/>'},
 factibilius:{n:'Factibilius',piel:'#D99A6C',sombra:'#BC7D50',pelo:'#C9CDD2',fondo:'#F2A900',ropa:'#16395E',
  deco:'<text x="22" y="46" font-family="Georgia,serif" font-size="30" fill="#ffffff70">?</text><text x="122" y="132" font-family="Georgia,serif" font-size="22" fill="#ffffff70">?</text>',
  cuello:'<path d="M60 120l20 16 20-16v40H60Z" fill="#fff"/><path d="M68 128l12 6 12-6-3 12-9-4-9 4Z" fill="#D95D4A"/><circle cx="80" cy="134" r="3" fill="#B6463A"/>',
  pelo2:'<path d="M47 82c-4-14-2-26 6-30 0 10 2 16 4 20-4 2-7 6-10 10ZM113 82c4-14 2-26-6-30 0 10-2 16-4 20 4 2 7 6 10 10Z" fill="#C9CDD2"/><path d="M58 47q22-14 44 0" stroke="#E7B288" stroke-width="3" fill="none" opacity=".7"/>',
  cejas:'<path d="M60 68q7-3 13 1" stroke="#9AA1A8" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M86 63q7-5 14-1" stroke="#9AA1A8" stroke-width="3.4" fill="none" stroke-linecap="round"/>',
  boca:'<path d="M74 100q6 4 12 0" stroke="#7A3328" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
  frente:'<path d="M62 94c6-6 12-6 18-2 6-4 12-4 18 2-6 4-12 3-18 0-6 3-12 4-18 0Z" fill="#E4E6E9"/><circle cx="92" cy="78" r="10.5" fill="none" stroke="#0E2A47" stroke-width="2.4"/><path d="M102 82q8 10 4 26" stroke="#0E2A47" stroke-width="1.6" fill="none"/>'},
 holgura:{n:'Holgura',piel:'#B9784F',sombra:'#9C6140',pelo:'#2A1810',fondo:'#6A4CE2',ropa:'#F2F4F6',
  deco:'<g fill="none" stroke="#ffffff66" stroke-width="3" stroke-linecap="round"><path d="M120 30a16 16 0 0 1 22 10"/><path d="M144 48a16 16 0 0 1-22 8"/></g><path d="M139 36l4 4 4-5M127 56l-5-3-3 5" stroke="#ffffff66" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  cuello:'<path d="M60 120q20 14 40 0" stroke="#00A79D" stroke-width="5" fill="none"/>',
  atras:'<circle cx="80" cy="30" r="15" fill="#2A1810"/><path d="M45 72c-8 22-8 42 1 52 6 6 14 4 16-2h36c2 6 10 8 16 2 9-10 9-30 1-52Z" fill="#2A1810"/>',
  pelo2:'<path d="M46 76c-2-26 14-42 34-42s36 16 34 42c-8-14-20-22-34-24-8 10-20 18-34 24Z" fill="#2A1810"/>',
  frente:'<circle cx="47" cy="92" r="3.6" fill="#F2A900"/><circle cx="113" cy="92" r="3.6" fill="#F2A900"/><path d="M60 67q7-4 13 0M86 67q7-4 13 0" stroke="#2A1810" stroke-width="3" fill="none" stroke-linecap="round"/>',
  cejas:' '},
 dina:{n:'Dina Mica',piel:'#EDB991',sombra:'#CF9A70',pelo:'#5A2E1F',fondo:'#D9705E',ropa:'#0E2A47',
  deco:'<g fill="#ffffff4d" stroke="#ffffff8c" stroke-width="1.6"><rect x="106" y="58" width="14" height="14" rx="3"/><rect x="120" y="44" width="14" height="14" rx="3"/><rect x="134" y="30" width="14" height="14" rx="3"/><rect x="148" y="16" width="14" height="14" rx="3"/></g><path d="M113 58v-7h7M127 44v-7h7M141 30v-7h7" stroke="#ffffffb3" stroke-width="1.6" fill="none"/>',
  cuello:'<path d="M64 121l16 12 16-12" stroke="#00A79D" stroke-width="4" fill="none" stroke-linejoin="round"/>',
  atras:'<path d="M38 82c0-30 18-50 42-50s42 20 42 50v24c0 8-6 12-12 12H50c-6 0-12-4-12-12Z" fill="#5A2E1F"/>',
  pelo2:'<path d="M44 88C40 54 56 34 80 34s40 20 36 54c-3-12-6-20-10-26-10 2-42 2-52 0-4 6-7 14-10 26Z" fill="#5A2E1F"/><path d="M40 74c4-3 10-3 14 1v35c-5 3-11 2-14-2ZM120 74c-4-3-10-3-14 1v35c5 3 11 2 14-2Z" fill="#5A2E1F"/><path d="M66 42q14-6 30 0" stroke="#7A4430" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>',
  frente:'<path d="M57 52l-16-14" stroke="#F2A900" stroke-width="4.5" stroke-linecap="round"/><path d="M41 38l-3-3" stroke="#3A2A20" stroke-width="4.5" stroke-linecap="round"/>'}};

const AGR=[['<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>','Nada visible sin una persona','Notas, comentarios y cuestionarios quedan ocultos hasta que alguien del equipo los revisa y los publica. La única excepción es la devolución de los preparciales, que Julián publica en el buzón.'],
 ['<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>','Las rúbricas del curso','Califican con los mismos criterios del equipo docente, y cada comentario dice en qué criterio se perdieron los puntos.'],
 ['<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>','Datos protegidos','Este sitio solo muestra promedios. Lo individual se abre con el código y la clave de cada estudiante, o con la clave del equipo.'],
 ['<path d="M3.5 18a8.5 8.5 0 1 1 17 0"/><path d="M12 18l4.5-6"/><path d="M3 18h18"/>','Cuentan sus tokens','Cada corrida queda registrada con los tokens estimados que gastó, y Dina Mica los suma en el resumen de cada lunes.'],
 ['<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/><path d="m15 17 2 2 4-4"/>','El equipo tiene la última palabra','Cualquier nota se puede revisar y corregir, antes y después de publicarla.'],
 ['<path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="16" r="3"/><path d="m20.2 18.2 1.8 1.8"/>','Primero, en ensayo','Antes de escribir en Bloque Neón pueden correr en modo ensayo: leen y califican todo sin escribir nada, para revisar el resultado con calma.']];
const GH='https://github.com/asanchezc234/modelado-optimizacion/tree/main/';
function carpeta(a){const c=a.carpeta;const ico='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>';
 return c?`<div class="agf"><span class="agfi">${ico}</span><div><b>Carpeta de ${esc(a.n)}</b><small>${esc(c.desc||'Instrucciones, horario y scripts del agente.')}</small></div><div class="agfa"><a class="btn line sm" href="${GH}${c.ver}" target="_blank" rel="noopener">Abrir carpeta</a><a class="btn sm" href="${c.zip}" download>Descargar (.zip)</a></div></div>`:`<div class="agf off"><span class="agfi">${ico}</span><div><b>Carpeta de ${esc(a.n)}</b><small>En preparación: aquí vas a poder abrir sus instrucciones y descargar su carpeta.</small></div></div>`}
function agentes(){const G=O.AGENTES||[];
 $('#agFaces').innerHTML=G.map((a,i)=>`<span class="af af${i}">${cara(AG_CARAS[a.k],'h'+i)}<b>${esc(a.n)}</b></span>`).join('');
 $('#agList').innerHTML=G.map((a,i)=>`<article class="agc" id="ag-${a.k}"><div class="agv">${cara(AG_CARAS[a.k],'l'+i)}</div><div class="agb"><span class="ags ${a.est}">${esc(a.estT)}</span><h2>${esc(a.n)}</h2><p class="agrl">${esc(a.rol)}</p><p class="agn">${esc(a.nom)}</p><dl><div><dt>Cuándo</dt><dd>${esc(a.cuando)}</dd></div><div><dt>Qué lee</dt><dd>${esc(a.lee)}</dd></div><div><dt>Qué deja</dt><dd>${esc(a.deja)}</dd></div><div><dt>Tokens</dt><dd>${esc(a.tok||'Cuenta los tokens que gasta en cada corrida.')}</dd></div></dl><p class="agd">${esc(a.det)}</p>${carpeta(a)}</div></article>`).join('');
 $('#agRules').innerHTML=AGR.map(([ic,t,d],i)=>`<div class="rq"><span class="rqn">${String(i+1).padStart(2,'0')}</span><i>${icS(ic)}</i><h3>${t}</h3><p>${d}</p></div>`).join('');bitacora()}
/* ---------- Bitácora de los agentes (data/agentes.json, o el ejemplo) ---------- */
const fHora=x=>{const f=fF(x);return f[0]+(f[1]?', '+f[1].replace(/^a las /,''):'')};
const fTok=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' M':n>=1e3?Math.round(n/1e3)+' mil':String(n);
function bitacora(){const J=AGJ||O.AGENTES_EJ,G=O.AGENTES||[];if(!J||!$('#bitT'))return;const L=G.map(a=>({a,r:(J.agentes||[]).find(x=>x.clave===a.k)||{}}));
 const mx=Math.max(1,...L.map(x=>x.r.tokens_semana||0)),sum=k=>L.reduce((t,x)=>t+(+x.r[k]||0),0),ns=L.map(x=>x.r.nota).filter(v=>v!=null);
 $('#bitM').textContent=AGJ?('Actualizada '+(J.actualizado?'el '+fHora(J.actualizado):'')+' por Holgura.'):'Datos de ejemplo: Holgura la llena cada noche cuando empiece a correr.';
 const st=e=>e==='ok'?['ok','Sin errores']:e==='con errores'?['err','Con errores']:['off','Sin correr'];
 $('#bitT').innerHTML=`<thead><tr><th>Agente</th><th>Última corrida</th><th>Estado</th><th class="num">Corridas</th><th class="num">Procesados</th><th>Tokens de la semana</th><th class="num">Nota</th></tr></thead><tbody>${L.map(({a,r},i)=>{const[c,t]=st(r.estado);return`<tr><td><span class="btw"><span class="bta">${cara(AG_CARAS[a.k],'b'+i)}</span><b>${esc(a.n)}</b></span></td><td>${r.ultima?esc(fHora(r.ultima)):'—'}</td><td><span class="bts ${c}"><i></i>${t}</span>${r.ensayo?'<small class="bte">modo ensayo</small>':''}</td><td class="num">${r.corridas_semana??'—'}</td><td class="num">${r.procesados_semana??'—'}</td><td><span class="btk"><i style="width:${(100*(r.tokens_semana||0)/mx).toFixed(1)}%"></i></span><span class="btn2">${r.tokens_semana!=null?fTok(r.tokens_semana):'—'}</span></td><td class="num"><b class="btg">${r.nota!=null?n1(r.nota.toFixed(1)):'—'}</b></td></tr>`}).join('')}</tbody><tfoot><tr><td><b>Total de la semana</b></td><td></td><td></td><td class="num">${sum('corridas_semana')}</td><td class="num">${sum('procesados_semana')}</td><td><span class="btn2">${fTok(sum('tokens_semana'))}</span></td><td class="num">${ns.length?n1((ns.reduce((a,b)=>a+b,0)/ns.length).toFixed(1)):'—'}</td></tr></tfoot>`}
/* ---------- Calendario ---------- */
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DIA=['dom','lun','mar','mié','jue','vie','sáb'];
const dP=t=>{const[a,m,d]=t.split('-').map(Number);return new Date(a,m-1,d)},dAdd=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),dK=d=>`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
function semanas(){const C=O.CAL,s0=dP(C.inicio),W=[];for(let n=1;n<=16;n++){const off=(n-1)*7+(n>C.receso?7:0);W.push({n,ini:dAdd(s0,off),fin:dAdd(s0,off+4)})}return W}
function rango(a,b){return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${MES[a.getMonth()]}`:`${a.getDate()} ${MES[a.getMonth()]} – ${b.getDate()} ${MES[b.getMonth()]}`}
function calendario(){const F=O.FECHAS||[],hoy=new Date(),h0=new Date(hoy.getFullYear(),hoy.getMonth(),hoy.getDate());
 $('#calKick').textContent='Calendario '+O.CAL.sem;
 const ult=dP((F[F.length-1][1]||F[F.length-1][0]));
 $('#calNote').textContent=h0>ult?`El semestre ${O.CAL.sem} ya terminó. Las fechas de 2027-10 se publican aquí cuando salga el programa nuevo.`:'Las fechas clave del semestre. Con el botón las agregas todas a tu calendario.';
 $('#calKey').innerHTML=F.map(([a,b,t,k,d])=>{const A=dP(a),B=b?dP(b):A,dd=Math.round((A-h0)/864e5),st=B<h0?'Ya pasó':dd<=0?'Esta semana':dd===1?'Mañana':`En ${dd} días`;
  return`<article class="fk ${k}${B<h0?' past':''}"><div class="fkd${b?' rg':''}"><b>${A.getDate()}${b?`<span>–${B.getDate()}</span>`:''}</b><small>${MES[A.getMonth()]}${b&&B.getMonth()!==A.getMonth()?'–'+MES[B.getMonth()]:''}</small></div><div class="fkb"><h3>${esc(t)}</h3><p>${esc(d)}</p><em>${b?`${DIA[A.getDay()]} a ${DIA[B.getDay()]}`:DIA[A.getDay()]} · ${st}</em></div></article>`}).join('');
 const W=semanas(),ev=w=>F.filter(([a,b])=>{const A=dP(a),B=b?dP(b):A;return A<=dAdd(w.fin,2)&&B>=w.ini});
 let o='',mes=-1;W.forEach(w=>{if(w.ini.getMonth()!==mes){mes=w.ini.getMonth();o+=`<h3 class="agm">${MESL[mes]}</h3>`}
  if(w.n===O.CAL.receso+1){const r=F.find(f=>f[3]==='re');if(r)o+=`<div class="agr2 re"><span class="agn2">—</span><span class="agd2">${rango(dP(r[0]),dP(r[1]))}</span><span class="agt2"><b>Semana de receso</b><small>Sin clases</small></span><span class="age2"></span></div>`}
  const cur=h0>=w.ini&&h0<=dAdd(w.fin,2),wk=(O.WEEKS||[]).find(x=>x[0]===w.n),tema=(O.CAL.comp||{})[w.n]||(wk?wk[1]:'');
  o+=`<div class="agr2${cur?' cur':''}"><span class="agn2">${w.n}</span><span class="agd2">${rango(w.ini,w.fin)}</span><span class="agt2"><b>${esc(tema)}</b><small>Complementaria de la semana ${w.n}</small></span><span class="age2">${ev(w).filter(e=>e[3]!=='re').map(e=>`<i class="${e[3]}">${esc(e[2])}</i>`).join('')}</span></div>`});
 $('#calWeeks').innerHTML=o}
function ics(){const F=O.FECHAS||[],st=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Uniandes//Modelado en Optimizacion//ES','CALSCALE:GREGORIAN'];
 F.forEach(([a,b,t,k,d],i)=>{const A=dP(a),B=dAdd(b?dP(b):A,1);L.push('BEGIN:VEVENT',`UID:iind2501-${O.CAL.sem}-${i}@modelado-optimizacion`,`DTSTAMP:${st}`,`DTSTART;VALUE=DATE:${dK(A)}`,`DTEND;VALUE=DATE:${dK(B)}`,`SUMMARY:IIND2501 · ${t}`,`DESCRIPTION:${d.replace(/[,;]/g,m=>'\\'+m)}`,'END:VEVENT')});
 L.push('END:VCALENDAR');const u=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar'})),a=document.createElement('a');a.href=u;a.download=`calendario-IIND2501-${O.CAL.sem}.ics`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2e3);toast('Descargando las fechas')}

/* ---------- Ingreso: una sola tarjeta con selector de rol ---------- */
const GNOTE={est:'No necesitas clave: con tu código el equipo acompaña tu preparación.',prof:'Profesores, asistentes y monitores: tu usuario y la clave del equipo.',admin:'Para quien administra las claves del sitio: tu usuario y tu clave.'};
function setRol(r){const sel=$('#gRol');if(r)sel.value=r;r=sel.value;const e=r==='est',id=$('#gId');
 $('#gIdL').textContent=e?'Código de estudiante':'Usuario';id.setAttribute('autocomplete',e?'off':'username');id.inputMode=e?'numeric':'text';id.placeholder=e?'Por ejemplo, 202600000':'';
 $('#gNameW').hidden=!e;$('#gKeyW').hidden=e;$('#gNote').textContent=GNOTE[r];$('#gErr').textContent='';$('#noKey').hidden=e||!llaveLista||!!LLAVE}

/* ---------- Claves del equipo (administrador) ---------- */
let KDRAFT=null,kSel=null,kDirty=false;
const ICO_K='<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>';
function kList(){if(!KDRAFT&&LLAVE)KDRAFT={...LLAVE,usuarios:[...LLAVE.usuarios]};
 const us=KDRAFT?KDRAFT.usuarios:[],adm=O.ADMINS||[],me=ses&&ses.u;
 $('#kMeta').textContent=!us.length?'Aún no hay nadie. Crea el primer usuario del equipo.':(us.length===1?'Una persona puede':us.length+' personas pueden')+' entrar como equipo docente.'+(kDirty?' Tienes cambios sin publicar.':'');
 $('#kUsers').innerHTML=us.map(x=>`<li${kSel===x.u?' class="on"':''}><span class="kav">${ICO_U}</span><span class="kn"><b>${esc(x.u)}</b><small>${adm.includes(x.u)?'Administrador':'Equipo docente'}${x.u===me?' · eres tú':''}</small></span><span class="ka"><button type="button" class="kb" data-kpw="${esc(x.u)}">Cambiar clave</button>${x.u===me||us.length<2?'':`<button type="button" class="kb dz" data-kdel="${esc(x.u)}">Quitar</button>`}</span></li>`).join('');
 $('#kAdd').hidden=!KDRAFT}
function kForm(u){kSel=u||null;const add=!kSel;
 $('#kFT').textContent=add?(KDRAFT?'Agregar integrante':'Crear el primer usuario'):'Cambiar la clave de '+kSel;
 $('#cU').value=add?'':kSel;$('#cU').readOnly=!add;
 $('#cMode').textContent=add?'Escribe su usuario (su código o su login Uniandes) y una clave inicial de al menos 8 caracteres. Compártele la clave en persona, nunca por el chat del curso.':'Escribe la nueva clave dos veces. La anterior deja de servir cuando se publique el cambio.';
 $('#fCfg').hidden=false;$('#cOut').hidden=true;$('#cErr').textContent='';$('#c1').value=$('#c2').value='';
 $$('#kUsers li').forEach(li=>li.classList.toggle('on',li.querySelector('[data-kpw]').dataset.kpw===kSel))}
function kOut(msg){kDirty=true;kList();$('#cJson').textContent=JSON.stringify(KDRAFT);$('#kMsg').textContent=msg;$('#fCfg').hidden=true;$('#cOut').hidden=false}
function claves(){kList();kForm(null)}

/* ---------- Navegación ---------- */
const VIEWS=['inicio','ingresar','objetivo','integrantes','reglamento','calendario','agentes','configurar','tablero','preparciales','banco','resultados','seguimiento'];
let pending=null;
const lock=sec=>sec.hasAttribute('data-auth')||sec.hasAttribute('data-team')||sec.hasAttribute('data-prof');
function route(){let v=(location.hash||'#inicio').slice(1);
 if(v==='entrar'||v==='equipo')v=v==='entrar'?'ingresar':'inicio';
 if(!VIEWS.includes(v))v='inicio';
 let sec=document.getElementById('v-'+v);
 if(v==='ingresar'&&ses)v='inicio';
 else if(!ses&&lock(sec)){pending=v;v='ingresar'}
 else if(ses&&!isTeam()&&(sec.hasAttribute('data-team')||sec.hasAttribute('data-prof'))){toast('Esa sección es solo para el equipo docente');v='inicio'}
 else if(ses&&isTeam()&&sec.hasAttribute('data-est')){toast('Esa sección es para los estudiantes');v='inicio'}
 else if(sec.hasAttribute('data-prof')&&!profKey){ses=null;store.del('opti.ses');setWho();pending=v;v='ingresar'}
 if(v==='configurar'&&!(llaveLista&&!LLAVE)&&!(PKRAW&&ses&&ses.rol==='admin')){if(!ses){pending='configurar';v='ingresar'}else{toast('Las claves del equipo son solo para el administrador');v='inicio'}}
 sec=document.getElementById('v-'+v);
 $$('.view').forEach(s=>s.hidden=s.id!=='v-'+v);markNav();document.body.classList.toggle('on-gate',v==='ingresar');
 $('#menu').classList.remove('open');$('#burg').setAttribute('aria-expanded','false');grpClose();
 if(v==='ingresar'){$('#gateKick').textContent=pending?'Ingresa para ver esta sección':'Ingreso';setRol(pending==='seguimiento'||pending==='tablero'||pending==='agentes'?'prof':pending==='configurar'?'admin':'');if(matchMedia('(min-width:861px)').matches)setTimeout(()=>$('#gId').focus({preventScroll:true}),80)}
 window.scrollTo(0,0);
 if(v==='configurar')claves();
 if(v==='tablero')tablero();if(v==='resultados')calcOut();if(v==='preparciales')myLog();if(v==='seguimiento')seguimiento();if(v==='calendario')calendario();if(v==='inicio')home();reveal();
 if(location.hash.slice(1)!==v&&history.replaceState)history.replaceState(null,'','#'+v);
 if(ses&&ses.rol==='est'&&sec.hasAttribute('data-auth'))logEv('ver',v)}
function after(){setWho();const go=pending||'inicio';pending=null;if(location.hash==='#'+go)route();else location.hash='#'+go}

/* ---------- Eventos ---------- */
$('#burg').addEventListener('click',()=>{const o=$('#menu').classList.toggle('open');$('#burg').setAttribute('aria-expanded',o)});
function grpClose(){$$('.grp').forEach(x=>{x.classList.remove('open');x.querySelector('.gb').setAttribute('aria-expanded','false')})}
document.addEventListener('click',e=>{const b=e.target.closest('.gb');if(b){const g=b.parentElement,o=!g.classList.contains('open');grpClose();g.classList.toggle('open',o);b.setAttribute('aria-expanded',o);return}if(!e.target.closest('.grp'))grpClose();
 const rs=e.target.closest('[data-rolsel]');if(rs)setTimeout(()=>setRol(rs.dataset.rolsel),0)});
$('#gRol').addEventListener('change',()=>{setRol();$('#gId').focus()});
$('#calIcs').addEventListener('click',ics);document.addEventListener('keydown',e=>{if(e.key==='Escape')grpClose()});
$('#v-reglamento').addEventListener('click',e=>{const ev=e.target.closest('[data-ev]');if(ev){const i=+ev.dataset.ev;evSel=evSel===i?-1:i;pie();return}
 const h=e.target.closest('[data-hot]');if(h){const k=+h.dataset.hot;if(!hot.includes(k))hot.push(k);rtab();return}
 if(e.target.closest('#dGo')){sorteo();return}
 const a=e.target.closest('[data-ias]');if(a){iaS=+a.dataset.ias;ia()}});
$('#v-calendario').addEventListener('click',e=>{const tl=e.target.closest('[data-tl]');if(tl){tlSel=+tl.dataset.tl;linea()}});
$('#v-reglamento').addEventListener('input',e=>{if(e.target.id==='late')late()});
$('#calcF').addEventListener('input',calcOut);
$('#calcF').addEventListener('click',e=>{if(e.target.id==='calcClr'){$$('#calcF [data-ci]').forEach(el=>el.value='');calcOut()}});
const goTema=i=>{$('#fTema').value=i;$('#fPar').value='';$('#fQ').value='';banco();location.hash='#banco'};
$('#mapG').addEventListener('keydown',e=>{const n=e.target.closest('[data-mt]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();goTema(n.dataset.mt)}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-try]');if(t)openP(t.dataset.try);const mt=e.target.closest('[data-mt]');if(mt)goTema(mt.dataset.mt);
 const p=e.target.closest('[data-prep]');if(p){prep=+p.dataset.prep;prepR()}
 const sm=e.target.closest('[data-sem]');if(sm){sem=sm.dataset.sem;team()}
 const go=e.target.closest('[data-go]');if(go){e.preventDefault();document.getElementById(go.dataset.go).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 const c=e.target.closest('[data-cell]');if(c){const[i,si]=c.dataset.cell.split(',').map(Number);A=i;S=SECS[si];heat();sel();act();drawTrend();$('#actTitle').scrollIntoView({behavior:'smooth',block:'start'})}});
$('#act').addEventListener('change',e=>{A=+e.target.value;heat();act();drawTrend()});$('#sec').addEventListener('change',e=>{S=e.target.value;heat();act()});
$('#fTema').innerHTML='<option value="">Todos</option>'+TEMAS.map((t,i)=>`<option value="${i}">${esc(t)}</option>`).join('');
['#fTema','#fPar'].forEach(s=>$(s).addEventListener('change',banco));$('#fQ').addEventListener('input',banco);
$('#teamWrap').addEventListener('click',e=>{const c=e.target.closest('[data-pi]');if(c)openPerfil(+c.dataset.pi)});$('#pdX').addEventListener('click',closePerfil);$('#pDlg').addEventListener('click',e=>{if(e.target.id==='pDlg')closePerfil()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closePerfil()});
$('#dlgDone').addEventListener('click',()=>{if(!curP)return;let H=hecho();const on=H.includes(curP.id);H=on?H.filter(x=>x!==curP.id):[...H,curP.id];store.set('opti.hecho',H);logEv(on?'desmarcar':'resolvi',curP.id);dDone();toast(on?'Quitaste la marca':'¡Bien! Se encendió en tu mapa');if(!$('#v-banco').hidden)banco();if(!$('#v-preparciales').hidden)prepR();if(!$('#v-inicio').hidden)mapa()});
$('#dlgX').addEventListener('click',closeP);$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')closeP()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeP()});
$('#fIn').addEventListener('submit',async e=>{e.preventDefault();const rol=$('#gRol').value,er=$('#gErr'),bt=$('#fIn button[type=submit]');
 if(rol==='est'){const c=$('#gId').value.trim();if(!/^\d{6,12}$/.test(c)){er.textContent='Escribe tu código de estudiante (solo números).';return}
  ses={rol:'est',codigo:c,nombre:$('#gName').value.trim().slice(0,40)};store.set('opti.ses',ses);$('#rCod').value=c;$('#gId').value='';er.textContent='';logEv('ingreso','');toast('Bienvenido');after();return}
 if(!$('#gId').value.trim()||!$('#gKey').value){er.textContent='Escribe tu usuario y tu clave.';return}
 if(!window.isSecureContext||!(window.crypto&&crypto.subtle)){er.textContent='Abriendo la versión segura de la página…';location.replace('https://'+location.host+location.pathname+'#ingresar');return}
 if(!LLAVE){er.textContent='Cargando la llave del equipo…';LLAVE=await cargarLlave();if(!LLAVE){er.textContent='No se pudo cargar la llave del equipo. Recarga la página.';return}}
 er.textContent='Verificando…';bt.disabled=true;
 const u=normTxt($('#gId').value),pw=$('#gKey').value,cands=[...new Set([pw,pw.trim(),normTxt(pw)])].filter(Boolean);
 const users=[...LLAVE.usuarios].sort((a,b)=>(b.u===u)-(a.u===u));let ok=null,uOk=null,soloImport=false,otro='';
 for(const ent of users){for(const c of cands){try{ok=await abrirLlave(ent.u,c);uOk=ent.u;break}catch(x){if(x&&x.claveOk){soloImport=true;uOk=ent.u;break}if(x&&x.name&&x.name!=='OperationError')otro=x.name}}if(ok||soloImport)break}
 bt.disabled=false;
 if((ok||soloImport)&&rol==='admin'&&!(O.ADMINS||[]).includes(uOk)){er.textContent='Este usuario es del equipo docente, pero no administra el sitio. En Rol, elige «Equipo docente».';profKey=null;PKRAW=null;return}
 if(ok||soloImport){profKey=ok;ses={rol,u:uOk};store.set('opti.ses',{rol});$('#gKey').value='';$('#gId').value='';er.textContent='';toast(soloImport?'Bienvenido, equipo (este navegador no abre el seguimiento cifrado)':'Bienvenido, equipo');after();return}
 er.textContent=otro?('Este navegador no pudo verificar la clave ('+otro+'). Prueba con Chrome actualizado.'):'Usuario o clave incorrectos. Usa «Mostrar» para revisar lo que escribiste.'});
$('#pShow').addEventListener('click',()=>{const k=$('#gKey'),v=k.type==='password';k.type=v?'text':'password';$('#pShow').textContent=v?'Ocultar':'Mostrar';$('#pShow').setAttribute('aria-pressed',v)});
$('#kUsers').addEventListener('click',e=>{const pw=e.target.closest('[data-kpw]');if(pw){kForm(pw.dataset.kpw);$('#c1').focus();if(!matchMedia('(min-width:861px)').matches)$('#kFT').scrollIntoView({behavior:'smooth',block:'start'});return}
 const d=e.target.closest('[data-kdel]');if(d){const u=d.dataset.kdel;if(!confirm('¿Quitar a '+u+' del equipo? Dejará de poder entrar cuando se publique el cambio.'))return;KDRAFT={...KDRAFT,usuarios:KDRAFT.usuarios.filter(x=>x.u!==u)};if(kSel===u)kSel=null;kOut('Quitaste a '+u+'.')}});
$('#kAdd').addEventListener('click',()=>{kForm(null);$('#cU').focus()});
$('#cMore').addEventListener('click',()=>{kForm(null)});
$('#fCfg').addEventListener('submit',async e=>{e.preventDefault();const u=normTxt($('#cU').value),a=$('#c1').value,b=$('#c2').value,er=$('#cErr');if(!u){er.textContent='Escribe el usuario.';return}if(a.length<8){er.textContent='Usa al menos 8 caracteres.';return}if(a!==b){er.textContent='Las dos claves no coinciden.';return}
 if(!kSel&&KDRAFT&&KDRAFT.usuarios.some(x=>x.u===u)){er.textContent='Ese usuario ya tiene acceso. Usa «Cambiar clave» en la lista.';return}
 er.textContent='Generando…';$('#cGo').disabled=true;
 try{const nuevo=!KDRAFT;if(KDRAFT&&PKRAW){const ent=await envolver(u,a,PKRAW);KDRAFT={...KDRAFT,usuarios:[...KDRAFT.usuarios.filter(x=>x.u!==u),ent]}}else if(!KDRAFT)KDRAFT=await crearLlave(u,a);else throw 0;
  er.textContent='';$('#c1').value=$('#c2').value='';const was=kSel;kSel=null;kOut(nuevo?'Creaste el primer usuario: '+u+'.':was?'Cambiaste la clave de '+u+'.':'Agregaste a '+u+'.')}
 catch(x){er.textContent='Este navegador no pudo generar la llave.'}
 $('#cGo').disabled=false});
$('#cCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#cJson').textContent);toast('Copiado')}catch(e){toast('Selecciona el texto y cópialo')}});
$('#cDl').addEventListener('click',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([$('#cJson').textContent],{type:'application/json'}));a.download='llave.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)});
$('#sgF').addEventListener('submit',e=>{e.preventDefault();const q=$('#sgQ').value.trim();const u=O.VISTA_EQUIPO;if(!u)return;window.open(u+(q?'#q='+encodeURIComponent(q):''),'_blank','noopener');$('#sgN').textContent='Abrimos la vista privada del equipo'+(q?' para buscar «'+q+'»':'')+'. Si no te abre, pídele a quien administra el sitio que te la comparta.'});
$('#resF').addEventListener('submit',async e=>{e.preventDefault();const b=$('#resBody');b.textContent='Buscando…';try{const r=await abrirResultado($('#rCod').value,$('#rKey').value);if(r){showRes(r);logEv('resultados','')}else b.innerHTML='<div class="pan">No hay resultados con ese código y esa clave. Revisa la clave de tu hoja; si entregaste hoy, vuelve después de la corrida de las 8:00 p. m.</div>'}catch(x){b.textContent='No se pudo abrir el resultado en este navegador.'}});
window.addEventListener('hashchange',route);

/* ---------- Arranque ---------- */
if(isTeam()){ses=null;store.del('opti.ses')} /* la clave del equipo se pide en cada visita */
if(ses&&ses.rol==='est'&&ses.codigo)$('#rCod').value=ses.codigo;
setRol('est');
$('#buzon').innerHTML=how();
home();team();reglamento();rumbo();agentes();calc();prepR();banco();setWho();route();
/* Datos que Holgura actualiza: se vuelven a leer solos, sin recargar la página */
let llaveVez=false;
function cargarDatos(){return Promise.all([getJSON('data/tablero.json'),getJSON('data/resultados.json'),llaveVez?Promise.resolve(null):getJSON('data/llave.json'),getJSON('data/semana.json'),getJSON('data/novedades.json'),getJSON('data/error_semana.json'),getJSON('data/agentes.json')]).then(([t,r,k,sm,nv,er,ag])=>{
 if(sm&&sm.semana)SEMANA=sm;if(nv&&nv.items)NOVS=nv;if(er&&er.titulo)ERRS=er;if(ag&&ag.agentes)AGJ=ag;
 if(t&&t.acts){T=t;A=Math.max(0,T.acts.map(a=>a.done).lastIndexOf(true));if(!$('#v-tablero').hidden)tablero()}
 if(r){RES=r.res||[];RES_META=r.meta||{}}
 $('#resMeta').textContent=RES_META.corrida?`Última corrida: ${RES_META.corrida} · ${RES_META.n} intentos calificados.${RES_META.demo?` Para probar: código ${RES_META.demo[0]}, clave ${RES_META.demo[1]}.`:''}`:'Aún no hay corridas.';
 if(!$('#v-inicio').hidden)home();if(!$('#v-agentes').hidden)bitacora();
 if(!llaveVez){llaveVez=true;if(k&&k.pub&&k.usuarios)LLAVE=k;llaveLista=true;$('#noKey').hidden=!!LLAVE||$('#gRol').value==='est';if(location.hash==='#configurar')route()}})}
cargarDatos();
/* Versión del sitio: si se publicó una nueva, se carga sola una vez (sin forzar recarga a mano) */
const fUpd=x=>{const m=/^(\d{4})-(\d\d)-(\d\d)(?:[ T](\d\d):(\d\d))?/.exec(x||'');if(!m)return'';let h=+m[4];const ap=h>=12?'p. m.':'a. m.';h=h%12||12;return`${+m[3]} de ${MESL[+m[2]-1]} de ${m[1]}${m[4]?`, ${h}:${m[5]} ${ap}`:''}`};
function nuevaVersion(v){location.replace(location.pathname+'?v='+encodeURIComponent(v)+location.hash)}
function verCheck(inicial){return getJSON('version.json?t='+Date.now()).then(j=>{if(!j)return;const u=fUpd(j.actualizado);if(u)$('#ftUpd').textContent='Sitio actualizado el '+u+'.';
 if(!j.v||j.v===VER)return;const k='opti.rl.'+j.v;let ya=false;try{ya=!!sessionStorage.getItem(k);sessionStorage.setItem(k,'1')}catch(e){}
 if(inicial&&!ya){nuevaVersion(j.v);return}
 if(!$('#nvb')){document.body.insertAdjacentHTML('beforeend',`<div class="nvb" id="nvb" role="status"><span>Hay una versión nueva del sitio.</span><button type="button" class="btn sm gold" id="nvbGo">Actualizar</button></div>`);$('#nvbGo').onclick=()=>nuevaVersion(j.v)}})}
verCheck(true);
let ultVista=Date.now();
setInterval(()=>{if(document.visibilityState==='visible'){verCheck(false);cargarDatos()}},5*60*1000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Date.now()-ultVista>60*1000){ultVista=Date.now();verCheck(false);cargarDatos()}});
}
