// Actual physical meal preparation, carrying and dining in the movable chair.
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
const click=async name=>{const button=page.getByRole('button',{name,exact:true});await button.waitFor({state:'visible',timeout:45000});assert.ok(await button.isEnabled(),name+' is disabled');await button.click({force:true,timeout:45000})};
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
 await click('Household controls');await page.getByPlaceholder('Name',{exact:true}).fill('Ari');await click('Create resident');await click('Buy groceries (4 miniature credits) at Willow Cottage');
 await page.keyboard.press('Escape');await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({state:'hidden',timeout:45000});
 let w=await world();const wallet=w.wallet;
 const chair=await page.evaluate(()=>roomTest.point(-4.3,.49,-4.7)),windowCell=await page.evaluate(()=>roomTest.point(-3.9,.14,-3.25)),bowl=await page.evaluate(()=>roomTest.point(-5.03,.90,-5.76));
 await page.keyboard.press('b');await page.mouse.click(chair.x,chair.y);await page.mouse.click(windowCell.x,windowCell.y);await page.keyboard.press('r');
 const place=page.getByRole('button',{name:'Place chair',exact:true});assert.ok(await place.isEnabled());await place.click({force:true});w=await world();assert.equal(w.state.build.placement.cellId,'dollhouse.lot.home.chair-window');assert.equal(w.state.build.placement.rotation,1);await page.keyboard.press('Escape');
 await page.keyboard.press('n');w=await world();const initial=w.state,id=initial.residents[0].id;assert.equal(w.visual.selected,id);assert.equal(initial.pantries[0].portions,3);
 const startMeal=async()=>{await page.mouse.click(bowl.x,bowl.y);await page.waitForFunction(()=>roomTest.world().visual.cooking?.phase==='prepare',{},{timeout:90000});return (await world()).visual.queue.active.id};
 const first=await startMeal();w=await world();assert.equal(w.visual.spoonVisible,true);assert.deepEqual(w.state,initial);
 await page.waitForFunction(()=>roomTest.world().visual.cooking?.phase==='carry',{},{timeout:90000});w=await world();assert.equal(w.visual.queue.active.id,first);assert.equal(w.visual.actors[0].mealPlateVisible,true);assert.equal(w.visual.spoonVisible,false);assert.deepEqual(w.state,initial);
 const carryStart=w.visual.actors[0];await page.waitForFunction(({x,z})=>{const w=roomTest.world(),r=w.visual.actors[0];return w.visual.cooking?.phase==='carry'&&Math.hypot(r.x-x,r.z-z)>.15},{x:carryStart.x,z:carryStart.z},{timeout:30000});
 await page.getByRole('button',{name:'Cancel Prepare pantry meal',exact:true}).click({force:true});w=await world();assert.equal(w.visual.queue.active,null);assert.equal(w.visual.actors[0].mealPlateVisible,false);assert.deepEqual(w.state,initial);
 const second=await startMeal();await page.waitForFunction(()=>roomTest.world().visual.cooking?.phase==='dine',{},{timeout:90000});w=await world();assert.equal(w.visual.queue.active.id,second);assert.equal(w.visual.actors[0].dining,true);assert.equal(w.visual.actors[0].x,-3.9);assert.equal(w.visual.actors[0].z,-3.25);assert.equal(w.visual.actors[0].yaw,Math.PI/2);assert.equal(w.visual.actors[0].mealPlateVisible,true);assert.deepEqual(w.state,initial);
 await page.evaluate(()=>roomTest.failWrites(true));await page.waitForFunction(()=>!roomTest.world().visual.cooking&&!roomTest.world().visual.queue.active,{},{timeout:90000});w=await world();assert.deepEqual(w.state,initial);assert.deepEqual(w.save,initial);assert.equal(w.visual.actors[0].dining,false);assert.equal(w.visual.actors[0].mealPlateVisible,false);
 await page.evaluate(()=>roomTest.failWrites(false));const third=await startMeal();await page.waitForFunction(()=>roomTest.world().visual.cooking?.phase==='dine'&&roomTest.world().visual.actors[0].snackVisible,{},{timeout:90000});w=await world();assert.equal(w.visual.queue.active.id,third);assert.equal(w.visual.actors[0].dining,true);assert.equal(w.visual.actors[0].mealPlateVisible,true);assert.deepEqual(w.state,initial);
 await page.waitForFunction(()=>!roomTest.world().visual.cooking&&!roomTest.world().visual.queue.active&&roomTest.world().state.pantries[0].meals===1,{},{timeout:90000});w=await world();
 assert.equal(w.state.pantries[0].portions,2);assert.equal(w.state.minute,initial.minute+30);assert.equal(w.state.residents[0].needs.hunger,100);assert.equal(w.state.credits,initial.credits);assert.deepEqual(w.state.build,initial.build);assert.equal(w.visual.actors[0].mealPlateVisible,false);assert.equal(w.visual.actors[0].dining,false);assert.equal(w.visual.actors[0].x,-5.15);assert.equal(w.visual.actors[0].z,-3.25);assert.equal(w.wallet,wallet);assert.deepEqual(w.save,w.state);const final=w.state;
 console.log('PASS actual prep, moving plate through authored carry path, cancel in transit, seated rotated movable chair, forced rollback and atomic one-meal completion');
 await page.keyboard.press('Escape');w=await world();assert.equal(w.active,false);assert.equal(w.room,true);assert.deepEqual(w.position,beforeMini);
 await page.evaluate(()=>roomTest.atDoor());await page.keyboard.press('e');assert.equal((await world()).room,false);assert.deepEqual((await state()).position,before);
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');
 w=await world();assert.deepEqual(w.state,final);assert.equal(w.visual.queue.active,null);assert.equal(w.visual.actors[0].mealPlateVisible,false);assert.equal(w.visual.actors[0].dining,false);assert.equal(w.wallet,wallet);assert.equal(errors.length,0);
 console.log('PASS cold restore retains completed pantry meal and moved chair, no unfinished carried plate or phantom action; safe nested return and unchanged park wallet');
}finally{await browser.close()}
