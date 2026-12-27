// bolt, memo och clock är tysta med flit. Kollar att rätt låt spelas i varje spel, att den hörs, att den fortsätter där den slutade och att skarven är jämn.
const {chromium,SPEL}=require('./miljo');(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage();const e=[];p.on('pageerror',x=>e.push(x.message));await p.goto(SPEL);await p.waitForTimeout(800);await p.click('#kb');await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{const o={spel:{},fel:[]},w=ms=>new Promise(r=>setTimeout(r,ms)),an=ac.createAnalyser();an.fftSize=32768;mBus.connect(an);
 const niva=()=>{const a=new Float32Array(32768);an.getFloatTimeDomainData(a);return +Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length).toFixed(3)};
 for(const id in G)o.spel[id]=/music\('(\w+)'\)/.exec(G[id].play)?.[1];
 o.niva={};for(const k of[...new Set(Object.values(MUSIK).length?Object.keys(MUSIK):[])]){const t=performance.now();music(k);while(!mg.src)await w(10);const ms=Math.round(performance.now()-t);await w(2500);o.niva[k]=`${mg.fil}, ${niva()}, klar efter ${ms} ms, ${mg.src.buffer.duration.toFixed(0)} s`;if(mg.fil!=k)o.fel.push(k);if(!(niva()>.01))o.fel.push(k+' tyst')}
 for(const id in o.spel){music(o.spel[id]);if(o.spel[id]&&!mg?.fil)o.fel.push(id+' saknar låt')}
 music('smyg');await w(1500);const p0=mg.pos;music();await w(1200);music('smyg');await w(300);o.fortsatter=[p0.toFixed(2),mg.pos.toFixed(2)];if(mg.pos<p0)o.fel.push('börjar om');music('');await w(1200);o.tyst=niva();o.sparade=filer.size;
 // Skarven: jämför ljudet runt hoppet med hur mycket låten varierar i övrigt.
 o.skarv={};for(const k in SLINGOR){if(!SLINGOR[k])continue;const{buf,a,z}=await hamta(k),d=buf.getChannelData(0),sr=buf.sampleRate,A=Math.round(a*sr),Z=Math.round(z*sr),hopp=Math.abs(d[A]-d[Z-1]),steg=[];for(let i=A;i<A+sr;i++)steg.push(Math.abs(d[i+1]-d[i]));steg.sort((x,y)=>x-y);o.skarv[k]=`hopp ${hopp.toFixed(4)}, vanligt högsta steg ${steg[sr*.99|0].toFixed(4)}`;if(hopp>steg[sr-1])o.fel.push('skarv '+k)}
 return o});console.log(JSON.stringify(r,null,1),e);if(e.length||r.fel.length)process.exitCode=1;await b.close()})()
