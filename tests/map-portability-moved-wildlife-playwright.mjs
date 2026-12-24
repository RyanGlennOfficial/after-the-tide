// Cold boot the actual game, then cold boot a test-only alternate placement of its
// original elephant pavilion. The production map and persistent user save are untouched.
// No feed/network access, map UI, stamp migration or multiplayer claims.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 const venueId='venue.routine.wildlands.wildlife.0p_lbkqvbfs',wildlifeId='W-001',anchorId='anchor.venue.'+venueId;
 const relocated=new URLSearchParams(location.search).has('relocated');
 const elephant=exhibits.find(e=>e.wildlife?.id===wildlifeId);
 if(!elephant)throw Error('Original authored elephant pavilion is missing');
 if(relocated){
  // Same constructed habitat and models, moved before routine registration.
  // Fixture-only destination geometry, not a proposed production map.
  const i=zones.length,v={id:'fixture-moved-wildlife',a:874,b:950,w:36,y:15,theme:'zoo',name:'Relocated wildlife fixture',budget:1,population:{routines:true,groundskeeper:{name:'Ari',seed:1860}}};
  const p=new THREE.Group();scene.add(p);groups.push(p);zones.push(v);courtPlans[i]=[{center:914,name:'Fixture path',sites:[]}];
  rectangle(p,mats.grass,0,v.y,(v.a+v.b)/2,2*v.w,v.b-v.a);rectangle(p,mats.path,0,v.y+.025,(v.a+v.b)/2,10,v.b-v.a);
  rampPathBetween(p,[0,854],[0,v.a],10);
  worldGraph.registerRegion({id:v.id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:v.y}});
  worldGraph.registerLink({id:'fixture.prom.'+v.id,from:'celestial-observatory',to:v.id,kind:'ramp-path',accessibility:'unverified',points:[[0,854,25],[0,v.a,15]]});
  const g=elephant.photoRoot,dx=16-elephant.x,dz=916-elephant.z,dy=v.y-g.position.y;
  p.add(g);g.position.set(16,v.y,916);g.updateWorldMatrix(true,true);
  for(const c of colliders.filter(c=>c.owner===g)){c.x+=dx;c.z+=dz;c.i=i;}
  for(const d of decor.filter(d=>d.id.startsWith(wildlifeId+'-')))d.zone=i;
  elephant.x+=dx;elephant.z+=dz;elephant.y+=dy;elephant.pos.add(new THREE.Vector3(dx,dy,dz));elephant.zone=i;
  // No test-only registration call: normal buildLivingWorld does all registration.
 }
 window.movedWildlifeTest={
  snapshot(){const t=activityTargets.getTarget(venueId),a=worldGraph.getAnchor(anchorId),v=venueRegistry.getVenue(venueId),g=elephant.photoRoot;
   return {relocated,region:zones[elephant.zone].id,exhibit:{id:elephant.wildlife.id,name:elephant.name,x:elephant.x,z:elephant.z,position:g.getWorldPosition(new THREE.Vector3()).toArray()},
   target:t,anchor:a,venue:v,all:activityTargets.snapshot().targets.filter(t=>t.activityId==='leisure.wildlife-watching').map(t=>t.venueId).sort(),
   colliders:colliders.filter(c=>c.owner===g).map(c=>({i:c.i,x:c.x,z:c.z})),valid:worldGraph.validate().valid};},
  route(){const t=activityTargets.getTarget(venueId),z=zones[t.districtIndex],origin=[0,z.a+5];if(!admission)admission={name:'Portability rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();
   return {origin,points:routeTo(t.districtIndex,origin,t.point),valid:valid(...t.point),atTarget:routineApproach(elephant),routeGraph:worldGraph.routeBetweenAnchors('anchor.venue.venue.routine.great-aviary.wildlife.wtoxxhadngk',anchorId)};}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){
 const source=readFileSync(path,'utf8'),needle='restoreQuests();buildLivingWorld();';assert.equal(source.split(needle).length,2);
 return route.fulfill({contentType:'text/html',body:source.replace(needle,()=>`restoreQuests();\n(${fixture.toString()})();\nbuildLivingWorld();`)});
 }return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
async function boot(url){await page.goto(url,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.movedWildlifeTest,{},{timeout:150000,polling:200});return page.evaluate(()=>movedWildlifeTest.snapshot());}
try{
 const before=await boot(origin);assert.equal(before.region,'wildlands');assert.equal(before.exhibit.id,'W-001');assert.equal(before.all.length,17);assert.equal(before.valid,true);assert.equal(before.target.venueId,'venue.routine.wildlands.wildlife.0p_lbkqvbfs');
 console.log('Classic actual venue',before.target.venueId,before.target.point,'and',before.all.length,'historical viewpoints');
 const after=await boot(origin+'?relocated=1');console.log('Relocated actual venue',after.region,after.target?.point,'and',after.all.length,'historical viewpoints');
 assert.equal(after.valid,true);assert.equal(after.region,'fixture-moved-wildlife');assert.equal(after.exhibit.id,before.exhibit.id);assert.equal(after.exhibit.name,before.exhibit.name);assert.deepEqual(after.exhibit.position,[16,15,916]);
 assert.equal(after.venue.id,before.venue.id);assert.equal(after.anchor.id,before.anchor.id);assert.equal(after.anchor.regionId,after.region);assert.equal(after.venue.regionId,after.region);assert.equal(after.target.regionId,after.region);assert.equal(after.target.districtIndex,5);assert.equal(after.target.task,'camera');assert.notDeepEqual(after.target.point,before.target.point);assert.deepEqual(after.all,before.all);
 assert.deepEqual([after.anchor.position.x,after.anchor.position.z],after.target.point);assert.equal(after.anchor.position.y,15);assert.equal(after.colliders.length,before.colliders.length);assert.ok(after.colliders.every(c=>c.i===5&&c.z>900));
 const result=await page.evaluate(()=>movedWildlifeTest.route());console.log('Relocated route',result);
 assert.equal(result.valid,true);assert.deepEqual(result.atTarget,after.target.point);assert.ok(result.points.length>0);assert.deepEqual(result.points.at(-1),after.target.point);assert.equal(result.routeGraph.toAnchorId,after.anchor.id);
 assert.equal(errors.length,0);console.log('PASS actual Classic-to-relocated cold boot: original pavilion, stable venue/anchor, all 17 historical viewpoints, new runtime geometry and routable viewing point');
}finally{await browser.close()}
