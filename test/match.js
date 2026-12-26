// Spelar en hel match med simulerade Buzz-kontroller.
// node test/match.js MÄNNISKOR DATORER spel,spel BREDD HÖJD namn   ex: node test/match.js 1 3 egg,bridge,log,chute,bomb 1280 720 prov
const {chromium,SPEL,SHOTS,ARK}=require('./miljo');
const [,,H,B,G0,Wd=1280,Ht=720,tag='a',ST='']=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:+Wd,height:+Ht}});const errs=[];
p.on('pageerror',e=>errs.push(e.message+(e.stack||'').split('\n')[1]));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));
await p.addInitScript(({H,SP})=>{const o=performance.now.bind(performance),t0=o();performance.now=()=>t0+(o()-t0)*SP;const w=window;w.reports=[];w.leds=[0,0,0,0];let st=0;
 const dev=w.dev={vendorId:0x54c,productId:2,productName:'Logitech Buzz(tm) Controller V1',opened:false,async open(){this.opened=true},async sendReport(id,d){if(id!==0||d.length!=7)throw Error('bad');w.leds=[...d.slice(1,5)].map(x=>x==255?1:0);w.reports.push(w.leds.join(''))}};
 const h=new EventTarget();h.getDevices=async()=>[];h.requestDevice=async()=>[dev];Object.defineProperty(navigator,'hid',{value:h});
 const em=()=>dev.oninputreport({data:new DataView(new Uint8Array([127,127,st&255,st>>8&255,st>>16|0xf0]).buffer)});
 w.down=(i,b,h)=>{const m=1<<(i*5+'rygob'.indexOf(b));if(!!(st&m)==!!h)return;h?st|=m:st&=~m;em()};w.hit=(i,b,h)=>{if(h!==undefined)return w.down(i,b,h);w.down(i,b,1);w.down(i,b,0)}},{H:+H,SP:+(process.env.SPD||4)});
await p.goto(SPEL);await p.waitForFunction('ready3d',null,{timeout:40000}).catch(()=>{});
const shot=async n=>{await p.evaluate(()=>{W.off=false;W.render();W.off=true});await p.screenshot({path:`${SHOTS}/${tag}_${n}.png`})};
await p.evaluate(()=>{W.off=true;W.perf=()=>{}});await p.waitForTimeout(500);await shot('title');
await p.evaluate(({B,g,SL})=>{nb0=B;const L=g.split(',');li=0;LEN[0][0]=L.length;window.SLOW=SL;choose=async(c,r)=>{roster();studio();pods();clean();return L[r]}},{B:+B,g:G0,SL:!!process.env.SLOW});
if(tag=='a'){await p.evaluate(()=>{const d=document.createElement('div');d.id='pp';d.style.cssText='position:fixed;inset:0;z-index:99;background:#0e6a70';d.innerHTML=PIX.map(s=>'<img width=300 src="'+s+'">').join('');document.body.append(d)});await p.screenshot({path:SHOTS+'/pix.png'});await p.evaluate(()=>document.querySelector('#pp').remove())}await p.click('#go');await p.waitForTimeout(300);await p.evaluate(H=>{for(let i=0;i<H;i++)hit(i,'r')},+H);await p.waitForTimeout(700);await shot('lobby');
await p.evaluate(H=>{for(let i=0;i<H;i++)hit(i,'r');
 // manniskorna spelar med samma hjarna som datorn i testet, men genom USB-rapporter
 const ph=phase;phase=(ms,a,t,bot)=>ph(ms,a,t,bot&&((q,tt,h)=>bot(q,tt,h)));
 const f=P.map.bind(P);setInterval(()=>{const c=cur;if(!c||c.over||!c.botfn||paused)return;for(const q of P)if(q.on&&!q.bot&&!c.over&&!c.demo&&!(window.SLOW&&q.i==0))c.botfn(q,c.t,(b,h)=>hit(q.i,b,h))},16)},+H);
let window_=0;const seen={},film=[];let end=0,t0=Date.now(),lk='',n=0;const step=+(process.env.STEP||1500),MODE=process.env.MODE;
while(Date.now()-t0<(+process.env.MAXS||75)*1000){await p.waitForTimeout(MODE?20:90);const s=await p.evaluate(()=>[document.body.dataset.game||'',document.querySelector('#board').textContent.slice(0,120),mode,cur?cur.t|0:-1,performance.now()]);
 const k=s[0]?s[0]+'.'+(s[2]||'real'):(/ready|Starting/.test(s[1])?'intro':/the game!|play again/.test(s[1])?'final':/Awards/.test(s[1])?'award':/continue/.test(s[1])?'res':'x');seen[k]=(seen[k]||0)+1;
 if(s[2]=='try')window_=1;if(MODE){if(MODE=='real'&&!window_)continue;if(s[2]==(MODE=='real'?'':MODE)&&s[0]){if(!lk||s[4]-lk>step){lk=s[4];await p.evaluate(()=>setPause&&0);await shot('f'+String(n).padStart(2,'0'));film.push(n++)}if(n>=(+process.env.N||12))break}else if(n)break}
 else if((ST?ST.split('-').map(Number):[4,20,45]).includes(seen[k])&&k!='x')await shot(k+seen[k]);if(k=='final'&&++end>8)break}
if(film.length)require('child_process').execSync(`python3 "${__dirname}/film.py" ${tag} ${film.length}`);
console.log(tag,JSON.stringify(seen),await p.evaluate(()=>[reports.length,P.map(p=>p.score+(p.bot?'b':'')).join(),W.R]),errs.slice(0,4),(Date.now()-t0)/1000);await b.close()})()
