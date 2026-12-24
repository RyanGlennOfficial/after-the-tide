// Actual Classic runtime boot and legacy quiz completion.
// Test-only adapter opens the real quiz panel without changing world geometry;
// external feeds are blocked, no public multiplayer or remote provider claim.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 window.quizTest={
  quizzes(){return amenities.filter(a=>a.kind==='mini').map(a=>({id:a.id,key:a.quizKey,zone:a.zone,correct:a.question[a.question[4]+1],reward:a.reward}))},
  quests(){return people.filter(o=>o.job?.type==='quiz').map(o=>[o.name,o.job.targetId])},
  open(){miniPanel(amenities.find(a=>a.id==='quiz-0'))},
  state(){const q=questStates['social-0-3'],saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');return {wallet,cap:bag.cap||0,completed:!!completed['quiz-0'],claim:rewardClaims['activity.quiz-0.reward']?.id??null,ready:!!q&&questReady(q),saved:saved?.data||saved}}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
try{
 await page.addInitScript(()=>{if(window.top===window&&location.hostname==='ratlaw.test')localStorage.setItem('after-the-tide-life-v1',JSON.stringify({wallet:35,bag:{},completed:{},questStates:{'social-0-3':{acceptedAt:100,pinned:true}},admission:{name:'QA quiz visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}}))});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});
 await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.quizTest,{},{timeout:150000,polling:200});
 const data=await page.evaluate(()=>({quizzes:quizTest.quizzes(),quests:quizTest.quests(),state:quizTest.state()}));
 assert.deepEqual(data.quizzes.map(a=>a.id),['quiz-0','quiz-1','quiz-2','quiz-3','quiz-4']);
 assert.deepEqual(data.quizzes.map(a=>a.reward),['cap','binocs','fishpin','scarf','star']);
 assert.deepEqual(data.quests,[['Wren','quiz-0'],['Fern','quiz-1'],['Kai','quiz-2'],['Rory','quiz-3']]);
 assert.equal(data.state.ready,false);
 const panel=page.locator('#panel');const click=async name=>panel.getByRole('button',{name,exact:true}).evaluate(b=>b.click());
 await page.evaluate(()=>quizTest.open());await click('Jellyfish');
 const wrong=await page.evaluate(()=>quizTest.state());for(const field of ['wallet','cap','completed','claim','ready'])assert.equal(wrong[field],data.state[field]);
 await click('African elephant');
 let collected=await page.evaluate(()=>quizTest.state());
 assert.equal(collected.wallet,39);assert.equal(collected.cap,1);assert.equal(collected.completed,true);assert.equal(collected.claim,'activity.quiz-0.reward');assert.equal(collected.ready,true);assert.equal(collected.saved.completed['quiz-0'],true);assert.equal(collected.saved.questStates['social-0-3'].acceptedAt,100);
 await page.evaluate(()=>quizTest.open());await click('African elephant');
 let repeated=await page.evaluate(()=>quizTest.state());assert.equal(repeated.wallet,39);assert.equal(repeated.cap,1);assert.equal(repeated.claim,collected.claim);assert.equal(repeated.ready,true);assert.equal(errors.length,0);
 console.log('PASS actual Classic quiz panel: all historical IDs, NPC target aliases, wrong-answer no reward, correct answer makes preserved quest ready, repeat no payout');
}finally{await browser.close()}
