// Actual Classic cold boot followed by a test-only sixth district with an authored
// rest court profile. Normal buildGeography must create its geometry and landmark.
// No production map changes, external feeds, public transport or user save access.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 const futureId='fixture-rest-court',expanded=new URLSearchParams(location.search).has('expanded');
 if(expanded){
  const i=zones.length,v={id:futureId,a:874,b:950,w:36,y:15,theme:'garden',name:'Fixture Rest District',budget:1,geography:{restCourt:{kind:'court',name:'Fixture sapphire court',style:'aquatic'}}};
  const p=new THREE.Group();scene.add(p);groups.push(p);zones.push(v);courtPlans[i]=[{center:914,step:22,name:'Fixture court',sites:[]}];
  rectangle(p,mats.grass,0,v.y,(v.a+v.b)/2,2*v.w,v.b-v.a);rectangle(p,mats.path,0,v.y+.025,(v.a+v.b)/2,10,v.b-v.a);
  worldGraph.registerRegion({id:v.id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:v.y}});
  // buildGeography calls buildDistrictLinks; do not duplicate its registration.
 }
 // Inspect the actual meshes returned by the unchanged geometry helper.
 const spurMeshes=[],actualRamp=rampPathBetween;
 rampPathBetween=function(parent,a,b,width){const mesh=actualRamp(parent,a,b,width);if(width===4.2)spurMeshes.push({region:zones[groups.indexOf(parent)]?.id,from:[...a],to:[...b],position:mesh.position.toArray(),rotation:[mesh.rotation.x,mesh.rotation.y,mesh.rotation.z],parentMatches:mesh.parent===parent});return mesh;};
 window.restCourtTest={
  snapshot(){
   const gardens=parkLandmarks.filter(l=>l.kind==='garden').map(l=>({id:zones[l.zone].id,name:l.name,x:l.x,z:l.z}));
   const a=amenities.find(a=>a.kind==='landmark'&&a.name==='Fixture sapphire court'),l=parkLandmarks.find(l=>l.kind==='garden'&&zones[l.zone].id===futureId);
   const paths=parkLandmarks.filter(l=>l.kind==='path'&&zones[l.zone].id===futureId);
   let decoration=null;
   if(a&&l){const deck=groups[l.zone].children.find(g=>g.isGroup&&g.position.x===l.x&&g.position.z===l.z&&g.position.y===zones[l.zone].y);if(deck){let meshes=0,aqua=0,amber=0;deck.traverse(m=>{if(m.isMesh){meshes++;if(m.material===mats.tankGlow)aqua++;if(m.material===mats.amber)amber++;}});decoration={meshes,aqua,amber};}}
   const aeroCourts=parkLandmarks.filter(l=>l.kind==='garden').map(l=>{const deck=groups[l.zone]?.children.find(g=>g.isGroup&&g.position.x===l.x&&g.position.z===l.z&&g.position.y===zones[l.zone].y);let ceramic=0,water=0,enamel=0;deck?.traverse(m=>{if(m.isMesh){ceramic+=+(m.material===mats.aeroCourtCeramic);water+=+(m.material===mats.aeroCourtWater);enamel+=+(m.material===mats.aeroCourtEnamel);}});return {id:zones[l.zone].id,ceramic,water,enamel};});
   return {gardens,spurMeshes,aeroCourts,amenity:a?{zone:a.zone,name:a.name,x:a.x,z:a.z}:null,paths,decoration,world:worldGraph.validate().valid,region:zones.find(v=>v.id===futureId)?.id};
  },
  classicOceanApproach(){
   const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='world-ocean'),a=amenities.find(o=>o.kind==='landmark'&&o.name===l.name);
   if(!admission)admission={name:'Ocean rest rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();keys.clear();third=0;camMode=-1;
   let spot;
   // Test fixture positions only; choose an actually walkable arrival point and
   // use the normal target resolver plus the real keyboard E in the browser.
   for(const d of [1.4,2,2.6,3.2]){for(let j=0;j<16;j++){const ang=j*Math.PI/8,q=[a.x+Math.cos(ang)*d,a.z+Math.sin(ang)*d];if(!valid(...q)||position(q[1],q[0]).i!==l.zone)continue;[x,z]=q;zone=l.zone;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(-.63,Math.hypot(a.x-x,a.z-z));skyState(zone);cameraUpdate();if(interactionTarget()===a){spot=q;break;}}if(spot)break;}
   if(!spot)throw Error('Cannot target real Ocean rest court');
   const route=routeTo(l.zone,[0,a.z],spot);let prev=[0,a.z],segments=[];for(const p of route){const n=Math.max(1,Math.ceil(Math.hypot(p[0]-prev[0],p[1]-prev[1])/.5));for(let k=1;k<=n;k++)segments.push(valid(prev[0]+(p[0]-prev[0])*k/n,prev[1]+(p[1]-prev[1])*k/n));prev=p;}
   // Keep the test renderer responsive after the actual scene capture. The normal
   // simulation, world target resolver and E key still run.
   renderVisit=()=>camera.updateMatrixWorld();
   return {spot,route,routeValid:segments.every(Boolean),centerBlocked:!valid(l.x,l.z),target:interactionTarget()?.name,wallet};
  },
  oceanCanvas(){renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png');},
  walkable(){
   const a=amenities.find(a=>a.kind==='landmark'&&a.name==='Fixture sapphire court'),l=parkLandmarks.find(l=>l.kind==='garden'&&zones[l.zone].id===futureId);
   if(!admission)admission={name:'Rest portability rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();
   const start=[0,914],end=[a.x,a.z],route=routeTo(a.zone,start,end);let previous=start;const segmentChecks=[];
   for(const p of route){const n=Math.max(1,Math.ceil(Math.hypot(p[0]-previous[0],p[1]-previous[1])/.5));for(let k=1;k<=n;k++)segmentChecks.push(valid(previous[0]+(p[0]-previous[0])*k/n,previous[1]+(p[1]-previous[1])*k/n));previous=p;}
   return {route,end,walkable:valid(...end),courtCenterBlocked:!valid(l.x,l.z),allRoutePointsValid:segmentChecks.every(Boolean),elevation:position(a.z,a.x).y};
  }
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){
 const source=readFileSync(path,'utf8'),needle='initPhysical();buildGeography();';assert.equal(source.split(needle).length,2);
 return route.fulfill({contentType:'text/html',body:source.replace(needle,()=>`initPhysical();\n(${fixture.toString()})();\nbuildGeography();`)});
 }return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
async function boot(url){await page.goto(url,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.restCourtTest,{},{timeout:150000,polling:200});return page.evaluate(()=>restCourtTest.snapshot());}
try{
 const before=await boot(origin);console.log('Classic actual garden placements',before.gardens);assert.equal(before.world,true);assert.ok(before.gardens.some(g=>g.name==='Hilltop arrival terrace'&&g.id==='celestial-observatory'));assert.equal(before.region,undefined);console.log('Classic Aero rest surfaces',before.aeroCourts);assert.deepEqual(before.aeroCourts.find(v=>v.id==='world-ocean'),{id:'world-ocean',ceramic:1,water:1,enamel:1});assert.ok(before.aeroCourts.filter(v=>v.id!=='world-ocean').every(v=>v.ceramic===0&&v.water===0&&v.enamel===0));assert.equal(before.spurMeshes.length,6);assert.ok(before.spurMeshes.every(m=>m.region==='celestial-observatory'&&m.parentMatches));console.log('Classic actual Observatory arrival approach meshes',before.spurMeshes);
 const ocean=await page.evaluate(()=>restCourtTest.classicOceanApproach());console.log('Actual Ocean visitor court approach',ocean);assert.equal(ocean.target,'Ocean Rest Court');assert.equal(ocean.centerBlocked,true);assert.ok(ocean.route.length>0);assert.deepEqual(ocean.route.at(-1),ocean.spot);assert.equal(ocean.routeValid,true);if(process.env.RATLAW_OCEAN_SCREENSHOT){const data=await page.evaluate(()=>restCourtTest.oceanCanvas());assert.ok(data.startsWith('data:image/png;base64,'));writeFileSync(process.env.RATLAW_OCEAN_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}await page.keyboard.press('e');await page.locator('#panel').getByRole('heading',{name:'Ocean Rest Court',exact:true}).waitFor({timeout:15000});await page.keyboard.press('Escape');console.log('PASS actual World Ocean court target, route and E interaction');
 const after=await boot(origin+'?expanded=1');console.log('Expanded actual garden placements',after.gardens,after.decoration);assert.equal(after.world,true);assert.equal(after.region,'fixture-rest-court');assert.deepEqual(after.gardens.filter(g=>g.id!==after.region),before.gardens);assert.deepEqual(after.spurMeshes,before.spurMeshes,'Appending a district must not remove or move the Observatory approach meshes');console.log('PASS exact six Observatory arrival approach meshes retained on append');
 const added=after.gardens.filter(g=>g.id===after.region);assert.equal(added.length,1);assert.equal(added[0].name,'Fixture sapphire court');assert.equal(after.amenity?.name,added[0].name);assert.equal(after.amenity.zone,5);assert.equal(after.paths.length,2);assert.ok(after.decoration?.meshes>5);assert.equal(after.decoration.aqua,1);assert.equal(after.decoration.amber,0);assert.deepEqual(after.aeroCourts.filter(v=>v.id!==after.region),before.aeroCourts);assert.deepEqual(after.aeroCourts.find(v=>v.id===after.region),{id:after.region,ceramic:0,water:0,enamel:0});
 const walk=await page.evaluate(()=>restCourtTest.walkable());console.log('Actual route/court collision',walk);assert.ok(walk.route.length>0);assert.deepEqual(walk.route.at(-1),walk.end);assert.equal(walk.walkable,true);assert.equal(walk.courtCenterBlocked,true);assert.equal(walk.allRoutePointsValid,true);assert.equal(walk.elevation,15);
 assert.equal(errors.length,0);console.log('PASS Classic rest court placements preserved; authored sixth district court uses actual aquatic decor, landmark, side paths and walkable approach with real collision');
}finally{await browser.close()}
