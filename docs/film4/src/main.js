import {THREE,V,W,H,cl,lerp,prog,eo,eo5,eio,ebk,smooth,rnd,scene,camera,renderer,loadTex,loadImg} from './core.js';
import {buildBoutique,ZONES} from './boutique.js';
await document.fonts.load('italic 350 100px Fraunces');for(const w of [400,500,600,700])await document.fonts.load(w+' 30px Inter');
const A0={};
A0.logoW=await loadImg('/repo/assets/logo-blanc.png');A0.logoWT=await loadTex('/repo/assets/logo-blanc.png');A0.logoN=await loadImg('/repo/assets/logo-nuit.png');
const bout=await buildBoutique(A0);scene.add(bout.root);scene.fog=new THREE.Fog('#e6eef6',50,130);

/* ================= moteur de scènes (tout est fonction du temps) ================= */
const BAR=1.6,T0=.8345,tb=e=>T0+BAR*e;           // mesure -> secondes (musique à 150 BPM)
const ui=document.getElementById('ui'),bgEl=document.getElementById('bg'),skyEl=document.getElementById('sky');
const CUES=[];const cue=(t,k,g=1,p=0)=>CUES.push([+t.toFixed(3),k,g,p]);
const scenes=[];let cur=null;
function SC(name,e0,e1,o={}){const el=document.createElement('div');el.className='sc';ui.appendChild(el);cur={name,e0,e1,t0:tb(e0),t1:tb(e1),el,els:[],ticks:[],...o};scenes.push(cur);if(!o.nosfx)cue(cur.t0-.12,'sc',1);return cur}
function A(html,css,at,o={}){const el=document.createElement('div');el.className='el '+(o.cls||'');el.style.cssText=css;el.innerHTML=html;cur.el.appendChild(el);
  const it={el,t0:tb(at),t1:o.until!==undefined?tb(o.until):cur.t1+1,anim:o.anim||'up',d:o.d||.7,ease:o.ease||eo,dx:o.dx===undefined?60:o.dx,dy:o.dy===undefined?34:o.dy,tf:o.tf||'',until:o.until!==undefined};
  cur.els.push(it);if(o.sfx)cue(it.t0,o.sfx,o.g||1,o.pan||0);return el}
const tick=f=>cur.ticks.push(f);
function updateEls(sc,t){
  for(const it of sc.els){
    const {el}=it;if(t<it.t0-.001){el.style.opacity=0;continue}
    const p=it.ease(prog(t,it.t0,it.d));const po=it.until?1-prog(t,it.t1-.35,.35):1;
    let tr='';
    switch(it.anim){case 'up':tr=`translateY(${(1-p)*it.dy}px)`;break;case 'left':tr=`translateX(${-(1-p)*it.dx}px)`;break;case 'right':tr=`translateX(${(1-p)*it.dx}px)`;break;
      case 'pop':{const q=ebk(prog(t,it.t0,it.d));tr=`scale(${.86+.14*q})`;break}
      case 'sx':tr=`scaleX(${p})`;break;case 'fade':break}
    el.style.opacity=it.anim==='pop'?Math.min(1,p*2.2)*po:p*po;el.style.transform=tr+' '+it.tf;if(it.anim==='sx')el.style.transformOrigin='0 50%';
  }}
const NF=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const CHC={email:'#2f7de1',seo:'#14a37f',influence:'#8b5cf6',social:'#f0523d',qr:'#e8a317',direct:'#6b7785'};
const kick=(txt,e)=>A(`<span class="pill">${txt}</span>`,'left:120px;top:84px',e,{});
const head=(txt,e,css='')=>A(`<div class="h2" style="white-space:nowrap">${txt}</div>`,'left:120px;top:158px;'+css,e,{});

