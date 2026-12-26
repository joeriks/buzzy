// minfält: alltid exakt en säker färg, oberoende kontroll av att siffrorna räcker; 2048: skjutning
const {chromium,SPEL,SHOTS,ARK}=require('./miljo');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto(SPEL);await p.waitForTimeout(400);
console.log(await p.evaluate(()=>{const o=[];for(let e=0;e<6;e++){let bad=0,mx=0,ex=0;for(let n=0;n<150;n++){const t=performance.now(),f=mineField(e);mx=Math.max(mx,performance.now()-t);ex+=f.hid.length-4;
 const nb=(a,c)=>a!=c&&Math.abs(a%7-c%7)<2&&Math.abs((a/7|0)-(c/7|0))<2;const poss=[0,0,0,0].map(()=>new Set());for(let m=0;m<1<<f.hid.length;m++){const M=f.hid.filter((_,k)=>m>>k&1);if(Object.keys(f.num).every(i=>M.filter(c=>nb(+i,c)).length==f.num[i]))f.cs.forEach((c,k)=>poss[k].add(M.includes(c)))}
 if(!poss.every((s,k)=>s.size==1&&s.has(k!=f.safe)))bad++}o.push([e,'fel',bad,'max ms',mx.toFixed(0),'extra',(ex/150).toFixed(1)].join(' '))}return o.join('\n')}));await b.close()})()
