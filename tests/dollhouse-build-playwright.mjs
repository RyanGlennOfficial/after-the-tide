// Actual physical Build mode, chair preview/rotate/cancel/undo, durable transform and route.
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
  rays(point){const w=dollhouseWorld,sc=w.scene,c=w.camera,r=stage.getBoundingClientRect(),ray=new THREE.Raycaster(),list=[],chair=[];sc.updateMatrixWorld(true);c.updateMatrixWorld();sc.traverse(o=>{if(!o.isMesh||!['easel','fridge','bed','chair','sink','toilet','lamp','resident','destination'].some(k=>o.userData[k]))return;for(let p=o;p;p=p.parent)if(!p.visible)return;list.push(o);if(o.userData.chair)chair.push(o)});function hits(px,py){ray.setFromCamera(new THREE.Vector2((px-r.left)/r.width*2-1,-(py-r.top)/r.height*2+1),c);return ray.intersectObjects(list,false).map(h=>({owner:Object.keys(h.object.userData).find(k=>['easel','fridge','bed','chair','sink','toilet','lamp','resident','destination'].includes(k)),type:h.object.geometry.type,d:h.distance,point:h.point.toArray()}))}const candidates=[];for(const o of chair){let g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();let b=g.boundingBox,m=b.getCenter(new THREE.Vector3()),size=b.getSize(new THREE.Vector3());for(let i of [-.3,0,.3])for(let j of [-.3,0,.3])for(let k of [-.3,0,.3]){let p=m.clone().add(new THREE.Vector3(i*size.x,j*size.y,k*size.z));o.localToWorld(p);let v=p.project(c),px=Math.round(r.left+(v.x+1)*r.width/2),py=Math.round(r.top+(1-v.y)*r.height/2);if(px<2||py<2||px>innerWidth-2||py>innerHeight-2||document.elementFromPoint(px,py)!==stage)continue;let front=hits(px,py)[0];if(front?.owner==='chair'&&[[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([dx,dy])=>hits(px+dx,py+dy)[0]?.owner==='chair'))candidates.push({x:px,y:py,first:front,sampleType:o.geometry.type});}}
   return {point,oldHits:hits(point.x,point.y),oldDomHit:document.elementFromPoint(point.x,point.y)?.id,chairCandidates:candidates.slice(0,12),count:candidates.length,camera:[c.left,c.right,c.top,c.bottom],version:dollhouseState.version}
  },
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
 let w=await world();const initial=w.state,wallet=w.wallet,old=w.state.build.placement;
 const chair=await page.evaluate(()=>roomTest.point(-4.3,.54,-4.5)),cell=await page.evaluate(()=>roomTest.point(-3.9,.14,-3.25)),moved=await page.evaluate(()=>roomTest.point(-3.9,.54,-3.25));
 const build=()=>page.keyboard.press('b'),selectChair=()=>page.mouse.click(chair.x,chair.y),previewCell=()=>page.mouse.click(cell.x,cell.y);
 await build();await selectChair();await previewCell();await page.keyboard.press('r');w=await world();
 assert.equal(w.visual.build.ghostVisible,true);assert.deepEqual(w.visual.build.ghost,{x:-3.9,z:-3.25,yaw:Math.PI/2});assert.deepEqual(w.visual.build.chair,{x:-4.3,z:-4.7,yaw:0});assert.deepEqual(w.state,initial);
 await page.keyboard.press('Escape');w=await world();assert.equal(w.visual.build.active,false);assert.equal(w.visual.build.ghostVisible,false);assert.deepEqual(w.state,initial);
 await build();await selectChair();await previewCell();await page.keyboard.press('r');
 const place=page.getByRole('button',{name:'Place chair',exact:true});assert.ok(await place.isEnabled());
 await page.evaluate(()=>roomTest.failWrites(true));await place.click({force:true});w=await world();assert.deepEqual(w.state,initial);assert.deepEqual(w.save,initial);assert.deepEqual(w.visual.build.chair,{x:-4.3,z:-4.7,yaw:0});assert.equal(w.visual.build.ghostVisible,true);
 await page.evaluate(()=>roomTest.failWrites(false));await place.click({force:true});w=await world();assert.equal(w.state.version,18);assert.equal(w.state.build.placement.rotation,1);assert.equal(w.state.build.placement.cellId,'dollhouse.lot.home.chair-window');assert.deepEqual(w.state.build.previous,old);assert.deepEqual(w.visual.build.chair,{x:-3.9,z:-3.25,yaw:Math.PI/2});assert.deepEqual(w.save,w.state);
 await page.getByRole('button',{name:'Undo chair placement',exact:true}).click({force:true});w=await world();assert.deepEqual(w.state.build.placement,old);assert.deepEqual(w.visual.build.chair,{x:-4.3,z:-4.7,yaw:0});assert.equal(w.state.build.previous,null);
 await previewCell();await page.keyboard.press('r');await place.click({force:true});w=await world();const placed=w.state.build;assert.equal(placed.placement.rotation,1);assert.deepEqual(w.save,w.state);
 await page.keyboard.press('Escape');w=await world();assert.equal(w.visual.build.active,false);assert.equal(w.visual.build.ghostVisible,false);
 const actor=await page.evaluate(()=>roomTest.point(-6,.84,-4));await page.mouse.click(actor.x,actor.y);await page.waitForFunction(()=>roomTest.world().visual.selected!==null,{},{timeout:15000});
 const ray=await page.evaluate(p=>roomTest.rays(p),moved),pick=ray.chairCandidates.find(p=>p.first.type==='BoxGeometry');assert.ok(pick,'No robust stage-visible solid chair ray after actual placement');console.log('Actual moved chair ray replaces legacy occluded seat point',JSON.stringify({old:ray.oldHits.slice(0,4),pick,count:ray.count}));await page.mouse.click(pick.x,pick.y);await page.waitForFunction(()=>roomTest.world().visual.travel?.action==='read',{},{timeout:15000});w=await world();assert.equal(w.visual.travel.waypoints.at(-1).z,-3.25);await page.keyboard.press('b');assert.equal((await world()).visual.build.active,false);
 await page.waitForFunction(()=>roomTest.world().visual.reading!==null,{},{timeout:90000});w=await world();assert.equal(w.visual.actors[0].seated,true);assert.equal(w.visual.actors[0].yaw,Math.PI/2);
 await page.waitForFunction(()=>{const w=roomTest.world();return !w.visual.reading&&!w.visual.travel&&!w.visual.queue.active&&w.state.residents[0].needs.fun===98},{},{timeout:90000});w=await world();assert.equal(w.wallet,wallet);assert.equal(w.state.credits,initial.credits);assert.equal(w.state.minute,initial.minute);assert.deepEqual(w.state.build,placed);assert.deepEqual(w.save,w.state);
 console.log('PASS real chair and floor-cell preview, rotation, cancel, failed-write rollback, placement/undo and transformed physical reading route/pose');
 await page.keyboard.press('Escape');w=await world();assert.equal(w.active,false);assert.equal(w.room,true);assert.deepEqual(w.position,beforeMini);
 await page.evaluate(()=>roomTest.atDoor());await page.keyboard.press('e');assert.equal((await world()).room,false);assert.deepEqual((await state()).position,before);
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');
 w=await world();assert.deepEqual(w.state.build,placed);assert.deepEqual(w.visual.build.chair,{x:-3.9,z:-3.25,yaw:Math.PI/2});assert.equal(w.visual.build.ghostVisible,false);assert.equal(w.state.residents[0].needs.fun,98);assert.equal(w.wallet,wallet);assert.equal(errors.length,0);
 console.log('PASS cold restore retains exact chair transform and completed need change, no ghost or funds effect; exact nested return');
}finally{await browser.close()}
