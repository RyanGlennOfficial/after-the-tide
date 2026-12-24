// Actual miniature authored yard easel: transactional Build/Buy and physical painting.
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
  world(){return {active:!!dollhouseWorld,visual:dollhouseWorld?.snapshot(),state:dollhouseState,save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.dollhouse||null,wallet,position:[x,z,yaw,pitch],room:!!lanternRoomReturn}},
  point(x0,y0,z0){const p=new THREE.Vector3(x0,y0,z0).project(dollhouseWorld.camera),r=stage.getBoundingClientRect();return {x:r.left+(p.x+1)*r.width/2,y:r.top+(1-p.y)*r.height/2}},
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
 assert.equal(await page.evaluate(()=>roomTest.atTable()),'dollhouse');
 const world=()=>page.evaluate(()=>roomTest.world()),beforeMini=(await world()).position;
 await page.keyboard.press('e');await page.getByRole('region',{name:'Miniature Ratlaw world controls'}).waitFor({timeout:40000});
 assert.equal((await world()).active,true);assert.equal(await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).count(),0);
 await click('Household controls');await page.getByPlaceholder('Name',{exact:true}).fill('Ari');await click('Create resident');await page.keyboard.press('Escape');await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({state:'hidden',timeout:45000});
 let w=await world();const initial=w.state,wallet=w.wallet;
 const yard=await page.evaluate(()=>roomTest.point(-9.5,.14,3.2)),porch=await page.evaluate(()=>roomTest.point(-8.6,.14,.2)),easel=await page.evaluate(()=>roomTest.point(-9.5,1.17,3.2));
 const buyPreview=async()=>{await page.keyboard.press('b');await click('Buy yard easel (12 credits)');await page.mouse.click(yard.x,yard.y);await page.keyboard.press('r')};
 await buyPreview();w=await world();assert.equal(w.visual.build.ghostEasel.visible,true);assert.equal(w.visual.build.ghostEasel.x,-9.5);assert.equal(w.visual.build.ghostEasel.yaw,Math.PI/2);assert.equal(w.visual.build.easel.visible,false);assert.deepEqual(w.state,initial);
 await page.keyboard.press('Escape');w=await world();assert.equal(w.visual.build.ghostEasel.visible,false);assert.deepEqual(w.state,initial);
 await buyPreview();const purchase=page.getByRole('button',{name:'Buy and place easel (12 credits)',exact:true});assert.ok(await purchase.isEnabled());
 await page.evaluate(()=>roomTest.failWrites(true));await purchase.click({force:true});w=await world();assert.deepEqual(w.state,initial);assert.deepEqual(w.save,initial);assert.equal(w.visual.build.easel.visible,false);assert.equal(w.visual.build.ghostEasel.visible,true);
 await page.evaluate(()=>roomTest.failWrites(false));await purchase.click({force:true});w=await world();
 assert.equal(w.state.version,14);assert.equal(w.state.credits,initial.credits-12);assert.equal(w.state.build.easel.placement.cellId,'dollhouse.lot.home.easel-yard');assert.equal(w.state.build.easel.placement.rotation,1);assert.equal(w.visual.build.easel.visible,true);assert.deepEqual(w.save,w.state);assert.deepEqual(w.state.build.lamp,initial.build.lamp);assert.deepEqual(w.state.build.placement,initial.build.placement);
 const purchased=w.state;await page.keyboard.press('Escape');
 const actor=await page.evaluate(()=>roomTest.point(-6,.84,-4));await page.mouse.click(actor.x,actor.y);await page.waitForFunction(()=>roomTest.world().visual.selected!==null,{},{timeout:15000});
 await page.mouse.click(easel.x,easel.y);await page.waitForFunction(()=>roomTest.world().visual.travel?.action==='paint',{},{timeout:15000});w=await world();assert.deepEqual(w.state,purchased);assert.ok(w.visual.travel.waypoints.some(p=>p.x===-6&&p.z===-1));
 await page.mouse.click(easel.x,easel.y);await page.waitForFunction(()=>!roomTest.world().visual.travel&&!roomTest.world().visual.painting,{},{timeout:15000});assert.deepEqual((await world()).state,purchased);
 await page.mouse.click(easel.x,easel.y);await page.waitForFunction(()=>roomTest.world().visual.painting!==null,{},{timeout:120000});w=await world();assert.equal(w.visual.actors[0].brushVisible,true);assert.deepEqual(w.state,purchased);
 await page.evaluate(()=>roomTest.failWrites(true));await page.waitForFunction(()=>!roomTest.world().visual.travel&&!roomTest.world().visual.painting,{},{timeout:90000});w=await world();assert.deepEqual(w.state,purchased);assert.equal(w.visual.actors[0].brushVisible,false);assert.deepEqual(w.save,purchased);
 await page.evaluate(()=>roomTest.failWrites(false));await page.mouse.click(easel.x,easel.y);await page.waitForFunction(()=>{let w=roomTest.world();return !w.visual.travel&&!w.visual.painting&&w.state.residents[0].needs.fun===100},{},{timeout:120000});
 w=await world();assert.deepEqual(w.state.residents[0].needs,{...initial.residents[0].needs,fun:100,energy:76});assert.equal(w.state.credits,purchased.credits);assert.equal(w.state.minute,purchased.minute);assert.deepEqual(w.state.pantries,purchased.pantries);assert.deepEqual(w.save,w.state);assert.equal(w.visual.actors[0].brushVisible,false);
 await page.keyboard.press('b');assert.equal((await world()).visual.build.active,false);await page.keyboard.press('1');await page.waitForFunction(()=>roomTest.world().visual.travel!==null,{},{timeout:15000});assert.ok((await world()).visual.travel.waypoints.some(p=>p.x===-6&&p.z===-1));await page.waitForFunction(()=>{const w=roomTest.world();return !w.visual.travel&&w.visual.actors[0].x===-6&&w.visual.actors[0].z===-4},{},{timeout:120000});
 await page.keyboard.press('b');await click('Select yard easel');await page.mouse.click(porch.x,porch.y);const place=page.getByRole('button',{name:'Place easel',exact:true});assert.ok(await place.isEnabled());await place.click({force:true});w=await world();assert.equal(w.state.build.easel.placement.cellId,'dollhouse.lot.home.easel-porch');assert.equal(w.state.credits,purchased.credits);
 await page.getByRole('button',{name:'Undo easel placement',exact:true}).click({force:true});w=await world();assert.equal(w.state.build.easel.placement.cellId,'dollhouse.lot.home.easel-yard');assert.equal(w.state.build.easel.previous,null);assert.equal(w.state.credits,purchased.credits);assert.deepEqual(w.save,w.state);const final=w.state;
 await page.keyboard.press('Escape');assert.equal((await world()).visual.build.ghostVisible,false);
 console.log('PASS actual easel preview/rotate/cancel, failed purchase rollback, unique miniature purchase, physical brush activity, cancel and save failure, authored safe return, free move and one-level undo');
 await page.keyboard.press('Escape');w=await world();assert.equal(w.active,false);assert.equal(w.room,true);assert.deepEqual(w.position,beforeMini);
 await page.evaluate(()=>roomTest.atDoor());await page.keyboard.press('e');assert.equal((await world()).room,false);assert.deepEqual((await state()).position,before);
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');
 w=await world();assert.deepEqual(w.state,final);assert.equal(w.visual.build.easel.visible,true);assert.equal(w.visual.build.easel.yaw,Math.PI/2);assert.equal(w.visual.build.ghostVisible,false);assert.equal(w.visual.actors[0].brushVisible,false);assert.equal(w.wallet,wallet);assert.equal(errors.length,0);
 console.log('PASS cold restore preserves easel and completed need change, unchanged chair/lamp/park wallet and no ghost');
}finally{await browser.close()}
