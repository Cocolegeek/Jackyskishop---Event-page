import {THREE,V,W,H,cl,lerp,prog,eo,eo5,eio,ebk,smooth,rnd,canvasTex,rr,env,MUS} from './core.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const CH={email:'#5aa9ff',seo:'#2ee6a6',influence:'#b58cff',social:'#ff6b5a',qr:'#ffc857',direct:'#aab4c0'};
export const CHN={email:'Base emailing',seo:'SEO et Google local',influence:'Influence et vidéos',social:'Social Ads',qr:'QR code en boutique',direct:'Lien direct'};
const KEYS=['email','seo','influence','social','qr','direct'];
const col=c=>new THREE.Color(c);
const hdr=(c,k)=>new THREE.Color(c).multiplyScalar(k);

/* ---------- sprite lumineux + points ---------- */
export function glowTex(){return canvasTex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)})}
const ptsMat=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uS:{value:900}},
 vertexShader:'attribute vec3 color;attribute float aS;attribute float aA;varying vec3 vC;varying float vA;uniform float uS;void main(){vC=color;vA=aA;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aS*uS/max(.1,-mv.z);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);a=a*a*vA;gl_FragColor=vec4(vC*(1.+a*1.5),a);}'});
export class Pts{constructor(n){this.n=n;this.g=new THREE.BufferGeometry();this.pos=new Float32Array(n*3);this.col=new Float32Array(n*3);this.s=new Float32Array(n);this.a=new Float32Array(n);
  this.g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));this.g.setAttribute('color',new THREE.BufferAttribute(this.col,3));this.g.setAttribute('aS',new THREE.BufferAttribute(this.s,1));this.g.setAttribute('aA',new THREE.BufferAttribute(this.a,1));
  this.mesh=new THREE.Points(this.g,ptsMat());this.mesh.frustumCulled=false}
  set(i,x,y,z,c,s,a){this.pos[i*3]=x;this.pos[i*3+1]=y;this.pos[i*3+2]=z;if(c){this.col[i*3]=c.r;this.col[i*3+1]=c.g;this.col[i*3+2]=c.b}this.s[i]=s;this.a[i]=a}
  flush(){['position','color','aS','aA'].forEach(k=>this.g.attributes[k].needsUpdate=true)}}

function panelMesh(w,h,tex,o={}){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false,depthWrite:false,...(o.blending?{}:{color:hdr('#ffffff',1.18)}),...o}));return m}
const roundAlpha=(w,h,r)=>canvasTex(w,h,(g)=>{g.fillStyle='#fff';rr(g,0,0,w,h,r);g.fill()});

/* ============ OUVERTURE / FINAL (photo façade) ============ */
export function buildOpen(A){
  const g=new THREE.Group();
  const al=roundAlpha(512,512,40);al.colorSpace=THREE.NoColorSpace;
  const card=new THREE.Mesh(new THREE.PlaneGeometry(4.6,4.6),new THREE.MeshBasicMaterial({map:A.facadeTex,alphaMap:al,transparent:true,toneMapped:false,color:'#fff'}));g.add(card);
  const glow=panelMesh(11,11,glowTex(),{blending:THREE.AdditiveBlending,color:'#ff9a4a',opacity:.55});glow.position.z=-.6;g.add(glow);
  const rim=new THREE.PointLight('#ffb070',60,16,2);rim.position.set(1,1.2,3);g.add(rim);
  const snow=new Pts(520);for(let i=0;i<520;i++)snow.set(i,0,0,0,col('#dce9ff'),.045+rnd(i)*.07,.5+rnd(i*3)*.5);g.add(snow.mesh);
  const streaks=[0,1,2].map(i=>{const m=panelMesh(14,.06,glowTex(),{blending:THREE.AdditiveBlending,color:i?'#8fb8ff':'#ffd9a8',opacity:0});m.position.set(0,-1+i*1.1,.5);g.add(m);return m});
  function update(t,o){
    const u=t;card.position.set(o.cx||2.5,0,0);card.rotation.y=-.28+Math.sin(u*.5)*.05+(o.ry||0);card.rotation.x=Math.sin(u*.4)*.02;
    const s=o.s||1;card.scale.setScalar(s);card.material.color.setScalar(o.br===undefined?1:o.br);glow.position.set(card.position.x,0,-.6);glow.material.opacity=.4+.35*(o.pulse||0)+(o.glow||0);
    for(let i=0;i<snow.n;i++){const x=((rnd(i)*26+t*(.2+rnd(i*5)*.4)*.6+ i*.01)%26)-13,y=((rnd(i*2)*14-t*(.35+rnd(i*7)*.5))%14+14)%14-7,z=-3+rnd(i*3)*13;snow.set(i,x,y,z,null,snow.s[i],snow.a[i])}snow.flush();
    streaks.forEach((m,i)=>{m.material.opacity=(o.streak||0)*(.8-i*.2);m.position.x=-6+((o.sx||0)*(1+i*.3))*12})}
  return {g,update};
}

