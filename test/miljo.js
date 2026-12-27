// Gemensamma sökvägar för testerna. Kör python3 build.py först.
const path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
const {chromium}=require('playwright');
const SHOTS=path.join(__dirname,'shots');fs.mkdirSync(SHOTS,{recursive:true});
module.exports={chromium,SHOTS,SPEL:pathToFileURL(path.join(__dirname,'..','button-bonkers.html')).href,ARK:pathToFileURL(path.join(__dirname,'sheet.html')).href};
