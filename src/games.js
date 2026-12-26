/* ---- De fem huvudspelen. Alla körs i tre lägen med samma regler:
   mode 'demo' = figurerna visar, 'try' = provrunda utan poäng, '' = på riktigt ---- */
egg:{name:'Egg Heist',short:'Sneak up on the ostrich',goal:'Steal 3 eggs from the ostrich!',tune:'smyg',keys:[['r','Hold: sneak. Let go: freeze!']],
async play(){const v=zero(),a=act(),ids=a.map(p=>p.i),T=mode=='demo'?11500:75000,WIN=3,sc=scene('egg','<div class="top" id="mt"></div><div id="st"></div>'),w=sc.w,pl={},co=coach(ids);sc.start(ids);$('#pods').classList.add('mini');ids.forEach(i=>note(i,nm(P[i])));music('smyg');
 let last=0,st='',until=0,upAt=0,names=true,looks=0;ids.forEach(i=>w[i]={f:0,go:false,sp:0,egg:0,back:0,stun:0,hit:0});
 const TXT={down:['g','SNEAK!'],warn:['y','CAREFUL …'],up:['r','FREEZE!']};
 const set=(s,t,d)=>{if(st=='up'&&s!='up')for(const i of ids)if(w[i].f>.08&&!w[i].back&&mode=='try')tryOk(i);st=s;until=t+d;sc.look(s);($(mode?'#how b':'#st')||{}).innerHTML=`<span class="sign ${TXT[s][0]} pop">${TXT[s][1]}</span>`;
  if(s=='down')setLamps(P.map(p=>p.on));else if(s=='warn'){pat(blink(ids,80));tone(700,.09,'square',.1);tone(700,.09,'square',.1,.16);tone(700,.09,'square',.1,.32)}else{upAt=t;looks++;allLamps(0);tone(520,.3,'sawtooth',.14,0,820)}};
 set('down',0,mode=='demo'?3600:rnd(2600,3600));
 await phase(T,(i,b,t)=>{if(b!='r')co.bad(i)},
  (t,done)=>{const dt=Math.min(.1,(t-last)/1000);last=t;if(names&&t>2400){names=false;ids.forEach(i=>w[i].stun||note(i))}if(!mode){$('#mt').textContent=`First to ${WIN} eggs · ${Math.ceil((T-t)/1000)} s`;hurry(T-t)}
   if(t>until){if(mode=='demo')set(st=='down'?'warn':st=='warn'?'up':'down',t,st=='down'?1000:st=='warn'?2100:9e4);
    else if(st=='down')set('warn',t,mode?1100:Math.max(560,950-looks*35));else if(st=='warn'){if(!mode&&looks>2&&Math.random()<.2)set('down',t,rnd(900,1900));else set('up',t,rnd(1200,2000))}else set('down',t,mode?3000:rnd(1500,3900))}
   for(const i of ids){const q=w[i];
    if(q.back){q.back=Math.max(0,q.back-dt*(q.hit?1.15:.8));q.f=q.bf*q.back;if(!q.back){q.f=0;q.hit=0;q.stun=t+(q.egg&&!q.hit?150:500)}continue}
    if(q.stun&&t>=q.stun){q.stun=0;mood(i);note(i)}
    const h=!q.stun&&!!held[i].r;if(h!=q.go){q.go=h;q.sp=h?.13:0;W.kick(i,h?.07:-.1);if(h){co.good(i,t);if(!names)note(i)}else burst(...W.px(i,'desk'),3,{v:70,g:-20,life:.35,size:12,k:'c',c:['#fff2cc','#e0c088']})}
    if(!h)continue;
    if(st=='up'&&t-upAt>330){q.go=false;q.back=1;q.bf=q.f;q.hit=1;q.stun=1e9;stat(i,'peck');note(i,'Caught!','bad');mood(i,'sad');co.bad(i);co.bad(i);S.bonk();S.bad();shake();stop_(90);burst(...W.px(i,'body'),14,{v:330,life:.6,size:14,k:'c',c:['#fff','#ffd02e','#ff3a2a']});continue}
    q.sp=Math.min(.27,q.sp+dt*.05);q.f+=q.sp*dt;if((q.puff=(q.puff||0)+dt)>.22){q.puff=0;burst(...W.px(i,'desk'),1,{v:50,g:-40,life:.35,size:12,k:'c',c:['#fff2cc','#e0c088']})}
    if(q.f>=1){q.f=1;q.go=false;q.back=1;q.bf=1;q.hit=0;q.egg++;v[i]=q.egg*100;stat(i,'eggs');note(i,q.egg==WIN?'3 eggs!':'Got an egg!','good');q.stun=1e9;S.coin();cheer(i,24);co.good(i,t);if(q.egg>=WIN&&!mode)done()}}
   co.tick(t,i=>w[i].back||w[i].stun?null:st=='down'?held[i].r?null:['r','Hold!']:held[i].r?['x','Let go!']:null);
   if(mode=='demo'){cap(t,[[0,'r','Hold RED to sneak'],[3500,'x','She wakes up … let go!'],[4900,'','Moved? Back to start!'],[7600,'','First to 3 eggs wins!']])}if(tryOver(t))done()},
  (p,t,hit)=>{const i=p.i,q=w[i],k=ids.indexOf(i),m=pl[i]||(pl[i]={s:sk(p)});
   if(mode=='demo'){hit('r',t>700+k*160&&(t<3800+k*130||k==1&&t<5100||t>7000+k*200));return}
   if(m.st!=st){m.st=st;m.at=t+(st=='up'?rnd(90,250)+(1-m.s)*rnd(0,330):st=='warn'?(Math.random()<.35+.5*m.s?rnd(150,450):1e9):rnd(200,700)+(1-m.s)*600);m.d=0}
   if(!m.d&&t>m.at){m.d=1;hit('r',st=='down')}});
 allLamps(0);ids.forEach(i=>{held[i].r=false;tip(i)});if(mode)return v;music();for(const i of ids)v[i]=w[i].egg*100+(w[i].back?0:Math.round(w[i].f*90));const m=Math.max(...Object.values(v)),e=Math.max(...ids.map(i=>w[i].egg)),wn=ids.filter(i=>v[i]==m);sc.look('down');$('#st').innerHTML='';
 ids.forEach(i=>{w[i].go=false;note(i,w[i].egg+(w[i].egg==1?' egg':' eggs'),v[i]==m?'good':'');mood(i,v[i]==m?'happy':'')});ov(plate(e>=WIN?`${esc(nm(P[wn[0]]))} got 3 eggs!`:'Time is up!','big')+(e<WIN&&e?plate(`Most eggs: ${wn.map(i=>esc(nm(P[i]))).join(' and ')}`):''));S.ok();S.clap();await sleep(2800);return v}},

