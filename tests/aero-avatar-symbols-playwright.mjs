// Actual Classic museum route, original physical glass symbol targeting, no production shortcuts.
// Browser fixture admits a visitor and moves to valid approach points; real E/touch changes screen.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b112-avatar');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.avatarSymbolTest={
  enter(){if(!admission)admission={name:'Symbol visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;jump(0);closePanel();devSimulationClock.setRate(0);if(!avatarSignalDemo)throw Error('no symbol exhibit');return avatarSignalDemo.root.position.toArray()},
  at(key){const o=avatarSignalDemo.buttons.find(o=>o.key===key),r=avatarSignalDemo.root;for(const lateral of [0,.15,-.15,.3,-.3])for(const depth of [1.15,1.25,1.4,1.55,1.7,1.9]){const local=r.worldToLocal(new THREE.Vector3(o.x,o.y,o.z));const p=r.localToWorld(new THREE.Vector3(local.x+lateral,0,depth));if(!valid(p.x,p.z))continue;[x,z]=[p.x,p.z];zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()===o)return{safe:true,key:interactionTarget().key,position:[x,z]}}return{safe:false,target:interactionTarget()?.kind,key:interactionTarget()?.key,position:[x,z]}},
  state(){return {choice:avatarSignalDemo.model.choice,arms:avatarSignalDemo.model.figures.map(f=>f.arm.rotation.z),lights:avatarSignalDemo.model.figures.map(f=>f.baseMat.emissiveIntensity),wallet,bag:{...bag},rewardClaims:JSON.stringify(rewardClaims),identity:playerIdentity.id,panelHidden:$('panel').hidden}},
  far(){jump(0);cameraUpdate();return interactAvatarSymbol(avatarSignalDemo.buttons[0])},
  render(){const r=avatarSignalDemo.root,lateral=innerWidth/innerHeight<.8?.57:0,q=r.localToWorld(new THREE.Vector3(lateral,1.45,.12));let found=false;for(const depth of [2.5,2.25,2.1,1.9,1.7,1.55,1.4,1.25,1.15]){const p=r.localToWorld(new THREE.Vector3(lateral,0,depth));if(!valid(p.x,p.z))continue;x=p.x;z=p.z;yaw=Math.atan2(q.x-x,q.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(q.y-camera.position.y,Math.hypot(q.x-camera.position.x,q.z-camera.position.z));found=true;break;}if(!found)throw Error('no valid screenshot approach');cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png')}
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1',context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>avatarSymbolTest.state()),activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
try{await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.avatarSymbolTest,{},{timeout:150000,polling:200});console.log('Exhibit',await page.evaluate(()=>avatarSymbolTest.enter()));const first=await state();assert.equal(first.choice,null);
 for(const [i,key,pose] of [[0,'welcome',.95],[1,'explore',1.85],[2,'care',1.25]]){const p=await page.evaluate(k=>avatarSymbolTest.at(k),key);console.log('button',key,p);assert.equal(p.safe,true);assert.equal(p.key,key);await activate();const d=await state();assert.equal(d.choice,key);assert.deepEqual(d.arms,[0,1,2].map(j=>j===i?pose:0));assert.deepEqual(d.lights,[0,1,2].map(j=>j===i?.53:0));assert.equal(d.wallet,first.wallet);assert.deepEqual(d.bag,first.bag);assert.equal(d.rewardClaims,first.rewardClaims);assert.equal(d.identity,first.identity);assert.equal(d.panelHidden,true)}
 const u=await page.evaluate(()=>avatarSymbolTest.render());writeFileSync(resolve(out,'avatar-signals.png'),Buffer.from(u.split(',')[1],'base64'));assert.equal(await page.evaluate(()=>avatarSymbolTest.far()),false);assert.equal((await state()).choice,'care');assert.equal(errors.length,0,errors.join('\n'));console.log('PASS actual physical three symbols E/touch, real mutual pose/light, reach, no player-state mutation');
}finally{await browser.close()}
