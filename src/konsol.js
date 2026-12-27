/* ---------- Konsolläget ----------
   Spelet startas på Radxan med ?konsol i adressen, från radxa/server.py. Då kommer knapptrycken från den lokala
   tjänsten, startmenyn styrs med Buzz och ritningen anpassar takten efter vad datorn orkar.
   I ZIP-paketet till Radxans spelmeny är window.KONSOL satt, se paketera.py. Där sköter menyns skript knapparna,
   och det avslutar spelet när någon håller rött i två sekunder. Därför smyger man med grönt i Egg Heist där.
   Utan dem, alltså i den vanliga HTML-filen, är allt som förut. */
const VAL=new URLSearchParams(location.search),iMeny=!!window.KONSOL,konsol=iMeny||VAL.has('konsol'),SMYG=iMeny?'g':'r';if(konsol)document.documentElement.classList.add('konsol');
const skicka=async(vag,data)=>iMeny?null:fetch(vag,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(r=>{if(!r.ok)throw Error(vag+' '+r.status)});

/* ---- Ritningens takt ----
   Hinner datorn inte 60 bilder/s i en scen ritas varannan bild i stället. Jämna 30 känns bättre än ojämna 45.
   Tryck och spelregler räknas alltid i full takt. Scenen kommer ihåg sitt läge till nästa gång. */
const takt={halv:false,udda:false,tung:{},scen:'',n:0,sum:0,trog:0,
 rita(raw){if(!konsol)return true;const s=W.cur?.name||'';if(s!=this.scen){this.scen=s;this.halv=!!this.tung[s];this.n=this.sum=this.trog=0}
  if(!document.hidden&&raw<250){this.sum+=raw;if(++this.n==90){this.trog=this.sum/90>20?this.trog+1:0;this.n=this.sum=0;if(this.trog>1&&!this.halv)this.halv=this.tung[s]=true}}
  this.udda=!this.udda;const nu=!this.halv||this.udda;matare.bild(raw,nu);return nu}};

/* ---- Mätning ---- Skickas till tjänstens logg var tionde sekund, så att farten går att läsa över SSH. */
const matare={d:[],sen:0,start:0,
 bild(raw,ritad){this.sen+=raw;if(!ritad)return;this.d.push(this.sen);this.sen=0;const nu=performance.now();if(!this.start)this.start=nu;if(!this.tyst&&nu-this.start>10000)this.sand()},
 svar(){const d=[...this.d].sort((a,b)=>a-b),s=d.reduce((a,b)=>a+b,0);this.d=[];this.start=0;return d.length?{scen:takt.scen,fps:+(d.length*1000/s).toFixed(1),p95:+d[d.length*.95|0].toFixed(1),max:+d.at(-1).toFixed(0),halv:takt.halv}:null},
 sand(){const m=this.svar();if(m)skicka('/matning',{...m,spel:document.body.dataset.game||'',ljud:ac?.state||'av'}).catch(()=>{this.tyst=true})}};
const grafik=()=>{try{const g=document.createElement('canvas').getContext('webgl'),x=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER)}catch{return 'WebGL saknas'}};

/* ---- Buzz genom den lokala tjänsten ---- Tjänsten ser ut som en WebHID-enhet för resten av spelet. */
let buzzLage='soker';
const buzz={productName:'Buzz via evdev',opened:true,sendReport:(id,d)=>{const l=[...d.slice(1,5)].map(x=>x?1:0);return window.Buzz?Buzz.setLights([1,2,3,4].filter(n=>l[n-1])):skicka('/lampor',{lampor:l})}};
const buzzByt=l=>{buzzLage=l;l=='ansluten'?hid.found(buzz):hid.lost(buzz);if(!token)titleMsg()};
/* I spelmenyn finns konsolens egen klient (window.Buzz), annars används spelets tjänst */
const buzzStart=()=>{if(window.Buzz){Buzz.onStatus(c=>buzzByt(c?'ansluten':'saknas'));Buzz.onButton(e=>input(e))}else if(iMeny)buzzByt('saknar stod');else lyssna()};
function lyssna(){const k=new EventSource('/handelser');
 k.onmessage=e=>{const m=JSON.parse(e.data);if(m.knappar)return inputs(m.knappar);if(m.enhet)buzzByt(m.enhet)};
 k.onerror=()=>buzzByt(k.readyState==2?'saknar stod':'soker')}

/* ---- Menyn från soffan ---- Håll blått och gult på samma kontroll i en och en halv sekund. */
let menyKlar=true;const kanHem=()=>typeof window.Buzz?.home=='function',hem=()=>{setLamps([0,0,0,0]);Buzz.home()};
setInterval(()=>{const nu=performance.now(),h=nere.some(n=>n.b&&n.y&&nu-Math.max(n.b,n.y)>1500);if(!h){if(!nere.some(n=>n.b&&n.y))menyKlar=true;return}if(!menyKlar)return;menyKlar=false;if($('#ktest'))testStang();else if(token&&!paused)menu()},100);
function konsolTitel(t){const m=$('#msg'),r=$('#title .row');r.hidden=buzzLage!='saknar stod';$('#go').textContent='Connect Buzz controllers';
 m.innerHTML=t?esc(t):hid.dev?`${key('r',-1)} Press red to start &nbsp; ${key('y',-1)} Test the buttons${kanHem()?` &nbsp; ${key('g',-1)} Quit`:''}`:{nekad:'The controllers are connected, but the game may not read them. Run the installation again.','saknar stod':'Preview on this computer. Connect the controllers here, or press 1 on the keyboard.'}[buzzLage]||'Plug in the USB cable for the Buzz controllers.'}

