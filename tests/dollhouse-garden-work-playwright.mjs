// Real 3D miniature garden career shift via physical work and return.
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
const click=async name=>{const b=page.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.click({force:true,timeout:45000})};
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
 await click('Household controls');for(const name of ['Ari','Bea']){await page.getByPlaceholder('Name',{exact:true}).fill(name);await click('Create resident')}
 await page.keyboard.press('Escape');await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({state:'hidden',timeout:45000});
 await page.keyboard.press('n');let w=await world();const initial=w.state,wallet=w.wallet,[a,b]=initial.residents.map(r=>r.id);assert.equal(w.visual.selected,a);
 const planter=await page.evaluate(()=>roomTest.point(5,.55,5));
 const start=async()=>{await page.mouse.click(planter.x,planter.y);await page.waitForFunction(()=>roomTest.world().visual.travel?.action==='garden-work',{},{timeout:15000});return (await world()).visual.queue.active.id};
 const first=await start();w=await world();assert.ok(w.visual.travel.waypoints.some(p=>p.x===-6&&p.z===-1));assert.deepEqual(w.state,initial);assert.equal(w.visual.queue.active.automatic,undefined);
 await page.waitForFunction(()=>roomTest.world().visual.gardenWorking?.phase==='tend'&&roomTest.world().visual.practiceProgress.ratio>.15,{},{timeout:120000});w=await world();assert.equal(w.visual.queue.active.id,first);assert.equal(w.visual.actors[0].wateringCanVisible,true);assert.equal(w.visual.gardenWaterVisible,true);assert.equal(w.visual.practiceProgress.kind,'garden-work');assert.deepEqual(w.state,initial);
 // A second resident's manual task queues behind the physical shift and can be removed independently.
 await page.keyboard.press('n');assert.equal((await world()).visual.selected,b);await page.keyboard.press('h');w=await world();assert.ok(w.visual.queue.pending.some(v=>v.residentId===b&&v.kind==='wash'));await page.getByRole('button',{name:'Cancel Wash at basin',exact:true}).click({force:true});await page.keyboard.press('n');assert.equal((await world()).visual.selected,a);
 await page.getByRole('button',{name:'Cancel Work garden shift',exact:true}).click({force:true});w=await world();assert.equal(w.visual.gardenWaterVisible,false);assert.equal(w.visual.actors[0].wateringCanVisible,false);assert.equal(w.visual.queue.active,null);assert.deepEqual(w.state,initial);
 const second=await start();await page.waitForFunction(()=>roomTest.world().visual.gardenWorking?.phase==='return',{},{timeout:120000});w=await world();assert.equal(w.visual.queue.active.id,second);assert.equal(w.visual.actors[0].wateringCanVisible,false);assert.equal(w.visual.gardenWaterVisible,false);assert.deepEqual(w.state,initial);
 await page.evaluate(()=>roomTest.failWrites(true));await page.waitForFunction(()=>!roomTest.world().visual.gardenWorking&&!roomTest.world().visual.queue.active,{},{timeout:90000});w=await world();assert.deepEqual(w.state,initial);assert.deepEqual(w.save,initial);assert.equal(w.visual.actors[0].location,'dollhouse.lot.home');assert.equal(w.visual.gardenWaterVisible,false);
 await page.evaluate(()=>roomTest.failWrites(false));const third=await start();await page.waitForFunction(()=>roomTest.world().visual.gardenWorking?.phase==='return',{},{timeout:120000});w=await world();assert.equal(w.visual.queue.active.id,third);assert.deepEqual(w.state,initial);
 const actor=w.visual.actors[0];await page.waitForFunction(({x,z})=>{let w=roomTest.world(),r=w.visual.actors[0];return w.visual.gardenWorking?.phase==='return'&&Math.hypot(r.x-x,r.z-z)>.15},{x:actor.x,z:actor.z},{timeout:30000});
 await page.waitForFunction(()=>!roomTest.world().visual.gardenWorking&&!roomTest.world().visual.queue.active&&roomTest.world().state.careers[0]?.shifts===1,{},{timeout:90000});w=await world();
 assert.equal(w.state.careers[0].residentId,a);assert.equal(w.state.careers[0].job,'gardener');assert.equal(w.state.careers[0].shift,null);assert.equal(w.state.careers[0].lastCompletedMinute,initial.minute+60);assert.equal(w.state.minute,initial.minute+60);assert.equal(w.state.credits,initial.credits+5);assert.equal(w.state.careers.length,1);assert.equal(w.visual.actors[0].location,'dollhouse.venue.garden');assert.equal(w.visual.actors[0].x,3);assert.equal(w.visual.actors[0].z,5);assert.equal(w.state.residents[1].location,initial.residents[1].location);assert.deepEqual(w.state.skills,initial.skills);assert.deepEqual(w.state.build,initial.build);assert.deepEqual(w.state.pantries,initial.pantries);assert.equal(w.wallet,wallet);assert.deepEqual(w.save,w.state);const final=w.state;
 await page.getByText('Gardener · Apprentice · 1 completed',{exact:true}).waitFor({state:'visible',timeout:15000});
 await page.mouse.click(planter.x,planter.y);await page.waitForFunction(()=>document.querySelector('#miniature-world-hud [role="status"]').textContent.includes('Garden shift unavailable'),{},{timeout:15000});w=await world();assert.deepEqual(w.state,final);assert.equal(w.visual.queue.active,null);
 console.log('PASS real garden-bed ray and authored route, visible watering/progress, independent queued resident task, cancellation, forced rollback on return, actual return movement, one completed shift +5 private credits/60 minutes and same-day duplicate blocked');
 await page.keyboard.press('Escape');w=await world();assert.equal(w.active,false);assert.equal(w.room,true);assert.deepEqual(w.position,beforeMini);
 await page.evaluate(()=>roomTest.atDoor());await page.keyboard.press('e');assert.equal((await world()).room,false);assert.deepEqual((await state()).position,before);
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');
 w=await world();assert.deepEqual(w.state,final);assert.equal(w.visual.gardenWorking,null);assert.equal(w.visual.gardenWaterVisible,false);assert.equal(w.visual.queue.active,null);assert.equal(w.wallet,wallet);assert.equal(errors.length,0);
 await page.keyboard.press('n');await page.getByText('Gardener · Apprentice · 1 completed',{exact:true}).waitFor({state:'visible',timeout:15000});
 console.log('PASS cold owner-private garden career persistence, no phantom shift or pay, exact nested return and unchanged park wallet');
}finally{await browser.close()}
