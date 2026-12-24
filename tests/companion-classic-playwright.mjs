// Actual Classic adoption desk, private physical rabbit, E care, held movement,
// explicit home return and exact cold save restoration. No public WebRTC/feeds.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {encodeSaveRecord} from '../save-contract.js';
import {createRoomDecor,placeRoomDecor,ROOM_DECOR_ROOM,ROOM_DECOR_SLOTS} from '../room-decor-state.js';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',key='after-the-tide-life-v1';
const originalAdoptions={'farm-Pip':{id:'farm-Pip',name:'Pip',species:'Rabbit',adopter:'QA',date:'2026-01-01T00:00:00Z',price:30}};
const expectedOwner='player.companion-room.qa';
const roomDecor=placeRoomDecor(createRoomDecor(expectedOwner),expectedOwner,ROOM_DECOR_SLOTS[0].id,{roomId:ROOM_DECOR_ROOM,solo:true});
const seed=encodeSaveRecord({wallet:30,bag:{},adoptions:originalAdoptions,completed:{},roomDecor,admission:{name:'QA companion guest',issued:'2026-01-01T00:00:00Z'}},{owner:{id:expectedOwner,scope:'personal'}});
const fixture=()=>{
 const set=Storage.prototype.setItem;let blocked=false;
 renderVisit=()=>camera.updateMatrixWorld();
 function place(xx,zz,heading=0){if(!valid(xx,zz))throw Error('Invalid approach');x=xx;z=zz;zone=position(z,x).i;third=0;camMode=-1;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=heading;pitch=0;bodyYaw=yaw;skyState(zone);cameraUpdate()}
 function approach(o){if(!o)throw Error('Missing physical target');let p=pointOf(o),height=o.kind==='companion'?p.y+.4:zones[o.zone].y+1.15,candidates=[];if(o.interactRoot){let q=destinationPoint(o);if(q)candidates.push(q)}
 for(let d of [1.5,2,2.6,3.2])for(let i=0;i<16;i++){let a=i*Math.PI/8;candidates.push([p.x+d*Math.cos(a),p.z+d*Math.sin(a)])}
 for(let q of candidates){if(!valid(...q)||position(q[1],q[0]).i!==o.zone)continue;place(...q,Math.atan2(p.x-q[0],p.z-q[1]));pitch=Math.atan2(height-(position(z,x).y+1.78),Math.hypot(p.x-x,p.z-z));cameraUpdate();let target=interactionTarget();if(target===o||target?.service===o)return [x,z]}
 throw Error('Unable to target '+o.name)}
 window.companionQa={
 failWrites(on){blocked=on;Storage.prototype.setItem=function(k,v){if(blocked&&k==='after-the-tide-life-v1')throw new DOMException('Fixture storage failure','QuotaExceededError');return set.call(this,k,v)}},
 state(){let a=companionActor,saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');return {owner:playerOwnership.id,wallet,adoptions:{...adoptions},roomDecor:roomDecorState,companion:companionState,visible:!!a?.g.visible,rig:a?{id:a.id,meshes:a.g.children.length,point:a.g.position.toArray(),separate:!farmAnimals.some(o=>o.g===a.g),walkable:companionWalkable(a.g.position.x,a.g.position.z)}:null,player:[x,z],movement:{keys:[...keys],yaw,zone,sim:simulationTime,planAt:companionPlanAt,route:companionPath.map(p=>[...p]),panelHidden:document.getElementById('panel').hidden,focused:document.activeElement?.tagName,available:companionAvailable()},residentNames:farmAnimals.map(a=>a.name),petCount,fedCount,saved}},
 desk(){return approach(amenities.find(o=>o.kind==='adoption'))},
 rabbit(){return approach(companionActor)},
 walkway(){for(let zz=18;zz<130;zz+=2)for(let xx of [0,-1,1,-2,2]){let clear=true;for(let dz=-4;dz<15;dz+=.2)if(!companionWalkable(xx,zz+dz)){clear=false;break}if(clear){place(xx,zz);return [x,z]}}throw Error('No unobstructed route')},
 step(n){for(let i=0;i<n;i++){simulationTime+=25;simulationWorldStep(simulationTime,.025);if(companionActor?.g.visible&&!companionWalkable(companionActor.g.position.x,companionActor.g.position.z))throw Error('Companion crossed blocked geometry')}return this.state()}
 };
};
let browser,page,panel;const errors=[],options={executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']};
async function boot(storage){
 browser=await chromium.launch(options);const context=await browser.newContext({viewport:{width:1024,height:720},deviceScaleFactor:.5,...(storage?{storageState:storage}:{})});page=await context.newPage();panel=page.locator('#panel');page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack||e.message)});
 await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
 if(!storage)await page.addInitScript(({key,seed})=>{if(location.hostname==='ratlaw.test')localStorage.setItem(key,seed)},{key,seed});
 else await page.addInitScript(k=>{if(location.hostname==='ratlaw.test')window.companionBootRaw=localStorage.getItem(k)},key);
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.companionQa,{},{timeout:150000,polling:200});
 if(storage){const raw=storage.origins.find(o=>o.origin===new URL(origin).origin).localStorage.find(x=>x.name===key).value;assert.equal(await page.evaluate(()=>window.companionBootRaw),raw)}
 await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled||!b.getClientRects().length)throw Error('Entry unavailable');b.click()});
 return state();
}
const state=()=>page.evaluate(()=>companionQa.state());
const click=async(name)=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const interact=async(method)=>{console.log('Physical approach',method,await page.evaluate(m=>companionQa[m](),method));await page.keyboard.press('e');await panel.waitFor({state:'visible',timeout:45000})};
const bag=async()=>{await page.keyboard.press('i');await click('Your companion')};
try{
 let s=await boot();assert.equal(s.companion,null);assert.equal(s.wallet,30);assert.deepEqual(s.adoptions,originalAdoptions);
 const owner=s.owner,residents=s.residentNames,petCount=s.petCount,fedCount=s.fedCount;assert.equal(owner,expectedOwner);assert.deepEqual(s.roomDecor,roomDecor);
 await interact('desk');await click('Meet a real virtual companion');
 const beforeFailedAdopt=await state();await page.evaluate(()=>companionQa.failWrites(true));await click('Adopt Juniper · free');s=await state();assert.equal(s.companion,null);assert.deepEqual(s.roomDecor,roomDecor);assert.deepEqual(s.saved,beforeFailedAdopt.saved);await page.evaluate(()=>companionQa.failWrites(false));await click('Adopt Juniper · free');
 s=await state();assert.equal(s.companion.mode,'home');assert.equal(s.companion.ownerId,owner);assert.equal(s.wallet,30);assert.equal(s.visible,false);assert.deepEqual(s.adoptions,originalAdoptions);assert.deepEqual(s.residentNames,residents);
 assert.equal(await panel.getByRole('button',{name:'Adopt Juniper · free',exact:true}).count(),0);await page.keyboard.press('Escape');
 await page.evaluate(()=>companionQa.walkway());await bag();await click('Call Juniper to follow');s=await state();
 assert.equal(s.companion.mode,'follow');assert.equal(s.visible,true);assert.ok(s.rig.separate&&s.rig.meshes&&s.rig.walkable);assert.equal(s.rig.id,s.companion.id);
 const start=s.rig.point,playerStart=s.player;
 await panel.waitFor({state:'hidden',timeout:45000});
 await page.evaluate(()=>document.activeElement?.blur?.());
 console.log('Follow before held W',JSON.stringify({player:s.player,rig:s.rig,movement:s.movement}));
 await page.keyboard.down('w');
 try{
  for(let i=0;i<3;i++){const frame=await page.evaluate(()=>companionQa.step(18));console.log('Follow held W',i,JSON.stringify({player:frame.player,rig:frame.rig,movement:frame.movement}))}
 }finally{await page.keyboard.up('w')}
 await page.evaluate(()=>companionQa.step(35));
 s=await state();console.log('Follow settled',JSON.stringify({player:s.player,rig:s.rig,movement:s.movement}));
 assert.ok(Math.hypot(s.player[0]-playerStart[0],s.player[1]-playerStart[1])>2,'Real W input must advance the player before follower assertion');
 s=await state();assert.ok(s.visible&&s.rig.walkable);assert.ok(Math.hypot(s.rig.point[0]-start[0],s.rig.point[2]-start[2])>.5);assert.ok(Math.hypot(s.rig.point[0]-s.player[0],s.rig.point[2]-s.player[1])<5);
 await interact('rabbit');await click('Gently pet Juniper');s=await state();assert.equal(s.companion.bond,1);assert.equal(s.companion.careCount,1);assert.equal(s.petCount,petCount);assert.equal(s.fedCount,fedCount);
 await interact('rabbit');const pet=panel.getByRole('button',{name:'Gently pet Juniper',exact:true});assert.equal(await pet.isEnabled(),false);await page.keyboard.press('Escape');
 await bag();await click('Return Juniper to sanctuary home');s=await state();assert.equal(s.visible,false);assert.equal(s.companion.mode,'home');assert.equal(s.wallet,30);assert.deepEqual(s.adoptions,originalAdoptions);assert.deepEqual(s.saved.data.companion,s.companion);assert.deepEqual(s.saved.data.roomDecor,roomDecor);
 const record=s.companion;const storage=await page.context().storageState();await browser.close();browser=null;
 console.log('PASS actual adoption opt-in, distinct live rabbit, follow motion/physical care/cooldown, safe home return and symbolic adoption intact');
 s=await boot(storage);assert.equal(s.owner,owner);assert.deepEqual(s.companion,record);assert.deepEqual(s.roomDecor,roomDecor);assert.equal(s.visible,false);assert.deepEqual(s.adoptions,originalAdoptions);assert.deepEqual(s.residentNames,residents);assert.equal(s.wallet,30);
 await page.evaluate(()=>companionQa.walkway());await bag();await click('Call Juniper to follow');s=await state();assert.equal(s.visible,true);assert.equal(s.companion.id,record.id);assert.equal(s.companion.bond,1);assert.equal(s.companion.careCount,1);assert.equal(s.companion.mode,'follow');assert.equal(errors.length,0);
 console.log('PASS exact saved private companion identity, home mode and care restored; real recall after cold reload');
}finally{if(browser)await browser.close()}