/* ============ GRANDS CHIFFRES ============ */
export function buildNums(){
  const g=new THREE.Group();const defs=[['120','#fff',-4.8,.25,0],['100','#ffc857',.4,-.1,-3.5],['480','#5aa9ff',5.2,.15,-7]];
  const meshes=defs.map(([txt,c,x,y,z],i)=>{const tex=canvasTex(1024,512,(gg,w,h,v=1)=>{gg.font='italic 340 380px Fraunces';gg.textAlign='center';gg.textBaseline='middle';gg.shadowColor=c;gg.shadowBlur=60;gg.fillStyle=c;gg.fillText((i==2?'+':'')+(typeof v==='number'?Math.round(v):txt),w/2,h/2+10)});
    const m=panelMesh(4.8,2.4,tex,{color:hdr('#ffffff',2.4)});m.position.set(x,y,z);g.add(m);return {m,tex,i,txt}});
  const grid=new THREE.GridHelper(80,80,'#1e3a5c','#12233a');grid.position.y=-2.2;grid.material.transparent=true;grid.material.opacity=.5;g.add(grid);
  const dust=new Pts(260);for(let i=0;i<260;i++)dust.set(i,0,0,0,col(i%3?'#9db8e0':'#ffd9a8'),.05+rnd(i)*.05,.4+rnd(i*2)*.5);g.add(dust.mesh);
  function update(t){const t0=4.35;
    [[4.6,5.9,120],[6.3,7.1,100],[7.5,8.5,480]].forEach(([a,b,v],i)=>{const o=meshes[i];const k=eo5(prog(t,a,1.0));o.m.visible=t>=a;o.m.material.opacity=k;o.m.scale.setScalar(.85+.15*k);
      const c=eo(prog(t,a+.1,b-a));if(t>=a&&t<a+(b-a)+.2)o.tex.userData.redraw(v*c);else if(t>=a+(b-a)&&o.tex.userData.last!==1){o.tex.userData.redraw(v);o.tex.userData.last=1}});
    for(let i=0;i<260;i++){dust.set(i,((rnd(i)*40+t*.3*(.3+rnd(i*3)))%40)-20,(rnd(i*2)*10-4)+Math.sin(t*.5+i)*.2,-14+rnd(i*5)*16,null,dust.s[i],dust.a[i])}dust.flush()}
  return {g,update};
}

/* ============ ENTONNOIR 800 → 400 → 120 ============ */
export function buildFunnel(){
  const g=new THREE.Group();const N=800;
  const gates=[{z:-16,r:5.8,keep:1,label:'800'},{z:-8.5,r:3.9,keep:.5,label:'400'},{z:0,r:2.4,keep:.15,label:'120'}];
  const ringMat=c=>new THREE.MeshBasicMaterial({color:hdr(c,2.6),toneMapped:false,transparent:true});
  const rings=gates.map((gt,i)=>{const grp=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(gt.r,.045,16,128),ringMat('#ffffff'));grp.add(t);
    const d=panelMesh(gt.r*2,gt.r*2,glowTex(),{blending:THREE.AdditiveBlending,color:['#5aa9ff','#b58cff','#ffc857'][i],opacity:.22});grp.add(d);grp.position.z=gt.z;g.add(grp);return {grp,t,d}});
  const P=new Pts(N);const shares=[['email',320],['social',200],['seo',160],['influence',120]];const cols=[];shares.forEach(([k,n])=>{for(let i=0;i<n;i++)cols.push(col(CH[k]))});
  const fate=[];for(let i=0;i<N;i++){fate.push({a:rnd(i*1.3),r:Math.sqrt(rnd(i*2.7)),ang:rnd(i*3.9)*6.283,t0:8.9+rnd(i*5.1)*3.2,v:5.5+rnd(i*7.7)*1.5,s:rnd(i*9.1)})}
  fate.sort((a,b)=>a.s-b.s);
  function update(t){
    gates.forEach((gt,i)=>{const app=[8.9,10.5,12.1][i];const k=eo5(prog(t,app,.9));rings[i].grp.visible=t>app-.05;rings[i].grp.scale.setScalar(.6+.4*k);rings[i].t.material.opacity=k;rings[i].d.material.opacity=.22*k*(1+.8*(env('low',t)))});
    for(let i=0;i<N;i++){const f=fate[i];const dt=t-f.t0;if(dt<0){P.set(i,0,0,-60,cols[i],0,0);continue}
      const z=-30+f.v*dt;let x,y,s=.2,a=.9;
      // rayon du tube selon z
      const R=z<-16?lerp(7.2,5.8,smooth(cl((z+30)/14))):z<-8.5?lerp(5.8,3.9,smooth((z+16)/7.5)):z<0?lerp(3.9,2.4,smooth((z+8.5)/8.5)):2.4;
      let dead=false,dz=0;
      if(f.s>1-.5*1&&false){}
      // gate B (keep .5) et gate C (keep .15 du total)
      const keepB=f.s<.5, keepC=f.s<.15;
      let zEnd=1e9;if(!keepB)zEnd=-8.5;else if(!keepC)zEnd=0;
      if(z>zEnd){dead=true;dz=(z-zEnd)}
      const rr_=f.r*R*.92;x=Math.cos(f.ang+t*.15)*rr_;y=Math.sin(f.ang+t*.15)*rr_*.75;const zz=dead?zEnd:z;
      if(dead){const k=cl(dz/1.6);s=.2*(1-k)+.02;a=.9*(1-k)}
      else if(z>6){a=cl(1-(z-6)/6)}
      P.set(i,x,y,zz,cols[i],s,a)}
    P.flush()}
  g.add(P.mesh);
  return {g,update,gates};
}

