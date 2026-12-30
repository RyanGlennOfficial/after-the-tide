// Actual world display and visitor interaction; test-only fixture positions at a verified approach.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 window.wildlifeQA={
  approach(){if(!admission)admission={name:'Wildlife rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();keys.clear();third=0;camMode=-1;jumpHeight=jumpVelocity=0;
   const entry=aeroWildlifeBubbles[0];if(!entry)throw Error('Wildlife display not constructed');const s=entry.station;zone=entry.zone;skyState(zone);const [wx,wz]=s.center;x=wx;z=wz+2.55;
   if(!playerWalkable(x,z))throw Error('Unsafe visitor approach');pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(wx-x,wz+1.03-z);pitch=Math.atan2(position(wz,wx).y+1.34-playerGroundHeight(x,z)-1.78,Math.hypot(wx-x,wz+1.03-z));cameraUpdate();renderVisit=()=>camera.updateMatrixWorld();return this.state();},
  state(){const e=aeroWildlifeBubbles[0],s=e?.station;return {count:aeroWildlifeBubbles.length,zone:e?.zone,center:s?.center,paused:s?.paused,inside:s?.bubbles.map(b=>b.inside),phases:s?.bubbles.map(b=>b.approach),labels:s?.labels.map(l=>({name:l.card.name,phase:l.card.userData.phase,visible:l.card.visible,width:l.card.geometry.parameters.width,height:l.card.geometry.parameters.height,projected:l.card.getWorldPosition(new THREE.Vector3()).project(camera).toArray()})),time:s?.bubbles.map(b=>b.time),positions:s?.bubbles.map(b=>b.actor.position.toArray()),names:s?.bubbles.map(b=>b.actor.name),root:s?.root.name,safe:s?playerWalkable(...s.center):null,approach:playerWalkable(x,z),target:interactionTarget()?.kind,panel:$('panel').hidden,wallet,claims:JSON.stringify(rewardClaims),render:renderer.info.render.calls,visitor:[x,z],parkMinute:parkCalendar.minute,sunIntensity:sun.intensity,sunDirection:sun.position.clone().normalize().toArray(),insideFraction:promenadeIndoorFraction(zones,z,zone),light:s?.bubbles.map(b=>({strength:b.film.material.uniforms?.sunStrength?.value??0,direction:b.film.material.uniforms?.sunWorld?.value.toArray()??[],phase:b.film.phase}))}},
  labelOverview(){const s=aeroWildlifeBubbles[0].station;s.root.updateMatrixWorld(true);camera.updateMatrixWorld(true);
   const ray=new THREE.Raycaster(),rows=s.labels.map(l=>{const card=l.card,w=card.geometry.parameters.width,h=card.geometry.parameters.height,center=card.getWorldPosition(new THREE.Vector3());const corners=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([sx,sy])=>card.localToWorld(new THREE.Vector3(sx*w/2,sy*h/2,0)).project(camera).toArray());
    const aim=center.clone().sub(camera.position);ray.set(camera.position,aim.clone().normalize());const first=ray.intersectObject(s.root,true)[0]?.object;
    const screenX=corners.map(v=>v[0]),screenY=corners.map(v=>v[1]);return {name:card.name,phase:card.userData.phase,corners,unoccluded:first===card,pixelsWide:(Math.max(...screenX)-Math.min(...screenX))*innerWidth/2,pixelsHigh:(Math.max(...screenY)-Math.min(...screenY))*innerHeight/2};});
   return {rows,viewport:[innerWidth,innerHeight],target:interactionTarget()?.kind};},
  qualityState(){const g=aeroGardenBubbles[0],f=aeroGardenFish[0].school,a=aeroGardenAquariums[0].aquarium,w=aeroWildlifeBubbles[0].station;return {high:highDetail,target:interactionTarget()?.kind,shells:w.bubbles.map(b=>({vertices:b.shell.geometry.attributes.position.count,radius:b.shell.geometry.parameters.radius,visible:b.shell.visible,stock:b.film.material.isMeshStandardMaterial===true,actor:b.actor.visible})),garden:g.highDetail,fish:f.group.children.filter(o=>o.visible).length,aquarium:a.fish.filter(o=>o.f.visible).length,globe:a.shell.visible,button:g.button.visible,control:w.root.getObjectByName('Bubble wildlife observation control').visible,cabins:aeroTransitVisuals.map(v=>({visible:v.cabin.visible,vertices:v.cabin.getObjectByName('Transit bubble shell').geometry.attributes.position.count,radius:v.cabin.getObjectByName('Transit bubble shell').geometry.parameters.radius}))};},
  closeView(dx,dz,mode=0){const e=aeroWildlifeBubbles[0],s=e.station,[wx,wz]=s.center;zone=e.zone;skyState(zone);keys.clear();
   x=wx+dx;z=wz+dz;if(!playerWalkable(x,z))return {walkable:false,dx,dz};pxLast=x;pzLast=z;footX=x;footZ=z;third=mode;camMode=-1;jumpHeight=jumpVelocity=0;
   const target=s.root.getObjectByName('Bubble wildlife observation control').getWorldPosition(new THREE.Vector3());const dy=target.y-playerGroundHeight(x,z)-1.78;
   yaw=Math.atan2(target.x-x,target.z-z);pitch=Math.atan2(dy,Math.hypot(target.x-x,target.z-z));cameraUpdate();
   const projected=target.clone().project(camera);const shells=s.bubbles.map(b=>({distance:b.shell.getWorldPosition(new THREE.Vector3()).distanceTo(camera.position),radius:b.shell.geometry.parameters.radius,transparent:b.shell.material.transparent,depthWrite:b.shell.material.depthWrite,order:b.shell.renderOrder}));
   return {walkable:true,dx,dz,mode,target:interactionTarget()?.kind,projected:projected.toArray(),camera:camera.position.toArray(),shells};},
  filmView(dx,dz,pair){const e=aeroWildlifeBubbles[0],s=e.station,[wx,wz]=s.center;zone=e.zone;skyState(zone);keys.clear();third=0;camMode=-1;
   x=wx+dx;z=wz+dz;if(!playerWalkable(x,z)||position(z,x).i!==e.zone)return null;pxLast=x;pzLast=z;footX=x;footZ=z;jumpHeight=jumpVelocity=0;
   const centers=s.bubbles.map(b=>b.shell.getWorldPosition(new THREE.Vector3()));const aim=centers[pair[0]].clone().add(centers[pair[1]]).multiplyScalar(.5);
   yaw=Math.atan2(aim.x-x,aim.z-z);pitch=Math.atan2(aim.y-playerGroundHeight(x,z)-1.78,Math.hypot(aim.x-x,aim.z-z));cameraUpdate();
   const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion),up=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion),aspect=camera.aspect;
   const shapes=centers.map((center,i)=>{const p=center.clone().project(camera),r=s.bubbles[i].shell.geometry.parameters.radius,q=center.clone().addScaledVector(right,r).project(camera),u=center.clone().addScaledVector(up,r).project(camera);return {x:p.x,y:p.y,z:p.z,rx:Math.abs(q.x-p.x),ry:Math.abs(u.y-p.y),clearance:center.distanceTo(camera.position)-r,visible:s.bubbles[i].shell.visible}});
   const [a,b]=pair.map(i=>shapes[i]),dist=Math.hypot((a.x-b.x)*aspect,a.y-b.y),radii=(a.rx+b.rx)*aspect;
   const fits=[a,b].every(v=>v.z>=-1&&v.z<=1&&Math.abs(v.x)+v.rx<=.98&&Math.abs(v.y)+v.ry<=.98&&v.clearance>.04&&v.visible);return {dx,dz,pair,ratio:dist/radii,fits,shapes};},
  filmOverlap(){let best=null;for(const dx of [-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6])for(const dz of [-2,-1.5,0,1.5,2,3,4])for(const pair of [[0,1],[1,2],[0,2]]){const v=this.filmView(dx,dz,pair);if(v?.fits&&Number.isFinite(v.ratio)&&(!best||v.ratio<best.ratio))best=v;}if(best)this.filmView(best.dx,best.dz,best.pair);return best;},
  lighting(minute){parkCalendar.minute=minute;normalizeCalendar();smoothLight(1);return this.state()},
  capture(){renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png')},
  leave(){const q=[[0,35],[0,48],[0,62],[2,35]].find(([a,b])=>playerWalkable(a,b)&&position(b,a).i===0);if(!q)throw Error('No safe off-zone fixture');[x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;zone=0;skyState(zone);cameraUpdate();return position(z,x).i;},
  save(){if(!saveLife())throw Error('Save rejected');return JSON.parse(localStorage.getItem('after-the-tide-life-v1'))},
  saved(){return JSON.parse(localStorage.getItem('after-the-tide-life-v1'))}
 };
};
const touch=!!process.env.RATLAW_WILDLIFE_TOUCH;
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1024,height:720},hasTouch:touch,deviceScaleFactor:.65}),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){const source=readFileSync(path,'utf8'),needle='initPhysical();buildGeography();';assert.equal(source.split(needle).length,2);return route.fulfill({contentType:'text/html',body:source.replace(needle,()=>`initPhysical();\n(${fixture.toString()})();\nbuildGeography();`)})}return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>wildlifeQA.state());const press=async()=>{if(touch){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.wildlifeQA,{},{timeout:150000,polling:200});const enter=await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled)throw Error('Entry control not ready');const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}});if(touch)await page.touchscreen.tap(enter.x,enter.y);else await page.mouse.click(enter.x,enter.y);await page.waitForFunction(()=>document.getElementById('intro').hidden,{},{timeout:120000,polling:250});
 const start=await page.evaluate(()=>wildlifeQA.approach());console.log('Actual approach',start);assert.equal(start.count,1);assert.equal(start.zone,2);assert.equal(start.safe,false);assert.equal(start.approach,true);assert.deepEqual(start.names,['fantasy fish','fantasy penguin','fantasy jelly']);assert.equal(start.target,'aeroWildlifeBubble');
 const verifyLabels=s=>{assert.deepEqual(s.labels.map(l=>l.name),['Wildlife passage label Fish','Wildlife passage label Penguin','Wildlife passage label Jelly']);assert.deepEqual(s.labels.map(l=>l.phase),s.phases);assert.ok(s.labels.every(l=>l.visible&&l.width>0&&l.height>0));assert.deepEqual(s.phases.map(p=>p==='Crossing'),s.inside);};
 verifyLabels(start);assert.ok(Math.abs(start.labels[1].projected[0])<1&&Math.abs(start.labels[1].projected[1])<1,'center physical label visible');
 if(process.env.RATLAW_BUBBLE_CONSOLE_QA){
  const overview=await page.evaluate(()=>wildlifeQA.labelOverview());console.log('Actual world-space console projection and clearance',JSON.stringify(overview));
  assert.equal(overview.target,'aeroWildlifeBubble');assert.deepEqual(overview.rows.map(v=>v.name),['Wildlife passage label Fish','Wildlife passage label Penguin','Wildlife passage label Jelly']);
  assert.ok(overview.rows.every(v=>v.unoccluded&&v.pixelsWide>=70&&v.pixelsHigh>=12&&v.corners.every(c=>Math.abs(c[0])<.98&&Math.abs(c[1])<.98&&c[2]>-1&&c[2]<1)),'all three physical cards fit and are unobstructed at the authored approach');
  if(process.env.RATLAW_WILDLIFE_SCREENSHOT){const png=await page.evaluate(()=>wildlifeQA.capture());writeFileSync(process.env.RATLAW_WILDLIFE_SCREENSHOT.replace('.png','-console.png'),Buffer.from(png.split(',')[1],'base64'));}
 }
 if(process.env.RATLAW_BUBBLE_QUALITY_QA){
  const quality=()=>page.evaluate(()=>wildlifeQA.qualityState());const high=await quality();const clickUI=async id=>{const control=page.locator(id);if(touch)await control.tap({timeout:30000});else await control.click({timeout:30000});};
  if(!await page.locator('#detail').isVisible())await clickUI('#more');await clickUI('#detail');
  await page.waitForFunction(()=>!wildlifeQA.qualityState().high,{}, {timeout:30000});const low=await quality();console.log('Actual economy geometry',JSON.stringify({high,low}));assert.equal(low.target,'aeroWildlifeBubble');assert.equal(low.garden,false);assert.equal(low.fish,2);assert.equal(low.aquarium,2);assert.ok(low.globe&&low.control&&low.button);assert.ok(low.shells.every((b,i)=>b.visible&&b.actor&&b.stock&&b.radius===high.shells[i].radius&&b.vertices<high.shells[i].vertices));assert.ok(low.cabins.every((b,i)=>b.visible&&b.radius===high.cabins[i].radius&&b.vertices<high.cabins[i].vertices));
  if(process.env.RATLAW_WILDLIFE_SCREENSHOT){const png=await page.evaluate(()=>wildlifeQA.capture());writeFileSync(process.env.RATLAW_WILDLIFE_SCREENSHOT.replace('.png','-economy.png'),Buffer.from(png.split(',')[1],'base64'));}
  await press();await page.waitForFunction(()=>wildlifeQA.state().paused,{}, {timeout:30000});await press();await page.waitForFunction(()=>!wildlifeQA.state().paused,{}, {timeout:30000});
  if(!await page.locator('#detail').isVisible())await clickUI('#more');await clickUI('#detail');await page.waitForFunction(()=>wildlifeQA.qualityState().high,{}, {timeout:30000});const restored=await quality();assert.deepEqual(restored.shells,high.shells);assert.deepEqual(restored.cabins,high.cabins);assert.equal(restored.fish,3);assert.equal(restored.aquarium,3);assert.ok(restored.globe&&restored.control&&restored.button);
 }
 if(process.env.RATLAW_BUBBLE_CLOSEUP_QA){
  const poses=await page.evaluate(()=>[[0,1.50,0],[0,1.75,0],[-1.25,1.70,0],[1.25,1.70,0],[0,2.55,0],[0,-2.55,0],[0,1.50,2]].map(p=>wildlifeQA.closeView(...p)));
  console.log('Actual closeup poses',JSON.stringify(poses));
  for(const pose of poses.filter(p=>p.walkable)){assert.ok(pose.shells.every(b=>b.distance>b.radius+.04&&b.transparent&&!b.depthWrite&&b.order===3),'camera outside film, transparent sorting contract');}
  for(const pose of poses.slice(0,5).filter(p=>p.walkable)){assert.ok(Math.abs(pose.projected[0])<.01&&Math.abs(pose.projected[1])<.01);assert.equal(pose.target,'aeroWildlifeBubble','visible exact reticle at '+JSON.stringify(pose));}
  assert.equal(poses[0].walkable,true,'nearest front approach must be walkable');assert.notEqual(poses[5].target,'aeroWildlifeBubble','no through-display rear interaction');
  if(process.env.RATLAW_BUBBLE_CLOSEUP_SCREENSHOT){for(const [name,dx,dz] of [['front',0,1.5],['left',-1.25,1.7],['right',1.25,1.7]]){const p=await page.evaluate(([dx,dz])=>wildlifeQA.closeView(dx,dz),[dx,dz]);if(p.walkable){const png=await page.evaluate(()=>wildlifeQA.capture());writeFileSync(process.env.RATLAW_BUBBLE_CLOSEUP_SCREENSHOT+'-'+name+'.png',Buffer.from(png.split(',')[1],'base64'));}}}
  if(process.env.RATLAW_BUBBLE_OVERLAP_QA){
   const view=await page.evaluate(()=>wildlifeQA.filmOverlap());console.log('Actual film-centered overlap candidate',JSON.stringify(view));
   assert.ok(view?.fits,'a safe actual film-centered viewpoint must be available');assert.ok(view.ratio<.95,'adjacent real transparent film silhouettes must overlap on screen at the selected safe viewpoint');
   const image=await page.evaluate(()=>wildlifeQA.capture());if(process.env.RATLAW_BUBBLE_CLOSEUP_SCREENSHOT)writeFileSync(process.env.RATLAW_BUBBLE_CLOSEUP_SCREENSHOT+'-film-overlap.png',Buffer.from(image.split(',')[1],'base64'));
   assert.ok(view.shapes.every(v=>v.clearance>.04),'camera stays outside every adjacent film');
   console.log('Actual projection ratio distance/sum of radii:',view.ratio);
  }
  await page.evaluate(()=>wildlifeQA.closeView(0,1.5));
  const near=await state();
  await press();await page.waitForFunction(()=>wildlifeQA.state().paused,{timeout:30000});assert.equal((await state()).panel,true);
  await press();await page.waitForFunction(()=>!wildlifeQA.state().paused,{timeout:30000});
  if(!touch){await page.keyboard.down('w');await page.waitForTimeout(700);await page.keyboard.up('w');const after=await state();assert.ok(after.visitor[1]>=near.center[1]+1.45,'actual walking must not cross display collision');}
  await page.evaluate(()=>wildlifeQA.approach());
 }
 await page.waitForFunction(before=>wildlifeQA.state().positions.some((p,i)=>p.some((v,j)=>Math.abs(v-before[i][j])>.01)),start.positions,{timeout:120000,polling:200});const moved=await state();assert.equal(moved.wallet,start.wallet);assert.equal(moved.claims,start.claims);verifyLabels(moved);
 if(process.env.RATLAW_WILDLIFE_PASSAGE_QA){
  await page.waitForFunction(()=>wildlifeQA.state().inside.some(Boolean),{},{timeout:160000,polling:200});const crossing=await state();verifyLabels(crossing);const index=crossing.inside.indexOf(true);assert.equal(crossing.labels[index].phase,'Crossing');
  if(process.env.RATLAW_WILDLIFE_SCREENSHOT){const png=await page.evaluate(()=>wildlifeQA.capture());writeFileSync(process.env.RATLAW_WILDLIFE_SCREENSHOT.replace('.png','-crossing.png'),Buffer.from(png.split(',')[1],'base64'));}
  await page.waitForFunction(i=>wildlifeQA.state().phases[i]==='Departing',index,{timeout:160000,polling:200});const departed=await state();verifyLabels(departed);assert.equal(departed.inside[index],false);console.log('PASS actual observable crossing and departure',JSON.stringify({crossing:crossing.phases,departure:departed.phases,index}));
 }
 if(process.env.RATLAW_SHIMMER_QA){
   const matchesLight=({light,sunIntensity,sunDirection})=>light.every(l=>Math.abs(l.strength-Math.max(0,Math.min(1,sunIntensity/2.5)))<.005&&l.direction.every((v,i)=>Math.abs(v-sunDirection[i])<.005));
   await page.evaluate(()=>wildlifeQA.lighting(720));await page.waitForFunction(()=>{const s=wildlifeQA.state();return s.parkMinute>=720&&s.parkMinute<730&&s.light.every(l=>l.strength>.3&&Math.abs(l.strength-s.sunIntensity/2.5)<.005)},{},{timeout:30000,polling:200});const noon=await state();assert.ok(matchesLight(noon));
   await page.evaluate(()=>wildlifeQA.lighting(120));await page.waitForFunction(()=>{const s=wildlifeQA.state();return s.parkMinute>=120&&s.parkMinute<130&&s.light.every(l=>l.strength<.17&&Math.abs(l.strength-s.sunIntensity/2.5)<.005)},{},{timeout:30000,polling:200});const night=await state();assert.ok(matchesLight(night));
   assert.ok(noon.light[0].direction.some((v,i)=>Math.abs(v-night.light[0].direction[i])>.1));assert.ok(noon.light[0].strength-night.light[0].strength>.15);assert.ok(noon.insideFraction>.5);console.log('Actual daylight/night shader uniforms',JSON.stringify({noon:{minute:noon.parkMinute,sun:noon.sunIntensity,light:noon.light},night:{minute:night.parkMinute,sun:night.sunIntensity,light:night.light}}));
   if(process.env.RATLAW_WILDLIFE_SCREENSHOT){const png=await page.evaluate(()=>wildlifeQA.capture());writeFileSync(process.env.RATLAW_WILDLIFE_SCREENSHOT.replace('.png','-night.png'),Buffer.from(png.split(',')[1],'base64'))}
   await page.evaluate(()=>wildlifeQA.lighting(720));await page.waitForFunction(()=>{const s=wildlifeQA.state();return s.light.every(l=>l.strength>.3&&Math.abs(l.strength-s.sunIntensity/2.5)<.005)},{},{timeout:30000,polling:200});assert.ok(matchesLight(await state()));}
 if(process.env.RATLAW_WILDLIFE_SCREENSHOT){const png=await page.evaluate(()=>wildlifeQA.capture());writeFileSync(process.env.RATLAW_WILDLIFE_SCREENSHOT,Buffer.from(png.split(',')[1],'base64'))}
 await press();await page.waitForFunction(()=>wildlifeQA.state().paused,{timeout:30000});const paused=await state();await page.waitForTimeout(500);assert.deepEqual((await state()).positions,paused.positions);assert.deepEqual((await state()).phases,paused.phases);verifyLabels(paused);assert.equal(paused.panel,true);await press();await page.waitForFunction(()=>!wildlifeQA.state().paused,{timeout:30000});
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(400);const reduced=await state();await page.waitForTimeout(500);assert.deepEqual((await state()).positions,reduced.positions);assert.deepEqual((await state()).phases,reduced.phases);verifyLabels(reduced);await page.emulateMedia({reducedMotion:'no-preference'});const saved=await page.evaluate(()=>wildlifeQA.save());assert.equal(await page.evaluate(()=>wildlifeQA.leave()),0);await page.waitForFunction(()=>wildlifeQA.state().time.every(t=>t===0),{},{timeout:30000,polling:200});await page.reload({waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.wildlifeQA,{},{timeout:150000,polling:200});const cold=await state();assert.equal(cold.paused,false);verifyLabels(cold);const coldSave=await page.evaluate(()=>wildlifeQA.saved());assert.equal(coldSave.data.wallet,saved.data.wallet);assert.deepEqual(coldSave.data.rewardClaims,saved.data.rewardClaims);assert.equal(Object.keys(coldSave.data).some(k=>/wildlifeBubble/i.test(k)),false);assert.equal(errors.length,0,JSON.stringify(errors));console.log('PASS actual wildlife world, observed motion, collision, E/touch pause, reduced motion, off-zone reset and cold save',cold);
}finally{await browser.close()}
