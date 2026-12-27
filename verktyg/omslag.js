// Fotograferar startmenyn till meny/omslag.png, spelets bild i Radxans spelmeny. Kör: python3 build.py && node verktyg/omslag.js
const path=require('path'),{chromium,SPEL}=require('../test/miljo');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});await p.goto(SPEL);await p.waitForFunction('ready3d');
 await p.addStyleTag({content:'#title .row,#title .help,#tools{display:none!important}'});await p.waitForTimeout(800);await p.screenshot({path:path.join(__dirname,'../meny/omslag.png')});await b.close()})()
