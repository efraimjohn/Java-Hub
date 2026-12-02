const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const [w,h,tag] of [[390,844,'ph'],[1280,617,'ls']]){
const p=await b.newPage({viewport:{width:w,height:h}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/java-hub/java-hub.html');await p.waitForTimeout(900);
await p.screenshot({path:`p-${tag}-hub.png`,fullPage:true});
const shot=async n=>{await p.waitForTimeout(250);await p.screenshot({path:`p-${tag}-${n}.png`})};
await p.evaluate(()=>prepOpen('iv'));await shot('iv');
await p.evaluate(()=>prepOpen('ivdeck','java'));await shot('ivdeck');
await p.evaluate(()=>ivRound('tech'));await shot('run1');
await p.evaluate(()=>{PREP.run.open=true;prepShow()});await shot('run2');
await p.evaluate(()=>{while(PREP.run.i<PREP.run.ids.length){PREP.run.open=true;ivGrade(['again','good','easy'][PREP.run.i%3])}});await shot('run3');
await p.evaluate(()=>{history.back()});await p.waitForTimeout(200);
await p.evaluate(()=>{history.back()});await p.waitForTimeout(200);
await p.evaluate(()=>{history.back()});await p.waitForTimeout(200);
console.log(tag,'stack after backs',await p.evaluate(()=>PREP.stack.length));
await p.evaluate(()=>prepOpen('ct'));await shot('ct');
await p.evaluate(()=>{PREP.tab='how';prepOpen('ctd','ocp21')});await shot('how');
await p.evaluate(()=>{PREP.tab='obj';prepShow()});await shot('obj');
await p.evaluate(()=>{PREP.tab='mock';prepShow()});await shot('mock');
const has=await p.evaluate(()=>certQs(certBy('ocp21')).length);
if(has){
 await p.evaluate(()=>exStart('ocp21','mock',Math.min(50,certQs(certBy('ocp21')).length)));await shot('ex');
 // answer all: every cert/bank sanity — pick correct for even, wrong for odd
 await p.evaluate(()=>{const R=JSON.parse(localStorage.jh_prep_run);const c=certBy(R.cert);const bank={};certQs(c).forEach(q=>bank[q.id]=q);R.qs.forEach((x,i)=>{const q=bank[x.id];R.ans[i]=i%2?[q.opts.map((_,j)=>j).find(j=>!q.ok.includes(j))]:q.ok.slice()});R.flag[1]=true;localStorage.jh_prep_run=JSON.stringify(R);prepShow()});await shot('ex2');
 await p.evaluate(()=>exFinish(true));await shot('res');
 await p.evaluate(()=>prepOpen('exrev',true));await shot('rev');
 for(const k of ['ocp17','spring','dva03']) console.log(k, await p.evaluate(k=>{const c=certBy(k);const by={};certQs(c).forEach(q=>by[q.o]=(by[q.o]||0)+1);return JSON.stringify(by)},k));
 // render every exam question in review for all certs
 console.log('revall', await p.evaluate(()=>{const e=[];for(const c of CERTS){try{exStart(c.key,'mock',999,true);exFinish(true);PSCREENS.exrev(false)}catch(x){e.push(c.key+' '+x.message)}}return e}));
}
// every bank question renders
console.log(tag,'bank',await p.evaluate(()=>{const e=[];PREP.run={title:'t',ids:BANK.map(q=>q.id),i:0,open:true,g:{again:0,good:0,easy:0},missed:[]};for(let i=0;i<BANK.length;i++){PREP.run.i=i;try{PSCREENS.ivrun()}catch(x){e.push(BANK[i].id+' '+x.message)}}return [BANK.length,BANK.filter(q=>!q.auto).length,e]}));
console.log(tag,errs);
await p.close();}
// all decks
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/claude/java-hub/java-hub.html');await p.waitForTimeout(800);
const n=await p.evaluate(()=>DECKS.length);
const DECKS_KEYS = await p.evaluate(()=>DECKS.map(d=>d.key));
for(let i=0;i<n;i++){
  await p.evaluate(i=>openDeck(i),i);await p.waitForTimeout(500);
  const f=p.frames()[p.frames().length-1];
  const r=await f.evaluate(()=>{const e=[];let dr=0,iq=0,xe=0;for(const pt of PTS){try{openPoint(pt.id,'chapter');if(pt.pc)lsPick(1);L.ckOpen=pt.id;(pt.xe||[]).forEach((_,i)=>{L.ex=i+1;renderLesson();xe++});(pt.dr||[]).forEach((d,i)=>{dr++;L.dr[i]=d.k==='out'?{p:1}:{open:true}});IQS.filter(q=>q.pt===pt.id).forEach(q=>{iq++;L.iq[q.id]=1});renderLesson();lsTab('cheat');}catch(x){e.push(pt.id+' '+x.message)}}
    for(let c=0;c<D.topics.length;c++){try{openChapter(c);if(!chQuiz(c).length)continue;startQuiz(c);while(Q.i<Q.qs.length){const q=Q.qs[Q.i];if(q.k==='explain'){Q.shown=true;renderQuiz();Q.ticks=q.kp.map(()=>true);qExplain()}else qPick(1);Q.i++;renderQuiz()}}catch(x){e.push('quiz'+c+' '+x.message)}}
    for(let i=0;i<LOOK.length;i++){try{openLook(i);LK.picked=1;renderLook()}catch(x){e.push('look'+i+x.message)}}
    try{openCheat();go('refs');renderRefs();go('home')}catch(x){e.push(x.message)}
    return {key:D.key,pts:PTS.length,q:QUIZ.length,dr,iq,xe,e}});
  console.log(JSON.stringify(r));
  if(DECKS_KEYS[i]==="ai"){await p.screenshot({path:"p-ai-home.png"});await f.evaluate(()=>openPoint("ai-2.1","chapter"));await p.screenshot({path:"p-ai-pt.png"});await f.evaluate(()=>{L.ex=1;renderLesson()});await p.screenshot({path:"p-ai-py.png",fullPage:true});await f.evaluate(()=>openPoint("ai-11.1","chapter"));await p.screenshot({path:"p-ai-tbl.png",fullPage:true});await f.evaluate(()=>{go("refs");renderRefs()});await p.screenshot({path:"p-ai-refs.png",fullPage:true});await f.evaluate(()=>go("home"));}if(DECKS_KEYS[i]==="sup"){await p.screenshot({path:'p-sup-home.png'});await f.evaluate(()=>openPoint('sup-2.2','chapter'));await p.screenshot({path:'p-sup-pt.png',fullPage:false});await f.evaluate(()=>{go('refs');renderRefs()});await p.screenshot({path:'p-refs.png'});}
  await f.evaluate(()=>toHub());await p.waitForTimeout(250);
}
console.log('deck errs',errs);
await b.close();})();
