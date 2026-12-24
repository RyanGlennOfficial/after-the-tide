// Classic Sylvia rest quest in the real game: E targeting, UI acceptance, bench
// actions, actual save/reload and payout. Synthetic old flat save only, not a
// player's personal save. No external feeds or public multiplayer.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=process.env.RATLAW_QA_SOURCE?resolve(process.env.RATLAW_QA_SOURCE)+sep:fileURLToPath(new URL('../',import.meta.url));
const three=dirname(dirname(require.resolve('three')))+sep,origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const key='after-the-tide-life-v1',id='social-1-1',claim='quest.'+id+'.reward',aviary='rest:region:great-aviary',wildlands='rest:region:wildlands';
const legacyAt=Date.now()-60_000,legacyFacts={'rest:1':legacyAt,'rest:5':legacyAt,'read:qa-preserved':true};
const legacy={wallet:30,bag:{},completed:{},questFacts:legacyFacts,admission:{name:'QA rest visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}};
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const sylvia=()=>people.find(o=>o.job?.id==='social-1-1');
 function approach(o){
  if(!o)return null;
  const p=pointOf(o),district=o.kind==='bench'?position(p.z,p.x).i:o.zone;
  const height=o.kind==='bench'?p.y+.62:p.y+1.35;
  for(const d of [1.4,2,2.6,3.2])for(let i=0;i<16;i++){
   const a=i*Math.PI/8, q=[p.x+d*Math.cos(a),p.z+d*Math.sin(a)];
   if(!valid(...q)||position(q[1],q[0]).i!==district)continue;
   [x,z]=q;zone=district;third=0;camMode=-1;pxLast=x;pzLast=z;footX=x;footZ=z;
   yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(height-(position(z,x).y+1.78),Math.hypot(p.x-x,p.z-z));cameraUpdate();
   const t=interactionTarget();
   if(t===o||t?.service===o)return {kind:t.kind,name:t.name,district:zones[district].id,position:[x,z]};
  }
  return null;
 }
 window.restQuestTest={
  state(){
   const o=sylvia(),q=questStates[o.job.id],saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null'),p=seated?pointOf(seated):null;
   return {owner:playerOwnership.id,wallet,bag:{...bag},facts:{...questFacts},seatedRegion:p?zones[position(p.z,p.x).i].id:null,job:{id:o.job.id,npcId:o.identityId,region:o.job.targetRegionId,pay:o.job.pay,reward:o.job.reward},
   quest:q?{acceptedAt:q.acceptedAt,ready:questReady(q),owner:q.owner.identityId,region:q.targetRegionId}:null,
   completed:!!completed[o.job.id],claim:rewardClaims['quest.'+o.job.id+'.reward']||null,save:saved?.data||saved};
  },
  npc(){const a=approach(sylvia());if(!a)throw Error('Unable to target Sylvia');return a},
  bench(region){
   for(const b of benches){const p=pointOf(b);if(b.occupant||zones[position(p.z,p.x).i]?.id!==region||!benchExit(b))continue;const a=approach(b);if(a)return a}
   throw Error('Unable to target a real bench in '+region)
  }
 };
};
const browserOptions={executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']};
let browser,page,panel;
const errors=[];
async function openBrowser(storageState){
 browser=await chromium.launch(browserOptions);
 const context=await browser.newContext({viewport:{width:1024,height:720},deviceScaleFactor:.5,...(storageState?{storageState}:{})});
 page=await context.newPage();panel=page.locator('#panel');
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
}
await openBrowser();
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.restQuestTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>restQuestTest.state());
const click=async name=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const heading=()=>panel.getByRole('heading',{name:'Sylvia',exact:true}).waitFor({timeout:45000});
const enter=async()=>{assert.equal(await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled||!b.getClientRects().length)throw Error('Entry unavailable');b.click();return document.getElementById('intro').hidden}),true)};
const npc=async()=>{console.log('Physical approach',await page.evaluate(()=>restQuestTest.npc()));await page.keyboard.press('e');await heading()};
const sit=async region=>{console.log('Physical bench approach',await page.evaluate(r=>restQuestTest.bench(r),region));await page.keyboard.press('e');await page.waitForFunction(r=>restQuestTest.state().seatedRegion===r,region,{timeout:15000});let s=await state();await page.keyboard.press('e');await page.waitForFunction(()=>!restQuestTest.state().seatedRegion,{},{timeout:15000});return s};
// Cold process, exact browser storage snapshot, no rewritten game save. Avoid
// software WebGL reload contention with the first renderer's pagehide teardown.
const restart=async expected=>{
 const storage=await page.context().storageState();
 const raw=storage.origins.find(o=>o.origin===new URL(origin).origin)?.localStorage.find(x=>x.name===key)?.value;
 assert.ok(raw,'Captured actual saved game envelope');
 const record=JSON.parse(raw);
 assert.equal(record.owner.id,expected.owner);assert.deepEqual(record.data,expected.save);
 await browser.close();browser=null;
 await openBrowser(storage);
 // Read the exact stored bytes at document initialization, before the game
 // can update its clocks or perform a normal save on entering the park.
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.restQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.restQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
try{
 // Single injection, not repeated on reload.
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-rest-qa-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-rest-qa-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();
 let s=await state();assert.deepEqual(s.facts,legacyFacts);
 assert.deepEqual(s.job,{id,npcId:'npc.great-aviary.111.sylvia',region:'great-aviary',pay:6,reward:'postcard'});
 const owner=s.owner,initialPostcards=s.bag.postcard||0;
 await npc();await click('I’d be happy to help');
 s=await state();assert.equal(s.quest.region,'great-aviary');assert.equal(s.quest.owner,s.job.npcId);assert.equal(s.quest.ready,false);
 const accepted=s.quest.acceptedAt;assert.ok(accepted>legacyAt);assert.equal(s.save.questStates[id].acceptedAt,accepted);
 console.log('PASS actual acceptance: old numeric rest:1 retained, predates current request, not ready');
 // Ensure strict > acceptance timestamps without modifying game clock.
 await page.waitForFunction(at=>Date.now()>at,accepted);
 s=await sit('wildlands');assert.ok(s.facts[wildlands]>accepted);assert.equal(s.facts['rest:0'],s.facts[wildlands]);assert.equal(s.facts['rest:1'],legacyAt);assert.equal(s.quest.ready,false);assert.equal(s.save.questStates[id].acceptedAt,accepted);
 await npc();assert.equal(await panel.getByRole('button',{name:'I found what you needed',exact:true}).count(),0);await page.keyboard.press('Escape');
 console.log('PASS physical E on unrelated district bench records its own stable and legacy facts, Sylvia refuses turn-in');
 s=await sit('great-aviary');assert.ok(s.facts[aviary]>accepted);assert.equal(s.facts['rest:1'],s.facts[aviary]);assert.equal(s.facts['rest:5'],legacyAt);assert.equal(s.facts['read:qa-preserved'],true);assert.equal(s.quest.ready,true);
 const newFacts=s.facts;assert.deepEqual(s.save.questFacts,newFacts);assert.equal(s.wallet,30);
 await restart(await state());s=await state();assert.equal(s.owner,owner);assert.equal(s.quest.acceptedAt,accepted);assert.equal(s.quest.region,'great-aviary');assert.equal(s.quest.ready,true);assert.deepEqual(s.facts,newFacts);
 console.log('PASS active exact acceptance and stable/new legacy rest facts survive reload');
 await npc();await click('I found what you needed');
 s=await state();assert.equal(s.wallet,36);assert.equal(s.bag.postcard,initialPostcards+1);assert.equal(s.quest,null);assert.equal(s.completed,true);assert.equal(s.claim.ownerId,owner);assert.equal(s.save.rewardClaims[claim].ownerId,owner);assert.deepEqual(s.save.questFacts,newFacts);
 await npc();assert.equal(await panel.getByRole('button',{name:'I found what you needed',exact:true}).count(),0);assert.equal(errors.length,0);
 console.log('PASS Sylvia actual E/UI turn-in grants $6 and one postcard once; no further reward option');
}finally{if(browser)await browser.close()}
