// Actual first-visit arrival, physical route and observed visual hierarchy. No
// new save, feed or external provider access; isolated production-globe screenshot is a real WebGL render; route assertions exercise the actual installed world.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/aero-earth');mkdirSync(out,{recursive:true});
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 window.arrivalQA={
  freeze(){devSimulationClock.setRate(0);keys.clear();window.requestAnimationFrame=()=>0;},
  visualTick(){aeroEntranceEarth.tick(.1,{visible:zone===0,reducedMotion:window.matchMedia('(prefers-reduced-motion: reduce)').matches});},
  globe(){const g=aeroEntranceEarth,root=g.root;scene.updateMatrixWorld(true);cameraUpdate();return {angle:g.angle,center:g.globe.getWorldPosition(new THREE.Vector3()).project(camera).toArray(),bounds:new THREE.Box3().setFromObject(root,true).min.toArray(),meridian:!!root.getObjectByName('Suspension meridian'),atmosphere:!!root.getObjectByName('Earth atmospheric limb'),limbDepthWrite:g.atmosphere.material.depthWrite,map:g.globe.material.map.image.width,high:g.highDetail,vertices:g.globe.geometry.attributes.position.count,limbVertices:g.atmosphere.geometry.attributes.position.count,radii:[g.globe.geometry.parameters.radius,g.atmosphere.geometry.parameters.radius],admission,colliders:colliders.filter(c=>c.i===0&&c.z<0).length}},
  faceGlobe(){yaw=Math.atan2(-x,-2.65-z);pitch=Math.atan2(8.94-1.78,Math.hypot(x,-2.65-z));cameraUpdate();},
  resetView(){yaw=0;pitch=0;cameraUpdate();},
  state(){return {point:[x,z],admission:!!admission,wallet,region:zones[zone]?.id,gate:arrivalGate?.visible,valid:valid(x,z),camera:camera.position.toArray(),target:interactionTarget()?.name,geometry:{people:people.length,amenities:amenities.length},car:arrivalCar.position.toArray(),preGateBlocked:!valid(0,-2.8),parkedCarBlocked:!valid(6.3,-16)};},
  hierarchy(){cameraUpdate();scene.updateMatrixWorld(true);const root=scene.getObjectByName('arrival-forecourt'),p=root.getObjectByName('arrival-sign-sanctuary'),secondary=root.getObjectByName('arrival-sign-welcome'),counter=root.getObjectByName('arrival-sign-admission');
   const samples=[-3,0,3].map(s=>{const point=p.localToWorld(new THREE.Vector3(s,0,.025)),vector=point.clone().sub(camera.position),ray=new THREE.Raycaster(camera.position,vector.clone().normalize(),0,vector.length()+.1),hits=ray.intersectObject(root,true),hit=hits.find(h=>h.object.visible&&h.distance>0);return {s,visible:hit?.object.parent===p,hit:hit?.object.parent?.name||'',projected:point.clone().project(camera).toArray()};});
   let trees=0;root.traverse(o=>{if(o.name.startsWith('arrival-verge-tree-'))trees++});return {primary:p.position.toArray(),secondary:secondary.getWorldPosition(new THREE.Vector3()).toArray(),counter:counter.getWorldPosition(new THREE.Vector3()).toArray(),signWidths:[p.children[1].geometry.parameters.width,secondary.children[1].geometry.parameters.width,counter.children[1].geometry.parameters.width],samples,trees,colliders:colliders.filter(c=>c.i===0&&c.z<0).map(c=>[c.x,c.z,c.w,c.d,c.r]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])};},
  walk(q){keys.clear();let ticks=0,observed=[];while(Math.hypot(q[0]-x,q[1]-z)>.13&&ticks++<180){const d=Math.hypot(q[0]-x,q[1]-z);yaw=Math.atan2(q[0]-x,q[1]-z);pitch=0;keys.add('w');simulationTime+=Math.min(50,d/4.8*1000);simulationWorldStep(simulationTime,Math.min(.05,d/4.8));if(!valid(x,z))throw Error('Walk through invalid geometry '+[x,z]);if(ticks%10===0)observed.push([x,z]);}keys.clear();cameraUpdate();if(Math.hypot(q[0]-x,q[1]-z)>.13)throw Error('Physical walk could not reach '+q+' at '+[x,z]);return {point:[x,z],ticks,observed};},
  faceCounter(){const o=amenities.find(o=>o.kind==='admission');o.interactRoot.updateWorldMatrix(true,false);const p=o.interactRoot.localToWorld(new THREE.Vector3(0,1.75,o.counterFront||1));yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(p.y-(playerGroundHeight(x,z)+1.78),Math.hypot(p.x-x,p.z-z));cameraUpdate();const hit=interactionTarget();return {target:hit?.name,correct:hit===o||hit?.service===o,position:[x,z],front:p.toArray(),candidates:counterCandidates(o,targetProfile(o.kind)).length};},
  renderGlobe(){
   // Render the exact installed production globe in isolation. The route below
   // independently exercises the real world, physics and admission controls.
   const isolated=new THREE.Scene();isolated.background=new THREE.Color(0x8bd8f1);
   const model=aeroEntranceEarth.root.clone(true);model.position.set(0,0,0);isolated.add(model);
   isolated.add(new THREE.HemisphereLight(0xffffff,0x446682,2));
   const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(3,6,8);isolated.add(sun);
   const view=new THREE.PerspectiveCamera(35,1,.1,50);view.position.set(0,0,9);view.lookAt(0,0,0);
   const canvas=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});
   try{canvas.setSize(360,360);const t=performance.now();canvas.render(isolated,view);
    return {ms:performance.now()-t,world:canvas.domElement.toDataURL('image/png'),render:canvas.info.render,memory:canvas.info.memory};
   }finally{canvas.dispose();}
  }
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const touch=!!process.env.RATLAW_EARTH_TOUCH;const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:800},deviceScaleFactor:1,hasTouch:touch,isMobile:touch});const errors=[],evidence=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const panel=page.locator('#panel');
const shot=async label=>{const r=await page.evaluate(()=>arrivalQA.renderGlobe()),state=await page.evaluate(()=>arrivalQA.state());writeFileSync(resolve(out,label+'-world.png'),Buffer.from(r.world.split(',')[1],'base64'));evidence.push({label,state,renderMs:r.ms,render:r.render,memory:r.memory});writeFileSync(resolve(out,'trace.json'),JSON.stringify({evidence,errors},null,2));};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.arrivalQA,{},{timeout:150000,polling:200});if(touch)await page.locator('#enter').tap();else await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});await page.evaluate(()=>arrivalQA.freeze());
 let s=await page.evaluate(()=>arrivalQA.state());assert.deepEqual(s.point,[1,-18]);assert.deepEqual(s.car,[6.3,0,-16]);assert.equal(s.wallet,35);assert.equal(s.admission,false);assert.equal(s.preGateBlocked,true);assert.equal(s.parkedCarBlocked,true);
 const before=await page.evaluate(()=>arrivalQA.globe());assert.ok(before.meridian&&before.atmosphere&&before.limbDepthWrite===false&&before.map===512&&before.bounds[1]>5.6);const after=await page.evaluate(()=>{arrivalQA.visualTick();return arrivalQA.globe()});assert.ok(after.angle!==before.angle,'controlled visual tick rotation');console.log('PASS controlled globe motion and atmospheric shell',before.angle,after.angle);
 await page.emulateMedia({reducedMotion:'reduce'});const frozen=await page.evaluate(()=>arrivalQA.globe());assert.equal((await page.evaluate(()=>{arrivalQA.visualTick();return arrivalQA.globe()})).angle,frozen.angle);console.log('PASS reduced-motion globe stays fixed');if(!process.env.RATLAW_EARTH_NO_CAPTURE)await shot('isolated-installed-globe');
 if(process.env.RATLAW_EARTH_QUALITY_QA){
  // The frozen first-spawn fixture stops HUD animation; exercise the production
  // menu and button handlers without requiring the cinematic to animate.
  const state=()=>page.evaluate(()=>arrivalQA.globe()),toggle=()=>page.evaluate(()=>{const menu=document.getElementById('more'),detail=document.getElementById('detail');if(!document.getElementById('tools').classList.contains('expanded'))menu.click();if(!document.getElementById('tools').classList.contains('expanded')||getComputedStyle(detail).display==='none')throw Error('Actual graphics menu did not open');detail.click();return detail.textContent;});
  const high=await state();assert.match(await toggle(),/Economy/);const low=await state();assert.equal(low.high,false);assert.equal(low.map,256);assert.ok(low.vertices<high.vertices&&low.limbVertices<high.limbVertices);assert.deepEqual(low.radii,high.radii);assert.equal(low.angle,high.angle);assert.equal(low.colliders,high.colliders);assert.ok(low.meridian&&low.atmosphere);if(!process.env.RATLAW_EARTH_NO_CAPTURE)await shot('isolated-economy-globe');
  assert.match(await toggle(),/High/);const restored=await state();assert.equal(restored.high,true);assert.deepEqual(restored,high);console.log('PASS real Graphics toggle preserves arrival globe, reduces vertices and map, restores detail',JSON.stringify({high,low,restored}));
 }

 await page.emulateMedia({reducedMotion:'no-preference'});await page.evaluate(()=>arrivalQA.resetView());
 const h=await page.evaluate(()=>arrivalQA.hierarchy());console.log('Actual first-spawn sign hierarchy and rays',h);writeFileSync(resolve(out,'hierarchy.json'),JSON.stringify(h,null,2));assert.ok(h.primary[1]>h.secondary[1]+2);assert.ok(h.signWidths[0]>h.signWidths[1]*2);assert.equal(h.trees,8);assert.ok(h.samples.every(s=>s.visible&&(touch||Math.abs(s.projected[0])<1&&Math.abs(s.projected[1])<1)),'Main entry sign must be unobscured and in frame from first spawn');
 for(const q of [[0,-11],[0,-8.6],[3.5,-8.6]])console.log('Actual physical approach',await page.evaluate(q=>arrivalQA.walk(q),q));const facing=await page.evaluate(()=>arrivalQA.faceCounter());console.log('Physical window front target',facing);assert.equal(facing.correct,true,JSON.stringify(facing));
 if(touch){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e');await panel.getByRole('heading',{name:'Your first stop',exact:true}).waitFor({state:'visible',timeout:45000});const court=panel.getByRole('button',{name:/Little Farmyard/});if(touch)await court.tap();else await court.click();await panel.getByRole('heading',{name:'Visitor Welcome Center',exact:true}).waitFor({timeout:45000});await panel.getByRole('textbox',{name:'Name for your personalized admission ticket'}).fill('Arrival QA visitor');const buy=panel.getByRole('button',{name:'Purchase day pass · $5',exact:true});if(touch)await buy.tap({timeout:90000});else await buy.click({timeout:90000});await panel.getByRole('heading',{name:'Ratlaw day pass',exact:true}).waitFor({timeout:45000});s=await page.evaluate(()=>arrivalQA.state());assert.equal(s.wallet,30);assert.equal(s.admission,true);assert.equal(s.gate,false);await page.keyboard.press('Escape');
 for(const q of [[0,-8.6],[0,2.5]])console.log('Actual physical post-admission crossing',await page.evaluate(q=>arrivalQA.walk(q),q));s=await page.evaluate(()=>arrivalQA.state());assert.equal(s.region,'wildlands');assert.ok(s.point[1]>2);assert.equal(s.valid,true);assert.equal(errors.length,0);writeFileSync(resolve(out,'route.json'),JSON.stringify({state:s,errors},null,2));console.log('PASS actual first arrival, atmospheric globe, unobstructed landmark sign, unchanged car/gate collision, physical admission walk/payment and entry');
}finally{await browser.close()}
