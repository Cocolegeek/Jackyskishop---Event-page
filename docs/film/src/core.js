import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export {THREE};
export const W=1920,H=1080;
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const prog=(t,t0,d)=>cl((t-t0)/d);
export const eo=t=>1-Math.pow(1-t,3);
export const eo5=t=>1-Math.pow(1-t,5);
export const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export const ebk=t=>{const c=1.6;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
export const smooth=t=>t*t*(3-2*t);
export const rnd=(s)=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);

export const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(1);renderer.setSize(W,H);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.domElement.id='gl';document.getElementById('stage').appendChild(renderer.domElement);
export const scene=new THREE.Scene();
export const camera=new THREE.PerspectiveCamera(35,W/H,.05,400);
const pm=new THREE.PMREMGenerator(renderer);
export const envTex=pm.fromScene(new RoomEnvironment(),0.03).texture;
scene.environment=envTex;scene.environmentIntensity=.25;

const rt=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:4});
export const composer=new EffectComposer(renderer,rt);
composer.addPass(new RenderPass(scene,camera));
export const bloom=new UnrealBloomPass(new THREE.Vector2(W/2,H/2),.5,.7,.9);
composer.addPass(bloom);
composer.addPass(new OutputPass());
export const grade=new ShaderPass({
 uniforms:{tDiffuse:{value:null},uTime:{value:0},uFade:{value:0},uFlash:{value:0},uVig:{value:.55},uCA:{value:.0012},uGrain:{value:.035},uTint:{value:new THREE.Vector3(1,1,1)},uSat:{value:1.05},uCon:{value:1.06}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime,uFade,uFlash,uVig,uCA,uGrain,uSat,uCon;uniform vec3 uTint;varying vec2 vUv;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uTime*17.13)*43758.5453);}
 void main(){vec2 c=vUv-.5;float d=length(c);vec2 o=c*d*uCA*2.0;
  vec3 col=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
  float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,uSat);col=(col-.5)*uCon+.5;col*=uTint;
  col*=1.-uVig*smoothstep(.35,.95,d*1.25);
  col+=(h(vUv*vec2(1920.,1080.))-.5)*uGrain;
  col=mix(col,vec3(1.),uFlash);col=mix(col,vec3(0.),uFade);
  gl_FragColor=vec4(col,1.);}`});
composer.addPass(grade);

/* ---- musique ---- */
export const MUS={ready:false};
export async function loadMusic(){const j=await (await fetch('/music.json')).json();MUS.j=j;MUS.ready=true}
export const env=(k,t)=>{const a=MUS.j.env[k],i=t*60,i0=Math.floor(i);return lerp(a[i0]||0,a[i0+1]||0,i-i0)};
export const hitPulse=(t,hits,decay=.35)=>{let p=0;for(const h of hits){const d=t-h;if(d>=0&&d<decay*3)p=Math.max(p,Math.exp(-d/decay))}return p};

/* ---- textures canvas ---- */
export function canvasTex(w,h,draw,opts={}){
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  tex.userData={c,g,draw,redraw(...a){g.clearRect(0,0,w,h);draw(g,w,h,...a);tex.needsUpdate=true}};
  if(draw)tex.userData.redraw();return tex}
export function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const loader=new THREE.TextureLoader();
export const loadTex=(u,srgb=true)=>new Promise((res,rej)=>loader.load(u,t=>{if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;res(t)},undefined,rej));
export const loadImg=(u)=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u});

/* ---- overlay DOM ---- */
export const items=[];
const ui=document.getElementById('ui');
export function dom(html,{t0,t1,css='',mode='rise',d=.7,out=.4,cls=''}){
  const el=document.createElement('div');el.className='it '+cls;el.style.cssText=css;el.innerHTML=html;ui.appendChild(el);
  items.push({el,t0,t1,mode,d,out});return el}
export function ar(anchor,html,{t0,t1,dx=120,dy=-90,color='#fff',cls=''}){
  const el=document.createElement('div');el.className='ar '+cls;el.style.setProperty('--c',color);
  el.innerHTML=`<i class="dt"></i><i class="ln"></i><div class="bx">${html}</div>`;ui.appendChild(el);
  items.push({el,t0,t1,mode:'ar',anchor,dx,dy,d:.5,out:.35});return el}
const vtmp=new THREE.Vector3();
export function updateUI(t){
  for(const it of items){
    const {el,t0,t1,mode,d,out}=it;
    if(t<t0||t>t1){if(el.dataset.v!=='0'){el.style.display='none';el.dataset.v='0'}continue}
    if(el.dataset.v!=='1'){el.style.display='';el.dataset.v='1'}
    const pi=eo(prog(t,t0,d)),po=1-prog(t,t1-out,out),p=pi*po;
    if(mode==='rise'){el.style.opacity=p;el.style.transform=`translateY(${(1-pi)*28}px)`}
    else if(mode==='fade'){el.style.opacity=p}
    else if(mode==='mask'){el.style.opacity=po;const s=el.firstElementChild;if(s)s.style.transform=`translateY(${(1-eo5(prog(t,t0,d)))*108}%)`}
    else if(mode==='pop'){const q=ebk(prog(t,t0,d));el.style.opacity=Math.min(1,pi*3)*po;el.style.transform=`scale(${.7+.3*q})`}
    else if(mode==='ar'){
      const a=typeof it.anchor==='function'?it.anchor(t,vtmp):vtmp.copy(it.anchor);
      vtmp.project(camera);const vis=vtmp.z<1&&Math.abs(vtmp.x)<1.2&&Math.abs(vtmp.y)<1.2;
      const x=(vtmp.x*.5+.5)*W,y=(-vtmp.y*.5+.5)*H;
      el.style.opacity=vis?p:0;el.style.left=x+'px';el.style.top=y+'px';
      const L=Math.hypot(it.dx,it.dy)*eo(prog(t,t0+.05,.45)),ang=Math.atan2(it.dy,it.dx);
      el.querySelector('.ln').style.cssText=`width:${L}px;transform:rotate(${ang}rad)`;
      const bx=el.querySelector('.bx');bx.style.transform=`translate(${it.dx}px,${it.dy}px) translate(${it.dx<0?'-100%':'0'},-50%) scale(${.92+.08*eo(prog(t,t0+.25,.4))})`;bx.style.opacity=eo(prog(t,t0+.25,.35))*po;
    }
  }
}
export function resetFrame(){}
