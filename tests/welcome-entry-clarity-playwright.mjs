// First visit actual arrival and physical admission window interaction, 1280×800.
// Test-only safe positioning at the built counter (no seeded pass, save or wallet).
// External feeds are denied. Set RATLAW_ENTRY_SCREENSHOT to save the admission UI.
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
 window.entryClarity={
  state(){return {started,arrival:!!arrivalSequence,point:[x,z],wallet,admission,oriented:welcome.oriented,first:welcome.first,gate:arrivalGate.visible,insideValid:valid(0,8),near:$('near').textContent,hint:$('trailHint').textContent,modal:modalKind,panelHidden:$('panel').hidden}},
  approach(){const a=amenities.find(o=>o.kind==='admission');if(!a?.interactRoot)throw Error('Missing physical window');const g=a.interactRoot;g.updateWorldMatrix(true,false);const front=a.counterFront||1,v=g.localToWorld(new THREE.Vector3(0,1.4,front));keys.clear();third=0;
   for(const d of [1.6,2,2.4,1.2,3])for(const u of [0,-.3,.3]){const p=g.localToWorld(new THREE.Vector3(u,0,front+d));if(!valid(p.x,p.z))continue;x=p.x;z=p.z;zone=position(z,x).i;yaw=Math.atan2(v.x-x,v.z-z);pitch=0;pxLast=x;pzLast=z;footX=x;footZ=z;bodyYaw=yaw;skyState(zone);cameraUpdate();if(interactionTarget()===a){hintAt=0;toastUntil=0;trailTick(performance.now()+10000);return this.state()}}throw Error('No reachable physical admission window approach')},
  initialHint(){hintAt=0;toastUntil=0;trailTick(performance.now()+10000);return this.state()},
  render(){actualRender()}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>entryClarity.state());const heading=name=>page.getByRole('heading',{name,exact:true}).waitFor({timeout:40000});
const layout=()=>page.locator('#panel').evaluate(p=>{let h=p.querySelector('h2'),close=[...p.querySelectorAll('button')].find(b=>b.textContent==='Close'),range=new Range();range.selectNodeContents(h);const rect=r=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height});return {panel:rect(p.getBoundingClientRect()),close:rect(close.getBoundingClientRect()),heading:rect(h.getBoundingClientRect()),lines:[...range.getClientRects()].map(rect),clear:getComputedStyle(h).clear}});
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.entryClarity,{},{timeout:150000,polling:200});await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});
 let s=await page.evaluate(()=>entryClarity.initialHint());assert.equal(s.started,true);assert.equal(s.arrival,false);assert.equal(s.admission,null);assert.equal(s.oriented,false);assert.equal(s.gate,true);assert.equal(s.insideValid,false);assert.ok(s.hint.includes('Welcome Center'));const before=s.wallet;
 s=await page.evaluate(()=>entryClarity.approach());assert.equal(s.admission,null);assert.equal(s.hint,'');await page.waitForFunction(()=>document.getElementById('near').textContent.includes('[ E ]'),{},{timeout:40000});s=await state();assert.ok(s.near.includes('Visit')&&s.near.includes('Admission window'),JSON.stringify(s));assert.equal(s.hint,'');console.log('PASS paid gate remains closed before entry; physical counter has one E prompt, parking directions retained');
 await page.keyboard.press('e');await heading('Your first stop');await page.getByRole('button',{name:/Little Farmyard/}).click();await heading('Visitor Welcome Center');let l=await layout();assert.equal(l.clear,'both');assert.ok(l.heading.top>=l.close.bottom-0.5,JSON.stringify(l));assert.ok(l.lines.length>0&&l.lines.every(r=>r.left>=l.panel.left&&r.right<=l.panel.right&&r.top>=l.close.bottom-0.5&&r.bottom<=l.panel.bottom),JSON.stringify(l));await page.evaluate(()=>entryClarity.render());if(process.env.RATLAW_ENTRY_SCREENSHOT)await page.screenshot({path:process.env.RATLAW_ENTRY_SCREENSHOT});console.log('PASS actual admission title text bounds clear floated Close at 1280×800',JSON.stringify(l));
 await page.getByRole('textbox',{name:'Name for your personalized admission ticket'}).fill('Entry Clarity Test');await page.getByRole('button',{name:'Purchase day pass · $5',exact:true}).click();await heading('Ratlaw day pass');s=await state();assert.equal(s.admission.name,'Entry Clarity Test');assert.equal(s.wallet,before-5);assert.equal(s.oriented,true);assert.equal(s.first,'farm');assert.equal(s.gate,false);assert.equal(s.insideValid,true);await page.keyboard.press('Escape');assert.equal((await state()).panelHidden,true);await page.keyboard.press('e');await heading('Visitor Welcome Center');assert.equal((await state()).wallet,before-5);assert.ok(await page.getByRole('button',{name:'View your admission pass',exact:true}).isVisible());await page.keyboard.press('Escape');await page.keyboard.press('F1');await heading('Controls');await page.keyboard.press('Escape');assert.equal(errors.length,0);console.log('PASS actual orientation, named paid ticket, gate opens, no duplicate charge, accessible Esc and F1');
}finally{await browser.close()}
