// Fotograferar varje småspel och gör src/miniatyrer.js, bilderna i spelvalet.
// Kör: python3 build.py && node verktyg/miniatyrer.js [spel,spel]
const {execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const {chromium,SPEL}=require('../test/miljo'),UT=path.join(__dirname,'../src/miniatyrer.js');
/* Lägen som ställs upp för hand, eftersom rätt ögonblick är svårt att pricka */
const STALL={chute(){const s=W.set('chute');s.blind=0;s.jump([0,1,2,3]);s.h=420;s.open(1,1);s.open(3,1);return s},safe(){const s=W.set('safe');for(let i=0;i<190;i++){s.coins(i);if(i%6==0)W.update(30,performance.now())}setLamps([1,1,1,1]);mood(1,'happy');return s},
 run(){const s=W.set('run');s.start(4);W.run.start([0,1,2,3]);[.3,.62,.78,.45].forEach((f,i)=>W.run.pos(i,f));setInterval(()=>[0,1,2,3].forEach(W.run.step),90);return s},mix(){const s=W.set('mix');window.EXTRA=['GREEN',8,'b',0,74];mood(1,'happy');return s},bolt(){const s=W.set('storm');s.hot(1);setLamps([1,1,1,1]);mood(3,'happy');return s},bomb(){const s=W.set('bomb');s.color('o');s.hold(1);mood(1,'sad');setLamps([0,1,0,0]);return s}};
/* spel: [speltid i ms när bilden tas, figurer, x, y, bredd som andel av duken] */
const MOTIV={egg:[[9000,14000],[0,4,2,7],.5,.52,.98],bridge:[[4200],[0,2,4,5],.5,.55,.86],log:[[9000],[0,4,6,1],.44,.62,.8],chute:[[1500],[0,1,2,5],.54,.58,.8],bomb:[[1200],[4,1,3,6],.5,.42,.84],
 mole:[[9000],[0,1,2,4],.5,.5,.8],safe:[[1500],[7,0,6,2],.5,.5,.8],bolt:[[1200],[2,1,5,3],.5,.6,.8],run:[[1500],[0,4,3,7],.6,.7,.8],tower:[[21000],[0,1,2,3],.5,.42,.82],mix:[[1200],[0,1,2,3],.5,.45,.86],snake:[[14000],[0,1,2,3],.42,.36,.6],twos:[[20000],[0,1,2,3],.5,.42,.86],mines:[[2500],[0,2,4,6],.5,.42,.7],memo:[[2600],[0,1,5,3],.5,.45,.7],clock:[[2500],[0,1,2,3],.5,.36,.66],quiz:[[1500],[2,1,4,6],.5,.55,.86],vote:[[1500],[5,7,4,0],.5,.55,.86]};
(async()=>{const b=await chromium.launch(),vilka=process.argv[2]?.split(',')||Object.keys(MOTIV),ut={};
 if(fs.existsSync(UT))Object.assign(ut,JSON.parse(fs.readFileSync(UT,'utf8').replace(/^[^{]*/,'').replace(/;\s*$/,'')));
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'mini-'));
 for(const id of vilka){const[tid,fig,cx,cy,br]=MOTIV[id],p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log(id,e.message));
  await p.goto(SPEL);await p.waitForFunction('ready3d');
  await p.evaluate(({id,fig,stall})=>{document.querySelector('#kb').click();P.forEach((q,i)=>{q.on=q.bot=true;q.ch=fig[i]});lv=2;inLobby=false;token={dead:false};phases.clear();cur=null;pods();window.sen=0;const f=phase;phase=(...a)=>{const r=f(...a);return r};stall?setTimeout(()=>{board('');W.home();eval('('+stall+')')();$('#pods').classList.add('mini')},50):G[id].play().catch(()=>{})},{id,fig,stall:STALL[id]&&STALL[id].toString().replace(/^/,'function ')});
  let bild=null;for(const t of[tid[0]]){await p.waitForTimeout(t);bild=await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>{const g=document.querySelector('#gl'),c=document.createElement('canvas');c.width=g.width;c.height=g.height;const z=c.getContext('2d');z.drawImage(g,0,0);if(window.EXTRA){const[t,f,k,x,y]=EXTRA,m=W.big(t,f,k),e=g.width/W.size[0]/2;z.drawImage(m,g.width/2+x*e*2-m.width*e/2,y*e*2-m.height*e/2,m.width*e,m.height*e)}r(c.toDataURL())})))}
  const f=path.join(tmp,id+'.png');fs.writeFileSync(f,Buffer.from(bild.split(',')[1],'base64'));await p.close();
  ut[id]='data:image/webp;base64,'+execFileSync('python3',['-c',`
import sys,io,base64
from PIL import Image
f,cx,cy,br=sys.argv[1],*map(float,sys.argv[2:])
b=Image.open(f).convert('RGB');W,H=b.size;w=round(W*br);h=round(w*.6)
if h>H:h=H;w=round(h/.6)
x=min(max(0,round(W*cx-w/2)),W-w);y=min(max(0,round(H*cy-h/2)),H-h)
o=io.BytesIO();b.crop((x,y,x+w,y+h)).resize((400,240),Image.LANCZOS).save(o,'WEBP',quality=82,method=6);print(base64.b64encode(o.getvalue()).decode(),end='')`,f,cx,cy,br].map(String)).toString();
  console.log(id,(ut[id].length/1024).toFixed(0)+' kB')}
 fs.writeFileSync(UT,'/* Skapad av verktyg/miniatyrer.js */\nwindow.MINI='+JSON.stringify(ut)+';\n');await b.close()})();
