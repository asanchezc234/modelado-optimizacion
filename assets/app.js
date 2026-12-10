{
if(location.protocol==='http:'&&/github\.io$/.test(location.hostname))location.replace('https:'+location.href.slice(5));
const O=window.OPTI,P=O.P,TEMAS=O.TEMAS;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f2=x=>x==null||isNaN(x)?'—':(+x).toFixed(2).replace('.',',');
const n1=x=>String(x).replace('.',',');
const mean=a=>a&&a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const med=a=>{if(!a.length)return null;const b=[...a].sort((x,y)=>x-y),m=b.length>>1;return b.length%2?b[m]:(b[m-1]+b[m])/2};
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
let ses=store.get('opti.ses');let profKey=null,LLAVE=null,llaveLista=false,RES=[],RES_META={};
const isTeam=()=>!!ses&&(ses.rol==='prof'||ses.rol==='admin');
const ROL={est:'Estudiante',prof:'Equipo docente',admin:'Administrador'};
const ICO_U='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.6-3.8 3.4-6 7-6s6.4 2.2 7 6"/></svg>';
function grpH(id,t,items){return`<div class="grp"><button type="button" class="gb" id="gb${id}" aria-expanded="false" aria-controls="gm${id}">${t}</button><div class="gm" id="gm${id}">${items.map(([h,b,sm])=>`<a href="#${h}"><b>${b}</b><small>${sm}</small></a>`).join('')}</div></div>`}
const GEN=[['objetivo','El objetivo','Para qué hacemos esto'],['integrantes','Integrantes','Profesores, asistentes y doble monitor'],['reglamento','Reglamento','Evaluación, reglas e IA'],['calendario','Calendario','Semanas, entregas y exámenes']];
function navItems(){const r=ses&&ses.rol;
 if(!r)return'<a href="#inicio">Inicio</a>';
 if(r==='est')return'<a href="#inicio">Inicio</a>'+grpH(1,'Generalidades del curso',GEN)+'<a href="#preparciales">Preparciales</a><a href="#banco">Banco de problemas</a><a href="#resultados">Resultados</a>';
 return'<a href="#inicio">Inicio</a>'+grpH(1,'Generalidades del curso',GEN)+grpH(2,'Acompañamiento',[['tablero','Tablero','Cómo va el semestre'],['resultados','Resultados','Calculadora y retroalimentación'],['seguimiento','Seguimiento','Intentos por estudiante']])+grpH(3,'Banco de problemas',[['preparciales','Preparciales','Parciales anteriores y simulacros'],['banco','Banco de problemas','Problemas por tema, con criterios']])+'<a href="#agentes">Agentes</a>'}
function setWho(){const r=ses&&ses.rol;
 document.body.classList.remove('r-none','r-est','r-prof','r-admin');document.body.classList.add('r-'+(r||'none'));document.body.classList.toggle('r-team',isTeam());
 $('#menu').innerHTML=navItems()+'<span class="who" id="who"></span>';const w=$('#who');
 if(!r){w.innerHTML=`<a class="btn-in" href="#entrar">${ICO_U}<span>Ingresar</span></a>`}
 else{w.innerHTML=(r==='est'?`<span class="acct"><i>${ses.nombre?esc(iniN(ses.nombre)):ICO_U}</i><span><b>${esc(ses.nombre||'Estudiante')}</b><small>Código ${esc(ses.codigo||'')}</small></span></span>`:`<a class="acct prof" href="#equipo"><i>${ICO_U}</i><span><b>${ROL[r]}</b><small>Panel del equipo</small></span></a>`)+'<button class="out" id="out">Salir</button>';
  $('#out').onclick=()=>{ses=null;profKey=null;PKRAW=null;EQ=null;store.del('opti.ses');setWho();location.hash='#inicio';route()}}
 $('#heroActs').innerHTML=!r?'<a class="btn gold" href="#entrar">Elegir cómo entrar</a>':r==='est'?'<a class="btn gold" href="#preparciales">Practicar para el parcial</a><a class="btn ghost" href="#objetivo">Ver el objetivo</a>':'<a class="btn gold" href="#equipo">Ir al panel del equipo</a><a class="btn ghost" href="#objetivo">Ver el objetivo</a>';
 const L=a=>a.map(([h,t])=>`<a href="${h}">${t}</a>`).join('');
 $('#ft2').innerHTML=r?'<b>Generalidades del curso</b>'+L(GEN.map(g=>['#'+g[0],g[1]]))+'<a href="assets/programa-IIND2501-2026-20.pdf" download>Programa del curso</a>':'<b>Ingreso</b><a href="#entrar">Elegir cómo entrar</a><a href="https://bloqueneon.uniandes.edu.co/" target="_blank" rel="noopener">Bloque Neón</a>';
 $('#ft3').innerHTML=!r?'':r==='est'?'<b>Estudiante</b>'+L([['#preparciales','Preparciales'],['#banco','Banco de problemas'],['#resultados','Resultados']]):'<b>Equipo docente</b>'+L([['#equipo','Panel del equipo'],['#tablero','Tablero'],['#seguimiento','Seguimiento'],['#preparciales','Preparciales'],['#banco','Banco de problemas'],['#agentes','Agentes']]);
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
function pcard(p,btn){return`<article class="nc"><div class="im"><img src="${foto(p)}" alt="" loading="lazy" onerror="this.remove()"></div><div class="bd"><span class="meta">${esc(TEMAS[p.tema])}<i>·</i><span style="white-space:nowrap">Parcial ${p.par}</span></span><h3>${esc(p.t)}</h3><p>${esc(resumen(p).slice(0,150))}…</p><div class="cf"><button class="ob" data-try="${p.id}">${btn||'Ver enunciado'}</button><span class="note">${n1(tot(p).toFixed(1))} puntos · ${p.crit.length} criterios</span></div></div></article>`}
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
 $('#newsHome').innerHTML=[nw('news-preparciales','Ya puedes practicar con los preparciales 1 y 2','href="#preparciales"'),
  nw('news-heladeria','Heladería Polar: planea seis meses de inventario','data-try="b03"'),
  nw('news-reparto','Una ruta de reparto que mejora con búsqueda local','data-try="b10"'),
  nw('news-tablero','Así va el semestre, semana a semana','href="#tablero"')].join('');
 $('#projHome').innerHTML=projCards();
 const sp=semKeys().slice(-1)[0],C=O.CIFRAS||{};
 $('#statsHome').innerHTML=[[O.PREP.length,'preparciales'],[P.length,'problemas en el banco'],[C.estudiantes||0,'estudiantes en '+(C.semEst||'')],[(O.EQUIPO[sp]||[]).filter(p=>p.g==='prof'&&!p.ph).length,'profesores en '+sp]].map(([n,l])=>`<div><b data-to="${n}">${n}</b><span>${esc(l)}</span></div>`).join('');
 cuenta();reveal()}
/* Contadores que suben al aparecer */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ioC='IntersectionObserver' in window&&!calm?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ioC.unobserve(e.target);const el=e.target,to=+el.dataset.to,t0=performance.now(),dur=1700;
 const step=t=>{const k=Math.min(1,(t-t0)/dur);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6}):null;