/* ============ SIX FLUX ============ */
export function buildStreams(){
  const g=new THREE.Group();const nodes=[];const curves=[];const P=new Pts(6*90);
  KEYS.forEach((k,i)=>{const y=lerp(4.6,-4.6,i/5);const p0=V(-9.5,y,(rnd(i)-.5)*2);const c=new THREE.CatmullRomCurve3([p0,V(-4.5,y*.8,p0.z+(i%2?1:-1)*1.4),V(1,y*.25,(i%2?-1:1)*1.0),V(6,0,0)]);curves.push(c);
    const tube=new THREE.Mesh(new THREE.TubeGeometry(c,80,.022,6,false),new THREE.MeshBasicMaterial({color:hdr(CH[k],2.2),transparent:true,opacity:.0,toneMapped:false,blending:THREE.AdditiveBlending}));g.add(tube);
    const node=new THREE.Mesh(new THREE.SphereGeometry(.22,24,18),new THREE.MeshBasicMaterial({color:hdr(CH[k],3),toneMapped:false}));node.position.copy(p0);g.add(node);
    const halo=panelMesh(1.8,1.8,glowTex(),{blending:THREE.AdditiveBlending,color:CH[k],opacity:.0});halo.position.copy(p0);g.add(halo);nodes.push({tube,node,halo,p0,k})});
  const portal=new THREE.Group();portal.position.set(6,0,0);portal.rotation.y=-.5;const pr=new THREE.Mesh(new THREE.TorusGeometry(2.4,.06,16,128),new THREE.MeshBasicMaterial({color:hdr('#ffffff',2.6),toneMapped:false}));portal.add(pr);
  const pd=panelMesh(6,6,glowTex(),{blending:THREE.AdditiveBlending,color:'#9fc8ff',opacity:.35});portal.add(pd);const pr2=new THREE.Mesh(new THREE.TorusGeometry(1.8,.025,12,96),new THREE.MeshBasicMaterial({color:hdr('#9fc8ff',2.4),toneMapped:false,transparent:true,opacity:.8}));const pr3=new THREE.Mesh(new THREE.TorusGeometry(1.2,.02,12,96),new THREE.MeshBasicMaterial({color:hdr('#9fc8ff',2.2),toneMapped:false,transparent:true,opacity:.6}));portal.add(pr2);portal.add(pr3);g.add(portal);g.add(P.mesh);
  const reveal=[15.23,17.04,17.64,18.07,19.44,20.48];
  function update(t,o={}){
    nodes.forEach((n,i)=>{const k=eo5(prog(t,reveal[i],.7));n.node.scale.setScalar(.01+k);n.halo.material.opacity=.7*k*(1+.6*(o.pulse||0));n.tube.material.opacity=.55*k;
      for(let j=0;j<90;j++){const idx=i*90+j;if(k<.99&&t<reveal[i]+.2){P.set(idx,0,0,-99,null,0,0);continue}const u=((t*.28+j/90+i*.17)%1);const p=curves[i].getPointAt(u);const jig=Math.sin((j+i*9)*7.1)*.05;P.set(idx,p.x,p.y+jig,p.z,col(CH[n.k]),.07+(j%7==0?.07:0),.9*cl(Math.min(u*6,(1-u)*4)))}});
    P.flush();pr.material.opacity=1;const open=eo5(prog(t,21.2,.5));portal.scale.setScalar(1+open*.5+.04*(o.pulse||0));pr2.rotation.set(t*.4,t*.3,0);pr3.rotation.set(-t*.5,t*.35,t*.2);pd.material.opacity=.3+open*.5}
  return {g,update,nodes,portalPos:V(6,0,0)};
}

