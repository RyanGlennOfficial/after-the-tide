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
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b101-suite-display');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 const set=Storage.prototype.setItem;let blocked=false;
 window.suiteTest={
 stage(cold=false){if(cold){if(!admission||!playerIdentity)throw Error('Cold save admission missing');started=true;$('intro').hidden=true}if(!admission)admission={name:'Suite fixture visitor',complimentary:true,legacy:false};arrivalSequence=null;started=true;closePanel();devSimulationClock.setRate(0);keys.clear();const desk=lanternRoom.desk,p=destinationPoint(desk);if(!p||!valid(...p))throw Error('No reception approach');[x,z]=p;zone=desk.zone;skyState(zone);yaw=Math.atan2(desk.x-x,desk.z-z);pitch=0;third=0;scene.updateMatrixWorld(true);cameraUpdate();action(desk)},
 setup(){bag.willowDisc=1;bag.aviaryCD=1;equipped.hand='willowDisc';saveLife();refreshCarry();return{bag:{...bag},wallet}},
 walk(a,b){if(!lanternCirculationActive&&!lanternCelestialActive)throw Error('No interior');const q=[lanternCirculation.cx+a,lanternCirculation.cz+b];keys.clear();let n=0;while(Math.hypot(q[0]-x,q[1]-z)>.10&&n++<180){const d=Math.hypot(q[0]-x,q[1]-z);yaw=Math.atan2(q[0]-x,q[1]-z);keys.add('w');const dt=Math.min(.05,d/4.8);simulationTime+=dt*1000;simulationWorldStep(simulationTime,dt);if(!playerWalkable(x,z))throw Error('Crossed blocked geometry')}keys.clear();cameraUpdate();if(Math.hypot(q[0]-x,q[1]-z)>.1)throw Error('Could not reach '+a+','+b);return this.state()},
 face(h){yaw=h;pitch=0;cameraUpdate();return this.state()},
 atSlot(i){const a=lanternCelestialRoom.graph.getAnchor(HOTEL_CELESTIAL_ROOM.id+'.media.'+i);this.walk(a.position.x-lanternCirculation.cx,a.position.z-lanternCirculation.cz);yaw=0;pitch=0;cameraUpdate();return {safe:playerWalkable(x,z),target:guestRoomTarget()?.kind,slot:guestRoomTarget()?.slot}},
 state(){const t=guestRoomTarget();return {celestial:lanternCelestialActive,landing:lanternCirculationActive,state:mediaCollection,hand:equipped.hand,bag:{...bag},wallet,count:lanternCelestialRoom.suiteModels.map(h=>h.children.length),target:t?.kind,slot:t?.slot,graph:lanternCelestialRoom.graph.validate().valid,save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.mediaCollection}},
 hold(id){equip(id);return equipped.hand},
 privacy(){const old=netRole;netRole='guest';refreshSuiteMediaShelf();const hidden=lanternCelestialRoom.suiteModels.every(h=>h.children.length===0),denied=!suiteMediaAvailable()&&!interactSuiteMediaSlot({slot:0});netRole=old;refreshSuiteMediaShelf();return{hidden,denied}},
 failWrites(on){blocked=on;Storage.prototype.setItem=function(k,v){if(blocked&&k==='after-the-tide-life-v1')throw new DOMException('Fixture storage failure','QuotaExceededError');return set.call(this,k,v)}},
 render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1';const page=await browser.newPage({viewport:portrait?{width:390,height:844}:{width:1024,height:720},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.suiteTest,{},{timeout:150000,polling:200});
const click=async name=>{const b=page.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});await b.evaluate(el=>el.click())};
const enter=async()=>{console.log('Arrival DOM',await page.evaluate(()=>({url:location.href,ready:document.readyState,intro:!!document.getElementById('intro'),button:!!document.getElementById('enter'),hidden:document.getElementById('intro')?.hidden,boot:window.RatlawBoot?.status()})));await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};const state=()=>page.evaluate(()=>suiteTest.state());const shot=async name=>{const u=await page.evaluate(()=>suiteTest.render());writeFileSync(resolve(out,name+'.png'),Buffer.from(u.split(',')[1],'base64'))};
async function goSuite(cold=false){await page.evaluate(cold=>suiteTest.stage(cold),cold);await click('Enter the Inn foyer');await page.evaluate(()=>suiteTest.walk(0,-2.8));await page.evaluate(()=>suiteTest.walk(-2.65,-2.8));assert.equal((await page.evaluate(()=>suiteTest.face(Math.PI))).target,'hotelCelestialRoom');await page.keyboard.press('e');assert.equal((await state()).celestial,true);assert.equal((await state()).graph,true)}
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();await goSuite();
 const setup=await page.evaluate(()=>suiteTest.setup());assert.deepEqual(await page.evaluate(()=>suiteTest.atSlot(0)),{safe:true,target:'suiteMediaSlot',slot:0});await activate();let d=await state();assert.equal(d.state.suiteDisplay[0],'willowDisc');assert.ok(d.count[0]>=4);assert.equal(d.hand,undefined);assert.deepEqual(d.state,d.save);assert.deepEqual(d.bag,setup.bag);assert.equal(d.wallet,setup.wallet);await shot('mounted-md');
 assert.deepEqual(await page.evaluate(()=>suiteTest.privacy()),{hidden:true,denied:true});assert.equal(await page.evaluate(()=>suiteTest.hold('willowDisc')),undefined);
 await page.evaluate(()=>suiteTest.hold('aviaryCD'));assert.deepEqual(await page.evaluate(()=>suiteTest.atSlot(1)),{safe:true,target:'suiteMediaSlot',slot:1});
 await page.evaluate(()=>suiteTest.failWrites(true));await activate();d=await state();assert.equal(d.state.suiteDisplay[1],null);assert.equal(d.hand,'aviaryCD');
 await page.evaluate(()=>suiteTest.failWrites(false));await activate();d=await state();assert.equal(d.state.suiteDisplay[1],'aviaryCD');assert.ok(d.count[1]>=3);assert.deepEqual(d.state,d.save);await shot('mounted-two');
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await goSuite(true);d=await state();assert.deepEqual(d.state.suiteDisplay,['willowDisc','aviaryCD',null,null]);assert.ok(d.count[0]>=4&&d.count[1]>=3);assert.deepEqual(d.bag,setup.bag);assert.equal(d.wallet,setup.wallet);
 await page.evaluate(()=>suiteTest.atSlot(0));await activate();d=await state();assert.equal(d.state.suiteDisplay[0],null);assert.equal(d.hand,'willowDisc');assert.equal(d.count[0],0);assert.deepEqual(d.state,d.save);
 await page.evaluate(()=>suiteTest.walk(0,2.75));assert.equal((await page.evaluate(()=>suiteTest.face(0))).target,'guestRoomExit');await page.keyboard.press('e');assert.equal((await state()).landing,true);assert.deepEqual(errors,[]);console.log('PASS actual Celestial suite route, two owned media mounts, privacy, rollback, reload retrieval, safe landing and unchanged wallet/bag');
}finally{await browser.close()}
