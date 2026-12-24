// World-first household free will via actual queued physical needs actions.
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
 await click('Household controls');
 for(const name of ['Ari','Bea']){await page.getByPlaceholder('Name',{exact:true}).fill(name);await click('Create resident')}
 await click('Pause autonomy for Bea');await click('Enable calendar-step clock');for(let i=0;i<6;i++)await click('Advance one hour');
 await page.keyboard.press('Escape');await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({state:'hidden',timeout:45000});
 let w=await world();const initial=w.state,wallet=w.wallet,[ari,bea]=initial.residents;
 assert.equal(initial.worldAutonomy,false);assert.equal(ari.needs.hunger,32);assert.equal(bea.autonomy,false);assert.equal(w.visual.autonomyEnabled,false);
 await page.keyboard.press('n');assert.equal((await world()).visual.selected,ari.id);
 const enable=page.getByRole('button',{name:'Enable free will',exact:true}),pause=page.getByRole('button',{name:'Pause free will',exact:true});
 await page.evaluate(()=>roomTest.failWrites(true));await enable.click({force:true});w=await world();assert.deepEqual(w.state,initial);assert.equal(w.visual.autonomyEnabled,false);
 await page.evaluate(()=>roomTest.failWrites(false));await enable.click({force:true});await page.waitForFunction(()=>roomTest.world().visual.queue.active?.automatic===true,{},{timeout:30000});w=await world();assert.equal(w.visual.queue.active.residentId,ari.id);assert.equal(w.visual.queue.active.kind,'eat');assert.deepEqual(w.state.residents,initial.residents);assert.equal(w.state.worldAutonomy,true);
 await page.getByRole('button',{name:'Cancel Eat at fridge',exact:true}).click({force:true});w=await world();assert.equal(w.visual.queue.active,null);assert.deepEqual(w.state.residents,initial.residents);
 // Cancellation must suppress immediate retry; test actual animation ticks rather than a synthetic state write.
 await page.waitForTimeout(3000);assert.equal((await world()).visual.queue.active,null);
 await pause.click({force:true});await enable.click({force:true});await page.waitForFunction(()=>roomTest.world().visual.queue.active?.automatic===true,{},{timeout:30000});
 await page.keyboard.press('n');assert.equal((await world()).visual.selected,bea.id);await page.keyboard.press('h');
 await page.waitForFunction(()=>{let q=roomTest.world().visual.queue.active;return q?.kind==='wash'&&!q.automatic},{},{timeout:15000});w=await world();assert.equal(w.visual.queue.active.residentId,bea.id);assert.deepEqual(w.state.residents[0],ari);
 await page.waitForFunction(()=>!roomTest.world().visual.queue.active&&roomTest.world().state.residents[1].needs.hygiene===91,{},{timeout:90000});w=await world();assert.deepEqual(w.state.residents[0],ari);
 await pause.click({force:true});const beforeEat=(await world()).state;await enable.click({force:true});await page.waitForFunction(()=>roomTest.world().visual.eating!==null,{},{timeout:90000});assert.equal((await world()).visual.eating.resident,ari.id);
 await page.evaluate(()=>roomTest.failWrites(true));await page.waitForFunction(()=>!roomTest.world().visual.eating&&!roomTest.world().visual.queue.active,{},{timeout:90000});w=await world();assert.deepEqual(w.state.residents,beforeEat.residents);assert.equal(w.visual.actors.find(a=>a.id===ari.id).snackVisible,false);
 await page.evaluate(()=>roomTest.failWrites(false));await pause.click({force:true});await enable.click({force:true});
 await page.waitForFunction(()=>roomTest.world().visual.eating!==null,{},{timeout:90000});await page.waitForFunction(()=>roomTest.world().visual.actors.find(a=>a.id===roomTest.world().state.residents[0].id).snackVisible,{},{timeout:30000});w=await world();assert.equal(w.visual.queue.active.automatic,true);assert.deepEqual(w.state.residents,beforeEat.residents);
 await page.waitForFunction(()=>roomTest.world().state.residents[0].needs.hunger===57&&!roomTest.world().visual.queue.active,{},{timeout:90000});await pause.click({force:true});w=await world();
 assert.deepEqual(w.state.residents[0].needs,{...ari.needs,hunger:57});assert.deepEqual(w.state.residents[1],beforeEat.residents[1]);assert.equal(w.wallet,wallet);assert.equal(w.state.credits,initial.credits);assert.equal(w.state.minute,initial.minute);assert.deepEqual(w.state.build,initial.build);assert.deepEqual(w.state.pantries,initial.pantries);assert.deepEqual(w.save,w.state);
 console.log('PASS actual opted-in free-will need action, explicit cancel cooldown, manual cross-resident priority, opted-out resident stays autonomous-idle, save rollback and completed snack only');
 await click('Household controls');await click('Pause autonomy for Ari');await page.keyboard.press('Escape');await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({state:'hidden',timeout:45000});await enable.click({force:true});w=await world();const final=w.state;assert.equal(final.worldAutonomy,true);assert.equal(final.residents.every(r=>!r.autonomy),true);
 await page.keyboard.press('Escape');w=await world();assert.equal(w.active,false);assert.equal(w.room,true);assert.deepEqual(w.position,beforeMini);
 await page.evaluate(()=>roomTest.atDoor());await page.keyboard.press('e');assert.equal((await world()).room,false);assert.deepEqual((await state()).position,before);
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');
 w=await world();assert.deepEqual(w.state,final);assert.equal(w.visual.autonomyEnabled,true);assert.equal(w.visual.queue.active,null);assert.equal(w.visual.queue.pending.length,0);assert.equal(w.wallet,wallet);assert.equal(errors.length,0);
 console.log('PASS cold restore preserves free-will preference, completed need and per-resident opt-out, no replay or park wallet change');
}finally{await browser.close()}
