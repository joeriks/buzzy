// Konsolläget genom den riktiga tjänsten: låtsaskontroller skriver evdev-händelser, utan mus och tangentbord.
// Linux. node test/konsol.js [sökväg till annan Chromium, till exempel version 120]
const {spawn,execFileSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const {chromium,SHOTS}=require('./miljo'),ROT=path.join(__dirname,'..'),PORT=8399;
const KOD={r:0,y:1,g:2,o:3,b:4},kod=(i,b)=>{const n=i*5+KOD[b];return n<16?288+n:688+n};
const rad=(typ,kod,v)=>{const b=Buffer.alloc(24);b.writeUInt16LE(typ,16);b.writeUInt16LE(kod,18);b.writeInt32LE(v,20);return b};
let fel=0;const koll=(n,ok,x='')=>{console.log(ok?'ok  ':'FEL ',n,x);if(!ok)fel++},vila=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'konsol-')),fifo=path.join(tmp,'buzz');execFileSync('mkfifo',[fifo]);const fd=fs.openSync(fifo,'r+');
 const s=spawn('python3',[path.join(ROT,'radxa/server.py'),'--port',PORT,'--enhet',fifo,'--data',tmp],{stdio:'inherit'});await vila(700);
 const b=await chromium.launch({executablePath:process.argv[2],args:['--autoplay-policy=no-user-gesture-required']});
 try{const p=await b.newPage({viewport:{width:1920,height:1080}}),err=[],natet=[];p.on('pageerror',e=>err.push(e.message));p.on('request',r=>{if(!/^(data|blob):|127\.0\.0\.1/.test(r.url()))natet.push(r.url())});
  const skriv=(...e)=>fs.writeSync(fd,Buffer.concat([...e.map(([i,k,v])=>rad(1,kod(i,k),v)),rad(0,0,0)])),tryck=async(i,k,ms=60)=>{skriv([i,k,1]);await vila(ms);skriv([i,k,0]);await vila(60)};
  const till=(f,ms=20000)=>p.waitForFunction(f,null,{timeout:ms}).then(()=>true,()=>false);
  const t0=Date.now();await p.goto(`http://127.0.0.1:${PORT}/?konsol`);koll('Buzz ansluten och uppvärmt',await till('buzzLage=="ansluten"&&hid.dev',60000),b.version()+', '+(Date.now()-t0)+' ms');await vila(800);
  await p.screenshot({path:SHOTS+'/konsol_start.png'});
  await tryck(0,'y');koll('knapptestet öppnas med gult',await till('!!document.querySelector("#ktest")',2000));
  let alla=true;for(let i=0;i<4;i++)for(const k of'rbogy'){skriv([i,k,1]);const ok=await till(`document.querySelector('#ktest [data-i="${i}"] [data-b="${k}"]').classList.contains('ner')&&document.querySelectorAll('.ner').length==1`,1500);alla=alla&&ok;skriv([i,k,0]);await till('!document.querySelector(".ner")',1500)}koll('alla 20 knappar hamnar rätt',alla);
  skriv(...[0,1,2,3].map(i=>[i,'r',1]));koll('fyra samtidiga röda',await till('document.querySelectorAll(".ner").length==4',1500));await p.screenshot({path:SHOTS+'/konsol_test.png'});skriv(...[0,1,2,3].map(i=>[i,'r',0]));
  skriv([2,'b',1],[2,'y',1]);koll('blått och gult stänger testet',await till('!document.querySelector("#ktest")',3000));skriv([2,'b',0],[2,'y',0]);await vila(900);
  await tryck(0,'r');koll('rött startar från startmenyn',await till('inLobby',3000));koll('ljudet är igång utan klick',await till('ac.state=="running"',3000));
  await vila(300);for(const i of[0,1,2,3])await tryck(i,'r');koll('fyra spelare är med',await p.evaluate('P.filter(p=>p.on&&!p.bot).length==4'));await p.screenshot({path:SHOTS+'/konsol_lobby.png'});
  for(const i of[0,1,2,3])await tryck(i,'r');koll('matchen börjar',await till('!inLobby',8000));await vila(1500);
  skriv([1,'b',1],[1,'y',1]);koll('menyn under spel',await till('paused',3000));skriv([1,'b',0],[1,'y',0]);await vila(1500);await p.screenshot({path:SHOTS+'/konsol_paus.png'});
  await tryck(1,'r');koll('rött fortsätter',await till('!paused',2000));
  skriv([3,'r',1]);await vila(100);await p.evaluate('hid.lost(buzz)');koll('tappad kontroll pausar och släpper knappar',await p.evaluate('paused&&!nere.some(n=>Object.keys(n).length)'));skriv([3,'r',0]);await p.evaluate('hid.found(buzz)');await vila(1400);
  await tryck(1,'y');await vila(600);await tryck(1,'y');koll('till startmenyn',await till('!token',3000));await vila(900);await tryck(2,'r');koll('ny omgång',await till('inLobby',3000));
  await p.evaluate(()=>W.set('title',{fresh:1}));koll('löpbanan ställs in för fyra',await p.evaluate(()=>{stallIn('run');W.update(16,performance.now());W.render();return [0,1,2,3].every(i=>Number.isFinite(W.seat(i).y))}));
  skriv([2,'g',1]);await vila(100);await p.reload();koll('knapp som hålls nere vid anslutning syns',await till('buzzLage=="ansluten"&&!!nere[2].g',60000));skriv([2,'g',0]);koll('och släpps',await till('!nere[2].g',2000));
  koll('inga sidfel',!err.length,err.join(' | '));koll('ingen trafik utanför datorn',!natet.length,natet.join());
  const f=await fetch(`http://127.0.0.1:${PORT}/lampor`,{method:'POST',headers:{Origin:'http://annan.example'},body:'{"lampor":[1,1,1,1]}'});koll('andra webbplatser nekas',f.status==403)
 }finally{await b.close();s.kill();fs.closeSync(fd);fs.rmSync(tmp,{recursive:true})}process.exit(fel?1:0)})()