bridge:{name:'Bridge Battle',short:'Knock out their poles',goal:'Be the last one standing!',tune:'bro',keys:[['bogy','Throw at that colour','Throw'],['r','Shield. Bounce it back!','Shield']],
async play(){const v=zero(),a=act(),ids=a.map(p=>p.i),N=mode?1:3,FL=950,sc=scene('bridge',''),co=coach(ids,7000);sc.names=Object.fromEntries(ids.map(i=>[i,nm(P[i])]));$('#pods').classList.add('mini');const nmC=i=>CK[ids.indexOf(i)];
 for(let r=0;r<N;r++){clean();const T=mode=='demo'?13500:45000,b=sc.start(ids),out=[],nut=sc.nut,bt={},till={},did={};nut.length=0;sc.now=0;ov(mode?'':top_(`Round ${r+1} of ${N}`)+plate('Last one standing!','big'));if(!r)music('bro');ids.forEach(i=>note(i,nm(P[i])));if(!mode)await sleep(1700);ov(mode?'':top_(`Round ${r+1} of ${N}`));ids.forEach(i=>{note(i);b[i].ready=0});let id=0,ko=null,dm=0;
  const alive=()=>ids.filter(i=>!b[i].fell),say2=(i,t,c,now,ms=750)=>{note(i,t,c);till[i]=now+ms};
  const thr=(i,k,t,re)=>{nut.push({id:++id,from:i,to:k,t0:t,t1:t+FL*(re?.75:1),re});S.whoosh()};
  await phase(T,(i,c,t)=>{const me=b[i];
    if(c=='r'){if(me.fell){co.bad(i);return}if(t<me.shOk)return;me.sh=t+800;me.shOk=t+1700;W.kick(i,-.12);tone(300,.14,'square',.1,0,520);did[i]=(did[i]||0)|2;co.good(i,t);if(mode=='try'&&did[i]==3)tryOk(i);return}
    const k=ids[CK.indexOf(c)];if(k===undefined){co.bad(i);return}if(k==i){say2(i,"That's you!",'bad',t);co.bad(i);return}if(b[k].fell){say2(i,'Already out!','',t);return}
    if(t<me.ready){tone(180,.05,'square',.05);return}me.ready=t+(me.fell?2600:1350);me.thr=t;lamp(i,0);W.kick(i,.16);thr(i,k,t);did[i]=(did[i]||0)|1;co.good(i,t);if(mode=='try'&&did[i]==3)tryOk(i)},
   (t,done)=>{sc.now=t;for(const i of ids)if(!b[i].lit&&t>=b[i].ready){b[i].lit=1;lamp(i,1)}else if(t<b[i].ready)b[i].lit=0;if(!mode)hurry(T-t);
    for(let k=nut.length;k--;){const n=nut[k];if(t<n.t1)continue;nut.splice(k,1);const q=b[n.to],[x,y]=sc.at(n.to);if(q.fell)continue;
     if(q.sh>t){stat(n.to,'block');say2(n.to,n.re?'Blocked!':'Bounced!','good',t);S.bonk();tone(900,.12,'triangle',.2,0,1500);burst(x,y,12,{v:300,life:.4,k:'c',c:['#fff','#8dbcff']});stop_(50);if(n.re||b[n.from].fell)sc.bounce(n);else{q.sh=t+150;thr(n.to,n.from,t,1)}continue}
     sc.lose(n.to);S.bonk();S.pop();stop_(70);W.kick(n.to,-.16);burst(x,y,16,{v:340,life:.5,k:'c',c:['#d8a060','#8c5c34','#fff']});
     if(!q.pegs.length&&mode!='try'){q.fell=t;q.sh=0;out.push(n.to);ko=[n.from,n.to];stat(n.from,'sunk');note(n.to,'Splash!','bad');delete till[n.to];mood(n.to,'sad');S.bad();shake();setTimeout(()=>burst(...sc.water(n.to),34,{up:1,v:600,life:.9,k:'c',c:['#8cd8ff','#fff','#4aa8e8']}),420)}
     else{if(!q.pegs.length)q.pegs.push(0,1,2,3);say2(n.to,mode=='try'?'Hit!':q.pegs.length+(q.pegs.length==1?' pole left!':' poles left'),'bad',t)}}
    for(const i in till)if(t>till[i]){delete till[i];if(!b[i].fell)note(+i)}
    co.tick(t,i=>{const inc=nut.find(n=>n.to==i);if(mode=='try'&&(did[i]&1)&&!(did[i]&2))return['r','Shield'];if(inc&&co.st[i].b>1&&!b[i].fell)return['r','Shield!'];const f=alive().filter(k=>k!=i);return f.length&&t>=b[i].ready?[f.map(nmC).join(''),'Throw']:null});
    if(mode=='demo')cap(t,[[0,nmC(ids[1]),`Press ${COL9[nmC(ids[1])]} to hit ${nm(P[ids[1]])}`],[4300,'r','RED is your shield!'],[8600,'','No poles left? Splash!']]);
    if(tryOver(t)||(mode!='demo'&&alive().length<2))done()},
   (p,t,hit)=>{const i=p.i,m=bt[i]||(bt[i]={n:{},at:t+rnd(500,1500)}),me=b[i],k=ids.indexOf(i);
    if(mode=='demo'){const D=[[900,0,nmC(ids[1])],[2500,0,nmC(ids[1])],[4700,1,nmC(ids[0])],[5300,0,'r'],[8900,0,nmC(ids[1])],[10400,0,nmC(ids[1])]];if(t>8500&&b[ids[1]].pegs.length>2)b[ids[1]].pegs.length=2;if(dm<D.length&&D[dm][1]==k&&t>=D[dm][0])hit(D[dm++][2]);return}
    if(mode=='try'){if(t>m.at){m.at=t+3600;const h=ids.filter(q=>!P[q].bot);if(h.length&&ids.filter(q=>P[q].bot)[0]==i)hit(nmC(pick(h)))}return}
    if(!me.fell)for(const n of nut)if(n.to==i&&!m.n[n.id]&&n.t1-t<480){m.n[n.id]=1;if(t>=me.shOk&&Math.random()<.12+.5*sk(p)){hit('r');return}}
    if(t<me.ready){m.at=0;return}if(!m.at)m.at=t+rnd(150,1000)+(1-sk(p))*900;if(t<m.at)return;const f=alive().filter(k=>k!=i);if(!f.length)return;const q=Math.random()<sk(p)*.5?f.sort((x,y)=>b[x].pegs.length-b[y].pegs.length)[0]:pick(f);m.at=0;hit(nmC(q))});
  ids.forEach(i=>tip(i));nut.length=0;allLamps(0);if(mode)return v;const left=alive(),mx=Math.max(...left.map(i=>b[i].pegs.length)),rank=i=>b[i].fell?ids.filter(k=>!b[k].fell||b[k].fell>b[i].fell).length:left.filter(k=>b[k].pegs.length>b[i].pegs.length).length,w=left.filter(i=>b[i].pegs.length==mx);
  ids.forEach(i=>{const g=ids.length-1-rank(i);v[i]+=g;note(i,'+'+g,w.includes(i)?'good':'');if(w.includes(i)){mood(i,'happy');cheer(i,30)}});S.ok();ov(top_(`Round ${r+1} of ${N}`)+plate(left.length==1?`${esc(nm(P[w[0]]))} is the last one standing!`:`Time! Most poles left: ${w.map(i=>esc(nm(P[i]))).join(' and ')}`));if(r==N-1)music();await sleep(2900)}
 return v}},

