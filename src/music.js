/* Button Bonkers musik: åtta egna låtar skrivna som noter och spelade av små instrument som byggs i kod.
   Musiken ska ligga i bakgrunden: lugna tempon, mjuka klanger (elpiano, marimba, plockad ukulele, pizzicato),
   och melodin är med i ungefär vart tredje led. Emellan spelar bara kompet.
   Varje låt har delarna A och B på åtta takter. En takt är åtta åttondelar: ton, "-" håller kvar, "." är paus.
   arr = uppbyggnaden. Varje led är del:lager. Lager: l melodi, k komp, m små toner i luckorna, p matta,
   b bas, t lätta trummor, T fler trummor. Första ledet är ett intro som bara spelas en gång.
   En låt som kommer tillbaka fortsätter där den slutade, se music() i core.js.
   Egen inspelning: lägg musik/<låt>.mp3 bredvid build.py. meny, snabb och smyg räcker till hela spelet. */
const LATAR={
meny:{b:94,sw:.58,lead:['marimba','elp'],mot:'elp',bas:'bossa',komp:'plock',slag:'strand',arr:'A:k A:kb A:kbt A:lkbt B:kbtp A:kbtm B:lkbtp A:kbt B:kbm',
 A:['Fmaj7|Dm7|Gm7|C7|Fmaj7|Dm7|Gm7,C7|F6','A4 - C5 . . . D5 -|C5 - - - . . . .|Bb4 - D5 . . . F5 -|E5 - - - . . . .|A4 - C5 . . . D5 -|F5 - - - D5 - . .|D5 - C5 - Bb4 - G4 -|A4 - - - . . . .'],
 B:['Bbmaj7|Am7|Gm7|C7|Bbmaj7|Am7|Gm7,C7|F6','D5 - - - F5 - D5 -|C5 - - - . . . .|Bb4 - - - D5 - Bb4 -|G4 - - - . . . .|D5 - - - F5 - A5 -|G5 - - - E5 - . .|D5 - C5 - Bb4 - G4 -|F4 - - - . . . .']},
smyg:{b:90,sw:.62,lead:['pizz','marimba'],mot:'pizz',bas:'gang',komp:'smyg',slag:'smyg',arr:'A:b A:bt A:kbt A:lkbt B:kbt A:kbtm B:lkbtp A:bt',
 A:['Am|Am|Dm|E7|Am|Am|Dm,E7|Am','A4 . C5 . . . B4 .|. . . . A4 . . .|D4 . F4 . . . E4 .|. . . . G#4 . . .|A4 . C5 . . . B4 .|. . . . E5 . . .|D5 . C5 . B4 . G#4 .|A4 . . . . . . .'],
 B:['Dm7|Am7|Fmaj7|E7|Dm7|Am7|Fmaj7,E7|Am','F4 - A4 . . . . .|E4 - C5 . . . . .|A4 - C5 . . . E5 .|D5 - B4 . . . . .|F4 - A4 . . . D5 .|C5 - A4 . . . . .|A4 . C5 . B4 . G#4 .|A4 . . . . . . .']},
bro:{b:112,sw:.52,lead:['marimba','elp'],mot:'marimba',bas:'puls',komp:'stot',slag:'trumma',arr:'A:bt A:kbt A:kbT A:lkbt B:kbtp A:kbTm B:lkbtp A:kbT B:kbtm',
 A:['Em7|Em7|Cmaj7|D|Em7|Em7|Am7|Bm7','E4 . G4 . A4 - . .|B4 - - - . . . .|G4 . E4 . . . . .|F#4 - - - . . . .|E4 . G4 . A4 - . .|B4 - D5 - . . . .|C5 . A4 . . . . .|B4 - - - . . . .'],
 B:['Cmaj7|D|Em7|Em7|Cmaj7|D|Am7|Bm7','E5 - - - D5 - . .|A4 - - - . . . .|B4 - - - G4 - . .|E4 - - - . . . .|E5 - - - G5 - . .|F#5 - - - . . . .|E5 - C5 - A4 - . .|B4 - - - . . . .']},
flod:{b:108,sw:.55,lead:['marimba','elp'],mot:'uke',bas:'hopp',komp:'plock',slag:'tag',arr:'A:kb A:kbt A:kbt A:lkbt B:kbt A:kbTm B:lkbtp A:kbt B:kbTm',
 A:['D|G|D|A|Bm7|G|Em7,A|D','F#4 . A4 . B4 - A4 .|. . . . D5 . . .|F#4 . A4 . B4 - A4 .|E4 - - - . . . .|D5 . B4 . A4 - F#4 .|G4 - B4 - . . . .|B4 . G4 . E4 . C#4 .|D4 - - - . . . .'],
 B:['G|D|Em7|A|G|D|Em7,A|D','B4 - - - D5 - B4 -|A4 - - - . . . .|G4 - - - B4 - G4 -|E4 - - - . . . .|B4 - - - D5 - G5 -|F#5 - - - D5 - . .|E5 - D5 - C#5 - A4 -|D5 - - - . . . .']},
fall:{b:100,sw:.5,lead:['elp','flojt'],mot:'elp',bas:'bossa',komp:'arp',slag:'luft',arr:'A:kp A:kbp A:kbpt A:lkbpt B:kbpt A:kbtm B:lkbpt',
 A:['Dmaj7|Bm7|Gmaj7|A|Dmaj7|Bm7|Gmaj7|A','A4 - - - - - F#4 -|D5 - - - . . . .|B4 - - - - - G4 -|E5 - - - . . . .|A4 - - - - - F#4 -|D5 - - - F#5 - . .|E5 - - - D5 - B4 -|C#5 - - - . . . .'],
 B:['Gmaj7|A|F#m7|Bm7|Gmaj7|A|D|D','D5 - - - B4 - . .|C#5 - - - E5 - . .|C#5 - - - A4 - . .|B4 - - - . . . .|D5 - - - G5 - . .|E5 - - - C#5 - . .|D5 - - - - - . .|. . . . . . . .']},
bomb:{b:114,sw:.5,lead:['pizz','marimba'],mot:'pizz',bas:'puls',komp:'smyg',slag:'tick',arr:'A:bt A:kbt A:kbt A:lkbt B:kbtp A:kbTm B:lkbtp A:kbT',
 A:['Am|Am|Dm|E7|Am|Am|Dm,E7|Am','A4 . E4 . A4 . B4 .|C5 . . . . . . .|D5 . A4 . D5 . E5 .|G#4 . . . . . . .|A4 . E4 . A4 . B4 .|C5 . . . E5 . . .|D5 . F5 . E5 . B4 .|A4 . . . . . . .'],
 B:['Fmaj7|G|Em7|Am|Fmaj7|G|E7|E7','C5 - - - A4 - . .|D5 - - - B4 - . .|B4 - - - G4 - . .|A4 - - - . . . .|C5 - - - F5 - . .|D5 - - - G5 - . .|E5 - - - D5 - . .|B4 - - - . . . .']},
klura:{b:82,sw:.56,lead:['elp','flojt'],mot:'marimba',bas:'bossa',komp:'elp',slag:'bossa',arr:'A:kb A:kb A:kbt A:lkbt B:kbt A:kbtm B:lkbtp A:kb',
 A:['Fmaj7|Dm7|Bbmaj7|C7|Fmaj7|Dm7|Bbmaj7|C7','A4 - - - C5 - E5 -|D5 - - - . . . .|D5 - - - F5 - A4 -|G4 - - - . . . .|A4 - - - C5 - E5 -|F5 - - - D5 - . .|D5 - C5 - Bb4 - A4 -|G4 - - - . . . .'],
 B:['Gm7|C7|Am7|Dm7|Gm7|C7|Fmaj7|F6','Bb4 - - - D5 - . .|C5 - - - . . . .|G4 - - - C5 - . .|A4 - - - . . . .|Bb4 - - - D5 - F5 -|E5 - - - C5 - . .|A4 - - - . . . .|. . . . . . . .']},
seger:{b:108,sw:.55,lead:['marimba','elp'],mot:'elp',bas:'hopp',komp:'plock',slag:'fest',arr:'A:lkbt B:lkbtp A:kbTm B:kbtp A:lkbT B:kbt',
 A:['C|Am7|F|G|C|Am7|F,G|C','E4 . G4 . C5 - . .|E5 - - - C5 - . .|A4 . C5 . F5 - . .|D5 - - - . . . .|E4 . G4 . C5 - . .|E5 - - - G5 - . .|F5 - E5 - D5 - B4 -|C5 - - - . . . .'],
 B:['F|C|Dm7|Am7|F|C|Dm7,G|C','A4 - - - C5 - . .|G4 - - - . . . .|F4 - - - A4 - . .|E4 - - - . . . .|A4 - - - C5 - F5 -|E5 - - - C5 - . .|D5 - F5 - D5 - B4 -|C5 - - - . . . .']}
};
/* de mindre spelen lånar någon av låtarna */
const LANA={skutt:'flod',orm:'bro',kupp:'smyg',skog:'smyg',fraga:'klura',skvaller:'klura',bygge:'meny',virrvarr:'bomb'};
const Musik=(()=>{
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11},pc=s=>(PC[s[0]]+(s[1]=='#'?1:s[1]=='b'?-1:0)+12)%12,midi=s=>PC[s[0]]+(/#/.test(s)?1:/b/.test(s.slice(1))?-1:0)+12*(+s.at(-1)+1),hz=m=>440*2**((m-69)/12);
const KVAL={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],6:[0,4,7,9]};
const chord=s=>{const n=/^[A-G][#b]?/.exec(s)[0],q=s.slice(n.length);return{r:pc(n),t:KVAL[q]}};
/* trummor, 16 steg per takt: k bastrumma, s virvel, v vispar, h hihat, o öppen hihat, c klapp, n fingerknäpp, x maracas, w träblock, d/D bongo hög/låg. X = starkare */
const SLAG={
 strand:{t:{x:'X...x...X...x...',w:'............x...'},T:{x:'X...x...X...x...',k:'X.......x.......',n:'....x.......x...'}},
 smyg:{t:{n:'....X.......X...',v:'x.......x.......'},T:{n:'....X.......X...',k:'x.......x.......',v:'x.....x.x.....x.'}},
 trumma:{t:{k:'X.......x.......',D:'......x.......x.'},T:{k:'X.......x.......',D:'X.....x...x.....',d:'....x.......x...',x:'..x...x...x...x.'}},
 tag:{t:{v:'x...X...x...X...'},T:{v:'x.x.X.x.x.x.X.x.',k:'X.......x.......'}},
 luft:{t:{x:'x.......x.......',n:'............x...'},T:{x:'x...x...x...x...',k:'X...............'}},
 tick:{t:{w:'x.......x.......',k:'X.......x.......'},T:{w:'x...x...x...x...',k:'X.......x.......',v:'....x.......x...'}},
 fest:{t:{x:'X...x...X...x...',c:'....x.......x...'},T:{x:'X.x.x.x.X.x.x.x.',c:'....x.......x...',k:'X.......X.......'}},
 bossa:{t:{x:'x...x...x...x...',w:'x.....x.........'},T:{x:'x...x...x...x...',w:'x.....x.....x...',k:'X.......x.......'}}};
/* bas: [steg, ackordton (0 grund, 1 ters, 2 kvint, 8 oktav, 9 ledton till nästa ackord), längd] */
const BAS={hopp:[[0,0,4],[8,2,4],[14,9,2]],driv:[[0,0,2],[2,0,2],[4,0,2],[6,8,2],[8,0,2],[10,0,2],[12,2,2],[14,9,2]],gang:[[0,0,4],[4,1,4],[8,2,4],[12,9,4]],bossa:[[0,0,5],[6,2,2],[8,2,5],[14,0,2]],puls:[[0,0,4],[6,0,2],[8,2,4],[14,8,2]]};
const parse=(L,k)=>{const cs=L[k][0].split('|').map(b=>b.split(',').map(chord)),ls=[];L[k][1].split('|').forEach((b,i)=>{const t=b.trim().split(/\s+/);if(t.length!=8)throw Error('takt '+b);t.forEach((x,j)=>{if(x=='.')return;if(x=='-'){ls.at(-1)[2]+=2;return}ls.push([i*16+j*2,midi(x),2])})});return{cs,ls:Object.fromEntries(ls.map(n=>[n[0],n]))}};
const cooked={},cook=k=>cooked[k]??={A:parse(LATAR[k],'A'),B:parse(LATAR[k],'B'),arr:LATAR[k].arr.split(' ').map(x=>x.split(':'))};
/* ---- ljudbank: knäppta och slagna klanger räknas ut en gång per ton ---- */
const banks=new WeakMap,bank=(c,key,sek,f)=>{let b=banks.get(c);if(!b)banks.set(c,b={});if(!b[key]){const n=Math.ceil(sek*c.sampleRate),a=c.createBuffer(1,n,c.sampleRate);f(a.getChannelData(0),c.sampleRate,n);b[key]=a}return b[key]};
const slump=s=>()=>((s=s*16807%2147483647)/1073741823-1);
/* sträng: brusknäpp i en slinga som dämpas (Karplus-Strong). ljus 0-1, fall = dämpning */
const strang=(f,ljus,fall,plock=.18)=>(d,sr,n)=>{const P=sr/f,N=Math.ceil(P)+2,r=slump(1234+f*10|0),e=new Float32Array(N);let z=0;for(let i=0;i<N;i++){z+=(r()-z)*(.12+ljus*.75);e[i]=z}const pp=Math.max(1,P*plock|0),buf=new Float32Array(n);for(let i=0;i<N&&i<n;i++)buf[i]=e[i]-(e[(i-pp+N)%N]);let lp=0;for(let i=N;i<n;i++){const p=i-P,k=p|0,u=p-k,x=buf[k]*(1-u)+(buf[k+1]||0)*u;lp+=(x-lp)*(.35+ljus*.6);buf[i]=lp*fall}let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(buf[i]));for(let i=0;i<n;i++)d[i]=buf[i]/m*Math.min(1,(n-i)/2000)};
const klang=(f,L)=>(d,sr,n)=>{for(const[k,a,t]of L){const w=2*Math.PI*f*k/sr;if(f*k>sr*.45)continue;for(let i=0;i<n;i++)d[i]+=Math.sin(w*i)*a*Math.exp(-i/sr/t)}for(let i=0;i<60;i++)d[i]*=i/60;for(let i=0;i<2000;i++)d[n-1-i]*=i/2000};
const spela=(m,b,t,v,pan,rev,d=0,rel=.08)=>{const s=m.c.createBufferSource(),g=m.c.createGain();s.buffer=b;g.gain.setValueAtTime(v,t);if(d)g.gain.setTargetAtTime(0,t+d,rel);s.connect(g);ut(m,g,pan,rev);s.start(t);s.stop(t+(d?Math.min(b.duration,d+rel*6):b.duration));return s};
/* varje stämma har plats i stereobilden och skickar lite till rummet */
const ut=(m,g,pan,rev)=>{const key=pan+'|'+rev;let p=m.bus[key];if(!p){p=m.bus[key]=m.c.createStereoPanner();p.pan.value=pan;p.connect(m.u);const r=m.c.createGain();r.gain.value=rev;p.connect(r).connect(m.e)}g.connect(p)};
const env=(m,t,a,v,d,rel,pan,rev)=>{const g=m.c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(v*.78,t+a,.12);g.gain.setTargetAtTime(0,t+d,rel);ut(m,g,pan,rev);return g};
const osc=(m,to,typ,f,t,d,det=0,vib=0,fall=0)=>{const o=m.c.createOscillator();o.type=typ;o.frequency.value=f;if(fall){o.detune.setValueAtTime(det+fall,t);o.detune.linearRampToValueAtTime(det,t+.05)}else o.detune.value=det;if(vib&&d>.26){const l=m.c.createOscillator(),lg=m.c.createGain();l.frequency.value=5.3;lg.gain.setValueAtTime(0,t+.14);lg.gain.linearRampToValueAtTime(vib,t+.36);l.connect(lg).connect(o.detune);l.start(t);l.stop(t+d+.4)}o.connect(to);o.start(t);o.stop(t+d+.4);return o};
const filt=(m,to,typ,f,q=.6)=>{const b=m.c.createBiquadFilter();b.type=typ;b.frequency.value=f;b.Q.value=q;b.connect(to);return b};
const brus=m=>bank(m.c,'brus',1,(d)=>{const r=slump(12345);for(let i=0;i<d.length;i++)d[i]=r()});
const andas=(m,to,t,d,f,v,q=2)=>{const s=m.c.createBufferSource(),g=m.c.createGain();s.buffer=brus(m);s.loop=true;g.gain.setValueAtTime(v,t);g.gain.setTargetAtTime(v*.3,t+.03,.05);s.connect(filt(m,g,'bandpass',f,q));g.connect(to);s.start(t,(t*3.7)%.5);s.stop(t+d+.2)};
/* instrument(m, ton, tid, längd, styrka, plats) */
const INS={
 uke:(m,n,t,d,v,p=0)=>spela(m,bank(m.c,'u'+n,1.1,strang(hz(n),.5,.988,.3)),t,v*.62,p,.22,d,.1),
 pizz:(m,n,t,d,v,p=0)=>spela(m,bank(m.c,'p'+n,.6,strang(hz(n),.22,.962,.25)),t,v*.72,p,.4),
 marimba:(m,n,t,d,v,p=0)=>spela(m,bank(m.c,'m'+n,.9,klang(hz(n),[[1,.8,.3],[3.93,.26,.09],[9.6,.1,.03],[.5,.1,.18]])),t,v*.5,p,.3),
 elp:(m,n,t,d,v,p=0)=>spela(m,bank(m.c,'e'+n,1.8,klang(hz(n),[[1,.7,.8],[2,.16,.4],[3,.07,.2],[7,.07,.05],[14,.03,.02]])),t,v*.42,p,.3,d,.12),
 flojt:(m,n,t,d,v,p=0)=>{const g=env(m,t,.045,v*.19,d*.97,.06,p,.46),f=hz(n);osc(m,g,'sine',f,t,d,0,13,-30);const h=m.c.createGain();h.gain.value=.22;h.connect(g);osc(m,h,'triangle',f*2,t,d,0,13);osc(m,h,'triangle',f,t,d,3,13);andas(m,g,t,d,f*1.5,.45,1.5)},};
const bas=(m,n,t,d,v)=>{const f=hz(n),s=m.c.createBufferSource(),g=m.c.createGain();s.buffer=bank(m.c,'b'+n,1.4,strang(f,.2,.994,.2));g.gain.setValueAtTime(v*.4,t);g.gain.setTargetAtTime(0,t+d*.92,.05);s.connect(filt(m,g,'lowpass',1500,.5));ut(m,g,0,.05);s.start(t);s.stop(t+d+.4);const h=env(m,t,.008,v*.17,d*.9,.05,0,.02);osc(m,h,'sine',f,t,d);if(f<60)osc(m,filt(m,h,'lowpass',300),'triangle',f*2,t,d)};
const matta=(m,ns,t,d,v)=>{ns.forEach((n,i)=>{const g=env(m,t,.22,v*.034,d*.96,.18,[-.5,.5,-.15,.3][i%4],.5),b=filt(m,g,'lowpass',1500,.4);osc(m,b,'sawtooth',hz(n),t,d,-8);osc(m,b,'sawtooth',hz(n),t,d,7,8)})};
/* trumljud, uträknade en gång */
const trum=(f)=>(d,sr,n)=>{const r=slump(777);for(let i=0;i<n;i++)d[i]=f(i/sr,r)*Math.min(1,(n-i)/400)};
const hp=(k)=>{let a=0;return x=>{a+=(x-a)*k;return x-a}},ph=(f0,f1,ta)=>t=>2*Math.PI*(f1*t+(f0-f1)*ta*(1-Math.exp(-t/ta)));
const LJUD={k:[.34,()=>{const p=ph(165,49,.028);return(t,r)=>Math.tanh(1.7*Math.sin(p(t))*Math.exp(-t/.11))*.95+r()*.25*Math.exp(-t/.003)},.44,0,.04],
 v:[.22,()=>{const h=hp(.35);let l=0;return(t,r)=>{l+=(h(r())-l)*.5;return l*Math.min(1,t/.012)*Math.exp(-t/.05)}},.34,.15,.25],
 c:[.3,()=>{const h=hp(.12);let l=0;return(t,r)=>{l+=(h(r())-l)*.45;const e=[0,.011,.023].reduce((a,x)=>a+(t>x?Math.exp(-(t-x)/.005):0),0)*.6+(t>.03?Math.exp(-(t-.03)/.07)*.8:0);return l*e}},.5,-.1,.4],
 n:[.14,()=>{const h=hp(.3);return(t,r)=>(h(r())*.35*Math.exp(-t/.006)+Math.sin(t*2*Math.PI*1900)*.5*Math.exp(-t/.014)+Math.sin(t*2*Math.PI*2700)*.3*Math.exp(-t/.01))},.42,.2,.55],
 x:[.11,()=>{const h=hp(.6);return(t,r)=>h(r())*Math.min(1,t/.02)*Math.exp(-t/.026)},.17,-.35,.12],
 w:[.12,()=>t=>(Math.sin(t*2*Math.PI*880)*.7+Math.sin(t*2*Math.PI*1390)*.4)*Math.exp(-t/.022),.26,-.3,.35],
 d:[.25,()=>{const p=ph(420,330,.015);return(t,r)=>Math.sin(p(t))*Math.exp(-t/.055)+r()*.2*Math.exp(-t/.004)},.24,-.4,.25],
 D:[.32,()=>{const p=ph(290,215,.02);return(t,r)=>Math.sin(p(t))*Math.exp(-t/.09)+r()*.15*Math.exp(-t/.004)},.28,.35,.25]};
const slag=(m,k,t,v)=>{const[d,f,g,p,r]=LJUD[k];spela(m,bank(m.c,'T'+k,d,trum(f())),t,g*v,p,r)};
/* ett sextondelssteg n av låt k vid tiden t; st = stegets längd */
function step(m,k,n,t,st){k=LANA[k]||k;const L=LATAR[k],ck=cook(k),A=ck.arr,intro=64,len=(A.length-1)*128,i0=n<intro,N=i0?n:(n-intro)%len,part=i0?0:1+(N>>7),[del,lag]=A[part],D=ck[del],s=N&127,bar=s>>4,q=s&15,B=D.cs[bar],c=B[q>=8?B.length-1:0],nb=D.cs[(bar+1)%8][0],har=x=>lag.includes(x),hum=1+.07*Math.sin(n*12.9898),v=hum,full=har('T'),last=bar==7;
 const tones=(lo,cnt)=>{const o=[];for(let x=lo;o.length<cnt;x++)if(c.t.some(i=>(c.r+i)%12==x%12))o.push(x);return o},rot=r=>{let x=24+r;while(x<30)x+=12;return x},ln=D.ls[s],sent=(q%4?1:.4)*.004*Math.sin(n*7.7);
 if(har('l')&&ln)INS[L.lead[del=='B'?1:0]](m,ln[1],t+sent,ln[2]*st,v*(q%8==0?.9:.78),-.04);
 /* n räknar vidare varv efter varv, så de små tonerna faller aldrig lika två gånger */
 if(har('m')&&q%2==0){const R=Math.abs(Math.sin(n*78.233)*43758.5453)%1;if(R<.3){const z=tones(65,4);INS[L.mot](m,z[R*13.3|0],t,st*3,v*.4,.38)}}
 if(har('b'))for(const[a,d,l]of BAS[L.bas])if(a==q){const n_=d==9?rot(nb.r)+(rot(nb.r)>rot(c.r)?-1:rot(nb.r)<rot(c.r)?1:7):rot(c.r)+(d==8?12:c.t[d]);bas(m,n_,t,l*st,v)}
 if(har('k')){const K=L.komp,z=(lo,c_,v_,d_,ins,g=0)=>tones(lo,c_).forEach((x,i)=>INS[ins](m,x,t+(g>0?i:c_-1-i)*Math.abs(g),d_*st,v*v_,-.3+.06*i));
  if(K=='plock'){const u='0..2..1.3..1..2.'[q];if(u!='.')INS.uke(m,tones(bar%2?60:57,4)[u],t,st*5,v*(q?.42:.52),-.25+.1*u)}
  else if(K=='smyg'){if(q==4||q==12)z(57,3,.38,1,'pizz',.006)}
  else if(K=='stot'){if(q==0||q==6)z(55,3,q?.2:.28,q?2:5,'elp',.009)}
  else if(K=='arp'){if(q%2==0){const y=tones(62,4);INS.elp(m,y[[0,1,2,3,2,3,1,2][q>>1]],t,st*4,v*(q%8?.24:.34),q%4?.35:-.35)}}
  else if(K=='elp'){if(q==0||(q==10&&bar%2))z(57,4,.3,q?3:7,'elp',.012)}}
 if(har('p')&&(q==0||(q==8&&B.length>1)))matta(m,tones(55,3).concat(c.r+60),t,st*(B.length>1?8:16),v);
 const S=SLAG[L.slag],P=full||har('t')?S[full?'T':'t']:null,fill=P&&last&&full&&q>=12;
 if(P)for(const x in P){const g=P[x][q];if(g!='.'&&!(fill&&x!='k'))slag(m,x,t,(g=='X'?.8:.5)*v)}
 if(fill){const f='D.dD'[q-12];if(f!='.')slag(m,f,t,.5*v)}}
/* förskjuter baktakten för sväng */
const swing=(k,n,st)=>{k=LANA[k]||k;const u=(n&3)/4,w=LATAR[k].sw;return((u<.5?u*2*w:w+(u-.5)*2*(1-w))-u)*4*st};
/* rummet: kort efterklang som räknas ut av brus, en antydan till eko och mjuk mättnad */
const chain=(c,out,vol)=>{const u=c.createGain(),e=c.createGain(),r=c.createConvolver(),h=c.createBiquadFilter(),w=c.createWaveShaper(),lo=c.createBiquadFilter();u.gain.value=vol*1.5;
 const b=banks.get(c)||{};if(!b.rum){const n=c.sampleRate*1.5|0,a=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=a.getChannelData(ch),s=slump(99+ch*31);let z=0;for(let i=0;i<n;i++){const t=i/c.sampleRate;z+=(s()-z)*(.62*Math.exp(-t*1.6)+.06);d[i]=z*Math.exp(-t/.33)*Math.min(1,t/.004)}for(const[q,g]of[[.013,.5],[.021,.42],[.034,.3],[.047,.24]])d[(q+ch*.003)*c.sampleRate|0]+=g}b.rum=a;banks.set(c,b)}
 r.buffer=b.rum;e.gain.value=.85;h.type='highpass';h.frequency.value=220;lo.type='lowshelf';lo.frequency.value=140;lo.gain.value=1.5;w.curve=MJUK;w.oversample='2x';const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4200;lp.Q.value=.4;e.connect(h).connect(r).connect(u);u.connect(lo).connect(w).connect(lp).connect(out);return{c,u,e,bus:{},ut:w}};
const MJUK=(()=>{const a=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;a[i]=Math.tanh(x*1.25)/Math.tanh(1.25)}return a})();
/* egna ljudfiler: klipper bort tystnad och uttoning, jämnar nivån och tonar ihop slut med början så att loopen inte hörs */
function slinga(c,b){const sr=b.sampleRate,w=sr/4|0,n=b.length/w|0,x=b.getChannelData(0),R=[];for(let i=0;i<n;i++){let s=0;for(let j=i*w;j<(i+1)*w;j+=4)s+=x[j]*x[j];R.push(Math.sqrt(s*4/w))}const md=[...R].sort((a,b)=>a-b)[n>>1]||.1;let a=0,z=n-1;while(a<z&&R[a]<md*.3)a++;while(z>a&&R[z]<md*.55)z--;let i0=a*w,i1=(z+1)*w;const f=Math.min(sr*2,(i1-i0)/8|0),L=i1-i0-f,o=c.createBuffer(b.numberOfChannels,L,sr);for(let ch=0;ch<b.numberOfChannels;ch++){const s=b.getChannelData(ch),d=o.getChannelData(ch);d.set(s.subarray(i0,i0+L));for(let i=0;i<f;i++){const u=i/f;d[i]=s[i0+i]*Math.sin(u*Math.PI/2)+s[i0+L+i]*Math.cos(u*Math.PI/2)}}return{buf:o,gain:Math.min(3,.1/md)}}
return{step,swing,chain,cook,slinga,steg:k=>(cook(LANA[k]||k).arr.length-1)*128+64,
 async render(k,sek=0,vol=1,fr=0){const L=LATAR[LANA[k]||k],st=60/L.b/4,n=sek?Math.ceil(sek/st):this.steg(k),c=new OfflineAudioContext(2,Math.ceil((n*st+1)*44100),44100),m=chain(c,c.destination,vol);for(let i=0;i<n;i++)step(m,k,i+fr,.02+i*st+swing(k,i,st),st);return await c.startRendering()}}})();
