// Actual Classic owner-private museum display interaction and personal save.
// Test-only admission and position fixture moves to the authored museum case;
// external feeds are blocked, no public multiplayer or remote provider claim.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b100-museum-case');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 const set=Storage.prototype.setItem;let blocked=false;
 window.museumTest={
   enterCold(){started=true;$('intro').hidden=true;return this.enter()},
   enter(){if(!admission)admission={name:'Test Visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;jump(0);syncMuseumMediaCase();if(!museumMediaCase)throw Error('Museum case not built');return museumMediaCase.root.position.toArray();},
   setup(){bag.willowDisc=1;bag.aviaryCD=1;equipped.hand='willowDisc';saveLife();refreshCarry();return {bag:{...bag},wallet};},
   atSlot(i){const o=museumMediaCase.slots[i],root=museumMediaCase.root,lx=[-1.45,-.48,.48,1.45][i];for(const depth of [1.5,1.65,1.8,1.95,2.1]){const p=root.localToWorld(new THREE.Vector3(lx,0,depth));if(!valid(p.x,p.z))continue;[x,z]=[p.x,p.z];zone=0;third=false;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();if(interactionTarget()?.kind==='museumMediaSlot'&&interactionTarget()?.slot===i)return {safe:valid(x,z),target:'museumMediaSlot',slot:i,position:[x,z]};}return {safe:valid(x,z),target:interactionTarget()?.kind,slot:interactionTarget()?.slot,position:[x,z]};},
   state(){const t=interactionTarget();return {state:mediaCollection,hand:equipped.hand,bag:{...bag},wallet,count:museumMediaCase.models.map(h=>h.children.length),target:t?.kind,slot:t?.slot,started,modalKind,panelHidden:$('panel').hidden,admitted:!!admission,identity:!!playerIdentity,ownership:playerOwnership,held:!!held,arrival:!!arrivalSequence,notice:$('notice')?.textContent,save:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.mediaCollection};},
   hold(id){equip(id);return equipped.hand},
   failWrites(on){blocked=on;Storage.prototype.setItem=function(k,v){if(blocked&&k==='after-the-tide-life-v1')throw new DOMException('Fixture storage failure','QuotaExceededError');return set.call(this,k,v)}},
   far(){jump(0);cameraUpdate();return interactionTarget()?.kind},
   privacy(){const old=netRole;netRole='guest';syncMuseumMediaCase();const hidden=museumMediaCase.models.every(h=>h.children.length===0),blocked=!museumMediaAvailable()&&!interactMuseumMediaSlot(museumMediaCase.slots[0]);netRole=old;syncMuseumMediaCase();return {hidden,blocked,restored:museumMediaCase.models[0].children.length>0};},
   roomMount(){const prior=mediaCollection;const next=placeMediaEdition(prior,playerIdentity.id,bag,2,'willowDisc',{privateRoom:true,solo:true});return next===null;},
   render(){cameraUpdate();actualRender();return renderer.domElement.toDataURL('image/png');}
 };
};
const launch=()=>chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});let browser=await launch();
const portrait=process.env.RATLAW_PORTRAIT==='1',contextOptions={viewport:portrait?{width:390,height:844}:{width:800,height:600},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait};let context=await browser.newContext(contextOptions),page=await context.newPage();const errors=[];const configure=async()=>{page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})})};await configure();
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.museumTest,{},{timeout:150000,polling:200});
const click=async name=>{const b=page.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});await b.evaluate(el=>el.click())};
const enter=async()=>{console.log('Arrival DOM',await page.evaluate(()=>({url:location.href,ready:document.readyState,intro:!!document.getElementById('intro'),button:!!document.getElementById('enter'),hidden:document.getElementById('intro')?.hidden,boot:window.RatlawBoot?.status()})));await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};const state=()=>page.evaluate(()=>museumTest.state());const shot=async name=>{if(process.env.RATLAW_NO_SCREENSHOT==='1'||process.env.RATLAW_SINGLE_SHOT&&name!==process.env.RATLAW_SINGLE_SHOT)return;const u=await page.evaluate(()=>museumTest.render());writeFileSync(resolve(out,name+'.png'),Buffer.from(u.split(',')[1],'base64'))};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();console.log('PASS actual game boot');
 const casePos=await page.evaluate(()=>museumTest.enter());console.log('case position',casePos);const setup=await page.evaluate(()=>museumTest.setup());
 let r=await page.evaluate(()=>museumTest.atSlot(0));console.log('approach 0',r);assert.equal(r.safe,true);assert.equal(r.target,'museumMediaSlot');assert.equal(r.slot,0);
 await activate();let d=await page.evaluate(()=>museumTest.state());assert.equal(d.state.museumDisplay[0],'willowDisc');assert.equal(d.hand,undefined);assert.ok(d.count[0]>=4);assert.deepEqual(d.state,d.save);assert.deepEqual(d.bag,setup.bag);assert.equal(d.wallet,setup.wallet);assert.ok(await page.evaluate(()=>museumTest.roomMount()));assert.deepEqual(await page.evaluate(()=>museumTest.privacy()),{hidden:true,blocked:true,restored:true});await shot('mounted-md');
 assert.equal(await page.evaluate(()=>museumTest.hold('willowDisc')),undefined);
 await page.evaluate(()=>museumTest.hold('aviaryCD'));r=await page.evaluate(()=>museumTest.atSlot(1));console.log('approach 1',r);assert.equal(r.target,'museumMediaSlot');assert.equal(r.slot,1);
 await page.evaluate(()=>museumTest.failWrites(true));await activate();d=await page.evaluate(()=>museumTest.state());assert.equal(d.state.museumDisplay[1],null);assert.equal(d.hand,'aviaryCD');assert.equal(d.count[1],0);
 await page.evaluate(()=>museumTest.failWrites(false));await activate();d=await page.evaluate(()=>museumTest.state());assert.equal(d.state.museumDisplay[1],'aviaryCD');assert.ok(d.count[1]>=3);assert.deepEqual(d.state,d.save);await shot('mounted-two-discs');
 assert.notEqual(await page.evaluate(()=>museumTest.far()),'museumMediaSlot');
 console.log('PASS mount both editions, rollback, privacy and distance');const saved=await context.storageState();await context.close();await browser.close();browser=await launch();context=await browser.newContext({...contextOptions,storageState:saved});page=await context.newPage();await configure();await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();const stored=await page.evaluate(()=>({exists:!!localStorage.getItem('after-the-tide-life-v1'),boot:window.RatlawBoot.status()}));assert.ok(stored.exists);assert.equal(stored.boot.state,'ready');await page.evaluate(()=>museumTest.enterCold());console.log('PASS fresh context boot and persisted storage with the same scoped case-entry fixture');
 d=await page.evaluate(()=>museumTest.state());assert.deepEqual(d.state.museumDisplay,['willowDisc','aviaryCD',null,null]);assert.ok(d.count[0]>=4&&d.count[1]>=3);assert.deepEqual(d.bag,setup.bag);assert.equal(d.wallet,setup.wallet);
 r=await page.evaluate(()=>museumTest.atSlot(0));console.log('cold approach',r);assert.equal(r.safe,true);assert.equal(r.target,'museumMediaSlot');assert.equal(r.slot,0);assert.equal((await state()).started,true);console.log('before cold click',await state());if(!(await state()).panelHidden)await page.keyboard.press('Escape');await activate();d=await state();console.log('after cold click',d);assert.equal(d.state.museumDisplay[0],null);assert.equal(d.count[0],0);assert.equal(d.hand,'willowDisc');assert.deepEqual(d.state,d.save);assert.equal(errors.length,0,errors.join('\n'));await shot('retrieved-md');
 console.log('PASS real museum case: approach, two physical mounts, cross-location exclusion, rollback, cold reload, retrieval, unchanged bag/wallet');
}finally{await browser.close()}
