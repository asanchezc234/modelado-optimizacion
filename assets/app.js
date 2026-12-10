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
/* Escala de color: rojo suave → dorado → verde azulado → azul profundo */
const STOPS=[[2.5,[217,93,74]],[3.3,[242,169,0]],[3.8,[127,213,203]],[4.3,[0,167,157]],[4.8,[14,95,99]]];
function heatColor(v){if(v==null)return'#e9edf0';if(v<=STOPS[0][0])return`rgb(${STOPS[0][1]})`;for(let i=1;i<STOPS.length;i++){if(v<=STOPS[i][0]){const[a,ca]=STOPS[i-1],[b,cb]=STOPS[i],k=(v-a)/(b-a);return`rgb(${ca.map((c,j)=>Math.round(c+(cb[j]-c)*k)).join(',')})`}}return`rgb(${STOPS[4][1]})`}
const inkOn=v=>v!=null&&(v>=4.1||v<2.7)?'#fff':'#0E2A47';
const gcol=v=>v==null?'#e9edf0':v>=4?'var(--t)':v>=3.5?'#7fd5cb':v>=3?'var(--g)':'var(--lo)';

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
let ses=store.get('opti.ses');let profKey=null,LLAVE=null,RES=[],RES_META={};
function setWho(){const w=$('#who');$$('[data-lock]').forEach(e=>e.hidden=!!ses);$('#navSeg').hidden=!(ses&&ses.rol==='prof'&&profKey);
 if(!ses){w.innerHTML='<a class="btn-in" href="#ingresar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg><span>Ingresar</span></a>';return}
 w.innerHTML=ses.rol==='prof'?`<span class="pill prof">Equipo docente</span><button class="lk" id="out">Salir</button>`:`<span class="pill">${esc(ses.nombre||('Código '+ses.codigo))}</span><button class="lk" id="out">Salir</button>`;
 $('#out').onclick=()=>{ses=null;profKey=null;PKRAW=null;EQ=null;store.del('opti.ses');setWho();location.hash='#inicio'}}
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
const ART={0:'sMod',1:'sLoc',2:'sPD',3:'sSim',4:'sSim',5:'sMod',6:'sLoc',7:'sPD'};
const byId=id=>P.find(p=>p.id===id),tot=p=>p.crit.reduce((a,c)=>a+c[1],0);
function pcard(p,btn){return`<article class="nc"><div class="im"><svg aria-hidden="true"><use href="#${ART[p.tema]}"/></svg></div><div class="bd"><div class="tags"><span class="chip">${esc(TEMAS[p.tema])}</span><span class="chip n">Parcial ${p.par}</span></div><h3>${esc(p.t)}</h3><p>${esc(p.en.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,160))}…</p><div class="cf"><button class="ob" data-try="${p.id}">${btn||'Ver enunciado'}</button><span class="note">${n1(tot(p).toFixed(1))} puntos · ${p.crit.length} criterios</span></div></div></article>`}
function projCards(){const steps=['Enunciado','Entregas','Calificado','Cuestionarios'];return T.proj.map(p=>`<article class="ec"><div class="top"><b>${esc(p.when.toUpperCase())}</b><div>${esc(p.name)}</div></div><div class="bd"><h3>${esc(p.state)}</h3><div class="track">${steps.map((s,i)=>`<i class="${i<p.step?'on':''}"></i>`).join('')}</div><div>${steps.map(s=>`<span>${s}</span>`).join('')}</div><p class="note">Cada estudiante recibe un cuestionario personalizado de 3 a 4 preguntas sobre su propio proyecto, con sus gráficas. Una pregunta por grupo sustenta las partes que van más allá de lo visto en clase.</p></div></article>`).join('')}
function home(){const d=done(),g=d.flatMap(allG),lab=T.acts.find(a=>a.kind=='lab'&&a.done);const worst=lab?[...lab.crit].sort((a,b)=>a[1]-b[1]):[];
 $('#newsHome').innerHTML=[`<article class="nc"><div class="im"><svg aria-hidden="true"><use href="#sPD"/></svg></div><div class="bd"><span class="chip g">Tablero</span><h3>Promedio de ${f2(mean(g))} tras ${d.length} semanas</h3><p>${lab?`En el ${esc(lab.name.toLowerCase())} donde más se pierde es «${esc(worst[0][0])}» (${worst[0][1]} %) y «${esc(worst[1][0])}» (${worst[1][1]} %).`:''}</p><div class="cf"><a class="ob" href="#tablero">Ver tablero</a></div></div></article>`,
 `<article class="nc"><div class="im"><svg aria-hidden="true"><use href="#sLoc"/></svg></div><div class="bd"><span class="chip g">Preparciales</span><h3>Preparcial 1 y Preparcial 2 abiertos</h3><p>Simulacros cronometrados con problemas del banco y, pronto, los parciales de 2026-20 y 2026-10 con sus criterios oficiales.</p><div class="cf"><a class="ob" href="#preparciales">Ver preparciales</a></div></div></article>`,
 pcard(byId('b03'),'Practicar'),pcard(byId('b10'),'Practicar')].join('');
 $('#projHome').innerHTML=projCards();
 $('#statsHome').innerHTML=[[16,'semanas de curso'],[P.length,'problemas en el banco'],[d.length?f2(mean(g)):'—','promedio del semestre'],['8:00','p. m., corrección diaria']].map(([n,l])=>`<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('');reveal()}
let sem=Object.keys(O.EQUIPO).slice(-1)[0];
const GRP=[['prof','Profesores','teal'],['asis','Asistentes graduados','white'],['mon','Doble monitor','gray']];
const iniN=n=>n.split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('');
function team(){const ks=Object.keys(O.EQUIPO);$('#semSeg').innerHTML=ks.map(k=>`<button aria-pressed="${k===sem}" data-sem="${k}">${esc(k)}</button>`).join('');$('#semW').hidden=ks.length<2;
 const L=O.EQUIPO[sem];
 const card=(p,i)=>`<button type="button" class="mc" data-pi="${i}" style="--c:${esc(p.c)}" aria-label="${esc(p.n+', '+p.r+'. Ver más')}"><span class="ph">${p.f?`<img src="${esc(p.f)}" alt="" loading="lazy" onerror="this.remove()">`:''}<span class="ini">${esc(iniN(p.n))}</span></span><span class="ov"><b class="nm">${esc(p.n)}</b><span class="rl">${esc(p.r)}</span><span class="mx"><span><span class="ds">${esc(p.d)}</span>${p.e?`<span class="em"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>${esc(p.e)}</span>`:''}<span class="vm">Ver más</span></span></span></span></button>`;
 $('#teamWrap').innerHTML=GRP.map(([g,t,cl])=>{const ps=L.map((p,i)=>[p,i]).filter(([p])=>p.g===g);if(!ps.length)return'';return `<section class="band ${cl} tg"><div class="in"><h2 class="h2">${t}</h2><div class="mcg${ps.length===1?' one':''}">${ps.map(([p,i])=>card(p,i)).join('')}</div></div></section>`}).join('');
 $('#teamNote').textContent=`Equipo ${sem}. Información tomada de las presentaciones de la primera semana del curso.`;reveal()}
let pdLast=null;
function openPerfil(i){const p=O.EQUIPO[sem][i];if(!p)return;pdLast=document.activeElement;const d=$('#pDlg');d.style.setProperty('--c',p.c);
 $('#pdPh').innerHTML=(p.f?`<img src="${esc(p.f)}" alt="Foto de ${esc(p.n)}" onerror="this.remove()">`:'')+`<span class="ini">${esc(iniN(p.n))}</span>`;
 $('#pdG').textContent=p.r;$('#pdN').textContent=p.n;$('#pdT').textContent=p.t||p.r;
 $('#pdE').innerHTML=p.e?`<a href="mailto:${esc(p.e)}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>${esc(p.e)}</a>`:'';
 $('#pdD').textContent=p.d||'';
 const cv=p.cv||[];$('#pdTabs').innerHTML=cv.map((c,k)=>`<button role="tab" id="pdt${k}" aria-controls="pdB" aria-selected="${k===0}" data-pt="${k}">${esc(c[0])}</button>`).join('');
 const show=k=>{$$('#pdTabs [role=tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.pt==k));const c=cv[k];if(!c){$('#pdB').innerHTML='';return}$('#pdB').setAttribute('aria-labelledby','pdt'+k);
  $('#pdB').innerHTML=`<ol class="tl">${c[1].map(([y,w,o])=>`<li${y?'':' class="noy"'}><span class="yr">${esc(y)}</span><div><b>${esc(w)}</b>${o?`<span>${esc(o)}</span>`:''}</div></li>`).join('')}</ol>`};
 $('#pdTabs').onclick=e=>{const b=e.target.closest('[data-pt]');if(b)show(+b.dataset.pt)};
 $('#pdTabs').onkeydown=e=>{if(!/Arrow(Left|Right)/.test(e.key))return;const bs=$$('#pdTabs [role=tab]');let k=bs.findIndex(b=>b.getAttribute('aria-selected')==='true');k=(k+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;show(k);bs[k].focus()};
 show(0);d.hidden=false;document.body.style.overflow='hidden';$('#pdX').focus()}
function closePerfil(){const d=$('#pDlg');if(d.hidden)return;d.hidden=true;document.body.style.overflow='';if(pdLast&&pdLast.focus)pdLast.focus()}
function rules(){$('#toc').innerHTML=O.REGLAS.map(r=>`<a href="#reglamento" data-go="r-${r.id}">${esc(r.t)}</a>`).join('');
 $('#rules').innerHTML=O.REGLAS.map(r=>`<article class="rule" id="r-${r.id}"><h3>${esc(r.t)}</h3>${r.p?`<p>${esc(r.p)}</p>`:''}${r.w?`<div class="wt" style="grid-template-columns:${r.w.map(x=>x[1]+'fr').join(' ')}">${r.w.map(x=>`<div style="background:${x[2]}">${esc(x[0])}<br>${x[1]} %</div>`).join('')}</div>`:''}<ul>${r.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')+'<p class="note">Basado en el syllabus vigente del curso; se actualiza con cada semestre.</p>';reveal()}

const io='IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(){if(!io)return;$$('.nc,.ec,.pc,.mc,.tile,.step,.rule,.kp').forEach(el=>{if(!el.classList.contains('rv')){el.classList.add('rv');io.observe(el)}})}
/* ---------- Tablero ---------- */
const charts={};const ro=new ResizeObserver(es=>es.forEach(e=>charts[e.target.id]&&charts[e.target.id]()));
function chart(id,fn){charts[id]=fn;const s=document.getElementById(id);ro.observe(s);fn()}
function tablero(){const d=done(),g=d.flatMap(allG),m=mean(g),last=d[d.length-1],prev=d[d.length-2];const ml=last?mean(allG(last)):null,mp=prev?mean(allG(prev)):null;const low=g.filter(x=>x<3).length;
 const best=d.length?[...d].sort((a,b)=>mean(allG(b))-mean(allG(a)))[0]:null;
 $('#tH1').textContent=d.length?`Promedio ${f2(m)} tras ${d.length} semanas`:'Tablero del semestre';
 $('#tLead').textContent=T.ejemplo?'Datos de ejemplo hasta la primera corrida del jueves. Claude califica con las rúbricas del curso y cada asistente publica las notas en Bloque Neón.':'Calificación semanal con las rúbricas del curso, revisada por el equipo.';
 $('#tKick').textContent=ses&&ses.rol==='prof'?'Vista del equipo docente':'Vista de estudiantes · solo promedios';
 $('#kpis').innerHTML=[[g.length,'entregas calificadas',`${d.length} de 16 semanas`],[f2(m),'promedio general sobre 5,0',ml!=null&&mp!=null?`${ml>=mp?'▲':'▼'} ${f2(Math.abs(ml-mp))} la última semana`:''],[g.length?Math.round(low/g.length*100)+' %':'—','entregas por debajo de 3,0',`${low} entregas`],[best?'S'+best.w:'—','mejor semana',best?esc(best.name):'']].map(([n,l,e])=>`<div class="kp"><b>${esc(n)}</b><span>${esc(l)}</span><em>${e}</em></div>`).join('');
 chart('trend',drawTrend);heat();sel();act();$('#projTab').innerHTML=projCards();
 $('#tFoot').textContent=ses&&ses.rol==='prof'?'Estás en la vista del equipo. El detalle por estudiante está en Seguimiento y en los ítems de calificación de Bloque Neón.':'Esta vista muestra solo promedios por sección y semana: no muestra estudiantes, notas individuales ni comentarios.'}
function drawTrend(){const s=$('#trend'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=34,pr=12,pt=14,pb=28,xs=i=>pl+(W-pl-pr)*(i/15),ys=v=>pt+(H-pt-pb)*(1-(v-2)/3);
 let o='';[2,3,4,5].forEach(v=>{o+=`<line x1="${pl}" x2="${W-pr}" y1="${ys(v)}" y2="${ys(v)}" stroke="#E2E7EA"/><text x="${pl-8}" y="${ys(v)+4}" text-anchor="end" font-size="12" fill="#5F6B73">${v},0</text>`});
 o+=`<line x1="${pl}" x2="${W-pr}" y1="${ys(3)}" y2="${ys(3)}" stroke="#D95D4A" stroke-dasharray="4 4" opacity=".6"/>`;
 const pts=T.acts.map((a,i)=>a.done?{i,m:mean(allG(a)),lo:Math.min(...a.secs.map(x=>mean(x.grades))),hi:Math.max(...a.secs.map(x=>mean(x.grades)))}:null).filter(Boolean);
 if(pts.length){o+=`<path d="M${pts.map(p=>`${xs(p.i)},${ys(p.hi)}`).join('L')}L${[...pts].reverse().map(p=>`${xs(p.i)},${ys(p.lo)}`).join('L')}Z" fill="#00A79D" opacity=".16"/>`;
  o+=`<path d="M${pts.map(p=>`${xs(p.i)},${ys(p.m)}`).join('L')}" fill="none" stroke="#00A79D" stroke-width="3" stroke-linejoin="round"/>`;
  pts.forEach(p=>o+=`<circle cx="${xs(p.i)}" cy="${ys(p.m)}" r="${p.i===A?7:4.5}" fill="${p.i===A?'#F2A900':'#fff'}" stroke="#00857D" stroke-width="2.5"><title>Semana ${p.i+1}: ${f2(p.m)}</title></circle>`);
  const lp=pts[pts.length-1];o+=`<text x="${Math.min(xs(lp.i)+10,W-60)}" y="${ys(lp.m)-10}" font-size="13" font-weight="500" fill="#0E2A47">${f2(lp.m)}</text>`}
 T.acts.forEach((a,i)=>{if(W>560||i%2==0)o+=`<text x="${xs(i)}" y="${H-8}" text-anchor="middle" font-size="12" fill="${a.done?'#263238':'#a3adb4'}">S${a.w}</text>`});s.innerHTML=o}
function heat(){const cols=T.acts.length;const h=$('#heat');h.style.gridTemplateColumns=`minmax(76px,auto) repeat(${cols},minmax(34px,1fr))`;h.style.minWidth=(76+cols*37)+'px';
 let o='<div></div>'+T.acts.map(a=>`<div class="h" style="justify-content:center">S${a.w}</div>`).join('');
 SECS.forEach((s,si)=>{o+=`<div class="h">${esc(s.replace('Sección ','Sec. '))}</div>`+T.acts.map((a,i)=>{const v=a.done?mean(a.secs[si].grades):null;return`<button class="c" style="background:${heatColor(v)};color:${inkOn(v)}" ${a.done?`data-cell="${i},${si}"`:'disabled'} aria-pressed="${i===A&&S===s}" title="${esc(s)} · Semana ${a.w}: ${v==null?'sin calificar':f2(v)}">${v==null?'':n1(v.toFixed(1))}</button>`}).join('')});h.innerHTML=o}
function sel(){$('#act').innerHTML=T.acts.map((a,i)=>`<option value="${i}" ${i===A?'selected':''} ${a.done?'':'disabled'}>Semana ${a.w} · ${esc(a.name)}</option>`).join('');$('#sec').innerHTML=['Todas',...SECS].map(s=>`<option ${s===S?'selected':''}>${esc(s)}</option>`).join('')}
function act(){const a=T.acts[A];$('#actTitle').textContent=`Semana ${a.w} · ${a.name}`;const g=(S==='Todas'?a.secs:a.secs.filter(x=>x.sec===S)).flatMap(x=>x.grades);
 $('#distSub').textContent=g.length?`${g.length} entregas${S==='Todas'?'':' · '+S} · mediana ${f2(med(g))} · ${g.filter(x=>x<3).length} por debajo de 3,0`:'Sin entregas calificadas.';
 chart('hist',()=>drawHist(g));
 $('#crit').innerHTML=[...a.crit].sort((x,y)=>(x[1]??0)-(y[1]??0)).map(c=>`<div class="row"><span>${esc(c[0])}</span><div class="bar" style="--c:${c[1]==null?'#e9edf0':c[1]>=80?'var(--t)':c[1]>=65?'var(--g)':'var(--lo)'}"><i style="width:${c[1]||0}%"></i><b style="left:80%"></b></div><span class="num">${c[1]==null?'—':c[1]+' %'}</span></div>`).join('');
 const mc=mean(allG(a));$('#secs').innerHTML=[...a.secs].map(x=>({s:x.sec,v:mean(x.grades),n:x.grades.length})).sort((x,y)=>y.v-x.v).map(x=>`<div class="row"><span>${esc(x.s)} <span class="note">(${x.n})</span></span><div class="bar" style="--c:${gcol(x.v)}"><i style="width:${(x.v||0)/5*100}%"></i><b style="left:${mc/5*100}%" title="Promedio del curso"></b></div><span class="num">${f2(x.v)}</span></div>`).join('')+`<p class="note">La marca vertical es el promedio del curso (${f2(mc)}).</p>`}
function drawHist(g){const s=$('#hist'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const b=10,cnt=Array(b).fill(0);g.forEach(x=>cnt[Math.min(b-1,Math.floor(x/5*b))]++);const mx=Math.max(1,...cnt),pl=4,pb=26,bw=(W-pl)/b;
 let o=`<line x1="${pl}" y1="${H-pb}" x2="${W}" y2="${H-pb}" stroke="#cdd5da"/>`;
 cnt.forEach((c,i)=>{const h=(H-pb-22)*c/mx,x=pl+i*bw+3,lo=i*.5;o+=`<rect x="${x}" y="${H-pb-h}" width="${bw-6}" height="${h}" rx="3" fill="${gcol(lo+.25)}"/>`;if(c)o+=`<text x="${x+(bw-6)/2}" y="${H-pb-h-6}" text-anchor="middle" font-size="12" fill="#263238">${c}</text>`;if(W>460||i%2==0)o+=`<text x="${pl+i*bw}" y="${H-8}" font-size="12" fill="#5F6B73">${n1(lo.toFixed(1))}</text>`});
 const m=mean(g);if(m!=null){const x=pl+(W-pl)*m/5;o+=`<line x1="${x}" y1="0" x2="${x}" y2="${H-pb}" stroke="#0E2A47" stroke-width="1.5" stroke-dasharray="5 4"/><rect x="${Math.min(x+6,W-104)}" y="0" width="98" height="20" rx="3" fill="#0E2A47"/><text x="${Math.min(x+6,W-104)+49}" y="14" text-anchor="middle" font-size="12" fill="#fff">promedio ${f2(m)}</text>`}s.innerHTML=o}

/* ---------- Preparciales, banco, resultados ---------- */
let prep=1,tStart=0,tInt=null,curP=null;
const how=()=>O.BUZON&&O.BUZON.startsWith('https://')?`en el <a href="${esc(O.BUZON)}">buzón «Preparciales» de Bloque Neón</a> con tu cuenta Uniandes`:'en el buzón «Preparciales» del curso en Bloque Neón, con tu cuenta Uniandes';
function prepR(){$('#prepTabs').innerHTML=O.PREP.map(x=>`<button aria-pressed="${x.n===prep}" data-prep="${x.n}">Preparcial ${x.n}</button>`).join('');const x=O.PREP.find(y=>y.n===prep);
 setTimeout(reveal,0);$('#prepBody').innerHTML=`<h2 class="h2">Preparcial ${x.n}</h2><p class="sub">${esc(x.temas)}</p><div class="news" style="margin-bottom:36px">${x.slots.map(s=>`<div class="slot"><span class="chip g">Parcial oficial</span><h3 style="color:var(--n);margin:10px 0 4px;font-weight:500">${esc(s)}</h3><p class="note" style="margin:0">Enunciado y criterios oficiales en preparación.</p></div>`).join('')}</div><h3 style="color:var(--t);font-weight:500;font-size:24px;text-align:center;margin:0 0 20px">Simulacro de práctica · ${x.sim.length} problemas · 90 minutos sugeridos</h3><div class="news">${x.sim.map(id=>pcard(byId(id))).join('')}</div>`}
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
let EQ=null;
async function seguimiento(){const b=$('#segBody');if(!profKey){b.innerHTML='<div class="pan">Ingresa con la clave del equipo.</div>';return}
 if(!EQ){const env=await getJSON('data/equipo.json');if(!env||!env.ct){b.innerHTML='<div class="pan"><h3>Aún no hay datos de seguimiento</h3><p class="lead">La primera corrida nocturna los genera a partir del buzón «Preparciales» de Bloque Neón, cifrados con la llave del equipo.</p></div>';return}
  try{EQ=await abrirSobre(env)}catch(e){b.innerHTML='<div class="pan">No se pudo abrir el archivo de seguimiento con esta clave.</div>';return}}
 const L=EQ.esfuerzo||[],act=L.filter(x=>x.intentos>0);
 b.innerHTML=`<div class="kpis"><div class="kp"><b>${act.length}</b><span>estudiantes con intentos</span><em>de ${L.length} inscritos</em></div><div class="kp"><b>${L.reduce((a,x)=>a+x.intentos,0)}</b><span>intentos en total</span></div><div class="kp"><b>${f2(mean(act.map(x=>x.prom)))}</b><span>nota media de práctica</span></div><div class="kp"><b>${esc(EQ.generado||'—')}</b><span>última corrida</span></div></div>
 <div class="pan" style="margin-top:24px"><div class="tools"><label style="flex:1 1 220px">Buscar código o sección<input id="segQ" type="search"></label></div><div class="scroll"><table id="segT"></table></div></div>`;
 const draw=()=>{const q=($('#segQ').value||'').toLowerCase();$('#segT').innerHTML=`<thead><tr><th>Código</th><th>Sección</th><th>Intentos</th><th>Promedio</th><th>Último intento</th></tr></thead><tbody>${L.filter(x=>!q||(x.codigo+' '+x.seccion).toLowerCase().includes(q)).sort((a,b)=>b.intentos-a.intentos).map(x=>`<tr><td>${esc(x.codigo)}</td><td>${esc(x.seccion)}</td><td class="num">${x.intentos}</td><td class="num">${f2(x.prom)}</td><td>${esc(x.ultimo||'—')}</td></tr>`).join('')}</tbody>`};
 $('#segQ').addEventListener('input',draw);draw();
 const Q=EQ.cuestionarios||[];b.insertAdjacentHTML('beforeend',`<div class="pan" style="margin-top:24px"><h3>Cuestionarios personalizados</h3><p class="lead">Uno por estudiante, sobre su propio proyecto o laboratorio. Los crea el Claude del curso en Bloque Neón, ocultos y con acceso especial solo para ese estudiante.</p>${Q.length?`<div class="scroll"><table><thead><tr><th>Actividad</th><th>Sección</th><th>Estudiante</th><th>Preguntas</th><th>Estado en Bloque Neón</th></tr></thead><tbody>${Q.map(x=>`<tr><td>${esc(x.actividad)}</td><td>${esc(x.seccion)}</td><td>${esc(x.estudiante)}</td><td class="num">${esc(x.preguntas)}</td><td><span class="chip ${x.visible?'':'g'}">${esc(x.estado)}</span></td></tr>`).join('')}</tbody></table></div>`:'<p class="note">Aún no hay cuestionarios creados.</p>'}<p class="note" style="margin-top:12px">Para crear los de una actividad, pídele al Claude del curso: «crea los cuestionarios personalizados de [actividad] para las secciones [n]».</p></div>`);
 $('#cfgLink').hidden=false}

/* ---------- Navegación ---------- */
const VIEWS=['inicio','integrantes','reglamento','ingresar','configurar','tablero','preparciales','banco','resultados','seguimiento'];
let pending=null;
function route(){let v=(location.hash||'#inicio').slice(1);if(!VIEWS.includes(v))v='inicio';
 const sec=document.getElementById('v-'+v);
 if(sec.hasAttribute('data-auth')&&!ses){pending=v;v='ingresar'}
 if(sec.hasAttribute('data-prof')&&!(ses&&ses.rol==='prof'&&profKey)){pending=v;v='ingresar'}
 $$('.view').forEach(s=>s.hidden=s.id!=='v-'+v);
 $$('.menu a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+(location.hash.slice(1)||'inicio')?'page':'false'));
 $('#menu').classList.remove('open');$('#burg').setAttribute('aria-expanded','false');window.scrollTo(0,0);
 if(v==='ingresar'){$('#noKey').hidden=!!LLAVE;$('#gateKick').textContent=pending?'Necesitas ingresar para ver esta sección':'Ingreso'}
 if(v==='configurar'&&LLAVE&&!PKRAW){location.hash='#ingresar';return}
 if(v==='configurar'){$('#fCfg').hidden=false;$('#cOut').hidden=true;$('#cMode').textContent=PKRAW?'Agrega un integrante del equipo o cambia tu clave. Al terminar, el bloque reemplaza a data/llave.json.':'Crea el primer usuario del equipo.'}
 if(v==='tablero')tablero();if(v==='resultados')myLog();if(v==='seguimiento')seguimiento();
 if(ses&&ses.rol==='est'&&sec.hasAttribute('data-auth'))logEv('ver',v)}
function after(){setWho();const go=pending||'tablero';pending=null;if(location.hash==='#'+go)route();else location.hash='#'+go}

/* ---------- Eventos ---------- */
$('#burg').addEventListener('click',()=>{const o=$('#menu').classList.toggle('open');$('#burg').setAttribute('aria-expanded',o)});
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
 if(!window.isSecureContext||!(window.crypto&&crypto.subtle)){er.textContent='Abriendo la versión segura de la página…';location.replace('https://'+location.host+location.pathname+'#ingresar');return}
 if(!LLAVE){er.textContent='Cargando la llave del equipo…';LLAVE=await cargarLlave();if(!LLAVE){er.textContent='No se pudo cargar la llave del equipo. Recarga la página.';return}}
 er.textContent='Verificando…';if(bt)bt.disabled=true;
 const u=normTxt($('#pUser').value),pw=$('#pKey').value,cands=[...new Set([pw,pw.trim(),normTxt(pw)])].filter(Boolean);
 const users=[...LLAVE.usuarios].sort((a,b)=>(b.u===u)-(a.u===u));let ok=null,uOk=null,soloImport=false,otro='';
 for(const ent of users){for(const c of cands){try{ok=await abrirLlave(ent.u,c);uOk=ent.u;break}catch(x){if(x&&x.claveOk){soloImport=true;uOk=ent.u;break}if(x&&x.name&&x.name!=='OperationError')otro=x.name}}if(ok||soloImport)break}
 if(bt)bt.disabled=false;
 if(ok||soloImport){profKey=ok;ses={rol:'prof',u:uOk};store.set('opti.ses',{rol:'prof'});$('#pKey').value='';er.textContent='';toast(soloImport?'Bienvenido, equipo (este navegador no abre el seguimiento cifrado)':'Bienvenido, equipo');after();return}
 er.textContent=otro?('Este navegador no pudo verificar la clave ('+otro+'). Prueba con Chrome actualizado.'):'Clave incorrecta. Usa «Mostrar» para revisar lo que escribiste.'});
$('#pShow')&&$('#pShow').addEventListener('click',()=>{const k=$('#pKey'),v=k.type==='password';k.type=v?'text':'password';$('#pShow').textContent=v?'Ocultar':'Mostrar';$('#pShow').setAttribute('aria-pressed',v)});
$('#fCfg').addEventListener('submit',async e=>{e.preventDefault();const u=$('#cU').value.trim(),a=$('#c1').value,b=$('#c2').value,er=$('#cErr');if(!u){er.textContent='Escribe el usuario.';return}if(a.length<8){er.textContent='Usa al menos 8 caracteres.';return}if(a!==b){er.textContent='Las dos claves no coinciden.';return}
 er.textContent='Generando…';try{let j;if(PKRAW&&LLAVE){j={...LLAVE,usuarios:[...LLAVE.usuarios.filter(x=>x.u!==u),await envolver(u,a,PKRAW)]}}else j=await crearLlave(u,a);$('#cJson').textContent=JSON.stringify(j);$('#fCfg').hidden=true;$('#cOut').hidden=false;er.textContent='';$('#c1').value=$('#c2').value=''}catch(x){er.textContent='Este navegador no pudo generar la llave.'}});
$('#cCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#cJson').textContent);toast('Copiado')}catch(e){toast('Selecciona el texto y cópialo')}});
$('#resF').addEventListener('submit',async e=>{e.preventDefault();const b=$('#resBody');b.textContent='Buscando…';try{const r=await abrirResultado($('#rCod').value,$('#rKey').value);if(r){showRes(r);logEv('resultados','')}else b.innerHTML='<div class="pan">No hay resultados con ese código y esa clave. Revisa la clave de tu hoja; si entregaste hoy, vuelve después de la corrida de las 8:00 p. m.</div>'}catch(x){b.textContent='No se pudo abrir el resultado en este navegador.'}});
window.addEventListener('hashchange',route);

/* ---------- Arranque ---------- */
if(ses&&ses.rol==='prof'){ses=null;store.del('opti.ses')} /* la clave del equipo se pide en cada visita */
if(ses&&ses.rol==='est'&&ses.codigo)$('#rCod').value=ses.codigo;
$('#buzon').innerHTML=how();
home();team();rules();prepR();banco();setWho();route();
Promise.all([getJSON('data/tablero.json'),getJSON('data/resultados.json'),getJSON('data/llave.json')]).then(([t,r,k])=>{
 if(t&&t.acts){T=t;A=Math.max(0,T.acts.map(a=>a.done).lastIndexOf(true));home();if(!$('#v-tablero').hidden)tablero()}
 if(r){RES=r.res||[];RES_META=r.meta||{}}
 $('#resMeta').textContent=RES_META.corrida?`Última corrida: ${RES_META.corrida} · ${RES_META.n} intentos calificados.${RES_META.demo?` Para probar: código ${RES_META.demo[0]}, clave ${RES_META.demo[1]}.`:''}`:'Aún no hay corridas.';
 if(k&&k.pub&&k.usuarios)LLAVE=k;$('#noKey').hidden=!!LLAVE});
}
