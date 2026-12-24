// Classic Opal secret quest in the real game: E targeting/UI acceptance, real
// discovery panel callback, exact save/reload and payout. Synthetic old save, not a
// player's personal save. No external feeds or public multiplayer.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=process.env.RATLAW_QA_SOURCE?resolve(process.env.RATLAW_QA_SOURCE)+sep:fileURLToPath(new URL('../',import.meta.url));
const three=dirname(dirname(require.resolve('three')))+sep,origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const key='after-the-tide-life-v1',id='social-3-2',claim='quest.'+id+'.reward';
const legacyDiscoveries={'letter-3':{name:'A folded garden letter',zone:3,time:'Earlier visit',kind:'letter',reward:'guide'},'unknown-old':{name:'Unattributed historic record',zone:5,kind:'easter egg'}};
const legacy={wallet:30,bag:{},completed:{},worldDiscoveries:legacyDiscoveries,admission:{name:'QA secret visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}};
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const opal=()=>people.find(o=>o.job?.id==='social-3-2');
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
 window.secretQuestTest={
  state(){const o=opal(),q=questStates[o.job.id],saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');
   return {owner:playerOwnership.id,wallet,bag:{...bag},discoveries:{...worldDiscoveries},job:{id:o.job.id,npcId:o.identityId,region:o.job.targetRegionId,pay:o.job.pay,reward:o.job.reward},quest:q?{acceptedAt:q.acceptedAt,baseline:q.discoveryCount,ready:questReady(q),region:q.targetRegionId}:null,completed:!!completed[o.job.id],claim:rewardClaims['quest.'+o.job.id+'.reward']||null,save:saved?.data||saved};},
  npc(){const a=approach(opal());if(!a)throw Error('Unable to target Opal');return a},
  duck(id){const o=worldSecrets.find(a=>a.id===id);if(!o)throw Error('Missing existing authored duck: '+id);discoverSecret(o)}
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
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.secretQuestTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>secretQuestTest.state());
const click=async name=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const heading=()=>panel.getByRole('heading',{name:'Opal',exact:true}).waitFor({timeout:45000});
const enter=async()=>{assert.equal(await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled||!b.getClientRects().length)throw Error('Entry unavailable');b.click();return document.getElementById('intro').hidden}),true)};
const npc=async()=>{console.log('Physical approach',await page.evaluate(()=>secretQuestTest.npc()));await page.keyboard.press('e');await heading()};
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
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.secretQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.secretQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
try{
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-secret-qa-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-secret-qa-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();
 let s=await state();assert.deepEqual(s.discoveries,legacyDiscoveries);
 assert.deepEqual(s.job,{id,npcId:'npc.hidden-kingdom.130.opal',region:'hidden-kingdom',pay:7,reward:'pin'});
 const owner=s.owner;
 await npc();await click('I’d be happy to help');
 s=await state();assert.equal(s.quest.baseline,1);assert.equal(s.quest.region,'hidden-kingdom');assert.equal(s.quest.ready,false);
 const accepted=s.quest.acceptedAt;assert.equal(s.save.questStates[id].discoveryCount,1);
 await page.evaluate(()=>secretQuestTest.duck('duck-0'));
 s=await state();assert.equal(s.discoveries['duck-0'].regionId,'wildlands');assert.equal(s.discoveries['duck-0'].zone,0);assert.equal(s.quest.ready,false);assert.equal(s.bag.pin,1);assert.equal(s.wallet,30);
 await click('Back to exploring');
 await page.evaluate(()=>secretQuestTest.duck('duck-3'));
 s=await state();assert.equal(s.discoveries['duck-3'].regionId,'hidden-kingdom');assert.equal(s.discoveries['duck-3'].zone,3);assert.equal(s.quest.ready,true);assert.equal(s.bag.pin,2);assert.equal(s.wallet,30);assert.deepEqual(s.discoveries['letter-3'],legacyDiscoveries['letter-3']);assert.equal(s.save.rewardClaims['discovery.duck-3.reward'].ownerId,owner);
 await click('Back to exploring');
 await page.evaluate(()=>secretQuestTest.duck('duck-3'));
 assert.equal((await state()).bag.pin,2);await click('Back to exploring');
 console.log('PASS actual secret collection callbacks: unrelated find does not count; hidden find credited exactly once with stable and Classic IDs');
 const findings=(await state()).discoveries;await restart(await state());s=await state();assert.equal(s.owner,owner);assert.equal(s.quest.acceptedAt,accepted);assert.equal(s.quest.baseline,1);assert.equal(s.quest.ready,true);assert.deepEqual(s.discoveries,findings);
 console.log('PASS active Opal quest, exact original baseline and discovery records survive cold reload');
 await npc();await click('I found what you needed');
 s=await state();assert.equal(s.wallet,37);assert.equal(s.bag.pin,3);assert.equal(s.quest,null);assert.equal(s.completed,true);assert.equal(s.claim.ownerId,owner);assert.equal(s.save.rewardClaims[claim].ownerId,owner);assert.deepEqual(s.discoveries,findings);
 await npc();assert.equal(await panel.getByRole('button',{name:'I found what you needed',exact:true}).count(),0);assert.equal(errors.length,0);
 console.log('PASS Opal actual E/UI turn-in grants $7 and one pin once; no repeat reward');
}finally{if(browser)await browser.close()}
