// Actual Classic museum route, original physical handset button targeting, no production shortcuts.
// Browser fixture admits a visitor and moves to valid approach points; real E/touch changes screen.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b105-holo');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.holoTest={
  enter(){if(!admission)admission={name:'Signal visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;jump(0);devSimulationClock.setRate(0);if(!holoDemo)throw Error('no original game device');return holoDemo.root.position.toArray();},
  at(key){const o=holoDemo.buttons.find(o=>o.key===key),r=holoDemo.root;for(const lateral of [0,.15,-.15,.3,-.3])for(const depth of [1.15,1.25,1.4,1.55,1.7]){const local=r.worldToLocal(new THREE.Vector3(o.x,o.y,o.z));const p=r.localToWorld(new THREE.Vector3(local.x+lateral,0,depth));if(!valid(p.x,p.z))continue;[x,z]=[p.x,p.z];zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()===o)return{safe:valid(x,z),key:interactionTarget().key,position:[x,z]}}return {safe:valid(x,z),kind:interactionTarget()?.kind,key:interactionTarget()?.key,position:[x,z]}},
  state(){return {state:{...holoDemo.state},pane:holoDemo.pane.position.toArray(),wallet,bag:{...bag},target:interactionTarget()?.kind,key:interactionTarget()?.key,pose:[x,z,yaw,pitch],modalKind,panelHidden:$('panel').hidden,calendarTime:clockText(parkCalendar.minute),district:zones[zone].name,actualWeather:weatherState,phoneTool:!!$('phoneTool')}},
  far(){jump(0);cameraUpdate();return {target:interactionTarget()?.kind,result:interactHoloWindow(holoDemo.buttons[0])}},
  render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1',context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>holoTest.state()),activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
const at=async key=>{const a=await page.evaluate(key=>holoTest.at(key),key);console.log('physical button',key,a);assert.equal(a.safe,true);assert.equal(a.key,key);return a};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.holoTest,{},{timeout:150000,polling:200});
 const position=await page.evaluate(()=>holoTest.enter());console.log('Holo Window at',position);await at('grab');const first=await state();assert.deepEqual(first.state,{x:0,y:0,grabbed:false});await activate();let d=await state();assert.equal(d.state.grabbed,true);const focusedPose=d.pose;assert.deepEqual(focusedPose.slice(0,2),first.pose.slice(0,2));
 if(portrait){
  const v=page.viewportSize(),cdp=await context.newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:v.width/2,y:v.height/2}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:v.width/2+45,y:v.height/2-30}]});
  {const mid=await state();console.log('first touch movement',mid.state);assert.equal(mid.state.grabbed,true);assert.ok(mid.state.x>.1)}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:v.width/2+90,y:v.height/2-60}]});
  {const mid=await state();console.log('second touch movement',mid.state);assert.equal(mid.state.grabbed,true);assert.ok(mid.state.x>.25);assert.deepEqual(mid.pose,focusedPose)}
  if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>holoTest.render());writeFileSync(resolve(out,'holo-grabbed.png'),Buffer.from(u.split(',')[1],'base64'))}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  d=await state();assert.equal(d.state.grabbed,false);assert.ok(d.state.x>.25);assert.ok(d.state.y>.14);
 }else{
  await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowUp');d=await state();assert.ok(d.state.x>.08);assert.ok(d.state.y>.06);
  const v=page.viewportSize();await page.mouse.move(v.width/2,v.height/2);await page.mouse.down();await page.mouse.move(v.width/2+130,v.height/2-90,{steps:5});{const mid=await state();assert.equal(mid.state.grabbed,true);assert.deepEqual(mid.pose,focusedPose)}await page.mouse.up();
  d=await state();assert.equal(d.state.grabbed,false);assert.equal(d.state.x,.55);assert.equal(d.state.y,.38);
 }
 console.log('drag result',d.state,d.pane);assert.equal(d.pane[0],d.state.x);assert.equal(d.pane[1],1.87+d.state.y);assert.deepEqual(d.pose.slice(0,2),focusedPose.slice(0,2));assert.notDeepEqual(d.pose.slice(2),focusedPose.slice(2));assert.equal(d.panelHidden,true);assert.equal(d.wallet,first.wallet);assert.deepEqual(d.bag,first.bag);
 if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>holoTest.render());writeFileSync(resolve(out,'holo-moved.png'),Buffer.from(u.split(',')[1],'base64'))}
 await at('reset');await activate();d=await state();assert.deepEqual(d.state,{x:0,y:0,grabbed:false});
 await at('grab');await activate();await page.keyboard.press('Escape');assert.equal((await state()).state.grabbed,false);
 const far=await page.evaluate(()=>holoTest.far());assert.equal(far.result,false);assert.notEqual(far.target,'aeroHoloWindow');
 assert.equal(d.phoneTool,true);await page.keyboard.press('x');assert.equal((await state()).modalKind,'phone');await page.keyboard.press('Escape');assert.equal((await state()).panelHidden,true);
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS Holographic window physical grab, bounded drag, keyboard, reset, reach, smartphone, wallet/bag unchanged');

}finally{await browser.close()}
