// Actual Classic museum route, original physical handset button targeting, no production shortcuts.
// Browser fixture admits a visitor and moves to valid approach points; real E/touch changes screen.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b104-prism');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.prismTest={
  enter(){if(!admission)admission={name:'Signal visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;jump(0);devSimulationClock.setRate(0);if(!localStorage.getItem('after-the-tide-life-v1'))saveLife();if(!prismRelayDemo)throw Error('no original game device');return prismRelayDemo.root.position.toArray();},
  at(key){const o=prismRelayDemo.buttons.find(o=>o.key===key),r=prismRelayDemo.root;for(const lateral of [0,.15,-.15,.3,-.3])for(const depth of [1.15,1.25,1.4,1.55,1.7]){const local=r.worldToLocal(new THREE.Vector3(o.x,o.y,o.z));const p=r.localToWorld(new THREE.Vector3(local.x+lateral,0,depth));if(!valid(p.x,p.z))continue;[x,z]=[p.x,p.z];zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()===o)return{safe:valid(x,z),key:interactionTarget().key,position:[x,z]}}return {safe:valid(x,z),kind:interactionTarget()?.kind,key:interactionTarget()?.key,position:[x,z]}},
  state(){return {state:{...prismRelayDemo.state},last:prismRelayDemo.frame,displayMode:prismRelayDemo.displayMode,shared:[museumDisplayMode,signalPhoneDemo.display,handheldDemo.displayMode,tankJobDesk.displayMode],pref:localStorage.getItem('ratlaw-museum-display-v1'),life:localStorage.getItem('after-the-tide-life-v1'),pixel:Array.from(prismRelayDemo.display.getContext('2d').getImageData(2,2,1,1).data),wallet,bag:{...bag},target:interactionTarget()?.kind,key:interactionTarget()?.key,modalKind,panelHidden:$('panel').hidden,calendarTime:clockText(parkCalendar.minute),district:zones[zone].name,actualWeather:weatherState,phoneTool:!!$('phoneTool')}},
  far(){jump(0);cameraUpdate();return {target:interactionTarget()?.kind,result:interactPrismRelay(prismRelayDemo.buttons[0])}},
  render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1',context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>prismTest.state()),activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
const at=async key=>{const a=await page.evaluate(key=>prismTest.at(key),key);console.log('physical button',key,a);assert.equal(a.safe,true);assert.equal(a.key,key);return a};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.prismTest,{},{timeout:150000,polling:200});
 const position=await page.evaluate(()=>prismTest.enter());console.log('Prism Relay at',position);const first=await state();assert.equal(first.state.mask,0);
 await at('red');await activate();const colored=await state();assert.equal(colored.state.mask,1);
 await at('display');await activate();let access=await state();assert.equal(access.displayMode,'contrast');assert.deepEqual(access.shared,Array(4).fill('contrast'));assert.equal(access.pref,'contrast');assert.equal(access.life,first.life);assert.deepEqual(access.pixel.slice(0,3),[8,12,18]);assert.deepEqual(access.state,colored.state);assert.deepEqual(access.last,colored.last);
 await at('display');await activate();access=await state();assert.equal(access.displayMode,'large');assert.deepEqual(access.shared,Array(4).fill('large'));assert.deepEqual(access.state,colored.state);assert.deepEqual(access.last,colored.last);
 if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>prismTest.render());writeFileSync(resolve(out,'prism-large.png'),Buffer.from(u.split(',')[1],'base64'))}
 await at('display');await activate();access=await state();assert.equal(access.displayMode,'standard');assert.deepEqual(access.state,colored.state);
 await at('reset');await activate();assert.equal((await state()).state.mask,0);

 for(const [key,mask,label] of [['red',1,'Red'],['green',3,'Yellow'],['blue',7,'White'],['red',6,'Cyan'],['green',4,'Blue'],['red',5,'Magenta'],['blue',1,'Red'],['reset',0,'No light'],['green',2,'Green']]){
  await at(key);await activate();const d=await state();assert.equal(d.state.mask,mask);assert.equal(d.last.label,label);
  if(mask===7&&process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>prismTest.render());writeFileSync(resolve(out,'prism-white.png'),Buffer.from(u.split(',')[1],'base64'))}
 }
 await at('reset');await activate();const d=await state();assert.equal(d.state.mask,0);assert.equal(d.panelHidden,true);assert.equal(d.wallet,first.wallet);assert.deepEqual(d.bag,first.bag);
 const far=await page.evaluate(()=>prismTest.far());assert.equal(far.result,false);assert.notEqual(far.target,'aeroPrismRelay');
 assert.equal(d.phoneTool,true);await page.keyboard.press('x');assert.equal((await state()).modalKind,'phone');await page.keyboard.press('Escape');assert.equal((await state()).panelHidden,true);
 await at('display');await activate();const last=await state();const save=last.life;await page.reload({waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.prismTest,{},{timeout:150000,polling:200});const cold=await state();assert.equal(cold.displayMode,'contrast');assert.deepEqual(cold.shared,Array(4).fill('contrast'));assert.equal(cold.life,save);assert.equal(cold.state.mask,0);assert.equal(errors.length,0,errors.join('\n'));console.log('PASS Prism Relay physical RGB channels, reset, reach, smartphone, no wallet/bag changes');
}finally{await browser.close()}
