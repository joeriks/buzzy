/* ---------- Musikspelare ---------- */
/* Låtarna är färdiga inspelningar i musik/, se musik/LICENS.md. LANA säger vilken låt ett spel lånar.
   SLINGOR (från musik/slingor.json) är sekunderna som går runt. En fil utan rad där klipps av slinga(). */
const VOL={meny:.62,smyg:.7,klura:.62,seger:.75},VOL0=.68,LANA={skutt:'flod',orm:'bro',kupp:'smyg',skog:'smyg',fraga:'klura',skvaller:'klura',bygge:'meny',virrvarr:'bomb'};
/* En egen fil saknar rad i SLINGOR. Egna meny och snabb används i hela sin grupp. */
const GRUPP={bro:'snabb',flod:'snabb',fall:'snabb',bomb:'snabb',klura:'meny',seger:'meny'},filFor=k=>{const g=GRUPP[k];return MUSIK[g]&&!SLINGOR[g]&&SLINGOR[k]?g:MUSIK[k]?k:''};
let mg=null,mBus=null,musV=store.get('musv',store.get('music',true)?2:0);const MUSV=['off','low','on'],nextMus=()=>{musV=(musV+2)%3;store.set('musv',musV);lab()};
const plats={};/* var i låten vi var när den tystnade, i sekunder */
/* Tar fram en låt. De två senaste ligger kvar avkodade, resten släpps för att spara minne. */
const filer=new Map(),hamta=fil=>{let f=filer.get(fil);filer.delete(fil);f??=fetch(MUSIK[fil]).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>SLINGOR[fil]?{buf:b,a:SLINGOR[fil][0],z:SLINGOR[fil][1],gain:1}:slinga(b));filer.set(fil,f);for(const k of filer.keys())if(filer.size>2&&k!=mg?.fil)filer.delete(k);return f};
/* Avkodar spelets låt i förväg, medan titelkortet visas. Låten är den som spelets play() ber om. */
const forbered=g=>{const k=/music\('(\w+)'\)/.exec(g.play)?.[1],fil=k&&filFor(LANA[k]||k);if(ac&&musV&&fil)hamta(fil).catch(()=>{})};
/* Egna filer: klipper bort tystnad och uttoning, jämnar nivån och tonar ihop slut med början. */
function slinga(b){const sr=b.sampleRate,w=sr/4|0,n=b.length/w|0,x=b.getChannelData(0),R=[];for(let i=0;i<n;i++){let s=0;for(let j=i*w;j<(i+1)*w;j+=4)s+=x[j]*x[j];R.push(Math.sqrt(s*4/w))}const md=[...R].sort((a,b)=>a-b)[n>>1]||.1;let a=0,z=n-1;while(a<z&&R[a]<md*.3)a++;while(z>a&&R[z]<md*.55)z--;const i0=a*w,i1=(z+1)*w,f=Math.min(sr*2,(i1-i0)/8|0),L=i1-i0-f,o=ac.createBuffer(b.numberOfChannels,L,sr);for(let ch=0;ch<b.numberOfChannels;ch++){const s=b.getChannelData(ch),d=o.getChannelData(ch);d.set(s.subarray(i0,i0+L));for(let i=0;i<f;i++){const u=i/f;d[i]=s[i0+i]*Math.sin(u*Math.PI/2)+s[i0+L+i]*Math.cos(u*Math.PI/2)}}return{buf:o,a:0,z:L/sr,gain:Math.min(3,.1/md)}}
/* Byter låt. Samma låt fortsätter utan avbrott, music() tonar ut. Finalen börjar alltid från början. */
function music(k){if(!ac)return;k=k&&(LANA[k]||k);const fil=k?filFor(k):'';if(mg&&fil&&mg.fil==fil){rate(1);mg.hot=0;return}if(!mBus){mBus=ac.createGain();const c=ac.createDynamicsCompressor();c.threshold.value=-12;c.ratio.value=3;c.attack.value=.012;mBus.connect(c).connect(ac.destination)}
 if(mg){const{src,g,fil,pos}=mg,t=ac.currentTime;if(src){plats[fil]=pos;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.setTargetAtTime(0,t,.09);setTimeout(()=>{src.stop();g.disconnect()},900)}mg=null}
 if(!fil)return;const me=mg={k,fil,pos:k=='seger'?0:plats[fil]||0,t:0,rate:1,hot:0};
 hamta(fil).then(({buf,a,z,gain})=>{if(mg!==me)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=buf;s.loop=true;s.loopStart=a;s.loopEnd=z;g.gain.value=0;g.gain.setTargetAtTime(gain*(VOL[k]||VOL0),t,me.pos?.25:.03);s.connect(g).connect(mBus);s.start(0,me.pos);Object.assign(me,{src:s,g,a,z,t})}).catch(()=>{if(mg===me)mg=null})}
const rate=r=>{if(mg)mg.rate=r},hurry=left=>{if(mg&&left<10000&&!mg.hot){mg.hot=1;mg.rate=1.05;S.tick()}};
setInterval(()=>{if(!ac||!mBus)return;const off=paused||!sound||!musV,now=ac.currentTime;mBus.gain.setTargetAtTime(off?0:(musV==1?.45:1)*(window.speechSynthesis?.speaking?.42:1),now,off?.02:.12);if(!mg?.src)return;const p=mg.src.playbackRate;mg.pos+=(now-mg.t)*p.value;mg.t=now;if(mg.pos>=mg.z)mg.pos-=mg.z-mg.a;p.value=off?0:mg.rate},40);

