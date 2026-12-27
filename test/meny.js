// Vägen mellan startmenyn, lobbyn och pausmenyn, med tangentbord och med simulerade Buzz-kontroller. node test/meny.js
const {chromium,SPEL,SHOTS}=require('./miljo');const assert=require('assert');
(async()=>{const b=await chromium.launch();for(const buzz of[0,1]){const p=await b.newPage({viewport:{width:1366,height:768}}),fel=[];p.on('pageerror',e=>fel.push(e.message));p.on('console',m=>m.type()=='error'&&fel.push(m.text()));
 if(buzz)await p.addInitScript(()=>{let st=0;const dev={vendorId:0x54c,productId:2,productName:'Buzz',opened:false,async open(){this.opened=true},async sendReport(){}},h=new EventTarget();h.getDevices=async()=>[];h.requestDevice=async()=>[dev];Object.defineProperty(navigator,'hid',{value:h});
  window.hit=(i,b)=>{for(const on of[1,0]){const m=1<<(i*5+'rygob'.indexOf(b));st=on?st|m:st&~m;dev.oninputreport({data:new DataView(new Uint8Array([127,127,st&255,st>>8&255,st>>16|0xf0]).buffer)})}}});
 await p.goto(SPEL);await p.waitForFunction('ready3d');const vis=s=>p.evaluate(s=>{const e=document.querySelector(s);return !!e&&!e.hidden&&e.offsetParent!==null||!!e&&!e.hidden&&getComputedStyle(e).position=='fixed'},s),w=ms=>p.waitForTimeout(ms),shot=n=>p.screenshot({path:`${SHOTS}/meny${buzz}_${n}.png`});
 const tryck=(i,c)=>buzz?p.evaluate(([i,c])=>hit(i,c),[i,c]):p.keyboard.press(['12345','qwert','asdfg','zxcvb'][i]['rbogy'.indexOf(c)]);
 const start=async()=>{await tryck(0,'r');await w(200);await tryck(1,'r');await w(200);await tryck(0,'r');await tryck(1,'r');await p.waitForFunction('!inLobby&&token',null,{timeout:15000});await w(400)};
 await p.click(buzz?'#go':'#kb');await w(500);assert(await p.evaluate('inLobby'),'lobbyn');assert.equal(await vis('#keys'),!buzz,'tangentraden');assert.match(await p.textContent('#bPause'),/Main menu/);
 await p.keyboard.press('Escape');await w(400);assert(await vis('#title')&&!await vis('#keys')&&await p.evaluate('!token'),'Esc i lobbyn ger startmenyn');await shot('titel');
 await w(500);await tryck(0,'r');await w(500);assert(await p.evaluate('inLobby&&!P[0].on'),'rött i startmenyn öppnar lobbyn');
 await start();await p.keyboard.press('Escape');await w(300);assert(await p.evaluate('paused'),'Esc pausar');await shot('paus');await tryck(0,'y');await w(100);assert(await p.evaluate('paused&&!quitAsk'),'tryck i stridens hetta räknas inte');
 await p.keyboard.press('Escape');await w(200);assert(await p.evaluate('!paused'),'Esc fortsätter');
 await p.click('#bPause');await w(1400);await tryck(1,'y');await w(500);assert(await p.evaluate('paused&&quitAsk'),'kontrollfråga');await shot('fraga');await tryck(1,'r');await w(200);assert(await p.evaluate('!paused&&!!token'),'rött spelar vidare');
 await p.keyboard.press('Escape');await w(1400);await tryck(0,'y');await w(500);await tryck(0,'y');await w(500);assert(await vis('#title')&&await p.evaluate('!token&&!inLobby'),'gult två gånger ger startmenyn');
 await w(400);await p.click(buzz?'#go':'#kb');await w(300);await start();await p.keyboard.press('Escape');await w(200);await p.click('#quit');await p.click('#quit');await w(400);assert(await vis('#title'),'musen fungerar också');
 assert.deepEqual(fel,[]);console.log(buzz?'Buzz':'tangentbord','OK');await p.close()}await b.close()})().catch(e=>{console.error(e);process.exit(1)});