function cuenta(){if(!ioC)return;$$('[data-to]').forEach(el=>{el.textContent='0';ioC.observe(el)})}

/* ---------- Integrantes ---------- */
let sem=semKeys().slice(-1)[0];
const GRP=[[['prof'],'Profesores','teal'],[['asis','mon'],'Asistentes graduados y doble monitor','white']];
const iniN=n=>n.split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('');
const icoMail='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const full=p=>{if(p&&p.ref&&!p.cv){const o=(O.EQUIPO[p.ref[0]]||[]).find(x=>x.n===p.ref[1]);if(o)return{...p,cv:o.cv,t:p.t||o.t}}return p};
function team(){const ks=semKeys();$('#semSeg').innerHTML=[...ks].reverse().map(k=>`<button aria-pressed="${k===sem}" data-sem="${k}"><b>${esc(k)}</b>${(O.SEMLBL||{})[k]?`<small>${esc(O.SEMLBL[k])}</small>`:''}</button>`).join('');$('#semW').hidden=ks.length<2;
 const L=O.EQUIPO[sem];
 const card=(p,i)=>{if(p.ph)return`<div class="mc ph0" role="img" aria-label="${esc(p.r)}: por confirmar"><span class="ph"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></span><span class="ov"><b class="nm">Por confirmar</b><span class="rl">${esc(p.r)}</span></span></div>`;
  const ln=p.g==='prof'?p.mag:p.cs,tx=p.g==='prof'?p.ar:p.d;
  return`<button type="button" class="mc" data-pi="${i}" style="--c:${esc(p.c)}" aria-label="${esc(p.n+', '+p.r+'. Ver más')}"><span class="ph">${p.f?`<img src="${esc(p.f)}" alt="" loading="lazy" onerror="this.remove()">`:''}<span class="ini">${esc(iniN(p.n))}</span></span><span class="ov"><b class="nm">${esc(p.n)}</b><span class="rl">${esc(p.r)}</span><span class="mx"><span>${ln?`<span class="mg">${esc(ln)}</span>`:''}${tx?`<span class="ds">${esc(tx)}</span>`:''}${p.e?`<span class="em">${icoMail}${esc(p.e)}</span>`:''}<span class="vm">Ver más</span></span></span></span></button>`};
 $('#teamWrap').innerHTML=GRP.map(([gs,t,cl])=>{const ps=L.map((p,i)=>[p,i]).filter(([p])=>gs.includes(p.g));if(!ps.length)return'';return`<section class="band ${cl} tg"><div class="in"><h2 class="h2">${t}</h2><div class="mcg">${ps.map(([p,i])=>card(p,i)).join('')}</div></div></section>`}).join('');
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
let rtSel=0,hot=[];
function rtab(){$('#rtabs').innerHTML=RT.map(([id,t,ic],i)=>`<button type="button" role="tab" aria-selected="${i===rtSel}" data-rt="${i}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg>${t}</button>`).join('');
 const id=RT[rtSel][0];const items=[...regla(id).l];if(id==='sustentaciones'){const ex=regla('entrenamientos').l.find(x=>/sustentar/.test(x));if(ex)items.push(ex)}
 let w='';
 if(id==='examenes'){const E=O.EJ;w=`<div class="play"><h3>Así se califica la parte abierta</h3><p class="lead">Se califica restricción por restricción. Esta tiene dos errores típicos: tócalos para verlos.</p><div class="fx"><small>${esc(E.t)}</small><span>${E.fx}</span><button type="button" class="hot" data-hot="0" aria-expanded="${hot.includes(0)}">¿para qué j?</button></div><div class="fx" style="margin-top:10px"><span>${E.par}</span><button type="button" class="hot" data-hot="1" aria-expanded="${hot.includes(1)}">¿en qué unidades?</button></div>${hot.map(k=>`<p class="why">${E.e[k]}</p>`).join('')}${hot.length===2?`<p class="note" style="margin:14px 0 0">Bien escrita: ∑<sub>i∈I</sub> x<sub>ij</sub> ≤ Q<sub>j</sub> ∀ j ∈ J, con Q<sub>j</sub> en unidades de producto por semana.</p>`:''}</div>`}
 if(id==='entrenamientos')w=`<div class="play"><h3>¿Y si entrego tarde?</h3><p class="lead">Mueve la barra para ver sobre cuánto se califica tu entrega.</p><div class="sl"><input type="range" id="late" min="0" max="240" step="10" value="0" aria-label="Minutos de retraso"><div class="slv"><span>A tiempo</span><span>1 h</span><span>2 h</span><span>3 h</span><span>4 h</span></div></div><div class="slr" id="lateR"></div></div>`;
 if(id==='sustentaciones')w=`<div class="play"><h3>¿A quién le toca sustentar?</h3><p class="lead">En pareja, cualquiera de los dos puede ser llamado, y esa nota reemplaza la del grupo.</p><div class="duo"><span id="dA">A</span><em>o</em><span id="dB">B</span></div><div class="dres" id="dRes" aria-live="polite">Toca «Sortear» y mira qué pasa.</div><p style="text-align:center;margin:8px 0 0"><button type="button" class="ob" id="dGo">Sortear</button></p></div>`;
 $('#rpanel').innerHTML=`<ol class="rl2">${items.map((x,i)=>`<li data-n="${i+1}">${esc(x)}</li>`).join('')}</ol>${w}`;
 $('#rpanel').style.animation='none';void $('#rpanel').offsetWidth;$('#rpanel').style.animation='';
 if(id==='entrenamientos')late()}
function late(){const v=+$('#late').value,r=$('#lateR');const h=v>=60?`${Math.floor(v/60)} h${v%60?' '+(v%60)+' min':''}`:`${v} min`;
 if(!v){r.className='slr';r.innerHTML='<b>Sobre 5,0</b><span>Entrega a tiempo: se califica sobre la nota completa.</span>'}
 else if(v<=120){r.className='slr mid';r.innerHTML=`<b>Sobre 4,0</b><span>${h} de retraso: la nota máxima baja a 4,0.</span>`}
 else{r.className='slr no';r.innerHTML=`<b>No se recibe</b><span>${h} de retraso: después de dos horas la entrega ya no se recibe.</span>`}}
function sorteo(){const a=$('#dA'),b=$('#dB'),r=$('#dRes'),bt=$('#dGo');bt.disabled=true;let n=0;const fin=9+Math.floor(Math.random()*2);
 const t=setInterval(()=>{const on=n%2===0;a.classList.toggle('on',on);b.classList.toggle('on',!on);n++;if(n>fin){clearInterval(t);bt.disabled=false;r.innerHTML=`Le tocó a <b>${n%2?'A':'B'}</b>. Por eso los dos deben poder explicar todo el entrenamiento.`}},calm?0:140)}
let iaI=0,iaR=[],iaA=null;
function ia(){const Q=O.IAQ,g=$('#iag');const prog=`<div class="iap">${Q.map((q,i)=>`<i class="${iaR[i]===true?'ok':iaR[i]===false?'bad':i===iaI?'cur':''}"></i>`).join('')}</div>`;
 if(iaI>=Q.length){const k=iaR.filter(Boolean).length;g.innerHTML=`<div class="iacard iafin"><span class="q">Resultado</span><b>${k} de ${Q.length}</b><p class="s">${k===Q.length?'Perfecto: conoces las reglas de IA del curso.':'Repasa las explicaciones: la regla es declarar la herramienta y el prompt, y poder sustentar lo que entregas.'}</p><button type="button" class="ob" id="iaRe">Volver a jugar</button></div>${prog}`;return}
 const q=Q[iaI];g.innerHTML=`<div class="iacard"><span class="q">Situación ${iaI+1} de ${Q.length}</span><p class="s">${esc(q[0])}</p>${iaA===null?`<div class="iab"><button type="button" class="si" data-ia="1">Se vale</button><button type="button" class="no" data-ia="0">No se vale</button></div>`:`<div class="iar ${iaA===q[1]?'ok':'bad'}"><b>${iaA===q[1]?'¡Correcto!':'No exactamente.'}</b>${esc(q[2])}</div><p style="margin:20px 0 0"><button type="button" class="btn" id="iaN">${iaI+1<Q.length?'Siguiente situación':'Ver resultado'}</button></p>`}</div>${prog}`}
function reglamento(){pie();linea();rtab();ia();
 $('#facts').innerHTML=[['3,00','nota mínima para aprobar el curso'],['1,50 a 5,00','escala de la nota final, con dos decimales'],['Sobre 4,0','si entregas hasta 2 horas tarde; después ya no se recibe']].map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
 const G=O.PROGRAMA||{};if(G.pdf){$('#dlProg').href=G.pdf;$('#dlNote').textContent=`Programa ${G.sem} · PDF · ${G.kb} KB`}
 const mailL=t=>esc(t).replace(/([\w.]+@[\w.]+\.\w+)/,'<a href="mailto:$1">$1</a>');
 $('#att').innerHTML=(O.ATENCION||[]).map(([t,d,ic,n,u])=>n?`<div class="pz"><b class="pzn">${esc(n)}<small>${esc(u)}</small></b><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></div>`:`<div class="ac"><i>${icS(ICA[ic]||ICA.doc)}</i><h3>${esc(t)}</h3><p>${mailL(d)}</p></div>`).join('');reveal()}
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
 $('#tLead').textContent=T.ejemplo?'Datos de ejemplo hasta la primera corrida del jueves. Simón Plex califica con las rúbricas del curso y cada asistente publica las notas en Bloque Neón.':'Calificación semanal con las rúbricas del curso, revisada por el equipo.';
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
  $('#prepBody').innerHTML=`<h2 class="h2">Preparcial ${x.n}</h2><p class="sub">${esc(x.temas)}</p><div class="slots">${x.slots.map((s,i)=>`<div class="slot"><img src="assets/fotos/${im[i%2]}.webp" alt="" loading="lazy"><div><h3>${esc(s)}</h3><p>Enunciado y criterios de calificación en preparación.</p></div></div>`).join('')}</div><h3 class="simh">Simulacro de práctica</h3><p>${x.sim.length} problemas · 90 minutos sugeridos</p><div class="news">${x.sim.map(id=>pcard(byId(id))).join('')}</div>`;setTimeout(reveal,0)}
