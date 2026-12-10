import {THREE,V,W,H,cl,lerp,prog,eo,eo5,eio,ebk,smooth,rnd,scene,camera,renderer,composer,bloom,grade,loadMusic,MUS,env,hitPulse,loadTex,loadImg,canvasTex,rr,dom,ar,updateUI} from './core.js';
import {buildBoutique,ZONES} from './boutique.js';
import {CH,CHN,buildOpen,buildNums,buildFunnel,buildStreams,buildPhone,buildBrevo,buildTimeline,buildBon,buildStudio,bindCam} from './data.js';
await loadMusic();
await document.fonts.load('italic 340 100px Fraunces');for(const w of [400,500,600,700])await document.fonts.load(w+' 30px Inter');
const A={};
A.logoW=await loadImg('/repo/assets/logo-blanc.png');A.logoWT=await loadTex('/repo/assets/logo-blanc.png');A.logoN=await loadImg('/repo/assets/logo-nuit.png');
A.facade=await loadImg('/repo/assets/photos/facade.jpg');A.facadeTex=await loadTex('/repo/assets/photos/facade.jpg');
A.mailInv=await loadImg('/repo/docs/captures/email-invitation-bureau.jpg');A.mailRap=await loadImg('/repo/docs/captures/email-rappel-bureau.jpg');
bindCam(camera);
const J=MUS.j;const HITS=J.hits.filter(h=>h[1]>=.45).map(h=>h[0]);
const typing=J.hits.filter(h=>h[0]>=23.4&&h[0]<28&&h[1]>=.38).map(h=>h[0]);

/* ---- sets ---- */
const open=buildOpen(A),nums=buildNums(),funnel=buildFunnel(),streams=buildStreams(),phone=buildPhone(A,typing),brevo=buildBrevo(),tl=buildTimeline(A),bon=buildBon(A),studio=buildStudio(A);
const bout=await buildBoutique(A);
const sets=[[open.g,[[0,4.3],[76.1,90]]],[nums.g,[[4.2,9.0]]],[funnel.g,[[8.85,15.4]]],[streams.g,[[15.2,21.7]]],[phone.g,[[21.5,28.1]]],[brevo.g,[[28.0,30.1]]],[tl.g,[[30.0,31.4]]],[bout.root,[[31.24,47.6]]],[bon.g,[[47.5,50.6]]],[studio.g,[[50.4,76.3]]]];
sets.forEach(([g])=>scene.add(g));
/* ciel boutique */
const skyG=new THREE.SphereGeometry(180,32,16);const skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=normalize(p).y;vec3 top=vec3(.03,.07,.16),mid=vec3(.12,.2,.38),hor=vec3(.95,.55,.38);vec3 c=mix(hor,mid,smoothstep(-.02,.22,h));c=mix(c,top,smoothstep(.2,.8,h));gl_FragColor=vec4(c,1.);}'});
const sky=new THREE.Mesh(skyG,skyM);scene.add(sky);

