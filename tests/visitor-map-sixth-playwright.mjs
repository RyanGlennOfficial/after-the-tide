// Integration-only: actual map UI + actual movement across a test-authored sixth
// district. Requires the map movement-portability and visitor HUD patches together.
// No production new map or additional public/live services implied.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const id='future-test-garden';
 window.futureMapTest={
   install(){
    if(!admission)admission={name:'Map Integration Test',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;closePanel();
    const i=zones.length,v={id,a:874,b:944,w:31,y:15,theme:'garden',name:'Fixture Garden',budget:1,mapPresentation:{destination:{x:0,z:880},levelLabel:'GARDEN LEVEL'}};
    zones.push(v);worldGraph.registerRegion({id:v.id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:v.y}});
    const p=new THREE.Group();scene.add(p);groups.push(p);courtPlans[i]=[];
    rectangle(p,mats.grass,0,v.y,(v.a+v.b)/2,2*v.w,v.b-v.a);rectangle(p,mats.path,0,v.y+.025,(v.a+v.b)/2,10,v.b-v.a);rampPathBetween(p,[0,854],[0,v.a],10);
    worldGraph.registerLink({id:'fixture.prom.'+id,from:'celestial-observatory',to:id,kind:'ramp-path',points:[[0,854,25],[0,v.a,15]]});
    const xx=[0,-1,1,-2,2,-3,3,-4,4].find(xx=>{for(let zz=851.8;zz<881;zz+=.2)if(!valid(xx,zz))return false;return true});if(xx===undefined)throw Error('No continuous authored fixture crossing');
    keys.clear();third=0;x=xx;z=851.8;yaw=0;pitch=0;zone=position(z,x).i;pxLast=x;pzLast=z;footX=x;footZ=z;bodyYaw=yaw;skyState(zone);cameraUpdate();
    navPrefs={...navPrefs,preset:'full',categories:{...navPrefs.categories,destination:true}};
    return {zone,point:[x,z],targetValid:valid(0,880),graph:worldGraph.validate(),route:worldGraph.shortestRoute('celestial-observatory',id)};
   },
   state(){return {zone,point:[x,z],yaw,destination:destination&&{id:destination.id,regionId:destination.regionId,zone:destination.zone,pt:destination.pt,valid:valid(...destination.pt)},hud:$('destinationHUD').textContent,route:navRoute.map(p=>[...p]),title:$('mapDestination')?.textContent||null,canvas:mapCanvas?.mapProjection||null}},
   tick(){navRecalc=0;navigationTick(performance.now()+10000);return this.state()},
   faceCrossing(){const before=this.state();yaw=0;pitch=0;cameraUpdate();return {before,after:this.tick()}},
   walkToMarker(maxSteps=180){
    // W arrived through the real keyboard handler. Keep all manually-driven frames
    // in one browser task; otherwise RAF can add uncontrolled walking frames between
    // separate Playwright calls and carry the player beyond the arrival radius.
    if(!keys.has('w'))throw Error('Expected real W key input');
    const before=[x,z],target=destination?.pt;if(!target)throw Error('No marked destination');let steps=0;
    try{for(;steps<maxSteps;steps++){if(zones[zone]?.id===id&&Math.hypot(x-target[0],z-target[1])<2.5)break;simulationTime+=50;simulationWorldStep(simulationTime,.05)}}finally{keys.delete('w')}
    return {...this.tick(),before,steps,distance:Math.hypot(x-target[0],z-target[1])};
   }
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>futureMapTest.state());
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.futureMapTest,{},{timeout:150000,polling:200});
 await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});
 const f=await page.evaluate(()=>futureMapTest.install());assert.equal(f.zone,4);assert.ok(f.targetValid&&f.graph.valid&&f.route);
 await page.keyboard.press('m');await page.getByRole('heading',{name:'Sanctuary visitor map'}).waitFor({timeout:40000});
 await page.getByRole('button',{name:'Open / fold detailed map',exact:true}).click();assert.ok((await state()).canvas.maxZ>=944);
 await page.getByRole('searchbox',{name:'Search park'}).fill('Fixture Garden');await page.getByRole('button',{name:'Fixture Garden · Fixture Garden',exact:true}).click();
 let s=await state();assert.deepEqual(s.destination,{id:'region:future-test-garden',regionId:'future-test-garden',zone:5,pt:[0,880],valid:true});assert.equal(s.title,'Marked: Fixture Garden');
 await page.getByRole('button',{name:'Fold map · M',exact:true}).click();const facing=await page.evaluate(()=>futureMapTest.faceCrossing());s=facing.after;assert.deepEqual(s.point,facing.before.point);assert.ok(s.hud.includes('Fixture Garden'),JSON.stringify(facing));assert.ok(s.hud.includes('Straight ahead'),JSON.stringify(facing));assert.ok(s.route.some(p=>p[1]===874),JSON.stringify(facing));assert.ok(!s.route.some(p=>p[1]===795),JSON.stringify(facing));console.log('PASS actual future map search, marker, graph-authored route HUD without five-index clamp',JSON.stringify(facing));
 await page.keyboard.down('w');try{s=await page.evaluate(()=>futureMapTest.walkToMarker())}finally{await page.keyboard.up('w')}
 assert.equal(s.zone,5,JSON.stringify(s));assert.ok(s.point[1]>874&&s.point[1]-s.before[1]>10&&s.steps>0&&s.distance<2.5,JSON.stringify(s));assert.equal(s.destination.regionId,'future-test-garden');assert.ok(s.hud.includes('Arrived · Fixture Garden'),JSON.stringify(s));assert.equal(errors.length,0);console.log('PASS held W follows actual authored crossing to future region and HUD arrives at marked destination',JSON.stringify({point:s.point,distance:s.distance,steps:s.steps,hud:s.hud}));
}finally{await browser.close()}