log:{name:'Log Ride',short:'Jump and duck',goal:'Jump the crocodiles, duck the branches!',tune:'flod',keys:[['b','Jump over crocodiles','Jump'],['y','Duck under branches','Duck']],
async play(){const v=zero(),a=act(),sc=scene('log','<div class="top" id="mt"></div>'),co=coach(a.map(p=>p.i),1e9),did={};$('#pods').classList.add('mini');music('flod');let order=mode=='demo'?a.map(p=>p.i):shuffle(a.map(p=>p.i));
 for(let leg=0;leg<(mode?1:3);leg++){clean();allLamps(0);order=leg?[...order.slice(1),order[0]]:order;sc.board(order);sc.ob.length=0;sc.help=!!mode||!leg;for(const i of order)sc.pts[i]=v[i];$('#mt').textContent=`Ride ${leg+1} of 3${leg?'. Faster!':''}`;order.forEach(i=>note(i,nm(P[i])));rate(1+leg*.08);if(!mode)await sleep(leg?1900:2000);if(!mode)order.forEach(i=>note(i));
  const N=mode?99:8+leg*2,sp=mode?120:135+leg*44,ob=sc.ob,plan={},till={};let made=0,next=mode?300:0,last=0;sc.speed=sp;
  await phase(mode=='demo'?10500:60000,(i,b,t)=>{const r=sc.r[i];if(t<r.busy)return;if(b=='b'){r.jump=t;r.busy=t+600;W.kick(i,.2);S.pop();const[x,y]=W.px(i,'desk');burst(x,y,5,{v:120,up:1,life:.35,size:12,k:'c',c:['#d8a870','#fff']})}else if(b=='y'){r.duck=t;r.busy=t+540;tone(260,.1,'triangle',.2,0,170)}else co.bad(i)},
   (t,done)=>{const dt=Math.min(.1,(t-last)/1000);last=t;sc.now=t;if(made<N&&t>next){const type=mode?(made%2?'branch':'croc'):Math.random()<.5?'croc':'branch';ob.push({x:sc.from(),type,n:made++,seen:{}});next=t+(mode?3600:rnd(1500,2300)*(135/sp)*(leg==2?.92:1)+120)}
    for(const o of ob){o.x-=sp*dt;for(const i of order){if(o.seen[i]||o.x>sc.r[i].x)continue;o.seen[i]=1;const r=sc.r[i],up=t-r.jump,dn=t-r.duck,ok=o.type=='croc'?up>40&&up<560:dn>0&&dn<540;
      if(ok){v[i]++;note(i,'+1','good');lamp(i,1);S.coin();co.good(i,t);if(mode=='try'){did[i]=(did[i]||0)|(o.type=='croc'?1:2);if(did[i]==3)tryOk(i)}}else{co.bad(i);stat(i,'splash');r.hit=t;note(i,o.type=='croc'?'Chomp!':'Bonk!','bad');mood(i,'sad');S.bonk();S.bad();stop_(60);shake();burst(...W.px(i,'desk'),16,{up:1,v:400,life:.6,k:'c',c:['#8cd8ff','#fff']})}sc.pts[i]=v[i];till[i]=t+520}}
    for(const i in till)if(t>till[i]){delete till[i];lamp(+i,0);note(+i);mood(+i)}while(ob[0]&&ob[0].x<-sc.from()-40)ob.shift();if(made>=N&&!ob.length)done();
    co.tick(t,i=>{const o=ob.find(o=>!o.seen[i]);if(!o)return null;const ms=(o.x-sc.r[i].x)/sp*1000;return ms<900?o.type=='croc'?['b','Jump!']:['y','Duck!']:null});
    if(mode=='demo')cap(t,[[0,'b','BLUE: jump over crocodiles'],[4300,'y','YELLOW: duck under branches'],[8300,'','1 point for each one you clear!']]);if(tryOver(t))done()},
   (p,t,hit)=>{const i=p.i,r=sc.r[i];for(const o of ob){if(o.seen[i])continue;const k=i+'_'+o.n;if(plan[k]===undefined)plan[k]={at:mode?270:250+gauss()*210*(1.2-sk(p)),b:!mode&&Math.random()<(1-sk(p))*.22?(o.type=='croc'?'y':'b'):(o.type=='croc'?'b':'y')};const q=plan[k];if(!q.d&&(o.x-r.x)/sp*1000<q.at){q.d=1;hit(q.b)}break}})}
 allLamps(0);if(mode)return v;music();clean();const m=Math.max(...Object.values(v)),wn=a.filter(p=>v[p.i]==m);a.forEach(p=>{note(p.i,v[p.i]+' points',v[p.i]==m?'good':'');if(v[p.i]==m){mood(p.i,'happy');cheer(p.i)}});ov(plate(`${wn.map(p=>esc(nm(p))).join(' and ')} cleared the most: ${m}`));S.ok();S.clap();await sleep(2900);return v}},

