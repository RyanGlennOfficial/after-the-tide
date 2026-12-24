// Actual nested miniature resident action queues, ordering, cancellation and execution.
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
 await click('Move Bea to Artist House');await page.keyboard.press('Escape');await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({state:'hidden',timeout:45000});
 let w=await world();const original=w.state,wallet=w.wallet,[ari,bea]=w.state.residents.map(r=>r.id);
 const ap=await page.evaluate(()=>roomTest.point(-6,.84,-4)),bp=await page.evaluate(()=>roomTest.point(0,.84,-5)),garden=await page.evaluate(()=>roomTest.point(3,.22,5));
 console.log('Ari projected pointer target',await page.evaluate(p=>({point:p,element:document.elementFromPoint(p.x,p.y)?.outerHTML.slice(0,180),actors:roomTest.world().visual.actors}),ap));
 await page.mouse.click(ap.x,ap.y);console.log('Ari selection', (await world()).visual.selected);await page.waitForFunction(id=>roomTest.world().visual.selected===id,ari,{timeout:15000});
 await page.mouse.click(garden.x,garden.y);await page.keyboard.press('2');await page.keyboard.press('r');await page.keyboard.press('3');
 w=await world();assert.equal(w.visual.queue.active.residentId,ari);assert.deepEqual(w.visual.queue.pending.map(v=>v.kind==='rest'?'rest':v.target),['dollhouse.lot.studio','rest','dollhouse.lot.lake']);
 const queuePanel=page.getByRole('region',{name:'Selected resident action queue'});
 const move=queuePanel.getByRole('button',{name:'Move Rest at bed earlier',exact:true});assert.ok(await move.isEnabled());await move.click({force:true});
 w=await world();assert.deepEqual(w.visual.queue.pending.filter(v=>v.residentId===ari).map(v=>v.kind==='rest'?'rest':v.target),['rest','dollhouse.lot.studio','dollhouse.lot.lake']);
 await queuePanel.getByRole('button',{name:'Cancel Walk to Lake Cabin',exact:true}).click({force:true});
 await queuePanel.getByRole('button',{name:'Cancel Walk to Artist House',exact:true}).click({force:true});
 assert.ok((await world()).visual.queue.pending.filter(v=>v.residentId===ari).every(v=>v.kind==='rest'));
 await page.mouse.click(bp.x,bp.y);await page.waitForFunction(id=>roomTest.world().visual.selected===id,bea,{timeout:15000});await page.keyboard.press('3');
 w=await world();assert.ok(w.visual.queue.pending.some(v=>v.residentId===bea&&v.target==='dollhouse.lot.lake')||w.visual.queue.active?.residentId===bea);
 console.log('PASS actual selected resident queues, visible reorder/cancel, independent second resident intent');
 await page.waitForFunction(()=>{const w=roomTest.world();return !w.visual.queue.active&&!w.visual.queue.pending.length&&w.state.residents[0].needs.energy===100&&w.state.residents[1].location==='dollhouse.lot.lake'},{},{timeout:160000});
 w=await world();assert.equal(w.state.residents[0].location,'dollhouse.lot.home');assert.equal(w.state.residents[1].homeId,'dollhouse.lot.studio');assert.deepEqual(w.save,w.state);assert.equal(w.wallet,wallet);assert.equal(w.state.minute,original.minute);assert.equal(w.state.credits,original.credits);
 await page.keyboard.press('4');await page.waitForFunction(()=>roomTest.world().visual.queue.active?.kind==='walk',{},{timeout:15000});await queuePanel.getByRole('button',{name:'Cancel Walk to Garden',exact:true}).click({force:true});
 w=await world();assert.equal(w.visual.queue.active,null);assert.equal(w.state.residents[1].location,'dollhouse.lot.lake');
 await page.keyboard.press('Escape');w=await world();assert.equal(w.active,false);assert.equal(w.room,true);assert.deepEqual(w.position,beforeMini);assert.equal(errors.length,0);
 console.log('PASS queued physical actions execute in order and persist only completion, active cancel leaves prior location; safe nested return and unchanged park balance');
}finally{await browser.close()}
