// Existing Penguin Portraits E/UI and local rendered avatar image, actual IndexedDB
// commit, failed storage paths and cold browser reload. Synthetic visit only, not a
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
const legacy={wallet:35,bag:{cap:1},completed:{},admission:{name:'QA portrait visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}};
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const booth=()=>portraitSites.find(o=>o.name==='Penguin Portraits');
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
 window.portraitTest={
  state(){const saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');return {owner:playerOwnership.id,wallet,ready:photoLoaded&&!!photoDB,busy:portraitPurchaseBusy,photos:photos.map(p=>({id:p.id,portrait:p.portrait,bytes:p.bytes,image:p.image,name:p.name})),receipts:{...portraitPurchases},save:saved?.data||saved}},
  approach(){const a=approach(booth());if(!a)throw Error('Unable to target portrait booth');return a},
  failPhoto(){const original=photoDB.transaction.bind(photoDB);photoDB.transaction=function(...args){photoDB.transaction=original;const tx=original(...args);queueMicrotask(()=>tx.abort());return tx}},
  failVisit(){const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='after-the-tide-life-v1'&&Object.keys(JSON.parse(v).data?.portraitPurchases||{}).length){Storage.prototype.setItem=original;throw Error('QA visit write failure')}return original.call(this,k,v)}}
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
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.portraitTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>portraitTest.state());
const click=async name=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const enter=async()=>{assert.equal(await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled||!b.getClientRects().length)throw Error('Entry unavailable');b.click();return document.getElementById('intro').hidden}),true)};
// Cold process, exact browser storage snapshot, no rewritten game save. Avoid
// software WebGL reload contention with the first renderer's pagehide teardown.
const restart=async expected=>{
 const storage=await page.context().storageState({indexedDB:true});
 const raw=storage.origins.find(o=>o.origin===new URL(origin).origin)?.localStorage.find(x=>x.name===key)?.value;
 assert.ok(raw,'Captured actual saved game envelope');
 const record=JSON.parse(raw);
 assert.equal(record.owner.id,expected.owner);assert.deepEqual(record.data,expected.save);
 await browser.close();browser=null;
 await openBrowser(storage);
 // Read the exact stored bytes at document initialization, before the game
 // can update its clocks or perform a normal save on entering the park.
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.portraitQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.portraitQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
const openBooth=async()=>{console.log('Physical booth approach',await page.evaluate(()=>portraitTest.approach()));await page.keyboard.press('e');await panel.getByRole('heading',{name:'Penguin Portraits',exact:true}).waitFor({timeout:45000})};
const ready=()=>page.waitForFunction(()=>portraitTest.state().ready&&!portraitTest.state().busy,{},{timeout:30000});
const purchase=async()=>{await click('Take and save portrait · $3');await ready()};
try{
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-portrait-qa-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-portrait-qa-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();await ready();let s=await state();assert.equal(s.wallet,35);assert.equal(s.photos.length,0);const owner=s.owner;
 await openBooth();await click('Preview portrait');assert.equal((await state()).wallet,35);await panel.getByRole('heading',{name:'Portrait preview',exact:true}).waitFor({timeout:15000});assert.equal(await panel.locator('img').count(),1);await click('Change pose or design');
 await page.evaluate(()=>portraitTest.failPhoto());await purchase();s=await state();assert.equal(s.wallet,35);assert.equal(s.photos.length,0);assert.deepEqual(s.receipts,{});
 await page.evaluate(()=>portraitTest.failVisit());await purchase();s=await state();assert.equal(s.wallet,35);assert.equal(s.photos.length,0);assert.deepEqual(s.receipts,{});
 console.log('PASS actual preview and two storage failures leave no credit spent or gallery photo');
 await purchase();await panel.getByRole('heading',{name:'Your photo gallery',exact:true}).waitFor({timeout:30000});s=await state();assert.equal(s.wallet,32);assert.equal(s.photos.length,1);let photo=s.photos[0];assert.ok(photo.image.startsWith('data:image/jpeg'));assert.ok(photo.bytes>0);assert.equal(s.receipts[photo.id],owner);assert.equal(s.save.portraitPurchases[photo.id],owner);
 await restart(await state());await ready();s=await state();assert.equal(s.owner,owner);assert.equal(s.wallet,32);assert.deepEqual(s.photos,[photo]);assert.equal(s.receipts[photo.id],owner);assert.equal(errors.length,0);
 console.log('PASS actual local avatar JPEG, wallet debit and photo receipt survive IndexedDB cold reload exactly once');
}finally{if(browser)await browser.close()}