function banco(){const t=$('#fTema').value,pa=$('#fPar').value,q=$('#fQ').value.toLowerCase().trim();const l=P.filter(p=>(t===''||p.tema==t)&&(pa===''||p.par==pa)&&(!q||(p.t+' '+p.en).toLowerCase().includes(q)));
 setTimeout(reveal,0);$('#bCount').textContent=`${l.length} de ${P.length} problemas`;$('#bancoList').innerHTML=l.length?l.map(p=>pcard(p)).join(''):'<p class="note">Ningún problema con esos filtros.</p>'}
function openP(id){curP=byId(id);$('#dlgT').textContent=curP.t;$('#dlgEn').innerHTML=curP.en;
 $('#dlgCr').innerHTML=`<b>Cómo se califica (${n1(tot(curP).toFixed(1))} puntos)</b><ul>${curP.crit.map(c=>`<li>${esc(c[0])}: ${n1(c[1])}</li>`).join('')}</ul>`;
 $('#dlgHow').innerHTML=`Para entregar: escribe «${esc(curP.t)}», tu código y tu clave en la primera hoja y súbelo ${how()}. La solución aparece en Resultados cuando se califique tu intento.`;
 $('#dlg').hidden=false;tStart=Date.now();clearInterval(tInt);$('#dlgTimer').textContent='Cronómetro iniciado.';tInt=setInterval(()=>{$('#dlgTimer').textContent=`Llevas ${Math.floor((Date.now()-tStart)/60000)} min en este problema.`},15000);logEv('abrir',id);$('#dlgX').focus()}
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
async function seguimiento(){const b=$('#segBody');if(!profKey){b.innerHTML='<div class="pan">Ingresa con la clave del equipo.</div>';return}
 if(!EQ){const env=await getJSON('data/equipo.json');if(!env||!env.ct){b.innerHTML='<div class="pan"><h3>Aún no hay datos de seguimiento</h3><p class="lead">La primera corrida nocturna los genera a partir del buzón «Preparciales» de Bloque Neón, cifrados con la llave del equipo.</p></div>';return}
  try{EQ=await abrirSobre(env)}catch(e){b.innerHTML='<div class="pan">No se pudo abrir el archivo de seguimiento con esta clave.</div>';return}}
 const L=EQ.esfuerzo||[],act=L.filter(x=>x.intentos>0);
 b.innerHTML=`<div class="kpis"><div class="kp"><b>${act.length}</b><span>estudiantes con intentos</span><em>de ${L.length} inscritos</em></div><div class="kp"><b>${L.reduce((a,x)=>a+x.intentos,0)}</b><span>intentos en total</span></div><div class="kp"><b>${f2(mean(act.map(x=>x.prom)))}</b><span>nota media de práctica</span></div><div class="kp"><b>${esc(fF(EQ.generado)[0])}</b><span>última corrida</span><em>${esc(fF(EQ.generado)[1])}</em></div></div>
 <div class="pan" style="margin-top:24px"><div class="tools"><label style="flex:1 1 220px">Buscar código o sección<input id="segQ" type="search"></label></div><div class="scroll"><table id="segT"></table></div></div>`;
 const draw=()=>{const q=($('#segQ').value||'').toLowerCase();$('#segT').innerHTML=`<thead><tr><th>Código</th><th>Sección</th><th>Intentos</th><th>Promedio</th><th>Último intento</th></tr></thead><tbody>${L.filter(x=>!q||(x.codigo+' '+x.seccion).toLowerCase().includes(q)).sort((a,b)=>b.intentos-a.intentos).map(x=>`<tr><td>${esc(x.codigo)}</td><td>${esc(x.seccion)}</td><td class="num">${x.intentos}</td><td class="num">${f2(x.prom)}</td><td>${esc(x.ultimo||'—')}</td></tr>`).join('')||`<tr><td colspan="5" class="empty">${q?'Ningún estudiante coincide con la búsqueda.':'Todavía no hay intentos de preparciales. Julián los tomará cada noche del buzón de Bloque Neón.'}</td></tr>`}</tbody>`};
 $('#segQ').addEventListener('input',draw);draw();
 const Q=EQ.cuestionarios||[];b.insertAdjacentHTML('beforeend',`<div class="pan" style="margin-top:24px"><h3>Cuestionarios personalizados</h3><p class="lead">Uno por estudiante, sobre su propio proyecto o laboratorio. Los crea Dualberto en Bloque Neón, ocultos y con acceso especial solo para ese estudiante.</p>${Q.length?`<div class="scroll"><table><thead><tr><th>Actividad</th><th>Sección</th><th>Estudiante</th><th>Preguntas</th><th>Estado en Bloque Neón</th></tr></thead><tbody>${Q.map(x=>`<tr><td>${esc(x.actividad)}</td><td>${esc(x.seccion)}</td><td>${esc(x.estudiante)}</td><td class="num">${esc(x.preguntas)}</td><td><span class="sdot${x.visible?' ok':''}">${esc(x.estado)}</span></td></tr>`).join('')}</tbody></table></div>`:'<p class="note">Aún no hay cuestionarios creados.</p>'}<p class="note" style="margin-top:12px">Para crear los de una actividad, pídele a Dualberto, el agente del curso: «crea los cuestionarios personalizados de [actividad] para las secciones [n]».</p></div>`);
 $('#cfgLink').hidden=false}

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
 simon:{n:'Simón Plex',piel:'#F2C8A2',sombra:'#D9A57C',pelo:'#1E1A1D',fondo:'#00A79D',ropa:'#0E2A47',
  deco:'<path d="M18 120l26-30 22 18 28-40 22 26 30-22" stroke="#ffffff55" stroke-width="2.5" fill="none"/><circle cx="66" cy="108" r="3" fill="#ffffff80"/><circle cx="94" cy="68" r="3" fill="#ffffff80"/>',
  cuello:'<path d="M66 121l14 10 14-10" stroke="#fff" stroke-width="4" fill="none"/>',
  pelo2:'<g fill="#1E1A1D"><circle cx="54" cy="56" r="11"/><circle cx="64" cy="44" r="12"/><circle cx="80" cy="40" r="13"/><circle cx="96" cy="44" r="12"/><circle cx="106" cy="56" r="11"/><circle cx="110" cy="68" r="7"/><circle cx="50" cy="68" r="7"/></g><path d="M48 84c2 22 14 34 32 34s30-12 32-34c-4 10-10 15-14 15-6-6-30-6-36 0-4 0-10-5-14-15Z" fill="#1E1A1D"/>',
  boca:'<path d="M71 99q9 7 18 0" stroke="#F2C8A2" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
  frente:'<path d="M42 82c-4-34 14-54 38-54s42 20 38 54" stroke="#F2A900" stroke-width="5" fill="none"/><rect x="36" y="74" width="12" height="18" rx="5" fill="#F2A900"/><path d="M42 92q4 14 20 12" stroke="#F2A900" stroke-width="3" fill="none"/><circle cx="64" cy="104" r="3.5" fill="#F2A900"/>'},
 dualberto:{n:'Dualberto',piel:'#D99A6C',sombra:'#BC7D50',pelo:'#C9CDD2',fondo:'#F2A900',ropa:'#16395E',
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
 ana:{n:'Ana Lisis',piel:'#EDB991',sombra:'#CF9A70',pelo:'#5A2E1F',fondo:'#D9705E',ropa:'#0E2A47',
  deco:'<g fill="#ffffff59"><rect x="110" y="24" width="44" height="6" rx="3"/><rect x="116" y="34" width="32" height="6" rx="3"/><rect x="121" y="44" width="22" height="6" rx="3"/><rect x="126" y="54" width="12" height="6" rx="3"/></g><path d="M132 18v46" stroke="#ffffffa6" stroke-width="2"/><text x="127" y="104" font-family="Georgia,serif" font-size="24" fill="#ffffff80">Δ</text>',
  cuello:'<path d="M64 121l16 12 16-12" stroke="#00A79D" stroke-width="4" fill="none" stroke-linejoin="round"/>',
  atras:'<path d="M38 82c0-30 18-50 42-50s42 20 42 50v24c0 8-6 12-12 12H50c-6 0-12-4-12-12Z" fill="#5A2E1F"/>',
  pelo2:'<path d="M44 88C40 54 56 34 80 34s40 20 36 54c-3-12-6-20-10-26-10 2-42 2-52 0-4 6-7 14-10 26Z" fill="#5A2E1F"/><path d="M40 74c4-3 10-3 14 1v35c-5 3-11 2-14-2ZM120 74c-4-3-10-3-14 1v35c5 3 11 2 14-2Z" fill="#5A2E1F"/><path d="M66 42q14-6 30 0" stroke="#7A4430" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>',
  frente:'<path d="M57 52l-16-14" stroke="#F2A900" stroke-width="4.5" stroke-linecap="round"/><path d="M41 38l-3-3" stroke="#3A2A20" stroke-width="4.5" stroke-linecap="round"/>'}};