/* ---- caméra ---- */
const shots=[];
const S=(t0,t1,fp,fl,tp,tl_,f=35,f2,o={})=>shots.push({t0,t1,from:{p:fp,l:fl,f},to:{p:tp,l:tl_,f:f2||f},ease:o.ease||eio,sh:o.sh===undefined?.6:o.sh});
// ouverture
S(0,3.477,[.3,.25,12.5],[1.7,0,0],[.1,.1,8.6],[1.9,0,0],30,30);
S(3.477,4.2,[.1,.1,8.6],[1.9,0,0],[.7,.15,6.9],[2.4,.05,0],30,27,{ease:eo});
// chiffres
S(4.2,6.3,[-5.0,.3,10.5],[-4.8,.25,0],[-1.6,.1,8.6],[.2,0,-3.4],34,34);
S(6.3,8.85,[-1.6,.1,8.6],[.2,0,-3.4],[5.2,.3,6.6],[5.2,.15,-7],34,32);
// entonnoir
S(8.85,15.23,[1.0,.7,5.8],[0,0,-10],[-1.0,.3,7.6],[0,0,-10],42,42);
// flux
S(15.23,19.44,[-13,2.2,13],[-5,0,0],[-4,.8,12],[1,0,0],38,38);
S(19.44,21.5,[-4,.8,12],[1,0,0],[2.6,.2,8],[6,0,0],38,34,{ease:eo});
// téléphone
S(21.5,28.03,[2.4,.4,7.4],[0,.1,0],[.4,.15,4.6],[0,.05,0],32,30);
// brevo
S(28.03,30.0,[-.6,.1,15.0],[0,0,0],[.5,.1,13.0],[0,0,0],35,35);
// timeline
S(30.0,31.24,[-1.2,1.8,14.6],[0,.6,0],[0,.9,12.3],[0,.7,0],46,46,{sh:0});
// boutique
S(31.24,32.85,[-17,17,27],[0,0,2],[-10,9.5,18],[-4,0,3],34,34,{ease:eo});
S(32.85,34.44,[-9.6,1.7,11.6],[-7.2,1.2,4.6],[-9.2,1.75,7.6],[-7.4,1.2,3.9],38,38);
S(34.44,37.27,[-2.4,2.0,6.3],[-5.2,1.1,3.0],[-3.4,2.0,5.6],[-5.3,1.1,3.0],40,40);
S(37.27,39.23,[-1.2,2.7,.2],[-6.2,1.0,-4.3],[-2.6,2.2,-.8],[-6.4,1.0,-4.8],44,44);
S(39.23,40.83,[-6.4,1.7,-1.0],[-8.5,1.1,-3.4],[-7.0,1.5,-1.8],[-8.5,1.1,-3.4],40,36);
S(40.83,42.43,[-1.6,2.0,.9],[1.6,1.0,-3.8],[-.4,2.0,.2],[2.0,1.0,-3.6],42,42);
S(42.43,43.63,[1.6,2.0,3.8],[5.5,1.0,-1.2],[2.8,2.0,3.2],[5.5,1.0,-1.2],42,42);
S(43.63,45.64,[4.4,1.9,5.2],[8.2,1.2,3.0],[5.4,1.9,4.7],[8.3,1.2,3.0],38,38);
S(45.64,47.5,[3,3.4,9.5],[3,0,1.4],[1.5,21,6],[1,0,0],34,34);
// bon
S(47.5,50.44,[.2,.3,9.4],[0,0,0],[-.3,.1,6.6],[0,0,0],30,30);
// studio
S(50.44,56.05,[-12,2.4,15],[0,1.8,0],[2,2.8,15.5],[0,2,0],36,36);
S(56.05,62.44,[0,2.5,13],[0,2.2,2],[1.4,2.3,11],[0,2.2,2],40,40);
S(62.44,65.63,[0,2.5,10.6],[0,2.0,-1],[-1,2.3,9.4],[0,2.0,-1],40,40);
S(65.63,72.05,[-9.5,1.6,10.5],[0,1.9,0],[3.2,3.2,12],[0,2.2,0],38,36);
S(72.05,76.07,[5,3.5,10],[4,3.2,0],[-1,10,17],[2,2,0],38,40,{ease:eo});
// final
S(76.07,84.8,[0,.2,7.4],[1.8,0,0],[.5,.1,10.2],[1.5,0,0],30,30,{sh:.3});
const _p=new THREE.Vector3(),_a=new THREE.Vector3(),_b=new THREE.Vector3();
function runCam(t){
  let s=shots.find(s=>t>=s.t0&&t<s.t1)||(t<shots[0].t0?shots[0]:shots[shots.length-1]);
  const k=s.ease(cl((t-s.t0)/(s.t1-s.t0)));
  _p.set(...s.from.p).lerp(_a.set(...s.to.p),k);const L=_b.set(...s.from.l).lerp(new THREE.Vector3(...s.to.l),k);
  const sh=s.sh*.016;_p.x+=Math.sin(t*1.7)*sh+Math.sin(t*4.3)*sh*.35;_p.y+=Math.sin(t*1.3+1)*sh*.7;L.x+=Math.sin(t*2.1+2)*sh*.5;L.y+=Math.sin(t*1.9)*sh*.3;
  camera.position.copy(_p);camera.lookAt(L);
  const pulse=hitPulse(t,HITS,.22);camera.fov=lerp(s.from.f,s.to.f,k)-1.8*pulse;camera.updateProjectionMatrix();
}

