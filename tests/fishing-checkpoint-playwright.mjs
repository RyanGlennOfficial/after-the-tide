// TEST ONLY. Checkpoint-enabled explicit recreational pool after Classic
// boot. Real engine W walks to it; E casts/hooks/releases and R reels using
// fixture-only controls. No site, controls or import ships in Classic HTML.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright'),three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/fishing-checkpoint');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();let view=null,site=null,siteGroup=null,approachSign=null,checkpoint=null,fail=false,mainRaw=null;
 const ownerId='fixture.owner',rodId='fixture.rod',supplierId='anchor.fixture.fishing-supplier',speciesId='species.fixture.simulated',storageKey='ratlaw-test-only-fishing-progress';const id='fixture-recreation-fishing',venueId='fixture.fishing.pool',siteId='fixture.fishing',stand=[0,899],regionId=id,waterY=14.94,groundY=15;
 const def={id:siteId,regionId,venueId,entryAnchorId:'anchor.fixture.fishing-entry',standAnchorId:'anchor.fixture.fishing-stand',permission:'recreational-catch-release',waterLocal:{minX:-2,maxX:2,minZ:1.6,maxZ:7.6},routeLocal:[[0,-1.5]]};
 const before=()=>zones.slice(0,5).map(v=>[v.id,v.a,v.b,v.y,v.w]);
 const state=()=>({x,z,zone,wallet,region:zones[zone]?.id,point:[x,z],session:view?.snapshot(),rod:view?.rod.visible,rodPosition:view?.rod.position.toArray(),float:view?.float.visible,line:view?.line.visible,visible:groups[5]?.visible,keys:[...keys],waterWalkable:valid(0,903),progress:checkpoint?.snapshot(),mainUnchanged:mainRaw===localStorage.getItem('after-the-tide-life-v1')});
 const place=(xx,zz)=>{if(!valid(xx,zz))throw Error('Invalid testbed approach');x=xx;z=zz;zone=position(z,x).i;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=0;pitch=0;bodyYaw=0;third=0;skyState(zone);cameraUpdate();};
 window.fishingTest={
  async install(){const {resolveFishingSite}=await import('./fishing-site-contract.js'),{createFishingWorld}=await import('./fishing-world.js'),{createFishingCheckpoint}=await import('./tests/support/fishing-checkpoint.js');
   if(!admission)admission={name:'Fixture recreational visitor',complimentary:true,legacy:false};arrivalSequence=null;started=true;closePanel();mainRaw=localStorage.getItem('after-the-tide-life-v1');saveLife=()=>true;devSimulationClock.setRate(0);keys.clear();
   const digest=before(),i=zones.length,v={id,a:874,b:944,w:31,y:groundY,theme:'garden',name:'Test-only Recreation Pool',budget:1};
   zones.push(v);worldGraph.registerRegion({id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:groundY}});
   const g=group(scene,0,0,0);siteGroup=g;groups.push(g);courtPlans[i]=[{center:910,name:'Test-only recreation pool'}];rectangle(g,mats.grass,0,groundY,(v.a+v.b)/2,2*v.w,v.b-v.a);rectangle(g,mats.path,0,groundY+.025,892,7,20);rampPathBetween(g,[0,854],[0,v.a],10);worldGraph.registerLink({id:'fixture.prom.'+id,from:'celestial-observatory',to:id,kind:'ramp-path',accessibility:'unverified',points:[[0,854,25],[0,v.a,15]]});
   const blue=new THREE.MeshStandardMaterial({color:0x528f96,roughness:.6});box(g,blue,0,groundY+.04,903.6,4,.10,6);collide(i,0,903.6,4,6);approachSign=sign(g,-2.5,groundY+1.55,900,Math.PI,'Recreation pool','Test-only · Catch and release',3,.7);
   worldGraph.registerAnchor({id:def.entryAnchorId,regionId,position:{x:0,z:895,y:groundY},metadata:{fishingVenueId:venueId}});worldGraph.registerAnchor({id:def.standAnchorId,regionId,position:{x:0,z:899,y:groundY},metadata:{fishingVenueId:venueId,fishingPermission:def.permission}});
   const resolveSite=()=>resolveFishingSite(def,worldGraph,{walkable:valid,restrictedWater:[]});site=resolveSite();if(!site)throw Error('Recreational shoreline contract failed');
   const supplier=sign(g,1.5,groundY+1.55,895,Math.PI,'Free rod','Test-only tackle supplier',2,.7);
   worldGraph.registerAnchor({id:supplierId,regionId,position:{x:0,z:895,y:groundY},metadata:{fishingVenueId:venueId}});
   const rawContext=()=>({ownerId,regionId:zones[zone]?.id,position:[x,z],active:zone===i});
   const load=()=>{const raw=localStorage.getItem(storageKey);return raw?JSON.parse(raw):null};
   checkpoint=createFishingCheckpoint({ownerId,rodId,siteId,supplierId,speciesId,load,save:data=>{if(fail)return false;localStorage.setItem(storageKey,JSON.stringify(data));return true},readContext:rawContext,resolveSite,resolveSupplier:id=>{const a=id===supplierId?worldGraph.getAnchor(id):null;return a?{id:a.id,regionId:a.regionId,position:[a.position.x,a.position.z],permission:'fishing-gear-free-grant',rodIds:[rodId]}:null},allowedSpecies:()=>[speciesId]});
   if(!checkpoint)throw Error('Invalid checkpoint');
   view=createFishingWorld({THREE,parent:g,siteId,ownerId,rodId,groundY,waterY:groundY+.10,resolveSite,readContext:checkpoint.context});
   view.rod.visible=checkpoint.snapshot().rods.includes(rodId);
   // Fixture-only input listener; production world/controls remain unchanged.
   window.addEventListener('keydown',e=>{if(zone!==i||!['e','r','Escape'].includes(e.key))return;if(e.repeat)return;e.stopImmediatePropagation();e.preventDefault();
    if(e.key==='r')view.reelHeld(true);else if(e.key==='Escape'){view.cancel();checkpoint.cancel()}else {
     const p=checkpoint.snapshot(),session=view.snapshot();
     if(!p.rods.includes(rodId)){if(checkpoint.acquire())checkpoint.equip();view.rod.visible=checkpoint.snapshot().rods.includes(rodId);return;}
     if(!p.equippedRodId){checkpoint.equip();return;}
     if(p.pending&&session?.phase==='released'){checkpoint.settle(session);return;}
     if(!p.pending){const sessionId=checkpoint.begin();if(!sessionId)return;view.interact(null,sessionId);pitch=-.18;}
     else{const next=view.interact([x+Math.sin(yaw)*4,z+Math.cos(yaw)*4]);checkpoint.settle(next);}
     cameraUpdate();
    }},true);
   window.addEventListener('keyup',e=>{if(e.key==='r'&&zone===i){e.stopImmediatePropagation();view.reelHeld(false)}},true);
   place(0,892);return {before:digest,after:before(),graph:worldGraph.validate().valid,site:!!site,state:state()};
  },
  state,setFail(on){fail=on===true},step(n=1){for(let j=0;j<n;j++){simulationTime+=50;simulationWorldStep(simulationTime,.05);checkpoint.settle(view.tick(50))}cameraUpdate();return state();},
  visual(){cameraUpdate();scene.updateMatrixWorld(true);const trace=(obj)=>{const q=obj.getWorldPosition(new THREE.Vector3()),screen=q.clone().project(camera),delta=q.clone().sub(camera.position),ray=new THREE.Raycaster(camera.position,delta.clone().normalize(),0,delta.length()+.16),hit=ray.intersectObject(siteGroup,true).find(v=>{let o=v.object;while(o){if(!o.visible)return false;if(o===siteGroup)break;o=o.parent}return true;});let belongs=false;for(let n=hit?.object;n;n=n.parent)if(n===obj)belongs=true;return {screen:screen.toArray(),visible:belongs,hit:hit?.object.name??null};};const float=trace(view.float),line=trace(view.line),rod=trace(view.rod.children[0]),center=view.float.getWorldPosition(new THREE.Vector3()),a=center.clone().add(new THREE.Vector3(.15,0,0)).project(camera);return {rod,float,line,floatRadiusPx:Math.abs(a.x-float.screen[0])*renderer.domElement.width/2,sign:approachSign?.isObject3D?trace(approachSign):null};},
  render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png');}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5}),errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>fishingTest.state());const step=n=>page.evaluate(n=>fishingTest.step(n),n);const shot=async name=>{const u=await page.evaluate(()=>fishingTest.render());writeFileSync(resolve(out,name+'.png'),Buffer.from(u.split(',')[1],'base64'))};
