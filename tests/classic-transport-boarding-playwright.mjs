// Actual Classic ride panels and return lifecycle. Starting position and time are
// staged for reproducibility; no external feed, production map or user save.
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
 let rideTarget=null;
 window.transportTest={
  stage(kind){if(!admission)admission={name:'Transport fixture',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();devSimulationClock.setRate(0);keys.clear();
   const o=amenities.find(a=>a.kind===kind);if(!o)throw Error('Missing Classic ride '+kind);rideTarget=o;zone=o.zone;x=o.x;z=o.z;third=1;yaw=.75;pitch=0;cameraUpdate();if(kind==='boat')boatPanel(o);else wheelPanel(o);return {id:o.id,price:o.price,exit:o.exit.slice(),zone:o.zone,wallet,visits:{...dateVisits}};},
  tick(kind,count){for(let j=0;j<count;j++){simulationTime+=250;if(kind==='boat')lakeTick(simulationTime,.25);else dateTick(simulationTime,.25);}cameraUpdate();return this.get();},
  paddle(){keys.add('w');const result=this.tick('boat',16);keys.delete('w');return result;},
  request(){performWorldInteraction();return this.get();},
  cancel(){jump(1);return this.get();},
  get(){const a=boatRide||wheelRide;return {wallet,visits:{...dateVisits},point:[x,z],foot:[footX,footZ],last:[pxLast,pzLast],zone,third,yaw,active:boatRide?'boat':wheelRide?'wheel':null,returning:!!a?.returning,boatWater:boatRide?boatWater(x,z):null,valid:valid(x,z),exit:rideTarget?.exit,angle:rideTarget?.angle??null,mesh:boatRide?.boat.position.toArray()??null};},
  render(){cameraUpdate();actualRender();}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
async function boot(){await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.transportTest,{},{timeout:150000,polling:200});await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});}
function returned(s,initial){assert.equal(s.active,null);assert.equal(s.zone,initial.zone);assert.deepEqual(s.point,initial.exit);assert.deepEqual(s.foot,s.point);assert.deepEqual(s.last,s.point);assert.equal(s.third,1);assert.equal(s.yaw,.75);assert.equal(s.valid,true);}
try{
 await boot();const boat=await page.evaluate(()=>transportTest.stage('boat'));assert.equal(boat.id,'willow-swan-boats');
 await page.getByRole('button',{name:'Rent and board · $'+boat.price}).click();let state=await page.evaluate(()=>transportTest.get());assert.equal(state.active,'boat');assert.equal(state.wallet,boat.wallet-boat.price);assert.equal(state.third,0);
 const dock=state.point;state=await page.evaluate(()=>transportTest.paddle());assert.equal(state.boatWater,true);assert.ok(state.point[1]>dock[1]+1);assert.equal(state.mesh[2],state.point[1]);
 state=await page.evaluate(()=>transportTest.request());assert.equal(state.returning,true);for(let i=0;i<20&&state.active;i++)state=await page.evaluate(()=>transportTest.tick('boat',16));returned(state,boat);assert.equal(state.visits.boat,(boat.visits.boat||0)+1);assert.equal(state.wallet,boat.wallet-boat.price);console.log('PASS actual swan boat panel, paddle, return path and safe dock exit',state.point);
 const wheel=await page.evaluate(()=>transportTest.stage('wheel'));assert.equal(wheel.id,'lantern-wheel');await page.getByRole('button',{name:'Buy ticket and board · $'+wheel.price}).click();state=await page.evaluate(()=>transportTest.tick('wheel',12));assert.equal(state.active,'wheel');assert.ok(state.angle>0);assert.equal(state.wallet,wheel.wallet-wheel.price);state=await page.evaluate(()=>transportTest.request());assert.equal(state.returning,true);for(let i=0;i<20&&state.active;i++)state=await page.evaluate(()=>transportTest.tick('wheel',16));returned(state,wheel);assert.equal(state.angle,0);assert.equal(state.visits.wheel,(wheel.visits.wheel||0)+1);console.log('PASS actual Lantern Wheel ticket, motion, requested return and safe exit',state.point);
 const cancel=await page.evaluate(()=>transportTest.stage('wheel'));await page.getByRole('button',{name:'Buy ticket and board · $'+cancel.price}).click();state=await page.evaluate(()=>transportTest.cancel());assert.equal(state.active,null);assert.equal(state.zone,1);assert.equal(state.visits.wheel,cancel.visits.wheel);assert.equal(state.wallet,cancel.wallet-cancel.price);await page.evaluate(()=>transportTest.render());const final=state;
 await boot();state=await page.evaluate(()=>transportTest.get());assert.equal(state.active,null);assert.equal(state.wallet,final.wallet);assert.equal(state.visits.boat,final.visits.boat);assert.equal(state.visits.wheel,final.visits.wheel);assert.equal(errors.length,0);console.log('PASS interrupted ride is not credited and exact paid wallet/completed visits survive reload');
}finally{await browser.close()}
