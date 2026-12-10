const {chromium}=require('playwright');
(async()=>{const times=process.argv.slice(2).map(Number);
 const b=await chromium.launch({args:['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{const x=m.text();if(!/GPU stall|Driver Message/.test(x))console.log('CON',x)});
 await p.goto('http://localhost:8767/index.html');await p.waitForFunction('window.ready',{timeout:120000});
 for(const t of times){await p.evaluate(t=>window.renderFrame(t),t);await p.screenshot({path:`stills/f${String(t).replace('.','_')}.jpg`,type:'jpeg',quality:90})}
 await b.close();})();
