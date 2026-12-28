// Actual Classic private Lantern Inn AquaOS physical controls and owner-private save.
// Test-only admission and position fixture moves to the existing physical desk;
// external feeds are blocked, no public multiplayer or remote provider claim.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/personal-aquaos');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 const set=Storage.prototype.setItem;let blocked=false;
 window.roomTest={
  openDesk(){if(!admission)admission={name:'Test Visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;jump(3);let d=lanternRoom.desk;const q=[[d.x,d.z],[d.x,d.z-1],[d.x,d.z+1],[d.x-1,d.z],[d.x+1,d.z]].find(o=>valid(...o));if(!q)throw Error('No safe desk approach');[x,z]=q;zone=3;cameraUpdate();hotelPanel();return [x,z]},
  state(){const a=lanternRoom.terminal.aquaOS;return {wallpaper:a.wallpaper,mode:a.mode,paint:a.paint,publicPaint:aeroGardenKiosks[0].kiosk.paint,owner:playerIdentity.id,settings:personalAquaOSState,saved:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.personalAquaOS||null,wallet,bag:{...bag},publicWallpaper:aeroGardenKiosks[0].kiosk.wallpaper,privateVisible:personalAquaOSAvailable(),target:guestRoomTarget()?.kind,panelHidden:$('panel').hidden,toast:$('toast').textContent}},
  walk(){const a=lanternRoom.graph.getAnchor(PERSONAL_AQUAOS_ID+'.approach').position,points=[[lanternRoom.cx+1.85,lanternRoom.cz+2.75],[a.x,a.z]];let steps=0;for(const q of points){while(Math.hypot(q[0]-x,q[1]-z)>.06&&steps++<180){const dx=q[0]-x,dz=q[1]-z,d=Math.hypot(dx,dz);yaw=Math.atan2(dx,dz);const amount=Math.min(d,.12),nx=x+dx/d*amount,nz=z+dz/d*amount;if(!playerWalkable(nx,nz))throw Error('Desk path blocked');x=nx;z=nz;}}cameraUpdate();return {steps,safe:privateRoomValid(x,z),blocked:!privateRoomValid(lanternRoom.cx+3.25,lanternRoom.cz+1.65)}},
  aim(kind){const a=lanternRoom.terminal.aquaOS;lanternRoom.terminal.updateWorldMatrix(true,true);const colored={aeroKioskReef:-.267,aeroKioskPaint:.097,aeroKioskTide:-.111};const p=kind==='aeroKioskWallpaper'?a.mouse.getWorldPosition(new THREE.Vector3()):kind==='aeroKioskPuzzle'?a.key.getWorldPosition(new THREE.Vector3()):Object.hasOwn(colored,kind)?a.keycaps.localToWorld(new THREE.Vector3(colored[kind],.495,.188)):a.screen.getWorldPosition(new THREE.Vector3());cameraUpdate();yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(p.y-camera.position.y,Math.hypot(p.x-x,p.z-z));cameraUpdate();const projected=p.clone().project(camera);return {target:guestRoomTarget()?.kind,center:projected.toArray(),safe:privateRoomValid(x,z)}},
  far(){x=lanternRoom.cx;z=lanternRoom.cz+2.75;yaw=Math.PI/2;cameraUpdate();return guestRoomTarget()?.kind},
  atDoor(){x=lanternRoom.cx;z=lanternRoom.cz+2.6;yaw=0;pitch=0;cameraUpdate();return guestRoomTarget()?.kind},
  render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png');},
  foreignSaveFixture(){const raw=JSON.parse(localStorage.getItem('after-the-tide-life-v1'));raw.data.personalAquaOS.owner.id='player.foreign-test';return raw},
  failWrites(on){blocked=on;Storage.prototype.setItem=function(k,v){if(blocked&&k==='after-the-tide-life-v1')throw new DOMException('Test storage failure','QuotaExceededError');return set.call(this,k,v)}}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const touch=process.env.RATLAW_PERSONAL_TOUCH==='1';const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1024,height:720},deviceScaleFactor:.5,hasTouch:touch,isMobile:touch});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.roomTest,{},{timeout:150000,polling:200});