/* ---------------- 0. Ouverture ---------------- */
function titleScene(e0,e1,fin){
  SC(fin?'final':'title',e0,e1,fin?{nosfx:false}:{nosfx:true});
  A(`<img src="/repo/assets/logo-nuit.png" style="height:92px;display:block">`,'left:120px;top:64px',e0+.2,{anim:'fade'});
  A(`<span class="pill">Samedi 30 janvier 2027 · Avoriaz</span>`,'left:120px;top:300px',e0+(fin?.8:.9),{sfx:'pop'});
  A(`<div class="h1" style="white-space:nowrap;font-size:${fin?138:150}px">L'Atelier<br>des champions</div>`,'left:120px;top:370px',e0+(fin?.3:.0),{d:1.1,sfx:'hit',g:.9});
  A(`<div class="p" style="font-size:42px">Faites contrôler vos skis gratuitement<br>par les techniciens de JackyskiShop.</div>`,'left:120px;top:730px',e0+(fin?1.6:1.7),{});
  if(!fin)A(`<div class="p2" style="font-size:34px;width:900px">Ce film montre comment on remplit la boutique ce jour-là, et comment on mesure le résultat.</div>`,'left:120px;top:895px',e0+2.9,{});
  else A(`<span class="chip" style="font-size:30px;background:var(--encre);color:#fff;padding:14px 26px">cocolegeek.github.io/Jackyskishop---Event-page</span>`,'left:120px;top:880px',e0+2.4,{sfx:'pop'});
  A(`<div class="shot" style="left:0;top:0;width:740px;height:860px"><img src="/repo/assets/photos/facade.jpg"></div>`,'left:1060px;top:110px',e0+.35,{anim:'right',dx:140,d:1.2});
  if(fin)A(`<div style="font:400 24px Inter;color:var(--doux)">Exercice pédagogique · Sorbonne, M2 Marketing digital · Musique : « Epic No Copyright Trailer Music · Powerful Action Synths » par ArcticFoxMusic</div>`,'left:120px;top:1010px;white-space:nowrap',e0+3.6,{anim:'fade'});
}
titleScene(0,4,false);

/* ---------------- 1. Objectif ---------------- */
SC('objectif',4,9);
kick('1 · L\'objectif',4.0);head('Ce que l\'événement doit rapporter',4.25);
const OBJ=[['120','ventes','Objectif : acheter en boutique du 30 janvier au 13 février, soit 14 jours.',true,4.9],['100','ventes','Seuil de rentabilité : 6 000 € de budget ÷ 60 € de marge par panier.',false,6.0],['480','contacts','Nouveaux emails avec consentement, comptés au 1er mars.',false,7.1]];
OBJ.forEach(([n,u,d,hero,at],i)=>{
  const ref=A(`<div style="padding:44px 44px 0"><div style="font:600 26px Inter;letter-spacing:.14em;text-transform:uppercase;opacity:.7">${['Objectif','Plancher','Pour la suite'][i]}</div>
   <div style="display:flex;align-items:baseline;gap:20px;margin-top:10px"><span class="nm" style="color:${hero?'#fff':'var(--encre)'}" data-n="${n}">0</span><span style="font:600 40px Inter;color:${hero?'#fff':'var(--encre)'}">${u}</span></div>
   <div style="font:400 34px/1.38 Inter;margin-top:18px;color:${hero?'rgba(255,255,255,.88)':'var(--texte)'}">${d}</div></div>`,
   `left:${120+i*580}px;top:330px;width:540px;height:520px`,at,{cls:'card'+(hero?' navy':''),anim:'up',dy:60,sfx:'num',g:i?.8:1});
  const nEl=ref.querySelector('[data-n]');const v=+n;tick(t=>{nEl.textContent=NF(v*eo(prog(t,tb(at)+.1,1.1)))});
});
A(`<div class="p2" style="font-size:30px">Le budget de 6 000 € est une hypothèse de travail du groupe, pas une donnée du client.</div>`,'left:120px;top:930px',7.7,{});

/* ---------------- 2. Calcul à rebours ---------------- */
SC('funnel',9,19);
kick('2 · Le calcul à rebours',9.0);head('De la vente jusqu\'aux personnes à toucher',9.25);
const cvs=A(`<canvas width="760" height="760"></canvas>`,'left:110px;top:270px',9.5,{anim:'fade',d:.8}).firstChild;
const g2=cvs.getContext('2d');const N=800,TA=tb(10.0),TB=tb(12.6),TC=tb(15.2);
tick(t=>{g2.clearRect(0,0,760,760);for(let i=0;i<N;i++){const r=345*Math.sqrt((i+.5)/N),a=i*2.399963;const x=380+r*Math.cos(a),y=380+r*Math.sin(a);
  const [t0,c,gs,gn]=i<120?[TA,'#10263e',0,120]:i<400?[TB,'#2f7de1',120,280]:[TC,'#c3d1e2',400,400];
  const q=prog(t,t0+(i-gs)/gn*.9,.35);if(q<=0)continue;g2.globalAlpha=Math.min(1,q*2);g2.fillStyle=c;g2.beginPath();g2.arc(x,y,7.6*(.4+.6*eo(q)),0,7);g2.fill()}g2.globalAlpha=1});
