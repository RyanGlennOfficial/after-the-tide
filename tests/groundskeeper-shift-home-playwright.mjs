// Actual Classic regular groundskeeper shift and off-duty home return. Test-only
// deterministic clock and unrelated NPC freeze; no geometry/save/network changes.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();let staff,home;
 window.shiftTest={
  install(){if(!admission)admission={name:'Staff shift fixture',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();devSimulationClock.setRate(0);keys.clear();staff=people.find(o=>o.identityId==='npc.wildlands.800.morgan');if(!staff)throw Error('Classic Morgan missing');home=worldGraph.getAnchor(spatialAnchors.npcHomeAnchorId(staff.identityId));for(const o of people)if(o!==staff)o.networkControlled=true;x=25;z=180;zone=staff.zone;cameraUpdate();this.clock(0,600);return this.get();},
  clock(day,minute){parkCalendar.day=day;parkCalendar.minute=minute;normalizeCalendar();routineNext=0;simulationTime=Math.max(performance.now(),simulationTime);return this.get();},
  observeElsewhere(){zone=1;x=0;z=zones[1].a+8;return this.get();},
  step(n=16){for(let i=0;i<n;i++){const before=[staff.g.position.x,staff.g.position.z];simulationTime+=250;advanceParkCalendar(.25);routineTick(simulationTime,.25);lifeTick(simulationTime,.25);let after=[staff.g.position.x,staff.g.position.z];if(Math.hypot(after[0]-before[0],after[1]-before[1])>staff.speed*.51+.02)throw Error('Groundskeeper was teleported');if(!valid(...after))throw Error('Groundskeeper entered blocked geometry '+after);}return this.get();},
  get(){if(!staff)return null;const r=staff.routine;return {id:staff.identityId,home:home?.id,homePoint:[home.position.x,home.position.z],point:[staff.g.position.x,staff.g.position.z],day:parkCalendar.day,minute:parkCalendar.minute,state:r.state,offDuty:r.offDuty??null,pose:staff.routinePose??'',route:staff.route.map(p=>p.slice()),events:npcActivityHistory.forActor(staff.identityId,{limit:24}).map(e=>({type:e.type,minute:e.minute,reason:e.reason,activityId:e.activityId})),viewZone:zone};},
  render(){cameraUpdate();actualRender();}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const step=()=>page.evaluate(()=>shiftTest.step(16));
async function until(predicate,limit=50){let s;for(let i=0;i<limit;i++){s=await step();if(predicate(s))return s;}throw Error('State not reached: '+JSON.stringify(s));}
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.shiftTest,{},{timeout:150000,polling:200});await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});
 let s=await page.evaluate(()=>shiftTest.install());assert.equal(s.id,'npc.wildlands.800.morgan');assert.equal(s.home,'anchor.home.'+s.id);const home=s.homePoint;
 s=await until(s=>s.state==='working');assert.ok(['sweep','inspect'].includes(s.pose));assert.ok(Math.hypot(s.point[0]-home[0],s.point[1]-home[1])>1);console.log('PASS Classic Morgan reached scheduled work venue',s.point,s.pose);
 await page.evaluate(()=>shiftTest.clock(0,1021));s=await step();assert.equal(s.state,'waiting');assert.equal(s.pose,'');assert.equal(s.offDuty,'returning');assert.ok(s.route.length>0);assert.ok(s.events.some(e=>e.type==='shift-ended'));
 await page.evaluate(()=>shiftTest.observeElsewhere());s=await until(s=>s.offDuty==='resting');assert.equal(s.viewZone,1);assert.ok(Math.hypot(s.point[0]-home[0],s.point[1]-home[1])<.55);assert.equal(s.route.length,0);assert.equal(s.pose,'');assert.ok(s.events.some(e=>e.type==='off-duty-home-arrived'&&e.reason===s.home));console.log('PASS shift closes, work stops and actual offscreen local route reaches registered home',s.point);
 const atRest=s.point,events=s.events.length;await page.evaluate(()=>shiftTest.clock(0,1320));s=await step();assert.deepEqual(s.point,atRest);assert.equal(s.offDuty,'resting');assert.equal(s.events.length,events);
 await page.evaluate(()=>shiftTest.clock(1,481));s=await until(s=>s.state==='working');assert.equal(s.offDuty,null);assert.ok(s.events.some(e=>e.type==='shift-resumed'));assert.ok(Math.hypot(s.point[0]-home[0],s.point[1]-home[1])>1);await page.evaluate(()=>shiftTest.render());assert.equal(errors.length,0);console.log('PASS night idles without duplicate completion; next day hard shift resumes real work at same NPC identity');
}finally{await browser.close()}
