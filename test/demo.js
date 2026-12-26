// Demo, provrunda, paus och avsluta i en vanlig match. node test/demo.js 1 2 egg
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

await p.evaluate(()=>{nb0=2;const L=['egg','bridge','log','chute','bomb'];li=0;LEN[0][0]=5;choose=async(c,r)=>{roster();studio();pods();clean();return L[r]};hit(0,'r');hit(0,'r')});
for(const g of['egg','bridge','log','chute','bomb']){const a=await until(`mode=='demo'&&document.body.dataset.game=='${g}'`);await p.waitForTimeout(700);const t=Date.now();await p.evaluate(()=>hit(0,'r'));const b=await until(()=>mode=='try');const d=Date.now()-t;await p.evaluate(()=>setPause(true));await p.waitForTimeout(700);const ps=await p.evaluate(()=>[paused,mode]);await p.evaluate(()=>setPause(false));const c=await until(()=>mode=='',60000);
 await p.waitForTimeout(1500);console.log(g,'demo',a,'hoppa->prova ms',d,b,ps.join(),'riktigt',c,await S());
 if(g=='egg'){await p.evaluate(()=>{window.sb=1})}
 await until(`document.body.dataset.game!='${g}'`,90000);await p.evaluate(()=>{window.rr=window.rr||setInterval(()=>{if(/continue/.test(document.querySelector('#board').textContent))hit(0,'r')},200)})}
// avsluta mitt i en demo
await until(()=>inLobby,40000);await p.evaluate(()=>{hit(0,'r')});await until(()=>mode=='demo'||mode=='try',30000);console.log('mode',await p.evaluate(()=>mode));await p.evaluate(()=>{setPause(true);document.querySelector('#quit').click()});await p.waitForTimeout(1500);console.log('avsluta:',await S(),await p.evaluate(()=>[mode,document.querySelector('#how').hidden,document.body.className]),errs);await b.close()})()