/* ---- textes ---- */
const T1=(txt,css,t0,t1,o={})=>dom(`<span class="ttl" style="font-size:${o.fs||150}px;display:block;padding-bottom:.16em;${o.c?'color:'+o.c:''}">${txt}</span>`,{t0,t1,mode:'mask',d:o.d||1.0,out:.3,cls:'msk',css});
const KK=(txt,css,t0,t1)=>dom(`<span class="kick">${txt}</span>`,{t0,t1,css,mode:'rise',d:.6});
// ouverture
T1("L'Atelier",'left:150px;top:320px',.69,4.1,{fs:150});T1('des champions','left:150px;top:480px',.84,4.1,{fs:150});
[['Samedi',150,1.631],['30 janvier',350,2.032],['2027',640,2.432],['Avoriaz',780,2.833]].forEach(([w,x,t])=>dom(`<span class="kick" style="font-size:30px;color:#fff">${w}</span>`,{t0:t,t1:4.1,mode:'pop',d:.35,css:`left:${x}px;top:720px`}));
dom('<span class="kick" style="font-size:20px;opacity:.7">JackyskiShop · Diagnostic gratuit de vos skis</span>',{t0:3.0,t1:4.1,mode:'fade',css:'left:150px;top:810px'});
// objectif
KK('Objectif','left:150px;top:120px',4.35,8.85);
ar(V(-4.8,-1.25,0),'<b>120 ventes</b>en boutique, du jour J à J+14',{t0:5.5,t1:8.85,dx:-30,dy:90,color:'#ffffff'});
ar(V(.4,-1.3,-3.5),'<b>100 ventes</b>seuil de rentabilité<small>6 000 € ÷ 60 € de marge par panier</small>',{t0:7.1,t1:8.85,dx:-30,dy:90,color:'#ffc857'});
ar(V(5.2,-1.25,-7),'<b>480 contacts</b>nouveaux et consentants, à J+30',{t0:8.25,t1:8.9,dx:-30,dy:90,color:'#5aa9ff'});
// entonnoir
KK('Calcul à rebours','left:150px;top:120px',9.0,15.2);
ar(V(2.4,0,0),'<b>120 ventes</b>l’objectif',{t0:9.5,t1:15.2,dx:110,dy:20,color:'#ffc857'});
ar(V(-2.75,-2.75,-8.5),'<b>400 visiteurs</b>en boutique<small>hypothèse : 30 % achètent</small>',{t0:10.9,t1:15.2,dx:-110,dy:80,color:'#b58cff'});
ar(V(-4.1,4.1,-16),'<b>800 inscrits</b>à recruter<small>hypothèse : 50 % viennent</small>',{t0:12.4,t1:15.2,dx:-110,dy:-30,color:'#5aa9ff'});
dom('<span class="ttl" style="font-size:78px">D’où viendront ces 800 inscrits ?</span>',{t0:13.9,t1:15.1,mode:'rise',css:'left:150px;top:900px'});
// flux
KK('6 canaux · 6 liens suivis','left:150px;top:120px',15.4,21.4);
streams.nodes.forEach((n,i)=>ar(n.p0,`<b style="color:${CH[n.k]}">${CHN[n.k]}</b><small class="mono" style="font-family:monospace">${n.k=='direct'?'sans paramètre':'?utm_source='+n.k}</small>`,{t0:[15.23,17.04,17.64,18.07,19.44,20.48][i]+.1,t1:21.0,dx:80,dy:(i<3?90:-90),color:CH[n.k]}));
// téléphone
KK('La page lit le lien, puis choisit le formulaire','left:150px;top:120px',21.6,28.0);
dom('<span class="lab" style="font-family:monospace;font-size:28px"><b style="color:#ff6b5a">utm_source=social</b><br>→ formulaire « Social Ads »</span>',{t0:22.1,t1:25.2,mode:'rise',css:'left:150px;top:420px'});
dom('<span class="lab"><b>Un seul champ : l’email.</b><br>Consentement :<br>case non cochée par défaut.</span>',{t0:25.4,t1:28.0,mode:'rise',css:'left:150px;top:420px'});
// brevo
KK('Brevo · un formulaire par canal, une liste par canal','left:150px;top:120px',28.15,30.0);
dom('<span class="ttl" style="font-size:62px">Le canal est connu dès l’inscription.</span>',{t0:28.7,t1:30.0,mode:'rise',css:'left:150px;top:900px'});
// chronologie
const tlLab=[['16 déc · J-45','annonce SEO et Google local'],['5 janv · J-25','invitation par email'],['11 janv · J-19','lancement Social Ads'],['25 janv · J-5','rappel par email'],['30 janv · JOUR J','en boutique']];
tl.nodes.forEach((n,i)=>ar(new THREE.Vector3(n.x,0,0),`<b style="font-size:26px">${tlLab[i][0]}</b>${tlLab[i][1]}`,{t0:tl.times[i],t1:31.24,dx:i==4?-10:6,dy:i%2?-200:130,color:['#2ee6a6','#5aa9ff','#ff6b5a','#5aa9ff','#ffc857'][i]}));
// jour J
T1('30 janvier 2027','left:150px;top:420px',31.237,32.8,{fs:190,d:.8});
dom('<span class="kick" style="font-size:28px">Avoriaz · en boutique</span>',{t0:31.5,t1:32.8,mode:'rise',css:'left:156px;top:640px'});
const zc=ZONES;
ar(bout.anchors.entree,'<b>Entrée</b>QR code de check-in',{t0:32.9,t1:34.4,dx:110,dy:-70,color:zc.entree.c});
ar(bout.anchors.qr,'<b>Scan</b>le contact reçoit le tag « présent »',{t0:33.63,t1:34.4,dx:150,dy:90,color:zc.entree.c});
ar(bout.anchors.accueil,'<b>Accueil</b>émargement',{t0:34.5,t1:37.2,dx:-120,dy:-80,color:zc.accueil.c});
ar(bout.anchors.atelier,'<b>Atelier</b>diagnostic gratuit<small>fartage · carres · réglage DIN</small>',{t0:37.3,t1:39.2,dx:150,dy:-90,color:zc.atelier.c});
ar(new THREE.Vector3(-8.4,1.2,-3.4),'<b>Carres et fartage</b>par les techniciens',{t0:39.3,t1:40.8,dx:160,dy:-130,color:zc.atelier.c});
ar(bout.anchors.essais,'<b>Essais</b>de matériel',{t0:40.9,t1:42.4,dx:-140,dy:-100,color:zc.essais.c});
ar(bout.anchors.rayons,'<b>Rayons</b>fartage offert dès 100 € d’achat',{t0:42.5,t1:43.6,dx:-140,dy:-110,color:zc.rayons.c});
ar(bout.anchors.caisse,'<b>Caisse</b>bon présenté · email recueilli',{t0:43.7,t1:45.6,dx:-130,dy:-120,color:zc.caisse.c});
ar(new THREE.Vector3(8.4,1.6,3.0),'<b>+1 vente attribuée</b>objectif : 120<small>mesurée sur 14 jours</small>',{t0:45.645,t1:46.9,dx:-40,dy:-130,color:'#ffffff'});
const legend=[['entree','Entrée · QR code'],['accueil','Accueil · émargement'],['atelier','Atelier · diagnostic'],['essais','Essais · matériel'],['rayons','Rayons · offre'],['caisse','Caisse · bon et email']];
dom(legend.map(([k,l])=>`<div style="display:flex;align-items:center;gap:16px;margin:12px 0;font:600 30px Inter"><i style="width:18px;height:18px;border-radius:50%;background:${zc[k].c};box-shadow:0 0 18px ${zc[k].c}"></i>${l}</div>`).join(''),{t0:46.0,t1:47.5,mode:'rise',css:'left:150px;top:300px'});
// bon
KK('Après l’événement','left:150px;top:120px',47.7,50.4);
dom('<span class="ttl" style="font-size:70px">14 jours pour mesurer les ventes.</span>',{t0:48.9,t1:50.4,mode:'rise',css:'left:150px;top:900px'});
// studio
KK('Répartition visée des 800 inscrits · hypothèse du groupe','left:150px;top:120px',50.5,56.0);
studio.towers.forEach((tw,i)=>ar(tw.anchor,`<b style="color:${CH[tw.k]}">${tw.v}</b>${CHN[tw.k]}<small>${Math.round(tw.v/8)} %</small>`,{t0:[50.44,52.05,53.67,55.234][i]+.35,t1:56.0,dx:0,dy:-90,color:CH[tw.k]}));
KK('Ce que Brevo permet de mesurer','left:150px;top:120px',56.15,62.4);
KK('Ce qu’on ne prétend pas prouver','left:150px;top:120px',62.5,65.6);
KK('Trois niveaux de résultat','left:150px;top:120px',65.7,72.0);
dom('<span class="ttl" style="font-size:110px">120 ventes · 480 contacts</span>',{t0:72.052,t1:74.2,mode:'mask',cls:'msk',css:'left:150px;top:420px',d:.8});
T1('Un lien,','left:150px;top:230px',74.432,76.0,{fs:190});T1('une liste','left:150px;top:410px',75.244,76.0,{fs:190});T1('par chemin.','left:150px;top:590px',75.436,76.0,{fs:190});
// final
dom(`<img src="/repo/assets/logo-blanc.png" style="width:150px;display:block">`,{t0:76.25,t1:90,mode:'rise',css:'left:150px;top:170px'});
T1("L'Atelier des champions",'left:150px;top:350px',76.45,90,{fs:130});
dom('<span class="kick" style="font-size:32px;color:#fff">Samedi 30 janvier 2027 · Avoriaz</span>',{t0:77.3,t1:90,mode:'rise',css:'left:156px;top:560px'});
dom('<span class="lab" style="font-size:36px">Diagnostic gratuit de vos skis, sur inscription.<br>Un fartage offert dès 100 € d’achat.</span>',{t0:78.1,t1:90,mode:'rise',css:'left:156px;top:640px'});
dom('<span class="chip" style="font-size:22px;letter-spacing:.06em;text-transform:none;background:rgba(255,255,255,.16)">cocolegeek.github.io/Jackyskishop---Event-page</span>',{t0:79.2,t1:90,mode:'rise',css:'left:156px;top:790px'});
dom('<span style="font:400 17px Inter;color:rgba(255,255,255,.55)">Exercice pédagogique · Sorbonne, M2 Marketing digital · Musique : « Epic No Copyright Trailer Music · Powerful Action Synths » par ArcticFoxMusic</span>',{t0:79.8,t1:90,mode:'fade',css:'left:150px;top:1018px'});

