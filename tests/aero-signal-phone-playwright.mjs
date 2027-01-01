// Actual Classic museum route, original physical handset button targeting, no production shortcuts.
// Browser fixture admits a visitor and moves to valid approach points; real E/touch changes screen.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b102-signal-phone');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.signalTest={
  enter(){if(!admission)admission={name:'Signal visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;jump(0);devSimulationClock.setRate(0);if(!signalPhoneDemo)throw Error('no original phone');return signalPhoneDemo.root.position.toArray();},
  at(key){const o=signalPhoneDemo.buttons.find(o=>o.key===key),r=signalPhoneDemo.root;for(const lateral of [0,.15,-.15,.3,-.3])for(const depth of [1.15,1.25,1.4,1.55,1.7]){const p=r.localToWorld(new THREE.Vector3((key==='power'?-.18:key==='next'?.18:0)+lateral,0,depth));if(!valid(p.x,p.z))continue;[x,z]=[p.x,p.z];zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()===o)return{safe:valid(x,z),key:interactionTarget().key,position:[x,z]}}return {safe:valid(x,z),kind:interactionTarget()?.kind,key:interactionTarget()?.key,position:[x,z]}},
  state(){return {state:{...signalPhoneDemo.state},last:JSON.parse(signalPhoneDemo.last),display:signalPhoneDemo.display,displayPaint:signalPhoneDemo.displayPaint,corner:Array.from(signalPhoneDemo.canvas.getContext('2d').getImageData(30,30,1,1).data),wallet,bag:{...bag},target:interactionTarget()?.kind,key:interactionTarget()?.key,modalKind,panelHidden:$('panel').hidden,calendarTime:clockText(parkCalendar.minute),district:zones[zone].name,actualWeather:weatherState,phoneTool:!!$('phoneTool')}},
  far(){jump(0);cameraUpdate();return {target:interactionTarget()?.kind,result:interactSignalPhone(signalPhoneDemo.buttons[0])}},
  render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1',context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>signalTest.state()),activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
const at=async key=>{const a=await page.evaluate(key=>signalTest.at(key),key);console.log('physical button',key,a);assert.equal(a.safe,true);assert.equal(a.key,key);return a};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.signalTest,{},{timeout:150000,polling:200});
 const position=await page.evaluate(()=>signalTest.enter());console.log('actual handset',position);const first=await state();assert.equal(first.state.powered,false);assert.equal(first.last.page,'off');
 await at('next');await activate();assert.equal((await state()).state.powered,false);
 await at('power');await activate();let d=await state();assert.equal(d.state.powered,true);assert.equal(d.last.page,'clock');assert.equal(d.last.main,d.calendarTime);
 await at('display');await activate();d=await state();assert.equal(d.display,'contrast');assert.equal(d.displayPaint,'contrast');assert.deepEqual(d.corner,[8,12,18,255]);assert.equal(d.last.page,'clock');
 await activate();d=await state();assert.equal(d.display,'large');assert.equal(d.displayPaint,'large');assert.deepEqual(d.corner,[8,12,18,255]);assert.equal(d.last.page,'clock');
 if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>signalTest.render());writeFileSync(resolve(out,'signal-phone-large.png'),Buffer.from(u.split(',')[1],'base64'))}
 await activate();d=await state();assert.equal(d.display,'standard');assert.equal(d.last.page,'clock');
 await at('next');await activate();d=await state();assert.equal(d.last.page,'district');assert.equal(d.last.main,d.district);
 await activate();d=await state();assert.equal(d.last.page,'conditions');assert.equal(d.last.main,d.actualWeather==='rain'?'Rain':d.actualWeather==='clearing'?'After rain':'Clear');
 await activate();d=await state();assert.equal(d.last.page,'about');assert.match(d.last.detail,/Your own phone: X/);
 await activate();d=await state();assert.equal(d.last.page,'clock');if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>signalTest.render());writeFileSync(resolve(out,'signal-phone-clock.png'),Buffer.from(u.split(',')[1],'base64'))}
 await at('power');await activate();d=await state();assert.equal(d.last.page,'off');assert.equal(d.panelHidden,true);await at('display');await activate();d=await state();assert.equal(d.display,'contrast');assert.equal(d.last.page,'off');assert.equal(d.wallet,first.wallet);assert.deepEqual(d.bag,first.bag);
 const far=await page.evaluate(()=>signalTest.far());assert.equal(far.result,false);assert.notEqual(far.target,'aeroSignalPhone');
 assert.equal(d.phoneTool,true);
 await page.keyboard.press('x');assert.equal((await state()).modalKind,'phone');await page.keyboard.press('Escape');assert.equal((await state()).panelHidden,true);
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS original Signal phone physical power, live clock, pages, off, out-of-reach rejection, existing smartphone and no wallet/bag changes')
}finally{await browser.close()}