/* ============ TÉLÉPHONE ============ */
export function buildPhone(A,hs){
  const g=new THREE.Group();
  const body=new THREE.Mesh(new RoundedBoxGeometry(1.06,2.2,.12,8,.16),new THREE.MeshStandardMaterial({color:'#1a1f27',metalness:.9,roughness:.28}));body.castShadow=true;g.add(body);
  // écran
  const SW=540,SH=1140;
  const pageC=document.createElement('canvas');pageC.width=SW;pageC.height=2400;const pg=pageC.getContext('2d');
  const scr=canvasTex(SW,SH,null);const sg=scr.userData.g;
  const email='camille@exemple.fr';
  function drawPage(typed,tick,press,ok){const g2=pg;g2.fillStyle='#fff';g2.fillRect(0,0,SW,2400);
    g2.drawImage(A.logoN,34,34,76,55);g2.fillStyle='#10263e';g2.font='500 13px Inter';g2.fillStyle='#5b6672';rr(g2,34,130,300,34,17);g2.strokeStyle='#e5e8eb';g2.lineWidth=1.5;g2.stroke();g2.fillStyle='#4a5663';g2.fillText('Samedi 30 janvier 2027 · Avoriaz',50,152);
    g2.fillStyle='#10263e';g2.font='italic 340 66px Fraunces';g2.fillText("L'Atelier des",34,246);g2.fillText('champions',34,312);
    g2.fillStyle='#5b6672';g2.font='400 19px Inter';g2.fillText('Faites contrôler vos skis gratuitement par',34,360);g2.fillText('les techniciens de JackyskiShop.',34,386);
    g2.fillStyle='#10263e';rr(g2,34,414,170,52,14);g2.fill();g2.fillStyle='#fff';g2.font='600 18px Inter';g2.fillText("Je m'inscris",58,447);
    g2.save();rr(g2,34,500,SW-68,420,30);g2.clip();g2.drawImage(A.facade,34,500-60,SW-68,SW-68);g2.restore();
    // bloc offre
    g2.fillStyle='#f6f7f8';rr(g2,34,960,SW-68,150,16);g2.fill();g2.fillStyle='#10263e';g2.font='700 17px Inter';g2.fillText('Offre pour les inscrits',54,996);g2.fillStyle='#2b3846';g2.font='400 17px Inter';g2.fillText('Un fartage offert pour tout achat de 100 €',54,1026);g2.fillText('ou plus en boutique, jusqu’au 13 février.',54,1052);
    // formulaire
    const fy=1200;g2.fillStyle='#eef1f5';g2.fillRect(0,fy-60,SW,900);g2.fillStyle='#fff';rr(g2,30,fy,SW-60,520,18);g2.fill();
    g2.fillStyle='#3a4556';g2.font='700 30px Inter';g2.fillText('Inscrivez-vous !',56,fy+66);g2.font='400 17px Inter';g2.fillText("Recevez l'invitation et le rappel par email.",56,fy+102);
    g2.font='700 17px Inter';g2.fillText('Votre email',56,fy+150);g2.fillStyle='#d33';g2.fillText('*',144,fy+150);
    g2.strokeStyle=typed>0&&!ok?'#10263e':'#cdd3da';g2.lineWidth=2;rr(g2,56,fy+164,SW-112,50,8);g2.stroke();g2.fillStyle='#18222e';g2.font='400 22px Inter';g2.fillText(email.slice(0,typed)+(typed>0&&!ok&&Math.floor(typed*2)%2==0?'|':''),70,fy+197);
    g2.strokeStyle='#98a2ad';g2.lineWidth=2;rr(g2,56,fy+250,26,26,5);g2.stroke();if(tick){g2.fillStyle='#10263e';rr(g2,56,fy+250,26,26,5);g2.fill();g2.fillStyle='#fff';g2.font='700 20px Inter';g2.fillText('✓',60,fy+271)}
    g2.fillStyle='#3a4556';g2.font='700 14.5px Inter';['J’accepte de recevoir des emails de JackyskiShop','au sujet de l’Atelier des champions. Je peux me','désinscrire à tout moment*'].forEach((l,i)=>g2.fillText(l,96,fy+262+i*22));
    g2.fillStyle=press?'#0a1a2c':'#10263e';rr(g2,56,fy+340+(press?2:0),176,52,26);g2.fill();g2.fillStyle='#fff';g2.font='700 19px Inter';g2.fillText("Je m'inscris",88,fy+373+(press?2:0));
    if(ok){g2.fillStyle='#16a068';rr(g2,56,fy+420,SW-112,56,14);g2.fill();g2.fillStyle='#fff';g2.font='700 21px Inter';g2.fillText('✓  Inscription enregistrée',82,fy+456)}}
  const mat=new THREE.MeshBasicMaterial({map:scr,toneMapped:false,color:hdr('#ffffff',1.15)});const screen=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.11),mat);screen.position.z=.062;g.add(screen);
  const island=new THREE.Mesh(new THREE.PlaneGeometry(.26,.07),new THREE.MeshBasicMaterial({color:'#05070a'}));island.position.set(0,.98,.064);g.add(island);
  const halo=panelMesh(7,7,glowTex(),{blending:THREE.AdditiveBlending,color:'#6aa6ff',opacity:.28});halo.position.z=-.5;g.add(halo);
  // temps de frappe
  const hit=hs;
  function update(t){const u=t-21.5;
    let typed=0;for(let i=0;i<email.length;i++)if(t>=hit[i])typed=i+1;
    const tick=t>=hit[email.length];const press=t>=hit[email.length+2]&&t<hit[email.length+2]+.18;const ok=t>=28.032;
    drawPage(typed,tick,press,ok);
    const sc=eio(prog(t,22.0,1.8));const scroll=lerp(0,1150,sc)+lerp(0,0,0);
    sg.clearRect(0,0,SW,SH);sg.drawImage(pageC,0,scroll,SW,SH,0,0,SW,SH);scr.needsUpdate=true;
    g.rotation.y=-.35+.18*Math.sin(u*.5)+(1-eo5(prog(t,21.5,.9)))*.9;g.rotation.x=.05*Math.sin(u*.4);g.position.y=Math.sin(u*.9)*.06;
    const s=.5+.5*eo5(prog(t,21.5,.9));g.scale.setScalar(Math.max(.01,s));halo.material.opacity=.2+.3*eo(prog(t,21.5,1))+(ok?.15:0)}
  return {g,update,screen};
}