chute:{name:'Sky Drop',short:'Dare to wait',goal:'Open your parachute as late as you dare!',tune:'fall',keys:[['r','Open your parachute']],
async play(){const v=zero(),a=act(),ids=a.map(p=>p.i),N=mode?1:4,sc=scene('chute'),co=coach(ids,1e9);$('#pods').classList.add('mini');
 for(let r=0;r<N;r++){clean();allLamps(1);const H0=3000,sp=mode?420:rnd(340,430)+r*55,blind=mode?0:[1000,1300,1500,1800][r],D=H0/sp*1000,open={},hd=mode?'':top_(`Jump ${r+1} of ${N}`);sc.blind=blind;sc.jump(ids);ov(hd+(mode?'':plate('Ready …','big')));ids.forEach(i=>note(i,nm(P[i])));if(!mode||mode=='demo')await sleep(mode?900:1300);if(!mode)ids.forEach(i=>note(i));ov(hd);S.whoosh();if(!r||!mode)music('fall');const h=t=>H0-sp*t/1000;
  await phase(D,(i,b,t,done)=>{if(b!='r'){co.bad(i);return}if(i in open||t<400)return;const m=Math.round(h(t));open[i]=m;lamp(i,0);sc.open(i,m>=150);W.kick(i,.25);if(m>=150){if(mode)note(i,m+' m');else note(i,'Open!');S.whoosh();tone(200,.18,'triangle',.3,0,420);tryOk(i)}else{note(i,'Too late!','bad');S.bad()}if(Object.keys(open).length==a.length)done()},
   t=>{sc.h=h(t);co.tick(t,i=>i in open?null:mode?h(t)<1000?['r','Now!']:null:null);if(!mode)for(const p of hum())if(!(p.i in open)&&(miss[p.i]||0)>1&&h(t)<620)tip(p.i,['r','Now!']);if(mode=='demo')cap(t,[[-1,'r','RED opens your parachute'],[2700,'','Lower gives more points!'],[5200,'','Too late? Splat!']])},
   mode=='demo'?once(p=>[(H0-[900,420,20,240][ids.indexOf(p.i)])/sp*1000,'r']):once(p=>{const m=150+(gauss()*.62+.5)*560*(1.2-sk(p));return[(H0-Math.max(20,m))/sp*1000,'r']}));
  const h1=sc.h;await phase(Math.max(200,h1/sp*1000),null,t=>{sc.h=Math.max(0,h1-sp*t/1000)});sc.h=0;sc.marks=open;sc.land();let flat=0;ids.forEach(i=>{const ok=open[i]>=150;miss[i]=ok?0:(miss[i]||0)+1;tip(i);if(!ok){flat++;stat(i,'flat');note(i,'Splat!','bad');const[x,y]=W.px(i,'desk');burst(x,y,26,{v:380,up:1,life:.8,size:20,c:['#8cdc68','#d8a060','#fff'],k:'c'})}else W.kick(i,-.2)});if(flat){boom();shake()}
  if(mode){await sleep(mode=='demo'?2600:1500);return v}
  const ok=a.filter(p=>open[p.i]>=150).sort((x,y)=>open[x.i]-open[y.i]);ok.forEach(p=>{const pl=ok.filter(q=>open[q.i]<open[p.i]).length,g=a.length-pl;v[p.i]+=g;p.st.low=Math.min(p.st.low??1e9,open[p.i]);note(p.i,`${open[p.i]} m  +${g}`,pl?'':'good');if(!pl){mood(p.i,'happy');cheer(p.i,24)}});
  ov(hd+plate(ok.length?`${esc(nm(ok[0]))} waited longest: only ${open[ok[0].i]} m!`:'Nobody made it!'));ok.length?S.ok():S.bad();await sleep(3200);allLamps(0)}
 clean();music();return v}},

