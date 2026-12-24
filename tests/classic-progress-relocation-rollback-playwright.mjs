// Real Classic -> test-only relocated and appended district -> Classic rollback.
// Real E/UI, actual save bytes and separate cold browser processes; no personal
// user save, public network/provider, or production geography mutation.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',key='after-the-tide-life-v1';
const historic='stamp-0-0',target='stamp-0-2',quest='social-0-2',newStamp='stamp-fixture-rollback-court',newQuest='social-fixture-rollback-garden-discovery',pendingQuest='social-fixture-rollback-garden-research',quizId='quiz-fixture-rollback-garden';
const fixture=()=>{
 const id='fixture-rollback-garden',relocated=new URLSearchParams(location.search).has('relocated');
 const original=(id)=>amenities.find(a=>a.id===id);
 if(relocated){
  const i=zones.length,v={id,a:874,b:944,w:31,y:15,theme:'garden',name:'Rehearsal garden',budget:1,population:{routines:true,schedule:true,groundskeeper:{name:'Sage',seed:1850},socialQuests:[{type:'stamp',id:'discovery',name:'Ivy',seed:1852,targetStampId:'fixture-rollback-court'},{type:'quiz',id:'research',name:'Rin',seed:1853}]}};
  zones.push(v);const p=new THREE.Group();scene.add(p);groups.push(p);courtPlans[i]=[{center:910,name:'Fixture court'}];
  rectangle(p,mats.grass,0,v.y,909,62,70);rectangle(p,mats.path,0,v.y+.025,909,10,70);
  rampPathBetween(p,[0,854],[0,v.a],10);
  worldGraph.registerRegion({id:v.id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:v.y}});
  worldGraph.registerLink({id:'fixture.prom.'+id,from:'celestial-observatory',to:id,kind:'ramp-path',accessibility:'unverified',points:[[0,854,25],[0,v.a,15]]});
  box(p,mats.rock[1],0,v.y+.65,886,12,1.3,1.5);collide(i,0,886,12,1.5);
  // Move the actual corresponding Classic stamp scene groups, not just IDs.
  for(const [stamp,xx,zz] of [['stamp-0-0',-8,909],['stamp-0-2',8,920]]){
   const a=original(stamp),parent=groups[a.zone];
   const g=parent.children.find(o=>o.isGroup&&Math.abs(o.position.x-a.x)<1e-6&&Math.abs(o.position.z-a.z)<1e-6);
   if(!g)throw Error('Original authored stamp geometry missing: '+stamp);
   p.add(g);g.position.set(xx,v.y,zz);g.updateWorldMatrix(true,true);
   Object.assign(a,{zone:i,x:xx,z:zz});
  }
  const g=group(p,7,v.y,931,Math.PI);box(g,mats.wood,0,.6,0,.25,1.2,.25);sign(g,0,1.65,0,0,'Fixture stamp','Discovery trail',2.25,.67);
  const stampKey='fixture-rollback-court';amenities.push({kind:'stamp',zone:i,x:7,z:931,name:'Fixture stamp',stampKey,id:stampSaveId(stampKey),fact:'Authored rehearsal stamp'});
  const qg=group(p,-8,v.y,932,Math.PI);box(qg,mats.wood,0,.6,0,.25,1.2,.25);sign(qg,0,1.65,0,0,'Fixture research','Garden question',2.25,.67);
  amenities.push({kind:'mini',zone:i,x:-8,z:932,name:'Fixture research',id:'quiz-fixture-rollback-garden',question:['Which animal has a trunk?','Elephant','Otter','Duck',0],reward:'badge'});
  buildSocialQuests([i]);initQuestPatrols();restoreQuests();
 }
 function approach(o){
  if(!o)throw Error('Missing interaction target');
  const p=pointOf(o),height=o.kind==='person'?p.y+1.35:zones[o.zone].y+1.15;
  for(const d of [2,2.6,3.2,3.8])for(let i=0;i<16;i++){
   const a=i*Math.PI/8,q=[p.x+d*Math.cos(a),p.z+d*Math.sin(a)];
   if(!valid(...q)||position(q[1],q[0]).i!==o.zone)continue;
   [x,z]=q;zone=o.zone;third=0;camMode=-1;pxLast=x;pzLast=z;footX=x;footZ=z;
   yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(height-(position(z,x).y+1.78),Math.hypot(p.x-x,p.z-z));skyState(zone);cameraUpdate();
   const t=interactionTarget();if(t===o||t?.service===o)return {kind:t.kind,name:t.name,region:zones[zone].id,point:[x,z]};
  }
  throw Error('Unable to stage real E targeting for '+o.name);
 }
 window.rollbackTest={
  ready(){renderVisit=()=>camera.updateMatrixWorld()},
  target(id){return approach(original(id)||people.find(o=>o.job?.id===id))},
  state(){
   const saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');
   const q=questStates['social-0-2'],f=questStates['social-fixture-rollback-garden-discovery'],pending=questStates['social-fixture-rollback-garden-research'];
   const info=id=>{let o=original(id);return o?{id:o.id,key:o.stampKey,region:zones[o.zone].id,point:[o.x,o.z]}:null};
   const job=id=>{let o=people.find(o=>o.job?.id===id);return o?{owner:o.identityId,target:o.job.targetId}:null};
   return {owner:playerOwnership.id,wallet,bag:{...bag},completed:{...completed},claims:{...rewardClaims},saved,oldQuest:q?{acceptedAt:q.acceptedAt,ready:questReady(q),owner:q.owner.identityId}:null,futureQuest:f?{acceptedAt:f.acceptedAt,ready:questReady(f)}:null,oldJob:job('social-0-2'),futureJob:job('social-fixture-rollback-garden-discovery'),pendingJob:job('social-fixture-rollback-garden-research'),pending:pending?{acceptedAt:pending.acceptedAt,pinned:pending.pinned,ready:questReady(pending),owner:pending.owner.identityId}:null,serializedPending:serialQuests()['social-fixture-rollback-garden-research']??null,questHud:document.getElementById('questHUD').textContent,mapHasFuture:mapEntries.some(o=>o.regionId==='fixture-rollback-garden'),historic:info('stamp-0-0'),target:info('stamp-0-2'),newStamp:info('stamp-fixture-rollback-court'),count:zones.length,graph:worldGraph.validate().valid,journal:journalPages().find(p=>p[0]==='Discovery trail')?.[1]?.[0]};
  },
  route(){return {blocked:!valid(0,886),route:routeTo(5,[0,881],[0,892]),elevation:position(910,0).y}}
 };
};
let browser,page,panel;
const errors=[];
const options={executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']};
async function boot(relocated,storage){
 browser=await chromium.launch(options);const context=await browser.newContext({viewport:{width:1024,height:720},deviceScaleFactor:.5,...(storage?{storageState:storage}:{})});
 page=await context.newPage();panel=page.locator('#panel');page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){
 const source=readFileSync(path,'utf8'),needle='restoreQuests();buildLivingWorld();';assert.equal(source.split(needle).length,2);
 return route.fulfill({contentType:'text/html',body:source.replace(needle,()=> 'restoreQuests();\n('+fixture.toString()+')();\nbuildLivingWorld();')});
 }return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
 if(!storage){
  // Historical flat-format save (synthetic), with admission and unrelated progress.
  await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')localStorage.setItem(k,JSON.stringify({wallet:30,bag:{},completed:{},questFacts:{'rest:1':1000},admission:{name:'QA rollback',legacy:false,complimentary:false,issued:'2026-01-01T00:00:00Z'}}))},key);
 }else{
  await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.rollbackBootRaw=localStorage.getItem(k)},key);
 }
 await page.goto(origin+(relocated?'?relocated=1':''),{waitUntil:'commit',timeout:150000});
 await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.rollbackTest,{},{timeout:150000,polling:200});
 if(storage){const raw=storage.origins.find(o=>o.origin===new URL(origin).origin).localStorage.find(x=>x.name===key).value;assert.equal(await page.evaluate(()=>window.rollbackBootRaw),raw)}
 await page.evaluate(()=>{rollbackTest.ready();const b=document.getElementById('enter');if(!b||b.disabled||!b.getClientRects().length)throw Error('Entry unavailable');b.click()});
 return state();
}
const state=()=>page.evaluate(()=>rollbackTest.state());
const click=async(name)=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const interact=async(id)=>{console.log('Physical approach',id,await page.evaluate(id=>rollbackTest.target(id),id));await page.keyboard.press('e');await panel.waitFor({state:'visible',timeout:45000})};
const collect=async id=>{await interact(id);await click('Collect stamp · earn $2')};
const already=async id=>{await interact(id);assert.equal(await panel.getByRole('button',{name:'Collect stamp · earn $2',exact:true}).count(),0);assert.match(await panel.textContent(),/Already collected/);await page.keyboard.press('Escape')};
async function transfer(){
 const storage=await page.context().storageState();const raw=storage.origins.find(o=>o.origin===new URL(origin).origin).localStorage.find(x=>x.name===key).value;
 assert.ok(raw);let record=JSON.parse(raw);assert.ok(record.owner.id&&record.data);
 await browser.close();browser=null;return {storage,record};
}
try{
 let s=await boot(false);assert.equal(s.count,5);assert.equal(s.historic.region,'wildlands');assert.equal(s.target.region,'wildlands');assert.equal(s.wallet,30);assert.equal(s.graph,true);
 await collect(historic);await interact(quest);await click('I’d be happy to help');
 s=await state();assert.equal(s.wallet,32);assert.equal(s.oldQuest.ready,false);assert.equal(s.oldJob.target,target);assert.equal(s.claims['stamp.'+historic+'.reward'].ownerId,s.owner);
 const acceptedAt=s.oldQuest.acceptedAt,owner=s.owner,oldJob=s.oldJob,originalPoints=[s.historic.point,s.target.point];
 const classic=await transfer();assert.equal(classic.record.data.questStates[quest].acceptedAt,acceptedAt);assert.equal(classic.record.data.questFacts['rest:1'],1000);
 console.log('PASS actual Classic legacy migration, paid stamp and Hugo active request captured');
 s=await boot(true,classic.storage);assert.equal(s.count,6);assert.equal(s.graph,true);assert.equal(s.owner,owner);assert.equal(s.wallet,32);assert.deepEqual(s.oldJob,oldJob);assert.equal(s.oldQuest.acceptedAt,acceptedAt);assert.equal(s.oldQuest.ready,false);
 assert.equal(s.historic.region,'fixture-rollback-garden');assert.equal(s.target.region,'fixture-rollback-garden');assert.notDeepEqual([s.historic.point,s.target.point],originalPoints);assert.equal(s.futureJob.target,newStamp);assert.equal(s.newStamp.region,'fixture-rollback-garden');
 const route=await page.evaluate(()=>rollbackTest.route());assert.ok(route.blocked&&route.route.some(p=>Math.abs(p[0])>6.3));assert.equal(route.elevation,15);
 await already(historic);assert.equal((await state()).wallet,32);
 await interact(newQuest);await click('I’d be happy to help');await collect(target);
 s=await state();assert.equal(s.oldQuest.ready,true);assert.equal(s.futureQuest.ready,false);assert.equal(s.wallet,34);
 await interact(quest);await click('I found what you needed');await collect(newStamp);
 s=await state();assert.equal(s.futureQuest.ready,true);await interact(newQuest);await click('I found what you needed');
 s=await state();assert.equal(s.wallet,52);assert.equal(s.completed[quest],true);assert.equal(s.completed[newQuest],true);assert.equal(s.oldQuest,null);assert.equal(s.futureQuest,null);
 // A separate real, unfinished future quest remains active when its entire
 // district disappears. Its target activity is deliberately not performed.
 await interact(pendingQuest);
 if(await panel.getByRole('button',{name:'Is anything on your mind?',exact:true}).count())await click('Is anything on your mind?');
 await click('I’d be happy to help');
 s=await state();assert.equal(s.wallet,52);assert.equal(s.pending.ready,false);assert.equal(s.pendingJob.target,quizId);assert.ok(s.pending.pinned);
 assert.equal(s.claims['quest.'+pendingQuest+'.reward'],undefined);assert.equal(s.claims['activity.'+quizId+'.reward'],undefined);
 const pending=s.pending,pendingJob=s.pendingJob;
 const migrated=await transfer(),claims=migrated.record.data.rewardClaims,completed=migrated.record.data.completed;
 assert.deepEqual(claims['stamp.'+historic+'.reward'],classic.record.data.rewardClaims['stamp.'+historic+'.reward']);assert.equal(Object.keys(claims).length,5);const dormant=migrated.record.data.questStates[pendingQuest];assert.equal(dormant.acceptedAt,pending.acceptedAt);assert.equal(dormant.pinned,pending.pinned);
 console.log('PASS relocated Classic stamp refuses duplicate, moved Hugo target and explicitly authored sixth quest independently complete, exact save captured');
 s=await boot(false,migrated.storage);assert.equal(s.count,5);assert.equal(s.owner,owner);assert.equal(s.wallet,52);assert.deepEqual([s.historic.point,s.target.point],originalPoints);assert.equal(s.newStamp,null);assert.equal(s.futureJob,null);assert.equal(s.pendingJob,null);assert.equal(s.pending,null);assert.equal(s.mapHasFuture,false);assert.doesNotMatch(s.questHud,/Rin|Fixture research/);
 assert.deepEqual(s.completed,completed);assert.deepEqual(s.claims,claims);assert.equal(s.oldQuest,null);
 await already(historic);await already(target);await interact(quest);assert.equal(await panel.getByRole('button',{name:'I found what you needed',exact:true}).count(),0);
 s=await state();assert.equal(s.wallet,52);assert.deepEqual(s.claims,claims);assert.deepEqual(s.completed,completed);
 // Talking to the completed Hugo above invokes normal saveLife: do not let a
 // temporarily absent actor/target cause silent loss of unfinished progress.
 assert.deepEqual(s.serializedPending,dormant);assert.deepEqual(s.saved.data.questStates[pendingQuest],dormant);await page.keyboard.press('Escape');
 await page.keyboard.press('j');await click('Manage quests');
 assert.doesNotMatch(await panel.textContent(),/Rin|Fixture research|Rehearsal garden/);
 await page.keyboard.press('Escape');
 console.log('PASS actual Classic rollback retains historic and future completion/claim IDs, exact wallet and no new payouts; dormant unfinished quest is saved but not offered in HUD, map or journal');
 const rollback=await transfer();assert.deepEqual(rollback.record.data.questStates[pendingQuest],dormant);
 s=await boot(true,rollback.storage);assert.equal(s.owner,owner);assert.equal(s.wallet,52);assert.deepEqual(s.pendingJob,pendingJob);assert.deepEqual(s.pending,pending);assert.equal(s.claims['quest.'+pendingQuest+'.reward'],undefined);
 await interact(pendingQuest);assert.equal(await panel.getByRole('button',{name:'I found what you needed',exact:true}).count(),0);await page.keyboard.press('Escape');
 await interact(quizId);await click('Elephant');
 s=await state();assert.equal(s.wallet,56);assert.equal(s.pending.ready,true);assert.equal(s.pending.acceptedAt,pending.acceptedAt);assert.equal(s.claims['quest.'+pendingQuest+'.reward'],undefined);
 await interact(pendingQuest);await click('I found what you needed');
 s=await state();assert.equal(s.wallet,66);assert.equal(s.pending,null);assert.equal(s.completed[pendingQuest],true);assert.equal(s.claims['quest.'+pendingQuest+'.reward'].ownerId,owner);assert.equal(Object.keys(s.claims).length,7);
 await interact(pendingQuest);assert.equal(await panel.getByRole('button',{name:'I found what you needed',exact:true}).count(),0);
 assert.equal((await state()).wallet,66);assert.equal(errors.length,0);
 console.log('PASS re-expansion restores exact unfinished acceptance; real E/UI quiz plus turn-in grants new reward once, never during unavailable Classic rollback');
}finally{if(browser)await browser.close()}
