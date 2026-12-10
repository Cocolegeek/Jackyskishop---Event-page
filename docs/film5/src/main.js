import {THREE,V,W,H,cl,lerp,prog,eo,eo5,eio,ebk,smooth,rnd,scene,camera,renderer,loadTex,loadImg} from './core.js';
import {buildBoutique,ZONES} from './boutique.js';
await document.fonts.load('italic 350 100px Fraunces');for(const w of [400,500,600,700])await document.fonts.load(w+' 30px Inter');
const A0={};
A0.logoW=await loadImg('/repo/assets/logo-blanc.png');A0.logoWT=await loadTex('/repo/assets/logo-blanc.png');A0.logoN=await loadImg('/repo/assets/logo-nuit.png');
const bout=await buildBoutique(A0);scene.add(bout.root);scene.fog=new THREE.Fog('#e6eef6',50,130);
const LOGO=A0.logoN;

/* ===== moteur : tout est une fonction du temps ===== */
const BAR=1.6,T0=.8345,tb=e=>T0+BAR*e;
const ui=document.getElementById('ui'),bgEl=document.getElementById('bg'),skyEl=document.getElementById('sky');
const blobs=[['#dbe7f6',1000,'8%','-8%'],['#f1e6d8',800,'62%','55%'],['#e3eef4',700,'-6%','60%']].map(([c,s,x,y])=>{const d=document.createElement('div');d.className='blob';d.style.cssText=`width:${s}px;height:${s}px;background:${c};left:${x};top:${y};opacity:.75`;bgEl.appendChild(d);return d});
const CUES=[];const cue=(t,k,g=1,p=0)=>CUES.push([+t.toFixed(3),k,g,p]);
const scenes=[];let cur=null;
function SC(name,e0,e1,o={}){const el=document.createElement('div');el.className='sc';ui.appendChild(el);cur={name,e0,e1,t0:tb(e0),t1:tb(e1),el,els:[],ticks:[],drift:o.drift===undefined?1:o.drift,...o};scenes.push(cur);if(!o.nosfx)cue(cur.t0-.12,'sc',1);return cur}
function A(html,css,at,o={}){const el=document.createElement('div');el.className='el '+(o.cls||'');el.style.cssText=css;el.innerHTML=html;cur.el.appendChild(el);
  const it={el,t0:tb(at),t1:o.until!==undefined?tb(o.until):cur.t1+1,anim:o.anim||'up',d:o.d||.6,ease:o.ease||eo,dx:o.dx===undefined?60:o.dx,dy:o.dy===undefined?34:o.dy,tf:o.tf||'',until:o.until!==undefined};
  cur.els.push(it);if(o.sfx)cue(it.t0,o.sfx,o.g||1,o.pan||0);return el}
const tick=f=>cur.ticks.push(f);
function updateEls(sc,t){
  for(const it of sc.els){const {el}=it;if(t<it.t0-.001){el.style.opacity=0;continue}
    const p=it.ease(prog(t,it.t0,it.d));const po=it.until?1-prog(t,it.t1-.3,.3):1;let tr='';
    switch(it.anim){case 'up':tr=`translateY(${(1-p)*it.dy}px)`;break;case 'left':tr=`translateX(${-(1-p)*it.dx}px)`;break;case 'right':tr=`translateX(${(1-p)*it.dx}px)`;break;
      case 'pop':{const q=ebk(prog(t,it.t0,it.d));tr=`scale(${.6+.4*q})`;break}case 'sx':tr=`scaleX(${p})`;break;case 'sy':tr=`scaleY(${p})`;break;case 'fade':break}
    el.style.opacity=it.anim==='pop'?Math.min(1,p*2.2)*po:p*po;el.style.transform=tr+' '+it.tf;if(it.anim==='sx')el.style.transformOrigin='0 50%';if(it.anim==='sy')el.style.transformOrigin='50% 0'}}
const NF=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
const CHC={email:'#2f7de1',seo:'#14a37f',influence:'#8b5cf6',social:'#f0523d',qr:'#e8a317',direct:'#6b7785'};
const head=(txt,e)=>A(`<div class="h2" style="white-space:nowrap">${txt}</div>`,'left:120px;top:90px',e,{});
const cvs=(w,h,css,at,fn)=>{const el=A(`<canvas width="${w}" height="${h}"></canvas>`,css,at,{anim:'fade',d:.5});const c=el.firstChild,g=c.getContext('2d');tick(t=>{g.clearRect(0,0,w,h);fn(g,t)});return el};
const E=(x)=>x<0?0:x>1?1:x,eioQ=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const bez=(P,s)=>{const u=1-s;return [u*u*u*P[0]+3*u*u*s*P[2]+3*u*s*s*P[4]+s*s*s*P[6],u*u*u*P[1]+3*u*u*s*P[3]+3*u*s*s*P[5]+s*s*s*P[7]]};
const rcue=(list,t0,stepMin,kind,g)=>{let last=-9;list.sort((a,b)=>a-b).forEach(t=>{if(t-last>=stepMin){cue(t,kind,g);last=t}})};

