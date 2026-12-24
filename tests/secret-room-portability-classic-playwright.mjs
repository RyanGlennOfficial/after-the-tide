// Original Retired Carriage physically discovered, same authored room rebuilt at a
// relocated district placement after cold save reload. Synthetic visit only, not a
// player's personal save. No external feeds or public multiplayer.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=process.env.RATLAW_QA_SOURCE?resolve(process.env.RATLAW_QA_SOURCE)+sep:fileURLToPath(new URL('../',import.meta.url));
const three=dirname(dirname(require.resolve('three')))+sep,origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const key='after-the-tide-life-v1',roomId='room-retired-carriage',claimId='discovery.'+roomId+'.reward';
const legacy={wallet:35,bag:{},completed:{},admission:{name:'QA room visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}};
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const room=()=>amenities.find(o=>o.kind==='secretRoom'&&o.id==='room-retired-carriage');
 function approach(o){
  if(!o)return null;
  const p={x:o.x,z:o.z},district=o.zone;
  const height=zones[district].y+1.15;
  for(const d of [1.4,2,2.6,3.2])for(let i=0;i<16;i++){
   const a=i*Math.PI/8, q=[p.x+d*Math.cos(a),p.z+d*Math.sin(a)];
   if(!valid(...q)||position(q[1],q[0]).i!==district)continue;
   [x,z]=q;zone=district;third=0;camMode=-1;pxLast=x;pzLast=z;footX=x;footZ=z;
   yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(height-(position(z,x).y+1.78),Math.hypot(p.x-x,p.z-z));cameraUpdate();roomScreenTick();
   const t=interactionTarget();
   if(t===o||t?.service===o)return {kind:t.kind,name:t.name,district:zones[district].id,position:[x,z]};
  }
  return null;
 }
 window.roomMoveTest={
  state(){const o=room(),saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');return {owner:playerOwnership.id,wallet,postcards:bag.postcard||0,room:{id:o.id,region:zones[o.zone].id,point:[o.x,o.z],visible:o.g.visible,mapVisible:mapEntries.some(e=>e.o===o)},ids:amenities.filter(a=>a.kind==='secretRoom').map(a=>a.id).sort(),discoveries:{...worldDiscoveries},claims:{...rewardClaims},save:saved?.data||saved}},
  approach(){const a=approach(room());if(!a)throw Error('Unable to physically target original carriage');return a}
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
 await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('buildHiddenLettersSafe();buildSecretRooms();',()=>"buildHiddenLettersSafe();buildSecretRooms(new URLSearchParams(location.search).has('relocated')?classicSecretRoomSpecs().map(s=>s.id==='room-retired-carriage'?{...s,regionId:'world-ocean',preferredOffset:70}:s):classicSecretRoomSpecs());").replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
}
await openBrowser();
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.roomMoveTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>roomMoveTest.state());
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
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.roomMoveQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin+'?relocated=1',{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.roomMoveQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
const openRoom=async()=>{console.log('Physical secret room approach',await page.evaluate(()=>roomMoveTest.approach()));await page.keyboard.press('e');await panel.getByRole('heading',{name:'The Retired Carriage',exact:true}).waitFor({timeout:45000})};
try{
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-carriage-move-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-carriage-move-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();let s=await state();assert.equal(s.wallet,35);assert.equal(s.postcards,0);assert.equal(s.room.id,roomId);assert.equal(s.room.region,'wildlands');assert.equal(s.room.mapVisible,false);assert.equal(s.room.visible,false);assert.equal(s.ids.length,5);const old=s,owner=s.owner;
 await openRoom();assert.equal(await panel.getByText('You found a concealed room. The find is saved in your journal, with $1 park credit and a Sanctuary postcard for your bag.',{exact:true}).count(),1);await click('Leave the room');s=await state();assert.equal(s.wallet,36);assert.equal(s.postcards,1);assert.equal(s.room.mapVisible,true);assert.equal(s.discoveries[roomId].regionId,'wildlands');assert.equal(s.claims[claimId].ownerId,owner);const discovered=s.discoveries[roomId];
 await restart(await state());s=await state();assert.equal(s.owner,owner);assert.equal(s.wallet,36);assert.equal(s.postcards,1);assert.deepEqual(s.discoveries[roomId],discovered);assert.deepEqual(s.ids,old.ids);assert.equal(s.room.id,roomId);assert.equal(s.room.region,'world-ocean');assert.notDeepEqual(s.room.point,old.room.point);assert.equal(s.room.mapVisible,true);assert.equal(s.room.visible,true);
 await openRoom();assert.equal(await panel.getByText('You have discovered this room before.',{exact:true}).count(),1);await click('Leave the room');s=await state();assert.equal(s.wallet,36);assert.equal(s.postcards,1);assert.deepEqual(s.discoveries[roomId],discovered);assert.equal(s.claims[claimId].ownerId,owner);assert.equal(errors.length,0);
 console.log('PASS real concealed room E discovery, original reward and personal save, relocated authored room via physical E after cold restart with identical discovery and no duplicate reward');
}finally{if(browser)await browser.close()}
