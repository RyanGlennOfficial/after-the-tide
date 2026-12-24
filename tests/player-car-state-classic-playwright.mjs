// Foundation-only: actual Classic arrival asset and original admission E/UI,
// personal identity/save, cold recovery to original safe parking. Not driving/customization. Synthetic visit only, not a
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
const legacy={wallet:35,bag:{cap:1},completed:{},admission:null};
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const counter=()=>amenities.find(o=>o.kind==='admission');
 function approach(o){
  if(!o)return null;
  o.interactRoot.updateWorldMatrix(true,false);const p=o.interactRoot.localToWorld(new THREE.Vector3(0,1.75,o.counterFront||1)),district=o.zone;
  const height=p.y;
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
 window.carTest={
  state(){const saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null'),id=playerCarState?.id;return {owner:playerOwnership.id,wallet,bag:{...bag},car:playerCarState,asset:arrivalCar.userData.assetId,meshOwner:arrivalCar.userData.ownership,meshId:arrivalCar.userData.identityId,visiblePosition:arrivalCar.position.toArray(),rotation:arrivalCar.rotation.y,registered:identityRegistry.get(id),sameCarCount:identityRegistry.list().filter(e=>e.id===id).length,ownedVehicles:identityRegistry.list().filter(e=>e.id.startsWith('entity.vehicle.')).length,colliders:colliders.filter(c=>c.arrivalCar).length,anchor:worldGraph.getAnchor('anchor.parking.classic-arrival'),save:saved?.data||saved}},
  counter(){const a=approach(counter());if(!a)throw Error('Unable to target physical admission');return a},
  save(){return saveLife()}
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
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.carTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>carTest.state());
const click=async name=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const enter=async()=>{await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled)throw Error('Actual entry handler unavailable');b.click()});await page.keyboard.press('Escape');await page.waitForFunction(()=>document.getElementById('intro')?.hidden===true,{},{timeout:40000});await page.waitForFunction(()=>carTest.state().colliders===1,{},{timeout:30000})};
// Cold process, exact browser storage snapshot, no rewritten game save. Avoid
// software WebGL reload contention with the first renderer's pagehide teardown.
const restart=async (expected,invalidParking=false)=>{
 const storage=await page.context().storageState();
 const slot=storage.origins.find(o=>o.origin===new URL(origin).origin)?.localStorage.find(x=>x.name===key),original=slot?.value;const prior=JSON.parse(original);assert.deepEqual(prior.data,expected.save);if(invalidParking){prior.data.playerCar.parkingAnchorId='anchor.missing.future-garage';slot.value=JSON.stringify(prior)}const raw=slot?.value;
 assert.ok(raw,'Captured actual saved game envelope');
 const record=JSON.parse(raw);
 assert.equal(record.owner.id,expected.owner);assert.equal(record.data.wallet,expected.wallet);
 await browser.close();browser=null;
 await openBrowser(storage);
 // Read the exact stored bytes at document initialization, before the game
 // can update its clocks or perform a normal save on entering the park.
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.carQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.carQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
try{
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-car-qa-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-car-qa-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();let s=await state();const owner=s.owner,car=s.car;
 assert.equal(s.wallet,35);assert.deepEqual(s.bag,{cap:1});assert.equal(car.owner.id,owner);assert.equal(s.meshId,car.id);assert.equal(s.meshOwner.id,owner);assert.equal(s.asset,car.assetId);assert.equal(s.sameCarCount,1);assert.equal(s.ownedVehicles,1);assert.equal(s.colliders,1);assert.deepEqual(s.visiblePosition,[6.3,0,-16]);assert.equal(s.rotation,0);assert.equal(s.anchor.id,car.parkingAnchorId);
 console.log('PASS actual cinematic skip and original parked model/collider, personal registry, no car charge');
 console.log('Physical admission counter',await page.evaluate(()=>carTest.counter()));await page.keyboard.press('e');const court=panel.getByRole('button',{name:/Court stamp/});await court.waitFor({timeout:45000});await court.evaluate(b=>b.click());await panel.getByPlaceholder('Name on pass (optional)').fill('QA car visitor');await click('Purchase day pass · $5');s=await state();assert.equal(s.wallet,30);assert.deepEqual(s.save.playerCar,car);assert.deepEqual(s.save.bag,{cap:1});await page.keyboard.press('Escape');
 await restart(await state(),true);s=await state();assert.equal(s.owner,owner);assert.equal(s.wallet,30);assert.deepEqual(s.bag,{cap:1});assert.deepEqual(s.car,car);assert.equal(s.meshId,car.id);assert.equal(s.sameCarCount,1);assert.equal(s.ownedVehicles,1);assert.equal(s.colliders,1);assert.deepEqual(s.visiblePosition,[6.3,0,-16]);assert.equal(await page.evaluate(()=>carTest.save()),true);assert.deepEqual((await state()).save.playerCar,car);assert.equal(errors.length,0);
 console.log('PASS actual admission saved the same owned car; invalid future parking recovered to unchanged Classic car after cold reload, no duplicate or extra charge');
}finally{if(browser)await browser.close()}