/* ============ BREVO : Formulaires → Listes ============ */
export function buildBrevo(){
  const g=new THREE.Group();const CW=2560,CH_=1280;
  const forms=['Email','SEO et Google local','Influence','Social Ads','QR boutique','Direct'];
  const lists=['Inscrits - email','Inscrits - SEO et Google local','Inscrits - influence','Inscrits - Social Ads','Inscrits - QR boutique','Inscrits - direct'];
  const counts=[0,0,0,0,0,0];const IDS=[4,5,6,7,8,9];
  const tex=canvasTex(CW,CH_,null);const gg=tex.userData.g;
  const rowY=i=>340+i*130;
  function draw(cnt,hi,lineP,o={}){gg.clearRect(0,0,CW,CH_);
    gg.fillStyle='#fff';rr(gg,0,0,CW,CH_,40);gg.fill();gg.save();rr(gg,0,0,CW,CH_,40);gg.clip();
    gg.fillStyle='#d9f3c8';gg.fillRect(0,0,CW,120);gg.fillStyle='#0a7a52';gg.font='600 72px Inter';gg.fillText('Brevo',54,86);
    gg.fillStyle='#fff';rr(gg,CW-330,34,170,52,26);gg.fill();gg.fillStyle='#10263e';gg.font='600 30px Inter';gg.fillText('◆ Ask AI',CW-312,70);
    // colonne gauche : formulaires
    gg.fillStyle='#18222e';gg.font='600 52px Inter';gg.fillText('Forms',60,230);gg.font='500 28px Inter';gg.fillStyle='#6b7683';gg.fillText('Sign-up',60,285);gg.fillStyle='#10263e';gg.fillRect(60,298,110,5);
    forms.forEach((f,i)=>{const y=rowY(i)-30;const on=hi===i;gg.fillStyle=on?'#eef4ff':'#fff';gg.strokeStyle=on?CH[KEYS[i]]:'#e4e8ed';gg.lineWidth=on?5:2.5;rr(gg,60,y,1000,100,18);gg.fill();gg.stroke();
      gg.fillStyle=CH[KEYS[i]];gg.beginPath();gg.arc(104,y+50,14,0,7);gg.fill();gg.fillStyle='#18222e';gg.font='600 31px Inter';gg.fillText('Inscription à l’event - '+f,140,y+60)});
    // colonne droite : listes
    gg.fillStyle='#18222e';gg.font='600 52px Inter';gg.fillText('Lists',1500,230);gg.font='500 28px Inter';gg.fillStyle='#6b7683';gg.fillText('Folder : Atelier des champions',1500,285);
    gg.font='600 24px Inter';gg.fillStyle='#8a95a2';gg.fillText('LISTS',1520,330);gg.fillText('ID',2050,330);gg.fillText('CONTACTS',2230,330);
    lists.forEach((l,i)=>{const y=rowY(i)-30+30;const on=hi===i;gg.fillStyle=on?'#eef4ff':'#fff';gg.strokeStyle=on?CH[KEYS[i]]:'#e4e8ed';gg.lineWidth=on?5:2.5;rr(gg,1500,y,960,100,18);gg.fill();gg.stroke();
      gg.fillStyle=CH[KEYS[i]];gg.fillRect(1500,y+20,10,60);gg.fillStyle='#18222e';gg.font='600 30px Inter';gg.fillText(l,1530,y+62);gg.fillStyle='#6b7683';gg.font='400 30px Inter';gg.fillText('#'+IDS[i],2050,y+62);
      gg.fillStyle='#10263e';gg.font='700 44px Inter';gg.fillText(String(cnt[i]),2290,y+66)});
    // liens
    for(let i=0;i<6;i++){const p=cl(lineP[i]===undefined?0:lineP[i]);if(p<=0)continue;const y1=rowY(i)+20,y2=rowY(i)+50;gg.strokeStyle=CH[KEYS[i]];gg.lineWidth=7;gg.lineCap='round';gg.beginPath();gg.moveTo(1070,y1);const x=lerp(1070,1490,p);gg.bezierCurveTo(1200,y1,1360,y2,x,lerp(y1,y2,p));gg.stroke();gg.fillStyle=CH[KEYS[i]];gg.beginPath();gg.arc(x,lerp(y1,y2,p),11,0,7);gg.fill()}
    gg.fillStyle='#8a95a2';gg.font='italic 400 26px Inter';gg.fillText('Illustration : les nombres de contacts sont un exemple.',1500,1230);
    gg.restore();tex.needsUpdate=true}
  const al=roundAlpha(256,128,16);
  const panel=panelMesh(13,6.5,tex,{});g.add(panel);
  const glow=panelMesh(17,10,glowTex(),{blending:THREE.AdditiveBlending,color:'#7dd9a8',opacity:.18});glow.position.z=-.3;g.add(glow);
  // incréments
  const inc=[[28.45,3],[28.85,0],[29.2,1],[29.443,3],[29.64,4],[29.843,0],[30.041,2],[30.15,5]];
  const P=new Pts(40);
  function update(t,o={}){
    const cnt=[0,0,0,0,0,0];inc.forEach(([tt,i])=>{if(t>=tt+.45)cnt[i]++});
    const lineP=[];KEYS.forEach((k,i)=>{lineP[i]=eo(prog(t,28.1+i*.09,.7))});
    const hi=KEYS.findIndex((k,i)=>inc.some(([tt,j])=>j===i&&t>=tt&&t<tt+.5));
    draw(cnt,hi===-1?(t<28.4?3:-1):hi,lineP);
    const k=eo5(prog(t,28.03,.7));panel.scale.setScalar(.7+.3*k);panel.material.opacity=k;glow.material.opacity=.18*k+.1*(o.pulse||0);
    let n=0;inc.forEach(([tt,i])=>{const u=(t-tt)/.45;if(u>=0&&u<1){const x=lerp(-6,6.2,smooth(u)),y=lerp(-3.6,3.0-i*.0-(i-2.5)*.0,smooth(u));const yy=lerp(-4.3,1.5-(i-2.5)*.0,0);const ty=1.9-(i*.04);const tgtY=2.15-(i+0.0)*.0;
      const rowYw=2.15-((rowY(i)+30)/CH_)*6.5+.0;P.set(n++,lerp(-5.6,4.9,smooth(u)),lerp(-3.9,rowYw,smooth(u)),.3,col(CH[KEYS[i]]),.22,1-u*.4)}});
    for(let j=n;j<40;j++)P.set(j,0,0,-99,null,0,0);P.flush()}
  g.add(P.mesh);
  return {g,update,panel};
}