bomb:{name:'Hot Bomb',short:'Pass it on, fast!',goal:"Don't be holding the bomb when it blows!",tune:'bomb',keys:[['bogy','Got the bomb? Press the colour on the sign','Press the sign colour']],
async play(){const v=zero(),a=act(),ids=a.map(p=>p.i),co=coach(ids,1e9);let h=mode=='demo'?ids[0]:pick(a).i;const sc=scene('bomb');music('bomb');
 for(let r=1;r<=(mode?1:5);r++){clean();const fuse=mode=='demo'?9300:mode?40000:rnd(8000,16000);let col=pick(CK),lock=0,tk=0,since=0,sp=0,chg=r>3?2400:1e9,plan=0,seenCol='',dn=0;
  if(mode=='try'){const q=hum()[0];if(q)h=q.i}
  const paint=()=>{sc.color(col);ov(mode?'':top_(`Bomb ${r} of 5${r>3?'. The colour changes!':''}`))};
  const show=()=>{paint();ids.forEach(i=>{note(i);mood(i)});note(h,mode?'Bomb!':'');mood(h,'sad');pat(blink([h],110))};
  const other=()=>pick(CK.filter(c=>c!=col)),nxt=()=>{const o=a.filter(p=>p.i!=h);if(mode=='demo')return ids[(ids.indexOf(h)+1)%ids.length];const u=mode=='try'?o.filter(p=>!p.bot&&!tried.has(p.i)):[];return pick(u.length?u:o).i};sc.hold(h);show();
  await phase(fuse,(i,b,t)=>{if(i!=h){if(b!='r')note(i,'Not yours!');return}if(b=='r'){co.bad(i);co.bad(i);return}if(t<lock||t-since<150)return;if(b==col){v[i]+=1;const o=h;tip(o);tryOk(o);co.good(o,t);h=nxt();col=other();since=t;lock=0;if(r>3)chg=t+2400;S.whoosh();S.pop();W.kick(o,.2);sc.hold(h,o);show()}else{lock=t+700;note(i,'Wrong colour!','bad');co.bad(i);co.bad(i);stat(i,'fum');S.bad();W.kick(i,-.12)}},
   (t,done)=>{if(t>chg){col=other();since=t;chg=t+rnd(1600,2500);paint();S.count()}if(t>tk){S.tick();tk=t+Math.max(120,600-t/fuse*480)}
    co.tick(t,i=>i==h&&(mode||co.st[i].b>1||t-since>2200)?[col,'Press!']:null);
    if(mode=='demo')cap(t,[[0,'','Bomb? Press its colour!'],[5200,'','Pass it on before it blows!']]);
    if(t>sp){sp=t+45;burst(...sc.tip(),2,{v:160,life:.4,size:9,k:'c',c:['#ffd323','#fff','#ff8a1f']})}if(tryOver(t))done()},(p,t,hit)=>{if(p.i!=h)return;if(mode=='demo'){if(t-since>(dn>2?9e9:1500)){dn++;hit(col)}return}if(seenCol!=h+col+since){seenCol=h+col+since;plan=t+Math.max(300,1150-650*sk(p)+gauss()*220)}if(t>plan&&t>=lock){plan=t+rnd(700,1100);hit(Math.random()<(1-sk(p))*.25?other():col)}});
  if(mode=='try'){sc.gone(1);allLamps(0);return v}
  ids.forEach(i=>tip(i));v[h]-=1000;stat(h,'boom');const[x,y]=sc.gone();boom();stop_(120);burst(x,y,70,{v:950,life:.9,size:26,k:'c',c:['#ffd323','#ff8a1f','#f0212b','#fff']});burst(x,y,30,{v:360,g:-120,life:1.6,size:60,k:'s',c:['#333','#555','#222']});W.jolt(h);
  ids.forEach(i=>mood(i,i==h?'sad soot':'happy'));note(h,'Boom!','bad');pat(blink([h],60));ov((mode?'':top_(`Bomb ${r} of 5`))+plate('BOOM!','huge hotp pop'));await sleep(2600);allLamps(0);if(mode)return v}music();return v}},

