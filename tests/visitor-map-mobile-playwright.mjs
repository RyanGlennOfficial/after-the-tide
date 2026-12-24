// Independent narrow-screen map QA. Explicit complimentary test admission and
// starting coordinates are setup only. All map UI operations use actual
// browser keyboard/touch/select inputs. No external services or source changes.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),app=resolve(process.env.RATLAW_QA_APP||root)+sep,three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const out=resolve(process.env.RATLAW_QA_OUT||'/tmp/ratlaw-map-mobile-polish-evidence');mkdirSync(out,{recursive:true});
const install=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 let inputs=[];for(let type of ['touchstart','touchmove','touchend','click','keydown'])document.addEventListener(type,e=>inputs.push({type,trusted:e.isTrusted,key:e.key,target:e.target?.className?.toString(),time:performance.now()}),true);
 window.narrowQA={
  prepare(){if(!admission)admission={name:'QA complimentary fixture',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;jump(0);return {point:[x,z],admission:!!admission,started}},
  state(){return {coarse:matchMedia('(pointer: coarse)').matches,pointerLocked:!!document.pointerLockElement,modal:modalKind,open:!$('panel').hidden,destination:destination&&{id:destination.id,pt:destination.pt,valid:valid(...destination.pt)},inputs:inputs.splice(0)}},
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:.5,hasTouch:true});const errors=[],records=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:app,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===app+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+install.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const panel=page.locator('#panel'),state=()=>page.evaluate(()=>narrowQA.state());
const rec=(label,data)=>{records.push({label,...data});writeFileSync(resolve(out,'trace.json'),JSON.stringify({records,errors},null,2));console.log(label,JSON.stringify(data))};
const metrics=()=>page.evaluate(()=>{let v=document.querySelector('.mapViewport'),p=document.getElementById('panel'),c=v.querySelector('canvas'),r=v.getBoundingClientRect(),b=p.getBoundingClientRect(),controls=[...p.querySelectorAll('button,select,input')].filter(e=>e.getClientRects().length).map(e=>({text:e.textContent||e.getAttribute('aria-label'),height:e.getBoundingClientRect().height,width:e.getBoundingClientRect().width,top:e.getBoundingClientRect().top,bottom:e.getBoundingClientRect().bottom,aria:e.getAttribute('aria-label')}));return {viewport:[innerWidth,innerHeight],panel:{left:b.left,right:b.right,top:b.top,bottom:b.bottom,scrollWidth:p.scrollWidth,clientWidth:p.clientWidth,scrollHeight:p.scrollHeight,clientHeight:p.clientHeight},map:{left:r.left,right:r.right,top:r.top,bottom:r.bottom,scrollTop:v.scrollTop,scrollHeight:v.scrollHeight,clientHeight:v.clientHeight,canvasWidth:c.getBoundingClientRect().width,mode:c.mapLabelMode},controls,results:{overflow:getComputedStyle(document.querySelector('.mapResults')).overflow,maxHeight:getComputedStyle(document.querySelector('.mapResults')).maxHeight},destination:document.getElementById('mapDestination').textContent}});
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});
 await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.narrowQA&&document.querySelector('#enter'),{},{timeout:150000,polling:200});
 await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');
 await page.waitForFunction(()=>document.getElementById('intro').hidden,{},{timeout:15000});
 rec('setup-only',{state:await page.evaluate(()=>narrowQA.prepare()),note:'complimentary test admission and Wildlands entry; not a claim of physical arrival'});
 const touchLook=await state();assert.equal(touchLook.coarse,true);assert.equal(touchLook.pointerLocked,false);rec('PASS-touch-look-unlocked',{touchLook});
 const hudMetrics=()=>page.evaluate(()=>{const rect=e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};const t=document.querySelector('#tools'),title=document.querySelector('#title');return {tools:rect(t),title:rect(title),buttons:[...document.querySelectorAll('#tools button,#bottom button')].filter(e=>e.getClientRects().length).map(e=>{const r=rect(e),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {id:e.id,...r,reachable:hit===e||e.contains(hit)}})}});
 const collapsed=await hudMetrics();assert.ok(collapsed.title.right<=collapsed.tools.left,JSON.stringify(collapsed));assert.ok(collapsed.buttons.every(b=>b.width>=43.9&&b.height>=43.9&&b.reachable),JSON.stringify(collapsed));rec('PASS-narrow-physical-toolbar',{collapsed});
 await page.locator('#more').tap({timeout:30000});const expanded=await hudMetrics();assert.ok(expanded.tools.bottom<844*.5,JSON.stringify(expanded));assert.ok(expanded.buttons.every(b=>b.width>=43.9&&b.height>=43.9),JSON.stringify(expanded));await page.locator('#more').tap({timeout:30000});
 await page.locator('#map').tap({timeout:30000});await panel.getByRole('heading',{name:'Sanctuary visitor map'}).waitFor({timeout:30000});
 const folded=await metrics();assert.equal(folded.results.overflow,'visible');assert.equal(folded.results.maxHeight,'none');assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Fold map · M');rec('PASS-folded-map-single-results-scroll',{folded});
 await panel.getByRole('button',{name:'Open / fold detailed map',exact:true}).tap({timeout:30000});
 const initial=await metrics();rec('narrow-map-initial',{initial,state:await state()});assert(initial.panel.left>=-1&&initial.panel.right<=391,'panel horizontal overflow');assert(initial.map.canvasWidth>=250&&initial.map.scrollHeight>initial.map.clientHeight,'narrow map too small or unscrollable');assert.equal(initial.panel.scrollWidth,initial.panel.clientWidth,'panel has horizontal scroll');assert(initial.controls.every(c=>c.height>=43.9&&c.width>=43.9),JSON.stringify(initial.controls));for(const name of ['Focus map on district','Map labels','Search park']){const c=initial.controls.find(c=>c.aria===name);assert.ok(c&&c.bottom<=initial.map.top+1,JSON.stringify({name,c,map:initial.map}))}assert.equal(initial.results.overflow,'visible');assert.equal(initial.results.maxHeight,'none');console.log('PASS 44px mobile hit targets, route controls above map, no horizontal overflow, results use outer panel scroll');await page.screenshot({path:resolve(out,'mobile-map.png')});
 await panel.getByRole('combobox',{name:'Focus map on district'}).selectOption('celestial-observatory',{timeout:30000});
 let focus=await metrics();rec('narrow-map-focus',{focus,state:await state()});assert(focus.map.scrollTop<initial.map.scrollTop,'focus failed');assert.equal(focus.destination,'No destination marked');
 await panel.getByRole('combobox',{name:'Map labels'}).selectOption('attractions',{timeout:30000});assert.equal((await metrics()).map.mode,'attractions');
 const region=panel.getByRole('region',{name:'Scrollable park map'});await region.scrollIntoViewIfNeeded({timeout:30000});
 const r=await region.boundingBox(),gl=await page.context().newCDPSession(page),beforeSwipe=await metrics(),tx=r.x+r.width*.5,ty=Math.min(r.y+r.height*.75,800);
 await gl.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:tx,y:ty}]});
 for(let i=1;i<=8;i++){await gl.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:tx,y:ty-i*15}]});await page.waitForTimeout(25)}
 await gl.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(350);
 const afterSwipe=await metrics(),touchState=await state();rec('narrow-map-swipe',{beforeSwipe,afterSwipe,touchState});
 const swipe=afterSwipe.map.scrollTop>beforeSwipe.map.scrollTop+10;assert.equal(touchState.destination,null,'swipe unexpectedly marks destination');
 assert.ok(swipe,'real upward swipe must move the map without marking a destination');
 await region.focus();await page.keyboard.press('End');await page.waitForFunction(()=>{let v=document.querySelector('.mapViewport');return v.scrollTop>v.scrollHeight-v.clientHeight-10},{},{timeout:5000});rec('keyboard-end',{metrics:await metrics(),state:await state()});
 const search=panel.getByRole('searchbox',{name:'Search park'});await search.fill('Great Aviary',{timeout:30000});await panel.getByRole('button',{name:'The Great Aviary · The Great Aviary',exact:true}).tap({timeout:30000});
 let marked=await state();assert.equal(marked.destination.id,'region:great-aviary');assert(marked.destination.valid);rec('touch-mark',{marked,metrics:await metrics()});
 await panel.getByRole('button',{name:'Clear marker',exact:true}).tap({timeout:30000});assert.equal((await state()).destination,null);rec('touch-clear',{metrics:await metrics()});
 await page.setViewportSize({width:1024,height:720});const desktop=await metrics();const desktopLayout=await page.locator('.mapSidebar').evaluate(e=>getComputedStyle(e).display);assert.ok(desktop.panel.right-desktop.panel.left>700&&desktop.map.canvasWidth>400&&desktop.map.scrollHeight>desktop.map.clientHeight,JSON.stringify(desktop));assert.notEqual(desktopLayout,'contents');assert.equal(desktop.destination,'No destination marked');rec('PASS-desktop-layout-preserved',{desktop,desktopLayout});
 await panel.getByRole('button',{name:'Fold map · M',exact:true}).tap({timeout:30000});assert(!(await state()).open);assert.equal(errors.length,0);rec('PASS-narrow-map-controls',{touchEmulated:true,physicalSwipeVerified:swipe,nativeDeviceNotTested:true});
}finally{writeFileSync(resolve(out,'trace.json'),JSON.stringify({records,errors},null,2));await browser.close()}
