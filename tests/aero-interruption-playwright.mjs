// Real browser graphics-context loss in a physically boarded ride or swim pocket.
// Fixture only positions the visitor at an existing audited physical approach
// and observes runtime state; all entry interactions use browser input.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 window.interruptionQA={
  approach(mode){
   if(!admission)admission={name:'Interruption rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};
   started=true;arrivalSequence=null;closePanel();keys.clear();third=0;camMode=-1;jumpHeight=jumpVelocity=0;
   if(mode==='transit'){
    const s=aeroTransit.stops[0];zone=s.zone;skyState(zone);[x,z]=[s.accessibleExit[0],s.accessibleExit[2]];
    yaw=Math.atan2(s.dock[0]-x,s.dock[2]-z);pitch=Math.atan2(s.dock[1]+1.35-playerGroundHeight(x,z)-1.78,Math.hypot(s.dock[0]-x,s.dock[2]-z));
   }else{
    const a=amenities.find(o=>o.kind==='aeroSwimPocket'),l=parkLandmarks.find(o=>o.kind==='garden'&&o.name==='Ocean Rest Court');zone=l.zone;skyState(zone);let q;
    for(const dz of [2.1,2.4,2.7,3,3.3]){for(const dx of [0,-.3,.3,-.7,.7]){const p=[l.x+dx,l.z+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
    if(!q)throw Error('No walkable swim portal');
   }
   if(!playerWalkable(x,z))throw Error('Unsafe actual approach');pxLast=x;pzLast=z;footX=x;footZ=z;cameraUpdate();
   renderVisit=()=>camera.updateMatrixWorld();return this.state();
  },
  state(){return {pose:[x,z,yaw,pitch,zone],wallet,claims:JSON.stringify(rewardClaims),target:interactionTarget()?.kind,transit:!!aeroTransitRide,active:aeroTransit?.active,swim:!!aeroSwim?.movement.active,safe:playerWalkable(x,z),visible:aeroTransitVisuals.map(v=>v.cabin.visible),keys:keys.size,drag:!!(aeroTransitRide?.drag||swimDrag),rideHud:!!$('aero-transit-hud'),swimHud:!!$('aero-swim-hud'),flags:['aero-transit','aero-swim'].filter(k=>document.body.classList.contains(k)),css:$('css').style.display,boot:window.RatlawBoot.status().state}},
  lose(){const ext=renderer.getContext().getExtension('WEBGL_lose_context');if(!ext)throw Error('Real context-loss extension unavailable');renderer.domElement.addEventListener('webglcontextlost',e=>{sessionStorage.setItem('aeroLoss',JSON.stringify({trusted:e.isTrusted,state:this.state(),saved:JSON.parse(localStorage.getItem('after-the-tide-life-v1'))}))},{once:true});ext.loseContext()},
 };
};
const touch=!!process.env.RATLAW_INTERRUPT_TOUCH,mode=process.env.RATLAW_INTERRUPT_MODE||'transit';
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1024,height:720},hasTouch:touch,deviceScaleFactor:.5}),errors=[];
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){const source=readFileSync(path,'utf8'),needle='initPhysical();buildGeography();';assert.equal(source.split(needle).length,2);return route.fulfill({contentType:'text/html',body:source.replace(needle,()=>`initPhysical();\n(${fixture.toString()})();\nbuildGeography();`)})}return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>interruptionQA.state());
async function enterPark(){await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.interruptionQA,{},{timeout:150000,polling:200});const r=await page.evaluate(()=>{const b=document.getElementById('enter').getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}});if(touch)await page.touchscreen.tap(r.x,r.y);else await page.mouse.click(r.x,r.y);await page.waitForFunction(()=>document.getElementById('intro').hidden,{},{timeout:120000,polling:250})}
async function interact(){if(touch){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')}
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await enterPark();
 const before=await page.evaluate(m=>interruptionQA.approach(m),mode);assert.equal(before.target,mode==='transit'?'aeroTransitBoard':'aeroSwimPocket');assert.ok(before.safe);await interact();
 await page.waitForFunction(m=>interruptionQA.state()[m],mode,{timeout:30000,polling:150});const active=await state();assert.equal(active[mode],true);assert.deepEqual(active.pose,before.pose);assert.equal(active.wallet,before.wallet);
 // Leave genuine movement/look input held when the native loss occurs.
 if(touch){const v=page.viewportSize(),cdp=await page.context().newCDPSession(page);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:v.width*.68,y:v.height*.45,id:1}]});}else if(mode==='swim')await page.keyboard.down('w');else await page.mouse.down();
 await page.evaluate(()=>interruptionQA.lose());await page.waitForFunction(()=>sessionStorage.getItem('aeroLoss'),{},{timeout:30000,polling:150});
 const loss=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('aeroLoss')));console.log('Trusted loss state',loss.state);assert.ok(loss.trusted);assert.ok(loss.state.safe);assert.equal(loss.state.transit,false);assert.equal(loss.state.swim,false);assert.equal(loss.state.rideHud,false);assert.equal(loss.state.swimHud,false);assert.equal(loss.state.keys,0);assert.equal(loss.state.drag,false);assert.deepEqual(loss.state.flags,[]);assert.deepEqual(loss.state.visible,[true,true]);assert.equal(loss.state.wallet,before.wallet);assert.equal(loss.state.claims,before.claims);assert.deepEqual(loss.state.pose.slice(0,2),before.pose.slice(0,2));assert.equal(loss.saved.data.wallet,before.wallet);assert.deepEqual(loss.saved.data.rewardClaims,JSON.parse(before.claims));
 if(process.env.RATLAW_INTERRUPT_SCREENSHOT)await page.screenshot({path:process.env.RATLAW_INTERRUPT_SCREENSHOT});
 await page.reload({waitUntil:'commit',timeout:90000});await enterPark();const cold=await page.evaluate(m=>interruptionQA.approach(m),mode);assert.equal(cold.transit,false);assert.equal(cold.swim,false);assert.equal(cold.wallet,before.wallet);assert.equal(cold.claims,before.claims);await interact();await page.waitForFunction(m=>interruptionQA.state()[m],mode,{timeout:30000,polling:150});assert.equal((await state())[mode],true);assert.equal(errors.length,0,JSON.stringify(errors));console.log('PASS actual '+mode+' '+(touch?'touch':'desktop')+' trusted graphics loss, safe rollback, persistent economy and cold re-entry');
}finally{await browser.close()}
