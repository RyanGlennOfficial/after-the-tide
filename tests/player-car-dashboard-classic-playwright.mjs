// Actual parked personal-car left-window dashboard target, in-world preview geometry, cancellation,
// durable placement/rollback, solo guard and cold reload. Synthetic visit only, not a
// player's personal save. No external feeds or public multiplayer.
import assert from 'node:assert/strict';
import {createPlayerCar,planCarHoodPlacement} from '../player-car-state.js';
import {createOwnershipRef} from '../identity-contract.js';
import {encodeSaveRecord} from '../save-contract.js';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=process.env.RATLAW_QA_SOURCE?resolve(process.env.RATLAW_QA_SOURCE)+sep:fileURLToPath(new URL('../',import.meta.url));
const three=dirname(dirname(require.resolve('three')))+sep,origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const key='after-the-tide-life-v1';
const testOwner=createOwnershipRef('player.dashboard-qa','personal'),oldCar=createPlayerCar(testOwner.id),oldHood=planCarHoodPlacement(oldCar,testOwner.id,'part.vehicle.hood.brass-leaf',{solo:true,carId:oldCar.id});delete oldHood.dashboardKeepsake;
const legacy=JSON.parse(encodeSaveRecord({wallet:30,bag:{cap:1},completed:{},playerCar:oldHood,admission:{name:'QA dashboard visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}},{owner:testOwner}));
const acorn='part.vehicle.dashboard.acorn',map='part.vehicle.dashboard.folded-map';
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const front=()=>arrivalCar.localToWorld(new THREE.Vector3(-1.06,1.18,.50));
 function approach(){
  arrivalCar.updateWorldMatrix(true,false);const p=front(),district=0;
  const height=p.y;
  for(const d of [1.4,2,2.6,3.2])for(let i=0;i<16;i++){
   const a=i*Math.PI/8, q=[p.x+d*Math.cos(a),p.z+d*Math.sin(a)];
   if(!valid(...q)||position(q[1],q[0]).i!==district)continue;
   [x,z]=q;zone=district;third=0;camMode=-1;pxLast=x;pzLast=z;footX=x;footZ=z;
   yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(height-(position(z,x).y+1.78),Math.hypot(p.x-x,p.z-z));cameraUpdate();
   const t=interactionTarget();
   if(t?.kind==='carDashboard')return {kind:t.kind,name:t.name,district:zones[district].id,position:[x,z]};
  }
  return null;
 }
 window.dashboardTest={
  state(){const saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');let meshes=arrivalCar.children.filter(c=>c.name==='player-car-dashboard-keepsake');let model=meshes[0],bounds=null,rayVisible=false;if(model){scene.updateMatrixWorld(true);camera.updateMatrixWorld();let box=new THREE.Box3().setFromObject(model),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());bounds={size:size.toArray(),min:box.min.toArray(),max:box.max.toArray()};let dir=center.clone().sub(camera.position),ray=new THREE.Raycaster(camera.position,dir.clone().normalize(),0,dir.length()+.1);let hit=ray.intersectObject(arrivalCar,true).find(h=>!(h.object.material?.transparent&&h.object.material?.opacity<.5))?.object;while(hit&&hit!==model)hit=hit.parent;rayVisible=hit===model}return {oldHoodMeshes:arrivalCar.children.filter(c=>c.name==='player-car-hood-ornament').length,oldHoodPart:arrivalCar.children.find(c=>c.name==='player-car-hood-ornament')?.userData.partId,owner:playerOwnership.id,wallet,bag:{...bag},car:playerCarState,models:meshes.length,visiblePart:model?.userData.partId??null,slot:model?.userData.slotId??null,preview:carDashboardPreview??null,bounds,rayVisible,carPos:arrivalCar.position.toArray(),colliders:colliders.filter(c=>c.arrivalCar).length,save:saved?.data||saved}},
  approach(){const a=approach();if(!a)throw Error('Unable to physically target left window');return a},
  privacy(){const old=netRole;netRole='guest';const available=carDashboardAvailable(),target=interactionTarget()?.kind||null;netRole=old;return {available,target}},
  failNextSave(){const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='after-the-tide-life-v1'){Storage.prototype.setItem=original;throw Error('QA write failure')}return original.call(this,k,v)}}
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
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.dashboardTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>dashboardTest.state());
const click=async name=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const enter=async()=>{await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled)throw Error('Actual entry handler unavailable');b.click()});await page.keyboard.press('Escape');await page.waitForFunction(()=>document.getElementById('intro')?.hidden===true,{},{timeout:40000});await page.waitForFunction(()=>dashboardTest.state().colliders===1,{},{timeout:30000})};
// Cold process, exact browser storage snapshot, no rewritten game save. Avoid
// software WebGL reload contention with the first renderer's pagehide teardown.
const restart=async expected=>{
 const storage=await page.context().storageState();
 const slot=storage.origins.find(o=>o.origin===new URL(origin).origin)?.localStorage.find(x=>x.name===key),original=slot?.value;const prior=JSON.parse(original);assert.deepEqual(prior.data,expected.save);const raw=slot?.value;
 assert.ok(raw,'Captured actual saved game envelope');
 const record=JSON.parse(raw);
 assert.equal(record.owner.id,expected.owner);assert.equal(record.data.wallet,expected.wallet);
 await browser.close();browser=null;
 await openBrowser(storage);
 // Read the exact stored bytes at document initialization, before the game
 // can update its clocks or perform a normal save on entering the park.
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.dashboardQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.dashboardQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
const openDashboard=async()=>{console.log('Physical left-window approach',await page.evaluate(()=>dashboardTest.approach()));await page.keyboard.press('e');await panel.getByRole('heading',{name:'Your car · Dashboard keepsake',exact:true}).waitFor({timeout:45000})};
const verifyModel=(s,id)=>{assert.equal(s.models,id?1:0);assert.equal(s.visiblePart,id);if(id){assert.equal(s.slot,'slot.vehicle.classic.dashboard-keepsake');assert.ok(s.bounds.size[0]<=.24&&s.bounds.size[1]<=.22&&s.bounds.size[2]<=.22);assert.ok(s.bounds.min[1]>=1&&s.bounds.max[1]<=1.24);assert.equal(s.rayVisible,true,'Actual camera ray through transparent closed side window sees dashboard keepsake')}assert.deepEqual(s.carPos,[6.3,0,-16]);assert.equal(s.colliders,1);assert.equal(s.wallet,30);assert.deepEqual(s.bag,{cap:1});assert.equal(s.oldHoodMeshes,1);assert.equal(s.oldHoodPart,'part.vehicle.hood.brass-leaf');assert.equal(s.car.hoodOrnament.partId,s.oldHoodPart)};
try{
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-dashboard-qa-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-dashboard-qa-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();let s=await state();const owner=s.owner,id=s.car.id;assert.equal(s.car.dashboardKeepsake,null);verifyModel(s,null);
 await openDashboard();await click('Preview Wooden acorn');s=await state();verifyModel(s,acorn);assert.equal(s.car.dashboardKeepsake,null);assert.ok(!s.save?.playerCar?.dashboardKeepsake);
 await page.keyboard.press('Escape');s=await state();verifyModel(s,null);assert.equal(s.car.dashboardKeepsake,null);
 await openDashboard();const privacy=await page.evaluate(()=>dashboardTest.privacy());assert.equal(privacy.available,false);assert.notEqual(privacy.target,'carDashboard');await click('Preview Wooden acorn');await click('Confirm placement');s=await state();verifyModel(s,acorn);assert.equal(s.save.playerCar.dashboardKeepsake.partId,acorn);
 await click('Preview Folded park map');s=await state();verifyModel(s,map);assert.equal(s.car.dashboardKeepsake.partId,acorn);await click('Cancel preview');verifyModel(await state(),acorn);
 await click('Preview Folded park map');await page.evaluate(()=>dashboardTest.failNextSave());await click('Confirm placement');s=await state();verifyModel(s,acorn);assert.equal(s.save.playerCar.dashboardKeepsake.partId,acorn);
 console.log('PASS physical left-window dashboard preview/cancel, solo guard, visible fit through glass, failed save rollback and independent unchanged hood/wallet/inventory');
 const bird='part.vehicle.dashboard.ceramic-bird';await click('Preview Ceramic bird');s=await state();verifyModel(s,bird);assert.equal(s.car.dashboardKeepsake.partId,acorn);await click('Cancel preview');verifyModel(await state(),acorn);
 await click('Preview Ceramic bird');await page.evaluate(()=>dashboardTest.failNextSave());await click('Confirm placement');s=await state();verifyModel(s,acorn);assert.equal(s.save.playerCar.dashboardKeepsake.partId,acorn);
 const compass='part.vehicle.dashboard.vintage-compass';await click('Preview Vintage compass');s=await state();verifyModel(s,compass);assert.equal(s.car.dashboardKeepsake.partId,acorn);await click('Cancel preview');verifyModel(await state(),acorn);
 await click('Preview Vintage compass');await page.evaluate(()=>dashboardTest.failNextSave());await click('Confirm placement');s=await state();verifyModel(s,acorn);assert.equal(s.save.playerCar.dashboardKeepsake.partId,acorn);
 await click('Preview Vintage compass');await click('Confirm placement');s=await state();verifyModel(s,compass);assert.equal(s.save.playerCar.dashboardKeepsake.partId,compass);await page.keyboard.press('Escape');console.log('PASS actual vintage compass visible, preview cancel, failed save rollback, confirmed and persisted; restarting');await restart(await state());s=await state();assert.equal(s.owner,owner);assert.equal(s.car.id,id);assert.equal(s.car.dashboardKeepsake.partId,compass);
 await openDashboard();verifyModel(await state(),compass);await click('Preview removal');verifyModel(await state(),null);await click('Cancel preview');verifyModel(await state(),compass);await click('Preview removal');await click('Confirm placement');s=await state();verifyModel(s,null);assert.equal(s.car.dashboardKeepsake,null);assert.equal(s.save.playerCar.dashboardKeepsake,null);assert.equal(errors.length,0);
 console.log('PASS actual dashboard keepsakes visible/owned across cold reload, explicit remove persists, hood unchanged and no charge');
}finally{if(browser)await browser.close()}