const FS=[['#10263e','120','ventes','C\'est l\'objectif.',10.0,'hit'],['#2f7de1','400','visiteurs en boutique','Hypothèse : 30 % des visiteurs achètent.*',12.6,'num'],['#8aa3c2','800','inscrits à recruter','Hypothèse : 50 % des inscrits viennent.*',15.2,'num']];
FS.forEach(([c,n,l,s,at,sf],i)=>{A(`<div style="display:flex;align-items:center;gap:36px"><span class="dot" style="width:46px;height:46px;background:${c}"></span>
  <div><div style="display:flex;align-items:baseline;gap:18px"><span class="nm" style="font-size:110px;color:var(--encre)">${n}</span><span style="font:600 40px Inter;color:var(--encre)">${l}</span></div>
  <div style="font:400 32px Inter;color:var(--doux);margin-top:6px">${s}</div></div></div>`,`left:1010px;top:${330+i*190}px`,at,{anim:'right',dx:80,sfx:sf,g:.8})});
A(`<div class="p2" style="font-size:28px">* Hypothèses du groupe, sans source fiable trouvée.</div>`,'left:1010px;top:910px',16.6,{});
A(`<div class="h3" style="white-space:nowrap">Reste une question : où trouver ces 800 inscrits ?</div>`,'left:120px;top:965px',17.3,{until:19,sfx:'riser'});

/* ---------------- 3. Canaux ---------------- */
SC('canaux',19,25);
kick('3 · Six chemins d\'inscription',19.0);head('Six canaux, six liens suivis',19.25);
const CHN=[['email','Base emailing','?utm_source=email','320 inscrits visés · 40 %'],['seo','SEO et Google local','?utm_source=seo','160 inscrits visés · 20 %'],['influence','Influence et vidéos','?utm_source=influence','120 inscrits visés · 15 %'],['social','Social Ads','?utm_source=social','200 inscrits visés · 25 %'],['qr','QR code en boutique','?utm_source=qr','pas d\'objectif chiffré'],['direct','Lien direct','sans paramètre','pas d\'objectif chiffré']];
CHN.forEach(([k,n,l,o],i)=>A(`<div style="padding:30px 36px"><div style="display:flex;align-items:center;gap:18px"><span class="dot" style="width:26px;height:26px;background:${CHC[k]}"></span><span style="font:700 38px Inter;color:var(--encre)">${n}</span></div>
  <div style="margin-top:20px"><span class="chip mono" style="font-size:26px">${l}</span></div><div style="font:500 30px Inter;color:var(--doux);margin-top:20px">${o}</div></div>`,
  `left:${120+(i%3)*580}px;top:${300+Math.floor(i/3)*250}px;width:540px;height:222px;border-top:8px solid ${CHC[k]}`,19.6+i*.42,{cls:'card',anim:'up',dy:50,sfx:'pop',g:.7,pan:(i%3-1)*.5}));
A(`<div class="p" style="width:1680px">Même page, même offre : <span class="b">seul le lien change</span>. Chaque lien ouvre un formulaire Brevo à part, donc on sait d'où vient chaque inscrit.</div>`,'left:120px;top:830px',22.9,{});

/* ---------------- 4. Parcours d'une inscrite ---------------- */
SC('inscrite',25,32);
kick('4 · Le parcours d\'une inscrite',25.0);
A(`<div style="width:440px;height:780px;border-radius:64px;background:#10263e;padding:16px;box-shadow:0 30px 80px rgba(16,38,62,.25)">
  <div style="width:100%;height:100%;border-radius:50px;background:#fff;position:relative;overflow:hidden">
   <div id="phu" style="position:absolute;left:24px;right:24px;top:30px;padding:14px 18px;border-radius:16px;background:#f2f4f6;font:500 24px ui-monospace,Menlo,monospace;color:#333;opacity:0">…/?utm_source=social</div>
   <div id="phf" style="position:absolute;left:28px;right:28px;top:120px;opacity:0">
     <div id="pht" style="display:inline-block;font:700 22px Inter;color:#fff;background:#f0523d;padding:8px 16px;border-radius:999px;margin-bottom:22px;letter-spacing:.04em">FORMULAIRE SOCIAL ADS</div>
     <div style="font:italic 350 48px/1.05 Fraunces;color:#10263e">Inscrivez-vous !</div>
     <div style="font:500 24px Inter;color:#5b6672;margin:26px 0 8px">Votre email</div>
     <div style="border:2px solid #10263e;border-radius:14px;padding:16px 16px;font:500 26px Inter;color:#10263e;height:64px;white-space:nowrap;overflow:hidden"><span id="phe"></span><span id="phc" style="border-left:2px solid #10263e;margin-left:1px"></span></div>
     <div style="display:flex;gap:14px;margin-top:26px;align-items:flex-start"><div id="phk" style="flex:none;width:34px;height:34px;border:2.5px solid #10263e;border-radius:8px;font:700 24px/30px Inter;text-align:center;color:#fff"></div><div style="font:400 22px/1.3 Inter;color:#10263e">J'accepte de recevoir les emails de JackyskiShop.</div></div>
     <div id="phb" style="margin-top:30px;background:#10263e;color:#fff;border-radius:14px;padding:18px;text-align:center;font:600 28px Inter">Je m'inscris</div>
   </div>
   <div id="pho" style="position:absolute;left:28px;right:28px;top:250px;opacity:0;text-align:center"><div style="width:110px;height:110px;border-radius:50%;background:#14a37f;color:#fff;font:700 70px/110px Inter;margin:0 auto 30px">✓</div><div style="font:italic 350 46px/1.1 Fraunces;color:#10263e">Merci !<br>Vous êtes inscrite.</div></div>
  </div></div>`,'left:140px;top:190px',25.3,{anim:'up',dy:70,d:1.0});