const AGR=[['<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>','Nada visible sin una persona','Notas, comentarios y cuestionarios quedan ocultos hasta que alguien del equipo los revisa y los publica. La única excepción es la devolución de los preparciales, que Julián publica en el buzón.'],
 ['<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>','Las rúbricas del curso','Califican con los mismos criterios del equipo docente, y cada comentario dice en qué criterio se perdieron los puntos.'],
 ['<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>','Datos protegidos','Este sitio solo muestra promedios. Lo individual se abre con el código y la clave de cada estudiante, o con la clave del equipo.'],
 ['<path d="M3.5 18a8.5 8.5 0 1 1 17 0"/><path d="M12 18l4.5-6"/><path d="M3 18h18"/>','Cuentan sus tokens','Cada corrida queda registrada con los tokens estimados que gastó, y Ana Lisis los suma en el resumen de cada lunes.'],
 ['<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/><path d="m15 17 2 2 4-4"/>','El equipo tiene la última palabra','Cualquier nota se puede revisar y corregir, antes y después de publicarla.']];
const GH='https://github.com/asanchezc234/modelado-optimizacion/tree/main/';
function carpeta(a){const c=a.carpeta;const ico='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>';
 return c?`<div class="agf"><span class="agfi">${ico}</span><div><b>Carpeta de ${esc(a.n)}</b><small>${esc(c.desc||'Instrucciones, horario y scripts del agente.')}</small></div><div class="agfa"><a class="btn line sm" href="${GH}${c.ver}" target="_blank" rel="noopener">Abrir carpeta</a><a class="btn sm" href="${c.zip}" download>Descargar (.zip)</a></div></div>`:`<div class="agf off"><span class="agfi">${ico}</span><div><b>Carpeta de ${esc(a.n)}</b><small>En preparación: aquí vas a poder abrir sus instrucciones y descargar su carpeta.</small></div></div>`}
