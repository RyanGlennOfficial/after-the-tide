// Actual Classic entry, room geometry, player interaction and personal save.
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
 assert.equal(await page.evaluate(()=>roomTest.atTable()),'dollhouse');await page.keyboard.press('e');await click('Household controls');await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({timeout:40000});await page.getByPlaceholder('Name',{exact:true}).fill('Ari');await click('Create resident');s=await state();assert.equal(s.dollhouse.residents[0].name,'Ari');assert.deepEqual(s.save,s.dollhouse);
 const wallet=s.worldWallet;await click('Enable calendar-step clock');await click('Advance one hour');await click('Work a miniature shift · Ari');s=await state();assert.equal(s.dollhouse.minute,540);assert.equal(s.dollhouse.credits,55);assert.equal(s.worldWallet,wallet);assert.deepEqual(s.save,s.dollhouse);console.log('PASS actual table interaction, resident creation, clock and work save without park wallet change');
 await page.evaluate(()=>roomTest.failWrites(true));await click('Rest · Ari');s=await state();assert.equal(s.pending,true);assert.notDeepEqual(s.save,s.dollhouse);await page.evaluate(()=>roomTest.failWrites(false));await click('Retry miniature save');s=await state();assert.equal(s.pending,false);assert.deepEqual(s.save,s.dollhouse);
 await click('Move Ari to Artist House');s=await state();assert.equal(s.dollhouse.residents[0].homeId,'dollhouse.lot.studio');assert.equal(s.dollhouse.residents[0].location,'dollhouse.lot.studio');assert.equal(s.miniFigures.length,1);assert.ok(s.miniFigures[0].visible);assert.ok(Math.abs(s.miniFigures[0].x-(-.385))<.001);
 const oldRoof=s.miniLots[1].roof;await click('Paint Artist House Rose');await click('Add Flower boxes (5 credits) to Artist House');s=await state();assert.equal(s.miniLots[1].flower,true);assert.notEqual(s.miniLots[1].roof,oldRoof);assert.equal(s.dollhouse.credits,50);assert.equal(s.worldWallet,wallet);assert.deepEqual(s.save,s.dollhouse);
 await click('Visit the garden · Ari');s=await state();assert.equal(s.dollhouse.residents[0].location,'dollhouse.venue.garden');assert.ok(s.miniFigures[0].z>.3);await click('Rest · Ari');s=await state();assert.equal(s.dollhouse.residents[0].location,'dollhouse.lot.studio');assert.ok(s.miniFigures[0].z<0);await page.evaluate(()=>roomTest.render());console.log('PASS actual miniature resident moves, physical figurine, roof and flower boxes; credits separate');
 // Two created residents, actual targeted social controls, quiet-time boundary,
 // reciprocal needs, physical pose, and the same persistent history after reload.
 await page.getByPlaceholder('Name',{exact:true}).fill('Bea');await click('Create resident');await click('Relationships · Ari');
 assert.equal(await page.getByText('Bea · Not yet acquainted · Willow Cottage',{exact:true}).count(),1);
 assert.equal(await page.getByRole('button',{name:'Chat with Bea',exact:true}).count(),0);
 await click('Back to dollhouse');await click('Move Bea to Artist House');await click('Relationships · Ari');await click('Chat with Bea');
 s=await state();assert.equal(s.dollhouse.relationships.length,1);assert.equal(s.dollhouse.relationships[0].encounters,1);
 assert.equal(s.dollhouse.relationships[0].memories[0].kind,'chat');assert.equal(s.dollhouse.residents[0].needs.social,96);assert.equal(s.dollhouse.residents[1].needs.social,95);
 assert.ok(Math.abs(s.miniFigures[0].heading-Math.PI/2)<.01&&Math.abs(s.miniFigures[1].heading+Math.PI/2)<.01);
 const first=s.dollhouse.relationships;await click('Back to dollhouse');await click('Relationships · Bea');await click('Give Bea quiet time');
 assert.equal(await page.getByRole('button',{name:'Chat with Ari',exact:true}).count(),0);assert.deepEqual((await state()).dollhouse.relationships,first);
 await click('Back to dollhouse');await click('Relationships · Ari');assert.equal(await page.getByRole('button',{name:'Chat with Bea',exact:true}).count(),0);
 await click('Back to dollhouse');await click('Relationships · Bea');await click('Welcome company for Bea');await click('Encourage Ari');
 await click('Back to dollhouse');await click('Visit the garden · Ari');await click('Visit the garden · Bea');await click('Relationships · Ari');await click('Enjoy the garden with Bea');
 s=await state();assert.equal(s.dollhouse.relationships[0].encounters,3);assert.equal(s.dollhouse.relationships[0].memories.at(-1).location,'dollhouse.venue.garden');
 assert.equal(s.dollhouse.relationships[0].memories[1].initiator,s.dollhouse.residents[1].id);assert.equal(s.dollhouse.credits,50);assert.equal(s.worldWallet,wallet);assert.deepEqual(s.save,s.dollhouse);
 assert.equal(await page.getByText(/^Garden outing · Miniature garden · Day 1,/).count(),1);
 await click('Back to dollhouse');console.log('PASS actual private relationship UI and figurine facing, proximity and quiet-time gates, reciprocal social progress, garden memory and unchanged park credits');
 const saved=s.save;await click('Back to guest room');assert.equal((await state()).active,true);assert.equal(await page.evaluate(()=>roomTest.atDoor()),'guestRoomExit');await page.keyboard.press('e');s=await state();assert.equal(s.active,false);assert.equal(s.exteriorVisible,true);assert.deepEqual(s.position,before);console.log('PASS failed save retry and exact safe return');
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');assert.deepEqual((await state()).dollhouse,saved);assert.equal((await state()).miniFigures.length,2);assert.equal((await state()).miniLots[1].flower,true);assert.equal((await state()).worldWallet,wallet);assert.equal(errors.length,0);await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');await click('Household controls');await click('Relationships · Ari');assert.equal(await page.getByText(/^Garden outing · Miniature garden · Day 1,/).count(),1);console.log('PASS reload restores two miniature residents, exact shared memories and private boundaries without altering park wallet');
}finally{await browser.close()}
