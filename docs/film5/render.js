const {chromium}=require('playwright');const fs=require('fs');
const [,,wk,nw,total,fps]=process.argv;const W=+wk,N=+nw,T=+total,F=+fps;
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('http://localhost:8767/index.html');await p.waitForFunction('window.ready',{timeout:180000});
 if(W===0){fs.writeFileSync('cues.json',JSON.stringify({cues:await p.evaluate(()=>window.CUES),dur:await p.evaluate(()=>window.DUR)}))}
 for(let f=W;f<T;f+=N){const fn=`frames/${String(f).padStart(5,'0')}.jpg`;if(fs.existsSync(fn))continue;
  await p.evaluate(t=>window.renderFrame(t),f/F);await p.screenshot({path:fn,type:'jpeg',quality:93});}
 console.log('done',W);await b.close()})();