/* ---------- 0. Ouverture (rapide) ---------- */
function titleScene(e0,e1,fin){
  SC(fin?'final':'title',e0,e1,{drift:0});
  A(`<img src="/repo/assets/logo-nuit.png" style="height:92px;display:block">`,'left:120px;top:64px',e0+.1,{anim:'fade',d:.4});
  A(`<span class="pill">Samedi 30 janvier 2027 · Avoriaz</span>`,'left:120px;top:330px',e0+(fin?.5:.55),{sfx:'pop',d:.4});
  A(`<div class="h1" style="white-space:nowrap;font-size:150px">L'Atelier</div>`,'left:120px;top:400px',e0+0,{d:.7,sfx:'hit',g:.9,dy:70});
  A(`<div class="h1" style="white-space:nowrap;font-size:150px">des champions</div>`,'left:120px;top:545px',e0+.2,{d:.7,dy:70});
  A(fin?`<span class="chip" style="font-size:30px;background:var(--encre);color:#fff;padding:14px 26px">cocolegeek.github.io/Jackyskishop---Event-page</span>`:`<div class="p" style="font-size:44px">Diagnostic gratuit de vos skis</div>`,'left:120px;top:'+(fin?'790':'770')+'px',e0+(fin?1.2:1.0),{d:.5,sfx:fin?'pop':''});
  A(`<div class="shot" style="left:0;top:0;width:740px;height:860px"><img src="/repo/assets/photos/facade.jpg"></div>`,'left:1060px;top:110px',e0+.1,{anim:'right',dx:160,d:.9});
  if(fin)A(`<div style="font:400 24px Inter;color:var(--doux)">Exercice pédagogique · Sorbonne, M2 Marketing digital · Musique : « Epic No Copyright Trailer Music · Powerful Action Synths » par ArcticFoxMusic</div>`,'left:120px;top:1010px;white-space:nowrap',e0+2,{anim:'fade'});
}
titleScene(0,2.5,false);

/* ---------- 1. Objectif : une jauge qui se remplit ---------- */
SC('objectif',2.5,9);
head('L\'objectif',2.55);
const n120=A(`<div style="display:flex;align-items:baseline;gap:24px"><span class="nm" style="font-size:200px;color:var(--encre)">0</span><span style="font:600 46px Inter;color:var(--encre)">ventes en 14 jours</span></div>`,'left:120px;top:230px',2.9,{sfx:'num',d:.5}).querySelector('.nm');
A(`<div style="height:30px;border-radius:15px;background:#e8edf2"></div>`,'left:120px;top:650px;width:1680px',3.0,{anim:'sx',d:.7});
const fill=A(`<div style="height:30px;border-radius:15px;background:linear-gradient(90deg,#2f7de1,#10263e);width:0"></div>`,'left:120px;top:650px;width:1680px',3.0,{anim:'fade'}).firstChild;
const head2=A(`<div style="width:46px;height:46px;border-radius:50%;background:#fff;border:8px solid #10263e;box-shadow:0 6px 18px rgba(16,38,62,.3)"></div>`,'left:0;top:642px',3.0,{anim:'fade'});
const FX=1680/150;const gx=v=>120+v*FX;
tick(t=>{const k=eo(prog(t,tb(3.3),2.8));const v=120*k;fill.style.width=(v*FX)+'px';head2.style.left=(gx(v)-23)+'px';n120.textContent=Math.round(v)});
[[100,'rentable','#e8a317',4.9,560,'up'],[120,'objectif','#10263e',5.6,700,'down']].forEach(([v,l,c,at,y,d])=>{
  A(`<div style="width:5px;height:${d=='up'?70:50}px;background:${c};border-radius:3px"></div>`,`left:${gx(v)-2}px;top:${d=='up'?585:690}px`,at,{anim:'fade',d:.3});
  A(`<div style="font:700 40px Inter;color:${c};white-space:nowrap;transform:translateX(-50%)">${v} · ${l}</div>`,`left:${gx(v)}px;top:${y-(d=='up'?30:-45)}px`,at,{sfx:'pop',g:.8,d:.4})});
const n480=A(`<div style="display:flex;align-items:baseline;gap:22px"><span class="nm" style="font-size:150px;color:#2f7de1">+0</span><span style="font:600 42px Inter;color:var(--encre)">nouveaux contacts</span></div>`,'left:120px;top:790px',7.0,{sfx:'num',d:.5}).querySelector('.nm');
tick(t=>{n480.textContent='+'+Math.round(480*eo(prog(t,tb(7.2),1.6)))});

