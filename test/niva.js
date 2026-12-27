// Mäter hur svåra datorspelarna är. En tänkt vanlig spelare möter datorspelare på varje nivå, i egen klocka som går mycket fortare än verkligheten.
// node test/niva.js [antal omgångar] [antal datorspelare] [spel,spel]
// SK=0.6 före kommandot provar en enda, egen nivå.
// VAN = hur skicklig en ovan spelare är i varje spel, i samma skala som datorspelarnas sk(). Uppskattat ur vanliga reaktionstider.
const {chromium,SPEL}=require('./miljo');const [,,N=20,B=3,spel='']=process.argv;
const VAN={egg:.4,bridge:.4,log:.45,chute:.4,bomb:.25,snake:.2,twos:.3,mines:.35,tower:.45,bolt:.5,run:.4,mole:.35,safe:.4,mix:.35,memo:.7,clock:.3,quiz:.5};
(async()=>{const ids=spel?spel.split(','):Object.keys(VAN),b=await chromium.launch(),kvar=[...ids],ut={};
await Promise.all([0,1,2].map(async()=>{const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>console.log('FEL',e.message));
 await p.addInitScript(()=>{let T=1000;const q=[],c=new MessageChannel();performance.now=()=>T;window.requestAnimationFrame=f=>{q.push(f);return 1};c.port1.onmessage=()=>{T+=16;for(const f of q.splice(0))f(T);c.port2.postMessage(0)};c.port2.postMessage(0)});
 await p.goto(SPEL);await p.waitForFunction('ready3d',null,{polling:100});
 while(kvar.length){const id=kvar.shift();ut[id]=await p.evaluate(async({id,N,B,h,X})=>{W.off=true;W.perf=()=>{};document.querySelector('#kb').click();token.dead=true;await new Promise(r=>setTimeout(r,60));sound=false;const rad=[];
  if(X)LVL.splice(0,9,['prov',X]);for(let l=0;l<LVL.length;l++){lv=l;let vinst=0,snitt=[0,0];for(let n=0;n<N;n++){token={dead:false};phases.clear();cur=null;inLobby=false;mode='';const s=n%(B+1);P.forEach((q,i)=>{q.on=q.bot=i<=B;q.ch=i;q.score=0;q.st={};q.sk=i==s?h:undefined});studio();pods();const v=await G[id].play(),x=Object.values(v),m=Math.max(...x);if(v[s]==m)vinst+=1/x.filter(y=>y==m).length;snitt[0]+=v[s]/N;snitt[1]+=(x.reduce((a,b)=>a+b,0)-v[s])/B/N}rad.push(Math.round(vinst/N*100)+'% ('+snitt.map(x=>Math.round(x*10)/10).join(' mot ')+')')}
  P.forEach(q=>q.sk=undefined);return rad},{id,N:+N,B:+B,h:VAN[id],X:+process.env.SK||0});console.log(id.padEnd(7),ut[id].map(x=>x.padEnd(26)).join(''))}}));await b.close()})()