const click=async name=>{const b=page.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});await b.evaluate(el=>el.click())};
const enter=async()=>{console.log('Arrival DOM',await page.evaluate(()=>({url:location.href,ready:document.readyState,intro:!!document.getElementById('intro'),button:!!document.getElementById('enter'),hidden:document.getElementById('intro')?.hidden,boot:window.RatlawBoot?.status()})));await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const state=()=>page.evaluate(()=>roomTest.state());const shot=async name=>{const u=await page.evaluate(()=>roomTest.render());writeFileSync(resolve(out,name+'.png'),Buffer.from(u.split(',')[1],'base64'))};
const activate=async kind=>{const a=await page.evaluate(k=>roomTest.aim(k),kind);assert.equal(a.target,kind,JSON.stringify(a));assert.ok(a.safe&&Math.abs(a.center[0])<.001&&Math.abs(a.center[1])<.001);if(touch){await page.touchscreen.tap(195,422)}else await page.keyboard.press('e');return state();};
const enterRoom=async()=>{await page.evaluate(()=>roomTest.openDesk());await click('Visit your private guest room');const w=await page.evaluate(()=>roomTest.walk());assert.ok(w.steps>10&&w.safe&&w.blocked);};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();await enterRoom();
 let s=await state();console.log('Initial personal terminal',s);assert.equal(s.wallpaper,'Willow Sky');assert.equal(s.settings,null);
 const baseline={wallet:s.wallet,bag:s.bag,owner:s.owner};
 s=await activate('aeroKioskWallpaper');assert.equal(s.wallpaper,'Ocean Glass');assert.equal(s.saved.wallpaper,'ocean-glass');assert.deepEqual(s.saved,s.settings);assert.equal(s.publicWallpaper,'Willow Sky');await shot('ocean-glass');
 await page.evaluate(()=>roomTest.failWrites(true));s=await activate('aeroKioskWallpaper');assert.equal(s.wallpaper,'Ocean Glass');assert.equal(s.saved.wallpaper,'ocean-glass');assert.match(s.toast,/not saved/);await page.evaluate(()=>roomTest.failWrites(false));
 s=await activate('aeroKioskWallpaper');assert.equal(s.wallpaper,'Bubble Sky');assert.equal(s.saved.wallpaper,'bubble-sky');
 s=await activate('aeroKiosk');assert.equal(s.mode,'aquarium');s=await activate('aeroKiosk');assert.equal(s.mode,'feeding');s=await activate('aeroKiosk');assert.equal(s.mode,'desktop');
 s=await activate('aeroKioskPuzzle');assert.equal(s.mode,'puzzle');s=await activate('aeroKioskPuzzle');assert.equal(s.mode,'desktop');assert.equal(s.saved.wallpaper,'bubble-sky');
 for(const [kind,mode] of [['aeroKioskReef','reef'],['aeroKioskPaint','paint'],['aeroKioskTide','tide']]){s=await activate(kind);assert.equal(s.mode,mode);s=await activate(kind);assert.equal(s.mode,'desktop');assert.equal(s.saved.wallpaper,'bubble-sky');}
 s=await activate('aeroKioskPaint');assert.equal(s.mode,'paint');assert.equal(s.paint.cells[0],6);
 s=await activate('aeroKiosk');assert.equal(s.paint.cells[0],0);assert.equal(s.saved.mosaic[0],0);assert.equal(s.paint.undo,1);
 s=await activate('aeroKioskWallpaper');assert.equal(s.paint.cursor,1);s=await activate('aeroKioskPuzzle');assert.equal(s.paint.color,1);
 await page.evaluate(()=>roomTest.failWrites(true));s=await activate('aeroKiosk');assert.equal(s.paint.cells[1],6);assert.equal(s.paint.undo,1);assert.match(s.toast,/not saved/);
 s=await activate('aeroKioskReef');assert.equal(s.paint.cells[0],0);assert.equal(s.paint.undo,1);assert.equal(s.saved.mosaic[0],0);
 await page.evaluate(()=>roomTest.failWrites(false));s=await activate('aeroKiosk');assert.equal(s.paint.cells[1],1);assert.equal(s.saved.mosaic[1],1);
 s=await activate('aeroKioskReef');assert.equal(s.paint.cells[1],6);assert.equal(s.saved.mosaic[1],6);assert.equal(s.saved.mosaic[0],0);
 await page.evaluate(()=>roomTest.aim('aeroKiosk'));await shot('private-mosaic');
 s=await activate('aeroKioskPaint');assert.equal(s.mode,'desktop');s=await activate('aeroKioskPaint');assert.equal(s.paint.cells[0],0);assert.equal(s.paint.undo,0);s=await activate('aeroKioskPaint');
 const far=await page.evaluate(()=>roomTest.far());assert.ok(!far?.startsWith('aeroKiosk'));assert.equal(await page.evaluate(()=>roomTest.atDoor()),'guestRoomExit');await page.keyboard.press('e');s=await state();assert.equal(s.privateVisible,false);
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await enterRoom();s=await state();assert.equal(s.wallpaper,'Bubble Sky');assert.equal(s.saved.wallpaper,'bubble-sky');assert.deepEqual(s.saved,s.settings);assert.equal(s.owner,baseline.owner);assert.equal(s.wallet,baseline.wallet);assert.deepEqual(s.bag,baseline.bag);assert.equal(s.publicWallpaper,'Willow Sky');assert.equal(s.publicPaint,null);s=await activate('aeroKioskPaint');assert.equal(s.paint.cells[0],0);assert.equal(s.paint.cells[1],6);assert.equal(s.paint.undo,0);await page.evaluate(()=>roomTest.aim('aeroKiosk'));await shot('cold-mosaic');s=await activate('aeroKioskPaint');await page.evaluate(()=>roomTest.aim('aeroKiosk'));await shot('cold-reload');assert.equal(errors.length,0);
 const foreignRaw=await page.evaluate(()=>roomTest.foreignSaveFixture());const foreign=foreignRaw.data.personalAquaOS;await page.addInitScript(raw=>{if(window.top===window&&location.origin==='http://ratlaw.test')localStorage.setItem('after-the-tide-life-v1',JSON.stringify(raw))},foreignRaw);await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await enterRoom();s=await state();assert.equal(s.settings,null);assert.equal(s.wallpaper,'Willow Sky');assert.deepEqual(s.saved,foreign);s=await activate('aeroKioskWallpaper');assert.equal(s.wallpaper,'Willow Sky');assert.deepEqual(s.saved,foreign);assert.match(s.toast,/not saved/);s=await activate('aeroKioskPaint');assert.equal(s.paint.cells[0],6);s=await activate('aeroKiosk');assert.equal(s.paint.cells[0],6);assert.deepEqual(s.saved,foreign);assert.match(s.toast,/not saved/);assert.equal(errors.length,0);
 console.log('PASS actual physical private terminal: wallpaper and Mosaic save/rollback, public isolation, aquarium and four app open/close, safe leave/cold reload and foreign-owner rejection');
}finally{await browser.close();}
