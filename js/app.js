import {U,L} from './data.js';
import {labs} from './labs.js';
const app=document.getElementById('app'),DAY=864e5;
const P={get(){try{return JSON.parse(localStorage.getItem('am1')||'{}')}catch{return{}}},set(o){try{localStorage.setItem('am1',JSON.stringify(o))}catch{}}};
const num=s=>{s=String(s).trim().replace(',','.');if(s.includes('/')){const[a,b]=s.split('/');return a/b}return parseFloat(s)};
const ok=(t,v)=>Math.abs(num(v)-t.ans)<=(t.tol||1e-9);
function home(){const p=P.get();
 app.innerHTML=`<h1>Mate 1° medio</h1><p class=mut>Explora, descubre la regla, valídala. Cada lección parte de un laboratorio.</p>`+
 U.map(u=>`<h2>Unidad ${u.n} (${u.h} h)</h2>`+u.oa.map(([n,t])=>{const d=p.d&&p.d[n],cl=d?(Date.now()-d>2*DAY?'rev':'done'):L[n]?'lab':'';
  return `<a class="card ${cl}" href="#oa${n}"><b>OA ${n}</b><span>${t}</span><small>${cl=='rev'?'repasar':cl=='done'?'listo':L[n]?'lab':'pronto'}</small></a>`}).join('')).join('')}
function lesson(n){const l=L[n],t=U.flatMap(u=>u.oa).find(o=>o[0]==n)[1],steps=['Explora','Hipótesis','Valida','Reto'];let f=0;
 app.innerHTML=`<a class=back href="#">‹ Todas las lecciones</a><h1>${t}</h1><div id=v></div><nav>${steps.map((s,i)=>`<button data-i=${i}>${s}</button>`).join('')}</nav>`;
 app.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{f=+b.dataset.i;show()});
 const v=app.querySelector('#v');
 function ask(q,key){const w=f==2?v.querySelector('#q'):v;w.innerHTML=`<p>${q.q}</p><input type=text inputmode=decimal id=a autocomplete=off><button class=go id=g>Comprobar</button><div id=fb></div>`;
  w.querySelector('#g').onclick=()=>{const fb=w.querySelector('#fb'),good=ok(q,w.querySelector('#a').value);
   if(good&&key=='reto'){const p=P.get();p.d=p.d||{};p.d[n]=Date.now();P.set(p)}
   fb.className='fb '+(good?'ok':'no');fb.textContent=good?(key=='reto'?'Correcto. Vuelve en 2 días: lo repasarás desde memoria.':'Tu regla predice bien. Ahora prueba el reto.'):'No coincide. Vuelve a Explora, cambia una sola variable y rehaz tu regla.'}}
 function show(){app.querySelectorAll('nav button').forEach((b,i)=>b.classList.toggle('on',i==f));const p=P.get();
  if(!l){v.innerHTML='<div class=fb>Esta lección aún no tiene laboratorio. Se agrega en data.js y labs.js.</div>';return}
  if(f==0){v.innerHTML=`<p>${l.explore}</p><div id=lab></div>`;labs[l.lab](v.querySelector('#lab'))}
  if(f==1){v.innerHTML=`<p>Escribe con tus palabras la regla que descubriste. Solo tú la ves.</p><textarea id=h></textarea><button class=go id=s>Guardar y validar</button>`;
   const h=v.querySelector('#h');h.value=(p.h||{})[n]||'';v.querySelector('#s').onclick=()=>{const q=P.get();q.h=q.h||{};q.h[n]=h.value;P.set(q);f=2;show()}}
  if(f==2){v.innerHTML='<div class=fb><span class=mut>Tu regla:</span><br><span id=r></span></div><div id=q></div>';v.querySelector('#r').textContent=(p.h||{})[n]||'(aún sin escribir)';ask(l.test,'test');}
  if(f==3)ask(l.reto,'reto')}
 show()}
const route=()=>{const m=location.hash.match(/oa(\d+)/);m?lesson(+m[1]):home();scrollTo(0,0)};
addEventListener('hashchange',route);route();
