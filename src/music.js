/* Button Bonkers musik: åtta egna låtar skrivna som noter och spelade av små instrument som byggs i kod:
   knäppta strängar, marimba, flöjt, dragspel, blås, stråkar, kontrabas och trummor, i ett rum med efterklang.
   Varje låt har delarna A och B på åtta takter. En takt är åtta åttondelar: ton, "-" håller kvar, "." är paus.
   arr = uppbyggnaden. Varje led är del:lager. Lager: l melodi, L melodi med stämma, k komp, m motstämma, p matta,
   b bas, t lätta trummor, T fulla trummor. Första ledet är ett intro som bara spelas en gång.
   Egen inspelning: lägg musik/<låt>.mp3 bredvid make.py. meny, snabb och smyg räcker till hela spelet. */
const LATAR={
meny:{b:112,sw:.6,lead:['vissla','marimba'],mot:'marimba',bas:'hopp',komp:'uke',slag:'strand',arr:'A:kt A:lkb A:lkbmt B:LkbpT A:LkbmT B:LkbpmT A:lkbt',
 A:['F|Dm|Bb|C|F|Dm|Gm,C|F','C5 . F5 . A5 - G5 F5|D5 . F5 . D5 - . .|Bb4 . D5 . F5 - E5 D5|C5 - - . G4 . C5 .|C5 . F5 . A5 - G5 F5|D5 . F5 . A5 - . .|Bb5 - A5 G5 E5 - C5 D5|F5 - - . . . . .'],
 B:['Bb|C|Am|Dm|Bb|C|F|C','D5 F5 . Bb5 . A5 G5 F5|E5 G5 . C6 - . . .|C5 E5 . A5 . G5 F5 E5|F5 - D5 - A4 . . .|D5 F5 . Bb5 . A5 G5 F5|E5 G5 . C6 - Bb5 G5 .|A5 - F5 - C5 - F5 -|G5 - - - . . . .']},
smyg:{b:102,sw:.64,lead:['klar','pizz'],mot:'pizz',bas:'gang',komp:'smyg',slag:'smyg',arr:'A:bt A:lbt A:lbkt B:Lbkpt A:lbkmt B:LbkpmT A:lbt',
 A:['Am|Am|F|E|Am|Am|F,E|Am','A4 . B4 . C5 . . E5|. D#5 E5 . . . . .|A4 . C5 . F5 . . A5|. G#5 . E5 . . . .|A4 . B4 . C5 . . E5|. D#5 E5 . A5 . . .|F5 E5 D5 C5 B4 . G#4 .|A4 . . . A4 . . .'],
 B:['Dm|Am|B7|E|Dm|Am|B7,E|Am','D5 - F5 . A5 - F5 .|C5 - E5 . A5 - . .|B4 - D#5 . F#5 - A5 .|G#5 - . E5 . . . .|D5 - F5 . A5 - F5 .|E5 . C5 . A4 - . .|B4 C5 D#5 F#5 E5 . G#5 .|A5 . . . . . . .']},
bro:{b:140,sw:.5,lead:['twang','blas'],mot:'orgel',bas:'driv',komp:'stot',slag:'surf',arr:'A:bT A:lbkT A:lbkmT B:LbkpT A:LbkmT B:LbkpmT A:lbT',
 A:['Em|Em|G|A|Em|Em|C,D|Em','E5 . . E5 G5 . A5 .|B5 - . A5 G5 . E5 .|D5 . . D5 G5 . B5 .|A5 - . G5 E5 . C#5 .|E5 . . E5 G5 . A5 .|B5 - . D6 B5 . A5 .|G5 . E5 . F#5 . D5 .|E5 - - . . . . .'],
 B:['C|D|Em|Em|C|D|B|B','E5 - - G5 - - E5 -|F#5 - - A5 - - F#5 -|G5 - B5 - E6 - D6 B5|B5 - . . . . . .|E5 - - G5 - - C6 -|A5 - - F#5 - - D5 -|D#5 - F#5 - B5 - A5 -|F#5 - - - B4 . . .']},
flod:{b:130,sw:.53,lead:['fiol','vissla'],mot:'marimba',bas:'hopp',komp:'banjo',slag:'tag',arr:'A:kt A:lkbt A:LkbT B:lkbpT A:LkbmT B:LkbpmT A:lkbT',
 A:['D|G|D|A|D|G|D,A|D','F#5 . A5 . F#5 E5 D5 .|G5 - B5 - G5 . D5 .|F#5 . A5 . F#5 E5 D5 .|E5 - - . A4 . . .|F#5 . A5 . F#5 E5 D5 .|G5 - B5 - D6 . B5 .|A5 . F#5 . E5 . C#5 .|D5 - - . . . . .'],
 B:['Bm|G|D|A|Bm|G|A|A','B5 - A5 F#5 D5 . F#5 .|G5 - F#5 D5 B4 . . .|A5 - F#5 D5 A4 . D5 .|E5 - C#5 - A4 . . .|B5 - A5 F#5 D5 . F#5 .|G5 - B5 - D6 - B5 -|C#6 - A5 - E5 - A5 -|A5 - - - . . . .']},
fall:{b:148,sw:.5,lead:['blas','fiol'],mot:'marimba',bas:'driv',komp:'arp',slag:'rock',arr:'A:kbt A:lkbpT B:LkbpT A:LkbpmT B:LkbpmT',
 A:['D|A|Bm|G|D|A|G,A|D','D5 - - A5 - - F#5 -|E5 - - C#5 - - A4 -|D5 - - F#5 - - B5 -|A5 - G5 - D5 - . .|D5 - - A5 - - D6 -|C#6 - - A5 - - E5 -|G5 - B5 - A5 - C#6 -|D6 - - - - - . .'],
 B:['G|A|F#m|Bm|G|A|D|A','B5 . B5 . A5 G5 . .|C#6 . C#6 . B5 A5 . .|A5 . F#5 . C#5 . F#5 .|D5 - F#5 - B5 - . .|B5 . B5 . A5 G5 . B5|C#6 . A5 . E5 . A5 .|F#5 - A5 - D6 - A5 -|E5 - - - . . . .']},
bomb:{b:138,sw:.5,lead:['spel','klar'],mot:'fiol',bas:'hopp',komp:'bak',slag:'jakt',arr:'A:kbt A:lkbt A:LkbT B:LkbpT A:LkbmT B:LkbpmT',
 A:['Am|Am|E|Am|Dm|Am|E|Am','A4 C5 B4 C5 E5 . E5 .|F5 E5 D#5 E5 C5 . . .|B4 D5 C5 D5 G#5 . G#5 .|A5 G#5 F5 E5 C5 . . .|D5 F5 E5 F5 A5 . A5 .|C6 B5 A5 G#5 A5 . E5 .|D5 . B4 . G#4 . B4 .|A4 . E5 . A5 . . .'],
 B:['F|G|C|E|F|G|Am|E','A5 - - C6 A5 . F5 .|B5 - - D6 B5 . G5 .|G5 . E5 . C5 . E5 .|G#5 - B5 - E5 . . .|A5 - - C6 A5 . F5 .|B5 - G5 - D5 . G5 .|C6 . A5 . E5 . C5 .|B4 . E5 . G#5 . B5 .']},
klura:{b:98,sw:.55,lead:['flojt','klar'],mot:'marimba',bas:'bossa',komp:'elp',slag:'bossa',arr:'A:kb A:lkbt A:lkbpt B:lkbpt A:LkbmpT B:LkbpT',
 A:['Fmaj7|Dm7|Bbmaj7|C7|Fmaj7|Dm7|Bbmaj7|C7','A4 - C5 - E5 - - C5|D5 - - - A4 . C5 .|D5 - F5 - A5 - - F5|G5 - - E5 C5 . . .|A4 - C5 - E5 - C5 -|F5 - - D5 A4 . . .|Bb4 - D5 - F5 - D5 -|C5 - - - . . . .'],
 B:['Gm7|C7|Am7|Dm7|Gm7|C7|Fmaj7|F','Bb4 D5 F5 - D5 - . .|E5 - C5 - G4 . . .|C5 E5 G5 - E5 - . .|F5 - D5 - A4 . . .|Bb4 D5 F5 - G5 - F5 .|E5 - G5 - C5 . . .|A4 - C5 - F5 - E5 -|C5 - - - . . . .']},
seger:{b:124,sw:.5,lead:['blas','vissla'],mot:'marimba',bas:'hopp',komp:'uke',slag:'rock',arr:'A:LkbpT B:LkbpmT A:LkbpmT B:LkbpT',
 A:['C|G|Am|F|C|G|F,G|C','C5 . C5 C5 E5 - G5 -|B4 . D5 . G5 - F5 D5|E5 . E5 E5 A5 - E5 -|F5 - A5 - C6 . A5 .|G5 . E5 . C5 . E5 G5|D5 . G5 . B5 . G5 .|A5 - F5 - B5 - G5 -|C6 - - - G5 . E5 .'],
 B:['Am|Em|F|C|Dm|Am|F|G','E5 - C5 . A4 . C5 .|G5 - E5 . B4 . . .|A5 - F5 . C5 . F5 .|G5 - - E5 C5 . . .|F5 - D5 . A4 . D5 .|E5 - C5 . A4 . . .|A5 . F5 . C5 . A5 .|B5 - G5 - D5 . G5 .']}
};
/* de mindre spelen lånar någon av låtarna */
const LANA={skutt:'flod',orm:'bro',kupp:'smyg',skog:'smyg',fraga:'klura',skvaller:'klura',bygge:'meny',virrvarr:'bomb'};
const Musik=(()=>{
const PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11},pc=s=>(PC[s[0]]+(s[1]=='#'?1:s[1]=='b'?-1:0)+12)%12,midi=s=>PC[s[0]]+(/#/.test(s)?1:/b/.test(s.slice(1))?-1:0)+12*(+s.at(-1)+1),hz=m=>440*2**((m-69)/12);
const KVAL={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11]};
const chord=s=>{const n=/^[A-G][#b]?/.exec(s)[0],q=s.slice(n.length);return{r:pc(n),t:KVAL[q]}};
/* trummor, 16 steg per takt: k bastrumma, s virvel, v vispar, h hihat, o öppen hihat, c klapp, n fingerknäpp, x maracas, w träblock, d/D bongo hög/låg. X = starkare */
const SLAG={
 strand:{t:{x:'X.x.X.x.X.x.X.x.',d:'..x...x..x....x.',D:'x.......x..x....'},T:{k:'X.....x.X.......',c:'....X.......X...',x:'X.xxX.xxX.xxX.xx',d:'..x...x..x..x.x.',D:'x......xx..x....'}},
 smyg:{t:{n:'....X.......X...',k:'x...............',v:'x.....x.x.....x.'},T:{n:'....X.......X...',k:'X.....x.x.......',v:'x..xx.x.x..xx.x.',w:'..........x...x.'}},
 surf:{t:{k:'X.......X.......',h:'X.x.X.x.X.x.X.x.'},T:{k:'X.....x.X.x.....',s:'....X.x.....X...',h:'X.x.X.x.X.x.X.x.',x:'..x...x...x...x.'}},
 tag:{t:{v:'x.xxX.xxx.xxX.xx',k:'x.......x.......'},T:{v:'x.xxX.xxx.xxX.xx',k:'X...x...X...x...',s:'....X.......X...',w:'x..x..x...x.x...'}},
 rock:{t:{h:'X.x.X.x.X.x.X.x.',k:'X.......X.......'},T:{k:'X..x....X.x.....',s:'....X.......X..x',h:'X.x.X.x.X.x.X.x.',o:'..............x.'}},
 jakt:{t:{w:'X...x...X...x...',v:'..x...x...x...x.'},T:{k:'X...X...X...X...',s:'..x...x...x...X.',w:'X.x.x.x.X.x.x.x.',c:'............X...'}},
 bossa:{t:{x:'X.x.X.x.X.x.X.x.',w:'x.....x.....x...'},T:{k:'X.....x.X.....x.',w:'x.....x.....x...',x:'X.xxX.xxX.xxX.xx',v:'....x.......x...'}}};
/* bas: [steg, ackordton (0 grund, 1 ters, 2 kvint, 8 oktav, 9 ledton till nästa ackord), längd] */
const BAS={hopp:[[0,0,4],[8,2,4],[14,9,2]],driv:[[0,0,2],[2,0,2],[4,0,2],[6,8,2],[8,0,2],[10,0,2],[12,2,2],[14,9,2]],gang:[[0,0,4],[4,1,4],[8,2,4],[12,9,4]],bossa:[[0,0,5],[6,2,2],[8,2,5],[14,0,2]]};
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
 banjo:(m,n,t,d,v,p=0)=>spela(m,bank(m.c,'j'+n,.7,strang(hz(n),.95,.982,.1)),t,v*.36,p,.16,d+.1,.08),
 pizz:(m,n,t,d,v,p=0)=>spela(m,bank(m.c,'p'+n,.6,strang(hz(n),.22,.962,.25)),t,v*.72,p,.4),
 twang:(m,n,t,d,v,p=0)=>{const g=m.c.createGain(),tr=m.c.createOscillator(),tg=m.c.createGain(),w=m.c.createWaveShaper();w.curve=KURVA;const s=m.c.createBufferSource();s.buffer=bank(m.c,'t'+n,1.5,strang(hz(n),.85,.9955,.12));g.gain.setValueAtTime(v*.62,t);g.gain.setTargetAtTime(0,t+Math.max(d,.2),.07);tr.frequency.value=6.4;tg.gain.value=v*.09;tr.connect(tg).connect(g.gain);s.connect(w).connect(filt(m,g,'peaking',2100,1)).gain;ut(m,g,p,.42);s.start(t);tr.start(t);s.stop(t+d+.5);tr.stop(t+d+.5)},
 marimba:(m,n,t,d,v,p=0)=>spela(m,bank(m.c,'m'+n,.9,klang(hz(n),[[1,.8,.3],[3.93,.26,.09],[9.6,.1,.03],[.5,.1,.18]])),t,v*.5,p,.3),
 elp:(m,n,t,d,v,p=0)=>spela(m,bank(m.c,'e'+n,1.8,klang(hz(n),[[1,.7,.8],[2,.16,.4],[3,.07,.2],[7,.07,.05],[14,.03,.02]])),t,v*.42,p,.3,d,.12),
 vissla:(m,n,t,d,v,p=0)=>{const g=env(m,t,.03,v*.2,d*.96,.045,p,.42),f=hz(n+(n<79?0:0));osc(m,g,'sine',f,t,d,0,17,-60);const h=m.c.createGain();h.gain.value=.1;h.connect(g);osc(m,h,'sine',f*2,t,d,0,17);osc(m,h,'triangle',f,t,d,4,17);andas(m,g,t,d,f,.32,6)},
 flojt:(m,n,t,d,v,p=0)=>{const g=env(m,t,.045,v*.19,d*.97,.06,p,.46),f=hz(n);osc(m,g,'sine',f,t,d,0,13,-30);const h=m.c.createGain();h.gain.value=.22;h.connect(g);osc(m,h,'triangle',f*2,t,d,0,13);osc(m,h,'triangle',f,t,d,3,13);andas(m,g,t,d,f*1.5,.45,1.5)},
 klar:(m,n,t,d,v,p=0)=>{const g=env(m,t,.022,v*.18,d*.95,.04,p,.34),f=hz(n),b=filt(m,g,'lowpass',f*3.2+500,.8);osc(m,b,'square',f,t,d,0,11,-25);const h=m.c.createGain();h.gain.value=.6;h.connect(g);osc(m,h,'sine',f,t,d,0,11);andas(m,g,t,d,f*2,.12,2)},
 spel:(m,n,t,d,v,p=0)=>{const g=env(m,t,.02,v*.07,d*.93,.04,p,.3),f=hz(n),b=filt(m,g,'peaking',1300,.8);b.gain.value=5;const l=filt(m,b,'lowpass',3600,.5);osc(m,l,'sawtooth',f,t,d,-9,0);osc(m,l,'sawtooth',f,t,d,10,0);osc(m,l,'square',f*2,t,d,2,0);osc(m,l,'square',f/2,t,d,0,0)},
 fiol:(m,n,t,d,v,p=0)=>{const g=env(m,t,.04,v*.1,d*.97,.05,p,.4),f=hz(n),b=filt(m,g,'peaking',2700,1.2);b.gain.value=6;const c=filt(m,b,'peaking',480,1);c.gain.value=4;const l=filt(m,c,'lowpass',5200,.4);osc(m,l,'sawtooth',f,t,d,-3,16,-35);osc(m,l,'sawtooth',f,t,d,5,13,-20);andas(m,g,t,.12,3400,.18,1)},
 blas:(m,n,t,d,v,p=0)=>{const g=env(m,t,.028,v*.105,d*.93,.05,p,.36),f=hz(n),b=filt(m,g,'lowpass',900,1.1);b.frequency.setValueAtTime(500+f*.5,t);b.frequency.linearRampToValueAtTime(1800+f*3,t+.06);b.frequency.setTargetAtTime(900+f*1.6,t+.08,.14);for(const x of[-9,0,8])osc(m,b,'sawtooth',f,t,d,x,x?0:12,-45);const h=m.c.createGain();h.gain.value=.35;h.connect(b);osc(m,h,'sawtooth',f/2,t,d,4)},
 orgel:(m,n,t,d,v,p=0)=>{const g=env(m,t,.008,v*.075,d*.9,.03,p,.3),f=hz(n);for(const[k,a]of[[1,1],[2,.7],[3,.45],[4,.25]]){const h=m.c.createGain();h.gain.value=a;h.connect(g);osc(m,h,'sine',f*k,t,d,0,9)}}};
const KURVA=(()=>{const a=new Float32Array(513);for(let i=0;i<513;i++){const x=i/256-1;a[i]=Math.tanh(x*2.4)*.85}return a})();
const bas=(m,n,t,d,v)=>{const f=hz(n),s=m.c.createBufferSource(),g=m.c.createGain();s.buffer=bank(m.c,'b'+n,1.4,strang(f,.2,.994,.2));g.gain.setValueAtTime(v*.4,t);g.gain.setTargetAtTime(0,t+d*.92,.05);s.connect(filt(m,g,'lowpass',1500,.5));ut(m,g,0,.05);s.start(t);s.stop(t+d+.4);const h=env(m,t,.008,v*.17,d*.9,.05,0,.02);osc(m,h,'sine',f,t,d);if(f<60)osc(m,filt(m,h,'lowpass',300),'triangle',f*2,t,d)};
const matta=(m,ns,t,d,v)=>{ns.forEach((n,i)=>{const g=env(m,t,.22,v*.034,d*.96,.18,[-.5,.5,-.15,.3][i%4],.5),b=filt(m,g,'lowpass',1500,.4);osc(m,b,'sawtooth',hz(n),t,d,-8);osc(m,b,'sawtooth',hz(n),t,d,7,8)})};
/* trumljud, uträknade en gång */
const trum=(f)=>(d,sr,n)=>{const r=slump(777);for(let i=0;i<n;i++)d[i]=f(i/sr,r)*Math.min(1,(n-i)/400)};
const hp=(k)=>{let a=0;return x=>{a+=(x-a)*k;return x-a}},ph=(f0,f1,ta)=>t=>2*Math.PI*(f1*t+(f0-f1)*ta*(1-Math.exp(-t/ta)));
const LJUD={k:[.34,()=>{const p=ph(165,49,.028);return(t,r)=>Math.tanh(1.7*Math.sin(p(t))*Math.exp(-t/.11))*.95+r()*.25*Math.exp(-t/.003)},.44,0,.04],
 s:[.3,()=>{const h=hp(.25),p=ph(240,185,.02);return(t,r)=>Math.sin(p(t))*.5*Math.exp(-t/.05)+Math.sin(p(t)*1.72)*.22*Math.exp(-t/.035)+h(r())*.62*(Math.exp(-t/.012)*.6+Math.exp(-t/.085))},.36,.05,.3],
 v:[.22,()=>{const h=hp(.35);let l=0;return(t,r)=>{l+=(h(r())-l)*.5;return l*Math.min(1,t/.012)*Math.exp(-t/.05)}},.34,.15,.25],
 h:[.09,()=>{const h=hp(.75);return(t,r)=>(h(r())*.7+Math.sign(Math.sin(t*51000))*.12+Math.sign(Math.sin(t*33700))*.1)*Math.exp(-t/.018)},.13,.28,.08],
 o:[.4,()=>{const h=hp(.75);return(t,r)=>(h(r())*.7+Math.sign(Math.sin(t*51000))*.12)*Math.exp(-t/.12)},.12,.28,.12],
 c:[.3,()=>{const h=hp(.12);let l=0;return(t,r)=>{l+=(h(r())-l)*.45;const e=[0,.011,.023].reduce((a,x)=>a+(t>x?Math.exp(-(t-x)/.005):0),0)*.6+(t>.03?Math.exp(-(t-.03)/.07)*.8:0);return l*e}},.5,-.1,.4],
 n:[.14,()=>{const h=hp(.3);return(t,r)=>(h(r())*.35*Math.exp(-t/.006)+Math.sin(t*2*Math.PI*1900)*.5*Math.exp(-t/.014)+Math.sin(t*2*Math.PI*2700)*.3*Math.exp(-t/.01))},.42,.2,.55],
 x:[.11,()=>{const h=hp(.6);return(t,r)=>h(r())*Math.min(1,t/.02)*Math.exp(-t/.026)},.17,-.35,.12],
 w:[.12,()=>t=>(Math.sin(t*2*Math.PI*880)*.7+Math.sin(t*2*Math.PI*1390)*.4)*Math.exp(-t/.022),.26,-.3,.35],
 d:[.25,()=>{const p=ph(420,330,.015);return(t,r)=>Math.sin(p(t))*Math.exp(-t/.055)+r()*.2*Math.exp(-t/.004)},.24,-.4,.25],
 D:[.32,()=>{const p=ph(290,215,.02);return(t,r)=>Math.sin(p(t))*Math.exp(-t/.09)+r()*.15*Math.exp(-t/.004)},.28,.35,.25],
 y:[1.7,()=>{const h=hp(.6);return(t,r)=>h(r())*Math.exp(-t/.5)*.8+h(r())*.5*Math.exp(-t/.03)},.17,.2,.3]};
const slag=(m,k,t,v)=>{const[d,f,g,p,r]=LJUD[k];spela(m,bank(m.c,'T'+k,d,trum(f())),t,g*v,p,r)};
/* ett sextondelssteg n av låt k vid tiden t; st = stegets längd, up = halvtoner upp, hot = extra driv mot slutet */
function step(m,k,n,t,st,up=0,hot=0){k=LANA[k]||k;const L=LATAR[k],ck=cook(k),A=ck.arr,intro=64,len=(A.length-1)*128,i0=n<intro,N=i0?n:(n-intro)%len,part=i0?0:1+(N>>7),[del,lag]=A[part],D=ck[del],s=N&127,bar=s>>4,q=s&15,B=D.cs[bar],c=B[q>=8?B.length-1:0],nb=D.cs[(bar+1)%8][0],har=x=>lag.includes(x),hum=1+.07*Math.sin(n*12.9898),v=hum,full=har('T'),last=bar==7;
 const tones=(lo,cnt)=>{const o=[];for(let x=lo;o.length<cnt;x++)if(c.t.some(i=>(c.r+i)%12==x%12))o.push(x+up);return o},rot=r=>{let x=24+r;while(x<30)x+=12;return x+up},ln=D.ls[s],sent=(q%4?1:.4)*.004*Math.sin(n*7.7);
 if((har('l')||har('L'))&&ln){const i=INS[L.lead[del=='B'?1:0]];i(m,ln[1]+up,t+sent,ln[2]*st,v*(q%8==0?1.08:.94),-.04);if(har('L')){let h=ln[1]-3;while(!c.t.some(z=>(c.r+z)%12==h%12))h--;if(ln[1]-h<10)INS[L.lead[del=='B'?0:1]](m,h+up,t+.006,ln[2]*st,v*.42,.32)}}
 if(har('m')&&!ln&&q%2==0&&(s%16>8||!D.ls[s-2])){const z=tones(67,4);INS[L.mot](m,z[[0,2,1,3,2,0,3,1][q>>1]],t,st*1.8,v*({pizz:.85,orgel:1,fiol:.85}[L.mot]||.5),.38)}
 if(har('b'))for(const[a,d,l]of BAS[L.bas])if(a==q||(hot&&a+2==q&&l>3)){const n_=d==9?rot(nb.r)+(rot(nb.r)>rot(c.r)?-1:rot(nb.r)<rot(c.r)?1:7):rot(c.r)+(d==8?12:c.t[d]);bas(m,a==q?n_:n_,t,(a==q?l:2)*st,v)}
 if(har('k')){const K=L.komp,z=(lo,c_,v_,d_,ins,g=0)=>tones(lo,c_).forEach((x,i)=>INS[ins](m,x,t+(g>0?i:c_-1-i)*Math.abs(g),d_*st,v*v_,-.3+.06*i));
  if(K=='uke'){const u='D..uD.u..uD.u..u'[q];if(u=='D')z(60,4,q%8==4?.62:.46,q%8==4?1.2:3,'uke',.011);else if(u=='u')z(60,4,.32,1.6,'uke',-.008)}
  else if(K=='banjo'){if(q%2==0||q%8==3){const y=tones(62,4);INS.banjo(m,y[[0,2,3,1,2,3,0,3][q>>1]],t,st*1.6,v*(q%8==0?.9:.68),.3)}}
  else if(K=='smyg'){if(q==4||q==12)z(57,3,.55,1,'pizz',.004);if(q==10)z(57,3,.34,1,'pizz',.004)}
  else if(K=='stot'){if([0,3,6,10].includes(q))z(55,3,q?.23:.32,1.5,'twang',.005)}
  else if(K=='arp'){if(q%2==0){const y=tones(62,4);INS.marimba(m,y[[0,1,2,3,2,3,1,2][q>>1]],t,st*2,v*.42,q%4?.35:-.35)}}
  else if(K=='bak'){if(q%4==2)z(57,3,.55,1.3,'spel',.003)}
  else if(K=='elp'){if([0,6,10].includes(q))z(57,4,.36,q==0?5:3,'elp',.009)}}
 if(har('p')&&(q==0||(q==8&&B.length>1)))matta(m,tones(55,3).concat(c.r+60+up),t,st*(B.length>1?8:16),v);
 const S=SLAG[L.slag],P=full||har('t')?S[full||hot?'T':'t']:null,fill=P&&last&&full&&q>=10;
 if(P)for(const x in P){const g=P[x][q];if(g!='.'&&!(fill&&x!='k'))slag(m,x,t+(x=='s'||x=='c'?.006:0),(g=='X'?1.2:.76)*v*(L.slag=='bossa'||L.slag=='smyg'?1.35:1))}
 if(fill){const f=['D','d','s','d','s','s'][q-10];slag(m,f,t,(.5+(q-10)*.1)*v);if(q>13)slag(m,'s',t+st/2,.45)}
 if(!i0&&s==0&&full)slag(m,'y',t,.9);if(i0&&n>=56)slag(m,q%2?'d':'D',t,.35+(n-56)*.07)}
/* förskjuter baktakten för sväng */
const swing=(k,n,st)=>{k=LANA[k]||k;const u=(n&3)/4,w=LATAR[k].sw;return((u<.5?u*2*w:w+(u-.5)*2*(1-w))-u)*4*st};
/* rummet: kort efterklang som räknas ut av brus, en antydan till eko och mjuk mättnad */
const chain=(c,out,vol)=>{const u=c.createGain(),e=c.createGain(),r=c.createConvolver(),h=c.createBiquadFilter(),w=c.createWaveShaper(),lo=c.createBiquadFilter();u.gain.value=vol*1.5;
 const b=banks.get(c)||{};if(!b.rum){const n=c.sampleRate*1.5|0,a=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=a.getChannelData(ch),s=slump(99+ch*31);let z=0;for(let i=0;i<n;i++){const t=i/c.sampleRate;z+=(s()-z)*(.62*Math.exp(-t*1.6)+.06);d[i]=z*Math.exp(-t/.33)*Math.min(1,t/.004)}for(const[q,g]of[[.013,.5],[.021,.42],[.034,.3],[.047,.24]])d[(q+ch*.003)*c.sampleRate|0]+=g}b.rum=a;banks.set(c,b)}
 r.buffer=b.rum;e.gain.value=.85;h.type='highpass';h.frequency.value=220;lo.type='lowshelf';lo.frequency.value=140;lo.gain.value=1.5;w.curve=MJUK;w.oversample='2x';e.connect(h).connect(r).connect(u);u.connect(lo).connect(w).connect(out);return{c,u,e,bus:{},ut:w}};
const MJUK=(()=>{const a=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;a[i]=Math.tanh(x*1.25)/Math.tanh(1.25)}return a})();
/* egna ljudfiler: klipper bort tystnad och uttoning, jämnar nivån och tonar ihop slut med början så att loopen inte hörs */
function slinga(c,b){const sr=b.sampleRate,w=sr/4|0,n=b.length/w|0,x=b.getChannelData(0),R=[];for(let i=0;i<n;i++){let s=0;for(let j=i*w;j<(i+1)*w;j+=4)s+=x[j]*x[j];R.push(Math.sqrt(s*4/w))}const md=[...R].sort((a,b)=>a-b)[n>>1]||.1;let a=0,z=n-1;while(a<z&&R[a]<md*.3)a++;while(z>a&&R[z]<md*.55)z--;let i0=a*w,i1=(z+1)*w;const f=Math.min(sr*2,(i1-i0)/8|0),L=i1-i0-f,o=c.createBuffer(b.numberOfChannels,L,sr);for(let ch=0;ch<b.numberOfChannels;ch++){const s=b.getChannelData(ch),d=o.getChannelData(ch);d.set(s.subarray(i0,i0+L));for(let i=0;i<f;i++){const u=i/f;d[i]=s[i0+i]*Math.sin(u*Math.PI/2)+s[i0+L+i]*Math.cos(u*Math.PI/2)}}return{buf:o,gain:Math.min(3,.1/md)}}
return{step,swing,chain,cook,slinga,steg:k=>(cook(LANA[k]||k).arr.length-1)*128+64,
 async render(k,sek=0,vol=1,fr=0){const L=LATAR[LANA[k]||k],st=60/L.b/4,n=sek?Math.ceil(sek/st):this.steg(k),c=new OfflineAudioContext(2,Math.ceil((n*st+1)*44100),44100),m=chain(c,c.destination,vol);for(let i=0;i<n;i++)step(m,k,i+fr,.02+i*st+swing(k,i,st),st);return await c.startRendering()}}})();
