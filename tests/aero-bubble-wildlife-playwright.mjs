// Actual world display and visitor interaction; test-only fixture positions at a verified approach.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 window.wildlifeQA={
  approach(){if(!admission)admission={name:'Wildlife rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();keys.clear();third=0;camMode=-1;jumpHeight=jumpVelocity=0;
   const entry=aeroWildlifeBubbles[0];if(!entry)throw Error('Wildlife display not constructed');const s=entry.station;zone=entry.zone;skyState(zone);const [wx,wz]=s.center;x=wx;z=wz+2.55;
   if(!playerWalkable(x,z))throw Error('Unsafe visitor approach');pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(wx-x,wz+1.03-z);pitch=Math.atan2(position(wz,wx).y+1.34-playerGroundHeight(x,z)-1.78,Math.hypot(wx-x,wz+1.03-z));cameraUpdate();renderVisit=()=>camera.updateMatrixWorld();return this.state();},
  state(){const e=aeroWildlifeBubbles[0],s=e?.station;return {count:aeroWildlifeBubbles.length,zone:e?.zone,center:s?.center,paused:s?.paused,inside:s?.bubbles.map(b=>b.inside),time:s?.bubbles.map(b=>b.time),positions:s?.bubbles.map(b=>b.actor.position.toArray()),names:s?.bubbles.map(b=>b.actor.name),root:s?.root.name,safe:s?playerWalkable(...s.center):null,approach:playerWalkable(x,z),target:interactionTarget()?.kind,panel:$('panel').hidden,wallet,claims:JSON.stringify(rewardClaims),render:renderer.info.render.calls}},
  capture(){renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png')},
  leave(){const q=[[0,35],[0,48],[0,62],[2,35]].find(([a,b])=>playerWalkable(a,b)&&position(b,a).i===0);if(!q)throw Error('No safe off-zone fixture');[x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;zone=0;skyState(zone);cameraUpdate();return position(z,x).i;},
  save(){if(!saveLife())throw Error('Save rejected');return JSON.parse(localStorage.getItem('after-the-tide-life-v1'))},
  saved(){return JSON.parse(localStorage.getItem('after-the-tide-life-v1'))}
 };
};
const touch=!!process.env.RATLAW_WILDLIFE_TOUCH;
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1024,height:720},hasTouch:touch,deviceScaleFactor:.65}),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){const source=readFileSync(path,'utf8'),needle='initPhysical();buildGeography();';assert.equal(source.split(needle).length,2);return route.fulfill({contentType:'text/html',body:source.replace(needle,()=>`initPhysical();\n(${fixture.toString()})();\nbuildGeography();`)})}return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>wildlifeQA.state());const press=async()=>{if(touch){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.wildlifeQA,{},{timeout:150000,polling:200});if(touch){await page.locator('#enter').tap({timeout:30000});assert.equal(await page.locator('#intro').evaluate(e=>e.hidden),true)}
 const start=await page.evaluate(()=>wildlifeQA.approach());console.log('Actual approach',start);assert.equal(start.count,1);assert.equal(start.zone,2);assert.equal(start.safe,false);assert.equal(start.approach,true);assert.deepEqual(start.names,['fantasy fish','fantasy penguin','fantasy jelly']);assert.equal(start.target,'aeroWildlifeBubble');
 await page.waitForFunction(before=>wildlifeQA.state().positions.some((p,i)=>p.some((v,j)=>Math.abs(v-before[i][j])>.01)),start.positions,{timeout:120000,polling:200});const moved=await state();assert.equal(moved.wallet,start.wallet);assert.equal(moved.claims,start.claims);
 if(process.env.RATLAW_WILDLIFE_SCREENSHOT){const png=await page.evaluate(()=>wildlifeQA.capture());writeFileSync(process.env.RATLAW_WILDLIFE_SCREENSHOT,Buffer.from(png.split(',')[1],'base64'))}
 await press();await page.waitForFunction(()=>wildlifeQA.state().paused,{timeout:30000});const paused=await state();await page.waitForTimeout(500);assert.deepEqual((await state()).positions,paused.positions);assert.equal(paused.panel,true);await press();await page.waitForFunction(()=>!wildlifeQA.state().paused,{timeout:30000});
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(400);const reduced=await state();await page.waitForTimeout(500);assert.deepEqual((await state()).positions,reduced.positions);await page.emulateMedia({reducedMotion:'no-preference'});const saved=await page.evaluate(()=>wildlifeQA.save());assert.equal(await page.evaluate(()=>wildlifeQA.leave()),0);await page.waitForFunction(()=>wildlifeQA.state().time.every(t=>t===0),{},{timeout:30000,polling:200});await page.reload({waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.wildlifeQA,{},{timeout:150000,polling:200});const cold=await state();assert.equal(cold.paused,false);const coldSave=await page.evaluate(()=>wildlifeQA.saved());assert.equal(coldSave.data.wallet,saved.data.wallet);assert.deepEqual(coldSave.data.rewardClaims,saved.data.rewardClaims);assert.equal(Object.keys(coldSave.data).some(k=>/wildlifeBubble/i.test(k)),false);assert.equal(errors.length,0,JSON.stringify(errors));console.log('PASS actual wildlife world, observed motion, collision, E/touch pause, reduced motion, off-zone reset and cold save',cold);
}finally{await browser.close()}
