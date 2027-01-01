// Actual physical lab selector and original camera rig, ordinary shutter and cold save.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b111-camera-skin');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.cameraSkinTest={
  enter(){if(!admission)admission={name:'Field visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;jump(0);closePanel();devSimulationClock.setRate(0);return photoSkinStations.map(o=>({zone:o.zone,x:o.x,z:o.z}));},
  at(){const o=photoSkinStations.find(o=>o.zone===0);if(!o)throw Error('Missing photo lab skin');const r=o.lab.interactRoot,local=r.worldToLocal(new THREE.Vector3(o.x,o.y,o.z));for(const depth of [1.15,1.4,1.65,1.9,2.1])for(const side of [0,.25,.5,-.2,-.4]){const p=r.localToWorld(new THREE.Vector3(local.x+side,0,depth));if(!valid(p.x,p.z))continue;x=p.x;z=p.z;zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()===o)return {safe:true,target:o.kind,name:o.name,position:[x,z]}}return {safe:false,target:interactionTarget()?.kind,position:[x,z]}},
  state(){return {skin:photoCameraSkin,color:photoRig.shellMat.color.getHex(),caps:photoRig.capMat.color.getHex(),stations:photoSkinStations.map(o=>o.mat.color.getHex()),photoMode,visible:photoRig.visible,photoLoaded,n:photos.length,photos:photos.map(p=>({id:p.id,bytes:p.bytes,reward:p.reward,submitted:p.submitted})),wallet,bag:{...bag},rewards:JSON.stringify(rewardClaims),zoom:photoZoom,saved:decodeSaveRecord(localStorage.getItem('after-the-tide-life-v1')).data?.photoCameraSkin,modal:modalKind}},
  far(){jump(0);cameraUpdate();return interactPhotoSkin(photoSkinStations[0])},
  render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 };
};
const portrait=process.env.RATLAW_PORTRAIT==='1',browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']}),context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const ready=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.cameraSkinTest,{},{timeout:150000,polling:200}),state=()=>page.evaluate(()=>cameraSkinTest.state()),target=async()=>{let p=await page.evaluate(()=>cameraSkinTest.at());console.log('skin target',p);assert.equal(p.safe,true);assert.equal(p.target,'aeroCameraSkin')},activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await ready();await page.evaluate(()=>cameraSkinTest.enter());const initial=await state();assert.equal(initial.skin,'classic');assert.ok(initial.stations.length>0);
 await target();await activate();let a=await state();assert.equal(a.skin,'aqua');assert.equal(a.saved,'aqua');assert.equal(a.color,0x37a4ad);assert.ok(a.stations.every(c=>c===a.color));assert.equal(a.wallet,initial.wallet);assert.deepEqual(a.bag,initial.bag);assert.equal(a.rewards,initial.rewards);
 if(portrait)await page.locator('#cameraTool').tap();else await page.keyboard.press('k');await page.waitForFunction(()=>cameraSkinTest.state().photoMode&&cameraSkinTest.state().photoLoaded,{},{timeout:30000});
 a=await state();assert.equal(a.photoMode,true);assert.equal(a.visible,true);const u=await page.evaluate(()=>cameraSkinTest.render());writeFileSync(resolve(out,'aqua-camera.png'),Buffer.from(u.split(',')[1],'base64'));
 if(portrait)await page.locator('#photoShutter').tap();else await page.keyboard.press('Space');await page.waitForFunction(n=>cameraSkinTest.state().n===n+1,a.n,{timeout:90000,polling:300});let b=await state();assert.equal(b.photos[0].submitted,false);assert.equal(b.photos[0].reward,0);assert.ok(b.photos[0].bytes>100);assert.equal(b.wallet,initial.wallet);assert.equal(b.rewards,initial.rewards);assert.equal(b.skin,'aqua');assert.equal(b.zoom,a.zoom);
 if(portrait)await page.locator('#photoClose').tap();else await page.keyboard.press('k');await target();await activate();b=await state();assert.equal(b.skin,'pearl');assert.equal(b.saved,'pearl');assert.equal(b.color,0xd1eaf0);assert.equal(await page.evaluate(()=>cameraSkinTest.far()),false);
 await page.reload({waitUntil:'commit'});await ready();await page.evaluate(()=>cameraSkinTest.enter());await page.waitForFunction(()=>cameraSkinTest.state().photoLoaded,{},{timeout:30000});b=await state();assert.equal(b.skin,'pearl');assert.equal(b.color,0xd1eaf0);assert.ok(b.stations.every(c=>c===b.color));assert.equal(b.n,initial.n+1);assert.equal(b.wallet,initial.wallet);assert.deepEqual(b.bag,initial.bag);assert.equal(b.rewards,initial.rewards);assert.equal(errors.length,0,errors.join('\n'));
 console.log('PASS actual shell selection, original camera/shutter, real persistent photograph, two saved shells, cold reload, reach and unchanged rewards/bag');
}finally{await browser.close()}
