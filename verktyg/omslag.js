// Gör meny/cover.webp, omslaget i Radxans spelmeny: 800 x 1000, figurerna i de övre två tredjedelarna och lugnt nedtill.
// Menyn ritar själv titeln. Kräver Pillow. Kör: python3 build.py && node verktyg/omslag.js
const path=require('path'),fs=require('fs'),os=require('os'),{execFileSync}=require('child_process'),{chromium,SPEL}=require('../test/miljo');
/* figur, läge, x och y för fötterna, storlek. Bakre raden först. */
const PLATS=[[5,'happy',400,350,3],[2,'happy',185,480,3],[3,'happy',625,480,3],[1,'happy',160,690,3.6],[4,'happy',640,690,3.6],[0,'happy',405,700,4.2]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:800,height:1000}});await p.goto(SPEL);await p.waitForFunction('ready3d');
 const lager=await p.evaluate(L=>L.map(([k,pose,x,y,z])=>{const m=W.man(k,pose,0,0,z,2);return{src:m.toDataURL(),x:x-m.ox,y:y-m.oy,b:m.width/2}}),PLATS);
 const bg=fs.readFileSync(path.join(__dirname,'../bilder/bg_dag.jpg')).toString('base64');
 await p.setContent(`<body style="margin:0;background:#33203a;overflow:hidden"><img src="data:image/jpeg;base64,${bg}" style="position:absolute;top:-60px;height:1000px;left:50%;transform:translateX(-50%)">${lager.map(l=>`<img src="${l.src}" style="position:absolute;left:${l.x}px;top:${l.y}px;width:${l.b}px">`).join('')}<div style="position:absolute;inset:0;background:linear-gradient(#33203a00 66%,#33203ae0 84%,#33203a)"></div>`);
 const f=path.join(os.tmpdir(),'omslag.png');await p.waitForTimeout(300);await p.screenshot({path:f});await b.close();
 execFileSync('python3',['-c','import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=88,method=6)',f,path.join(__dirname,'../meny/cover.webp')])})()
