const {chromium}=require('playwright');
const HUB='file://'+require('path').resolve(__dirname,'../app/java-hub.html');
(async()=>{const b=await chromium.launch();
for (const [vw,vh,tag,look] of [[1280,612,'land','tutorial'],[800,1100,'port','tutorial'],[1280,612,'land-def','default'],[400,800,'phone','tutorial']]){
 const p=await b.newPage({viewport:{width:vw,height:vh},deviceScaleFactor:1.5});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(HUB);
 await p.evaluate(look=>{localStorage.clear();localStorage.setItem('jh_settings',JSON.stringify({look}));
  const t=new Date(),d=x=>{const z=new Date(t);z.setDate(z.getDate()+x);return z.getFullYear()+'-'+String(z.getMonth()+1).padStart(2,'0')+'-'+String(z.getDate()).padStart(2,'0')};
  const put=(k,n,known,due,days)=>{const dk=DECKS.find(x=>x.key===k),ids=dk.data.pts.slice(0,n).map(p=>p.id),tags={},sc={};ids.forEach((id,j)=>{tags[id]=j<known?'known':'learning';sc[id]={s:j<known?2:0,d:j<due?d(-1):d(3)}});
   localStorage.setItem('jh_'+k+'_tags',JSON.stringify(tags));localStorage.setItem('jh_'+k+'_srs_sched',JSON.stringify(sc));localStorage.setItem('jh_'+k+'_study_days',JSON.stringify(days.map(d)));};
  put('java',30,18,7,[0,-1,-2,-3,-5,-6,-9]);put('spring',8,3,0,[-4]);put('ai',12,4,3,[-1,-8]);put('sql',5,5,0,[-10]);
  localStorage.setItem('jh_java_goal',JSON.stringify({date:d(0),ids:['a','b']}));},look);
 await p.reload();await p.waitForTimeout(900);
 const bottom=await p.evaluate(()=>[...document.querySelectorAll('.hub-col')].map(c=>Math.round(c.getBoundingClientRect().bottom)).join('/'));
 await p.screenshot({path:`real-${tag}.jpg`,type:'jpeg',quality:85});
 console.log(tag,'content bottom',bottom,'viewport',vh,errs);await p.close();}
await b.close();})();
