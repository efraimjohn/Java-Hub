const {chromium}=require('playwright');
const HUB='file://'+require('path').resolve(__dirname,'../app/java-hub.html');
(async()=>{const b=await chromium.launch();
for (const [w,h,tag] of [[1280,620,'ls'],[1000,800,'pt'],[390,844,'ph']]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(HUB);await p.waitForTimeout(800);
 const cols=async(fr,label)=>{const r=await fr.evaluate(()=>{const out=[];document.querySelectorAll('*').forEach(el=>{const cs=getComputedStyle(el);if(cs.display!=='grid'||el.offsetParent===null)return;const n=cs.gridTemplateColumns.split(' ').filter(x=>x&&x!=='0px').length;if(n>2)out.push((el.id||el.className||el.tagName)+':'+n)});return [...new Set(out)]});console.log(tag,label,JSON.stringify(r))};
 await cols(p,'hub');
 await p.evaluate(()=>{document.querySelector('.gear,#gearBtn,[onclick*="Settings"]')?.click()});await p.waitForTimeout(200);await cols(p,'settings');
 await p.evaluate(()=>openDeck(0));await p.waitForTimeout(600);let f=p.frames()[p.frames().length-1];
 await cols(f,'deckhome'); if(tag==='ls')await p.screenshot({path:'m2-ls-home.png'});
 await f.evaluate(()=>openCheat());await p.waitForTimeout(200);await cols(f,'cheat');
 await f.evaluate(()=>{startQuiz(0)});await p.waitForTimeout(200);await cols(f,'quiz');
 await f.evaluate(()=>toHub());await p.waitForTimeout(300);
 for(const s of [['iv'],['ct'],['ivdeck','java']]){await p.evaluate(s=>prepOpen(...s),s);await p.waitForTimeout(200);await cols(p,s.join('-'));if(tag==='ls'&&s[0]==='iv')await p.screenshot({path:'m2-ls-iv.png'});}
 console.log(tag,'errs',errs);await p.close();}
await b.close();})();