const $=id=>cur.el.querySelector('#'+id);const PH={u:$('phu'),f:$('phf'),e:$('phe'),c:$('phc'),k:$('phk'),b:$('phb'),o:$('pho')};
const EMAIL='camille@exemple.fr';
tick(t=>{PH.u.style.opacity=prog(t,tb(25.6),.4);PH.f.style.opacity=prog(t,tb(27.0),.5)*(1-prog(t,tb(30.2),.3));
  const n=Math.floor(cl((t-tb(28.2))/(tb(29.6)-tb(28.2)))*EMAIL.length);PH.e.textContent=EMAIL.slice(0,n);PH.c.style.opacity=(Math.floor(t*2.5)%2)?1:.2;
  const ck=t>=tb(29.7);PH.k.style.background=ck?'#10263e':'transparent';PH.k.textContent=ck?'✓':'';
  PH.b.style.transform=`scale(${t>tb(30.15)&&t<tb(30.3)?.95:1})`;PH.o.style.opacity=prog(t,tb(30.35),.5)});
const ST=[['1','Elle clique sur un lien suivi','Par exemple une publicité Social Ads, avec ?utm_source=social.',25.5],['2','La page lit le lien','Elle affiche le bon formulaire : celui de « Social Ads ».',27.0],['3','Un seul champ : son email','La case de consentement n\'est pas cochée par défaut.',28.5],['4','Brevo l\'ajoute à la bonne liste','« Inscrits – Social Ads » : son canal est enregistré.',30.35]];
ST.forEach(([n,a,b,at])=>A(`<div style="display:flex;gap:30px;align-items:flex-start"><div style="flex:none;width:72px;height:72px;border-radius:50%;background:var(--encre);color:#fff;font:700 36px/72px Inter;text-align:center">${n}</div>
  <div><div style="font:700 44px/1.15 Inter;color:var(--encre)">${a}</div><div style="font:400 33px/1.35 Inter;color:var(--doux);margin-top:10px;width:1000px">${b}</div></div></div>`,`left:760px;top:${230+(+n-1)*185}px`,at,{anim:'right',dx:70,sfx:+n==4?'ok':'pop',g:.8}));

/* ---------------- 5. Brevo ---------------- */
SC('brevo',32,38);
kick('5 · Dans Brevo',32.0);head('Un formulaire par canal, une liste par canal',32.25);
const FR=[['email','Email','Inscrits – email',4],['seo','SEO et Google','Inscrits – SEO et Google local',5],['influence','Influence','Inscrits – influence',6],['social','Social Ads','Inscrits – Social Ads',7],['qr','QR boutique','Inscrits – QR boutique',8],['direct','Direct','Inscrits – direct',9]];
A(`<div style="height:84px;border-bottom:1.5px solid var(--ligne);display:flex;align-items:center;padding:0 40px;font:700 32px Inter;color:var(--encre)"><span style="width:640px">Formulaires</span><span style="width:300px"></span><span>Listes de contacts</span></div>`,'left:120px;top:290px;width:1680px;height:560px','32.5'*1,{cls:'card',anim:'up',d:.8,sfx:'pop'});
const CNT={};const fl=[[3,5,8,2,0,1],[1,2,2,1,0,1],[0,1,1,0,0,0]];
FR.forEach(([k,f,l,id],i)=>{const y=392+i*76;const at=32.9+i*.4;
  A(`<div style="display:flex;align-items:center;gap:18px;height:60px"><span class="dot" style="width:24px;height:24px;background:${CHC[k]}"></span><span style="font:600 31px Inter;color:var(--encre)">Inscription à l'event – ${f}</span></div>`,`left:160px;top:${y}px;width:640px`,at,{anim:'left',dx:40,d:.5});
  A(`<div style="height:6px;border-radius:3px;background:${CHC[k]};margin-top:27px"></div>`,`left:830px;top:${y}px;width:260px`,at+.25,{anim:'sx',d:.5});
  const el=A(`<div style="display:flex;align-items:center;justify-content:space-between;height:60px;padding:0 24px;border-radius:14px;background:var(--fond2)"><span style="font:600 31px Inter;color:var(--encre)">${l}</span><span style="display:flex;gap:26px;align-items:baseline"><span style="font:500 24px Inter;color:var(--doux)">#${id}</span><span class="cn" style="font:700 40px Inter;color:var(--encre);min-width:44px;text-align:right">0</span></span></div>`,`left:1120px;top:${y}px;width:640px`,at+.45,{anim:'right',dx:40,d:.5});
  CNT[k]=el.querySelector('.cn');});
