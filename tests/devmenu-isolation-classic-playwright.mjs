// Actual Classic entry, DEVMENU key sequence and controls, movement and temporary
// reward, real exit/reload request and exact cold-save restoration. No production
// edits, actual personal user data, external feeds or public WebRTC.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',key='after-the-tide-life-v1',stamp='stamp-0-0',claim='stamp.'+stamp+'.reward';
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 function place(xx,zz,heading){if(!valid(xx,zz))throw Error('Invalid test approach');x=xx;z=zz;zone=position(z,x).i;third=0;camMode=-1;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=heading;pitch=0;bodyYaw=yaw;skyState(zone);cameraUpdate()}
 const dispatch=[];window.addEventListener('keydown',e=>dispatch.push({key:e.key,trusted:e.isTrusted,repeat:e.repeat,modal:modalKind,at:performance.now(),keys:[...keys]}));window.addEventListener('keyup',e=>dispatch.push({key:e.key,trusted:e.isTrusted,up:true,modal:modalKind,at:performance.now(),keys:[...keys]}));
 window.devQa={
  state(){return {dev:devTestSession.getState(),sim:devSimulationClock.getState(),clock:calendarTotal(),point:[x,z],wallet,owner:playerOwnership.id,stamp:!!completed['stamp-0-0'],claim:rewardClaims['stamp.stamp-0-0.reward']||null,raw:localStorage.getItem('after-the-tide-life-v1'),checkpoint:devTestSession.normalSaveCheckpoint(),netRole,netPeer:!!netPeer,canSave:devTestSession.canWritePersistentData(),canJoin:devTestSession.canJoinSharedRoom()}},
  inputStatus(){return {sequence:devSequence,active:devIsActive(),started,modal:!document.getElementById('panel').hidden,focus:document.activeElement?.tagName,focusId:document.activeElement?.id,keys:[...keys],events:window.devQaKeys||[],dispatch:dispatch.splice(0)}},
  movement(){
   for(let zz=15;zz<100;zz+=2)for(let xx of [0,-1,1,-2,2,-3,3]){
    let free=true;for(let dz=0;dz<=15;dz+=.15)if(!valid(xx,zz+dz)){free=false;break}
    if(free){place(xx,zz,0);return [x,z]}
   }
   throw Error('No clear authored Classic walkway')
  },
  neutral(){for(let zz=15;zz<100;zz+=2){if(!valid(0,zz))continue;place(0,zz,0);if(!interactionTarget())return [x,z]}throw Error('No neutral Classic walkway without actionable target')},
  stamp(){
   const o=amenities.find(a=>a.id==='stamp-0-0'),p=pointOf(o);
   for(const d of [2,2.6,3.2,3.8])for(let i=0;i<16;i++){
    const a=i*Math.PI/8,q=[p.x+d*Math.cos(a),p.z+d*Math.sin(a)];
    if(!valid(...q)||position(q[1],q[0]).i!==o.zone)continue;
    place(...q,Math.atan2(p.x-q[0],p.z-q[1]));
    pitch=Math.atan2(zones[o.zone].y+1.15-(position(z,x).y+1.78),Math.hypot(p.x-x,p.z-z));cameraUpdate();
    const t=interactionTarget();if(t===o||t?.service===o)return [x,z]
   }
   throw Error('Cannot target existing Classic stamp')
  }
 };
};
let browser,page,exitRequested=false,exitRequestSeen=false;
const errors=[];
const options={executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']};
async function boot(storage){
 browser=await chromium.launch(options);const context=await browser.newContext({viewport:{width:1024,height:720},deviceScaleFactor:.5,...(storage?{storageState:storage}:{})});
 page=await context.newPage();page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack||e.message)});
 await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();
 if(path===root+'index.html'){
  // On the actual developer exit reload, unload this WebGL renderer into a
  // same-origin capture page. Then cold-boot the exact storage in a fresh
  // renderer; this avoids double-WebGL contention and retains pagehide writes.
  if(exitRequested){exitRequestSeen=true;return route.fulfill({contentType:'text/html',body:'<!doctype html><title>Exit capture</title><p id="exit-capture">Developer exit reload requested</p>'})}
  return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});
 }return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
 if(!storage)await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('qa-dev-seeded')){localStorage.setItem(k,JSON.stringify({wallet:30,bag:{},completed:{},admission:{name:'QA dev',legacy:false,complimentary:false,issued:'2026-01-01T00:00:00Z'}}));sessionStorage.setItem('qa-dev-seeded','1')}},key);
 else await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.devQaBootRaw=localStorage.getItem(k)},key);
 await page.addInitScript(()=>{window.devQaKeys=[];window.addEventListener('keydown',e=>{window.devQaKeys.push({key:e.key,code:e.code,at:performance.now(),trusted:e.isTrusted,target:e.target?.tagName});if(window.devQaKeys.length>40)window.devQaKeys.shift()},true)});
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.devQa,{},{timeout:150000,polling:200});
 if(storage){const raw=storage.origins.find(o=>o.origin===new URL(origin).origin).localStorage.find(x=>x.name===key).value;assert.equal(await page.evaluate(()=>window.devQaBootRaw),raw)}
 await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled||!b.getClientRects().length)throw Error('Entry unavailable');b.click()});
 return state();
}
const state=()=>page.evaluate(()=>devQa.state());
const ui=async selector=>{const b=page.locator(selector);await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const choice=async name=>{const b=page.locator('#panel').getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
try{
 let s=await boot();assert.equal(s.dev.active,false);assert.equal(s.wallet,30);assert.equal(s.stamp,false);const owner=s.owner;
 // Focus the exploration document, not a previously focused hidden entry
 // control. Send trusted Chrome key events in one ordered CDP batch: the code
 // intentionally resets after 720ms; separate Playwright request round trips
 // may exceed this on software WebGL under concurrent CPU load.
 await page.evaluate(()=>{document.activeElement?.blur?.();document.body.focus()});
 const cdp=await page.context().newCDPSession(page);
 // The fixture selects the actual existing physical stamp; only setup is direct.
 // Both key events must reach the normal bubble handler as trusted events within
 // the same dispatch, not after a timed synthetic replay. No reward is collected.
 const fire=async keys=>{const events=keys.map(([key,type,repeat=false])=>({type,key,code:'Key'+key.toUpperCase(),windowsVirtualKeyCode:key.toUpperCase().charCodeAt(0),nativeVirtualKeyCode:key.toUpperCase().charCodeAt(0),autoRepeat:repeat}));await Promise.all(events.map(event=>cdp.send('Input.dispatchKeyEvent',event)))};
 await page.evaluate(()=>devQa.stamp());await page.evaluate(()=>devQa.inputStatus());await fire([['d','rawKeyDown'],['d','keyUp'],['e','rawKeyDown'],['e','keyUp']]);
 let physical=await page.evaluate(()=>devQa.inputStatus());assert.equal(physical.modal,true,JSON.stringify(physical));assert.equal(physical.sequence,'');assert.ok(physical.dispatch.some(e=>e.key==='e'&&e.trusted&&!e.up&&e.modal),JSON.stringify(physical));assert.ok(!physical.keys.includes('d'));assert.equal(physical.active,false);console.log('PASS immediate trusted D then E physical stamp interaction',JSON.stringify(physical.dispatch));
 await fire([['d','rawKeyDown'],['d','keyUp'],['e','rawKeyDown'],['e','keyUp']]);let closed=await page.evaluate(()=>devQa.inputStatus());assert.equal(closed.modal,false,JSON.stringify(closed));assert.ok(closed.dispatch.some(e=>e.key==='e'&&e.trusted&&!e.up&&!e.modal),JSON.stringify(closed));assert.equal(closed.sequence,'');
 await page.evaluate(()=>devQa.stamp());await fire([['d','rawKeyDown'],['d','rawKeyDown',true],['e','rawKeyDown'],['e','keyUp'],['d','keyUp']]);let held=await page.evaluate(()=>devQa.inputStatus());assert.equal(held.modal,true,JSON.stringify(held));assert.ok(held.dispatch.some(e=>e.key==='d'&&e.trusted&&e.repeat));assert.ok(held.dispatch.some(e=>e.key==='e'&&e.trusted&&!e.up&&e.modal));assert.ok(!held.keys.includes('d'));assert.equal(held.sequence,'');await page.keyboard.press('Escape');assert.equal((await page.evaluate(()=>devQa.inputStatus())).modal,false);assert.equal((await state()).wallet,30);assert.equal((await state()).stamp,false);console.log('PASS repeated held D, trusted E, ordinary modal E close and no stuck movement or reward',JSON.stringify(held.dispatch));
 await page.evaluate(()=>devQa.neutral());await page.evaluate(()=>{document.activeElement?.blur?.();document.body.focus()});
 const presses=[...('devmenu.')].flatMap(key=>{
  const code=key==='.'?'Period':'Key'+key.toUpperCase(),vk=key==='.'?190:key.toUpperCase().charCodeAt(0);
  const event={key,code,windowsVirtualKeyCode:vk,nativeVirtualKeyCode:vk};
  return [{...event,type:'rawKeyDown'},{...event,type:'keyUp'}];
 });
 await Promise.all(presses.map(event=>cdp.send('Input.dispatchKeyEvent',event)));
 try{await page.locator('#devConsole').waitFor({state:'visible',timeout:45000})}
 catch(error){console.error('DEVMENU trusted keyboard diagnostics',JSON.stringify(await page.evaluate(()=>devQa.inputStatus())));throw error}
 const input=await page.evaluate(()=>devQa.inputStatus());
 assert.equal(input.events.filter(e=>e.trusted).slice(-8).map(e=>e.key).join('').toLowerCase(),'devmenu.');
 console.log('DEVMENU input evidence',JSON.stringify(input.events.slice(-8)));
 // Exercise the previously failing actual inspector consumer, not just a
 // commerce/clock session whose controls can work even when its roster fails.
 const rows=await page.locator('#devNpcSelect option').allTextContents();
 assert.ok(rows.length>2,'Actual NPC roster populated');
 const ids=await page.locator('#devNpcSelect option').evaluateAll(options=>options.map(o=>o.value));
 assert.equal(new Set(ids).size,ids.length);
 await page.locator('#devNpcSearch').fill('Hugo');
 const filtered=await page.locator('#devNpcSelect option').allTextContents();
 assert.ok(filtered.some(row=>row.includes('Hugo'))&&filtered.every(row=>/Hugo/i.test(row)));
 assert.match(await page.locator('#devNpcDetails').textContent(),/Name: Hugo/);
 await page.locator('#devNpcSearch').fill('');
 assert.equal(await page.locator('#devNpcSelect option').count(),rows.length);
 console.log('PASS actual immutable NPC roster sorting, filtered stable selection and inspector detail refresh');
 s=await state();assert.equal(s.dev.active,true);assert.equal(s.dev.storageMode,'memory-only');assert.equal(s.canSave,false);assert.equal(s.canJoin,false);assert.ok(s.checkpoint);assert.equal(s.raw,s.checkpoint);const checkpoint=s.checkpoint;
 assert.equal(JSON.parse(checkpoint).owner.id,owner);
 await ui('[data-dev-rate="0"]');s=await state();assert.equal(s.sim.rate,0);
 const paused=s.sim.totalSeconds;await page.waitForTimeout(250);assert.equal((await state()).sim.totalSeconds,paused);
 await ui('#devSimulationStep');await page.waitForFunction(t=>devQa.state().sim.totalSeconds>t,paused,{timeout:45000});
 s=await state();assert.ok(Math.abs(s.sim.totalSeconds-paused-.025)<1e-7);assert.equal(s.sim.queuedSteps,0);
 await ui('#devClockFreeze');s=await state();assert.equal(s.dev.clockFrozen,true);
 const oldClock=s.clock;await ui('[data-dev-minutes="15"]');s=await state();assert.equal(s.clock,Math.floor(oldClock+15));const clock=s.clock;
 assert.equal(s.raw,checkpoint);
 console.log('PASS actual DEVMENU keyboard activation, pause and one 25ms step, exact forward clock and preserved normal save');
 // Actual W input, driven by the game's live animation/substep loop, not by
 // a direct call to movement or a synthetic simulation step.
 const originPoint=await page.evaluate(()=>devQa.movement());
 await ui('[data-dev-rate="5"]');await ui('#devPanelClose');
 s=await state();assert.equal(s.sim.rate,5);const elapsed=s.sim.totalSeconds;
 await page.keyboard.down('w');await page.waitForFunction(t=>devQa.state().sim.totalSeconds>=t+.45,elapsed,{timeout:45000,polling:100});await page.keyboard.up('w');
 s=await state();assert.ok(s.point[1]>originPoint[1]+.8);assert.ok(Math.abs(s.point[0]-originPoint[0])<.05);assert.equal(s.clock,clock);assert.equal(s.raw,checkpoint);
 await ui('#devBadge');await ui('[data-dev-rate="0"]');await ui('#devPanelClose');
 console.log('PASS real accelerated W movement while calendar frozen; no persistent writes');
 // The regular park action runs inside the memory-only session, earns local
 // credits and a claim while leaving exact persisted bytes untouched.
 console.log('Physical stamp approach',await page.evaluate(()=>devQa.stamp()));await page.keyboard.press('e');await choice('Collect stamp · earn $2');
 s=await state();assert.equal(s.wallet,32);assert.equal(s.stamp,true);assert.equal(s.claim.ownerId,owner);assert.equal(s.raw,checkpoint);
 await page.keyboard.press('Escape');await page.locator('#more').evaluate(el=>el.click());await ui('#multiplayer');await choice('Host a room');
 s=await state();assert.equal(s.netRole,'');assert.equal(s.netPeer,false);assert.equal(s.raw,checkpoint);await page.keyboard.press('Escape');
 console.log('PASS actual test-only stamp reward is quarantined; ordinary host-room UI cannot start a connection');
 await ui('#devBadge');exitRequested=true;
 const dialog=page.waitForEvent('dialog',{timeout:45000});const leaving=ui('#devExitSession');const d=await dialog;assert.match(d.message(),/memory-only test session/);await d.accept();await leaving;
 await page.locator('#exit-capture').waitFor({state:'visible',timeout:150000});assert.equal(exitRequestSeen,true);
 assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),checkpoint);
 const storage=await page.context().storageState();await browser.close();browser=null;exitRequested=false;
 s=await boot(storage);assert.equal(s.dev.active,false);assert.equal(s.canSave,true);assert.equal(s.canJoin,true);assert.equal(s.wallet,30);assert.equal(s.owner,owner);assert.equal(s.stamp,false);assert.equal(s.claim,null);
 assert.equal(errors.length,0);
 console.log('PASS actual DEVMENU confirm/exit navigation and pagehide preserve exact normal checkpoint; cold renderer restores clean normal park with no test rewards');
}finally{if(browser)await browser.close()}
