// Private actual-runtime clearance audit for the authored route candidates.
// No movement teleport or persistent test hooks are shipped to the game.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 window.transitClearanceQA=()=>{
  const groundY=(xx,zz)=>position(zz,xx).y;
  const validCircle=(xx,zz,r)=>[-r,0,r].every(dx=>[-r,0,r].every(dz=>valid(xx+dx,zz+dz)));
  const validatePoint=(p,i,kind)=>position(p[2],p[0]).i===i&&p[1]>=groundY(p[0],p[2])-.02&&validCircle(p[0],p[2],kind==='exit'?.35:1.5);
  const validateStop=s=>goodSpace(s.zone,s.dock[0],s.dock[2],1.65)&&validatePoint(s.accessibleExit,s.zone,'exit');
  const network=findAviaryTransitPair({groundY,validatePoint,validateStop});
  return {stops:network?.stops??[],routes:network?.routes??[],builtStops:aeroTransit?.stops??[],visuals:aeroTransitVisuals.map(({stop,root,cabin})=>({id:stop.id,position:[root.position.x,root.position.y,root.position.z],cabinChildren:cabin.children.length,visible:root.visible})),colliders:colliders.length,amenities:amenities.length,blockedCandidates:AVIARY_TRANSIT_CORRIDORS.filter(([xx,a,b])=>!goodSpace(1,xx,a,1.65)||!goodSpace(1,xx,b,1.65))};
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720}}),errors=[];
page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\nimport {findAviaryTransitPair,AVIARY_TRANSIT_CORRIDORS} from "./aero-bubble-transit.js";\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});
 await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.transitClearanceQA,{},{timeout:150000,polling:200});
 const result=await page.evaluate(()=>transitClearanceQA());
 console.log(JSON.stringify(result));assert.equal(errors.length,0,JSON.stringify(errors));assert.equal(result.stops.length,2,'No authored route clears current actual world');
 assert.equal(result.routes.length,2);assert.ok(result.colliders>100);assert.deepEqual(result.builtStops,result.stops);assert.equal(result.visuals.length,2);for(const [i,v] of result.visuals.entries()){assert.deepEqual(v.position,result.stops[i].dock);assert.ok(v.cabinChildren>=5&&v.visible);}console.log('PASS actual current geometry, footprint, corridor clearance and physical station/cabin mesh construction; no ride integration claim');
}finally{await browser.close()}
