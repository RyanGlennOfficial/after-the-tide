// Actual Classic museum route, original physical handset button targeting, no production shortcuts.
// Browser fixture admits a visitor and moves to valid approach points; real E/touch changes screen.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b110-repair');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.repairTest={
  enter(){if(!admission)admission={name:'Signal visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;jump(0);devSimulationClock.setRate(0);if(!gadgetRepair)throw Error('no original game device');return gadgetRepair.root.position.toArray();},
  at(key){const o=gadgetRepair.buttons.find(o=>o.key===key),r=gadgetRepair.root;for(const lateral of [0,.15,-.15,.3,-.3])for(const depth of [1.15,1.25,1.4,1.55,1.7]){const local=r.worldToLocal(new THREE.Vector3(o.x,o.y,o.z));const p=r.localToWorld(new THREE.Vector3(local.x+lateral,0,depth));if(!valid(p.x,p.z))continue;[x,z]=[p.x,p.z];zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()===o)return{safe:valid(x,z),key:interactionTarget().key,position:[x,z]}}return {safe:valid(x,z),kind:interactionTarget()?.kind,key:interactionTarget()?.key,position:[x,z]}},
  state(){return {state:{...gadgetRepair.state},last:gadgetRepair.frame,rotor:gadgetRepair.fan.rotation.z,ring:gadgetRepair.ringMat.color.getHex(),wallet,bag:{...bag},target:interactionTarget()?.kind,key:interactionTarget()?.key,modalKind,panelHidden:$('panel').hidden,calendarTime:clockText(parkCalendar.minute),district:zones[zone].name,actualWeather:weatherState,phoneTool:!!$('phoneTool')}},
  far(){jump(0);cameraUpdate();return {target:interactionTarget()?.kind,result:interactGadgetRepair(gadgetRepair.buttons[0])}},
  render(){const r=gadgetRepair.root,q=r.localToWorld(new THREE.Vector3(0,1.52,.12));for(const depth of [1.7,1.55,1.4,1.25,1.15]){const p=r.localToWorld(new THREE.Vector3(0,0,depth));if(!valid(p.x,p.z))continue;x=p.x;z=p.z;yaw=Math.atan2(q.x-x,q.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(q.y-camera.position.y,Math.hypot(q.x-x,q.z-z));break;}cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1',context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>repairTest.state()),activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
const at=async key=>{const a=await page.evaluate(key=>repairTest.at(key),key);console.log('physical button',key,a);assert.equal(a.safe,true);assert.equal(a.key,key);return a};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.repairTest,{},{timeout:150000,polling:200});
 const position=await page.evaluate(()=>repairTest.enter());console.log('Repair bench',position);const first=await state();assert.equal(first.state.phase,'fault');
 for(const [key,phase,msg] of [['cell','fault','Inspect'],['inspect','inspected','Cell voltage'],['lens','inspected','selected'],['fit','inspected','passed'],['test','inspected','Test failed'],['cell','inspected','selected'],['fit','fitted','seated'],['test','restored','restored']]){
  await at(key);await activate();const d=await state();assert.equal(d.state.phase,phase);assert.ok(d.last.message.toLowerCase().includes(msg.toLowerCase()),d.last.message);
 }
 const repaired=await state();assert.equal(repaired.last.working,true);assert.equal(repaired.ring,0x91fff1);await page.waitForFunction(rotor=>repairTest.state().rotor!==rotor,repaired.rotor,{timeout:15000,polling:100});const moving=await state();assert.notEqual(moving.rotor,repaired.rotor);
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);const still=await state();await page.waitForTimeout(550);assert.equal((await state()).rotor,still.rotor);
 if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>repairTest.render());writeFileSync(resolve(out,'repair-restored.png'),Buffer.from(u.split(',')[1],'base64'))}
 await at('reset');await activate();const d=await state();assert.equal(d.state.cycle,1);assert.equal(d.state.phase,'fault');assert.equal(d.last.working,false);assert.equal(d.rotor,0);assert.equal(d.panelHidden,true);assert.equal(d.wallet,first.wallet);assert.deepEqual(d.bag,first.bag);
 const far=await page.evaluate(()=>repairTest.far());assert.equal(far.result,false);assert.notEqual(far.target,'aeroGadgetRepair');
 assert.equal(d.phoneTool,true);await page.keyboard.press('x');assert.equal((await state()).modalKind,'phone');await page.keyboard.press('Escape');assert.equal((await state()).panelHidden,true);
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS physical diagnosis, wrong component, test gate, repair, restored rotor, reduced motion, reset, reach, unchanged wallet/bag');
}finally{await browser.close()}
