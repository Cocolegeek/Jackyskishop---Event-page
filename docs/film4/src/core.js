import * as THREE from 'three';
export {THREE};
export const W=1920,H=1080;
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const prog=(t,t0,d)=>cl((t-t0)/d);
export const eo=t=>1-Math.pow(1-t,3);
export const eo5=t=>1-Math.pow(1-t,5);
export const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export const ebk=t=>{const c=1.4;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
export const smooth=t=>t*t*(3-2*t);
export const rnd=(s)=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(1);renderer.setSize(W,H);renderer.setClearColor(0xffffff,0);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.domElement.id='gl';document.getElementById('stage').appendChild(renderer.domElement);
export const scene=new THREE.Scene();
export const camera=new THREE.PerspectiveCamera(35,W/H,.05,400);
export function canvasTex(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  tex.userData={c,g,draw,redraw(...a){g.clearRect(0,0,w,h);draw(g,w,h,...a);tex.needsUpdate=true}};
  if(draw)tex.userData.redraw();return tex}
export function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const loader=new THREE.TextureLoader();
export const loadTex=(u,srgb=true)=>new Promise((res,rej)=>loader.load(u,t=>{if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;res(t)},undefined,rej));
export const loadImg=(u)=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u});