const incs=[[34.8,'email',1],[35.1,'social',1],[35.4,'email',2],[35.7,'seo',1],[36.0,'social',2],[36.2,'influence',1],[36.45,'email',3],[36.7,'social',3],[36.9,'seo',2],[37.1,'qr',1],[37.3,'email',4],[37.5,'direct',1]];
tick(t=>{const c={};for(const [e,k,v] of incs)if(t>=tb(e))c[k]=v;for(const k in CNT)CNT[k].textContent=c[k]||0});
incs.forEach(([e,k],i)=>cue(tb(e),'tick',.5,(i%3-1)*.5));
A(`<div class="p2" style="font-size:28px">Chiffres d'exemple, pour illustrer le remplissage des listes.</div>`,'left:130px;top:866px',34.6,{anim:'fade'});
A(`<div class="p" style="font-size:44px">Dès l'inscription, <span class="b">le canal de chaque contact est connu</span> : c'est la base de toute la mesure.</div>`,'left:120px;top:925px;width:1700px',36.2,{sfx:'pop'});

/* ---------------- 6. Calendrier ---------------- */
SC('calendrier',38,43);
kick('6 · Le calendrier',38.0);head('Sept rendez-vous, du 16 décembre au 1er mars',38.25);
A(`<div style="height:8px;border-radius:4px;background:var(--ligne)"></div>`,'left:150px;top:570px;width:1620px','38.5',{anim:'fade'});
A(`<div style="height:8px;border-radius:4px;background:var(--encre)"></div>`,'left:150px;top:570px;width:1620px',38.6,{anim:'sx',d:3.2,ease:t=>t});
const CAL=[['16 déc.','J-45','Annonce : SEO et fiche Google',CHC.seo],['5 janv.','J-25','Invitation par email',CHC.email],['11 janv.','J-19','Lancement des Social Ads',CHC.social],['25 janv.','J-5','Rappel par email',CHC.email],['30 janv.','JOUR J','Événement en boutique','#10263e'],['13 févr.','J+14','Fin de validité du bon',CHC.qr],['1er mars','J+30','Comptage final des contacts',CHC.direct]];
CAL.forEach(([d,j,l,c],i)=>{const x=150+i*270,at=38.7+i*.42;
  A(`<div style="width:44px;height:44px;border-radius:50%;background:${c};border:8px solid #fff;box-shadow:0 0 0 3px ${c}"></div>`,`left:${x-22}px;top:552px`,at,{anim:'pop',d:.5,sfx:i==4?'num':'tick',g:.7});
  A(`<div style="width:250px;margin-left:-125px;text-align:center"><div style="font:700 36px Inter;color:var(--encre)">${d}</div><span class="chip" style="font-size:24px;margin:8px 0 14px;${i==4?'background:#10263e;color:#fff':''}">${j}</span><div style="font:400 29px/1.28 Inter;color:var(--texte)">${l}</div></div>`,`left:${x}px;top:628px`,at+.1,{});});
[[1,'invitation','Invitation',39.6],[3,'rappel','Rappel',41.0]].forEach(([i,f,l,at])=>A(`<div class="shot" style="left:0;top:0;width:290px;height:240px;border-radius:22px"><img src="/repo/docs/captures/email-${f}-bureau.jpg" style="object-position:top"></div>`,`left:${150+i*270-145}px;top:290px`,at,{dy:40,sfx:'pop',g:.7}));

