// Motor común de todos los cuestionarios. Los datos llegan en window.CUESTIONARIO (carpeta datos/).
{
const C=window.CUESTIONARIO,EX=C.examen,B=C.bloques,P=C.parejas;
const D=C.preguntas.map(p=>({n:p.n,q:p.pregunta,k:p.tema,c:p.chuleta,b:p.titular,l:p.linea,d:p.partes,x:p.ayuda,t:p.enunciadoTest,o:p.opciones,w:p.explicacion,f:p.fuente,z:p.aviso}));
const $=i=>document.getElementById(i),st=$('st'),KEY='iabd-'+C.id;
document.title=C.titulo+' - IABD';$('titulo').textContent=C.titulo;$('sub').textContent=C.subtitulo;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let G={rep:{},m:'leer',blo:'t',tema:'',sim:null};
try{G=Object.assign(G,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};
const mez=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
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
const V={
leer(){const ls=lista();if(!ls.length)return vacio();let i=Math.min(pos[G.blo]||0,ls.length-1);pos[G.blo]=i;const d=q(ls[i]),h=tapada(d.n);
 return `<div class="card" id="carta"><p class="q"><b>${d.n}</b>${esc(d.q)}</p><div class="a">${h?btnVer(d.n):resp(d)}</div>${h?'':ayuda(d)+(d.z?`<p class="warn"><b>Ojo:</b> ${esc(d.z)}</p>`:'')}<div class="navr"><button type="button" data-go="-1">Anterior</button><div class="mid"><label class="chk"><input type="checkbox" data-rep="${d.n}" ${G.rep[d.n]?'checked':''}> Repasar luego</label><span class="src">${i+1} de ${ls.length}. ${esc(d.f)}</span></div><button type="button" class="main" data-go="1">Siguiente</button></div></div>`},
parejas(){const b=G.blo,ps=P.filter(p=>b==='t'||b==='r'||p[0]===+b);
 return ps.length?`<div class="pairs">${ps.map(p=>`<div class="pair"><div><b>${esc(p[1])}</b>${esc(p[2])}</div><div><b>${esc(p[3])}</b>${esc(p[4])}</div></div>`).join('')}</div>`:`<div class="card"><p>En este bloque no hay conceptos que se confundan entre sí.</p><div class="row"><button type="button" class="main" data-todas>Ver todas las parejas</button></div></div>`},
test(){if(!T||T.blo!==G.blo){const ls=lista();if(!ls.length)return vacio();T={blo:G.blo,cola:mez(ls),tot:ls.length,hechas:new Set(),mal:new Set(),pick:null,ord:null}}
 if(!T.cola.length)return `<div class="card"><p class="t2">${T.tot-T.mal.size} de ${T.tot} a la primera</p><p>${T.mal.size?'Las que has fallado se quedan en "Las que fallo".':'Sin fallos.'}</p><div class="row"><button type="button" class="main" data-re>Repetir</button>${nrep()?'<button type="button" data-fallos>Practicar las que fallo</button>':''}</div></div>`;
 const d=q(T.cola[0]),f=T.pick!==null;if(!T.ord)T.ord=mez([0,1,2,3]);
 return `<div class="card"><div class="st"><span>Pregunta ${d.n}</span><span>Quedan ${T.cola.length}</span></div><div class="barra"><i style="width:${T.hechas.size/T.tot*100}%"></i></div><p class="tq">${esc(d.t||d.q)}</p><div class="opts">${T.ord.map((o,i)=>`<button type="button" data-o="${o}" ${f?'disabled':''} class="${f?(o===0?'ok':o===T.pick?'ko':''):''}"><b>${'ABCD'[i]}</b><span>${esc(d.o[o])}</span><span>${f?(o===0?'Correcta':o===T.pick?'La tuya':''):''}</span></button>`).join('')}</div>${f?`<p class="why">${T.pick===0?'':'<b>Esta volverá a salir.</b> '}${esc(d.w||expl(d))}</p>${d.z?`<p class="warn"><b>Ojo:</b> ${esc(d.z)}</p>`:''}<div class="row"><button type="button" class="main" data-nx>Siguiente</button></div>`:''}</div>`},
examen(){const s=G.sim;
 if(!s)return `<div class="card"><p class="t2">Simulacro</p><p class="sub">${EX.preguntas} preguntas al azar de las ${D.length} y ${EX.minutos} minutos. No te digo si aciertas hasta el final.</p><div class="row"><button type="button" class="main" data-sim>Empezar</button></div></div>`;
 if(s.fin)return nota(s);
 const n=s.ns[s.i],d=q(n);
 return `<div class="card"><div class="st"><span>Pregunta ${s.i+1} de ${s.ns.length}</span><b id="reloj">${reloj(s)}</b></div><p class="tq">${esc(d.t||d.q)}</p><div class="opts">${s.ord[s.i].map((o,i)=>`<button type="button" data-e="${o}" aria-pressed="${s.r[s.i]===o}" class="${s.r[s.i]===o?'sel':''}"><b>${'ABCD'[i]}</b><span>${esc(d.o[o])}</span><span></span></button>`).join('')}</div><div class="navr"><button type="button" data-ir="${s.i-1}" ${s.i?'':'disabled'}>Anterior</button>${s.i<s.ns.length-1?`<button type="button" class="main" data-ir="${s.i+1}">Siguiente</button>`:'<button type="button" class="main" data-fin>Entregar</button>'}</div><div class="num">${s.ns.map((_,i)=>`<button type="button" data-ir="${i}" class="${s.r[i]!=null?'hecha':''}" ${i===s.i?'aria-current="true"':''} aria-label="Ir a la ${i+1}${s.r[i]!=null?', respondida':''}">${i+1}</button>`).join('')}</div>${conf?`<p class="warn"><b>Te faltan ${s.ns.filter((_,i)=>s.r[i]==null).length} por responder.</b></p><div class="row"><button type="button" class="main" data-fin="ya">Entregar así</button><button type="button" data-no>Seguir</button></div>`:s.i<s.ns.length-1?'<div class="row"><button type="button" data-fin>Entregar ya</button></div>':''}</div>`},
chuleta(){const ls=lista();if(!ls.length)return vacio();let h='';B.forEach(b=>{const fs=ls.filter(n=>n>=b[1]&&n<=b[2]);if(fs.length)h+=`<h2>${esc(b[0])}</h2><div class="cols">${fs.map(n=>{const d=q(n);return `<div class="fila"><i>${n}</i><div><span>${esc(d.k)}</span>${tapada(n)?btnVer(n):`<b>${esc(d.c)}</b>`}</div></div>`}).join('')}</div>`});
 return `<div class="chu"><div class="row noprint"><button type="button" data-print>Imprimir</button></div>${h}</div>`}
};
const expl=d=>d.l?(d.b&&d.l.length<50?d.b+'. '+d.l:d.l):d.d.map(p=>p[0]+': '+p[1]).join('. ')+'.';
const reloj=s=>{const r=Math.max(0,Math.ceil((s.t0+EX.minutos*60000-Date.now())/60000));return 'Quedan '+r+' min'};
const nota=s=>{const ok=s.ns.filter((_,i)=>s.r[i]===0).length,v=(ok/s.ns.length*10).toFixed(1).replace('.',',');
 const f=B.map((b,k)=>{const ix=s.ns.map((n,i)=>[n,i]).filter(([n])=>bi(n)===k);return ix.length?`<tr><td>${esc(b[0])}</td><td>${ix.filter(([,i])=>s.r[i]===0).length} de ${ix.length}</td></tr>`:''}).join('');
 const e=s.ns.map((n,i)=>[n,s.r[i]]).filter(([,r])=>r!==0);
 return `<div class="card"><p class="t2">${v} sobre 10</p><p>${ok} aciertos de ${s.ns.length}. Nota sin restar por los fallos.</p><table class="res">${f}</table>${e.length?`<h2 style="margin:10px 0 0;font-size:20px">A repasar</h2><ul class="err">${e.map(([n,r])=>`<li><b>${n}. ${esc(q(n).t||q(n).q)}</b><span>${r==null?'Sin responder.':'Pusiste: '+esc(q(n).o[r])}</span>Correcta: ${esc(q(n).o[0])}</li>`).join('')}</ul>`:''}<div class="row"><button type="button" class="main" data-sim>Otro simulacro</button>${nrep()?'<button type="button" data-fallos>Practicar las que fallo</button>':''}</div></div>`};
const fin=()=>{const s=G.sim;s.fin=1;conf=false;s.ns.forEach((n,i)=>{if(s.r[i]!==0)G.rep[n]=2})};
const render=()=>{
 const b=$('blo'),nr=nrep();b.innerHTML=`<option value="t">Todas (${D.length})</option><option value="r">Las que fallo (${nr})</option>`+B.map((x,i)=>`<option value="${i}">${esc(x[0])} (${x[2]-x[1]+1})</option>`).join('');b.value=G.blo;
 b.hidden=G.m==='examen';$('tapl').hidden=!(G.m==='leer'||G.m==='chuleta');$('rep').textContent=nr?'Por repasar: '+nr:'';
 for(const x of document.querySelectorAll('nav button'))x.setAttribute('aria-pressed',x.dataset.m===G.m);
 document.body.dataset.m=G.m;st.innerHTML=V[G.m]();clearInterval(tick);
 if(G.m==='examen'&&G.sim&&!G.sim.fin)tick=setInterval(()=>{if(Date.now()>G.sim.t0+EX.minutos*60000){fin();render()}else{const r=$('reloj');if(r)r.textContent=reloj(G.sim)}},5000);
 save()};
const oscuro=()=>G.tema?G.tema==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const tema=()=>{if(G.tema)document.documentElement.dataset.theme=G.tema;else delete document.documentElement.dataset.theme;$('tema').textContent=oscuro()?'Modo día':'Modo noche'};
const mover=k=>{const n=lista().length;if(!n)return;pos[G.blo]=((pos[G.blo]||0)+k+n)%n;render()};
const responder=o=>{if(T.pick!==null)return;T.pick=o;const n=T.cola[0];if(o===0){T.hechas.add(n);if(G.rep[n]&&--G.rep[n]<=0)delete G.rep[n]}else{T.mal.add(n);G.rep[n]=2}render()};
const sigue=()=>{const n=T.cola.shift();if(T.pick!==0)T.cola.splice(Math.min(4,T.cola.length),0,n);T.pick=null;T.ord=null;render()};
document.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;const k=x.dataset;
 if(x.id==='tema'){G.tema=oscuro()?'light':'dark';tema();save();return}
 if('m' in k){G.m=k.m;conf=false}
 else if('go' in k){mover(+k.go);return}
 else if('ver' in k)vis.add(+k.ver);
 else if('o' in k){responder(+k.o);return}
 else if('nx' in k){sigue();return}
 else if('re' in k)T=null;
 else if('todas' in k)G.blo='t';
 else if('fallos' in k){G.m='test';G.blo='r';T=null}
 else if('sim' in k){const ns=mez(D.map(d=>d.n)).slice(0,EX.preguntas);G.sim={ns,ord:ns.map(()=>mez([0,1,2,3])),r:ns.map(()=>null),i:0,t0:Date.now(),fin:0}}
 else if('e' in k)G.sim.r[G.sim.i]=+k.e;
 else if('ir' in k){G.sim.i=+k.ir;conf=false}
 else if('fin' in k){if(k.fin!=='ya'&&G.sim.r.some(r=>r==null))conf=true;else fin()}
 else if('no' in k)conf=false;
 else if('print' in k){window.print();return}
 else return;
 render();if('m' in k||'fin' in k||'sim' in k)scrollTo(0,0)});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='blo'){G.blo=t.value;T=null;vis.clear();render()}else if(t.id==='tap'){vis.clear();render()}else if(t.dataset.rep){if(t.checked)G.rep[t.dataset.rep]=2;else delete G.rep[t.dataset.rep];if(G.blo==='r')render();else{const nr=nrep();$('rep').textContent=nr?'Por repasar: '+nr:'';$('blo').options[1].textContent='Las que fallo ('+nr+')';save()}}});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||/SELECT|INPUT/.test(e.target.tagName))return;
 if(G.m==='leer'&&e.key==='ArrowRight')mover(1);else if(G.m==='leer'&&e.key==='ArrowLeft')mover(-1);
 else if(G.m==='test'&&T&&T.cola.length){const i='abcd1234'.indexOf(e.key.toLowerCase());if(i>=0&&e.key.length===1&&T.pick===null)responder(T.ord[i%4]);else if(e.key==='Enter'&&T.pick!==null&&e.target.tagName!=='BUTTON')sigue()}});
let tx=0,ty=0;st.addEventListener('touchstart',e=>{tx=e.changedTouches[0].clientX;ty=e.changedTouches[0].clientY},{passive:true});
st.addEventListener('touchend',e=>{if(G.m!=='leer')return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))mover(dx<0?1:-1)},{passive:true});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',tema);
tema();render();
}
