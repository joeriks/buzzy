/* ---------- Ljudeffekter, slowmotion och småsaker som gör det roligt ---------- */
/* Alla effekter går genom en gemensam kedja: mjuk kompressor och en kort rumsklang. */
let sfxIn=null;function ut(){if(sfxIn)return sfxIn;sfxIn=ac.createGain();const c=ac.createDynamicsCompressor(),rv=ac.createConvolver(),w=ac.createGain(),n=ac.sampleRate*.7|0,b=ac.createBuffer(2,n,ac.sampleRate);
 for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**4}rv.buffer=b;w.gain.value=.16;sfxIn.gain.value=1.35;c.threshold.value=-14;c.ratio.value=4;c.attack.value=.003;sfxIn.connect(c).connect(ac.destination);sfxIn.connect(w).connect(rv).connect(c);return sfxIn}
let nb;const brus=()=>{if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}return nb};
/* brus genom ett filter som sveper från f till f2 */
function noise(d,v,o={}){if(!ac||!sound)return;const t=ac.currentTime+(o.at||0),s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=brus();s.loop=true;f.type=o.typ||'lowpass';f.Q.value=o.q||.7;f.frequency.setValueAtTime(o.f||900,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+d);
 g.gain.setValueAtTime(o.in?.0005:v,t);if(o.in)g.gain.exponentialRampToValueAtTime(v,t+o.in);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(f).connect(g).connect(ut());s.start(t,rnd(0,1.5));s.stop(t+d+.05)}
const hiss=(d,v,at=0,hz=5000)=>noise(d,v,{typ:'highpass',f:hz,at});
function boom(){if(!ac||!sound)return;noise(1.4,.5,{f:2600,f2:60});noise(.09,.4,{typ:'highpass',f:1500});tone(150,.9,'sine',.34,0,28);tone(70,1.2,'triangle',.26,.03,24);for(let i=0;i<9;i++)noise(.05,rnd(.05,.16),{typ:'bandpass',f:rnd(900,3200),q:3,at:rnd(.25,1.2)})}
/* ton med mjuk attack och vibrato, används till rösterna */
function sing(f,d,o={}){if(!ac||!sound)return;const t=ac.currentTime+(o.at||0),a=ac.createOscillator(),g=ac.createGain(),b=ac.createBiquadFilter(),l=ac.createOscillator(),lg=ac.createGain();a.type=o.typ||'triangle';a.frequency.setValueAtTime(f,t);(o.till||[]).forEach((x,i,A)=>a.frequency.exponentialRampToValueAtTime(f*x,t+d*(i+1)/A.length));l.frequency.value=o.vf||7;lg.gain.value=f*(o.vib||0);l.connect(lg).connect(a.frequency);
 b.type=o.ft||'lowpass';b.frequency.setValueAtTime(o.f||2400,t);if(o.f2)b.frequency.exponentialRampToValueAtTime(o.f2,t+d);b.Q.value=o.q||.8;g.gain.setValueAtTime(.0005,t);g.gain.exponentialRampToValueAtTime(o.v||.2,t+.018);g.gain.setValueAtTime(o.v||.2,t+d*.55);g.gain.exponentialRampToValueAtTime(.0005,t+d);a.connect(b).connect(g).connect(ut());a.start(t);l.start(t);a.stop(t+d+.02);l.stop(t+d+.02)}