/* ---------- 2. Calcul à rebours : un flux qui se filtre ---------- */
SC('funnel',9,16);
head('Le calcul à rebours',9.1);
A(`<span class="pill" style="font-size:26px">hypothèses du groupe</span>`,'left:1400px;top:112px',9.3,{anim:'fade'});
const NP=800,TS=tb(9.5),TE=tb(12.6);
const PY=640,X0=170,G1=830,G2=1330;
const fa=i=>({sp:TS+(i/NP)*(TE-TS),y:PY+(rnd(i*3.1)-.5)*250,p1:i%2==0,p2:i%2==0&&((i/2)%10)<3});
const PS=Array.from({length:NP},(_,i)=>fa(i));let pk=0;PS.forEach(p=>{p.k=p.p2?pk++:-1});
const T1=1.7,T2=1.4,T3=1.2;
cvs(1920,1080,'left:0;top:0',9.2,(g,t)=>{
  // portes
  [[G1,'#2f7de1'],[G2,'#10263e']].forEach(([x,c],gi)=>{const a=prog(t,tb(gi?12.4:10.4),.6);g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.roundRect(x-7,PY-150,14,320,7);g.fill();g.globalAlpha=1});
  for(let i=0;i<NP;i++){const p=PS[i],a=t-p.sp;if(a<0)continue;let x,y=p.y,al=1,col='#9db2cc',r=8;
    const k1=eioQ(E(a/T1));x=X0+(G1-X0)*k1;
    if(a>T1){const b=a-T1;
      if(!p.p1){const f=E(b/.9);x=G1+b*140;y=p.y+b*b*620;al=1-f;col='#9db2cc';if(f>=1)continue}
      else{col='#2f7de1';const k2=eioQ(E(b/T2));x=G1+(G2-G1)*k2;
        if(b>T2){const c2=b-T2;
          if(!p.p2){const f=E(c2/.9);x=G2+c2*140;y=p.y+c2*c2*620;al=1-f;if(f>=1)continue}
          else{col='#10263e';const k3=1-Math.pow(1-E(c2/T3),3);const kx=p.k%12,ky=Math.floor(p.k/12);x=lerp(G2,1560+kx*26,k3);y=lerp(p.y,520+ky*26,k3);r=9}}}}
    g.globalAlpha=al;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.globalAlpha=1});
const cnt={};
const lab=(id,at,css,html)=>{const el=A(html,css,at,{d:.5,sfx:'pop',g:.8});return el};
const l1=lab('a',9.3,'left:150px;top:300px',`<div class="nm" style="font-size:120px;color:#6f86a6">800</div><div style="font:600 42px Inter;color:var(--encre)">inscrits</div>`);
const l2=lab('b',10.7,'left:870px;top:300px',`<div class="nm c2" style="font-size:120px;color:#2f7de1">0</div><div style="font:600 42px Inter;color:var(--encre)">viennent <span class="chip" style="font-size:28px;margin-left:8px">50 %</span></div>`);
const l3=lab('c',12.9,'left:1400px;top:300px',`<div class="nm c3" style="font-size:120px;color:#10263e">0</div><div style="font:600 42px Inter;color:var(--encre)">achètent <span class="chip" style="font-size:28px;margin-left:8px">30 %</span></div>`);
const c2=l2.querySelector('.c2'),c3=l3.querySelector('.c3');
tick(t=>{let a=0,b=0;for(let i=0;i<NP;i+=2){const p=PS[i];if(t-p.sp>T1)a++;if(p.p2&&t-p.sp>T1+T2)b++}c2.textContent=a;c3.textContent=b});
rcue(PS.filter(p=>p.p1).map(p=>p.sp+T1).filter((_,i)=>i%24==0),0,.18,'tick',.12);
rcue(PS.filter(p=>p.p2).map(p=>p.sp+T1+T2+T3).filter((_,i)=>i%8==0),0,.18,'pop',.12);

/* ---------- 3. Six canaux, une page, six listes ---------- */
SC('flow',16,25);
head('Six canaux, une page',16.1);
const SRC=[['email','Email',8],['seo','SEO',4],['influence','Influence',3],['social','Social Ads',5],['qr','QR',1],['direct','Direct',1]];
const SY=i=>330+i*104,PGX=760,PGW=300,PGY=540;
const pathA=i=>{const y2=PGY+(i-2.5)*22;return [440,SY(i),440+(PGX-440)*.55,SY(i),PGX-(PGX-440)*.45,y2,PGX,y2]};
const pathB=i=>{const y1=PGY+(i-2.5)*22;const x0=PGX+PGW;return [x0,y1,x0+(1480-x0)*.5,y1,x0+(1480-x0)*.5,SY(i),1480,SY(i)]};
const FP=[];SRC.forEach(([k,n,w],ci)=>{for(let j=0;j<w*6;j++)FP.push({ci,sp:tb(17.3)+(j+.5*rnd(j*7+ci))/(w*6)*(tb(24)-tb(17.3)-3.6)})});
const FT1=1.5,FT2=1.5,FD=.3;
const cF=cvs(1920,1080,'left:0;top:0',16.2,(g,t)=>{
  SRC.forEach(([k],i)=>{const a=eo(prog(t,tb(16.6+i*.12),.5));g.globalAlpha=a*.35;g.strokeStyle=CHC[k];g.lineWidth=5;
    [pathA(i),pathB(i)].forEach(P=>{g.beginPath();g.moveTo(P[0],P[1]);g.bezierCurveTo(P[2],P[3],P[4],P[5],P[6],P[7]);g.stroke()})});g.globalAlpha=1;
  for(const p of FP){const a=t-p.sp;if(a<0)continue;let pos,al=1;
    if(a<FT1){pos=bez(pathA(p.ci),eioQ(a/FT1))}else if(a<FT1+FD){continue}else if(a<FT1+FD+FT2){pos=bez(pathB(p.ci),eioQ((a-FT1-FD)/FT2))}else{pos=null}
    if(!pos)continue;g.fillStyle=CHC[SRC[p.ci][0]];g.beginPath();g.arc(pos[0],pos[1],9,0,7);g.fill()}});
// sources
SRC.forEach(([k,n],i)=>A(`<div style="display:flex;align-items:center;gap:18px;white-space:nowrap"><span class="dot" style="width:30px;height:30px;background:${CHC[k]}"></span><span style="font:700 40px Inter;color:var(--encre)">${n}</span></div>`,`left:130px;top:${SY(i)-24}px`,16.5+i*.14,{anim:'left',dx:40,d:.4,sfx:i<3?'pop':'',g:.5,pan:-.4}));
// page
A(`<div style="width:${PGW}px;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px"><img src="/repo/assets/logo-nuit.png" style="height:100px"><div style="font:600 34px Inter;color:var(--doux)">une seule page</div></div>`,`left:${PGX}px;top:${PGY-150}px`,17.0,{cls:'card',anim:'pop',d:.6,sfx:'hit',g:.5});
// listes
const LC={};
SRC.forEach(([k,n],i)=>{const el=A(`<div style="display:flex;align-items:center;justify-content:space-between;padding:0 26px;height:72px;border-left:10px solid ${CHC[k]};border-radius:18px"><span style="font:700 36px Inter;color:var(--encre)">${n}</span><span class="cn" style="font:700 44px Inter;color:var(--encre)">0</span></div>`,`left:1480px;top:${SY(i)-36}px;width:380px`,17.4+i*.14,{cls:'card',anim:'right',dx:50,d:.45});LC[i]=el.querySelector('.cn')});
tick(t=>{const c=[0,0,0,0,0,0];for(const p of FP)if(t-p.sp>FT1+FD+FT2)c[p.ci]++;for(const i in LC)LC[i].textContent=c[i]});
rcue(FP.map(p=>p.sp+FT1+FD+FT2).filter((_,i)=>i%3==0),0,.16,'pop',.1);
// légendes
[['1 lien par canal',150,17.3],['1 formulaire par canal',700,18.2],['1 liste par canal',1480,19.0]].forEach(([s,x,at])=>A(`<div style="font:600 36px Inter;color:var(--doux);white-space:nowrap">${s}</div>`,`left:${x}px;top:232px`,at,{d:.5,sfx:'tick',g:.5}));
A(`<span class="pill" style="font-size:26px">chiffres d'exemple</span>`,'left:1480px;top:940px',20.5,{anim:'fade'});

/* ---------- 4. Une inscrite : lien → formulaire → liste ---------- */
SC('inscrite',25,31);
A(`<div style="width:440px;height:780px;border-radius:64px;background:#10263e;padding:16px;box-shadow:0 30px 80px rgba(16,38,62,.25)">
  <div style="width:100%;height:100%;border-radius:50px;background:#fff;position:relative;overflow:hidden">
   <div id="phu" style="position:absolute;left:24px;right:24px;top:30px;padding:14px 18px;border-radius:16px;background:#f2f4f6;font:500 24px ui-monospace,Menlo,monospace;color:#333;opacity:0">…/?utm_source=social</div>
   <div id="phf" style="position:absolute;left:28px;right:28px;top:120px;opacity:0">
     <div style="display:inline-block;font:700 22px Inter;color:#fff;background:#f0523d;padding:8px 16px;border-radius:999px;margin-bottom:22px;letter-spacing:.04em">SOCIAL ADS</div>
     <div style="font:italic 350 48px/1.05 Fraunces;color:#10263e">Inscrivez-vous !</div>
     <div style="font:500 24px Inter;color:#5b6672;margin:26px 0 8px">Votre email</div>
     <div style="border:2px solid #10263e;border-radius:14px;padding:16px 16px;font:500 26px Inter;color:#10263e;height:64px;white-space:nowrap;overflow:hidden"><span id="phe"></span><span id="phc" style="border-left:2px solid #10263e;margin-left:1px"></span></div>
     <div style="display:flex;gap:14px;margin-top:26px;align-items:flex-start"><div id="phk" style="flex:none;width:34px;height:34px;border:2.5px solid #10263e;border-radius:8px;font:700 24px/30px Inter;text-align:center;color:#fff"></div><div style="font:400 22px/1.3 Inter;color:#10263e">J'accepte de recevoir les emails de JackyskiShop.</div></div>
     <div id="phb" style="margin-top:30px;background:#10263e;color:#fff;border-radius:14px;padding:18px;text-align:center;font:600 28px Inter">Je m'inscris</div>
   </div>
   <div id="pho" style="position:absolute;left:28px;right:28px;top:250px;opacity:0;text-align:center"><div style="width:110px;height:110px;border-radius:50%;background:#14a37f;color:#fff;font:700 70px/110px Inter;margin:0 auto 30px">✓</div><div style="font:italic 350 46px/1.1 Fraunces;color:#10263e">Merci !<br>Vous êtes inscrite.</div></div>
  </div></div>`,'left:150px;top:150px',25.1,{anim:'up',dy:70,d:.9});
const $=id=>cur.el.querySelector('#'+id);const PH={u:$('phu'),f:$('phf'),e:$('phe'),c:$('phc'),k:$('phk'),b:$('phb'),o:$('pho')};
const EMAIL='camille@exemple.fr';
tick(t=>{PH.u.style.opacity=prog(t,tb(25.6),.4);PH.f.style.opacity=prog(t,tb(26.6),.5)*(1-prog(t,tb(29.4),.3));
  const n=Math.floor(cl((t-tb(27.3))/(tb(28.6)-tb(27.3)))*EMAIL.length);PH.e.textContent=EMAIL.slice(0,n);PH.c.style.opacity=(Math.floor(t*2.5)%2)?1:.2;
  const ck=t>=tb(28.8);PH.k.style.background=ck?'#10263e':'transparent';PH.k.textContent=ck?'✓':'';
  PH.b.style.transform=`scale(${t>tb(29.2)&&t<tb(29.2)+.15?.95:1})`;PH.o.style.opacity=prog(t,tb(29.5),.5)});
A(`<div style="width:6px;border-radius:3px;background:var(--ligne)"></div>`,'left:793px;top:340px;height:430px',25.6,{anim:'fade'});
A(`<div style="width:6px;border-radius:3px;background:var(--encre)"></div>`,'left:793px;top:340px;height:430px',25.8,{anim:'sy',d:3.4*1.6,ease:t=>t});
[['1','Lien suivi','?utm_source=social',25.6,CHC.social],['2','Bon formulaire','Social Ads',26.6,CHC.social],['3','Bonne liste','Inscrits – Social Ads',29.6,CHC.email]].forEach(([n,a,b,at,c],i)=>
 A(`<div style="display:flex;gap:34px;align-items:center"><div style="flex:none;width:84px;height:84px;border-radius:50%;background:var(--encre);color:#fff;font:700 42px/84px Inter;text-align:center">${n}</div>
  <div><div style="font:700 60px/1.1 Inter;color:var(--encre)">${a}</div><span class="chip" style="font-size:34px;margin-top:12px;background:${c}18;color:var(--encre);border:2px solid ${c}">${b}</span></div></div>`,`left:750px;top:${300+i*215}px`,at,{anim:'right',dx:60,sfx:i==2?'ok':'pop',g:.8}));

/* ---------- 5. Calendrier : une frise qui avance ---------- */
SC('calendrier',31,36);
head('Le calendrier',31.1);
A(`<div style="height:8px;border-radius:4px;background:var(--ligne)"></div>`,'left:150px;top:640px;width:1620px',31.2,{anim:'fade'});
const CT0=31.5,CTD=4.6/BAR;
A(`<div style="height:8px;border-radius:4px;background:var(--encre)"></div>`,'left:150px;top:640px;width:1620px',CT0,{anim:'sx',d:CTD*BAR,ease:t=>t});
const CAL=[['16 déc.','Annonce',CHC.seo],['5 janv.','Invitation',CHC.email],['11 janv.','Social Ads',CHC.social],['25 janv.','Rappel',CHC.email],['30 janv.','Jour J','#10263e'],['13 févr.','Fin du bon',CHC.qr],['1er mars','Comptage',CHC.direct]];
CAL.forEach(([d,l,c],i)=>{const x=150+i*270,at=CT0+i*CTD/6;
  A(`<div style="width:46px;height:46px;border-radius:50%;background:${c};border:8px solid #fff;box-shadow:0 0 0 3px ${c}"></div>`,`left:${x-23}px;top:621px`,at,{anim:'pop',d:.5,sfx:i==4?'num':'tick',g:.7});
  A(`<div style="width:260px;margin-left:-130px;text-align:center"><div style="font:700 44px Inter;color:var(--encre)">${d}</div><div style="font:500 36px Inter;color:${i==4?'#10263e':'var(--doux)'};margin-top:8px;${i==4?'font-weight:700':''}">${l}</div></div>`,`left:${x}px;top:700px`,at+.1,{});});
[[1,'invitation',CT0+.5+.2],[3,'rappel',CT0+1.5+.2]].forEach(([i,f,at])=>A(`<div class="shot" style="left:0;top:0;width:290px;height:300px;border-radius:22px"><img src="/repo/docs/captures/email-${f}-bureau.jpg" style="object-position:top"></div>`,`left:${150+i*270-145}px;top:290px`,at,{dy:40,sfx:'pop',g:.7}));

/* ---------- 6. Le jour J : vue d'ensemble 3D ---------- */
const ZN=[['entree','Entrée'],['accueil','Accueil'],['atelier','Atelier'],['essais','Essais'],['rayons','Rayons'],['caisse','Caisse']];
SC('plan',36,41,{shop:true});
A(`<div class="h2" style="white-space:nowrap">Le jour J, en boutique</div>`,'left:120px;top:90px',36.1,{until:39});
A(`<span class="pill" style="font-size:26px">schéma proposé · 250 m²</span>`,'left:120px;top:210px',36.4,{anim:'fade',until:39});
const VP=new THREE.Vector3();
const pinEls=ZN.map(([k,n],i)=>{const at=36.5+i*.38;const el=A(`<div style="display:flex;align-items:center;gap:14px;white-space:nowrap"><span style="flex:none;width:64px;height:64px;border-radius:50%;background:${ZONES[k].c};border:5px solid #fff;box-shadow:0 6px 20px rgba(16,38,62,.28);font:700 34px/54px Inter;text-align:center;color:#10263e">${i+1}</span></div>`,'left:0;top:0',at,{anim:'pop',d:.4,sfx:'zone',g:.6,pan:-.3,until:39.4});return el});
tick(t=>{pinEls.forEach((el,i)=>{VP.copy(bout.anchors[ZN[i][0]]).project(camera);const x=(VP.x*.5+.5)*W,y=(-VP.y*.5+.5)*H;el.style.left=(x-32)+'px';el.style.top=(y-32)+'px'})});
A(`<div style="padding:26px 40px"><div class="h2" style="white-space:nowrap;font-size:58px">Suivons une inscrite.</div></div>`,'left:1180px;top:850px',39.2,{cls:'card',until:41,anim:'up',sfx:'riser'});
scenes[scenes.length-1].t1=tb(41);

/* ---------- 7. La visite : une phrase par zone ---------- */
SC('visite',41,57,{shop:true,nosfx:true});
const CAP=[[0,3.2,'entree','1','Entrée','Scan du QR code'],[3.2,8,'accueil','2','Accueil','Émargement par l\'équipe'],[8,14.4,'atelier','3','Atelier','Diagnostic gratuit du matériel'],[14.4,17.6,'essais','4','Essais','Essai du matériel'],[17.6,20.8,'rayons','5','Rayons','Fartage offert dès 100 €'],[20.8,25.6,'caisse','6','Caisse','Bon présenté, email recueilli']];
CAP.forEach(([a,b,k,n,tt,d],i)=>{const at=41+a/BAR,un=41+b/BAR;
  A(`<div style="padding:26px 40px;display:flex;gap:28px;align-items:center"><span style="flex:none;width:76px;height:76px;border-radius:50%;background:${ZONES[k].c};font:700 42px/76px Inter;text-align:center;color:#10263e">${n}</span><div><div style="font:700 56px/1.1 Inter;color:var(--encre)">${tt}</div><div style="font:500 38px/1.3 Inter;color:var(--doux);margin-top:6px;white-space:nowrap">${d}</div></div></div>`,
  'left:100px;top:830px;border-radius:30px',at+.05,{cls:'card',anim:'up',dy:50,d:.6,until:i<5?un:undefined,sfx:i?'zone':'hit',g:.7});});
A(`<span class="pill">Jour J · le parcours d'une inscrite</span>`,'left:100px;top:64px',41.1,{anim:'fade'});
cue(tb(41+24.2/BAR),'register',.8);
A(`<div style="padding:18px 30px;font:700 46px Inter;color:#fff;background:#14a37f;border-radius:20px;box-shadow:0 10px 30px rgba(20,163,127,.4)">+1 vente attribuée</div>`,'left:1180px;top:96px',41+24.25/BAR,{anim:'pop',sfx:'ding',g:.7});

/* ---------- 8. Mesure ---------- */
SC('mesure',57,61);
head('Ce qu\'on mesure',57.1);
[['D\'où ?','Le canal de chaque inscrit',CHC.email,'1'],['Qui clique ?','Les clics par lien',CHC.influence,'2'],['Qui vient ?','Le scan du QR, tag « présent »',CHC.seo,'3']].forEach(([q,a,c,n],i)=>A(`<div style="padding:50px 44px;height:480px;box-sizing:border-box"><div style="width:84px;height:84px;border-radius:50%;background:${c};color:#fff;font:700 46px/84px Inter;text-align:center">${n}</div><div style="font:700 74px/1.1 Inter;color:var(--encre);margin:34px 0 18px">${q}</div><div style="font:400 40px/1.3 Inter;color:var(--texte)">${a}</div></div>`,`left:${120+i*580}px;top:330px;width:540px`,57.6+i*.6,{cls:'card',anim:'up',dy:90,d:.7,sfx:'pop',g:.8}));

/* ---------- 9. Verdict ---------- */
SC('resultats',61,65);
head('Le verdict',61.1);
const GCX=800,GCY=840,GR=500,GW=96,GV=150,GA=v=>Math.PI+v/GV*Math.PI;
const GSEG=[[0,100,'#f0523d'],[100,120,'#e8a317'],[120,150,'#14a37f']];
const GT0=tb(62.0),GTD=3.2,GEND=135;
const gv=t=>GEND*eo(prog(t,GT0,GTD));
const gzone=v=>v<100?0:v<120?1:2;
const GZ=[['Échec','moins de 100 ventes','#f0523d'],['Rentable','100 ventes','#e8a317'],['Réussite','120 ventes + 480 contacts','#14a37f']];
{let c1=null,c2=null;for(let t=GT0;t<GT0+GTD+.5;t+=.005){const v=gv(t);if(c1===null&&v>=100)c1=t;if(c2===null&&v>=120)c2=t}cue(c1,'tick',.7);cue(c2,'ok',.8)}
cvs(1920,1080,'left:0;top:0',61.3,(g,t)=>{
  GSEG.forEach(([a,b,c],i)=>{const k=eo(prog(t,tb(61.4+i*.25),.7));g.globalAlpha=.9*k;g.strokeStyle=c;g.lineWidth=GW;g.lineCap='butt';
    g.beginPath();g.arc(GCX,GCY,GR,GA(a)+.004,GA(a+(b-a)*k)-.004);g.stroke()});g.globalAlpha=1;
  const v=gv(t),ang=GA(v),on=prog(t,GT0-.3,.4);
  g.globalAlpha=on;g.strokeStyle='#10263e';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(GCX,GCY);g.lineTo(GCX+Math.cos(ang)*(GR-30),GCY+Math.sin(ang)*(GR-30));g.stroke();
  g.fillStyle='#10263e';g.beginPath();g.arc(GCX,GCY,34,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(GCX,GCY,12,0,7);g.fill();g.globalAlpha=1});
[[50,0,61.8],[110,1,62.1],[137,2,62.4]].forEach(([v,z,at])=>{const a=GA(v),x=GCX+Math.cos(a)*(GR+GW/2+70),y=GCY+Math.sin(a)*(GR+GW/2+70);const [n,d,c]=GZ[z];
  const side=Math.cos(a)<-.2?'right':Math.cos(a)>.2?'left':'center';
  A(`<div style="white-space:nowrap;text-align:${side=='right'?'right':side=='left'?'left':'center'};transform:translate(${side=='right'?'-100%':side=='left'?'0':'-50%'},-50%)"><div style="font:italic 350 64px/1 Fraunces;color:${c}">${n}</div><div style="font:500 34px/1.3 Inter;color:var(--texte);margin-top:6px">${d}</div></div>`,`left:${x}px;top:${y}px`,at,{anim:'fade',d:.5,sfx:'pop',g:.6})});
const gw=A(`<div style="text-align:center;white-space:nowrap;width:900px;margin-left:-450px"><div class="gw" style="font:italic 350 130px/1 Fraunces;color:#f0523d">Échec</div></div>`,`left:${GCX}px;top:${GCY+70}px`,62.0,{anim:'fade',d:.4}).querySelector('.gw');
tick(t=>{const z=gzone(gv(t));gw.textContent=GZ[z][0];gw.style.color=GZ[z][2]});

/* ---------- 10. Final ---------- */
titleScene(65,70.5,true);

/* ================= rendu ================= */
const KP=[[-3.2,31.2],[0,32.85],[3.2,34.44],[8,37.27],[14.4,40.83],[17.6,42.43],[20.8,43.63],[24,45.64],[25.6,46.9],[40,48]];
const warp=u=>{if(u<=KP[0][0])return KP[0][1];for(let i=0;i<KP.length-1;i++){const [a,x]=KP[i],[b,y]=KP[i+1];if(u<b)return lerp(x,y,(u-a)/(b-a))}return KP[KP.length-1][1]};
const shots=[];const S=(t0,t1,fp,fl,tp,tl_,f=35,f2,o={})=>shots.push({t0,t1,from:{p:fp,l:fl,f},to:{p:tp,l:tl_,f:f2||f},ease:o.ease||eio});
S(31.24,32.85,[-19,19,31],[0,0,2],[-10,9.5,18],[-4,0,3],34,34,{ease:eo});
S(32.85,34.44,[-9.6,1.7,11.6],[-7.2,1.2,4.6],[-9.2,1.75,7.6],[-7.4,1.2,3.9],38,38);
S(34.44,37.27,[-1.0,2.6,8.6],[-5.4,1.0,3.3],[-2.2,2.5,7.4],[-5.4,1.0,3.3],38,38);
S(37.27,39.23,[-1.2,2.7,.2],[-6.2,1.0,-4.3],[-2.6,2.2,-.8],[-6.4,1.0,-4.8],44,44);
S(39.23,40.83,[-6.4,1.7,-1.0],[-8.5,1.1,-3.4],[-7.0,1.5,-1.8],[-8.5,1.1,-3.4],40,36);
S(40.83,42.43,[-1.6,2.0,.9],[1.6,1.0,-3.8],[-.4,2.0,.2],[2.0,1.0,-3.6],42,42);
S(42.43,43.63,[1.6,2.0,3.8],[5.5,1.0,-1.2],[2.8,2.0,3.2],[5.5,1.0,-1.2],42,42);
S(43.63,45.64,[4.4,1.9,5.2],[8.2,1.2,3.0],[5.4,1.9,4.7],[8.3,1.2,3.0],38,38);
S(45.64,47.5,[3,3.4,9.5],[3,0,1.4],[1.5,21,6],[1,0,0],34,34);
const _p=new THREE.Vector3(),_l=new THREE.Vector3();
function runCam(to){const s=shots.find(s=>to>=s.t0&&to<s.t1)||(to<shots[0].t0?shots[0]:shots[shots.length-1]);const k=s.ease(cl((to-s.t0)/(s.t1-s.t0)));
  _p.set(...s.from.p).lerp(new THREE.Vector3(...s.to.p),k);_l.set(...s.from.l).lerp(new THREE.Vector3(...s.to.l),k);camera.position.copy(_p);camera.lookAt(_l);camera.fov=lerp(s.from.f,s.to.f,k)}
const zwin={entree:[32.85,34.44],accueil:[34.44,37.27],atelier:[37.27,40.83],essais:[40.83,42.43],rayons:[42.43,43.63],caisse:[43.63,45.7]};
const stageFade=document.createElement('div');stageFade.style.cssText='position:absolute;inset:0;background:#fff;z-index:9;opacity:0';document.getElementById('stage').appendChild(stageFade);
window.renderFrame=(t)=>{
  const sA=tb(36),sB=tb(39),vA=tb(41),vB=tb(57);
  const shotOn=t>=sA-.8&&t<vB+.6;
  const bg=t<sA-.5?1:(t<vB-.3?1-prog(t,sA-.5,.6):prog(t,vB-.3,.6));
  bgEl.style.opacity=bg;skyEl.style.display=shotOn?'block':'none';renderer.domElement.style.display=shotOn?'block':'none';
  blobs.forEach((b,i)=>{b.style.transform=`translate(${Math.sin(t*.21+i*2.1)*110}px,${Math.cos(t*.17+i*1.7)*80}px)`});
  if(shotOn){
    let to,zones={};
    if(t<sB){const k=cl((t-sA)/(sB-sA));to=31.2;
      _p.set(8,15,32).lerp(new THREE.Vector3(-19,19,31),eio(k));camera.position.copy(_p);camera.lookAt(0,0,2);camera.fov=lerp(36,34,k);
      ZN.forEach(([kk],i)=>{const a=tb(36.5+i*.38);zones[kk]=t<a?0:(t<a+.6?.95:.5)})}
    else{const u=t-vA;to=warp(u);runCam(to);
      Object.keys(zwin).forEach(k=>{const [a,b]=zwin[k];zones[k]=to<a?0:to<b?.95:.22});if(to<32.85)Object.keys(zwin).forEach(k=>zones[k]=.5*(1-prog(to,31.2,1.6)))}
    camera.setViewOffset(W,H,0,0,W,H);camera.updateProjectionMatrix();
    bout.update(to,{zones,clock:t});
    renderer.render(scene,camera);
  }
  scenes.forEach(sc=>{const on=t>=sc.t0-.02&&t<sc.t1+.45;sc.el.style.display=on?'block':'none';if(!on)return;
    const po=1-prog(t,sc.t1-.02,.42);sc.el.style.opacity=sc.name==='final'?1:po;
    if(sc.drift){const k=cl((t-sc.t0)/(sc.t1-sc.t0));sc.el.style.transform=`scale(${1+.018*k})`;sc.el.style.transformOrigin='50% 50%'}
    updateEls(sc,t);sc.ticks.forEach(f=>f(t))});
  const fd=t>tb(70.5)-1.3?prog(t,tb(70.5)-1.3,1.3):0;stageFade.style.opacity=fd;
};
window.CUES=CUES;window.DUR=tb(70.46);window.ready=true;
