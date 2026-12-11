const {chromium}=require('playwright');const fs=require('fs');
const FPS=20, VW=1280, VH=420;
const img=fs.readFileSync('form_card.png').toString('base64');
(async()=>{const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:1,reducedMotion:'reduce'});
 const p=await ctx.newPage();
 await p.route(/sibforms\.com/,r=>r.fulfill({contentType:'text/html',body:`<html><body style="margin:0;background:#fff"><img src="data:image/png;base64,${img}" style="width:100%;display:block"></body></html>`}));
 await p.goto('http://localhost:8790/index.html',{waitUntil:'networkidle'});
 const H=await p.evaluate(()=>document.documentElement.scrollHeight);
 // pré-passage pour déclencher le chargement paresseux
 for(let y=0;y<=H;y+=300){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(80)}
 await p.waitForTimeout(800);await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(500);
 const max=H-VH;
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const seq=[];const hold=(s)=>{for(let i=0;i<s*FPS;i++)seq.push(null)};
 const move=(s,from,to)=>{const n=Math.round(s*FPS);for(let i=1;i<=n;i++)seq.push(from+(to-from)*ease(i/n))};
 seq.push(0);hold(1.4);move(11,0,max);hold(1.2);move(7,max,0);hold(0.6);
 let y=0,k=0;fs.mkdirSync('f2',{recursive:true});
 for(const s of seq){if(s!==null)y=s;await p.evaluate(y=>window.scrollTo(0,y),Math.round(y));await p.waitForTimeout(30);
  await p.screenshot({path:`f2/${String(k++).padStart(4,'0')}.png`});}
 console.log('frames',k,'H',H);await b.close()})();
