// Figuras animadas de cada ejercicio (vista de lado, mirando a la derecha).
// Ángulos en grados: 0 = hacia abajo, 90 = hacia adelante, 180 = hacia arriba, -90 = hacia atrás.
// Pose: t torso (cadera→hombro), h cabeza, a [hombro1, codo1, hombro2, codo2], l [cadera1, rodilla1, cadera2, rodilla2].
// El brazo/pierna 1 es el cercano (claro), el 2 el lejano (gris).
(function(){
const LEN={T:50,U:28,F:26,H:34,S:34};
const D=a=>{const r=a*Math.PI/180;return[Math.sin(r),Math.cos(r)]};
const add=(o,a,l)=>{const d=D(a);return[o[0]+d[0]*l,o[1]+d[1]*l]};

const EX={
 caminar:{an:['hip',92],fl:168,prop:'tread',P:1100,
  A:{t:174,a:[-30,-5,30,70],l:[25,5,-25,-45]},B:{t:174,a:[30,70,-30,-5],l:[-25,-45,25,5]}},
 eliptica:{an:['hip',88],fl:160,prop:'ellip',P:1500,
  A:{t:172,a:[55,115,30,105],l:[22,-12,-14,8]},B:{t:172,a:[30,105,55,115],l:[-14,8,22,-12]}},
 sentadilla:{an:['foot',110],P:2600,
  A:{t:180,a:[5,5,0,0],l:[0,0,0,0]},B:{t:140,a:[95,95,90,90],l:[85,-25,80,-25]}},
 goblet:{an:['foot',110],P:2600,prop:'db1',
  A:{t:178,a:[25,165,25,165],l:[0,0,0,0]},B:{t:150,a:[45,170,45,170],l:[85,-25,80,-25]}},
 lagartija:{an:['knee',52],P:2400,
  A:{t:130,a:[0,0,0,0],l:[-50,-90,-50,-90]},B:{t:111,a:[-70,40,-70,40],l:[-69,-90,-69,-90]}},
 puente:{an:['foot',142],P:2400,
  A:{t:-90,h:-90,a:[90,90,90,90],l:[135,45,130,45]},B:{t:-66,h:-90,a:[90,90,90,90],l:[114,5,112,5]}},
 plancha:{an:['foot',36],P:3000,
  A:{t:109,a:[0,90,0,90],l:[-71,-71,-71,-71]},B:{t:110.5,a:[0,90,0,90],l:[-69.5,-69.5,-69.5,-69.5]}},
 abdominal:{an:['foot',150],P:2400,
  A:{t:-90,h:-95,a:[95,95,95,95],l:[135,45,130,45]},B:{t:-125,h:-115,a:[110,105,110,105],l:[135,45,130,45]}},
 remo:{an:['hip',78],P:2400,prop:'bench db1',
  A:{t:105,a:[0,0,30,-15],l:[0,0,0,-90]},B:{t:105,a:[-98,0,30,-15],l:[0,0,0,-90]}},
 press:{an:['foot',100],P:2400,prop:'db2',sc:.82,
  A:{t:180,a:[25,180,25,180],l:[0,0,0,0]},B:{t:180,a:[178,178,175,175],l:[0,0,0,0]}},
 remoliga:{an:['foot',80],P:2400,prop:'band',
  A:{t:178,a:[88,90,85,90],l:[5,-5,5,-5]},B:{t:180,a:[-40,90,-38,90],l:[5,-5,5,-5]}},
 bicho:{an:['hip',112],P:2600,
  A:{t:-90,h:-90,a:[180,180,180,180],l:[180,90,180,90]},B:{t:-90,h:-90,a:[265,265,180,180],l:[180,90,95,95]}},
 rodillas:{an:['hip',100],P:800,
  A:{t:176,a:[-35,-5,45,140],l:[95,5,-5,-10]},B:{t:176,a:[45,140,-35,-5],l:[-5,-10,95,5]}},
 escalador:{an:['hand',140],P:900,
  A:{t:117,a:[0,0,0,0],l:[55,-70,-63,-63]},B:{t:117,a:[0,0,0,0],l:[-63,-63,55,-70]}},
 zancada:{an:['foot',132],P:2600,
  A:{t:180,a:[10,10,-10,-10],l:[30,30,-30,-30]},B:{t:178,a:[10,10,-10,-10],l:[85,0,-10,-80]}},
 estirar:{an:['foot',96],P:3600,sc:.82,
  A:{t:180,a:[178,178,178,178],l:[0,0,0,0]},B:{t:35,h:20,a:[0,0,0,0],l:[0,0,0,0]}}
};

function raw(p){
  const hip=[0,0],sh=add(hip,p.t,LEN.T),hd=add(sh,p.h==null?p.t:p.h,17);
  const arm=(s,e)=>{const el=add(sh,s,LEN.U);return[el,add(el,e,LEN.F)]};
  const leg=(h,k)=>{const kn=add(hip,h,LEN.H);return[kn,add(kn,k,LEN.S)]};
  return{hip,sh,hd,a1:arm(p.a[0],p.a[1]),a2:arm(p.a[2],p.a[3]),l1:leg(p.l[0],p.l[1]),l2:leg(p.l[2],p.l[3]),k1:p.l[1],k2:p.l[3]};
}
function place(ex,p){
  const q=raw(p),fl=ex.fl||176;
  const ap={foot:q.l1[1],knee:q.l1[0],hand:q.a1[1],hip:q.hip}[ex.an[0]];
  const dx=ex.an[1]-ap[0];
  const ext=[[q.l1[0],4.5],[q.l1[1],4.5],[q.l2[0],4.5],[q.l2[1],4.5],[q.a1[0],4.5],[q.a1[1],4.5],[q.a2[0],4.5],[q.a2[1],4.5],[q.hip,6.5],[q.sh,6.5],[q.hd,11]];
  const dy=fl-Math.max(...ext.map(([pt,r])=>pt[1]+r));
  const m=pt=>[pt[0]+dx,pt[1]+dy];
  return{hip:m(q.hip),sh:m(q.sh),hd:m(q.hd),a1:q.a1.map(m),a2:q.a2.map(m),l1:q.l1.map(m),l2:q.l2.map(m),k1:q.k1,k2:q.k2,fl};
}
const f=n=>n.toFixed(1);
const pl=(pts,w,c,o)=>`<polyline points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o?` opacity="${o}"`:''}/>`;
function foot(an,k,c,o){return Math.abs(k)<70?pl([an,[an[0]+9,an[1]]],7,c,o):''}
function body(q,ink,far,o){
  return pl([q.sh,...q.a2],8,far,o)+pl([q.hip,...q.l2],9,far,o)+foot(q.l2[1],q.k2,far,o)+
    pl([q.hip,q.sh],13,ink,o)+`<circle cx="${f(q.hd[0])}" cy="${f(q.hd[1])}" r="11" fill="${ink}"${o?` opacity="${o}"`:''}/>`+
    pl([q.hip,...q.l1],9,ink,o)+foot(q.l1[1],q.k1,ink,o)+pl([q.sh,...q.a1],8,ink,o);
}
const db=(p,c)=>`<rect x="${f(p[0]-9)}" y="${f(p[1]-2.5)}" width="18" height="5" rx="2" fill="#8a8a8e"/><rect x="${f(p[0]-11)}" y="${f(p[1]-6)}" width="6" height="12" rx="2" fill="${c}"/><rect x="${f(p[0]+5)}" y="${f(p[1]-6)}" width="6" height="12" rx="2" fill="${c}"/>`;
function back(ex,q,q0){
  const fl=q.fl,pr=ex.prop||'';let s='';
  if(pr.includes('tread'))s+=`<rect x="30" y="${fl+1}" width="138" height="10" rx="5" fill="#2a2a2e"/><line x1="160" y1="${fl}" x2="150" y2="88" stroke="#3a3a3e" stroke-width="6" stroke-linecap="round"/><rect x="134" y="80" width="30" height="12" rx="3" fill="#3a3a3e"/>`;
  if(pr.includes('ellip'))s+=`<rect x="20" y="${fl+8}" width="160" height="8" rx="4" fill="#2a2a2e"/><line x1="162" y1="${fl+8}" x2="150" y2="78" stroke="#3a3a3e" stroke-width="6" stroke-linecap="round"/>`+[q.l2[1],q.l1[1]].map(p=>`<rect x="${f(p[0]-12)}" y="${f(p[1]+3)}" width="26" height="6" rx="3" fill="#4a4a4e"/>`).join('');
  if(pr.includes('bench')){const top=Math.max(q0.l2[0][1]+4.5,q0.a2[1][1]+4.5);const x1=q0.l2[1][0]-8,x2=q0.a2[1][0]+14;s+=`<rect x="${f(x1)}" y="${f(top)}" width="${f(x2-x1)}" height="10" rx="3" fill="#3a3a3e"/><rect x="${f(x1+8)}" y="${f(top+10)}" width="7" height="${f(176-top-10)}" fill="#2a2a2e"/><rect x="${f(x2-15)}" y="${f(top+10)}" width="7" height="${f(176-top-10)}" fill="#2a2a2e"/>`}
  if(pr.includes('band'))s+=`<rect x="184" y="40" width="8" height="${fl-40}" fill="#3a3a3e"/>`;
  return s;
}
function front(ex,q,ink){
  const pr=ex.prop||'';let s='';
  if(pr.includes('band')){const y=q.sh[1]+28;s=pl([q.a2[1],[186,y]],3,'#2f6bff')+pl([q.a1[1],[186,y]],3,'#ff6a13')}
  if(pr.includes('db1'))s+=db(q.a1[1],'#c9c9c5');
  if(pr.includes('db2'))s+=db(q.a2[1],'#6a6a6e')+db(q.a1[1],'#c9c9c5');
  return s;
}
const lerp=(A,B,s)=>{const L=(x,y)=>x+(y-x)*s;return{t:L(A.t,B.t),h:L(A.h==null?A.t:A.h,B.h==null?B.t:B.h),a:A.a.map((v,i)=>L(v,B.a[i])),l:A.l.map((v,i)=>L(v,B.l[i]))}};
const xs=q=>[q.hip,q.sh,...q.a1,...q.a2,...q.l1,...q.l2].map(p=>p[0]).concat([q.hd[0]-11,q.hd[0]+11]);
const OX={};
function offset(id){
  if(id in OX)return OX[id];
  const ex=EX[id];if(/tread|ellip|band/.test(ex.prop||''))return OX[id]=0;
  const v=[...xs(place(ex,ex.A)),...xs(place(ex,ex.B))];
  return OX[id]=100-(Math.min(...v)+Math.max(...v))/2;
}
function frame(id,s,ink){
  const ex=EX[id],q0=place(ex,ex.A),q=place(ex,lerp(ex.A,ex.B,s)),qe=place(ex,ex.B);
  return `<line x1="8" y1="${ex.fl||176}" x2="192" y2="${ex.fl||176}" stroke="#2e2e32" stroke-width="2"/><g transform="translate(${offset(id).toFixed(1)},0)${ex.sc?` translate(100,${ex.fl||176}) scale(${ex.sc}) translate(-100,-${ex.fl||176})`:''}">`+back(ex,q,q0)+
    body(qe,ink,ink,.13)+body(q,ink,'#77777b')+front(ex,q,ink)+'</g>';
}
const ease=x=>{const tri=x<.5?x*2:2-x*2;const v=Math.min(1,Math.max(0,(tri-.12)/.76));return v*v*(3-2*v)};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=0;
function tick(ts){
  if(ts-last>33){last=ts;
    document.querySelectorAll('svg[data-fig]').forEach(el=>{const id=el.dataset.fig;if(!EX[id])return;el.innerHTML=frame(id,ease((ts%EX[id].P)/EX[id].P),'#f3f3f1')});
  }
  requestAnimationFrame(tick);
}
function still(){document.querySelectorAll('svg[data-fig]:not([data-done])').forEach(el=>{if(EX[el.dataset.fig]){el.dataset.done=1;el.innerHTML=frame(el.dataset.fig,0,'#f3f3f1')}})}
window.FIG={EX,frame,start(){if(reduce){still();new MutationObserver(still).observe(document.body,{childList:true,subtree:true})}else requestAnimationFrame(tick)}};
})();
