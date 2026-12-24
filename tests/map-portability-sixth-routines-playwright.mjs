// Real Classic runtime + test-only sixth region. Exercise normal planner, reservation
// manager, routeTo, actor lifeTick, routineTick, and visuals with deterministic test time.
// The fixture pauses unrelated Classic actors to keep independent tests reproducible.
// No production map replacement, transport/feed claim, or persistent user save.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 const id='future-routine-garden';let visitor,staff,reservationId,visited=[];
 const initialNpcCount=people.length,initialActorIds=people.map(o=>o.identityId);
 function summary(o){
   const r=o.routine,h=npcActivityHistory.forActor(o.identityId);
   return {id:o.identityId,home:o.homeRegionId,state:r?.state,task:r?.task??null,pose:o.routinePose??null,prop:!!o.routineProp?.visible,point:[o.g.position.x,o.g.position.z],target:r?.target?{...r.target}:null,route:o.route.map(p=>p.slice()),history:h.map(e=>({type:e.type,activityId:e.activityId,venueId:e.venueId,reason:e.reason,minute:e.minute})),bookings:activityReservations.snapshot().reservations.filter(a=>a.actorId===o.identityId)};
 }
 window.sixthRoutineTest={
  install(){
   if(zones.length!==5)throw Error('Fixture already installed');
   if(!admission)admission={name:'Routine fixture visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;started=true;closePanel();
   devSimulationClock.setRate(0);keys.clear();let i=zones.length,v={id,a:874,b:944,w:31,y:15,theme:'garden',name:'Routine Fixture Garden',budget:1,population:{routines:true,schedule:true,groundskeeper:{name:'Sage',seed:1850}}};
   zones.push(v);worldGraph.registerRegion({id:v.id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:v.y}});
   const p=new THREE.Group();scene.add(p);groups.push(p);courtPlans[i]=[{center:910,name:'Routine fixture court'}];
   rectangle(p,mats.grass,0,v.y,(v.a+v.b)/2,2*v.w,v.b-v.a);rectangle(p,mats.path,0,v.y+.025,(v.a+v.b)/2,10,v.b-v.a);
   rampPathBetween(p,[0,854],[0,v.a],10);
   worldGraph.registerLink({id:'fixture.prom.'+id,from:'celestial-observatory',to:id,kind:'ramp-path',accessibility:'unverified',points:[[0,854,25],[0,v.a,15]]});
   box(p,mats.rock[1],0,v.y+.65,899,12,1.3,2);collide(i,0,899,12,2);
   for(const o of people)o.networkControlled=true; // fixture-only freeze of unrelated baseline actors
   visitor=person(p,i,0,908,'Mira','Visitor',1851,[[0,908],[0,912]],['I would like to rest in the garden.']);
   buildLivingWorld([i]);staff=people.find(o=>o.homeRegionId===id&&o.role==='Groundskeeper');
   if(!staff||!visitor.routine)throw Error('Authored routine actors not registered');
   x=24;z=930;yaw=0;pitch=0;zone=i;skyState(zone);cameraUpdate();
   parkCalendar.day=0;parkCalendar.minute=600;normalizeCalendar();simulationTime=performance.now();routineNext=0;
   const targets=activityTargets.snapshot().targets.filter(t=>t.regionId===id);
   return {actorsRetained:people.slice(0,initialNpcCount).map(o=>o.identityId).every((id,j)=>id===initialActorIds[j]),targets,world:worldGraph.validate(),visitor:summary(visitor),staff:summary(staff)};
  },
  step(n=16){
   for(let j=0;j<n;j++){
    simulationTime+=250;advanceParkCalendar(.25);routineTick(simulationTime,.25);lifeTick(simulationTime,.25);
    if(visitor.routine.reservationId)reservationId=visitor.routine.reservationId;
    const point=[visitor.g.position.x,visitor.g.position.z];
    if(!valid(...point))throw Error('Visitor moved into blocked geometry '+point);
    if(!valid(staff.g.position.x,staff.g.position.z))throw Error('Groundskeeper moved into blocked geometry');
    if(visited.length===0||Math.hypot(point[0]-visited.at(-1)[0],point[1]-visited.at(-1)[1])>.65)visited.push(point);
    if(visitor.routine.state==='working'&&visitor.routine.target?.activityId==='leisure.garden-rest'&&visitor.routine.task!=='rest')return {minute:parkCalendar.minute,visitor:summary(visitor),staff:summary(staff),visited,reservation:activityReservations.get(reservationId)};
   }
   return {minute:parkCalendar.minute,visitor:summary(visitor),staff:summary(staff),visited,reservation:activityReservations.get(reservationId)};
  },
  render(){cameraUpdate();actualRender()}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.sixthRoutineTest,{},{timeout:150000,polling:200});
 console.log('Actual boot ready',await page.evaluate(()=>({url:location.href,boot:window.RatlawBoot.status(),intro:!!document.getElementById('intro'),enter:!!document.getElementById('enter')})));
 const initial=await page.evaluate(()=>sixthRoutineTest.install());console.log('Fixture installed',initial.visitor.id,initial.staff.id,initial.targets.map(t=>t.venueId),initial.world.valid);
 assert.equal(initial.actorsRetained,true);assert.equal(initial.world.valid,true);assert.equal(initial.visitor.id,'npc.future-routine-garden.1851.mira');assert.equal(initial.staff.id,'npc.future-routine-garden.1850.sage');assert.equal(initial.targets.length,2);assert.ok(initial.targets.every(t=>t.task==='rest'&&t.anchorId==='anchor.venue.'+t.venueId));
 let state,sawTravel=false,sawWork=false,firstVenue=null;
 for(let chunk=0;chunk<22;chunk++){
   state=await page.evaluate(()=>sixthRoutineTest.step(16));const v=state.visitor;
   console.log('Routine checkpoint',chunk,state.minute.toFixed(2),v.state,v.task,v.point,state.staff.state,state.reservation?.state);
   if(v.state==='travel'){sawTravel=true;firstVenue??=v.target.venueId;assert.ok(v.target.venueId.startsWith('venue.routine.future-routine-garden.'));assert.ok(state.reservation?.state==='reserved');}
   if(v.state==='working'){
     sawWork=true;assert.equal(v.target.task,'rest');assert.equal(v.task,'rest','Garden-rest venue must use its authored rest task, not a camera');assert.equal(v.pose,'rest');assert.equal(v.prop,false);assert.ok(Math.hypot(v.point[0]-v.target.pt[0],v.point[1]-v.target.pt[1])<.55);assert.equal(state.reservation?.state,'active');
   }
   if(state.reservation?.state==='completed'&&state.staff.history.some(e=>e.type==='activity-completed'))break;
 }
 assert.equal(sawTravel,true);assert.equal(sawWork,true);
 assert.equal(state.reservation?.state,'completed');assert.equal(state.reservation.venueId,firstVenue);
 assert.ok(state.visited.some(p=>Math.abs(p[0])>6.3&&p[1]>897&&p[1]<901),'Visitor must physically detour around authored barrier');
 assert.ok(['route-started','arrived','activity-started','activity-completed'].every(type=>state.visitor.history.some(e=>e.type===type&&e.venueId===firstVenue)));
 assert.ok(['route-started','arrived','activity-started','activity-completed'].every(type=>state.staff.history.some(e=>e.type===type&&e.activityId==='work.groundskeeping')));
 await page.evaluate(()=>sixthRoutineTest.render());assert.equal(errors.length,0);
 console.log('PASS actual sixth-region visitor planner/reservation, physical detour and arrival, authored rest action and capacity release; groundskeeper work route and arrival/completion');
}finally{await browser.close()}
