// ZIP-paketet i en låtsad spelmeny med samma /__buzz/buzz.js-gränssnitt som ~/radxa-buzz/web.py på Radxan.
// Kör: python3 publicera.py --zip && node test/paket.js [sökväg till annan Chromium]
const http=require('http'),path=require('path'),{execFileSync}=require('child_process'),{chromium}=require('./miljo');
const ZIP=path.join(__dirname,'../dist/button-bonkers.zip'),las=n=>execFileSync('python3',['-c','import sys,zipfile;sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read(sys.argv[2]))',ZIP,n],{maxBuffer:1e8});
const BUZZ='window.Buzz={k:[],s:[],ljus:[],onStatus(f){this.s.push(f);f(true)},onButton(f){this.k.push(f)},async setLights(l){this.ljus=l},close(){}};window.tryck=(player,button,pressed)=>Buzz.k.forEach(f=>f({player,button,pressed}))';
let fel=0;const koll=(n,ok)=>{console.log(ok?'ok  ':'FEL ',n);if(!ok)fel++};
(async()=>{const info=JSON.parse(las('game.json')),index=las(info.entry);koll('game.json, omslag och startsida finns',info.maxPlayers==4&&las(info.cover).length>1000);
 for(const hjalp of[true,false]){const s=http.createServer((q,r)=>q.url=='/'?r.end(index):hjalp&&q.url=='/__buzz/buzz.js'?r.setHeader('Content-Type','text/javascript').end(BUZZ):r.writeHead(404).end()).listen(0,'127.0.0.1');await new Promise(r=>s.once('listening',r));
  const b=await chromium.launch({executablePath:process.argv[2],args:['--autoplay-policy=no-user-gesture-required']}),p=await b.newPage({viewport:{width:1920,height:1080}}),err=[];p.on('pageerror',e=>err.push(e.message));
  const till=(f,ms=5000)=>p.waitForFunction(f,null,{timeout:ms}).then(()=>true,()=>false);await p.goto(`http://127.0.0.1:${s.address().port}/`);
  if(hjalp){koll('Buzz-hjälpen hittas',await till('hid.dev&&homeAt<1e9&&performance.now()>homeAt+700',40000));await p.evaluate("tryck(2,'red',true);tryck(2,'red',false)");koll('rött startar',await till('inLobby'));
   await p.evaluate("tryck(3,'red',true);tryck(3,'red',false)");await p.waitForTimeout(200);await p.evaluate("tryck(3,'red',true);tryck(3,'red',false)");koll('spelare 3 är med och lampan lyser',await till('P[2].on&&P[2].ready&&Buzz.ljus.join()=="3"'));koll('ljudet är igång',await till('ac.state=="running"'))}
  else koll('utan Buzz-tjänst går det att spela med tangentbord',await till('buzzLage=="saknar stod"',40000)&&(await p.waitForTimeout(700),await p.keyboard.press('1'),await till('inLobby')));
  koll('inga sidfel',!err.length);if(err.length)console.log(err);await b.close();s.close()}
 process.exit(fel?1:0)})()