/* ============ CHRONOLOGIE J-45 → J ============ */
export function buildTimeline(A){
  const g=new THREE.Group();
  const days=[0,20,26,40,45];const X=d=>-9+d/45*18;
  const bar=new THREE.Mesh(new THREE.BoxGeometry(18.4,.05,.05),new THREE.MeshBasicMaterial({color:'#2a3d57',toneMapped:false}));g.add(bar);
  const fill=new THREE.Mesh(new THREE.BoxGeometry(1,.07,.07),new THREE.MeshBasicMaterial({color:hdr('#ffffff',2.4),toneMapped:false}));g.add(fill);
  const nodes=days.map((d,i)=>{const c=['#2ee6a6','#5aa9ff','#ff6b5a','#5aa9ff','#ffc857'][i];const s=new THREE.Mesh(new THREE.SphereGeometry(i==4?.34:.2,24,18),new THREE.MeshBasicMaterial({color:hdr(c,3),toneMapped:false}));s.position.set(X(d),0,0);g.add(s);
    const beam=panelMesh(.9,6,glowTex(),{blending:THREE.AdditiveBlending,color:c,opacity:0});beam.position.set(X(d),2.6,0);g.add(beam);
    const halo=panelMesh(2.4,2.4,glowTex(),{blending:THREE.AdditiveBlending,color:c,opacity:0});halo.position.set(X(d),0,.1);g.add(halo);return {s,beam,halo,c,x:X(d)}});
  const mailT=(img)=>{const t=canvasTex(512,640,(gg)=>{gg.fillStyle='#fff';rr(gg,0,0,512,640,22);gg.fill();gg.save();rr(gg,0,0,512,640,22);gg.clip();gg.drawImage(img,0,0,img.width,img.width*1.25,0,0,512,640);gg.restore()});return t};
  const m1=panelMesh(1.9,2.4,mailT(A.mailInv));m1.position.set(X(20),2.3,.2);g.add(m1);const m2=panelMesh(1.9,2.4,mailT(A.mailRap));m2.position.set(X(40),2.3,.2);g.add(m2);
  const times=[30.244,30.441,30.645,30.842,31.237];
  function update(t,o={}){
    nodes.forEach((n,i)=>{const k=eo5(prog(t,times[i],.35));n.s.scale.setScalar(.2+.8*k);n.beam.material.opacity=.9*k*(i==4?1.6:1);n.halo.material.opacity=.9*k});
    const last=nodes.reduce((a,n,i)=>t>=times[i]?i:a,-1);const xr=last<0?-9:(last>=4?9:lerp(nodes[last].x,nodes[last+1].x,smooth(cl((t-times[last])/(times[last+1]-times[last])))));
    fill.scale.x=Math.max(.01,xr+9);fill.position.x=-9+(xr+9)/2;
    [[m1,times[1]],[m2,times[3]]].forEach(([m,tt],i)=>{const k=ebk(prog(t,tt,.45));m.visible=t>=tt;m.scale.setScalar(Math.max(.01,k));m.position.y=2.3+Math.sin(t*3+i)*.05;m.material.opacity=1})}
  return {g,update,nodes,times};
}

/* ============ BON ============ */
export function buildBon(A){
  const g=new THREE.Group();
  const tx=canvasTex(1536,768,(gg,w,h)=>{gg.fillStyle='#10263e';rr(gg,0,0,w,h,56);gg.fill();gg.fillStyle='rgba(255,255,255,.07)';gg.beginPath();gg.arc(w-120,120,300,0,7);gg.fill();
    gg.fillStyle='#ffc857';gg.font='600 38px Inter';gg.fillText('BON POUR LES INSCRITS',90,130);gg.fillStyle='#fff';gg.font='italic 340 190px Fraunces';gg.fillText('Un fartage',90,330);gg.fillText('offert',90,500);
    gg.font='400 42px Inter';gg.fillStyle='#d6e0ee';gg.fillText('pour tout achat de 100 € ou plus en boutique',90,610);gg.fillText('du 30 janvier au 13 février 2027',90,668);gg.drawImage(A.logoW,w-330,h-250,230,165)});
  const card=new THREE.Mesh(new RoundedBoxGeometry(6,3,.1,6,.18),[new THREE.MeshStandardMaterial({color:'#0d1f33',roughness:.4,metalness:.5}),new THREE.MeshStandardMaterial({color:'#0d1f33'}),new THREE.MeshStandardMaterial({color:'#0d1f33'}),new THREE.MeshStandardMaterial({color:'#0d1f33'}),new THREE.MeshBasicMaterial({map:tx,toneMapped:false,color:hdr('#ffffff',1.15)}),new THREE.MeshStandardMaterial({color:'#0d1f33'})]);
  g.add(card);const halo=panelMesh(14,9,glowTex(),{blending:THREE.AdditiveBlending,color:'#ffc857',opacity:.2});halo.position.z=-.5;g.add(halo);
  function update(t){const k=eo5(prog(t,47.55,.9));card.scale.setScalar(.6+.4*k);card.rotation.y=-.5+.45*k+Math.sin(t*.8)*.05;card.rotation.x=.12*Math.sin(t*.6);card.position.y=Math.sin(t*1.1)*.08;halo.material.opacity=.2*k}
  return {g,update};
}

