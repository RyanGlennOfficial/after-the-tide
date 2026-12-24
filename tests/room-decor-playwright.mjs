// Actual Classic private Lantern Inn room decor interaction and personal save.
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
  atDecor(){const a=lanternRoom.graph.getAnchor(ROOM_DECOR_CONTROL.id);[x,z]=[a.position.x,a.position.z];yaw=Math.PI;cameraUpdate();return {target:guestRoomTarget()?.kind,safe:privateRoomValid(x,z)}},
  decor(){const d=lanternRoom.decorFrame;return {state:roomDecorState,visible:d.visible&&lanternRoom.group.visible,placement:[d.position.x,d.position.y,d.position.z],save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.roomDecor||null,wallet,bag:{...bag},active:!!lanternRoomReturn}},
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
const click=name=>page.getByRole('button',{name,exact:true}).click({timeout:45000});
const enter=async()=>{console.log('Arrival DOM',await page.evaluate(()=>({url:location.href,ready:document.readyState,intro:!!document.getElementById('intro'),button:!!document.getElementById('enter'),hidden:document.getElementById('intro')?.hidden,boot:window.RatlawBoot?.status()})));await page.locator('#enter').click({timeout:90000});await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const state=()=>page.evaluate(()=>roomTest.state());
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();console.log('PASS actual game boot');
 const before=await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');
 let s=await state();console.log('Guest room state',s);assert.equal(s.active,true);assert.equal(s.roomVisible,true);assert.equal(s.exteriorVisible,false);assert.ok(s.model>=10);
 const walls=await page.evaluate(()=>roomTest.walls());assert.equal(walls.inside,true);assert.equal(walls.table,false);assert.equal(walls.outside,false);
 await page.evaluate(()=>roomTest.render());console.log('PASS room geometry renders, walls and table block movement, exterior hidden');
 const decor=()=>page.evaluate(()=>roomTest.decor());
 let d=await decor(),initialWallet=d.wallet,initialBag=d.bag;
 assert.equal(d.visible,false);assert.equal(d.state.placement,null);
 assert.deepEqual(await page.evaluate(()=>roomTest.atDecor()),{target:'roomDecor',safe:true});
 await page.keyboard.press('e');await page.getByRole('heading',{name:'Lantern Inn · Room decor'}).waitFor({timeout:40000});
 await click('Display framed sign on the west wall');d=await decor();
 assert.equal(d.visible,true);assert.deepEqual(d.placement,[-2.15,1.85,-3.82]);assert.deepEqual(d.state,d.save);const west=d.state;
 await page.evaluate(()=>roomTest.failWrites(true));await click('Display framed sign on the east wall');d=await decor();assert.deepEqual(d.state,west);assert.deepEqual(d.save,west);assert.deepEqual(d.placement,[-2.15,1.85,-3.82]);
 assert.ok(await page.getByText('Could not save placement. Nothing changed; try again.',{exact:true}).isVisible());
 await page.evaluate(()=>roomTest.failWrites(false));await click('Display framed sign on the east wall');d=await decor();assert.deepEqual(d.placement,[2.65,1.85,-3.82]);assert.deepEqual(d.state,d.save);assert.equal(d.wallet,initialWallet);assert.deepEqual(d.bag,initialBag);
 const east=d.state;
 await click('Return to reception');d=await decor();assert.equal(d.active,false);assert.equal(d.visible,false);assert.deepEqual((await state()).position,before);
 console.log('PASS actual authored wall slots, one physical model, rejected save leaves old placement intact; safe room return and unchanged wallet/bag');
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');
 d=await decor();assert.deepEqual(d.state,east);assert.equal(d.visible,true);assert.deepEqual(d.placement,[2.65,1.85,-3.82]);
 await page.evaluate(()=>roomTest.atDecor());await page.keyboard.press('e');await click('Return framed sign to storage');d=await decor();assert.equal(d.state.placement,null);assert.deepEqual(d.state,d.save);assert.equal(d.visible,false);assert.equal(d.wallet,initialWallet);assert.deepEqual(d.bag,initialBag);
 assert.ok(await page.getByRole('button',{name:'Return framed sign to storage',exact:true}).isDisabled());
 await page.evaluate(()=>roomTest.render());assert.equal(errors.length,0);
 console.log('PASS room decor reloads at exact authored position, retrieval into room storage is idempotent and stays private');
}finally{await browser.close()}