try{
 const boot=async()=>{await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.fishingTest,{},{timeout:150000,polling:200});await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});return page.evaluate(()=>fishingTest.install())};
 const walk=async target=>{await page.keyboard.down('w');for(let j=0;j<60;j++){const s=await step(1);if(s.z>=target-.3)break;}await page.keyboard.up('w');assert.ok(Math.abs((await state()).z-target)<.55)};
 const initial=await boot();assert.deepEqual(initial.before,initial.after);assert.ok(initial.graph&&initial.site);assert.equal(initial.state.waterWalkable,false);assert.equal(initial.state.progress.rods.length,0);
 await page.keyboard.press('e');assert.equal((await state()).progress.rods.length,0);await walk(895);await shot('supplier');
 await page.evaluate(()=>fishingTest.setFail(true));await page.keyboard.press('e');assert.equal((await state()).progress.rods.length,0);
 await page.evaluate(()=>fishingTest.setFail(false));await page.keyboard.press('e');let s=await state();assert.deepEqual(s.progress.rods,['fixture.rod']);assert.equal(s.progress.equippedRodId,'fixture.rod');await page.keyboard.press('e');assert.equal((await state()).progress.pending,null);await walk(899);
 await page.keyboard.press('e');s=await state();const id=s.progress.pending.sessionId;assert.equal(s.session.sessionId,id);await page.keyboard.press('e');assert.equal((await state()).session.phase,'waiting');await shot('cast');
 await step(36);await page.keyboard.press('e');await page.keyboard.down('r');await step(33);await page.keyboard.up('r');s=await state();assert.equal(s.session.phase,'caught');assert.equal(s.progress.journal.length,0);
 await page.evaluate(()=>fishingTest.setFail(true));await page.keyboard.press('e');s=await state();assert.equal(s.session.phase,'released');assert.equal(s.progress.journal.length,0);assert.equal(s.progress.pending.sessionId,id);
 await page.evaluate(()=>fishingTest.setFail(false));await page.keyboard.press('e');s=await state();assert.equal(s.progress.journal.length,1);assert.equal(s.progress.journal[0].sessionId,id);assert.equal(s.progress.pending,null);assert.equal(s.wallet,initial.state.wallet);assert.ok(s.mainUnchanged);
 await page.keyboard.press('e');s=await state();const interrupted=s.progress.pending.sessionId;assert.notEqual(interrupted,id);await page.keyboard.press('e');assert.equal((await state()).session.phase,'waiting');await page.keyboard.press('Escape');s=await state();assert.equal(s.progress.pending,null);assert.equal(s.progress.journal.length,1);
 await page.keyboard.press('e');s=await state();const cold=s.progress.pending.sessionId;await page.keyboard.press('e');assert.equal((await state()).session.phase,'waiting');assert.ok(s.mainUnchanged);
 const restored=await boot();assert.equal(restored.state.progress.pending,null);assert.equal(restored.state.progress.journal.length,1);assert.deepEqual(restored.state.progress.rods,['fixture.rod']);assert.equal(restored.state.session,null);await walk(899);await page.keyboard.press('e');s=await state();assert.notEqual(s.progress.pending.sessionId,cold);assert.equal(s.progress.journal.length,1);await page.keyboard.press('Escape');assert.equal((await state()).progress.pending,null);assert.ok((await state()).mainUnchanged);assert.equal(errors.length,0);console.log('PASS actual physical supplier and pool approach, persistent owner-only free rod, release-only journal, failed write retry, cancel, cold resume without duplicate reward, Classic save and wallet untouched');
}finally{await browser.close()}
