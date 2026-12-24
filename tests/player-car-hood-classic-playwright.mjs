// Actual parked personal-car hood target, in-world preview geometry, cancellation,
// durable placement/rollback, solo guard and cold reload. Synthetic visit only, not a
// player's personal save. No external feeds or public multiplayer.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=process.env.RATLAW_QA_SOURCE?resolve(process.env.RATLAW_QA_SOURCE)+sep:fileURLToPath(new URL('../',import.meta.url));
const three=dirname(dirname(require.resolve('three')))+sep,origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const key='after-the-tide-life-v1';
const legacy={wallet:30,bag:{cap:1},completed:{},admission:{name:'QA hood visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}};
const leaf='part.vehicle.hood.brass-leaf',star='part.vehicle.hood.copper-star';
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const front=()=>arrivalCar.localToWorld(new THREE.Vector3(0,1.08,2.16));
 function approach(){
  arrivalCar.updateWorldMatrix(true,false);const p=front(),district=0;
  const height=p.y;
  for(const d of [1.4,2,2.6,3.2])for(let i=0;i<16;i++){
   const a=i*Math.PI/8, q=[p.x+d*Math.cos(a),p.z+d*Math.sin(a)];
   if(!valid(...q)||position(q[1],q[0]).i!==district)continue;
   [x,z]=q;zone=district;third=0;camMode=-1;pxLast=x;pzLast=z;footX=x;footZ=z;
   yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(height-(position(z,x).y+1.78),Math.hypot(p.x-x,p.z-z));cameraUpdate();
   const t=interactionTarget();
   if(t?.kind==='carHood')return {kind:t.kind,name:t.name,district:zones[district].id,position:[x,z]};
  }
  return null;
 }
 window.hoodTest={
  state(){const saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');let meshes=arrivalCar.children.filter(c=>c.name==='player-car-hood-ornament');let model=meshes[0],bounds=null,rayVisible=false;if(model){scene.updateMatrixWorld(true);camera.updateMatrixWorld();let box=new THREE.Box3().setFromObject(model),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());bounds={size:size.toArray(),min:box.min.toArray(),max:box.max.toArray()};let dir=center.clone().sub(camera.position),ray=new THREE.Raycaster(camera.position,dir.clone().normalize(),0,dir.length()+.1);let hit=ray.intersectObject(arrivalCar,true)[0]?.object;while(hit&&hit!==model)hit=hit.parent;rayVisible=hit===model}return {owner:playerOwnership.id,wallet,bag:{...bag},car:playerCarState,models:meshes.length,visiblePart:model?.userData.partId??null,slot:model?.userData.slotId??null,preview:carHoodPreview??null,bounds,rayVisible,carPos:arrivalCar.position.toArray(),colliders:colliders.filter(c=>c.arrivalCar).length,save:saved?.data||saved}},
  approach(){const a=approach();if(!a)throw Error('Unable to physically target hood');return a},
  privacy(){const old=netRole;netRole='guest';const available=carHoodAvailable(),target=interactionTarget()?.kind||null;netRole=old;return {available,target}},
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
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.hoodTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>hoodTest.state());
const click=async name=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const enter=async()=>{await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled)throw Error('Actual entry handler unavailable');b.click()});await page.keyboard.press('Escape');await page.waitForFunction(()=>document.getElementById('intro')?.hidden===true,{},{timeout:40000});await page.waitForFunction(()=>hoodTest.state().colliders===1,{},{timeout:30000})};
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
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.hoodQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.hoodQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
const openHood=async()=>{console.log('Physical hood approach',await page.evaluate(()=>hoodTest.approach()));await page.keyboard.press('e');await panel.getByRole('heading',{name:'Your car · Hood ornament',exact:true}).waitFor({timeout:45000})};
const verifyModel=(s,id)=>{assert.equal(s.models,id?1:0);assert.equal(s.visiblePart,id);if(id){assert.equal(s.slot,'slot.vehicle.classic.hood-ornament');assert.ok(s.bounds.size[0]<=.31&&s.bounds.size[1]<=.30&&s.bounds.size[2]<=.24);assert.ok(s.bounds.min[1]>=.93&&s.bounds.max[1]<=1.24);assert.equal(s.rayVisible,true,'Actual camera ray can see the ornament on the car')}assert.deepEqual(s.carPos,[6.3,0,-16]);assert.equal(s.colliders,1);assert.equal(s.wallet,30);assert.deepEqual(s.bag,{cap:1})};
try{
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-hood-qa-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-hood-qa-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();let s=await state();const owner=s.owner,id=s.car.id;assert.equal(s.car.hoodOrnament,null);verifyModel(s,null);
 await openHood();await click('Preview Brass leaf');s=await state();verifyModel(s,leaf);assert.equal(s.car.hoodOrnament,null);assert.ok(!s.save?.playerCar?.hoodOrnament);
 await page.keyboard.press('Escape');s=await state();verifyModel(s,null);assert.equal(s.car.hoodOrnament,null);
 await openHood();const privacy=await page.evaluate(()=>hoodTest.privacy());assert.equal(privacy.available,false);assert.notEqual(privacy.target,'carHood');await click('Preview Brass leaf');await click('Confirm placement');s=await state();verifyModel(s,leaf);assert.equal(s.save.playerCar.hoodOrnament.partId,leaf);
 await click('Preview Copper star');s=await state();verifyModel(s,star);assert.equal(s.car.hoodOrnament.partId,leaf);await click('Cancel preview');verifyModel(await state(),leaf);
 await click('Preview Copper star');await page.evaluate(()=>hoodTest.failNextSave());await click('Confirm placement');s=await state();verifyModel(s,leaf);assert.equal(s.save.playerCar.hoodOrnament.partId,leaf);
 console.log('PASS physical single-slot preview/cancel, solo guard, exact visible fit, failed save rollback and no wallet/inventory change');
 const sailboat='part.vehicle.hood.enamel-sailboat';await click('Preview Enamel sailboat');s=await state();verifyModel(s,sailboat);assert.equal(s.car.hoodOrnament.partId,leaf);await click('Cancel preview');verifyModel(await state(),leaf);
 await click('Preview Enamel sailboat');await page.evaluate(()=>hoodTest.failNextSave());await click('Confirm placement');s=await state();verifyModel(s,leaf);assert.equal(s.save.playerCar.hoodOrnament.partId,leaf);
 await click('Preview Enamel sailboat');await click('Confirm placement');s=await state();verifyModel(s,sailboat);assert.equal(s.save.playerCar.hoodOrnament.partId,sailboat);await page.keyboard.press('Escape');await restart(await state());s=await state();assert.equal(s.owner,owner);assert.equal(s.car.id,id);assert.equal(s.car.hoodOrnament.partId,sailboat);
 await openHood();verifyModel(await state(),sailboat);await click('Preview removal');verifyModel(await state(),null);await click('Cancel preview');verifyModel(await state(),sailboat);await click('Preview removal');await click('Confirm placement');s=await state();verifyModel(s,null);assert.equal(s.car.hoodOrnament,null);assert.equal(s.save.playerCar.hoodOrnament,null);assert.equal(errors.length,0);
 console.log('PASS actual hood ornaments visible/owned across cold reload, explicit remove persists once, unchanged park balance');
}finally{if(browser)await browser.close()}