function agentes(){const G=O.AGENTES||[];
 $('#agFaces').innerHTML=G.map((a,i)=>`<span class="af af${i}">${cara(AG_CARAS[a.k],'h'+i)}<b>${esc(a.n)}</b></span>`).join('');
 $('#agList').innerHTML=G.map((a,i)=>`<article class="agc" id="ag-${a.k}"><div class="agv">${cara(AG_CARAS[a.k],'l'+i)}</div><div class="agb"><span class="ags ${a.est}">${esc(a.estT)}</span><h2>${esc(a.n)}</h2><p class="agrl">${esc(a.rol)}</p><p class="agn">${esc(a.nom)}</p><dl><div><dt>Cuándo</dt><dd>${esc(a.cuando)}</dd></div><div><dt>Qué lee</dt><dd>${esc(a.lee)}</dd></div><div><dt>Qué deja</dt><dd>${esc(a.deja)}</dd></div><div><dt>Tokens</dt><dd>${esc(a.tok||'Cuenta los tokens que gasta en cada corrida.')}</dd></div></dl><p class="agd">${esc(a.det)}</p>${carpeta(a)}</div></article>`).join('');
 $('#agRules').innerHTML=AGR.map(([ic,t,d])=>`<div><i>${icS(ic)}</i><h3>${t}</h3><p>${d}</p></div>`).join('')}
