// Actual Classic Willow Garden visitor approach; no new region or production debug hooks.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 window.demoGardenTest={
  snapshot(){
   const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden'),a=amenities.find(o=>o.kind==='landmark'&&o.name===l.name);
   const root=groups[l.zone].getObjectByName('aero.demo-garden.willow');let n=0;scene.traverse(o=>{if(o.name==='aero.demo-garden.willow')n++});
   if(!admission)admission={name:'Demo Garden rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();keys.clear();third=0;camMode=-1;
   let spot;
   for(const d of [1.4,2,2.6,3.2]){for(let j=0;j<16;j++){const ang=j*Math.PI/8,q=[a.x+Math.cos(ang)*d,a.z+Math.sin(ang)*d];if(!valid(...q)||position(q[1],q[0]).i!==l.zone)continue;[x,z]=q;zone=l.zone;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(-.63,Math.hypot(a.x-x,a.z-z));skyState(zone);cameraUpdate();if(interactionTarget()===a){spot=q;break;}}if(spot)break;}
   if(!spot)throw Error('Cannot target actual Willow Garden landmark');
   const route=routeTo(l.zone,[0,a.z],spot);let prev=[0,a.z],segments=[];for(const p of route){const n=Math.max(1,Math.ceil(Math.hypot(p[0]-prev[0],p[1]-prev[1])/.5));for(let k=1;k<=n;k++)segments.push(valid(prev[0]+(p[0]-prev[0])*k/n,prev[1]+(p[1]-prev[1])*k/n));prev=p;}
   renderVisit=()=>camera.updateMatrixWorld();
   return {garden:[l.x,l.z],spot,route,routeValid:segments.every(Boolean),centerBlocked:!valid(l.x,l.z),target:interactionTarget()?.name,wallet,count:n,glass:!!root?.getObjectByName('glass globe'),flowers:!!root?.getObjectByName('sunflower west')&&!!root?.getObjectByName('sunflower east'),world:worldGraph.validate().valid};
  },
  canvas(){
   const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');
   const old=[x,z,yaw,pitch,pxLast,pzLast,footX,footZ];
   // Photograph from a real walkable side approach, face the center planting.
   const spots=[[l.x+3.1,l.z+.6],[l.x-3.1,l.z+.6],[l.x+2.8,l.z+2],[l.x-2.8,l.z+2]];
   const q=spots.find(p=>valid(...p));if(!q)throw Error('No walkable sculpture viewing point');
   [x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(l.x-x,l.z-z);pitch=0;cameraUpdate();renderer.render(scene,camera);
   const data=renderer.domElement.toDataURL('image/png');
   [x,z,yaw,pitch,pxLast,pzLast,footX,footZ]=old;cameraUpdate();return data;
  }
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){
 const source=readFileSync(path,'utf8'),needle='initPhysical();buildGeography();';assert.equal(source.split(needle).length,2);
 return route.fulfill({contentType:'text/html',body:source.replace(needle,()=>`initPhysical();\n(${fixture.toString()})();\nbuildGeography();`)});
 }return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
async function boot(url){await page.goto(url,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.demoGardenTest,{},{timeout:150000,polling:200});return page.evaluate(()=>demoGardenTest.snapshot());}
try{
 const check=await boot(origin);console.log('Actual Willow Garden approach',check);
 assert.equal(check.count,1);assert.equal(check.glass,true);assert.equal(check.flowers,true);assert.equal(check.world,true);
 assert.deepEqual(check.garden,[-40,93.38666666666667]);assert.equal(check.target,'Willow Garden');assert.equal(check.centerBlocked,true);assert.equal(check.routeValid,true);assert.ok(check.route.length>0);
 if(process.env.RATLAW_DEMO_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.canvas());writeFileSync(process.env.RATLAW_DEMO_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
 await page.keyboard.press('e');await page.locator('#panel').getByRole('heading',{name:'Willow Garden',exact:true}).waitFor({timeout:15000});await page.keyboard.press('Escape');
 assert.equal(errors.length,0);console.log('PASS actual Classic Willow Garden route, sculpture, two flowers, existing E interaction and return');
}finally{await browser.close()}
