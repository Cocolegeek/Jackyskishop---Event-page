import {THREE,canvasTex} from './core.js';
const col=c=>new THREE.Color(c);
export function glowTex(){return canvasTex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)})}
const ptsMat=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uS:{value:900}},
 vertexShader:'attribute vec3 color;attribute float aS;attribute float aA;varying vec3 vC;varying float vA;uniform float uS;void main(){vC=color;vA=aA;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=aS*uS/max(.1,-mv.z);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);a=a*a*vA;gl_FragColor=vec4(vC*(1.+a*1.5),a);}'});
export class Pts{constructor(n){this.n=n;this.g=new THREE.BufferGeometry();this.pos=new Float32Array(n*3);this.col=new Float32Array(n*3);this.s=new Float32Array(n);this.a=new Float32Array(n);
  this.g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));this.g.setAttribute('color',new THREE.BufferAttribute(this.col,3));this.g.setAttribute('aS',new THREE.BufferAttribute(this.s,1));this.g.setAttribute('aA',new THREE.BufferAttribute(this.a,1));
  this.mesh=new THREE.Points(this.g,ptsMat());this.mesh.frustumCulled=false}
  set(i,x,y,z,c,s,a){this.pos[i*3]=x;this.pos[i*3+1]=y;this.pos[i*3+2]=z;if(c){this.col[i*3]=c.r;this.col[i*3+1]=c.g;this.col[i*3+2]=c.b}this.s[i]=s;this.a[i]=a}
  flush(){['position','color','aS','aA'].forEach(k=>this.g.attributes[k].needsUpdate=true)}}
