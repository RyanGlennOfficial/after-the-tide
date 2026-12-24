// Actual Classic inn/table pantry, optional meal, visible stock and persistence.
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
  state(){return {active:!!lanternRoomReturn,roomVisible:lanternRoom?.group.visible,exteriorVisible:lanternRoom?.exterior.visible,modal:modalKind,position:[x,z],worldWallet:wallet,dollhouse:dollhouseState,pending:dollhousePending,target:guestRoomTarget()?.kind,model:lanternRoom?.group.children.length,miniFigures:[...lanternRoom?.miniatureResidents.values()||[]].map(r=>({visible:r.group.visible,x:r.group.position.x,z:r.group.position.z,heading:r.group.rotation.y,can:r.wateringCan.visible,clipboard:r.clipboard.visible})),miniLots:[...lanternRoom?.miniatureLots.entries()||[]].map(([id,r])=>({id,flower:r.flowers.visible,bench:r.bench.visible,pottery:r.pottery.visible,making:r.making.visible,stock:r.stock.map(v=>v.visible),meal:r.meal.visible,blooms:r.blooms.visible,wilted:r.wilted.visible,can:r.can.visible,roof:r.roof.material.color.getHex()})),save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.dollhouse||null};},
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
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();
 await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');await click('Household controls');
 await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({timeout:40000});
 await page.getByPlaceholder('Name',{exact:true}).fill('Ari');await click('Create resident');await click('Pause autonomy for Ari');
 let s=await state();const park=s.worldWallet,initial=s.dollhouse.credits;
 assert.ok(await page.getByRole('button',{name:'Prepare pantry meal · Ari',exact:true}).isDisabled());
 await click('Buy groceries (4 miniature credits) at Willow Cottage');s=await state();
 assert.equal(s.dollhouse.credits,initial-4);assert.equal(s.dollhouse.pantries[0].portions,3);assert.equal(s.miniLots[0].stock.filter(Boolean).length,1);
 assert.equal(s.dollhouse.pantries[1].portions,0);
 await click('Prepare pantry meal · Ari');s=await state();assert.equal(s.miniLots[0].meal,true);assert.equal(s.dollhouse.pantries[0].portions,3);
 await click('Cancel meal at Willow Cottage');s=await state();assert.equal(s.miniLots[0].meal,false);assert.equal(s.dollhouse.pantries[0].portions,3);
 await click('Prepare pantry meal · Ari');await click('Enable calendar-step clock');await click('Advance meal 15 minutes at Willow Cottage');
 const pending=(await state()).save;assert.ok(pending.pantries[0].task);
 await click('Return to reception');await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');
 assert.deepEqual((await state()).dollhouse,pending);await page.evaluate(()=>roomTest.atTable());await page.keyboard.press('e');await click('Household controls');
 await click('Advance meal 15 minutes at Willow Cottage');s=await state();
 assert.equal(s.dollhouse.pantries[0].task,null);assert.equal(s.dollhouse.pantries[0].portions,2);assert.equal(s.dollhouse.pantries[0].meals,1);assert.equal(s.miniLots[0].meal,false);assert.equal(s.dollhouse.residents[0].needs.hunger,100);
 assert.equal(s.worldWallet,park);assert.equal(s.dollhouse.credits,initial-4);assert.deepEqual(s.dollhouse,s.save);
 await click('Eat · Ari');s=await state();assert.equal(s.dollhouse.credits,initial-4);assert.equal(s.dollhouse.pantries[0].portions,2);
 await page.evaluate(()=>roomTest.render());assert.equal(errors.length,0);
 console.log('PASS actual household purchases visibly stock private pantry; cancellation retains portion; saved preparation completes one meal; basic food remains free and park balance unchanged');
}finally{await browser.close()}
