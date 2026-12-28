// Actual scene and real visitor controls; the private fixture only places a
// visitor at an audited walkable approach and observes the existing runtime.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 window.transitQA={
  approach(index,far=false){
   if(!admission)admission={name:'Transit rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};
   started=true;arrivalSequence=null;closePanel();keys.clear();third=0;camMode=-1;jumpHeight=jumpVelocity=0;
   const s=aeroTransit.stops[index],dir=Math.sign(s.accessibleExit[0]-s.dock[0]);zone=s.zone;skyState(zone);
   [x,z]=far?[s.accessibleExit[0]+dir*2.2,s.accessibleExit[2]]:[s.accessibleExit[0],s.accessibleExit[2]];
   if(!playerWalkable(x,z))throw Error('Unsafe actual approach');
   pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(s.dock[0]-x,s.dock[2]-z);pitch=Math.atan2(s.dock[1]+1.35-playerGroundHeight(x,z)-1.78,Math.hypot(s.dock[0]-x,s.dock[2]-z));cameraUpdate();
   renderVisit=()=>camera.updateMatrixWorld();return this.state();
  },
  state(){return {pose:[x,z,yaw,pitch,zone],wallet,minute:journey.minute,time:calendarTotal(),claims:JSON.stringify(rewardClaims),target:interactionTarget()?.kind,active:aeroTransit?.active,ride:!!aeroTransitRide,panel:$('panel').hidden,visible:aeroTransitVisuals.map(v=>v.cabin.visible),cabin:aeroTransitVisuals.map(v=>v.cabin.position.toArray()),camera:camera.position.toArray(),stops:aeroTransit.stops.map(s=>s.accessibleExit),safe:playerWalkable(x,z)}},
  capture(){renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png')},
  save(){if(!saveLife())throw Error("Save rejected");return JSON.parse(localStorage.getItem("after-the-tide-life-v1"))},
  saved(){return JSON.parse(localStorage.getItem("after-the-tide-life-v1"))},
 };
};
const touch=!!process.env.RATLAW_TRANSIT_TOUCH;
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1024,height:720},hasTouch:touch,deviceScaleFactor:.5}),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){const source=readFileSync(path,'utf8'),needle='initPhysical();buildGeography();';assert.equal(source.split(needle).length,2);return route.fulfill({contentType:'text/html',body:source.replace(needle,()=>`initPhysical();\n(${fixture.toString()})();\nbuildGeography();`)})}return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>transitQA.state());
const board=async()=>{if(touch){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e');await page.locator('#aero-transit-hud').waitFor({timeout:30000})};
const leave=async(cancel=false)=>{if(touch)await page.getByRole('button',{name:cancel?'Cancel ride · Esc':'Leave at landing · E',exact:true}).tap();else await page.keyboard.press(cancel?'Escape':'e');await page.locator('#aero-transit-hud').waitFor({state:'hidden',timeout:30000})};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.transitQA,{},{timeout:150000,polling:200});if(touch){await page.locator('#enter').tap({timeout:30000});assert.equal(await page.locator('#intro').evaluate(e=>e.hidden),true)}else if(process.env.RATLAW_ECONOMY_QA){await page.locator('#enter').click({timeout:30000});assert.equal(await page.locator('#intro').evaluate(e=>e.hidden),true)}if(process.env.RATLAW_ECONOMY_QA){await page.evaluate(()=>transitQA.approach(0,true));await page.locator('#hud:not(.arriving)').waitFor({timeout:30000});const click=async id=>touch?await page.locator(id).tap({timeout:30000}):await page.locator(id).click({timeout:30000});if(!await page.locator('#detail').isVisible())await click('#more');await click('#detail');assert.match(await page.locator('#detail').textContent(),/Economy/)}
 let far=await page.evaluate(()=>transitQA.approach(0,true));assert.notEqual(far.target,'aeroTransitBoard');await page.keyboard.press('e');assert.equal((await state()).ride,false);
 const entry=await page.evaluate(()=>transitQA.approach(0));console.log('Boarding approach',entry);assert.equal(entry.target,'aeroTransitBoard');assert.ok(entry.safe);await board();
 const initial=await state();assert.equal(initial.ride,true);assert.deepEqual(initial.pose,entry.pose);assert.deepEqual(initial.visible,[true,false]);assert.equal(initial.panel,true);
 await page.keyboard.press('i');assert.equal((await state()).panel,true);await page.keyboard.press('e');assert.equal((await state()).ride,true);
 await page.waitForFunction(previous=>{const now=transitQA.state();return now.active?.elapsed>1&&now.camera.some((value,i)=>Math.abs(value-previous[i])>0.0001)},initial.camera,{timeout:120000,polling:200});const moved=await state();assert.deepEqual(moved.pose,initial.pose);assert.equal(moved.time,initial.time);assert.equal(moved.wallet,initial.wallet);assert.equal(moved.claims,initial.claims);assert.notDeepEqual(moved.camera,initial.camera);
 if(process.env.RATLAW_TRANSIT_SCREENSHOT){const png=await page.evaluate(()=>transitQA.capture());writeFileSync(process.env.RATLAW_TRANSIT_SCREENSHOT,Buffer.from(png.split(',')[1],'base64'))}
 await page.waitForFunction(()=>transitQA.state().active?.phase==='arrived',{},{timeout:240000,polling:250});const docked=await state();assert.deepEqual(docked.pose,initial.pose);assert.equal(docked.time,initial.time);await leave();const landed=await state();assert.deepEqual(landed.pose.slice(0,2),[initial.stops[1][0],initial.stops[1][2]]);assert.ok(landed.safe);assert.deepEqual(landed.visible,[true,true]);assert.equal(landed.wallet,initial.wallet);assert.equal(landed.claims,initial.claims);
 assert.equal(landed.target,'aeroTransitBoard');await board();const reverse=await state();assert.deepEqual(reverse.visible,[false,true]);assert.equal(reverse.active.route,'aero.bubble.transit.return');await leave(true);const cancelled=await state();assert.deepEqual(cancelled.pose.slice(0,2),[initial.stops[1][0],initial.stops[1][2]]);assert.deepEqual(cancelled.visible,[true,true]);assert.equal(cancelled.wallet,initial.wallet);assert.equal(cancelled.claims,initial.claims);const saved=await page.evaluate(()=>transitQA.save());assert.equal(saved.data.wallet,initial.wallet);assert.deepEqual(saved.data.rewardClaims,JSON.parse(initial.claims));await board();assert.equal((await state()).ride,true);const ridingSave=await page.evaluate(()=>transitQA.save());assert.equal(ridingSave.data.wallet,saved.data.wallet);assert.deepEqual(ridingSave.owner,saved.owner);assert.deepEqual(ridingSave.data.rewardClaims,saved.data.rewardClaims);assert.equal(Object.keys(ridingSave.data).some(k=>/aeroTransit|bubbleTransit/i.test(k)),false);await page.reload({waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.transitQA,{},{timeout:150000,polling:200});const cold=await state(),coldSaved=await page.evaluate(()=>transitQA.saved());assert.equal(cold.ride,false);assert.equal(cold.active,null);assert.equal(cold.wallet,saved.data.wallet);assert.deepEqual(coldSaved.owner,saved.owner);assert.deepEqual(coldSaved.data.rewardClaims,saved.data.rewardClaims);assert.equal(errors.length,0,JSON.stringify(errors));console.log('PASS actual E/touch boarding, moving camera/cabin, frozen visitor state, early exit blocked, landed at audited stop, reverse cancellation, cold save/reload while riding, no added reward',cold);
}finally{await browser.close()}
