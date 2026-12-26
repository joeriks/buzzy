// Lobbyn: ensam spelare, datorspelare, vilande och återkommande kontroll. node test/lobby.js 3 0 bolt,bolt,safe
const {chromium,SPEL,SHOTS,ARK}=require('./miljo');
const [,,H,B,G0,Wd=1280,Ht=720,tag='a',ST='']=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:+Wd,height:+Ht}});const errs=[];
p.on('pageerror',e=>errs.push(e.message+(e.stack||'').split('\n')[1]));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));
await p.addInitScript(({H})=>{const SP=4,o=performance.now.bind(performance),t0=o();performance.now=()=>t0+(o()-t0)*SP;const w=window;w.reports=[];w.leds=[0,0,0,0];let st=0;
 const dev=w.dev={vendorId:0x54c,productId:2,productName:'Logitech Buzz(tm) Controller V1',opened:false,async open(){this.opened=true},async sendReport(id,d){if(id!==0||d.length!=7)throw Error('bad');w.leds=[...d.slice(1,5)].map(x=>x==255?1:0);w.reports.push(w.leds.join(''))}};
 const h=new EventTarget();h.getDevices=async()=>[];h.requestDevice=async()=>[dev];Object.defineProperty(navigator,'hid',{value:h});
 const em=()=>dev.oninputreport({data:new DataView(new Uint8Array([127,127,st&255,st>>8&255,st>>16|0xf0]).buffer)});
 w.hit=(i,b)=>{const m=1<<(i*5+'rygob'.indexOf(b));st|=m;em();st&=~m;em()}},{H:+H});
await p.goto(SPEL);await p.waitForFunction('ready3d',null,{timeout:40000}).catch(()=>{});
const shot=async n=>{await p.evaluate(()=>{W.off=false;W.render();W.off=true});await p.screenshot({path:`${SHOTS}/${tag}_${n}.png`})};
await p.evaluate(()=>{W.off=true;W.perf=()=>{}});await p.waitForTimeout(500);await shot('title');
await p.click('#go');await p.waitForTimeout(300);const S=()=>p.evaluate(()=>[inLobby,P.map(p=>p.on?(p.bot?'bot':'hum'):'-').join(),document.body.dataset.game||'',(document.querySelector('#board').textContent||'').slice(0,40),document.querySelector('#toast').textContent]);
const until=async(f,ms=30000)=>{const t=Date.now();while(Date.now()-t<ms){if(await p.evaluate(f))return true;await p.waitForTimeout(60)}return false};
await p.evaluate(()=>{nb0=0;hit(0,'r');hit(0,'r')});await p.waitForTimeout(1500);console.log('ensam utan dator, ska vara kvar i lobbyn:',await S());
await p.evaluate(()=>{hit(0,'r');hit(0,'g')});await p.waitForTimeout(200);console.log('gron ger dator:',await S());
await p.evaluate(()=>{const L=['bolt','bolt','safe'];li=0;choose=async(c,r)=>{roster();studio();pods();clean();return L[r]};hit(1,'r');hit(2,'r');hit(0,'r');hit(1,'r')});await p.waitForTimeout(300);console.log('kontroll 3 ligger oanvand:',await S());
console.log('startar anda:',await until(()=>!inLobby),await S());
const pl=()=>p.evaluate(()=>{window.iv=window.iv||setInterval(()=>{for(const i of window.who)if(cur&&!paused&&Math.random()<.03)hit(i,'r')},30)});await p.evaluate(()=>window.who=[0]);await pl();
console.log('spelar:',await until(()=>document.body.dataset.game=='bolt'),await S());console.log('kontroll 2 ror sig inte i spelet -> vilar:',await until(()=>document.querySelector('#toast').textContent.includes('is resting')),await S());
await p.waitForTimeout(700);await p.evaluate(()=>hit(1,'r'));await p.evaluate(()=>{const b=P.find(p=>p.bot);window.bi=b.i;hit(b.i,'r')});await p.waitForTimeout(100);console.log('anmaler sig igen, och manniska tar datorns plats:',await S());await p.evaluate(()=>window.who=[0,1,bi]);
await until(()=>document.body.dataset.game=='safe');console.log('nasta spel:',await S());console.log('final:',await until(()=>/play again|the winner/i.test(document.querySelector('#board').textContent),40000),await S(),errs);await b.close()})()
