// Real Classic penny press purchase, cold boot with the same expansion design routed to a different physical machine.
// Synthetic saved visit only, not a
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
const legacy={wallet:35,bag:{},completed:{},admission:{name:'QA collectible visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}};
const moveCollectible=()=>{if(!new URLSearchParams(location.search).has('relocated'))return;const original=buildExpansionPennyDesigns,m=pennyMachines.find(p=>p.id==='penny-1-1');if(!m)throw Error('Original Aviary press unavailable');buildExpansionPennyDesigns=entries=>original(entries.map(e=>e.wildlife?.id==='W-065'?{...e,zone:m.zone,x:m.x,z:m.z}:e));};
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const machine=()=>pennyMachines.find(o=>o.designs.some(d=>d.id==='P41'));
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
 window.pennyTest={
  state(){const saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');let m=machine(),d=m?.designs.find(d=>d.id==='P41');return {machine:{id:m?.id,name:m?.name,region:zones[m?.zone]?.id,x:m?.x,z:m?.z},design:d,all:pennyDesigns.map(d=>d.id).sort(),owner:playerOwnership.id,wallet,bag:{...bag},pennies:{...pennies},awards:{...pennyAwards},claims:{...rewardClaims},press:pennyPress?{turns:pennyPress.turns,phase:pennyPress.phase}:null,save:saved?.data||saved}},
  approach(){const a=approach(machine());if(!a)throw Error('Unable to target penny press');return a}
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
 await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('buildCollecting();buildExpansionActivities();',()=> 'buildCollecting();('+moveCollectible.toString()+')();buildExpansionActivities();').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
}
await openBrowser();
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.pennyTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>pennyTest.state());
const click=async name=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const enter=async()=>{assert.equal(await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled||!b.getClientRects().length)throw Error('Entry unavailable');b.click();return document.getElementById('intro').hidden}),true)};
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
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.pennyQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin+'?relocated=1',{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.pennyQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
const openPress=async()=>{const s=await state();console.log('Physical press approach',await page.evaluate(()=>pennyTest.approach()));await page.keyboard.press('e');await panel.getByRole('heading',{name:s.machine.name,exact:true}).waitFor({timeout:45000})};
const designName='P41 · Prairie bison · $2';
const crank=async()=>{const b=panel.getByRole('button',{name:'Turn crank',exact:true});await page.waitForFunction(()=>[...document.querySelectorAll('#panel button')].some(b=>b.textContent==='Turn crank'&&!b.disabled),{},{timeout:15000});const before=await state();await b.evaluate(el=>el.click());const after=await state();if(after.press)assert.equal(after.press.turns,before.press.turns+1)};
try{
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-penny-move-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-penny-move-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();let s=await state();assert.equal(s.wallet,35);assert.equal(s.all.length,44);assert.equal(new Set(s.all).size,44);assert.equal(s.design.id,'P41');assert.equal(s.design.name,'Prairie bison');assert.equal(s.machine.region,'wildlands');const original=s,owner=s.owner;
 await openPress();await click(designName);await crank();await crank();await crank();await panel.getByRole('heading',{name:'Freshly pressed!',exact:true}).waitFor({timeout:15000});s=await state();assert.equal(s.wallet,33);assert.equal(s.pennies.P41.machine,original.machine.id);const savedPenny=s.pennies.P41;
 await restart(await state());s=await state();assert.equal(s.owner,owner);assert.equal(s.wallet,33);assert.deepEqual(s.pennies.P41,savedPenny);assert.deepEqual(s.all,original.all);assert.equal(s.machine.id,'penny-1-1');assert.equal(s.machine.region,'great-aviary');assert.notDeepEqual([s.machine.x,s.machine.z],[original.machine.x,original.machine.z]);assert.equal(s.design.id,original.design.id);assert.equal(s.design.name,original.design.name);assert.equal(s.design.index,original.design.index);
 await openPress();assert.ok(await panel.getByRole('button',{name:designName+' · Collected',exact:true}).isDisabled());assert.equal((await state()).wallet,33);assert.equal(errors.length,0);
 console.log('PASS physical penny purchase, cold relocated expansion distribution to actual Aviary press, all 44 IDs preserved, ownership and no double charge');
}finally{if(browser)await browser.close()}