Object.assign(S,{
 seat:i=>{const f=[330,415,494,659][i];tone(f,.22,'triangle',.3);tone(f*1.5,.3,'triangle',.2,.07)},
 ok:()=>[784,988,1319].forEach((f,i)=>{tone(f,.22,'triangle',.24,i*.06);tone(f*2,.12,'sine',.07,i*.06)}),
 bad:()=>{tone(220,.16,'triangle',.3,0,170);tone(165,.32,'triangle',.3,.13,92)},
 tick:()=>{noise(.025,.5,{typ:'bandpass',f:3400,q:4});tone(1500,.035,'triangle',.18)},
 count:n=>{const f=n?[0,660,554,440][n]:523;tone(f,.2,'triangle',.34);tone(f*2,.1,'sine',.1);noise(.03,.14,{typ:'bandpass',f:1800,q:2})},
 go:()=>{[523,659,784,1047].forEach(f=>tone(f,.5,'triangle',.15));noise(.35,.12,{typ:'highpass',f:3000})},
 pop:()=>{tone(420,.1,'sine',.42,0,900);noise(.02,.16,{typ:'highpass',f:3000})},
 pick:()=>[659,880,1175,1568].forEach((f,i)=>tone(f,.16,'triangle',.22,i*.05)),
 coin:(k=0)=>{const f=988*2**(k/12);tone(f,.07,'square',.05);tone(f*1.335,.32,'triangle',.24,.055);tone(f*2.67,.2,'sine',.08,.055)},
 tally:u=>tone(520+u*700,.07,'triangle',.24),
 whoosh:()=>noise(.32,.75,{typ:'bandpass',f:420,f2:2600,q:1.1,in:.09}),
 leaves:()=>{for(let i=0;i<9;i++)noise(.08,rnd(.14,.3),{typ:'bandpass',f:rnd(2200,5200),q:.8,at:i*.04+rnd(0,.02)})},
 bonk:()=>{tone(640,.05,'triangle',.4,0,240);tone(210,.17,'sine',.55,0,75);noise(.045,.3,{typ:'bandpass',f:1300,q:1.4})},
 thud:()=>{tone(130,.16,'sine',.5,0,48);noise(.08,.2,{f:500})},
 boing:()=>{tone(210,.24,'triangle',.36,0,560);tone(420,.16,'sine',.16,.03,900)},
 duck:()=>tone(420,.17,'triangle',.36,0,180),
 splash:()=>{noise(.75,.5,{typ:'bandpass',f:2600,f2:420,q:.6});noise(.12,.3,{f:700});for(let i=0;i<7;i++)tone(rnd(380,900),.07,'sine',.12,.16+i*.07,rnd(900,1700))},
 chomp:()=>{for(const a of[0,.1]){noise(.06,.8,{typ:'bandpass',f:900,q:1.5,at:a});tone(300,.08,'square',.14,a,120)}},
 shield:()=>[1320,1980,2790].forEach((f,i)=>tone(f,.32-i*.07,'triangle',.16)),
 siren:()=>{for(let i=0;i<4;i++)tone(i%2?620:880,.21,'triangle',.3,i*.2)},
 alarm:()=>{tone(660,.1,'square',.09);tone(660,.1,'square',.09,.16);tone(880,.14,'square',.09,.32)},
 gasp:()=>noise(.35,.5,{typ:'bandpass',f:700,f2:1700,q:2.5,in:.22}),
 heart:(v=1)=>{tone(72,.12,'sine',.32*v,0,46);tone(62,.16,'sine',.24*v,.17,40)},
 clap:()=>{for(let i=0;i<70;i++)noise(.03,rnd(.12,.36),{typ:'bandpass',f:rnd(900,2200),q:.9,at:rnd(0,1.5)*(1-Math.random()*.25)});for(let i=0;i<9;i++)sing(rnd(230,430),rnd(.7,1.1),{typ:'sawtooth',v:.045,ft:'bandpass',f:900,f2:1250,q:1.6,till:[1.25,1.1],vib:.012,at:rnd(0,.25)})},
 aww:()=>{for(let i=0;i<8;i++)sing(rnd(240,400),rnd(.7,.95),{typ:'sawtooth',v:.05,ft:'bandpass',f:950,f2:600,q:1.6,till:[1.06,.72],vib:.01,at:rnd(0,.12)})},
 fan:()=>{[[523,0],[659,.13],[784,.26],[1047,.39],[784,.6],[1047,.73]].forEach(([f,a],i)=>{const d=i==5?.85:.17;tone(f,d,'square',.035,a);tone(f,d,'triangle',.15,a);tone(f*.75,d,'triangle',.08,a)});noise(.6,.07,{typ:'highpass',f:5000,at:.73})}});