/* ---- flashs ---- */
const FL=[[.69,.5],[15.226,.55],[21.5,.3],[28.032,.55],[31.237,.95],[50.44,.8],[55.234,.5],[72.052,.55],[76.07,1.0]];
const BG=[[0,'#04070d'],[31.24,'#0a1424'],[47.5,'#04070d'],[50.4,'#050a14']];
const tmpC=new THREE.Color();
const vis=(t,ws)=>ws.some(([a,b])=>t>=a&&t<b);
window.renderFrame=(t)=>{
  sets.forEach(([g,w])=>g.visible=vis(t,w));
  const inB=t>=31.24&&t<47.6;sky.visible=inB;
  scene.background=inB?null:tmpC.set(t>=50.4&&t<76.3?'#050a14':'#04070d');scene.fog=inB?new THREE.Fog('#16243d',60,170):new THREE.Fog(t>=50.4&&t<76.3?'#050a14':'#04070d',22,90);
  const pulse=hitPulse(t,HITS,.18);
  runCam(t);
  open.update(t,t<4.3?{cx:3.7,s:1+(t>3.477?.25*eo(prog(t,3.477,.7)):0),streak:(t<1?0:Math.exp(-((t-.69)%.5)/.2)*.6),sx:prog(t,.69,.9),pulse,br:eo(prog(t,.69,.5))}:{cx:4.55,s:.88,pulse,br:eo(prog(t,76.1,.8))*.95,glow:.15});
  nums.update(t);funnel.update(t);streams.update(t,{pulse});phone.update(t);brevo.update(t,{pulse});tl.update(t);bon.update(t);studio.update(t,{pulse});
  bout.update(t,{zones:Object.fromEntries(Object.keys(ZONES).map(k=>[k,(()=>{const w={entree:[32.85,34.4],accueil:[34.44,37.3],atelier:[37.27,40.8],essais:[40.83,42.43],rayons:[42.43,43.63],caisse:[43.63,45.7]}[k];const on=t>=w[0]&&t<w[1]?.85:0;const all=t>=45.7&&t<47.5?.85:0;return Math.max(on*.8,all)})()]))});
  // scale des points
  const sc=H*.5/Math.tan(THREE.MathUtils.degToRad(camera.fov)/2);scene.traverse(o=>{if(o.isPoints&&o.material.uniforms&&o.material.uniforms.uS)o.material.uniforms.uS.value=sc});
  // post
  bloom.strength=.42+.45*env('low',t)+.35*pulse;bloom.radius=.7;bloom.threshold=inB?1.0:1.25;
  renderer.toneMappingExposure=inB?1.0:1.0;
  let fl=0;for(const [c,s] of FL){const d=t-c;if(d>=0&&d<.9)fl=Math.max(fl,s*Math.exp(-d/.11))}
  grade.uniforms.uFlash.value=Math.min(1,fl);
  let fd=0;if(t<.69)fd=1;else if(t>83.6)fd=prog(t,83.6,1.1);grade.uniforms.uFade.value=fd;
  grade.uniforms.uTime.value=t;grade.uniforms.uCA.value=.0009+.0022*pulse;
  updateUI(t);composer.render();
};
window.ready=true;
