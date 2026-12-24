// Test-only independent physical input and original car mesh rendering. Never
// enters the production car, changes production geometry, saves, or activates roads.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createPlayerCar,planCarHoodPlacement,planCarDashboardPlacement} from '../player-car-state.js';
import {createOwnershipRef} from '../identity-contract.js';
import {encodeSaveRecord} from '../save-contract.js';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep,origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const owner=createOwnershipRef('player.vehicle-browser','personal');let car=createPlayerCar(owner.id);car=planCarHoodPlacement(car,owner.id,'part.vehicle.hood.brass-leaf',{solo:true,carId:car.id});car=planCarDashboardPlacement(car,owner.id,'part.vehicle.dashboard.acorn',{solo:true,carId:car.id});
const raw=encodeSaveRecord({wallet:30,bag:{cap:1},playerCar:car,admission:{name:'Test vehicle visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}},{owner});
const fixture=async()=>{
 const {createRehearsalRoad,createVehicleRehearsal,stepVehicleRehearsal,vehicleWorldPose}=await import('./tests/support/vehicle-rehearsal-controller.js');
 const original={position:arrivalCar.position.toArray(),wallet,colliders:colliders.length,car:JSON.stringify(playerCarState),raw:localStorage.getItem('after-the-tide-life-v1')};
 const definition={id:'road.fixture.vehicle',regionId:'wildlands',frame:{x:0,y:0,z:0,yaw:0},bounds:{minX:-6,maxX:6,minZ:-5,maxZ:25},parking:{id:'anchor.fixture.vehicle.parking',x:0,z:0,yaw:0},obstacles:[{id:'obstacle.fixture.closed-lane',x:0,z:12,yaw:0,halfWidth:2,halfLength:.5}]};
 let road=createRehearsalRoad(definition),state=createVehicleRehearsal({car:playerCarState,ownerId:playerOwnership.id,solo:true,road});if(!state)throw Error('Test car access rejected');
 const localScene=new THREE.Scene(),world=new THREE.Group();localScene.add(world);localScene.background=new THREE.Color(0x99b7bc);localScene.add(new THREE.HemisphereLight(0xfff8df,0x60747e,2));const sun=new THREE.DirectionalLight(0xfff4d8,2.2);sun.position.set(6,14,-5);localScene.add(sun);
 const ground=new THREE.Mesh(new THREE.BoxGeometry(12,.05,30),new THREE.MeshStandardMaterial({color:0x50585b}));ground.position.set(0,-.035,10);world.add(ground);
 const stripe=new THREE.Mesh(new THREE.BoxGeometry(.08,.015,29),new THREE.MeshStandardMaterial({color:0xf7e6af}));stripe.position.set(-5.8,0,10);world.add(stripe);const stripe2=stripe.clone();stripe2.position.x=5.8;world.add(stripe2);
 const obstacle=new THREE.Mesh(new THREE.BoxGeometry(4,1,1),new THREE.MeshStandardMaterial({color:0xbc7850}));obstacle.position.set(0,.5,12);world.add(obstacle);
 const vehicle=arrivalCar.clone(true);vehicle.name='test-only-vehicle-rehearsal-clone';world.add(vehicle);
 const view=new THREE.PerspectiveCamera(50,renderer.domElement.width/renderer.domElement.height,.1,120);const pressed=new Set();
 function key(e){if(!['w','a','s','d',' '].includes(e.key.toLowerCase()))return;e.preventDefault();e.stopImmediatePropagation();if(e.type==='keydown')pressed.add(e.key.toLowerCase());else pressed.delete(e.key.toLowerCase())}
 window.addEventListener('keydown',key,true);window.addEventListener('keyup',key,true);
 function draw(){const f=road.frame;world.position.set(f.x,f.y,f.z);world.rotation.y=f.yaw;vehicle.position.set(state.pose.x,0,state.pose.z);vehicle.rotation.y=state.pose.yaw;let cp=world.localToWorld(new THREE.Vector3(14,20,-7)),look=world.localToWorld(new THREE.Vector3(0,0,10));view.position.copy(cp);view.lookAt(look);view.updateMatrixWorld();localScene.updateMatrixWorld(true);renderer.render(localScene,view);return renderer.domElement.toDataURL('image/png')}
 renderVisit=()=>{};document.getElementById('intro').hidden=true; // test-only canvas, original game not entered
 function snapshot(){const p=vehicleWorldPose(road,state),mesh=vehicle.getWorldPosition(new THREE.Vector3());return {state,p,mesh:mesh.toArray(),yaw:vehicle.rotation.y+world.rotation.y,hood:vehicle.getObjectByName('player-car-hood-ornament')?.userData.partId,dashboard:vehicle.getObjectByName('player-car-dashboard-keepsake')?.userData.partId,original:{position:arrivalCar.position.toArray(),wallet,colliders:colliders.length,car:JSON.stringify(playerCarState),raw:localStorage.getItem('after-the-tide-life-v1')},originalExpected:original}}
 window.vehicleRehearsal={snapshot,frame:draw,advance(n){let input={throttle:(pressed.has('w')?1:0)-(pressed.has('s')?1:0),steer:(pressed.has('d')?1:0)-(pressed.has('a')?1:0),brake:pressed.has(' ')};for(let i=0;i<n;i++)state=stepVehicleRehearsal(road,state,input,1/60,{ownerId:playerOwnership.id,solo:true});draw();return snapshot()},relocate(){road=createRehearsalRoad({...definition,regionId:'world-ocean',frame:{x:100,y:15,z:300,yaw:Math.PI/2}});state=createVehicleRehearsal({car:playerCarState,ownerId:playerOwnership.id,solo:true,road,prior:state});draw();return snapshot()},recover(){state=createVehicleRehearsal({car:playerCarState,ownerId:playerOwnership.id,solo:true,road,prior:{...state,pose:{x:999,z:999,yaw:0}}});draw();return snapshot()}};
 draw();
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.addInitScript(raw=>{if(window.top===window&&location.hostname==='ratlaw.test')localStorage.setItem('after-the-tide-life-v1',raw)},raw);
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.vehicleRehearsal,{},{timeout:150000});
 let first=await page.evaluate(()=>vehicleRehearsal.snapshot()),image=await page.evaluate(()=>vehicleRehearsal.frame());assert.ok(image.startsWith('data:image/png'));assert.equal(first.hood,'part.vehicle.hood.brass-leaf');assert.equal(first.dashboard,'part.vehicle.dashboard.acorn');
 await page.keyboard.down('w');let forward=await page.evaluate(()=>vehicleRehearsal.advance(120));await page.keyboard.up('w');assert.ok(forward.state.pose.z>4);assert.notEqual(await page.evaluate(()=>vehicleRehearsal.frame()),image);assert.deepEqual(forward.mesh,[forward.p.x,forward.p.y,forward.p.z]);
 await page.keyboard.down('w');await page.keyboard.down('d');let turn=await page.evaluate(()=>vehicleRehearsal.advance(50));await page.keyboard.up('d');await page.keyboard.up('w');assert.ok(turn.state.pose.x>0&&turn.state.pose.yaw>0);
 await page.keyboard.down(' ');let brake=await page.evaluate(()=>vehicleRehearsal.advance(90));await page.keyboard.up(' ');assert.equal(brake.state.speed,0);
 await page.keyboard.down('s');let reverse=await page.evaluate(()=>vehicleRehearsal.advance(90));await page.keyboard.up('s');assert.ok(reverse.state.pose.z<brake.state.pose.z);let moved=await page.evaluate(()=>vehicleRehearsal.relocate());assert.deepEqual(moved.state.pose,reverse.state.pose);assert.equal(moved.p.regionId,'world-ocean');assert.ok(Math.abs(moved.mesh[0]-moved.p.x)<1e-8&&Math.abs(moved.mesh[2]-moved.p.z)<1e-8);
 let recovered=await page.evaluate(()=>vehicleRehearsal.recover());assert.equal(recovered.state.recovered,true);assert.deepEqual(recovered.state.pose,{x:0,z:0,yaw:0});await page.keyboard.down('w');let blocked=await page.evaluate(()=>vehicleRehearsal.advance(600));await page.keyboard.up('w');assert.equal(blocked.state.blocked,true);assert.equal(blocked.state.speed,0);assert.ok(blocked.state.pose.z<9.45);assert.deepEqual(blocked.original,blocked.originalExpected);assert.equal(errors.length,0);console.log('PASS test-only real keyboard input, original customized car clone visibly moves/steers/brakes/reverses, relocates and stops at test obstacle after safe recovery; original parked car and save untouched');
}finally{await browser.close()}