/* trumvirvel */
function roll(d){for(let t=0;t<d;t+=.045)noise(.04,.04+.12*t/d,{typ:'bandpass',f:1900,q:.7,at:t});noise(.5,.2,{typ:'highpass',f:4200,at:d})}
/* Varje figur har ett eget läte: glad hälsning, eller (d<0) när något går fel */
const TAL=[
 d=>d<0?sing(520,.3,{till:[.9,.55],typ:'sawtooth',f:1800,v:.1}):[[587,0],[740,.09],[880,.18]].forEach(([f,a])=>sing(f,.12,{at:a,typ:'sawtooth',f:2200,v:.1})),
 d=>[d<0?[600,420,300]:[700,1050,1400]][0].forEach((f,i)=>tone(f,.08,'square',.1,i*.08)),
 d=>d<0?sing(320,.4,{till:[.8],v:.17,f:900}):[0,.2].forEach((a,i)=>sing(390+i*60,.17,{at:a,till:[1.1,.92],v:.18,f:1000})),
 d=>d<0?sing(500,.26,{till:[.6],typ:'square',v:.09,f:1500}):[[660,0],[990,.08]].forEach(([f,a])=>sing(f,.13,{at:a,till:[1.2],typ:'square',v:.09,f:2600})),
 d=>[0,.15].slice(0,d<0?1:2).forEach(a=>sing(d<0?300:370,d<0?.32:.13,{at:a,till:d<0?[1.1,.7]:[1.15,.95],typ:'sawtooth',ft:'bandpass',f:1150,q:3.2,v:.26})),
 d=>sing(d<0?560:470,.42,{till:d<0?[.8,.5]:[1.5,1.25],v:.16,vib:.05,vf:9,f:1700}),
 d=>(d<0?[330,247]:[494,740,988]).forEach((f,i)=>{tone(f*2,.2,'triangle',.12,i*.09);tone(f*5.4,.08,'sine',.05,i*.09)}),
 d=>(d<0?[0]:[0,.14,.28]).forEach((a,i)=>sing(d<0?620:760-i*40,d<0?.34:.12,{at:a,till:d<0?[.9,.6]:[1.25,.85],typ:'sawtooth',ft:'bandpass',f:1700,q:2.4,v:.2}))];
let talkAt=[0,0,0,0];function talk(i,d=1){const n=performance.now();if(!ac||!sound||n-talkAt[i]<260)return;talkAt[i]=n;TAL[P[i].ch%8](d)}
/* Slowmotion: hela spelet går i farten f under ms millisekunder */
let slowT=0,slowF=1;const slow=(ms,f=.3)=>{if(!calm){slowT=ms;slowF=f}},slowK=raw=>slowT>0&&!paused?(slowT-=raw,slowF):1;
/* Kameran kör in på en figur en kort stund */
let zT;const closeUp=(i,k=1.5,ms=900)=>{if(calm)return;const s=W.seat(i);W.zoom(k,s.x,s.y);clearTimeout(zT);zT=setTimeout(()=>W.zoom(1),ms)};
/* Knapparna är leksaker när inget står på spel */
const toy=(i,b)=>{const k=CK.indexOf(b);if(k<0||!P[i].on)return;W.kick(i,[.34,-.2,.24,-.3][k]);W.emote(i,['note','laugh','heart','star'][k]);k==1?S.duck():S.boing();talk(i,1);cheer(i,4)};
/* Någon annan skrattar när det går illa för i */
const laugh=(i,all)=>act().forEach(p=>{if(p.i!=i&&Math.random()<(all?.8:.35))setTimeout(()=>W.emote(p.i,'laugh',1300),rnd(120,420))}),gauso=p=>gauss()*210*(1.2-sk(p));