/* ---- Knapptest ---- Gult på startmenyn. Visar varje knapp, tryckningens längd och lampan. */
function testOppna(){const e=document.createElement('div');e.id='ktest';e.innerHTML=`<h2>Button test</h2><div>${[0,1,2,3].map(i=>`<section data-i="${i}"><b>Player ${i+1}</b>${[...KO].map(c=>`<i class="key ${c}" data-b="${c}"></i>`).join('')}<small>&nbsp;</small></section>`).join('')}</div><p>Red lights the lamp. Hold ${key('b',-1)}${key('y',-1)} to leave.</p>`;document.body.append(e);setLamps([0,0,0,0])}
function testStang(){$('#ktest').remove();setLamps([0,0,0,0]);homeAt=performance.now()}
function knappTest(i,b,pa){const e=$('#ktest');if(!e){if(pa&&b=='g'&&!token&&kanHem()&&performance.now()>homeAt+600){hem();return true}if(konsol&&pa&&b=='y'&&!token&&ready3d&&performance.now()>homeAt+600){testOppna();return true}return false}
 const s=e.querySelector(`[data-i="${i}"]`);s.querySelector(`[data-b="${b}"]`).classList.toggle('ner',pa);if(pa)s.querySelector('small').textContent=FARG[b];if(b=='r')lamp(i,pa);return true}

/* ---- Uppvärmning ---- Figurer och föremål räknas fram första gången de syns. Här görs det innan spelet börjar. */
const SCENER=['studio','quiz','vote','storm','bomb','mole','memo','mix','mines','twos','snake','tower','clock','safe','run','egg','chute','log','bridge','final'];
function stallIn(n){const s=W.set(n,{goal:3}),a=[0,1,2,3];try{if(n=='bomb'){s.color('o');s.hold(0)}if(n=='run'){s.start(4);W.run.start(a);a.forEach(i=>W.run.pos(i,.3+i*.15))}else s.start?.(a);if(n=='egg'){s.look('up');a.forEach(i=>s.w[i]={f:.3,go:1,back:0,sp:1,egg:1})}s.board?.(a);s.jump?.(a)}catch{}return s}
/* Rörelserna i de storlekar som spelen visar dem: äggspelet med tre eller fyra figurer, löpbanan och vinnarens dans.
   Bara de lägen som figuren har bilder för. Sist strutsens språng. */
const RORELSE={egg:[/^(run\d|smyg\d|broms|snubbel)$/,[.68*.93,.76*.93]],run:[/^run\d$/,[.64]],final:[/^dans\d$/,[1.8]]};
function springVarm(n,k){if(!RORELSE[n])return;const[r,z]=RORELSE[n];try{for(let i=k;i<k+4;i++)for(const l of Object.keys(FIGS[i]).filter(l=>r.test(l)))for(const x of z)for(const f of[0,1])if(!f||!/^run/.test(l))W.man(i,l,f,0,x);
 if(n=='egg'&&!k){const w=W.s.w[0];w.back=w.hit=1;const t=performance.now();for(let f=0;f<9;f++){W.update(16,t+f*66);W.render()}w.back=w.hit=0}}catch{}}
async function varm(){const m=$('#msg'),L=['','happy','sad'];matare.tyst=true;homeAt=Infinity;
 for(let j=0;j<SCENER.length;j++){m.textContent=`Loading ${Math.round(j/SCENER.length*100)} %`;await new Promise(r=>setTimeout(r));
  for(const k of[0,4]){W.seatSet([0,1,2,3].map(i=>({show:true,on:true,ch:i+k,lead:i==0})));W.home();stallIn(SCENER[j]);springVarm(SCENER[j],k);L.forEach((l,x)=>{for(let i=0;i<4;i++)W.mood(i,l);try{for(let f=0;f<3;f++){W.update(120,performance.now()+x*400+f*130);W.render()}}catch{}})}}
 for(let i=0;i<4;i++)W.mood(i,'');W.home();W.set('title',{fresh:1});W.seatSet(P.map(()=>({show:false})));takt.tung={};takt.halv=matare.tyst=false}

/* Provkörning av grafiken: varje scen i några sekunder. Startas av radxa/aktivera.py matning. */
async function provkor(){matare.tyst=true;const ut=[];for(const n of['title',...SCENER]){W.seatSet([0,1,2,3].map(i=>({show:true,on:true,ch:i,lead:i==0})));W.home();stallIn(n);$('#msg').textContent='Measuring '+n;await new Promise(r=>setTimeout(r,500));matare.svar();await new Promise(r=>setTimeout(r,3000));takt.halv=false;const m=matare.svar();if(m)ut.push({...m,scen:n})}
 await skicka('/matning',{prov:VAL.get('matning'),grafik:grafik(),skarm:innerWidth+'x'+innerHeight,duk:$('#gl').width+'x'+$('#gl').height,scener:ut});matare.tyst=false}

async function konsolStart(){addEventListener('error',e=>skicka('/matning',{fel:e.message+' '+(e.error?.stack||'').split('\n')[1]}).catch(()=>{}));
 await varm();if(VAL.has('matning')){takt.rita=raw=>{matare.bild(raw,true);return true};takt.halv=false;await skicka('/klar',{grafik:grafik()});return provkor().then(()=>{W.set('title',{fresh:1});W.seatSet(P.map(()=>({show:false})))})}
 homeAt=performance.now();buzzStart();await skicka('/klar',{grafik:grafik()}).catch(()=>{})}
