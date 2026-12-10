import {THREE,V,cl,lerp,smooth,rnd,canvasTex,rr,eo,eio} from './core.js';
import {Pts} from './pts.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const mg=(l)=>mergeGeometries(l.map(g=>g.index?g.toNonIndexed():g));
const M=(c,r=.6,m=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
export const ZONES={
  entree:{c:'#ffc857',name:'Entrée',rect:[-9.2,4.2,-5.2,6.2]},
  accueil:{c:'#5aa9ff',name:'Accueil',rect:[-7,1.6,-2.8,5.0]},
  atelier:{c:'#2ee6a6',name:'Atelier',rect:[-9.9,-6.2,-2.3,-1.4]},
  essais:{c:'#b58cff',name:'Essais',rect:[-1.3,-6.1,4.3,-1.6]},
  rayons:{c:'#ff7a5a',name:'Rayons',rect:[4.3,-5.5,9.6,1.2]},
  caisse:{c:'#7de3ff',name:'Caisse',rect:[5.4,1.8,9.6,5.4]}
};

function plankTex(){return canvasTex(2048,2048,(g,w,h)=>{
  const n=14,ph=h/n;for(let i=0;i<n;i++){let x=0;while(x<w){const L=260+rnd(i*7+x)*520;const v=rnd(i*13+x*.1);const c=`hsl(${28+v*6},${40+v*10}%,${40+v*12}%)`;g.fillStyle=c;g.fillRect(x,i*ph,Math.min(L,w-x),ph-3);
    for(let k=0;k<26;k++){g.strokeStyle=`rgba(60,32,14,${.05+rnd(k+x+i)*.08})`;g.lineWidth=1+rnd(k*3+i)*2;const yy=i*ph+rnd(k*5+x+i)*ph;g.beginPath();g.moveTo(x,yy);g.lineTo(x+Math.min(L,w-x),yy+(rnd(k+i)-.5)*6);g.stroke()}
    g.fillStyle='rgba(30,16,6,.5)';g.fillRect(x,i*ph,3,ph-3);x+=L}}
  g.fillStyle='rgba(30,16,6,.5)';for(let i=0;i<n;i++)g.fillRect(0,i*ph+ph-3,w,3)})}
function slatTex(base='#5b3a24'){return canvasTex(1024,1024,(g,w,h)=>{const n=24,sw=w/n;for(let i=0;i<n;i++){const v=rnd(i*3.3);g.fillStyle=`hsl(${22+v*6},${38+v*8}%,${22+v*7}%)`;g.fillRect(i*sw,0,sw-2,h);for(let k=0;k<30;k++){g.strokeStyle=`rgba(20,10,4,${.06+rnd(k+i)*.08})`;g.beginPath();const x=i*sw+rnd(k*9+i)*sw;g.moveTo(x,0);g.lineTo(x+(rnd(k)-.5)*6,h);g.stroke()}g.fillStyle='rgba(0,0,0,.45)';g.fillRect(i*sw+sw-2,0,2,h)}})}
function concreteTex(){return canvasTex(1024,1024,(g,w,h)=>{g.fillStyle='#4a4f55';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${rnd(i)>.5?255:0},${rnd(i)>.5?255:0},${rnd(i)>.5?255:0},.03)`;g.fillRect(rnd(i*1.7)*w,rnd(i*2.9)*h,2+rnd(i)*5,2+rnd(i*3)*5)}})}
function qrTex(){return canvasTex(512,640,(g,w,h)=>{g.fillStyle='#fff';rr(g,0,0,w,h,28);g.fill();const n=25,s=(w-80)/n;g.fillStyle='#10263e';
  const fin=(x,y)=>{g.fillRect(40+x*s,40+y*s,7*s,7*s);g.fillStyle='#fff';g.fillRect(40+(x+1)*s,40+(y+1)*s,5*s,5*s);g.fillStyle='#10263e';g.fillRect(40+(x+2)*s,40+(y+2)*s,3*s,3*s)};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const f=(x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16);if(!f&&rnd(x*31+y*17)>.5)g.fillRect(40+x*s,40+y*s,s,s)}
  fin(0,0);fin(18,0);fin(0,18);g.fillStyle='#10263e';g.font='700 46px Inter';g.textAlign='center';g.fillText('Check-in',w/2,h-48)})}

export async function buildBoutique(A){
  const root=new THREE.Group();const dyn=[];
  const floorT=plankTex();floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;floorT.repeat.set(2,1.3);
  const slat=slatTex();slat.wrapS=slat.wrapT=THREE.RepeatWrapping;
  const mWoodD=M('#4a3020',.6),mWoodL=M('#c58b56',.5),mLam=M('#eceff2',.35),mSteel=M('#b9c1ca',.3,.9),mBlack=M('#161a20',.5),mCtr=M('#1a2330',.25,.1),mWhite=M('#fafafa',.4);
  const add=(o,p=root)=>{p.add(o);return o};
  const box=(w,h,d,mat,x,y,z,r=.015,p=root)=>{const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2-1e-3,h/2-1e-3,d/2-1e-3)),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
  /* sol */
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(20,12.5),new THREE.MeshStandardMaterial({map:floorT,color:'#e6d6c4',roughness:.4,metalness:0,envMapIntensity:.8}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;add(floor);
  const conc=new THREE.Mesh(new THREE.PlaneGeometry(7.7,4.85),new THREE.MeshStandardMaterial({map:concreteTex(),roughness:.7}));
  conc.rotation.x=-Math.PI/2;conc.position.set(-6.15,.004,-3.825);conc.receiveShadow=true;add(conc);
  /* murs */
  const wallM=new THREE.MeshStandardMaterial({map:slat,roughness:.75});
  slat.repeat.set(6,1);
  const back=box(20,3.6,.25,wallM,0,1.8,-6.375);
  const wl=box(.25,3.6,12.5,wallM.clone(),-10.125,1.8,0);const wr=box(.25,3.6,12.5,wallM.clone(),10.125,1.8,0);
  wl.material.map=slat.clone();wl.material.map.repeat.set(5,1);wl.material.map.needsUpdate=true;wr.material.map=wl.material.map;
  /* liseré haut clair (look maquette) */
  const edgeM=new THREE.MeshBasicMaterial({color:'#f4f1ea'});
  [[0,3.62,-6.375,20.3,.05,.3],[-10.125,3.62,0,.3,.05,12.8],[10.125,3.62,0,.3,.05,12.8]].forEach(([x,y,z,w,h,d])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),edgeM);m.position.set(x,y,z);add(m)});
  /* façade vitrée (muret + montants), porte ouverte à x=-7 */
  const glass=new THREE.MeshPhysicalMaterial({color:'#bcd8ee',transparent:true,opacity:.1,roughness:.05,metalness:0,depthWrite:false});
  const frameM=M('#1b222b',.4,.6);
  for(let x=-10;x<=10;x+=2.5){if(Math.abs(x+7)<1.1)continue;box(.07,3.4,.07,frameM,x,1.7,6.25,.01)}
  [[-10,-8],[-6,10]].forEach(([a,b])=>{const gl=new THREE.Mesh(new THREE.PlaneGeometry(b-a,3.3),glass);gl.position.set((a+b)/2,1.75,6.25);add(gl);box(b-a,.07,.07,frameM,(a+b)/2,3.4,6.25);box(b-a,.5,.08,mWoodD,(a+b)/2,.25,6.25)});
  box(4,.07,.07,frameM,-7,3.4,6.25);box(.07,3.4,.07,frameM,-8.05,1.7,6.25);box(.07,3.4,.07,frameM,-5.95,1.7,6.25);
  /* poutres */
  for(let x=-9;x<=9;x+=3)box(.22,.3,12.4,mWoodD,x,3.45,0,.02);
  /* luminaires */
  const lamps=[[-7,3],[-4,3],[-7,-3.5],[-3,-3.5],[1.5,-3.5],[5.5,-3.5],[5.5,1],[7.5,3.6],[0,2]];const lampLights=[];
  lamps.forEach(([x,z])=>{const sh=new THREE.Mesh(new THREE.ConeGeometry(.28,.26,24,1,true),new THREE.MeshStandardMaterial({color:'#22262c',emissive:'#ffcf9a',emissiveIntensity:2.6,side:THREE.DoubleSide,roughness:.5}));sh.position.set(x,2.55,z);add(sh);
    const cord=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.9),mBlack);cord.position.set(x,3.05,z);add(cord);
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(.07,12,12),new THREE.MeshBasicMaterial({color:new THREE.Color('#fff1d6').multiplyScalar(3)}));bulb.position.set(x,2.5,z);add(bulb);
    const pl=new THREE.PointLight('#ffc994',17,10,2);pl.position.set(x,2.4,z);add(pl);lampLights.push(pl)});
  const key=new THREE.DirectionalLight('#fff3e0',2.2);key.position.set(-4,12,9);key.target.position.set(0,0,0);key.castShadow=true;
  key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-13,right:13,top:9,bottom:-9,near:1,far:35});key.shadow.bias=-.0004;key.shadow.normalBias=.03;add(key);add(key.target);
  const hemi=new THREE.HemisphereLight('#dfe9f5','#8a6a50',.9);add(hemi);
  /* skis */
  const skiG=(()=>{const g=new THREE.BoxGeometry(.078,1.78,.014,1,28,1);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>.82)p.setZ(i,p.getZ(i)+Math.pow((y-.82)/.96,2)*.12);if(y<-.9+.2)p.setZ(i,p.getZ(i)+Math.pow((-y-.7)/.2,2)*.015)}g.computeVertexNormals();return g})();
  const skiTex=canvasTex(128,512,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#0d1219';g.fillRect(0,h*.05,w,h*.08);g.fillRect(0,h*.82,w,h*.06);g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.moveTo(0,h*.5);g.lineTo(w,h*.3);g.lineTo(w,h*.42);g.lineTo(0,h*.62);g.fill()});
  const skiPal=['#ff6a1f','#1c3a5e','#f1f3f5','#d62f3a','#1f8a8a','#e5b13a','#2f5bd6','#0f1a28'];
  function skis(n,fn,mat){const im=new THREE.InstancedMesh(skiG,new THREE.MeshStandardMaterial({map:skiTex,roughness:.3,metalness:.15}),n);const o=new THREE.Object3D();
    for(let i=0;i<n;i++){fn(o,i);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,new THREE.Color(skiPal[Math.floor(rnd(i*5.1+n)*skiPal.length)]))}im.castShadow=im.receiveShadow=true;add(im);return im}
  skis(26,(o,i)=>{o.position.set(9.78-.02*(i%2),1.0,-5.7+i*.29);o.rotation.set(0,Math.PI/2,0)});
  // ski wall racks (rails)
  box(.1,.06,8,mWoodL,9.9,1.85,-1.6);box(.1,.06,8,mWoodL,9.9,.35,-1.6);box(.04,3.4,.04,mSteel,9.95,1.7,-5.8);
  /* demo skis essais (A-frame) */
  box(.08,1.8,.08,mWoodD,-.4,.9,-4.9);box(.08,1.8,.08,mWoodD,3.4,.9,-4.9);box(3.9,.07,.08,mWoodL,1.5,1.65,-4.9);box(3.9,.07,.08,mWoodL,1.5,.55,-4.9);
  skis(12,(o,i)=>{o.position.set(-.1+i*.3,1.0,-4.95);o.rotation.set(-.06,0,0)});
  /* tapis essais */
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(5.4,3.6),M('#1d3a46',.95));rug.rotation.x=-Math.PI/2;rug.position.set(1.5,.006,-3.7);rug.receiveShadow=true;add(rug);
  /* bancs + chaussures essais */
  box(2.6,.42,.55,mWoodL,2.0,.21,-2.7);
  const bootG=mg([new RoundedBoxGeometry(.34,.18,.14,2,.03).translate(0,.09,0),new RoundedBoxGeometry(.13,.36,.14,2,.03).translate(-.09,.22,0)]);
  const boots=new THREE.InstancedMesh(bootG,M('#e8ecf0',.35),8);{const o=new THREE.Object3D();for(let i=0;i<8;i++){o.position.set(.9+i*.32,.43,-2.7);o.rotation.set(0,rnd(i)*.25-.1,0);o.updateMatrix();boots.setMatrixAt(i,o.matrix);boots.setColorAt(i,new THREE.Color(['#ff6a1f','#e8ecf0','#2f5bd6','#161a20'][i%4]))}boots.castShadow=true;add(boots)}
  /* vestes rayons */
  const jacG=mg([new RoundedBoxGeometry(.5,.66,.2,3,.07).translate(0,-.33,0),new THREE.CapsuleGeometry(.07,.5,4,8).rotateZ(.25).translate(-.31,-.34,0),new THREE.CapsuleGeometry(.07,.5,4,8).rotateZ(-.25).translate(.31,-.34,0)]);
  const jacPal=['#ff6a1f','#1c3a5e','#f1f3f5','#d62f3a','#1f8a8a','#e5b13a','#2f5bd6','#0f1a28'];
  [[5.6,-5.7,0],[8.2,-5.7,0]].forEach(([x,z],r)=>{box(2.4,.04,.04,mSteel,x,1.75,z-.0);box(.04,1.8,.04,mSteel,x-1.2,.9,z);box(.04,1.8,.04,mSteel,x+1.2,.9,z);
    const im=new THREE.InstancedMesh(jacG,M('#fff',.7),16);const o=new THREE.Object3D();for(let i=0;i<16;i++){o.position.set(x-1.12+i*.15,1.72,z);o.rotation.y=(rnd(i+r)-.5)*.2;o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,new THREE.Color(jacPal[Math.floor(rnd(i*7+r*3)*8)]))}im.castShadow=true;add(im)});
  /* îlot casques */
  box(2.1,.85,1.1,mWoodL,5.5,.425,-1.0,.04);
  const helG=mg([new THREE.SphereGeometry(.14,16,12,0,Math.PI*2,0,Math.PI*.62).translate(0,.08,0)]);
  const hel=new THREE.InstancedMesh(helG,new THREE.MeshStandardMaterial({color:'#fff',roughness:.25,metalness:.2}),10);{const o=new THREE.Object3D();for(let i=0;i<10;i++){o.position.set(4.7+(i%5)*.4,.88,-1.3+Math.floor(i/5)*.5);o.rotation.y=rnd(i)*6;o.updateMatrix();hel.setMatrixAt(i,o.matrix);hel.setColorAt(i,new THREE.Color(jacPal[i%8]))}hel.castShadow=true;add(hel)}
  box(1.6,.5,.7,mWoodL,7.9,.25,-1.9);box(1.2,.04,3,mWoodD,7.3,1.0,-3.2); // étagère/ banc
  /* ATELIER */
  box(6.2,.92,.8,mSteel.clone(),-6.2,.46,-5.8,.02);box(6.2,.05,.86,M('#9aa3ad',.25,.9),-6.2,.94,-5.8,.01);
  [[-7.6],[-5.0]].forEach(([x])=>{box(.34,.12,.3,mBlack,x,1.03,-5.8);const s=new THREE.Mesh(skiG,new THREE.MeshStandardMaterial({color:'#e8ecf0',roughness:.25,metalness:.2}));s.rotation.z=Math.PI/2;s.position.set(x,1.11,-5.8);s.castShadow=true;add(s)});
  box(1.3,1.35,.95,M('#1f5560',.4,.4),-9.0,.675,-3.4);const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.18,32),M('#9aa3ad',.3,.9));wheel.rotation.x=Math.PI/2;wheel.position.set(-8.35,.95,-3.4);wheel.castShadow=true;add(wheel);
  box(1.4,.84,.7,M('#1d2127',.4,.5),-3.4,.42,-3.2);box(1.0,.06,.5,M('#ffb04a',.3,.4),-3.4,.87,-3.2);
  const pegT=canvasTex(1536,384,(g,w,h)=>{g.fillStyle='#2b3138';g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.08)';for(let y=14;y<h;y+=24)for(let x=14;x<w;x+=24){g.beginPath();g.arc(x,y,2,0,7);g.fill()}
    for(let i=0;i<34;i++){const x=40+i*44,y=40+rnd(i)*180;g.fillStyle=['#ff6a1f','#e5b13a','#9aa3ad','#2ee6a6','#d62f3a'][i%5];rr(g,x,y,16,60+rnd(i*3)*90,6);g.fill()}});
  const peg=new THREE.Mesh(new THREE.PlaneGeometry(6.2,1.55),new THREE.MeshStandardMaterial({map:pegT,roughness:.6}));peg.position.set(-6.2,2.0,-6.23);peg.receiveShadow=true;add(peg);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.5),new THREE.MeshBasicMaterial({map:canvasTex(1024,200,(g,w,h)=>{g.fillStyle='#10263e';rr(g,0,0,w,h,24);g.fill();g.fillStyle='#fff';g.font='600 90px Inter';g.textAlign='center';g.textBaseline='middle';g.fillText('ATELIER',w/2,h/2+4)}),toneMapped:false}));sign.position.set(-6.2,3.05,-6.2);add(sign);
  // cloison vitrée atelier
  [-5.5,-3.5].forEach(z=>{const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.9,2.4),glass);gl.rotation.y=Math.PI/2;gl.position.set(-2.3,1.2,z-.5);add(gl);box(.05,2.4,.05,frameM,-2.3,1.2,z+.45)});box(.05,.05,4.9,frameM,-2.3,2.4,-3.8);
  /* ACCUEIL */
  box(2.4,1.05,.7,mLam,-4.8,.525,3.5,.03);box(2.5,.06,.78,mWoodL,-4.8,1.07,3.5,.02);
  const tabT=canvasTex(512,360,(g,w,h)=>{g.fillStyle='#0f1620';g.fillRect(0,0,w,h);g.fillStyle='#7de3ff';g.font='600 22px Inter';g.fillText('ÉMARGEMENT',28,48);g.fillStyle='#fff';g.font='600 34px Inter';g.fillText('Camille D.',28,110);g.fillStyle='#2ee6a6';rr(g,28,150,230,56,14);g.fill();g.fillStyle='#07281c';g.font='700 26px Inter';g.fillText('✓ présente',46,188);g.fillStyle='rgba(255,255,255,.15)';for(let i=0;i<3;i++){rr(g,28,240+i*34,360-i*60,18,8);g.fill()}});
  const tab=new THREE.Mesh(new THREE.PlaneGeometry(.42,.3),new THREE.MeshBasicMaterial({map:tabT,toneMapped:false}));tab.rotation.x=-1.0;tab.position.set(-4.3,1.2,3.4);add(tab);
  const banT=canvasTex(512,1280,(g,w,h)=>{g.fillStyle='#10263e';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='italic 350 92px Fraunces';g.textAlign='center';g.fillText("L'Atelier",w/2,300);g.fillText('des champions',w/2,400);g.font='600 30px Inter';g.fillStyle='#ffc857';g.fillText('SAMEDI 30 JANVIER',w/2,520);g.fillStyle='#fff';g.font='400 28px Inter';g.fillText('Diagnostic gratuit',w/2,600);g.fillText('de vos skis',w/2,640);g.drawImage(A.logoW,w/2-110,h-300,220,158)});
  const ban=new THREE.Mesh(new THREE.PlaneGeometry(.85,2.1),new THREE.MeshStandardMaterial({map:banT,roughness:.5,emissive:'#10263e',emissiveMap:banT,emissiveIntensity:.35}));ban.position.set(-6.5,1.15,2.3);ban.rotation.y=.35;ban.castShadow=true;add(ban);box(.9,.06,.25,mBlack,-6.5,.04,2.3);
  /* QR totem */
  const qrM=new THREE.Mesh(new THREE.PlaneGeometry(.34,.425),new THREE.MeshBasicMaterial({map:qrTex(),toneMapped:false}));qrM.position.set(-7.6,1.0,4.86);qrM.rotation.y=-.35;add(qrM);box(.42,1.5,.12,mBlack,-7.6,.75,4.78,.02).rotation.y=-.35;
  /* CAISSE */
  box(.8,1.05,3.2,mCtr,8.7,.525,3.6,.03);box(.9,.05,3.3,M('#d8dde3',.3,.2),8.7,1.07,3.6,.01);box(1.6,1.05,.8,mCtr,9.2,.525,1.9,.03);
  const posT=canvasTex(512,360,(g,w,h)=>{g.fillStyle='#0f1620';g.fillRect(0,0,w,h);g.fillStyle='#7de3ff';g.font='600 22px Inter';g.fillText('CAISSE',28,48);g.fillStyle='#fff';g.font='600 30px Inter';g.fillText('Bon présenté',28,110);g.fillStyle='#ffc857';g.font='700 42px Inter';g.fillText('Fartage offert',28,170);g.fillStyle='#2ee6a6';rr(g,28,210,300,56,14);g.fill();g.fillStyle='#07281c';g.font='700 24px Inter';g.fillText('Vente attribuée',44,246)});
  const pos=new THREE.Mesh(new THREE.PlaneGeometry(.4,.28),new THREE.MeshBasicMaterial({map:posT,toneMapped:false}));pos.position.set(8.55,1.28,3.3);pos.rotation.set(-.4,-Math.PI/2,0);add(pos);
  const logoW=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.44),new THREE.MeshBasicMaterial({map:A.logoWT,transparent:true,toneMapped:false}));logoW.position.set(9.97,2.4,3.6);logoW.rotation.y=-Math.PI/2;add(logoW);
  box(.04,2.8,3.4,M('#12161b',.5),9.98,1.9,3.6).position.x=9.99;
  /* sacs */
  for(let i=0;i<3;i++)box(.3,.38,.14,M(['#10263e','#fff','#ffc857'][i],.5),8.5,1.28,2.4+i*.36,.02);
  /* neige extérieure + arbres */
  const snowM=M('#ffffff',.95);const snow=new THREE.Mesh(new THREE.PlaneGeometry(160,120),snowM);snow.rotation.x=-Math.PI/2;snow.position.set(0,-.02,60+6.3);snow.receiveShadow=true;add(snow);
  const snow2=new THREE.Mesh(new THREE.PlaneGeometry(160,120),snowM);snow2.rotation.x=-Math.PI/2;snow2.position.set(0,-.02,-60-6.3);add(snow2);
  const snow3=new THREE.Mesh(new THREE.PlaneGeometry(120,13),snowM);snow3.rotation.x=-Math.PI/2;snow3.position.set(-70,-.02,0);add(snow3);const snow4=snow3.clone();snow4.position.x=70;add(snow4);
  const treeG=mg([new THREE.ConeGeometry(1.1,2.4,8).translate(0,2.2,0),new THREE.ConeGeometry(.85,2.0,8).translate(0,3.4,0),new THREE.ConeGeometry(.6,1.6,8).translate(0,4.5,0),new THREE.CylinderGeometry(.14,.14,.8).translate(0,.4,0)]);
  const trees=new THREE.InstancedMesh(treeG,M('#b4c7c6',.9),90);{const o=new THREE.Object3D();for(let i=0;i<90;i++){const side=i%3;let x,z;if(side==0){x=-30+rnd(i)*60;z=14+rnd(i*2)*22}else if(side==1){x=-34-rnd(i)*20;z=-10+rnd(i*3)*30}else{x=16+rnd(i*5)*28;z=-6+rnd(i*7)*36}
    if(Math.abs(x)<13&&z<9&&z>-9)x+=Math.sign(x||1)*16;const s=.7+rnd(i*9)*.9;o.position.set(x,0,z);o.scale.set(s,s,s);o.updateMatrix();trees.setMatrixAt(i,o.matrix)}trees.castShadow=true;add(trees)}
  /* personnes */
  const skin=M('#aeb4bd',.7);
  function person(jacket,pants='#1d2530',hat=null,scale=1){
    const g=new THREE.Group();const jm=M(jacket,.65),pm=M(pants,.75);
    const torso=new THREE.Mesh(new RoundedBoxGeometry(.5,.64,.3,4,.13),jm);torso.position.y=1.2;torso.castShadow=true;g.add(torso);
    const hip=new THREE.Mesh(new RoundedBoxGeometry(.44,.26,.28,3,.1),pm);hip.position.y=.9;hip.castShadow=true;g.add(hip);
    const neck=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,.1,10),skin);neck.position.y=1.55;g.add(neck);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.135,24,18),skin);head.position.y=1.7;head.castShadow=true;g.add(head);
    if(hat){const h=new THREE.Mesh(new THREE.SphereGeometry(.145,18,14,0,Math.PI*2,0,Math.PI*.58),M(hat,.8));h.position.y=1.72;g.add(h)}
    const limb=(r,L,mat,py,px,rz=0)=>{const p=new THREE.Group();p.position.set(px,py,0);p.rotation.z=rz;const m=new THREE.Mesh(new THREE.CapsuleGeometry(r,L-2*r,6,12),mat);m.position.y=-L/2;m.castShadow=true;p.add(m);g.add(p);return p};
    const legL=limb(.088,.84,pm,.88,-.11),legR=limb(.088,.84,pm,.88,.11),armL=limb(.066,.62,jm,1.43,-.3,.07),armR=limb(.066,.62,jm,1.43,.3,-.07);
    g.scale.setScalar(scale);return {g,legL,legR,armL,armR,head,torso};}
  function pose(p,kind,t,speed=1){const s=Math.sin(t*7*speed);
    if(kind==='walk'){p.legL.rotation.x=s*.55;p.legR.rotation.x=-s*.55;p.armL.rotation.x=-s*.5;p.armR.rotation.x=s*.5;p.g.position.y=Math.abs(Math.sin(t*7*speed))*.03}
    else if(kind==='idle'){p.legL.rotation.x=p.legR.rotation.x=0;p.armL.rotation.x=Math.sin(t*1.3)*.04;p.armR.rotation.x=-Math.sin(t*1.3)*.04;p.g.position.y=0;p.head.rotation.y=Math.sin(t*.7)*.3}
    else if(kind==='work'){p.legL.rotation.x=p.legR.rotation.x=0;p.armL.rotation.x=-.9+Math.sin(t*9)*.2;p.armR.rotation.x=-.9-Math.sin(t*9)*.2;p.torso.rotation.x=.18;p.g.position.y=0}
    else if(kind==='point'){p.legL.rotation.x=p.legR.rotation.x=0;p.armR.rotation.x=-1.2;p.armL.rotation.x=0;p.g.position.y=0}}
  const visitor=person('#ff5a2e','#1b2431','#10263e');
  visitor.g.add((()=>{const r=new THREE.Mesh(new THREE.RingGeometry(.42,.5,48),new THREE.MeshBasicMaterial({color:'#ffd9a8',transparent:true,opacity:.9,toneMapped:false,side:THREE.DoubleSide}));r.rotation.x=-Math.PI/2;r.position.y=.02;r.name='halo';return r})());
  add(visitor.g);
  const staff={};
  const mk=(name,jacket,x,z,ry,kind,hat)=>{const p=person(jacket,'#1d2530',hat);p.g.position.set(x,0,z);p.g.rotation.y=ry;p.kind=kind;p.base=[x,z,ry];add(p.g);staff[name]=p;return p};
  mk('acc','#10263e',-4.8,4.35,Math.PI,'idle');mk('tech1','#10263e',-7.6,-4.9,0,'work');mk('tech2','#10263e',-5.0,-4.9,0,'work');mk('techG','#10263e',-9.2,-5.0,.6,'idle');
  mk('cai','#10263e',9.3,3.6,-Math.PI/2,'idle');mk('shop1','#1c3a5e',-.3,.4,.8,'idle','#d62f3a');mk('shop2','#e5b13a',5.4,-3.6,-.6,'idle');mk('shop3','#2f5bd6',3.2,-3.4,2.4,'idle','#fff');mk('cust1','#1f8a8a',-1.8,1.6,.3,'idle');
  mk('cust2','#d62f3a',7.6,-.6,1.2,'idle','#161a20');
  /* parcours visiteur */
  const WP=[[31.2,-7,13.5],[32.55,-7,7.2],[33.0,-7.1,5.6],[33.45,-7.5,4.35],[34.3,-7.5,4.35],[35.0,-5.6,2.3],[36.7,-5.6,2.3],[37.7,-6.2,-1.0],[38.5,-5.9,-3.7],[40.3,-5.9,-3.7],[41.3,0.3,-2.0],[42.2,1.8,-2.0],[43.0,5.2,0.6],[43.7,6.6,1.0],[44.3,7.4,2.6],[46.2,7.4,2.6],[47.2,7.4,7.5]];
  function vpos(t){let a=WP[0],b=WP[1];for(let i=0;i<WP.length-1;i++){if(t>=WP[i][0]){a=WP[i];b=WP[i+1]}}
    const k=smooth(cl((t-a[0])/(b[0]-a[0])));return [lerp(a[1],b[1],k),lerp(a[2],b[2],k),Math.hypot(b[1]-a[1],b[2]-a[2])/(b[0]-a[0])*(t>=a[0]&&t<b[0]?1:0),Math.atan2(b[1]-a[1],b[2]-a[2])]}
  const routePts=WP.map(w=>new THREE.Vector3(w[1],.04,w[2]));
  const routeCurve=new THREE.CatmullRomCurve3(routePts.slice(1,-1),false,'catmullrom',.3);
  const routeGeo=new THREE.TubeGeometry(routeCurve,240,.028,6,false);const routeMat=new THREE.MeshBasicMaterial({color:new THREE.Color('#ff7a1a'),toneMapped:false,transparent:true,opacity:.95});
  const route=new THREE.Mesh(routeGeo,routeMat);add(route);const idxCount=routeGeo.index.count;
  /* décors de zones (contours au sol) */
  const zoneMeshes={};
  Object.entries(ZONES).forEach(([k,z])=>{const [x0,z0,x1,z1]=[z.rect[0],z.rect[1],z.rect[2],z.rect[3]];const w=Math.abs(x1-x0),d=Math.abs(z1-z0);
    const tx=canvasTex(512,Math.max(128,Math.round(512*d/w)),(g,W,H)=>{g.strokeStyle=z.c;g.lineWidth=10;rr(g,8,8,W-16,H-16,34);g.stroke();g.fillStyle=z.c;g.globalAlpha=.14;rr(g,8,8,W-16,H-16,34);g.fill()});
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0,toneMapped:false,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.03,(z0+z1)/2);add(m);zoneMeshes[k]=m});
  /* étincelles meule */
  const spk=new Pts(40);add(spk.mesh);const sparkC=new THREE.Color('#ffb86b');
  const anchors={entree:V(-7.2,1.5,4.9),qr:V(-7.6,1.2,4.8),accueil:V(-4.8,1.4,3.5),atelier:V(-6.2,1.5,-5.6),meule:V(-8.6,1.2,-3.4),essais:V(1.5,1.6,-4.9),rayons:V(5.5,1.3,-1.0),caisse:V(8.5,1.5,3.4),vitrine:V(-1,2,6.3)};
  const state={routeShow:0,zoneOp:{}};
  function update(t,o={}){
    // visiteur
    const [x,z,sp,ry]=vpos(t);visitor.g.position.set(x,0,z);
    const moving=sp>.25;const tgtRy=moving?ry:(t<36?Math.PI:t<41?Math.PI:t<46?Math.PI/2:0);visitor.g.rotation.y=moving?ry:visitor.g.rotation.y;
    if(!moving){// orientation vers la zone
      visitor.g.rotation.y=t<34.4?0.3:t<37?Math.PI:t<41?0:t<43?-Math.PI/2:t<44?-.4:Math.PI/2;}
    pose(visitor,moving?'walk':(t>38.6&&t<40.4?'point':'idle'),t,Math.min(1.5,.6+sp*.4));
    visitor.g.getObjectByName('halo').scale.setScalar(1+.08*Math.sin(t*5));
    const ck=o.clock===undefined?t:o.clock;Object.values(staff).forEach(p=>pose(p,p.kind,ck+p.base[0]*.37));
    staff.techG.g.rotation.y=.6+Math.sin((o.clock===undefined?t:o.clock)*.8)*.2;
    // parcours
    const prog=cl((t-32.5)/(46.4-32.5));routeGeo.setDrawRange(0,Math.floor(idxCount*prog/3)*3);
    routeMat.opacity=o.route===undefined?1:o.route;
    // zones
    Object.entries(zoneMeshes).forEach(([k,m])=>{m.material.opacity=(o.zones&&o.zones[k])||0});
    // étincelles
    const on=(t>37.2&&t<41)?1:0;for(let i=0;i<40;i++){const ph=(t*3.2+i*.137)%1;if(!on){spk.set(i,0,0,-99,sparkC,0,0);continue}spk.set(i,-8.2+ph*.9*(.3+rnd(i)),1.05+ph*.6*rnd(i*3)-ph*ph*.9,-3.4+(rnd(i*7)-.5)*.5+ph*.4,sparkC,.07+.05*rnd(i),1-ph)}spk.flush();
    const fl=.8+.2*Math.sin(t*40);lampLights.forEach((l,i)=>l.intensity=17*(o.lamp===undefined?1:o.lamp)*(1+.03*Math.sin(t*2+i)));
  }
  return {root,update,anchors,visitor,staff,zoneMeshes,key,lampLights,hemi,vpos};
}