/* ---------------- 7. Le jour J : plan ---------------- */
SC('plan',43,49,{shop:true});
const ZN=[['entree','Entrée','QR code de check-in'],['accueil','Accueil','émargement de l\'équipe'],['atelier','Atelier','diagnostic gratuit'],['essais','Essais','du matériel'],['rayons','Rayons','l\'offre du jour'],['caisse','Caisse','bon et email']];
A(`<div style="padding:40px 44px"><div style="font:600 24px Inter;letter-spacing:.14em;color:var(--doux)">7 · LE JOUR J</div><div class="h3" style="margin:6px 0 26px;font-size:60px">Samedi 30 janvier,<br>dans la boutique</div>
 ${ZN.map(([k,n,s],i)=>`<div class="zr" data-z="${k}" style="display:flex;align-items:center;gap:20px;height:84px;opacity:0"><span style="flex:none;width:52px;height:52px;border-radius:50%;background:${ZONES[k].c};font:700 28px/52px Inter;text-align:center;color:#10263e">${i+1}</span><div><div style="font:700 36px/1.1 Inter;color:var(--encre)">${n}</div><div style="font:400 28px Inter;color:var(--doux)">${s}</div></div></div>`).join('')}
 <div style="font:400 24px Inter;color:var(--doux);margin-top:20px">Schéma d'organisation proposé · boutique de 250 m²</div></div>`,'left:70px;top:90px;width:640px;height:820px;border-radius:32px',43.2,{cls:'card',anim:'left',dx:80,d:.9,sfx:'pop',until:48.9});
const planRows=[...cur.el.querySelectorAll('.zr')];
tick(t=>{planRows.forEach((r,i)=>{const a=tb(43.7+i*.88);const p=eo(prog(t,a,.4));r.style.opacity=p;r.style.transform=`translateX(${(1-p)*30}px)`})});
ZN.forEach((z,i)=>cue(tb(43.7+i*.88),'zone',.7,-.3));
A(`<div style="padding:26px 40px"><div class="h2" style="white-space:nowrap;font-size:58px">Suivons une inscrite,<br>de la porte à la caisse.</div></div>`,'left:1010px;top:830px',49.2,{cls:'card',until:51,anim:'up',sfx:'riser'});
scenes[scenes.length-1].t1=tb(51);
/* ---------------- 8. La visite ---------------- */
SC('visite',51,67,{shop:true,nosfx:true});
const CAP=[[0,3.2,'entree','1 · Entrée','Elle présente son QR code. Le scan ajoute le tag « présent » à son contact Brevo.'],[3.2,8,'accueil','2 · Accueil','L\'équipe fait l\'émargement : c\'est la liste de ceux qui sont vraiment venus.'],[8,14.4,'atelier','3 · Atelier','Diagnostic gratuit : fartage, carres, réglage DIN. Les techniciens regardent le matériel avec elle.'],[14.4,17.6,'essais','4 · Essais','Elle peut essayer du matériel avant de décider.'],[17.6,20.8,'rayons','5 · Rayons','L\'offre : un fartage offert dès 100 € d\'achat, du 30 janvier au 13 février.'],[20.8,25.6,'caisse','6 · Caisse','Elle présente son bon et laisse son email : c\'est une vente attribuée à l\'événement.']];
CAP.forEach(([a,b,k,tt,d],i)=>{const at=51+a/BAR,un=51+b/BAR;
  A(`<div style="padding:30px 40px;display:flex;gap:28px;align-items:center"><span style="flex:none;width:18px;align-self:stretch;border-radius:9px;background:${ZONES[k].c}"></span><div><div style="font:700 46px/1.1 Inter;color:var(--encre)">${tt}</div><div style="font:400 35px/1.35 Inter;color:var(--texte);margin-top:10px;width:1130px">${d}</div></div></div>`,
  'left:100px;top:800px;width:1360px;border-radius:30px',at+.05,{cls:'card',anim:'up',dy:50,d:.7,until:i<5?un-.0:undefined,sfx:i?'zone':'hit',g:.7});});
