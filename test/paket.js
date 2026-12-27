// ZIP-paketet i en efterliknad spelmeny: samma underkatalog, regler och /__buzz/buzz.js som i menyns instruktion.
// Spelar en hel match med fyra spelare, bara genom Buzz-klienten. Klockan går sex gånger för fort.
// Kör: python3 publicera.py --zip && node test/paket.js [sökväg till annan Chromium]
const http=require('http'),path=require('path'),fs=require('fs'),os=require('os'),{execFileSync}=require('child_process'),{chromium,SHOTS}=require('./miljo');
const V=require('../package.json').version,ZIP=path.join(__dirname,`../dist/button-bonkers-${V}.zip`),ROT=fs.mkdtempSync(path.join(os.tmpdir(),'paket-')),SOK=`/games/button-bonkers/${V}-abc123/`;
execFileSync('python3',['-m','zipfile','-e',ZIP,ROT]);
const TYP={html:'text/html',js:'text/javascript',css:'text/css',ogg:'audio/ogg',woff2:'font/woff2',webp:'image/webp',json:'application/json'};
/* Klienten räknar hur länge rött hålls, eftersom den riktiga avslutar spelet efter två sekunder */
const BUZZ=`window.Buzz={k:[],ljus:[],skrivna:0,hem:0,langst:0,rod:{},onStatus(f){f(true)},onButton(f){this.k.push(f)},async setLights(l){this.ljus=l;this.skrivna++},home(){this.hem++}};
window.tryck=(player,button,pressed)=>{if(button=='red'){if(pressed)Buzz.rod[player]??=performance.now();else if(Buzz.rod[player]!=null){Buzz.langst=Math.max(Buzz.langst,performance.now()-Buzz.rod[player]);delete Buzz.rod[player]}}Buzz.k.forEach(f=>f({player,button,pressed}))};window.klick=(p,b)=>{tryck(p,b,true);tryck(p,b,false)}`;
let fel=0;const koll=(n,ok,x='')=>{console.log(ok?'ok  ':'FEL ',n,x);if(!ok)fel++};
(async()=>{const info=JSON.parse(fs.readFileSync(ROT+'/game.json','utf8'));koll('game.json och omslag',info.version==V&&info.title.length<=32&&fs.existsSync(path.join(ROT,info.cover)));
 let hjalp=true;const saknas=[],s=http.createServer((q,r)=>{if(q.url=='/__buzz/buzz.js'&&hjalp)return r.setHeader('Content-Type',TYP.js).end(BUZZ);const f=q.url.startsWith(SOK)&&path.join(ROT,q.url.slice(SOK.length));if(f&&fs.existsSync(f))return r.setHeader('Content-Type',TYP[f.split('.').pop()]||'text/plain').end(fs.readFileSync(f));if(!/favicon|__buzz/.test(q.url))saknas.push(q.method+' '+q.url);r.writeHead(404).end()}).listen(0,'127.0.0.1');
 await new Promise(r=>s.once('listening',r));const U=`http://127.0.0.1:${s.address().port}${SOK}index.html`,b=await chromium.launch({executablePath:process.argv[2],args:['--autoplay-policy=no-user-gesture-required']});
 try{const ny=async fort=>{const p=await b.newPage({viewport:{width:1920,height:1080}});p.err=[];p.on('pageerror',e=>p.err.push(e.message));p.on('request',r=>{if(!/^(data|blob):|127\.0\.0\.1/.test(r.url()))saknas.push(r.url())});p.till=(f,ms=8000)=>p.waitForFunction(f,null,{timeout:ms}).then(()=>true,()=>false);if(fort)await p.addInitScript(()=>{const o=performance.now.bind(performance),t0=o();performance.now=()=>t0+(o()-t0)*6});await p.goto(U);return p};
  const p=await ny(true);koll('startar från underkatalogen',await p.till('hid.dev&&homeAt<1e9&&performance.now()>homeAt+700',40000));await p.screenshot({path:SHOTS+'/paket_start.png'});
  await p.evaluate("klick(3,'red')");koll('vilken kontroll som helst startar',await p.till('inLobby'));koll('ljud',await p.till('ac.state=="running"'));
  await p.evaluate(()=>{window.logg=[];li=0;choose=async(c,r)=>{roster();studio();pods();clean();return['egg','bridge','chute','bomb','log'][r]};const ner=[{},{},{},{}];
   const satt=(q,k,h)=>{if(!!ner[q.i][k]==!!h)return;ner[q.i][k]=h;tryck(q.i+1,FARG[k],!!h)};
   setInterval(()=>{const c=cur,g=document.body.dataset.game||'';if(g&&g!=logg.at(-1))logg.push(g);if(!c||c.over||paused||c.demo)return;if(inLobby){if(!window.slut)P.forEach(q=>{if(!q.on||!q.ready)klick(q.i+1,'red')});return}
    const t=document.querySelector('#board').textContent;P.forEach(q=>{if(!q.on)return;if(c.botfn)c.botfn(q,c.t,(k,h)=>h===undefined?klick(q.i+1,FARG[k]):satt(q,k,h));else if(/continue|play again/.test(t)){if(/play again/.test(t))window.slut=1;klick(q.i+1,'red')}})},30)});
  await p.till('document.body.dataset.game=="egg"&&!mode&&document.querySelector("#c3 .ks")==null&&cur&&cur.botfn',60000);await p.waitForTimeout(500);await p.screenshot({path:SHOTS+'/paket_agg.png'});
  koll('hel match och omspel',await p.till('window.slut&&inLobby',170000),await p.evaluate(()=>logg.join()+' '+P.map(q=>q.score).join('/')));
  koll('rött hålls aldrig nära två sekunder',await p.evaluate('Buzz.langst<1000'),await p.evaluate('Math.round(Buzz.langst)+" ms"'));
  await p.evaluate("klick(1,'red');klick(1,'orange')");
  koll('sparade data har eget prefix',await p.evaluate(()=>Object.keys(localStorage).length>0&&Object.keys(localStorage).every(k=>k.startsWith('button-bonkers:'))));
  await p.evaluate("tryck(2,'blue',true);tryck(2,'yellow',true)");koll('håll blått och gult till startmenyn',await p.till('!token'));await p.evaluate("tryck(2,'blue',false);tryck(2,'yellow',false)");
  const n=await p.evaluate('Buzz.skrivna');await p.waitForTimeout(3500);const lugn=await p.evaluate('pattern?-1:Buzz.skrivna');koll('lampor skrivs bara vid ändring',lugn==-1||lugn==n);
  await p.till('performance.now()>homeAt+700');await p.evaluate("klick(4,'green')");koll('grönt avslutar till menyn med släckta lampor',await p.evaluate('Buzz.hem==1&&!Buzz.ljus.length'));
  koll('inga sidfel',!p.err.length,p.err.join(' | '));await p.close();
  hjalp=false;const q=await ny(false);koll('utan klienten går det att spela med tangentbord',await q.till('buzzLage=="saknar stod"&&performance.now()>homeAt+700',40000)&&(await q.keyboard.press('1'),await q.till('inLobby'))&&!q.err.length,q.err.join());
  koll('inget saknas och inget hämtas utifrån',!saknas.length,[...new Set(saknas)].join())
 }finally{await b.close();s.close();fs.rmSync(ROT,{recursive:true})}process.exit(fel?1:0)})()
