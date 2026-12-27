/* ---------- Musikspelare ---------- */
const VOL={meny:.2,smyg:.24,bro:.2,flod:.22,fall:.2,bomb:.2,klura:.21,seger:.2},plats={};/* plats = var i låten vi var när den tystnade */
/* Egna filer: musik/meny, musik/snabb, musik/smyg, eller en fil med låtens eget namn. Finns ingen fil spelas kodmusiken. */
const GRUPP={bro:'snabb',flod:'snabb',fall:'snabb',bomb:'snabb',klura:'meny',seger:'meny'},filFor=k=>MUSIK[k]?k:MUSIK[GRUPP[k]]?GRUPP[k]:'';
let mg=null,mBus=null,musV=store.get('musv',store.get('music',true)?2:0);const MUSV=['off','low','on'],nextMus=()=>{musV=(musV+2)%3;store.set('musv',musV);lab()};const filer={};
/* Byter låt. Samma låt fortsätter utan avbrott, music() tonar ut. */
function music(k){if(!ac)return;k=k&&(LANA[k]||k);const fil=k?filFor(k):'';if(k&&mg&&(mg.k==k||(fil&&mg.fil==fil))){mg.k=k;rate(1);mg.hot=0;return}if(!mBus){mBus=ac.createGain();const c=ac.createDynamicsCompressor();c.threshold.value=-12;c.ratio.value=3;c.attack.value=.012;mBus.connect(c).connect(ac.destination)}
 if(mg){const o=mg,g=o.m.u.gain,t=ac.currentTime;plats[o.k]=o.n;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.setTargetAtTime(0,t,.09);setTimeout(()=>{try{o.src?.stop()}catch{}o.m.ut.disconnect()},900);mg=null}
 if(!k||!LATAR[k])return;mg={k,n:(plats[k]||0)&~15,t:ac.currentTime+.09,rate:1,hot:0,m:Musik.chain(ac,mBus,VOL[k])};
 if(fil){const me=mg;me.fil=fil;(filer[fil]??=fetch(MUSIK[fil]).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)).then(b=>Musik.slinga(ac,b))).then(({buf,gain})=>{if(mg!==me)return;const s=me.src=ac.createBufferSource(),g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(gain*.7,ac.currentTime,.12);s.buffer=buf;s.loop=true;s.connect(g).connect(mBus);me.m.ut={disconnect(){g.disconnect()}};me.m.u={gain:g.gain};s.start()}).catch(()=>{me.fil=''})}}
const rate=r=>{if(mg)mg.rate=r},hurry=left=>{if(mg&&left<10000&&!mg.hot){mg.hot=1;mg.rate=1.05;S.tick()}};
setInterval(()=>{if(!ac||!mBus)return;const off=paused||!sound||!musV,now=ac.currentTime;mBus.gain.setTargetAtTime(off?0:(musV==1?.45:1)*(window.speechSynthesis?.speaking?.42:1),now,off?.02:.12);if(!mg)return;if(mg.src)mg.src.playbackRate.value=off?0:mg.hot?1.05:1;if(off||mg.fil){mg.t=now+.06;return}
 if(mg.t<now)mg.t=now+.02;while(mg.t<now+.24){const st=60/(LATAR[mg.k].b*mg.rate)/4;Musik.step(mg.m,mg.k,mg.n,mg.t+Musik.swing(mg.k,mg.n,st),st);mg.t+=st;mg.n++}},40);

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