/* ---------- Demo, provrunda och påminnelser ---------- */
let mode='',tried=new Set(),miss={},skip=null,capT='';
/* Tangentbordet: en rad per spelare, i ordningen röd, blå, orange, grön, gul (samma som KEYS). */
const TK=['12345','QWERT','ASDFG','ZXCVB'],KO='rbogy',viaKb=i=>!hid.dev||!!P[i].kb,letter=(i,c)=>TK[i][KO.indexOf(c=='x'?'r':c)];
const solo=()=>{const h=hum();return h.length==1&&viaKb(h[0].i)?h[0].i:-1};
/* Knappsymboler. Med tangentbord står bokstaven i symbolen: i är spelaren, annars gäller det den som spelar ensam. */
const key=(k,i=solo())=>[...k].map(c=>i>=0&&viaKb(i)?`<i class="key ${c} k">${letter(i,c)}</i>`:`<i class="key ${c}"></i>`).join('');
/* Raden längst ner på skärmen när någon spelar utan Buzz. use() släcker de färger som spelet inte använder just nu. */
let useK=['','','',''],rowK='',dirK={};
function use(k,i,dir={}){dirK=dir;useK=P.map(p=>i==null||p.i==i?k:'');keyRow()}
/* I spel med riktningar står pilen bredvid bokstaven. */
const DIR={Up:'▲',Jump:'▲',Down:'▼',Duck:'▼',Left:'◀',Right:'▶'},useG=id=>use(G[id].keys.map(k=>k[0]).join(''),null,Object.fromEntries(G[id].keys.map(([k,t])=>[k,DIR[t.split(' ')[0]]]).filter(x=>x[1])));
function keyRow(){const vis=!token?[]:P.filter(p=>viaKb(p.i)&&(inLobby&&!hid.dev||p.on&&!p.bot)),lit=i=>paused?(quitAsk?'ry':P.some(p=>p.bot)?'ryob':'ryo'):useK[i],pad=vis.length?18:0;
 if(W.pad!=pad){W.pad=pad;W.resize();fit()}
 const sig=vis.map(p=>[p.i,p.on&&!p.bot?p.ch:'-',lit(p.i),W.seatX(p.i)|0]).join('|')+(paused?'':Object.keys(dirK).join(''));if(sig==rowK)return;rowK=sig;
 $('#keys').hidden=!pad;$('#keys').innerHTML=vis.map(p=>`<div data-i="${p.i}" class="${!paused&&Object.keys(dirK).length?'dir':''}" style="left:${W.seatX(p.i)}px">${p.on&&!p.bot?face(p):''}${[...KO].map(c=>`<i class="key ${c} k${lit(p.i).includes(c)&&(p.on&&!p.bot||c=='r')?'':' un'}">${letter(p.i,c)}${!paused&&dirK[c]?`<s>${dirK[c]}</s>`:''}</i>`).join('')}</div>`).join('')}
const keyDown=(i,k,on)=>document.querySelector(`#keys [data-i="${i}"]`)?.querySelectorAll('.key')[k].classList.toggle('dn',on);
const how=(h,c='')=>{const e=$('#how');e.className=c;e.innerHTML=h;e.hidden=!h};
/* Bildtext i demon: [starttid, knappar, text]. Rösten läser samma sak. */
function cap(t,L){const c=L.filter(x=>t>=x[0]).at(-1);if(!c||capT==c[2])return;capT=c[2];$('#how .cp').innerHTML=`<span class="pop">${c[1]?`<span class="ks tap">${key(c[1])}</span>`:''}${esc(c[2])}</span>`;say(c[2])}
function tip(i,h){const e=P[i].tp,k=h?h.join():'';if(!e||e.dataset.k==k)return;e.dataset.k=k;e.innerHTML=h?`<span class="ks tap">${key(h[0],i)}</span>${h[1]}`:'';e.className='tip'+(h?' pop':'')}
/* Märker när en människa kör fast (inget vettigt tryck på ett tag, eller fel två gånger) och visar knappen vid figuren */
function coach(ids,idle=5000){const st={};ids.forEach(i=>st[i]={g:0,b:0});return{st,good(i,t){st[i].g=t;st[i].b=0;tip(i)},bad(i){st[i].b++},
 tick(t,f){if(mode=='demo')return;for(const i of ids){if(P[i].bot)continue;if(tried.has(i)&&mode){tip(i);continue}const h=f(i),s=st[i];if(!h)s.w=t;tip(i,h&&(mode||s.b>1||t-Math.max(s.g,s.w0||0)>idle)?h:null)}}}}
function tryOk(i){if(mode!='try'||P[i].bot||tried.has(i))return;tried.add(i);tip(i);P[i].tp.innerHTML='<b>✓</b> Got it!';P[i].tp.className='tip ok pop';P[i].tp.dataset.k='ok';S.ok();cheer(i,16)}
let tryEnd=0;const tryOver=t=>{if(mode!='try')return false;const h=hum(),l=h.filter(p=>!tried.has(p.i)&&!(t>13000&&!p.seen));if(!l.length||t>30000){if(!tryEnd)tryEnd=t+1300}return !!tryEnd&&t>tryEnd};
/* Kort bild stopp vid träffar, så att de känns */
let stopT=0;const stop_=ms=>{if(!calm)stopT=ms};


const COL9={b:'BLUE',o:'ORANGE',g:'GREEN',y:'YELLOW'};