A(`<span class="pill">Jour J · parcours d'une inscrite</span>`,'left:100px;top:64px',51.1,{anim:'fade'});
const AR=[[ 'entree',0.1,3.2,150,-90],['accueil',3.3,8,-170,-100],['atelier',8.1,14.4,170,-100],['essais',14.5,17.6,-170,-110],['rayons',17.7,20.8,-170,-110],['caisse',20.9,25.6,-180,-130]];
const arEls=AR.map(([k,a,b,dx,dy],i)=>{const el=document.createElement('div');el.style.cssText='position:absolute;left:0;top:0';el.innerHTML=`<i class="ln" style="position:absolute;left:0;top:-1.5px;height:3px;background:${ZONES[k].c};transform-origin:0 50%"></i><i style="position:absolute;left:-10px;top:-10px;width:20px;height:20px;border-radius:50%;background:${ZONES[k].c};border:4px solid #fff;box-shadow:0 2px 10px rgba(0,0,0,.3)"></i><div class="bx" style="position:absolute;left:0;top:0;background:#fff;border-radius:18px;padding:12px 24px;font:700 36px Inter;color:#10263e;box-shadow:0 8px 28px rgba(16,38,62,.22);white-space:nowrap;border:3px solid ${ZONES[k].c}">${ZN[i][1]}</div>`;cur.el.appendChild(el);return el});
const VP=new THREE.Vector3();
cur.ticks.push(t=>{const u=t-tb(51);AR.forEach(([k,a,b,dx,dy],i)=>{const el=arEls[i];if(u<a||u>b){el.style.display='none';return}el.style.display='';
  VP.copy(bout.anchors[k]).project(camera);const x=(VP.x*.5+.5)*W,y=(-VP.y*.5+.5)*H;const pi=eo(prog(u,a,.5)),po=1-prog(u,b-.35,.35);
  el.style.left=x+'px';el.style.top=y+'px';el.style.opacity=pi*po;const L=Math.hypot(dx,dy)*pi,ang=Math.atan2(dy,dx);
  el.querySelector('.ln').style.cssText+=`;width:${L}px;transform:rotate(${ang}rad)`;const bx=el.querySelector('.bx');bx.style.transform=`translate(${dx}px,${dy}px) translate(${dx<0?'-100%':'0'},-50%)`})});
cue(tb(51+24.2/BAR),'register',.8);
A(`<div style="padding:18px 30px;font:700 44px Inter;color:#fff;background:#14a37f;border-radius:20px;box-shadow:0 10px 30px rgba(20,163,127,.4)">+1 vente attribuée</div>`,'left:1180px;top:96px',51+24.25/BAR,{anim:'pop',sfx:'ding',g:.7});

/* ---------------- 9. La vente et le bon ---------------- */
SC('bon',67,71);
kick('8 · La vente',67.0);head('Le bon relie la boutique à l\'événement',67.25);
A(`<div style="padding:56px 60px"><div style="font:700 26px Inter;letter-spacing:.14em;color:#ffc857">BON POUR LES INSCRITS</div><div style="font:italic 350 112px/1 Fraunces;margin:16px 0 22px;color:#fff">Un fartage<br>offert</div><div style="font:400 33px/1.4 Inter;color:rgba(255,255,255,.9)">pour tout achat de 100 € ou plus en boutique,<br>du 30 janvier au 13 février 2027.</div></div>`,'left:120px;top:330px;width:880px;height:520px',67.5,{cls:'card navy',anim:'up',dy:70,d:.9,sfx:'hit',g:.7,tf:'rotate(-1.5deg)'});
[['Le bon est présenté en caisse.',68.2],['L\'email est recueilli, avec consentement.',68.9],['Cette vente est attribuée à l\'événement.',69.6]].forEach(([t0,at],i)=>A(`<div style="display:flex;gap:24px;align-items:center"><span style="flex:none;width:58px;height:58px;border-radius:50%;background:#14a37f;color:#fff;font:700 34px/58px Inter;text-align:center">✓</span><span style="font:600 40px/1.25 Inter;color:var(--encre)">${t0}</span></div>`,`left:1090px;top:${370+i*150}px;width:720px`,at,{anim:'right',dx:60,sfx:'pop',g:.7}));
A(`<div class="p2" style="font-size:32px">On compte les ventes sur 14 jours, jusqu'au 13 février.</div>`,'left:120px;top:910px',70.1,{});

/* ---------------- 10. Mesure ---------------- */
SC('mesure',71,75);
kick('9 · Ce que l\'on mesure',71.0);head('Trois questions auxquelles on peut répondre',71.25);
[['D\'où vient chaque inscrit ?','Un formulaire et une liste Brevo par canal.',CHC.email],['Qui clique ?','Les clics par lien dans les emails, pas les ouvertures (faussées par Apple Mail).',CHC.influence],['Qui vient vraiment ?','Le tag « présent », ajouté au scan du QR code de check-in.',CHC.seo]].forEach(([q,a,c],i)=>A(`<div style="padding:44px 44px"><div style="width:68px;height:68px;border-radius:50%;background:${c};color:#fff;font:700 38px/68px Inter;text-align:center">${i+1}</div><div style="font:700 44px/1.15 Inter;color:var(--encre);margin:26px 0 18px">${q}</div><div style="font:400 34px/1.38 Inter;color:var(--texte)">${a}</div></div>`,`left:${120+i*580}px;top:330px;width:540px;height:430px`,71.6+i*.9,{cls:'card',anim:'up',dy:60,sfx:'num',g:.7}));

