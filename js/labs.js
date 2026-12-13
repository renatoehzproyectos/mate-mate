const el=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
const sl=(r,t,min,max,st,v,cb)=>{const d=el(`<label class=sl><span>${t}: <b>${v}</b></span><input type=range min=${min} max=${max} step=${st} value=${v}></label>`);const i=d.querySelector('input'),b=d.querySelector('b');i.oninput=()=>{b.textContent=i.value;cb(+i.value)};r.append(d)};
const AM='#FFB020',CY='#38D6C4',GR='#ffffff22';
const cv=(r)=>{const c=el('<canvas width=640 height=640></canvas>');r.append(c);return c.getContext('2d')};
const grid=(g,u,s)=>{g.fillStyle='#101530';g.fillRect(0,0,640,640);g.strokeStyle=GR;g.lineWidth=1;for(let i=-u;i<=u;i++){g.beginPath();g.moveTo((i+u)*s,0);g.lineTo((i+u)*s,640);g.moveTo(0,(i+u)*s);g.lineTo(640,(i+u)*s);g.stroke()}g.strokeStyle='#ffffff88';g.lineWidth=2;g.beginPath();g.moveTo(320,0);g.lineTo(320,640);g.moveTo(0,320);g.lineTo(640,320);g.stroke()};
const line=(g,x1,y1,x2,y2,c,w=4,d=[])=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(d);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.setLineDash([])};
export const labs={
potencias(r){let a=1,b=2,n=2;const sg=el('<div class=seg></div>'),o=el('<div></div>');
 [[1,2],[2,1],[2,3],[10,1]].forEach(([x,y],i)=>{const t=el(`<button>${y==1?x:x+'/'+y}</button>`);if(!i)t.className='on';t.onclick=()=>{a=x;b=y;sg.querySelectorAll('button').forEach(q=>q.className='');t.className='on';d()};sg.append(t)});
 r.append(sg);sl(r,'Exponente',-4,4,1,n,v=>{n=v;d()});r.append(o);
 function d(){const f=b==1?a:a+'/'+b,m=Math.abs(n),N=n>=0?a**m:b**m,D=n>=0?b**m:a**m;
  o.innerHTML=`<div class=big>(${f})<sup>${n}</sup> = ${D==1?N:N+'/'+D}</div><div class=sub>≈ ${+(N/D).toPrecision(4)}</div><div class=chips><span class=c>1</span>${Array.from({length:m},()=>`<span class=c>${n>0?'×':'÷'}${f}</span>`).join('')}</div>`}d()},
sistemas(r){const g=cv(r),o=el('<div class=big></div>'),v=[1,0,-1,3],S=640/12;r.append(o);
 const X=x=>(x+6)*S,Y=y=>(6-y)*S;
 [['Pendiente 1',-3,3,1,0],['Intercepto 1',-5,5,1,1],['Pendiente 2',-3,3,1,2],['Intercepto 2',-5,5,3,3]].forEach(([t,mn,mx,vv,i])=>sl(r,t,mn,mx,.5,v[i],x=>{v[i]=x;d()}));
 function d(){grid(g,6,S);line(g,X(-6),Y(-6*v[0]+v[1]),X(6),Y(6*v[0]+v[1]),AM);line(g,X(-6),Y(-6*v[2]+v[3]),X(6),Y(6*v[2]+v[3]),CY);
  if(v[0]==v[2]){o.textContent=v[1]==v[3]?'Infinitas soluciones: misma recta':'Sin solución: paralelas'}
  else{const x=(v[3]-v[1])/(v[0]-v[2]),y=v[0]*x+v[1];o.textContent=`Cruce en (${+x.toFixed(2)}, ${+y.toFixed(2)})`;g.fillStyle='#fff';g.beginPath();g.arc(X(x),Y(y),9,0,7);g.fill()}}d()},
homotecia(r){const g=cv(r),o=el('<div class=big></div>'),T=[[1,1],[3,1],[2,3]],S=32;r.append(o);
 const P=([x,y])=>[320+x*S,320-y*S];
 sl(r,'Factor k',-3,3,.5,2,k=>d(k));
 function d(k=2){grid(g,10,S);T.forEach(p=>{const a=P(p),b=P([p[0]*k,p[1]*k]);line(g,320,320,b[0],b[1],'#ffffff66',2,[6,6])});
  [[T,AM],[T.map(p=>[p[0]*k,p[1]*k]),CY]].forEach(([t,c])=>{g.strokeStyle=c;g.lineWidth=4;g.beginPath();t.forEach((p,i)=>{const q=P(p);i?g.lineTo(...q):g.moveTo(...q)});g.closePath();g.stroke()});
  g.fillStyle='#fff';g.beginPath();g.arc(320,320,7,0,7);g.fill();o.textContent=`k = ${k}: lados ×${Math.abs(k)}, área 2 → ${2*k*k}`}d()},
galton(r){const g=cv(r),o=el('<div class=big></div>'),sg=el('<div class=seg></div>');let c=Array(6).fill(0);r.append(sg,o);
 [['Soltar 10',10],['Soltar 100',100],['Reiniciar',0]].forEach(([t,n])=>{const b=el(`<button class=${n?'go':''}>${t}</button>`);b.onclick=()=>{if(!n)c=Array(6).fill(0);for(let i=0;i<n;i++){let s=0;for(let j=0;j<5;j++)s+=Math.random()<.5;c[s]++}d()};sg.append(b)});
 function d(){const t=c.reduce((a,b)=>a+b,0),m=Math.max(1,...c);g.fillStyle='#101530';g.fillRect(0,0,640,640);g.textAlign='center';g.font='28px sans-serif';
  c.forEach((n,i)=>{const h=n/m*480,x=i*106+8;g.fillStyle=i==2||i==3?AM:CY;g.fillRect(x,600-h,90,h);g.fillStyle='#fff';g.fillText(t?Math.round(n/t*100)+'%':'',x+45,590-h);g.fillText(i,x+45,634)});
  o.textContent=`Bolitas: ${t}. Casillero = nº de derechas`}d()}};
