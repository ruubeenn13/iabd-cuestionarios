// Motor común de todos los cuestionarios. Los datos llegan en window.CUESTIONARIO (carpeta datos/).
{
const C=window.CUESTIONARIO,EX=C.examen,B=C.bloques,P=C.parejas;
const D=C.preguntas.map(p=>({n:p.n,q:p.pregunta,k:p.tema,c:p.chuleta,det:p.detalle,b:p.titular,l:p.linea,d:p.partes,x:p.ayuda,t:p.enunciadoTest,o:p.opciones,e:p.extra||[],w:p.explicacion,f:p.fuente,z:p.aviso}));
const $=i=>document.getElementById(i),st=$('st'),KEY='iabd-'+C.id;
document.title=C.titulo+' - IABD';$('titulo').textContent=C.titulo;$('sub').textContent=C.subtitulo;
const mez=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let G={rep:{},leit:{},hist:[],m:'hoy',blo:'t',tema:'',sim:null};
try{G=Object.assign(G,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
G.leit=G.leit||{};G.hist=G.hist||[];G.rep=G.rep||{};
/* Repaso espaciado: cada pregunta tiene una caja (0 a 4) y un dia de repaso. Dominada = caja 3 o mas. */
const dia=t=>Math.floor((t-new Date(t).getTimezoneOffset()*60000)/864e5),hoy=()=>dia(Date.now());
const DX=C.fecha?dia(Date.parse(C.fecha+'T00:00:00')):0;
const INT=[1,1,2,3,5];
const marca=(n,ok,retry)=>{const l=G.leit[n],b0=l?l[0]:-1,h=hoy();
 let b=ok?(retry?0:Math.min(Math.max(b0,0)+1,4)):0,d=ok?h+INT[b]:h;
 if(ok&&DX)d=Math.min(d,Math.max(h+1,DX-1));
 G.leit[n]=[b,d,Date.now()]};
const dominada=n=>G.leit[n]&&G.leit[n][0]>=3;
const opciones=d=>[d.o[0],...mez(d.o.slice(1).concat(d.e||[])).slice(0,3)];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};
const q=n=>D.find(d=>d.n===n),bi=n=>B.findIndex(b=>n>=b[1]&&n<=b[2]);
const nrep=()=>Object.keys(G.rep).length;
const lista=()=>{if(G.blo==='r')return Object.keys(G.rep).map(Number).sort((a,b)=>a-b);if(G.blo==='t')return D.map(d=>d.n);const b=B[+G.blo]||B[0];return D.filter(d=>d.n>=b[1]&&d.n<=b[2]).map(d=>d.n)};
let pos={},vis=new Set(),T=null,tick=null,conf=false;
const tapada=n=>$('tap').checked&&!vis.has(n);
const btnVer=n=>`<button type="button" class="ver" data-ver="${n}">Ver respuesta</button>`;
const ayuda=d=>d.x?`<p class="aid"><b>${esc(d.x[0])}:</b> ${esc(d.x[1])}</p>`:'';
const vacio=()=>`<div class="card"><p class="t2">Nada que repasar</p><p>Aquí aparecen las preguntas que fallas en el test y las que marcas con "Repasar luego". Salen de la lista cuando las aciertas dos veces.</p><div class="row"><button type="button" class="main" data-todas>Ver todas las preguntas</button></div></div>`;
const resp=d=>{
 const l=d.l?`<div class="sub">${esc(d.l)}</div>`:'';
 if(d.d){const mx=Math.max(...d.d.map(p=>p[0].length)),n=d.d.length;return `<dl class="${/^\d$/.test(d.d[0][0])?'nums':''}" style="--dt:${n>3?'50px':mx>10?'58px':'80px'}">${d.d.map(p=>`<dt>${esc(p[0])}</dt><dd>${esc(p[1])}</dd>`).join('')}</dl>${l}`}
 const L=d.b.length;return `<div class="big" style="--fs:${L<18?'130px':L<30?'100px':'78px'}">${esc(d.b)}</div>${l}`};
const ds=()=>DX?DX-hoy():null;
const plan=()=>{const h=hoy(),d=ds(),venc=D.filter(x=>G.leit[x.n]&&G.leit[x.n][1]<=h).sort((a,b)=>G.leit[a.n][0]-G.leit[b.n][0]).map(x=>x.n);
 const pb=B.map((_,k)=>D.filter(x=>!G.leit[x.n]&&bi(x.n)===k).map(x=>x.n)),nue=pb.reduce((a,b)=>a+b.length,0);
 const cupo=d===null?10:d>1?Math.ceil(nue/(d-1)):0,nuevas=[];
 for(let i=0;nuevas.length<cupo&&i<D.length;i++)pb.forEach(l=>{if(l[i]!==undefined&&nuevas.length<cupo)nuevas.push(l[i])});
 return {venc,nuevas,nue}};
const stats=()=>B.map((b,k)=>{const ns=D.filter(x=>bi(x.n)===k);let dom=0,apr=0;ns.forEach(x=>{if(G.leit[x.n]){if(dominada(x.n))dom++;else apr++}});return {k,nom:b[0],t:ns.length,dom,apr}});
let msg='',cod='',k_imp=false;
const codigo=()=>'IABD1.'+btoa(JSON.stringify({id:C.id,rep:G.rep,leit:G.leit,hist:G.hist}));
const importar=s=>{try{s=String(s).trim();if(s.indexOf('IABD1.')!==0)throw 0;const o=JSON.parse(atob(s.slice(6)));if(o.id!==C.id)throw 0;
 for(const n in o.leit){const a=o.leit[n],b=G.leit[n];if(!b||a[2]>b[2])G.leit[n]=a}
 for(const n in o.rep)G.rep[n]=Math.max(G.rep[n]||0,o.rep[n]);
 for(const n in G.rep)if(G.leit[n]&&G.leit[n][0]>=2)delete G.rep[n];
 const v=new Set(G.hist.map(h=>h.t));o.hist.forEach(h=>{if(!v.has(h.t))G.hist.push(h)});G.hist=G.hist.sort((a,b)=>a.t-b.t).slice(-20);
 return 'Progreso importado.'}catch(e){return 'Ese código no vale. Copia el código entero, desde IABD1.'}};
const V={
hoy(){const d=ds(),p=plan(),tot=p.venc.length+p.nuevas.length,S=stats(),dom=S.reduce((a,x)=>a+x.dom,0),flojo=S.filter(x=>x.dom+x.apr>0||dom>0).sort((a,b)=>a.dom/a.t-b.dom/b.t)[0];
 const cab=d===null?'':d>1?`<p class="t2">${d} días</p><p class="sub">para el cuestionario (${C.subtitulo.split('.')[0]}).</p>`:d===1?'<p class="t2">Mañana</p><p class="sub">es el cuestionario. Hoy toca repasar y hacer un simulacro.</p>':d===0?'<p class="t2">Hoy</p><p class="sub">es el cuestionario. Repasa lo flojo y descansa.</p>':'<p class="t2">Ya pasó</p><p class="sub">Puedes seguir repasando.</p>';
 return `<div class="card">${cab}<p class="sub"><b>Hoy:</b> ${p.venc.length} de repaso y ${p.nuevas.length} nuevas${d>1?'':''}.</p><div class="row">${tot?`<button type="button" class="main" data-plan>Empezar la sesión (${tot})</button>`:'<button type="button" data-m="examen">Hacer un simulacro</button>'}</div>${tot?'':'<p class="src">Hoy no toca nada más. Un simulacro es buen repaso.</p>'}
 <h2 class="h2">Dominadas: ${dom} de ${D.length}</h2><div class="bls">${S.map(x=>`<button type="button" class="bl" data-bt="${x.k}"><span>${esc(x.nom)}</span><div class="bar"><i style="width:${x.dom/x.t*100}%"></i><i class="ap" style="width:${x.apr/x.t*100}%"></i></div><b>${x.dom}/${x.t}</b></button>`).join('')}</div>
 <p class="src">Una pregunta cuenta como dominada tras tres aciertos en días distintos. Toca un bloque para practicarlo. ${flojo&&dom>0&&dom<D.length?'Más flojo: '+esc(flojo.nom)+'.':''}</p>
 <h2 class="h2">Pasar el progreso al móvil</h2><div class="row"><button type="button" data-exp>Copiar progreso</button><button type="button" data-imp>Pegar progreso</button></div>${cod?`<textarea readonly rows="3" id="cod">${esc(cod)}</textarea>`:''}${msg?`<p class="src">${esc(msg)}</p>`:''}${k_imp?'<textarea id="imp" rows="3" placeholder="Pega aquí el código y pulsa Importar"></textarea><div class="row"><button type="button" class="main" data-imp2>Importar</button></div>':''}</div>`},
leer(){const ls=lista();if(!ls.length)return vacio();let i=Math.min(pos[G.blo]||0,ls.length-1);pos[G.blo]=i;const d=q(ls[i]),h=tapada(d.n);
 return `<div class="card" id="carta"><p class="q"><b>${d.n}</b>${esc(d.q)}</p><div class="a">${h?btnVer(d.n):resp(d)}</div>${h?'':ayuda(d)+(d.z?`<p class="warn"><b>Ojo:</b> ${esc(d.z)}</p>`:'')}<div class="navr"><button type="button" data-go="-1">Anterior</button><div class="mid"><label class="chk"><input type="checkbox" data-rep="${d.n}" ${G.rep[d.n]?'checked':''}> Repasar luego</label><span class="src">${i+1} de ${ls.length}. ${esc(d.f)}</span></div><button type="button" class="main" data-go="1">Siguiente</button></div></div>`},
parejas(){const b=G.blo,ps=P.filter(p=>b==='t'||b==='r'||p[0]===+b);
 return ps.length?`<div class="pairs">${ps.map(p=>`<div class="pair"><div><b>${esc(p[1])}</b>${esc(p[2])}</div><div><b>${esc(p[3])}</b>${esc(p[4])}</div></div>`).join('')}</div>`:`<div class="card"><p>En este bloque no hay conceptos que se confundan entre sí.</p><div class="row"><button type="button" class="main" data-todas>Ver todas las parejas</button></div></div>`},
test(){if(!T||(!T.plan&&T.blo!==G.blo)){const ls=lista();if(!ls.length)return vacio();T={blo:G.blo,cola:mez(ls),tot:ls.length,hechas:new Set(),mal:new Set(),pick:null,ord:null}}
 if(!T.cola.length)return `<div class="card"><p class="t2">${T.tot-T.mal.size} de ${T.tot} a la primera</p><p>${T.mal.size?'Las que has fallado vuelven a salir pronto.':'Sin fallos.'}</p><div class="row">${T.plan?'<button type="button" class="main" data-m="hoy">Volver a Hoy</button>':'<button type="button" class="main" data-re>Repetir</button>'}${!T.plan&&nrep()?'<button type="button" data-fallos>Practicar las que fallo</button>':''}</div></div>`;
 const d=q(T.cola[0]),f=T.pick!==null;if(!T.ord){T.ord=mez([0,1,2,3]);T.opts=opciones(d)}
 return `<div class="card"><div class="st"><span>${T.plan?'Hoy. ':''}Pregunta ${d.n}</span><span>Quedan ${T.cola.length}</span></div><div class="barra"><i style="width:${T.hechas.size/T.tot*100}%"></i></div><p class="tq">${esc(d.t||d.q)}</p><div class="opts">${T.ord.map((o,i)=>`<button type="button" data-o="${o}" ${f?'disabled':''} class="${f?(o===0?'ok':o===T.pick?'ko':''):''}"><b>${'ABCD'[i]}</b><span>${esc(T.opts[o])}</span><span>${f?(o===0?'Correcta':o===T.pick?'La tuya':''):''}</span></button>`).join('')}</div>${f?`<p class="why">${T.pick===0?'':'<b>Esta volverá a salir.</b> '}${esc(d.w||expl(d))}</p>${d.z?`<p class="warn"><b>Ojo:</b> ${esc(d.z)}</p>`:''}<div class="row"><button type="button" class="main" data-nx>Siguiente</button></div>`:`<p class="src">Las opciones son nuestras y cambian cada vez. En el examen serán otras: aprende la idea, no la letra.</p>`}</div>`},
examen(){const s=G.sim;
 if(!s)return `<div class="card"><p class="t2">Simulacro</p><p class="sub">${EX.preguntas} preguntas al azar de las ${D.length} y ${EX.minutos} minutos. No te digo si aciertas hasta el final.</p>${histo()}<div class="row"><button type="button" class="main" data-sim>Empezar</button></div></div>`;
 if(s.fin)return nota(s);
 const n=s.ns[s.i],d=q(n);
 return `<div class="card"><div class="st"><span>Pregunta ${s.i+1} de ${s.ns.length}</span><b id="reloj">${reloj(s)}</b></div><p class="tq">${esc(d.t||d.q)}</p><div class="opts">${s.ord[s.i].map((o,i)=>`<button type="button" data-e="${o}" aria-pressed="${s.r[s.i]===o}" class="${s.r[s.i]===o?'sel':''}"><b>${'ABCD'[i]}</b><span>${esc(s.opts[s.i][o])}</span><span></span></button>`).join('')}</div><div class="navr"><button type="button" data-ir="${s.i-1}" ${s.i?'':'disabled'}>Anterior</button>${s.i<s.ns.length-1?`<button type="button" class="main" data-ir="${s.i+1}">Siguiente</button>`:'<button type="button" class="main" data-fin>Entregar</button>'}</div><div class="num">${s.ns.map((_,i)=>`<button type="button" data-ir="${i}" class="${s.r[i]!=null?'hecha':''}" ${i===s.i?'aria-current="true"':''} aria-label="Ir a la ${i+1}${s.r[i]!=null?', respondida':''}">${i+1}</button>`).join('')}</div>${conf?`<p class="warn"><b>Te faltan ${s.ns.filter((_,i)=>s.r[i]==null).length} por responder.</b></p><div class="row"><button type="button" class="main" data-fin="ya">Entregar así</button><button type="button" data-no>Seguir</button></div>`:s.i<s.ns.length-1?'<div class="row"><button type="button" data-fin>Entregar ya</button></div>':''}</div>`},
chuleta(){const ls=lista();if(!ls.length)return vacio();let h='';B.forEach(b=>{const fs=ls.filter(n=>n>=b[1]&&n<=b[2]);if(fs.length)h+=`<h2>${esc(b[0])}</h2><div class="cols">${fs.map(n=>{const d=q(n);return `<div class="fila"><div class="cab"><i>${n}</i><span>${esc(d.k)}</span></div><div class="resp"><details class="rc"><summary>Respuesta corta</summary><b>${esc(d.c)}</b></details>${d.det?`<details class="rc"><summary>Respuesta larga</summary><p>${esc(d.det)}</p>${d.z?`<p class="warn"><b>Ojo:</b> ${esc(d.z)}</p>`:''}</details>`:''}</div></div>`}).join('')}</div>`});
 return `<div class="chu"><div class="row noprint"><button type="button" data-abrir="c">Abrir cortas</button><button type="button" data-abrir="l">Abrir largas</button><button type="button" data-abrir="t">Abrir todas</button><button type="button" data-cerrar>Cerrar todas</button><button type="button" data-print>Imprimir</button></div>${h}</div>`}
};
const expl=d=>d.l?(d.b&&d.l.length<50?d.b+'. '+d.l:d.l):d.d.map(p=>p[0]+': '+p[1]).join('. ')+'.';
const fch=t=>{const d=new Date(t);return d.getDate()+'/'+(d.getMonth()+1)};
const histo=()=>G.hist.length?`<table class="res"><tr><td><b>Intentos</b></td><td><b>Nota y tiempo</b></td></tr>${G.hist.slice(-5).reverse().map(h=>`<tr><td>${fch(h.t)}</td><td>${(h.ok/h.tot*10).toFixed(1).replace('.',',')} en ${Math.round(h.seg/60)} min</td></tr>`).join('')}</table>`:'';
const reloj=s=>{const r=Math.max(0,Math.ceil((s.t0+EX.minutos*60000-Date.now())/60000));return 'Quedan '+r+' min'};
const ritmo=s=>{const tp=s.tp||[],c=tp.filter(x=>x>0).length;if(!c)return '';const med=Math.round(tp.reduce((a,b)=>a+b,0)/c/1000),lentas=tp.map((t,i)=>[t,s.ns[i]]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]);
 return `<p class="src">Tiempo medio: ${med} s por pregunta. Las más lentas: ${lentas.join(', ')}. Dentro del examen te sobran ${Math.round(EX.minutos*60/EX.preguntas)} s por pregunta.</p>`};
const nota=s=>{const ok=s.ns.filter((_,i)=>s.r[i]===0).length,v=(ok/s.ns.length*10).toFixed(1).replace('.',',');
 const f=B.map((b,k)=>{const ix=s.ns.map((n,i)=>[n,i]).filter(([n])=>bi(n)===k);return ix.length?`<tr><td>${esc(b[0])}</td><td>${ix.filter(([,i])=>s.r[i]===0).length} de ${ix.length}</td></tr>`:''}).join('');
 const e=s.ns.map((n,i)=>[n,s.r[i]]).filter(([,r])=>r!==0);
 return `<div class="card"><p class="t2">${v} sobre 10</p><p>${ok} aciertos de ${s.ns.length}. Nota sin restar por los fallos.</p>${ritmo(s)}<table class="res">${f}</table>${e.length?`<h2 style="margin:10px 0 0;font-size:20px">A repasar</h2><ul class="err">${e.map(([n,r])=>`<li><b>${n}. ${esc(q(n).t||q(n).q)}</b><span>${r==null?'Sin responder.':'Pusiste: '+esc(s.opts[s.ns.indexOf(n)][r])}</span>Correcta: ${esc(q(n).o[0])}</li>`).join('')}</ul>`:''}${histo()}<div class="row"><button type="button" class="main" data-sim>Otro simulacro</button>${nrep()?'<button type="button" data-fallos>Practicar las que fallo</button>':''}</div></div>`};
const toc=()=>{const s=G.sim;if(!s||s.fin)return;const t=Date.now();s.tp=s.tp||s.ns.map(()=>0);s.tp[s.i]+=Math.min(t-(s.u||t),120000);s.u=t};
const fin=()=>{const s=G.sim;toc();s.fin=1;conf=false;s.ns.forEach((n,i)=>{if(s.r[i]!==0)G.rep[n]=2;marca(n,s.r[i]===0,false)});const ok=s.ns.filter((_,i)=>s.r[i]===0).length;G.hist.push({t:Date.now(),ok,tot:s.ns.length,seg:Math.min(Math.round((Date.now()-s.t0)/1000),EX.minutos*60)});G.hist=G.hist.slice(-20)};
const render=()=>{
 const b=$('blo'),nr=nrep();b.innerHTML=`<option value="t">Todas (${D.length})</option><option value="r">Las que fallo (${nr})</option>`+B.map((x,i)=>`<option value="${i}">${esc(x[0])} (${x[2]-x[1]+1})</option>`).join('');b.value=G.blo;
 b.hidden=G.m==='examen'||G.m==='hoy';$('tapl').hidden=G.m!=='leer';$('rep').textContent=nr?'Por repasar: '+nr:'';
 for(const x of document.querySelectorAll('nav button'))x.setAttribute('aria-pressed',x.dataset.m===G.m);
 document.body.dataset.m=G.m;st.innerHTML=V[G.m]();clearInterval(tick);
 if(G.m==='examen'&&G.sim&&!G.sim.fin)tick=setInterval(()=>{if(Date.now()>G.sim.t0+EX.minutos*60000){fin();render()}else{const r=$('reloj');if(r)r.textContent=reloj(G.sim)}},5000);
 save()};
const oscuro=()=>G.tema?G.tema==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const tema=()=>{if(G.tema)document.documentElement.dataset.theme=G.tema;else delete document.documentElement.dataset.theme;$('tema').textContent=oscuro()?'Modo día':'Modo noche'};
const mover=k=>{const n=lista().length;if(!n)return;pos[G.blo]=((pos[G.blo]||0)+k+n)%n;render()};
const responder=o=>{if(T.pick!==null)return;T.pick=o;const n=T.cola[0],re=T.mal.has(n);if(o===0){marca(n,true,re);T.hechas.add(n);if(G.rep[n]&&--G.rep[n]<=0)delete G.rep[n]}else{marca(n,false);T.mal.add(n);G.rep[n]=2}render()};
const sigue=()=>{const n=T.cola.shift();if(T.pick!==0)T.cola.splice(Math.min(4,T.cola.length),0,n);T.pick=null;T.ord=null;render()};
document.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const k=x.dataset;
 if(x.id==='tema'){G.tema=oscuro()?'light':'dark';tema();save();return}
 if('m' in k){G.m=k.m;conf=false}
 else if('go' in k){mover(+k.go);return}
 else if('ver' in k)vis.add(+k.ver);
 else if('o' in k){responder(+k.o);return}
 else if('nx' in k){sigue();return}
 else if('re' in k)T=null;
 else if('plan' in k){const p=plan();T={plan:1,blo:G.blo,cola:mez(p.venc.concat(p.nuevas)),tot:p.venc.length+p.nuevas.length,hechas:new Set(),mal:new Set(),pick:null,ord:null};G.m='test'}
 else if('bt' in k){G.blo=k.bt;G.m='test';T=null}
 else if('exp' in k){cod=codigo();k_imp=false;msg='';if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(cod).then(()=>{msg='Copiado. Pégalo en el otro dispositivo.';render()},()=>{msg='No he podido copiar solo. Copia este código a mano.';render()})}else msg='Copia este código a mano.'}
 else if('imp' in k){k_imp=true;cod='';msg=''}
 else if('imp2' in k){msg=importar($('imp').value);if(msg[0]==='P'){k_imp=false;save()}}
 else if('todas' in k)G.blo='t';
 else if('fallos' in k){G.m='test';G.blo='r';T=null}
 else if('sim' in k){const ns=mez(D.map(d=>d.n)).slice(0,EX.preguntas);G.sim={ns,opts:ns.map(n=>opciones(q(n))),ord:ns.map(()=>mez([0,1,2,3])),r:ns.map(()=>null),i:0,t0:Date.now(),u:Date.now(),tp:ns.map(()=>0),fin:0}}
 else if('e' in k){toc();G.sim.r[G.sim.i]=+k.e}
 else if('ir' in k){toc();G.sim.i=+k.ir;conf=false}
 else if('fin' in k){if(k.fin!=='ya'&&G.sim.r.some(r=>r==null))conf=true;else fin()}
 else if('no' in k)conf=false;
 else if('print' in k){window.print();return}
 else if('abrir' in k||'cerrar' in k){const t=k.abrir;document.querySelectorAll('details.rc').forEach((x,ix)=>{const largo=x.querySelector('p')!==null;x.open=('abrir' in k)&&(t==='t'||(t==='l'&&largo)||(t==='c'&&!largo))});return}
 else return;
 render();if('m' in k||'fin' in k||'sim' in k||'plan' in k)scrollTo(0,0)});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='blo'){G.blo=t.value;T=null;vis.clear();render()}else if(t.id==='tap'){vis.clear();render()}else if(t.dataset.rep){if(t.checked)G.rep[t.dataset.rep]=2;else delete G.rep[t.dataset.rep];if(G.blo==='r')render();else{const nr=nrep();$('rep').textContent=nr?'Por repasar: '+nr:'';$('blo').options[1].textContent='Las que fallo ('+nr+')';save()}}});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||/SELECT|INPUT/.test(e.target.tagName))return;
 if(G.m==='leer'&&e.key==='ArrowRight')mover(1);else if(G.m==='leer'&&e.key==='ArrowLeft')mover(-1);
 else if(G.m==='test'&&T&&T.cola.length){const i='abcd1234'.indexOf(e.key.toLowerCase());if(i>=0&&e.key.length===1&&T.pick===null)responder(T.ord[i%4]);else if(e.key==='Enter'&&T.pick!==null&&e.target.tagName!=='BUTTON')sigue()}});
let tx=0,ty=0;st.addEventListener('touchstart',e=>{tx=e.changedTouches[0].clientX;ty=e.changedTouches[0].clientY},{passive:true});
st.addEventListener('touchend',e=>{if(G.m!=='leer')return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))mover(dx<0?1:-1)},{passive:true});
let cerr=[];
addEventListener('beforeprint',()=>{cerr=cerr.concat([...document.querySelectorAll('details.rc')].filter(x=>!x.open&&!x.querySelector('p')));cerr.forEach(x=>{x.open=true})});
addEventListener('afterprint',()=>{cerr.forEach(x=>{x.open=false});cerr=[]});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',tema);
tema();render();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