/* ---------------- 11. Limites ---------------- */
SC('limites',75,79);
kick('10 · Ce que l\'on ne prétend pas prouver',75.0);head('Les limites de la mesure',75.25);
[['Pas de preuve de causalité','Sans groupe témoin, on voit d\'où viennent les inscrits, pas si l\'événement cause les ventes.'],['Un lien copié devient « direct »','Sans paramètre utm_source, le canal d\'origine est perdu.'],['30 % et 50 % sont des hypothèses','Aucune étude fiable du commerce de ski n\'a été trouvée pour les confirmer.']].forEach(([q,a],i)=>A(`<div style="padding:44px 44px"><div style="font:700 26px Inter;letter-spacing:.14em;color:#c27c0e">LIMITE ${i+1}</div><div style="font:700 42px/1.18 Inter;color:var(--encre);margin:20px 0 18px">${q}</div><div style="font:400 33px/1.38 Inter;color:var(--texte)">${a}</div></div>`,`left:${120+i*580}px;top:330px;width:540px;height:430px;border-top:8px solid var(--qr)`,75.6+i*.9,{cls:'card',anim:'up',dy:60,sfx:'tick',g:.8}));

/* ---------------- 12. Résultats ---------------- */
SC('resultats',79,83);
kick('11 · Trois niveaux de résultat',79.0);head('Comment on jugera l\'événement',79.25);
[['Échec','Moins de 100 ventes,\nou moins de 400 inscrits.','#f0523d',300],['Rentable','100 ventes :\nl\'événement se paie.','#e8a317',410],['Réussite','120 ventes et au moins\n480 nouveaux contacts.','#14a37f',520]].forEach(([n,d,c,h],i)=>A(`<div style="padding:34px 40px"><div style="font:700 26px Inter;letter-spacing:.14em;color:${c}">${['NIVEAU 1','NIVEAU 2','NIVEAU 3'][i]}</div><div class="h2" style="font-size:80px;margin:8px 0 14px">${n}</div><div style="font:400 36px/1.35 Inter;color:var(--texte)">${d.replace('\n','<br>')}</div></div>`,`left:${120+i*580}px;top:${930-h}px;width:540px;height:${h}px;border-top:10px solid ${c}`,79.6+i*.9,{cls:'card',anim:'up',dy:70,sfx:'num',g:.8+i*.1}));
titleScene(83,88.5,true);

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
let lastView=-1;
window.renderFrame=(t)=>{
  const sA=tb(43),sB=tb(49),vA=tb(51),vB=tb(67);
  const shotOn=t>=sA-.8&&t<vB+.6;
  // fond clair <-> 3D
  const bgO=1-Math.min(prog(t,sA-.5,.6),1-prog(t,vB-.3,.6)*0);const bg=t<sA-.5?1:(t<vB-.3?1-prog(t,sA-.5,.6):prog(t,vB-.3,.6));
  bgEl.style.opacity=bg;skyEl.style.display=shotOn?'block':'none';renderer.domElement.style.display=shotOn?'block':'none';
  let viewDx=0;
  if(shotOn){
    let to,zones={};
    if(t<sB){const k=cl((t-sA)/(sB-sA));to=31.2;
      _p.set(8,15,32).lerp(new THREE.Vector3(-19,19,31),eio(k));camera.position.copy(_p);camera.lookAt(0,0,2);camera.fov=lerp(36,34,k);
      viewDx=230;ZN.forEach(([kk],i)=>{const a=tb(43.7+i*.88);zones[kk]=t<a?0:(t<a+.88?.95:.45)});}
    else{const u=t-vA;to=warp(u);runCam(to);viewDx=230*(1-eo(prog(t,sB,1.2)));
      const par=Object.keys(zwin);par.forEach(k=>{const [a,b]=zwin[k];zones[k]=to<a?0:to<b?.95:.22});if(to<32.85)par.forEach(k=>zones[k]=.45*(1-prog(to,31.2,1.6)))}
    camera.setViewOffset(W,H,-viewDx,0,W,H);camera.updateProjectionMatrix();
    bout.update(to,{zones,clock:t});
    renderer.render(scene,camera);
  }
  scenes.forEach(sc=>{const on=t>=sc.t0-.02&&t<sc.t1+.45;sc.el.style.display=on?'block':'none';if(!on)return;
    const po=1-prog(t,sc.t1-.02,.42);sc.el.style.opacity=sc.name==='final'?1:po;updateEls(sc,t);sc.ticks.forEach(f=>f(t))});
  const fd=t>tb(88.5)-1.3?prog(t,tb(88.5)-1.3,1.3):0;stageFade.style.opacity=fd;
};
const stageFade=document.createElement('div');stageFade.style.cssText='position:absolute;inset:0;background:#fff;z-index:9;opacity:0';document.getElementById('stage').appendChild(stageFade);
window.CUES=CUES;window.DUR=tb(88.46);window.ready=true;
