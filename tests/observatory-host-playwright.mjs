// Staged local browser integration for MG-142. Uses the actual Classic HTML and
// real UI buttons; external feeds are blocked in the fixture. This is not an
// unassisted visit, public-feed test, or a two-device/co-op network test.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve, dirname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 let renderActual=renderVisit;const realRouteTo=routeTo;
 const originalSetItem=Storage.prototype.setItem;let failVisitWrites=false;
 renderVisit=()=>camera.updateMatrixWorld(); // retain the real boot frame; save CPU during assertions
 window.obsTest={
   failWrites(on){failVisitWrites=on;Storage.prototype.setItem=function(key,value){if(failVisitWrites&&key==='after-the-tide-life-v1')throw new DOMException('Fixture storage failure','QuotaExceededError');return originalSetItem.call(this,key,value)};},
   blockRoutes(allowedNames=[]){
     // Freeze ordinary motion while inspecting stage atomicity; simulate
     // temporary route obstruction only, without replacing staging logic.
     lifeTick=()=>{};
     const allowed=people.filter(o=>allowedNames.includes(o.name)).map(o=>[o.g.position.x,o.g.position.z]);
     routeTo=(i,from,to)=>i!==4||allowed.some(pt=>[from,to].some(p=>Math.hypot(p[0]-pt[0],p[1]-pt[1])<.001))?realRouteTo(i,from,to):[];
   },
   unblockRoutes(){routeTo=realRouteTo;},
   routeState(){return people.filter(o=>o.zone===4&&o.role==='Visitor').map(o=>({id:o.identityId,route:o.route.map(p=>p.slice()),routeIndex:o.routeIndex,returnLegs:o.returnLegs,stage:o.observatoryHostGuest?.state||null,routine:o.routine?.state,reservation:o.routine?.reservationId}));},
   savedEnvelope(){return localStorage.getItem('after-the-tide-life-v1');},
   open(){if(!admission)admission={name:'Test Visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};jump(4);eyepiecePanel();},
   // Fixture only: queue idle visitors using their existing patrol routes and
   // release actual routine reservations. Keep ordinary scheduling paused so
   // the real start/guide/restore functions can be tested deterministically.
   prepare(){
     routineTick=()=>{};
     for(const o of people.filter(o=>o.zone===4&&o.role==='Visitor')){
       if(o.npcConversation||o.npcSharedOuting||o.phoneInvitation||o.seated||o.returnLegs||scheduledEventForActor(o)||(o.job&&questStates[o.job.id]&&!completed[o.job.id]))continue;
       if(o.routine){if(o.routine.reservationId)activityReservations.release(o.routine.reservationId,'fixture-idle');o.routine.reservationId='';o.routine.state='waiting';o.routine.target=null;o.routine.until=0;}
       if(!o.route?.length&&o.patrolRoute?.length){const from=[o.g.position.x,o.g.position.z];const to=o.patrolRoute[0];const route=routeTo(4,from,to);if(route.length){o.route=route;o.routeIndex=0;}}
     }
     return people.filter(o=>o.zone===4&&o.role==='Visitor').map(o=>({name:o.name,eligible:observatoryHostGuestAvailable(o,false),visible:o.g.visible,route:o.route?.length,patrol:o.patrolRoute?.length,routine:o.routine?.state,job:!!o.job,conversation:!!o.npcConversation,seated:!!o.seated,returnLegs:o.returnLegs}));
   },
   state(){return {zone,modal:modalKind,savePending:observatorySavePending,shift:observatoryHostSaveRecord(),resuming:!!observatoryHostShift?.resuming,staged:people.filter(o=>o.observatoryHostGuest).length,stats:{...observatoryHostStats},available:people.filter(o=>observatoryHostGuestAvailable(o,false)).length,centered:scopeCentered()?.id,slewing:!!slew,simulationTime,wallTime:performance.now(),slewStart:slew?.t,scopeAz:telescope.rotation.y,scopeEl:-scopePitch.rotation.x,toast:$('toast').textContent};},
   aimRequested(){const o=skyTargets.find(o=>o.id===observatoryHostShift.targetIds[observatoryHostShift.index]);aimScope(o.az,o.el);},
   aimWrong(){const expected=observatoryHostShift.targetIds[observatoryHostShift.index],o=skyTargets.find(t=>t.id!==expected);aimScope(o.az,o.el);return o.id;},
   cameraState(){return {zone,phase:scopeTransition?.phase||null,overlay:!!scopeTransitionCanvas?.isConnected,overlayLabel:scopeTransitionCanvas?.getAttribute('aria-label'),index:starIndex,source:obsScreen.id,expected:stars[starIndex].id,active:active.has(obsScreen),fallback:!!obsScreen.fallback?.isConnected,sourceHidden:obsScreen.frame?.style.visibility==='hidden',audio:feedVolume(obsScreen),sourceURL:obsScreen.url};},
   failFeed(){if(!active.has(obsScreen))openFeed(obsScreen);markFeedUnavailable(obsScreen,'fixture-provider-unavailable');},
   leaveDistrict(){jump(3);},
   unrelated(){panelBase('Unrelated test panel');closePanel(false);},
   guest(on){netRole=on?'guest':'';if(modalKind==='scope')eyepiecePanel();},
   hostVisualToGuest(){
     netRole='host';let snapshot=netWorldSnapshot();
     netRole='guest';observatorySuspendPersonalGuests();netWorldRevision=0;netObservatoryRevision=0;
     netWorldApply(snapshot);
     return {snapshot:snapshot.observatoryGuests,replicas:people.filter(o=>o.networkObservatoryGuest).map(o=>({id:o.identityId,state:o.networkObservatoryGuest.state,controlled:o.networkControlled,target:o.networkTarget})),privateShift:observatoryHostSaveRecord()};
   },
   clearHostVisual(snapshot){
     const bad=netApplyObservatoryGuests({...snapshot,visitors:[{...snapshot.visitors[0],zone:3}]},snapshot.revision+1);
     const stale=netApplyObservatoryGuests(snapshot,snapshot.revision);
     const preserved=people.filter(o=>o.networkObservatoryGuest).length;
     const cleared=netApplyObservatoryGuests({schema:1,revision:snapshot.revision+1,visitors:[]},snapshot.revision+1);
     const remain=people.filter(o=>o.networkObservatoryGuest).length;
     return {bad,stale,preserved,cleared,remain,privateShift:observatoryHostSaveRecord()};
   },
   leaveVisual(){netLeave();eyepiecePanel();},

   render(){renderActual();}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5}); const errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{
 const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;
 if(!url.startsWith(base))return route.abort();
 const directory=base===cdn?three:root,path=resolve(directory,url.slice(base.length).split('?')[0]||'index.html');
 if(!path.startsWith(directory))return route.abort();
 if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});
 return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}});
});
const wait=async()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.obsTest,{},{timeout:150000,polling:200});
const click=name=>page.getByRole('button',{name,exact:true}).click({timeout:60000});
const enter=async()=>{console.log('Arrival DOM',await page.evaluate(()=>({url:location.href,ready:document.readyState,intro:!!document.getElementById('intro'),button:!!document.getElementById('enter'),hidden:document.getElementById('intro')?.hidden,boot:window.RatlawBoot?.status()})));await page.locator('#enter').click({timeout:60000});await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const state=()=>page.evaluate(()=>obsTest.state());
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();console.log('PASS actual game renders startup frame');
 await enter();await page.evaluate(()=>obsTest.open());await page.getByRole('heading',{name:'Meridian eyepiece'}).waitFor();
 console.log('Fixture visitors',await page.evaluate(()=>obsTest.prepare()));console.log('Initial fixture',await state());
 const mode=process.env.RATLAW_OBS_TEST;let priorEnvelope=null;
 if(mode==='save-failure'){priorEnvelope=await page.evaluate(()=>obsTest.savedEnvelope());await page.evaluate(()=>obsTest.failWrites(true));}
 if(mode==='route-interruption'){
   await page.evaluate(()=>obsTest.blockRoutes(['Isaac','Noah']));
   const routeBefore=await page.evaluate(()=>obsTest.routeState()),saveBefore=await page.evaluate(()=>obsTest.savedEnvelope());
   await click('Start a three-visitor host session');
   const rejected=await state();assert.equal(rejected.shift,null);assert.equal(rejected.staged,0);assert.match(rejected.toast,/could not find clear routes/i);
   assert.deepEqual(await page.evaluate(()=>obsTest.routeState()),routeBefore);assert.equal(await page.evaluate(()=>obsTest.savedEnvelope()),saveBefore);
   console.log('PASS failed fresh staging leaves every NPC route and previous save untouched with fewer than three reachable candidates');
   await page.evaluate(()=>obsTest.unblockRoutes());
 }
 await click('Start a three-visitor host session');let s=await state();console.log('Start outcome',s);
 assert.equal(s.shift?.targetIds.length,3);assert.equal(s.staged,3);console.log('PASS visible start button stages three named guests',s.shift.visitorIds);
 if(mode==='route-interruption'){
   await page.evaluate(()=>obsTest.aimRequested());await page.waitForFunction(()=>!obsTest.state().slewing&&obsTest.state().centered===obsTest.state().shift.targetIds[0],{},{timeout:60000});await click('Introduce centered object');
   const saved=(await state()).shift;assert.equal(saved.index,1);
   await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();
   await page.evaluate(()=>{obsTest.blockRoutes();obsTest.open()});
   let after=await state();assert.equal(after.staged,0);assert.deepEqual(after.shift,saved);assert.equal(after.resuming,true);assert.match(await page.locator('#panel').innerText(),/could not find clear routes/i);
   const prior=await page.evaluate(()=>obsTest.routeState());
   await click('Try guest routes again');assert.deepEqual(await page.evaluate(()=>obsTest.routeState()),prior);assert.deepEqual((await state()).shift,saved);
   await page.evaluate(()=>obsTest.unblockRoutes());await click('Try guest routes again');after=await state();assert.equal(after.staged,3);assert.equal(after.resuming,false);assert.deepEqual(after.shift,saved);
   console.log('PASS recovered shift survives blocked retry, then restages the original three visitors with exact progress');
   const totals=after.stats;await click('End host session');assert.equal((await state()).shift,null);assert.deepEqual((await state()).stats,totals);
   await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();assert.equal((await state()).shift,null);assert.deepEqual((await state()).stats,totals);assert.deepEqual(errors,[]);
   console.log('PASS cancelled interrupted shift remains cleared after reload with no phantom completion');
 } else if(mode==='save-failure'){
   assert.equal(s.savePending,true);assert.match(await page.locator('#panel').innerText(),/Progress is not saved/i);
   assert.equal(await page.evaluate(()=>obsTest.savedEnvelope()),priorEnvelope);
   await page.evaluate(()=>obsTest.failWrites(false));await click('Retry saving Observatory progress');
   assert.equal((await state()).savePending,false);assert.notEqual(await page.evaluate(()=>obsTest.savedEnvelope()),priorEnvelope);
   console.log('PASS start storage failure preserves prior envelope and displays retry; recovery persists the new shift');
   for(let i=0;i<3;i++){
     const before=await state();assert.equal(before.shift.index,i);
     await page.evaluate(()=>obsTest.aimRequested());
     await page.waitForFunction(()=>!obsTest.state().slewing&&obsTest.state().centered===obsTest.state().shift.targetIds[obsTest.state().shift.index],{},{timeout:60000});
     const previous=await page.evaluate(()=>obsTest.savedEnvelope());
     await page.evaluate(()=>obsTest.failWrites(true));await click('Introduce centered object');
     const after=await state();assert.equal(after.savePending,true);assert.match(await page.locator('#panel').innerText(),/Progress is not saved/i);assert.match(after.toast,/not saved/i);assert.equal(await page.evaluate(()=>obsTest.savedEnvelope()),previous);
     if(i<2)assert.equal(after.shift.index,i+1);else{assert.equal(after.shift,null);assert.equal(after.stats.shifts,1);assert.equal(after.stats.visitors,3);assert.match(await page.locator('#panel').innerText(),/Session complete for this visit/i);}
     await page.evaluate(()=>obsTest.failWrites(false));await click('Retry saving Observatory progress');assert.equal((await state()).savePending,false);assert.notEqual(await page.evaluate(()=>obsTest.savedEnvelope()),previous);
   }
   console.log('PASS three real guide actions, including completion, report failed persistence without losing prior save; retry succeeds once');
   await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();s=await state();assert.equal(s.shift,null);assert.equal(s.stats.shifts,1);assert.equal(s.stats.visitors,3);
   await page.evaluate(()=>{obsTest.open();obsTest.prepare()});await click('Start a three-visitor host session');const oldSave=await page.evaluate(()=>obsTest.savedEnvelope());
   await page.evaluate(()=>obsTest.failWrites(true));await click('End host session');s=await state();assert.equal(s.shift,null);assert.equal(s.savePending,true);assert.equal(await page.evaluate(()=>obsTest.savedEnvelope()),oldSave);
   await page.evaluate(()=>obsTest.failWrites(false));await click('Retry saving Observatory progress');assert.equal((await state()).savePending,false);assert.notEqual(await page.evaluate(()=>obsTest.savedEnvelope()),oldSave);
   await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();s=await state();assert.equal(s.shift,null);assert.equal(s.stats.shifts,1);assert.equal(s.stats.visitors,3);
   console.log('PASS cancellation failure and recovery preserve completed totals and no active shift after reload');assert.deepEqual(errors,[]);
 } else if(mode==='interruptions'){
   assert.match(await page.locator('#panel').innerText(),/Simulated training sky.*not live footage/i);
   const wrong=await page.evaluate(()=>obsTest.aimWrong());
   await page.waitForFunction(wrong=>!obsTest.state().slewing&&obsTest.state().centered===wrong,wrong,{timeout:60000});
   await click('Introduce centered object');assert.equal((await state()).shift.index,0);assert.match(await page.locator('#panel').innerText(),/different target/i);
   console.log('PASS incorrect centered target does not advance a visitor request');
   const before=await page.evaluate(()=>obsTest.cameraState());
   await click('Next camera →');
   await page.waitForFunction(()=>obsTest.cameraState().phase==='slewing',null,{timeout:10000});
   const moving=await page.evaluate(()=>obsTest.cameraState());assert.equal(moving.index,before.index);assert.match(moving.overlayLabel,/Simulated moving sky/i);assert.equal(moving.audio,0);
   await page.waitForFunction(i=>obsTest.cameraState().index!==i&&!obsTest.state().slewing,before.index,{timeout:60000});
   let feed=await page.evaluate(()=>obsTest.cameraState());assert.equal(feed.source,feed.expected);assert.notEqual(feed.source,before.source);
   await page.evaluate(()=>obsTest.failFeed());
   feed=await page.evaluate(()=>obsTest.cameraState());assert.equal(feed.fallback,true);assert.equal(feed.sourceHidden,true);assert.equal(feed.audio,0);
   await page.waitForFunction(()=>!obsTest.cameraState().phase,null,{timeout:60000});
   assert.equal((await page.evaluate(()=>obsTest.cameraState())).overlay,false);
   console.log('PASS camera sector changes only after slew, honest simulated overlay, local provider-unavailable fallback and silence; no live provider accessed');
   const stats=(await state()).stats;
   await click('Return to observatory');assert.equal((await state()).shift,null);assert.deepEqual((await state()).stats,stats);
   await page.evaluate(()=>obsTest.leaveDistrict());feed=await page.evaluate(()=>obsTest.cameraState());assert.equal(feed.overlay,false);assert.equal(feed.active,false);
   await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();assert.equal((await state()).shift,null);assert.deepEqual((await state()).stats,stats);
   console.log('PASS explicit scope close cancels unfinished shift, district departure clears feed/overlay, reload preserves cancellation and stats');assert.deepEqual(errors,[]);
 } else {
 await page.evaluate(()=>obsTest.aimRequested());await page.waitForFunction(()=>!obsTest.state().slewing&&obsTest.state().centered===obsTest.state().shift.targetIds[0]);await click('Introduce centered object');s=await state();assert.equal(s.shift.index,1);console.log('PASS centered training sky target credit and progress');
 const saved=s.shift;await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();s=await state();assert.deepEqual(s.shift,saved);assert.equal(s.resuming,true);
 await page.evaluate(()=>obsTest.unrelated());assert.deepEqual((await state()).shift,saved);console.log('PASS personal saved shift survives unrelated panel close');
 await page.evaluate(()=>obsTest.guest(true));await page.evaluate(()=>obsTest.open());assert.match(await page.locator('#panel').innerText(),/host manages visitor shifts/i);assert.equal(await page.getByRole('button',{name:'Introduce centered object',exact:true}).count(),0);assert.equal((await state()).staged,0);assert.deepEqual((await state()).shift,saved);
 await click('Return to observatory');assert.deepEqual((await state()).shift,saved);console.log('PASS guest-role fixture neither restages nor clears private shift');
 await page.evaluate(()=>{obsTest.guest(false);obsTest.open()});s=await state();assert.equal(s.staged,3);assert.deepEqual(s.shift,saved);console.log('PASS solo resume restages saved visitors');
 const visual=await page.evaluate(()=>obsTest.hostVisualToGuest());
 assert.equal(visual.snapshot.visitors.length,3);assert.equal(visual.replicas.length,3);
 assert.deepEqual(visual.privateShift,saved);
 for(const row of visual.snapshot.visitors){const replica=visual.replicas.find(x=>x.id===row.actorId);assert.ok(replica?.controlled);assert.equal(replica.target.x,row.x);assert.equal(replica.target.z,row.z);}
 assert.ok(!JSON.stringify(visual.snapshot).includes('targetIds'));
 let clear=await page.evaluate(snapshot=>obsTest.clearHostVisual(snapshot),visual.snapshot);
 assert.deepEqual([clear.bad,clear.stale,clear.preserved,clear.cleared,clear.remain],[false,false,3,true,0]);assert.deepEqual(clear.privateShift,saved);
 console.log('PASS real world snapshot receiver shows host NPC visuals only, stale/malformed updates rejected and clear releases visuals; private progress preserved');
 await page.evaluate(()=>obsTest.leaveVisual());assert.deepEqual((await state()).shift,saved);
 // Resume at the second request and complete the actual remaining two UI actions.
 for(let i=1;i<3;i++){
   const before=await state();assert.equal(before.shift.index,i);
   await page.evaluate(()=>obsTest.aimRequested());console.log('Aim request',i,await state());
   await page.waitForFunction(()=>!obsTest.state().slewing&&obsTest.state().centered===obsTest.state().shift.targetIds[obsTest.state().shift.index],{},{timeout:60000}).catch(async e=>{console.error('Aim timeout state',await state());throw e;});
   await click('Introduce centered object');s=await state();
   if(i===1)assert.equal(s.shift.index,2);
 }
 assert.equal(s.shift,null);assert.equal(s.stats.shifts,1);assert.equal(s.stats.visitors,3);
 console.log('PASS all three distinct visitor requests complete through the real game UI; exact stats increment once',s.stats);
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();
 s=await state();assert.equal(s.shift,null);assert.equal(s.stats.shifts,1);assert.equal(s.stats.visitors,3);
 console.log('PASS completed session stats and absence of active shift survive reload');
 await page.evaluate(()=>{obsTest.open();obsTest.prepare()});await click('Start a three-visitor host session');
 s=await state();assert.equal(s.staged,3);await click('End host session');s=await state();
 assert.equal(s.shift,null);assert.equal(s.stats.shifts,1);assert.equal(s.stats.visitors,3);
 console.log('PASS cancel clears a new session without changing completed totals');assert.deepEqual(errors,[]);
 }
} finally {await browser.close()}