async function equipo(){
 const lk=[['#seguimiento','Seguimiento de estudiantes','Intentos de preparciales y cuestionarios personalizados por estudiante.','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],
  ['#tablero','Tablero del semestre','Promedios por semana y por sección, con la vista del equipo.','<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>'],
  ['#agentes','Agentes del curso','Qué hace cada agente y en qué estado está.','<circle cx="12" cy="9" r="5"/><path d="M5 21c.8-3.6 3.6-6 7-6s6.2 2.4 7 6"/><path d="M10 9h.01M14 9h.01"/>'],
  ['https://bloqueneon.uniandes.edu.co/','Bloque Neón','Libro de calificaciones, buzones y cuestionarios del curso.','<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/>',1]];
 if(ses&&ses.rol==='admin')lk.splice(3,0,['#configurar','Claves del equipo','Agregar un integrante o cambiar la clave de acceso.','<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>']);
 $('#eqLinks').classList.toggle('five',lk.length>4);$('#eqLinks').innerHTML=lk.map(([h,t,d,ic,ext])=>`<a class="eql" href="${h}"${ext?' target="_blank" rel="noopener"':''}><i>${icS(ic)}</i><b>${t}</b><span>${d}</span></a>`).join('');
 $('#eqAg').innerHTML=(O.AGENTES||[]).map((a,i)=>`<a class="eqm" href="#agentes"><span class="fc">${cara(AG_CARAS[a.k],'e'+i)}</span><span class="tx"><b>${esc(a.n)}</b><small>${esc(a.rol)}</small></span><span class="ags ${a.est}">${esc(a.estT)}</span></a>`).join('');
 const pe=$('#eqPend');pe.innerHTML='<p class="note">Cargando…</p>';let Q=[];
 try{if(!EQ&&profKey){const env=await getJSON('data/equipo.json');if(env&&env.ct)EQ=await abrirSobre(env)}Q=(EQ&&EQ.cuestionarios)||[]}catch(e){}
 const pd=Q.filter(x=>!x.visible);
 pe.innerHTML=pd.length?`<ul class="eqp">${pd.map(x=>`<li><b>${esc(x.actividad)} · ${esc(x.seccion)}</b><span>Cuestionarios personalizados: ${esc(x.estudiante)}. ${esc(x.estado)}. Se activan en Cuestionarios de Bloque Neón cuando el equipo decida abrirlos.</span></li>`).join('')}</ul>`:'<p class="note">No hay nada pendiente por publicar.</p>'}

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

/* ---------- Elegir rol ---------- */
let pickRol='';
function pick(r){pickRol=r;const R=$('#rols');R.dataset.sel=r;$$('.rol').forEach(c=>{const on=c.dataset.rol===r;c.classList.toggle('on',on);c.querySelector('.rbtn').hidden=on});
 $('#fEst').hidden=r!=='est';const fp=$('#fProf');
 if(r==='prof'||r==='admin'){$(`.rol[data-rol="${r}"] .rslot`).appendChild(fp);fp.hidden=false;$('#noKey').hidden=!!LLAVE;$('#pErr').textContent='';setTimeout(()=>$('#pUser').focus(),60)}else{fp.hidden=true;$('#rols').after(fp)}
 if(r==='est')setTimeout(()=>$('#eCod').focus(),60)}

/* ---------- Navegación ---------- */
const VIEWS=['inicio','objetivo','integrantes','reglamento','calendario','agentes','configurar','tablero','preparciales','banco','resultados','seguimiento','equipo'];
let pending=null;
function route(){let v=(location.hash||'#inicio').slice(1),toEntrar=false;
 if(v==='ingresar'||v==='entrar'){v='inicio';toEntrar=true}
 if(!VIEWS.includes(v))v='inicio';
 let sec=document.getElementById('v-'+v);
 if(!ses&&(sec.hasAttribute('data-auth')||sec.hasAttribute('data-team')||sec.hasAttribute('data-prof'))){pending=v;v='inicio';toEntrar=true}
 else if(ses&&!isTeam()&&(sec.hasAttribute('data-team')||sec.hasAttribute('data-prof'))){toast('Esa sección es solo para el equipo docente');v='inicio'}
 else if(sec.hasAttribute('data-prof')&&!profKey){ses=null;store.del('opti.ses');setWho();pending=v;v='inicio';toEntrar=true}
 if(v==='configurar'&&!(llaveLista&&!LLAVE)&&!(PKRAW&&ses&&ses.rol==='admin')){if(!ses){pending='configurar';toEntrar=true}else toast('Las claves del sitio son solo para el administrador');v='inicio'}
 sec=document.getElementById('v-'+v);
 $$('.view').forEach(s=>s.hidden=s.id!=='v-'+v);markNav();
 $('#menu').classList.remove('open');$('#burg').setAttribute('aria-expanded','false');grpClose();
 $('#rolMsg').textContent=pending?'Para ver esa sección, primero elige cómo entrar.':'Elige tu rol y te mostramos lo que necesitas.';
 if(toEntrar&&!ses){if(pending==='seguimiento'||pending==='equipo'||pending==='tablero'||pending==='agentes')pick('prof');else if(pending==='configurar')pick('admin');requestAnimationFrame(()=>$('#entrar').scrollIntoView({behavior:'auto',block:'start'}))}else window.scrollTo(0,0);
 if(v==='configurar'){$('#fCfg').hidden=false;$('#cOut').hidden=true;$('#cMode').textContent=PKRAW?'Agrega un integrante del equipo o cambia tu clave. Al terminar, el bloque reemplaza a data/llave.json.':'Crea el primer usuario del equipo.'}
 if(v==='tablero')tablero();if(v==='resultados'){myLog();calcOut()}if(v==='seguimiento')seguimiento();if(v==='equipo')equipo();if(v==='calendario')calendario();reveal();
 if(!toEntrar&&location.hash.slice(1)!==v&&history.replaceState)history.replaceState(null,'','#'+v);
 if(ses&&ses.rol==='est'&&sec.hasAttribute('data-auth'))logEv('ver',v)}
function after(){setWho();pick('');const go=pending||(isTeam()?'equipo':'inicio');pending=null;if(location.hash==='#'+go)route();else location.hash='#'+go}

/* ---------- Eventos ---------- */
$('#burg').addEventListener('click',()=>{const o=$('#menu').classList.toggle('open');$('#burg').setAttribute('aria-expanded',o)});
function grpClose(){$$('.grp').forEach(x=>{x.classList.remove('open');x.querySelector('.gb').setAttribute('aria-expanded','false')})}
document.addEventListener('click',e=>{const b=e.target.closest('.gb');if(b){const g=b.parentElement,o=!g.classList.contains('open');grpClose();g.classList.toggle('open',o);b.setAttribute('aria-expanded',o);return}if(!e.target.closest('.grp'))grpClose();
 const pk=e.target.closest('[data-pick]');if(pk){pick(pk.dataset.pick);if(!pk.dataset.pick)$('#entrar').scrollIntoView({block:'start'})}});
$('#calIcs').addEventListener('click',ics);document.addEventListener('keydown',e=>{if(e.key==='Escape')grpClose()});
$('#v-reglamento').addEventListener('click',e=>{const ev=e.target.closest('[data-ev]');if(ev){const i=+ev.dataset.ev;evSel=evSel===i?-1:i;pie();return}
 const tl=e.target.closest('[data-tl]');if(tl){tlSel=+tl.dataset.tl;linea();return}
 const rt=e.target.closest('[data-rt]');if(rt){rtSel=+rt.dataset.rt;rtab();return}
 const h=e.target.closest('[data-hot]');if(h){const k=+h.dataset.hot;if(!hot.includes(k))hot.push(k);rtab();return}
 if(e.target.closest('#dGo')){sorteo();return}
 const a=e.target.closest('[data-ia]');if(a){iaA=a.dataset.ia==='1';iaR[iaI]=iaA===O.IAQ[iaI][1];ia();return}
 if(e.target.closest('#iaN')){iaI++;iaA=null;ia();return}
 if(e.target.closest('#iaRe')){iaI=0;iaR=[];iaA=null;ia()}});
$('#v-reglamento').addEventListener('input',e=>{if(e.target.id==='late')late()});
$('#rtabs').addEventListener('keydown',e=>{if(!/Arrow(Left|Right)/.test(e.key))return;rtSel=(rtSel+(e.key==='ArrowRight'?1:-1)+RT.length)%RT.length;rtab();$(`[data-rt="${rtSel}"]`).focus()});
$('#calcF').addEventListener('input',calcOut);
$('#calcF').addEventListener('click',e=>{if(e.target.id==='calcClr'){$$('#calcF [data-ci]').forEach(el=>el.value='');calcOut()}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-try]');if(t)openP(t.dataset.try);
 const p=e.target.closest('[data-prep]');if(p){prep=+p.dataset.prep;prepR()}
 const sm=e.target.closest('[data-sem]');if(sm){sem=sm.dataset.sem;team()}
 const go=e.target.closest('[data-go]');if(go){e.preventDefault();document.getElementById(go.dataset.go).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 const c=e.target.closest('[data-cell]');if(c){const[i,si]=c.dataset.cell.split(',').map(Number);A=i;S=SECS[si];heat();sel();act();drawTrend();$('#actTitle').scrollIntoView({behavior:'smooth',block:'start'})}});
$('#act').addEventListener('change',e=>{A=+e.target.value;heat();act();drawTrend()});$('#sec').addEventListener('change',e=>{S=e.target.value;heat();act()});
$('#fTema').innerHTML='<option value="">Todos</option>'+TEMAS.map((t,i)=>`<option value="${i}">${esc(t)}</option>`).join('');
['#fTema','#fPar'].forEach(s=>$(s).addEventListener('change',banco));$('#fQ').addEventListener('input',banco);
$('#teamWrap').addEventListener('click',e=>{const c=e.target.closest('[data-pi]');if(c)openPerfil(+c.dataset.pi)});$('#pdX').addEventListener('click',closePerfil);$('#pDlg').addEventListener('click',e=>{if(e.target.id==='pDlg')closePerfil()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closePerfil()});
$('#dlgX').addEventListener('click',closeP);$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')closeP()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeP()});
$('#fEst').addEventListener('submit',e=>{e.preventDefault();const c=$('#eCod').value.trim();if(!/^\d{6,12}$/.test(c)){$('#eErr').textContent='Escribe tu código de estudiante (solo números).';return}
 ses={rol:'est',codigo:c,nombre:$('#eName').value.trim().slice(0,40)};store.set('opti.ses',ses);logEv('ingreso','');toast('Bienvenido');after()});
$('#fProf').addEventListener('submit',async e=>{e.preventDefault();const er=$('#pErr'),bt=$('#fProf button[type=submit]')||$('#fProf .btn');
 if(!window.isSecureContext||!(window.crypto&&crypto.subtle)){er.textContent='Abriendo la versión segura de la página…';location.replace('https://'+location.host+location.pathname+'#entrar');return}
 if(!LLAVE){er.textContent='Cargando la llave del equipo…';LLAVE=await cargarLlave();if(!LLAVE){er.textContent='No se pudo cargar la llave del equipo. Recarga la página.';return}}
 er.textContent='Verificando…';if(bt)bt.disabled=true;
 const u=normTxt($('#pUser').value),pw=$('#pKey').value,cands=[...new Set([pw,pw.trim(),normTxt(pw)])].filter(Boolean);
 const users=[...LLAVE.usuarios].sort((a,b)=>(b.u===u)-(a.u===u));let ok=null,uOk=null,soloImport=false,otro='';
 for(const ent of users){for(const c of cands){try{ok=await abrirLlave(ent.u,c);uOk=ent.u;break}catch(x){if(x&&x.claveOk){soloImport=true;uOk=ent.u;break}if(x&&x.name&&x.name!=='OperationError')otro=x.name}}if(ok||soloImport)break}
 if(bt)bt.disabled=false;
 if((ok||soloImport)&&pickRol==='admin'&&!(O.ADMINS||[]).includes(uOk)){er.textContent='Este usuario es del equipo docente, pero no es administrador del sitio. Entra como equipo docente.';profKey=null;PKRAW=null;return}
 if(ok||soloImport){profKey=ok;const rl=pickRol==='admin'?'admin':'prof';ses={rol:rl,u:uOk};store.set('opti.ses',{rol:rl});$('#pKey').value='';er.textContent='';toast(soloImport?'Bienvenido, equipo (este navegador no abre el seguimiento cifrado)':'Bienvenido, equipo');after();return}
 er.textContent=otro?('Este navegador no pudo verificar la clave ('+otro+'). Prueba con Chrome actualizado.'):'Clave incorrecta. Usa «Mostrar» para revisar lo que escribiste.'});
$('#pShow')&&$('#pShow').addEventListener('click',()=>{const k=$('#pKey'),v=k.type==='password';k.type=v?'text':'password';$('#pShow').textContent=v?'Ocultar':'Mostrar';$('#pShow').setAttribute('aria-pressed',v)});
$('#fCfg').addEventListener('submit',async e=>{e.preventDefault();const u=$('#cU').value.trim(),a=$('#c1').value,b=$('#c2').value,er=$('#cErr');if(!u){er.textContent='Escribe el usuario.';return}if(a.length<8){er.textContent='Usa al menos 8 caracteres.';return}if(a!==b){er.textContent='Las dos claves no coinciden.';return}
 er.textContent='Generando…';try{let j;if(PKRAW&&LLAVE){j={...LLAVE,usuarios:[...LLAVE.usuarios.filter(x=>x.u!==u),await envolver(u,a,PKRAW)]}}else j=await crearLlave(u,a);$('#cJson').textContent=JSON.stringify(j);$('#fCfg').hidden=true;$('#cOut').hidden=false;er.textContent='';$('#c1').value=$('#c2').value=''}catch(x){er.textContent='Este navegador no pudo generar la llave.'}});
$('#cCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#cJson').textContent);toast('Copiado')}catch(e){toast('Selecciona el texto y cópialo')}});
$('#resF').addEventListener('submit',async e=>{e.preventDefault();const b=$('#resBody');b.textContent='Buscando…';try{const r=await abrirResultado($('#rCod').value,$('#rKey').value);if(r){showRes(r);logEv('resultados','')}else b.innerHTML='<div class="pan">No hay resultados con ese código y esa clave. Revisa la clave de tu hoja; si entregaste hoy, vuelve después de la corrida de las 8:00 p. m.</div>'}catch(x){b.textContent='No se pudo abrir el resultado en este navegador.'}});
window.addEventListener('hashchange',route);

/* ---------- Arranque ---------- */
if(isTeam()){ses=null;store.del('opti.ses')} /* la clave del equipo se pide en cada visita */
if(ses&&ses.rol==='est'&&ses.codigo)$('#rCod').value=ses.codigo;
$('#buzon').innerHTML=how();
home();team();reglamento();agentes();calc();prepR();banco();setWho();route();
Promise.all([getJSON('data/tablero.json'),getJSON('data/resultados.json'),getJSON('data/llave.json')]).then(([t,r,k])=>{
 if(t&&t.acts){T=t;A=Math.max(0,T.acts.map(a=>a.done).lastIndexOf(true));home();if(!$('#v-tablero').hidden)tablero()}
 if(r){RES=r.res||[];RES_META=r.meta||{}}
 $('#resMeta').textContent=RES_META.corrida?`Última corrida: ${RES_META.corrida} · ${RES_META.n} intentos calificados.${RES_META.demo?` Para probar: código ${RES_META.demo[0]}, clave ${RES_META.demo[1]}.`:''}`:'Aún no hay corridas.';
 if(k&&k.pub&&k.usuarios)LLAVE=k;llaveLista=true;$('#noKey').hidden=!!LLAVE;if(location.hash==='#configurar')route()});
}
