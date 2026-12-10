// Rendu de la vidéo : node docs/video-source/render.js
// Prérequis : playwright, ffmpeg. Produit docs/video-source/out.mp4 (1920x1080, 30 i/s, 120 s).
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),{execSync}=require('child_process');
const dir=__dirname,frames=path.join(dir,'frames'),FPS=30,N=120*FPS;
fs.mkdirSync(frames,{recursive:true});
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
 await p.goto('file://'+path.join(dir,'anim.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 for(let f=0;f<N;f++){await p.evaluate(t=>render(t),f/FPS);await p.screenshot({path:path.join(frames,String(f).padStart(5,'0')+'.jpg'),type:'jpeg',quality:93});}
 await b.close();
 execSync(`ffmpeg -y -framerate ${FPS} -i ${frames}/%05d.jpg -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -movflags +faststart ${path.join(dir,'out.mp4')}`,{stdio:'inherit'});
})();