/* ============ STUDIO DONNÉES : tours, instruments, marches ============ */
export function buildStudio(A){
  const g=new THREE.Group();
  const floor=new THREE.Mesh(new THREE.CircleGeometry(60,64),new THREE.MeshStandardMaterial({color:'#0e1a2e',roughness:.2,metalness:.7,envMapIntensity:1.4}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;g.add(floor);
  const grid=new THREE.GridHelper(120,120,'#1c3556','#0f1d31');grid.position.y=.01;grid.material.transparent=true;grid.material.opacity=.55;g.add(grid);
  const key=new THREE.SpotLight('#cfe0ff',900,50,.5,.7,1.6);key.position.set(0,14,6);key.target.position.set(0,0,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);g.add(key);g.add(key.target);
  const l2=new THREE.PointLight('#ff9a5a',120,22,2);l2.position.set(-8,3,5);g.add(l2);const l3=new THREE.PointLight('#4f8dff',140,22,2);l3.position.set(8,3,3);g.add(l3);
  /* tours */
  const specs=[['influence',120,-4.6],['seo',160,-1.55],['social',200,1.55],['email',320,4.6]];const tTimes=[50.44,52.05,53.67,55.234];
  const towers=specs.map(([k,v,x],i)=>{const H=v/320*5.2+.6;const m=new THREE.Mesh(new RoundedBoxGeometry(1.6,1,1.6,3,.08),new THREE.MeshStandardMaterial({color:CH[k],roughness:.25,metalness:.35,emissive:CH[k],emissiveIntensity:.12}));m.position.set(x,0,0);m.castShadow=true;g.add(m);
    const cap=panelMesh(3.6,3.6,glowTex(),{blending:THREE.AdditiveBlending,color:CH[k],opacity:.0});cap.rotation.x=-Math.PI/2;g.add(cap);return {m,cap,H,x,k,v,anchor:V(x,H,0)}});
  /* instruments */
  const inst=[['D’où vient chaque inscrit','Une liste Brevo par canal','#5aa9ff'],['Qui clique','Clics par lien · pas les ouvertures','#b58cff'],['Qui vient','Tag « présent » · QR de check-in','#2ee6a6'],['Quelles ventes','Bon en caisse + email recueilli','#ffc857']];
  const instM=inst.map(([a,b,c],i)=>{const t=canvasTex(1024,640,(gg,w,h)=>{gg.fillStyle='rgba(12,22,38,.88)';rr(gg,0,0,w,h,48);gg.fill();gg.strokeStyle=c;gg.lineWidth=6;rr(gg,3,3,w-6,h-6,46);gg.stroke();gg.fillStyle=c;gg.font='600 34px Inter';gg.fillText(['① MESURE','② MESURE','③ MESURE','④ MESURE'][i],64,100);gg.fillStyle='#fff';gg.font='italic 340 84px Fraunces';gg.fillText(a,64,250);gg.fillStyle='#c4d0e0';gg.font='400 44px Inter';gg.fillText(b,64,340);
      gg.fillStyle=c;for(let k=0;k<6;k++){gg.globalAlpha=.25+k*.12;rr(gg,64+k*150,470,120,60,16);gg.fill()}gg.globalAlpha=1});
    const m=panelMesh(4.2,2.62,t);g.add(m);return m});
  /* limites */
  const lim=[['Pas de preuve de causalité','Aucun groupe témoin'],['Un lien copié tombe en « direct »','Pas de paramètre UTM, pas de canal'],['30 % et 50 % : des hypothèses','Aucune étude fiable du retail ski']];
  const limM=lim.map(([a,b],i)=>{const t=canvasTex(1024,512,(gg,w,h)=>{gg.fillStyle='rgba(30,22,10,.9)';rr(gg,0,0,w,h,44);gg.fill();gg.strokeStyle='#ffb347';gg.lineWidth=6;rr(gg,3,3,w-6,h-6,42);gg.stroke();gg.fillStyle='#ffb347';gg.font='700 40px Inter';gg.fillText('LIMITE',64,96);gg.fillStyle='#fff';gg.font='italic 340 76px Fraunces';gg.fillText(a,64,236);gg.fillStyle='#e8d2ae';gg.font='400 42px Inter';gg.fillText(b,64,320)});
    const m=panelMesh(4.2,2.1,t);g.add(m);return m});
  /* marches */
  const steps=[['Échec','moins de 100 ventes','#ff6b5a',.8],['Rentable','100 ventes','#ffc857',2.0],['Réussite','120 ventes · 480 contacts','#2ee6a6',3.4]];
  const stepsM=steps.map(([n,s,c,h],i)=>{const m=new THREE.Mesh(new RoundedBoxGeometry(3.6,h,3.2,4,.1),new THREE.MeshStandardMaterial({color:c,roughness:.3,metalness:.3,emissive:c,emissiveIntensity:.1}));m.position.set(-4+i*4,h/2,0);m.castShadow=true;g.add(m);
    const tt=canvasTex(1024,256,(gg,w,h)=>{gg.fillStyle='#071019';gg.font='700 90px Inter';gg.textAlign='center';gg.fillText(n.toUpperCase(),w/2,110);gg.font='500 52px Inter';gg.fillText(s,w/2,190)});const lab=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.85),new THREE.MeshBasicMaterial({map:tt,transparent:true,toneMapped:false}));lab.rotation.x=-Math.PI/2;lab.position.set(-4+i*4,h+.02,.6);g.add(lab);return {m,lab,h,c}});
  const orb=new THREE.Mesh(new THREE.SphereGeometry(.34,32,24),new THREE.MeshBasicMaterial({color:hdr('#ffffff',1.6),toneMapped:false}));g.add(orb);const orbGlow=panelMesh(3,3,glowTex(),{blending:THREE.AdditiveBlending,color:'#fff',opacity:.22});g.add(orbGlow);
  const P=new Pts(200);const dust=new Pts(300);for(let i=0;i<300;i++)dust.set(i,0,0,0,col(i%3?'#6f9bd8':'#ffb98a'),.05+rnd(i)*.05,.35+rnd(i*2)*.4);g.add(dust.mesh);
  const bgGlow=[['#2a5cff',-14,6,-18],['#a04cff',12,8,-20],['#ff7a3d',0,3,-26]].map(([c,x,y,z])=>{const m=panelMesh(26,16,glowTex(),{blending:THREE.AdditiveBlending,color:c,opacity:.16});m.position.set(x,y,z);g.add(m);return m});
  function update(t,o={}){
    key.intensity=900;for(let i=0;i<300;i++)dust.set(i,((rnd(i)*36+t*.25)%36)-18,((rnd(i*2)*12+t*.15*(.4+rnd(i)))%12),-12+rnd(i*5)*24,null,dust.s[i],dust.a[i]);dust.flush();bgGlow.forEach((m,i)=>m.material.opacity=.14+.08*(o.pulse||0));
    towers.forEach((tw,i)=>{const a=tTimes[i];const k=eo5(prog(t,a,1.1))*(1-eo(prog(t,56.0,.5)));const h=Math.max(.001,tw.H*k);tw.m.scale.y=h;tw.m.position.y=h/2;tw.m.visible=t>=a-.01&&t<56.6;tw.cap.position.set(tw.x,h+.02,0);tw.cap.material.opacity=.7*k+.4*(o.pulse||0)*k;tw.m.material.emissiveIntensity=.12+.5*(o.pulse||0)});
    // instruments
    const it=[56.05,58.456,60.035,61.637];const ang0=t*.05;
    instM.forEach((m,i)=>{const k=ebk(prog(t,it[i],.6));const out=1-eo(prog(t,62.2,.4));m.visible=t>=it[i]&&t<62.7;m.scale.setScalar(Math.max(.01,k)*out);const a=-.9+i*.6;m.position.set(i%2?2.4:-2.4,i<2?3.7:1.05,0);m.rotation.set(0,(i%2?-1:1)*.14,0);m.scale.multiplyScalar(.92)});
    const lt=[62.444,63.4,64.88];limM.forEach((m,i)=>{const k=ebk(prog(t,lt[i],.55));const out=1-eo(prog(t,65.45,.3));m.visible=t>=lt[i]&&t<65.8;m.scale.setScalar(Math.max(.01,k)*out);m.position.set(-4.3+i*4.3,2.3+(i%2)*.5,-1);m.scale.multiplyScalar(.88)});
    const st=[65.631,68.04,71.233];stepsM.forEach((s,i)=>{const k=eo5(prog(t,st[i]-.5,.8));s.m.visible=t>=st[i]-.5;s.lab.visible=s.m.visible;s.m.scale.y=Math.max(.001,k);s.m.position.y=s.h*k/2;s.lab.position.y=s.h*k+.02});
    const u=prog(t,65.9,5.4);const ox=lerp(-4,4,eio(u));const hAt=x=>x<=0?lerp(.8,2.0,smooth(cl((x+4)/4))):lerp(2.0,3.4,smooth(cl(x/4)));const oy=hAt(ox)+.45+Math.abs(Math.sin(u*Math.PI*5))*.45*(1-u);
    orb.position.set(ox,oy,0);orbGlow.position.copy(orb.position);orb.visible=orbGlow.visible=t>=65.8&&t<72.3;
    const fin=t>=72.05?eo(prog(t,72.05,.6)):0;orbGlow.scale.setScalar(.5+fin*1.5);
    // particules d'étincelles au sommet
    let n=0;if(t>=71.233&&t<74){for(let i=0;i<150;i++){const a=rnd(i)*6.28,r=(t-71.233)*(1.5+rnd(i*3)*2.5);P.set(n++,4+Math.cos(a)*r,3.9+Math.abs(Math.sin(a))*r*.7,Math.sin(a)*r*.5,col(i%2?'#2ee6a6':'#ffffff'),.1,Math.max(0,1-(t-71.233)/2.6))}}
    for(let j=n;j<200;j++)P.set(j,0,0,-99,null,0,0);P.flush();
  }
  g.add(P.mesh);
  return {g,update,towers,stepsM,orb};
}
let camera0=null;export function bindCam(c){camera0=c}
