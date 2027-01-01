// Actual Classic museum route, original physical training aquarium controls, no production shortcuts.
// Browser fixture admits a visitor and moves to valid approach points; real E/touch changes screen.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b113-tank');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.tankJobTest={
  enter(){if(!admission)admission={name:'Tank visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;jump(0);closePanel();devSimulationClock.setRate(0);if(!tankJobDesk)throw Error('no tank desk');parkCalendar.minute=540;paintTankJob(true);return tankJobDesk.root.position.toArray()},
  at(key){const o=tankJobDesk.buttons.find(o=>o.key===key),r=tankJobDesk.root;for(const lateral of [0,.15,-.15,.3,-.3])for(const depth of [1.15,1.25,1.4,1.55,1.7,1.9]){const local=r.worldToLocal(new THREE.Vector3(o.x,o.y,o.z));const p=r.localToWorld(new THREE.Vector3(local.x+lateral,0,depth));if(!valid(p.x,p.z))continue;[x,z]=[p.x,p.z];zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()===o)return{safe:true,key:interactionTarget().key,position:[x,z]}}return{safe:false,target:interactionTarget()?.kind,key:interactionTarget()?.key,position:[x,z]}},
  state(){let frame=tankFrame(tankJobDesk.state,tankJobContext());return {frame,displayMode:tankJobDesk.displayMode,displayBackground:[...tankJobDesk.c.getContext('2d').getImageData(25,25,1,1).data],levels:frame.levels,targets:frame.targets,wallet,bag:{...bag},rewardClaims:JSON.stringify(rewardClaims),day:parkCalendar.day,identity:playerIdentity.id,panelHidden:$('panel').hidden,bubbles:tankJobDesk.bubbles.filter(x=>x.visible).length,lamp:tankJobDesk.lamp.color.getHex(),filter:tankJobDesk.filterMat.color.getHex()}},
  far(){jump(0);cameraUpdate();return interactTankJob(tankJobDesk.buttons[0])},
  time(day,minute){parkCalendar.day=day;parkCalendar.minute=minute;paintTankJob(true);return tankJobContext()},
  render(close=false){const r=tankJobDesk.root,lateral=close?-.34:0,q=r.localToWorld(new THREE.Vector3(lateral,1.45,.12));let found=false;for(const depth of close?(innerWidth/innerHeight<.8?[2.65,2.8,3,3.2,2.5,2.25]:[1.25,1.4,1.55,1.7,1.9]):innerWidth/innerHeight<.8?[4.8,4.4,4,3.5,3,2.5,2.25]:[2.5,2.25,2.1,1.9,1.7]){const p=r.localToWorld(new THREE.Vector3(lateral,0,depth));if(!valid(p.x,p.z))continue;x=p.x;z=p.z;yaw=Math.atan2(q.x-x,q.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(q.y-camera.position.y,Math.hypot(q.x-camera.position.x,q.z-camera.position.z));found=true;break;}if(!found)throw Error('no valid screenshot approach');cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1',context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>tankJobTest.state()),activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
const press=async(key)=>{const a=await page.evaluate(k=>tankJobTest.at(k),key);console.log('button',key,a);assert.equal(a.safe,true);assert.equal(a.key,key);await activate();return state()};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.tankJobTest,{},{timeout:150000,polling:200});console.log('Desk',await page.evaluate(()=>tankJobTest.enter()));const first=await state();assert.equal(first.frame.phase,'idle');
 let d=await press('submit');assert.equal(d.frame.phase,'idle');assert.equal(d.wallet,first.wallet);
 d=await press('start');assert.equal(d.frame.phase,'active');assert.match(await page.locator('#toast').textContent(),/Targets: flow/);const beforeDisplay=d;d=await press('display');assert.equal(d.displayMode,'contrast');assert.deepEqual(d.displayBackground,[8,12,18,255]);assert.deepEqual(d.frame,beforeDisplay.frame);assert.equal(d.wallet,beforeDisplay.wallet);assert.equal(d.rewardClaims,beforeDisplay.rewardClaims);d=await press('display');assert.equal(d.displayMode,'large');assert.match(await page.locator('#toast').textContent(),/Display: Large text.*FLOW.*SET/s);assert.deepEqual(d.displayBackground,[8,12,18,255]);assert.deepEqual(d.frame,beforeDisplay.frame);const large=await page.evaluate(()=>tankJobTest.render(true));writeFileSync(resolve(out,'tank-large.png'),Buffer.from(large.split(',')[1],'base64'));d=await press('display');assert.equal(d.displayMode,'standard');assert.deepEqual(d.displayBackground,[18,53,62,255]);assert.deepEqual(d.frame,beforeDisplay.frame);d=await press('submit');assert.equal(d.frame.phase,'active');assert.equal(d.wallet,first.wallet);
 for(const [i,k] of ['flow','light','filter'].entries()){while(d.levels[i]!==d.targets[i]){d=await press(k);assert.equal(d.wallet,first.wallet);assert.match(await page.locator('#toast').textContent(),new RegExp(k.toUpperCase()+':'))}}
 const u=await page.evaluate(()=>tankJobTest.render());writeFileSync(resolve(out,'tank-desk.png'),Buffer.from(u.split(',')[1],'base64'));const c=await page.evaluate(()=>tankJobTest.render(true));writeFileSync(resolve(out,'tank-display.png'),Buffer.from(c.split(',')[1],'base64'));
 d=await press('submit');assert.equal(d.frame.phase,'complete');assert.equal(d.wallet,first.wallet+3);assert.equal(d.bubbles,2+d.targets[0]*2);assert.deepEqual(d.bag,first.bag);assert.equal(d.identity,first.identity);assert.equal(d.panelHidden,true);const paid=d.rewardClaims;
 d=await press('submit');assert.equal(d.wallet,first.wallet+3);assert.equal(d.rewardClaims,paid);
 assert.equal(await page.evaluate(()=>tankJobTest.far()),false);
 // The mobile run checks the persisted save directly. The desktop run also
 // performs a full cold WebGL reload to verify the owner-bound daily claim.
 const persisted=await page.evaluate(()=>localStorage.getItem('after-the-tide-life-v1'));assert.ok(persisted&&persisted.includes('aero.museum.tank-calibration.day.0'));
 if(!portrait){await page.reload({waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.tankJobTest,{},{timeout:150000,polling:200});await page.evaluate(()=>tankJobTest.enter());d=await state();assert.equal(d.frame.phase,'complete');assert.equal(d.wallet,first.wallet+3);assert.equal(d.rewardClaims,paid);}

 await page.evaluate(()=>tankJobTest.time(1,1020));d=await press('start');assert.equal(d.frame.phase,'idle');assert.equal(d.wallet,first.wallet+3);await page.evaluate(()=>tankJobTest.time(1,540));d=await press('start');assert.equal(d.frame.phase,'active');assert.notDeepEqual(d.targets,first.targets);
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS physical E/touch calibration, exact reward once, persisted save, hours, reach and next-day shift');
}finally{await browser.close()}
