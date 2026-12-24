// Actual first-visit arrival, physical route and observed visual hierarchy. No
// new save, feed or external provider access; screenshots are real WebGL renders.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/arrival-polish');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.arrivalQA={
  freeze(){devSimulationClock.setRate(0);keys.clear();},
  state(){return {point:[x,z],admission:!!admission,wallet,region:zones[zone]?.id,gate:arrivalGate?.visible,valid:valid(x,z),camera:camera.position.toArray(),target:interactionTarget()?.name,geometry:{people:people.length,amenities:amenities.length},car:arrivalCar.position.toArray(),preGateBlocked:!valid(0,-2.8),parkedCarBlocked:!valid(6.3,-16)};},
  hierarchy(){cameraUpdate();scene.updateMatrixWorld(true);const root=scene.getObjectByName('arrival-forecourt'),p=root.getObjectByName('arrival-sign-sanctuary'),secondary=root.getObjectByName('arrival-sign-welcome'),counter=root.getObjectByName('arrival-sign-admission');
   const samples=[-3,0,3].map(s=>{const point=p.localToWorld(new THREE.Vector3(s,0,.025)),vector=point.clone().sub(camera.position),ray=new THREE.Raycaster(camera.position,vector.clone().normalize(),0,vector.length()+.1),hits=ray.intersectObject(root,true),hit=hits.find(h=>h.object.visible&&h.distance>0);return {s,visible:hit?.object.parent===p,hit:hit?.object.parent?.name||'',projected:point.clone().project(camera).toArray()};});
   let trees=0;root.traverse(o=>{if(o.name.startsWith('arrival-verge-tree-'))trees++});return {primary:p.position.toArray(),secondary:secondary.getWorldPosition(new THREE.Vector3()).toArray(),counter:counter.getWorldPosition(new THREE.Vector3()).toArray(),signWidths:[p.children[1].geometry.parameters.width,secondary.children[1].geometry.parameters.width,counter.children[1].geometry.parameters.width],samples,trees,colliders:colliders.filter(c=>c.i===0&&c.z<0).map(c=>[c.x,c.z,c.w,c.d,c.r]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])};},
  walk(q){keys.clear();let ticks=0,observed=[];while(Math.hypot(q[0]-x,q[1]-z)>.13&&ticks++<180){const d=Math.hypot(q[0]-x,q[1]-z);yaw=Math.atan2(q[0]-x,q[1]-z);pitch=0;keys.add('w');simulationTime+=Math.min(50,d/4.8*1000);simulationWorldStep(simulationTime,Math.min(.05,d/4.8));if(!valid(x,z))throw Error('Walk through invalid geometry '+[x,z]);if(ticks%10===0)observed.push([x,z]);}keys.clear();cameraUpdate();if(Math.hypot(q[0]-x,q[1]-z)>.13)throw Error('Physical walk could not reach '+q+' at '+[x,z]);return {point:[x,z],ticks,observed};},
  faceCounter(){const o=amenities.find(o=>o.kind==='admission');yaw=Math.atan2(o.x-x,o.z-z);pitch=Math.atan2(1.15-1.78,Math.hypot(o.x-x,o.z-z));cameraUpdate();const hit=interactionTarget();return {target:hit?.name,correct:hit===o||hit?.service===o};},
  render(){cameraUpdate();const t=performance.now();actualRender();return {ms:performance.now()-t,world:renderer.domElement.toDataURL('image/png'),render:renderer.info.render,memory:renderer.info.memory};}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});const errors=[],evidence=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const panel=page.locator('#panel');
const shot=async label=>{const r=await page.evaluate(()=>arrivalQA.render()),state=await page.evaluate(()=>arrivalQA.state());writeFileSync(resolve(out,label+'-world.png'),Buffer.from(r.world.split(',')[1],'base64'));evidence.push({label,state,renderMs:r.ms,render:r.render,memory:r.memory});writeFileSync(resolve(out,'trace.json'),JSON.stringify({evidence,errors},null,2));};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.arrivalQA,{},{timeout:150000,polling:200});await page.locator('#enter').evaluate(b=>b.click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});await page.evaluate(()=>arrivalQA.freeze());
 let s=await page.evaluate(()=>arrivalQA.state());assert.deepEqual(s.point,[1,-18]);assert.deepEqual(s.car,[6.3,0,-16]);assert.equal(s.wallet,35);assert.equal(s.admission,false);assert.equal(s.preGateBlocked,true);assert.equal(s.parkedCarBlocked,true);await shot('02-parking');
 const h=await page.evaluate(()=>arrivalQA.hierarchy());console.log('Actual first-spawn sign hierarchy and rays',h);writeFileSync(resolve(out,'hierarchy.json'),JSON.stringify(h,null,2));assert.ok(h.primary[1]>h.secondary[1]+2);assert.ok(h.signWidths[0]>h.signWidths[1]*2);assert.equal(h.trees,8);assert.ok(h.samples.every(s=>s.visible&&Math.abs(s.projected[0])<1&&Math.abs(s.projected[1])<1),'Main entry sign must be unobscured and in frame from first spawn');
 for(const q of [[0,-11],[0,-7.3],[5.5,-7.3]])console.log('Actual physical approach',await page.evaluate(q=>arrivalQA.walk(q),q));assert.equal((await page.evaluate(()=>arrivalQA.faceCounter())).correct,true);await shot('03-welcome-counter');
 await page.keyboard.press('e');const court=panel.getByRole('button',{name:/Court stamp/});await court.waitFor({state:'visible',timeout:45000});await court.evaluate(b=>b.click());await panel.getByPlaceholder('Name on pass (optional)').fill('Arrival QA visitor');await panel.getByRole('button',{name:'Purchase day pass · $5',exact:true}).evaluate(b=>b.click());s=await page.evaluate(()=>arrivalQA.state());assert.equal(s.wallet,30);assert.equal(s.admission,true);assert.equal(s.gate,false);await page.keyboard.press('Escape');
 for(const q of [[0,-7.3],[0,2.5]])console.log('Actual physical post-admission crossing',await page.evaluate(q=>arrivalQA.walk(q),q));s=await page.evaluate(()=>arrivalQA.state());assert.equal(s.region,'wildlands');assert.ok(s.point[1]>2);assert.equal(s.valid,true);assert.equal(errors.length,0);await shot('04-gate-crossing');console.log('PASS actual first arrival, unobstructed landmark sign, unchanged car/gate collision, physical admission walk/payment and entry');
}finally{await browser.close()}
