// Actual Classic inn/table invitation flow with bilateral consent and reload.
// Test-only admission and position fixture moves to the existing physical desk;
// external feeds are blocked, no public multiplayer or remote provider claim.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 const set=Storage.prototype.setItem;let blocked=false;
 window.roomTest={
  openDesk(){if(!admission)admission={name:'Test Visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;jump(3);if(!lanternRoom)throw Error('Inn room not built');let d=lanternRoom.desk;const candidates=[[d.x,d.z],[d.x,d.z-1],[d.x,d.z+1],[d.x-1,d.z],[d.x+1,d.z]];let q=candidates.find(o=>valid(...o));if(!q)throw Error('No safe desk approach');[x,z]=q;zone=3;cameraUpdate();hotelPanel();return [x,z]},
  state(){return {active:!!lanternRoomReturn,roomVisible:lanternRoom?.group.visible,exteriorVisible:lanternRoom?.exterior.visible,modal:modalKind,position:[x,z],worldWallet:wallet,dollhouse:dollhouseState,pending:dollhousePending,target:guestRoomTarget()?.kind,model:lanternRoom?.group.children.length,miniFigures:[...lanternRoom?.miniatureResidents.values()||[]].map(r=>({visible:r.group.visible,x:r.group.position.x,z:r.group.position.z,heading:r.group.rotation.y})),miniLots:[...lanternRoom?.miniatureLots.entries()||[]].map(([id,r])=>({id,flower:r.flowers.visible,bench:r.bench.visible,roof:r.roof.material.color.getHex()})),save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.dollhouse||null};},
  atTable(){const a=lanternRoom.graph.getAnchor(DOLLHOUSE_IDS.returnAnchor);[x,z]=[a.position.x,a.position.z];yaw=Math.PI;cameraUpdate();return guestRoomTarget()?.kind},
  atDoor(){x=lanternRoom.cx;z=lanternRoom.cz+2.6;yaw=0;cameraUpdate();return guestRoomTarget()?.kind},
  walls(){return {inside:privateRoomValid(lanternRoom.cx,lanternRoom.cz+2.6),table:privateRoomValid(lanternRoom.cx-2.15,lanternRoom.cz-.25),outside:privateRoomValid(lanternRoom.cx+5,lanternRoom.cz),parkValid:valid(lanternRoom.cx+5,lanternRoom.cz)}},
  render(){actualRender()},
  failWrites(on){blocked=on;Storage.prototype.setItem=function(k,v){if(blocked&&k==='after-the-tide-life-v1')throw new DOMException('Fixture storage failure','QuotaExceededError');return set.call(this,k,v)}}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.roomTest,{},{timeout:150000,polling:200});
// Menu choices are static DOM controls rebuilt synchronously by panelBase.
 // The low-resource headless browser can starve Playwright's two-frame stable
 // check while Classic's animation loop is active. Keep real pointer clicks,
 // require every exact control to be visible and enabled, then bypass only
 // actionability's frame-stability wait. Actual room entry/E and model render
 // remain separately exercised; this does not claim screenshot/layout QA.
const click=async name=>{
 const control=page.getByRole('button',{name,exact:true});
 await control.waitFor({state:'visible',timeout:45000});
 assert.equal(await control.isEnabled(),true,'Choice must be enabled: '+name);
 await control.click({force:true,timeout:45000});
};
const enter=async()=>{console.log('Arrival DOM',await page.evaluate(()=>({url:location.href,ready:document.readyState,intro:!!document.getElementById('intro'),button:!!document.getElementById('enter'),hidden:document.getElementById('intro')?.hidden,boot:window.RatlawBoot?.status()})));await page.locator('#enter').click({timeout:90000});await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const state=()=>page.evaluate(()=>roomTest.state());
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();
 await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');await click('Household controls');
 await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({timeout:40000});
 for(const name of ['Ari','Bea']){await page.getByPlaceholder('Name',{exact:true}).fill(name);await click('Create resident')}
 await click('Move Bea to Artist House');
 let s=await state();const original=s.dollhouse,park=s.worldWallet;
 await click('Relationships · Ari');await click('Invite Bea to the garden');
 s=await state();assert.equal(s.dollhouse.invitations[0].status,'pending');assert.deepEqual(s.dollhouse.residents,original.residents);assert.equal(s.dollhouse.relationships.length,0);
 assert.equal(await page.getByRole('button',{name:'Accept invitation from Bea',exact:true}).count(),0);
 await click('Back to dollhouse');await click('Relationships · Bea');await click('Decline invitation from Ari');
 s=await state();assert.equal(s.dollhouse.invitations[0].status,'declined');assert.deepEqual(s.dollhouse.residents,original.residents);assert.equal(s.dollhouse.relationships.length,0);
 await click('Back to dollhouse');await click('Relationships · Ari');await click('Invite Bea to my home');
 await click('Back to dollhouse');await click('Relationships · Bea');await click('Accept invitation from Ari');
 s=await state();assert.equal(s.dollhouse.invitations[1].status,'accepted');assert.deepEqual(s.dollhouse.residents,original.residents);assert.equal(s.dollhouse.relationships.length,0);assert.deepEqual(s.save,s.dollhouse);
 const accepted=s.save;await click('Return to reception');console.log('PASS actual invitation controls require recipient reply; decline has no penalty, acceptance plans no movement, save exact');
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');assert.deepEqual((await state()).dollhouse,accepted);
 await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');await click('Household controls');await click('Relationships · Bea');
 assert.equal(await page.getByText(/Home visit at Willow Cottage · Ari invited Bea · Accepted; not begun/).count(),1);
 await click('Give Bea quiet time');assert.ok(await page.getByRole('button',{name:'Go together with Ari',exact:true}).isDisabled());
 assert.deepEqual((await state()).dollhouse.relationships,[]);
 await click('Welcome company for Bea');await click('Go together with Ari');
 s=await state();assert.equal(s.dollhouse.invitations[1].status,'completed');assert.equal(s.dollhouse.residents[1].homeId,'dollhouse.lot.studio');assert.equal(s.dollhouse.residents[1].location,'dollhouse.lot.home');assert.equal(s.dollhouse.relationships[0].memories[0].kind,'home-visit');
 assert.ok(s.miniFigures.every(f=>f.z<0&&f.x<-.7));assert.equal(s.dollhouse.relationships[0].encounters,1);assert.equal(s.dollhouse.credits,original.credits);assert.equal(s.worldWallet,park);assert.deepEqual(s.dollhouse,s.save);
 assert.equal(await page.getByRole('button',{name:'Go together with Ari',exact:true}).count(),0);
 console.log('PASS actual accepted plan survived reload and quiet-time gate; completed home visit moves two miniature figures without changing homes, balances or duplicate reward');
 await click('Invite Ari to the garden');await click('Back to dollhouse');await click('Relationships · Ari');await click('Accept invitation from Bea');await click('Go together with Bea');
 s=await state();assert.equal(s.dollhouse.invitations[2].status,'completed');assert.ok(s.dollhouse.residents.every(r=>r.location==='dollhouse.venue.garden'));assert.ok(s.miniFigures.every(f=>f.z>.3));assert.equal(s.dollhouse.relationships[0].memories.at(-1).kind,'garden');assert.equal(s.dollhouse.relationships[0].encounters,2);assert.equal(s.dollhouse.credits,original.credits);assert.equal(s.worldWallet,park);assert.deepEqual(s.save,s.dollhouse);
 await page.evaluate(()=>roomTest.render());assert.equal(errors.length,0);
 console.log('PASS actual second consensual outing visibly relocates both miniature residents to garden, records exact shared memory and unchanged balances');
 // Schedule and revise a future home visit. Acceptance is visible but cannot
 // start early; the counterpart must answer the revised time.
 await click('Invite Bea to my home in one hour');await click('Back to dollhouse');
 assert.equal(await page.getByText(/Miniature calendar · upcoming outings and home visits/).count(),1);
 assert.equal(await page.getByText(/Day 1, 9:00 AM · Home visit · Ari & Bea · Awaiting reply/).count(),1);
 await click('Relationships · Bea');await click('Accept invitation from Ari');
 assert.ok(await page.getByRole('button',{name:'Go together with Ari',exact:true}).isDisabled());
 await click('Propose later time with Ari (Day 1, 10:00 AM)');
 assert.equal(await page.getByRole('button',{name:'Accept invitation from Ari',exact:true}).count(),0);
 await click('Back to dollhouse');await click('Relationships · Ari');
 await click('Accept invitation from Bea');assert.ok(await page.getByRole('button',{name:'Go together with Bea',exact:true}).isDisabled());
 await click('Back to dollhouse');await click('Enable calendar-step clock');await click('Advance one hour');await click('Relationships · Ari');
 assert.ok(await page.getByRole('button',{name:'Go together with Bea',exact:true}).isDisabled());await click('Back to dollhouse');await click('Advance one hour');await click('Relationships · Ari');
 await click('Go together with Bea');s=await state();assert.equal(s.dollhouse.invitations[3].status,'completed');assert.equal(s.dollhouse.invitations[3].revision,1);assert.equal(s.dollhouse.relationships[0].memories.at(-1).kind,'home-visit');assert.equal(s.dollhouse.relationships[0].memories.at(-1).minute,600);
 assert.deepEqual(s.dollhouse,s.save);assert.equal(s.worldWallet,park);assert.equal(s.dollhouse.credits,original.credits);
 console.log('PASS future invitation calendar, revised bilateral consent and explicit due-time start in actual miniature UI');
}finally{await browser.close()}
