// Actual Classic private Lantern Inn room decor interaction and personal save.
// Test-only admission and position fixture moves to the existing physical desk;
// external feeds are blocked, no public multiplayer or remote provider claim.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b99-disc-display');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 const set=Storage.prototype.setItem;let blocked=false;
 window.roomTest={
  openDesk(){if(!admission)admission={name:'Test Visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;jump(3);if(!lanternRoom)throw Error('Inn room not built');let d=lanternRoom.desk;const candidates=[[d.x,d.z],[d.x,d.z-1],[d.x,d.z+1],[d.x-1,d.z],[d.x+1,d.z]];let q=candidates.find(o=>valid(...o));if(!q)throw Error('No safe desk approach');[x,z]=q;zone=3;cameraUpdate();hotelPanel();return [x,z]},

  setupMedia(){bag.willowDisc=1;bag.aviaryCD=1;equipped.hand='willowDisc';saveLife();refreshCarry();return {bag:{...bag},wallet};},
  shelved(){return {state:mediaCollection,hand:equipped.hand,bag:{...bag},wallet,display:lanternRoom.displayModels.map(h=>h.children.map(c=>c.userData.collectibleMedia||c.name)),count:lanternRoom.displayModels.map(h=>h.children.length),target:guestRoomTarget()?.kind,slot:guestRoomTarget()?.slot,save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.mediaCollection,roomVisible:lanternRoom.group.visible};},
  atSlot(i){const a=lanternRoom.graph.getAnchor('room.lantern-inn.media.'+i);[x,z]=[a.position.x,a.position.z];yaw=0;pitch=0;cameraUpdate();return {safe:privateRoomValid(x,z),target:guestRoomTarget()?.kind,slot:guestRoomTarget()?.slot}},
  hold(id){equip(id);return equipped.hand},
  far(){x=lanternRoom.cx;z=lanternRoom.cz-2.7;yaw=Math.PI;cameraUpdate();return guestRoomTarget()?.kind},
  state(){return {active:!!lanternRoomReturn,roomVisible:lanternRoom?.group.visible,exteriorVisible:lanternRoom?.exterior.visible,modal:modalKind,position:[x,z],worldWallet:wallet,dollhouse:dollhouseState,pending:dollhousePending,target:guestRoomTarget()?.kind,model:lanternRoom?.group.children.length,miniFigures:[...lanternRoom?.miniatureResidents.values()||[]].map(r=>({visible:r.group.visible,x:r.group.position.x,z:r.group.position.z,heading:r.group.rotation.y})),miniLots:[...lanternRoom?.miniatureLots.entries()||[]].map(([id,r])=>({id,flower:r.flowers.visible,bench:r.bench.visible,roof:r.roof.material.color.getHex()})),save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.dollhouse||null};},
  atDecor(){const a=lanternRoom.graph.getAnchor(ROOM_DECOR_CONTROL.id);[x,z]=[a.position.x,a.position.z];yaw=Math.PI;cameraUpdate();return {target:guestRoomTarget()?.kind,safe:privateRoomValid(x,z)}},
  decor(){const d=lanternRoom.decorFrame;return {state:roomDecorState,visible:d.visible&&lanternRoom.group.visible,placement:[d.position.x,d.position.y,d.position.z],save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.roomDecor||null,wallet,bag:{...bag},active:!!lanternRoomReturn,empty:lanternRoom.emptyMount.visible,target:guestRoomTarget()?.kind,targetName:guestRoomTarget()?.name}},
  walkWest(){const a=lanternRoom.graph.getAnchor(ROOM_DECOR_WEST_MOUNT.id);const points=[[lanternRoom.cx,a.position.z],[a.position.x,a.position.z]];keys.clear();let count=0;for(const q of points){let n=0;while(Math.hypot(q[0]-x,q[1]-z)>.10&&n++<160){const d=Math.hypot(q[0]-x,q[1]-z),dt=Math.min(.05,d/4.8);yaw=Math.atan2(q[0]-x,q[1]-z);keys.add('w');simulationTime+=dt*1000;simulationWorldStep(simulationTime,dt);if(!privateRoomValid(x,z))throw Error('Walk crossed private collision');count++;}keys.clear();if(Math.hypot(q[0]-x,q[1]-z)>.10)throw Error('West mount blocked');}yaw=Math.PI;pitch=0;cameraUpdate();return {steps:count,target:guestRoomTarget()?.kind,valid:privateRoomValid(x,z)};},
  wallVisual(){cameraUpdate();scene.updateMatrixWorld(true);const m=lanternRoom.group.getObjectByName('inn-west-mount-plaque'),samples=[...[-.21,0,.21].flatMap(a=>[-.105,0,.105].map(b=>[a,b,.002])),...[-.26,.26].flatMap(a=>[-.145,.145].map(b=>[a,b,-.0025]))];return samples.map(([a,b,c])=>{const q=m.localToWorld(new THREE.Vector3(a,b,c)),d=q.clone().sub(camera.position),hit=new THREE.Raycaster(camera.position,d.clone().normalize(),0,d.length()+.03).intersectObject(lanternRoom.group,true)[0];return {local:[a,b,c],screen:q.clone().project(camera).toArray(),visible:hit?.object.parent===m};});},
  portraitMountPose(){const pos=[lanternRoom.cx-2.16,lanternRoom.cz-2.77];if(!privateRoomValid(...pos))throw Error('QA portrait mount pose not walkable');[x,z]=pos;yaw=Math.PI;pitch=0;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();cameraUpdate();return {target:guestRoomTarget()?.kind,aspect:camera.aspect};},

 atTable(){const a=lanternRoom.graph.getAnchor(DOLLHOUSE_IDS.returnAnchor);[x,z]=[a.position.x,a.position.z];yaw=Math.PI;cameraUpdate();return guestRoomTarget()?.kind},
  atDoor(){x=lanternRoom.cx;z=lanternRoom.cz+2.6;yaw=0;cameraUpdate();return guestRoomTarget()?.kind},
  walls(){return {inside:privateRoomValid(lanternRoom.cx,lanternRoom.cz+2.6),table:privateRoomValid(lanternRoom.cx-2.15,lanternRoom.cz-.25),outside:privateRoomValid(lanternRoom.cx+5,lanternRoom.cz),parkValid:valid(lanternRoom.cx+5,lanternRoom.cz)}},
  render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png');},
  failWrites(on){blocked=on;Storage.prototype.setItem=function(k,v){if(blocked&&k==='after-the-tide-life-v1')throw new DOMException('Fixture storage failure','QuotaExceededError');return set.call(this,k,v)}}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1';const page=await browser.newPage({viewport:portrait?{width:390,height:844}:{width:1024,height:720},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.roomTest,{},{timeout:150000,polling:200});
const click=async name=>{const b=page.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});await b.evaluate(el=>el.click())};
const enter=async()=>{console.log('Arrival DOM',await page.evaluate(()=>({url:location.href,ready:document.readyState,intro:!!document.getElementById('intro'),button:!!document.getElementById('enter'),hidden:document.getElementById('intro')?.hidden,boot:window.RatlawBoot?.status()})));await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};const state=()=>page.evaluate(()=>roomTest.state());const shot=async name=>{const u=await page.evaluate(()=>roomTest.render());writeFileSync(resolve(out,name+'.png'),Buffer.from(u.split(',')[1],'base64'))};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();console.log('PASS actual game boot');

 const before=await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');assert.equal((await state()).active,true);
 const setup=await page.evaluate(()=>roomTest.setupMedia());let r=await page.evaluate(()=>roomTest.atSlot(0));assert.deepEqual(r,{safe:true,target:'roomMediaSlot',slot:0});await activate();let d=await page.evaluate(()=>roomTest.shelved());assert.equal(d.state.display[0],'willowDisc');assert.equal(d.hand,undefined);assert.ok(d.count[0]>=4);assert.deepEqual(d.state,d.save);assert.deepEqual(d.bag,setup.bag);assert.equal(d.wallet,setup.wallet);await shot('mounted-md');
 assert.equal(await page.evaluate(()=>roomTest.hold('willowDisc')),undefined);
 await page.evaluate(()=>roomTest.hold('aviaryCD'));r=await page.evaluate(()=>roomTest.atSlot(1));assert.deepEqual(r,{safe:true,target:'roomMediaSlot',slot:1});
 await page.evaluate(()=>roomTest.failWrites(true));await activate();d=await page.evaluate(()=>roomTest.shelved());assert.equal(d.state.display[1],null);assert.equal(d.hand,'aviaryCD');assert.equal(d.count[1],0);
 await page.evaluate(()=>roomTest.failWrites(false));await activate();d=await page.evaluate(()=>roomTest.shelved());assert.equal(d.state.display[1],'aviaryCD');assert.ok(d.count[1]>=3);assert.equal(d.hand,undefined);assert.deepEqual(d.state,d.save);await shot('mounted-two-discs');
 assert.notEqual(await page.evaluate(()=>roomTest.far()),'roomMediaSlot');
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');
 d=await page.evaluate(()=>roomTest.shelved());assert.deepEqual(d.state.display,['willowDisc','aviaryCD',null,null]);assert.ok(d.count[0]>=4&&d.count[1]>=3);assert.deepEqual(d.bag,setup.bag);assert.equal(d.wallet,setup.wallet);
 await page.evaluate(()=>roomTest.atSlot(0));await activate();d=await page.evaluate(()=>roomTest.shelved());assert.equal(d.state.display[0],null);assert.equal(d.count[0],0);assert.equal(d.hand,'willowDisc');assert.deepEqual(d.state,d.save);await shot('retrieved-md');assert.equal(errors.length,0);
 console.log('PASS actual private shelf: two editions mounted, physical display and carry exclusion, rollback, reload/retrieval, unchanged inventory and wallet.');
}finally{await browser.close()}
