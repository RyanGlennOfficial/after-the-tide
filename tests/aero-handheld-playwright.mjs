// Actual Classic museum route, original physical handset button targeting, no production shortcuts.
// Browser fixture admits a visitor and moves to valid approach points; real E/touch changes screen.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b103-handheld');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.handheldTest={
  enter(){if(!admission)admission={name:'Signal visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;jump(0);devSimulationClock.setRate(0);if(!handheldDemo)throw Error('no original game device');if(!saveLife())throw Error('could not save initial visitor fixture');return handheldDemo.root.position.toArray();},
  at(key){const o=handheldDemo.buttons.find(o=>o.key===key),r=handheldDemo.root;for(const lateral of [0,.15,-.15,.3,-.3])for(const depth of [1.15,1.25,1.4,1.55,1.7]){const local=r.worldToLocal(new THREE.Vector3(o.x,o.y,o.z));const p=r.localToWorld(new THREE.Vector3(local.x+lateral,0,depth));if(!valid(p.x,p.z))continue;[x,z]=[p.x,p.z];zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()===o)return{safe:valid(x,z),key:interactionTarget().key,position:[x,z]}}return {safe:valid(x,z),kind:interactionTarget()?.kind,key:interactionTarget()?.key,position:[x,z]}},
  state(){return {state:{...handheldDemo.state},last:handheldDemo.frame,displayMode:handheldDemo.displayMode,shared:[museumDisplayMode,signalPhoneDemo.display,tankJobDesk.displayMode],pref:localStorage.getItem('ratlaw-museum-display-v1'),life:localStorage.getItem('after-the-tide-life-v1'),pixel:Array.from(handheldDemo.c.getContext('2d').getImageData(2,2,1,1).data),wallet,bag:{...bag},target:interactionTarget()?.kind,key:interactionTarget()?.key,modalKind,panelHidden:$('panel').hidden,calendarTime:clockText(parkCalendar.minute),district:zones[zone].name,actualWeather:weatherState,phoneTool:!!$('phoneTool')}},
  far(){jump(0);cameraUpdate();return {target:interactionTarget()?.kind,result:interactHandheld(handheldDemo.buttons[0])}},
  render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1',context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>handheldTest.state()),activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
const at=async key=>{const a=await page.evaluate(key=>handheldTest.at(key),key);console.log('physical button',key,a);assert.equal(a.safe,true);assert.equal(a.key,key);return a};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.handheldTest,{},{timeout:150000,polling:200});
 const position=await page.evaluate(()=>handheldTest.enter());console.log('actual game device',position);const first=await state();assert.equal(first.state.screen,'off');
 await at('action');await activate();assert.equal((await state()).state.screen,'off');
 await at('power');await activate();assert.equal((await state()).state.screen,'menu');
 await at('action');await activate();let d=await state();assert.equal(d.state.screen,'tide');
 const beforeDisplay=structuredClone(d.state);await at('display');await activate();d=await state();assert.equal(d.displayMode,'contrast');assert.deepEqual(d.shared,['contrast','contrast','contrast']);assert.equal(d.pref,'contrast');assert.equal(d.life,first.life);assert.deepEqual(d.pixel.slice(0,3),[8,12,18]);assert.deepEqual(d.state,beforeDisplay);await at('display');await activate();d=await state();assert.equal(d.displayMode,'large');assert.deepEqual(d.shared,['large','large','large']);assert.equal(d.pref,'large');assert.deepEqual(d.state,beforeDisplay);
 if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>handheldTest.render());writeFileSync(resolve(out,'tide-catch.png'),Buffer.from(u.split(',')[1],'base64'))}
 while(d.state.screen==='tide'){let f=d.last;while(d.state.lane!==f.target){await at(d.state.lane<f.target?'right':'left');await activate();d=await state()}await at('action');await activate();d=await state()}
 assert.equal(d.state.score,8);assert.equal(d.state.result,'Tide master');
 await activate();assert.equal((await state()).state.step,0);
 await at('menu');await activate();assert.equal((await state()).state.screen,'menu');
 await at('right');await activate();assert.equal((await state()).state.selected,1);
 await at('action');await activate();d=await state();assert.equal(d.state.screen,'bubble');assert.equal(d.displayMode,'large');
 if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>handheldTest.render());writeFileSync(resolve(out,'bubble-circuit.png'),Buffer.from(u.split(',')[1],'base64'))}
 for(const key of ['left','action','right','action','right','action']){await at(key);await activate()}
 d=await state();assert.equal(d.state.result,'Circuit lit!');assert.equal(d.state.moves,3);const beforeReset=structuredClone(d.state);await at('display');await activate();d=await state();assert.equal(d.displayMode,'standard');assert.deepEqual(d.state,beforeReset);
 await at('power');await activate();d=await state();assert.equal(d.state.screen,'off');assert.equal(d.panelHidden,true);assert.equal(d.wallet,first.wallet);assert.deepEqual(d.bag,first.bag);
 const far=await page.evaluate(()=>handheldTest.far());assert.equal(far.result,false);assert.notEqual(far.target,'aeroHandheld');
 assert.equal(d.phoneTool,true);await page.keyboard.press('x');assert.equal((await state()).modalKind,'phone');await page.keyboard.press('Escape');assert.equal((await state()).panelHidden,true);
 await at('display');await activate();d=await state();assert.equal(d.pref,'contrast');const saveBeforeReload=d.life;await page.reload({waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.handheldTest,{},{timeout:150000,polling:200});d=await state();assert.deepEqual(d.shared,['contrast','contrast','contrast']);assert.equal(d.displayMode,'contrast');assert.equal(d.pref,'contrast');assert.equal(d.life,saveBeforeReload);assert.equal(d.state.screen,'off');assert.equal(errors.length,0,errors.join('\n'));console.log('PASS cold reload keeps shared display preference separate from gameplay save');console.log('PASS Tide Pocket physical power, menu, complete both games, replay, exit, reach, smartphone and no wallet/bag changes')
}finally{await browser.close()}
