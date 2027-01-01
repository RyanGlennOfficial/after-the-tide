// Actual world interaction with the existing fountain; fixture only admits the
// test visitor and positions them at collision-checked approach points.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/b108-living-desktop');mkdirSync(out,{recursive:true});
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();
 window.livingDesktopTest={
  enter(){if(!admission)admission={name:'Living Desktop visitor',issued:new Date().toISOString(),complimentary:true,legacy:false};arrivalSequence=null;started=true;$('intro').hidden=true;devSimulationClock.setRate(0);return true;},
  at(kind){const o=amenities.find(a=>a.kind===kind);if(!o)throw Error(kind);jump(o.zone);third=false;for(let d of [1.05,1.25,1.55,1.85,2.15,2.45])for(let a=0;a<32;a++){const theta=a*Math.PI/16;const px=o.x+Math.cos(theta)*d,pz=o.z+Math.sin(theta)*d;if(!valid(px,pz))continue;[x,z]=[px,pz];zone=o.zone;yaw=Math.atan2(o.x-x,o.z-z);pitch=0;cameraUpdate();pitch=Math.atan2(o.y-camera.position.y,Math.hypot(o.x-camera.position.x,o.z-camera.position.z));cameraUpdate();const t=interactionTarget();if(t===o)return{safe:valid(x,z),kind:t.kind,pose:[x,z,yaw,pitch,zone]}}return {safe:valid(x,z),kind:interactionTarget()?.kind,pose:[x,z,yaw,pitch,zone]}},
  state(){const station=amenities.find(a=>a.kind==='aeroLivingDesktop').station;return {power:station.mode,wallpaper:station.wallpaper,selected:aeroSwim?.wallpaper,pose:[x,z,yaw,pitch,zone],mode:aeroSwim?.id,active:!!aeroSwim?.movement.active,swim:aeroSwim?.movement.position,returnPose:aeroSwim?.movement.returnPose,wallet,bag:{...bag},target:interactionTarget()?.kind,title:$('aero-swim-hud')?.querySelector('strong')?.textContent||null,display:aeroSwim?.displayMode,hudDisplay:$('aero-swim-hud')?.dataset.displayMode,buttonSize:$('aero-swim-hud')?.querySelector('button')?.style.fontSize,panelHidden:$('panel').hidden,pressed:[...keys],calendarTime:clockText(parkCalendar.minute)}},
  render(){if(aeroSwim?.movement.active){aeroSwim.tick(0,{aspect:innerWidth/innerHeight,reducedMotion:true});renderer.render(aeroSwim.scene,aeroSwim.camera)}else{cameraUpdate();actualRender()}return renderer.domElement.toDataURL('image/png')}
 }
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const portrait=process.env.RATLAW_PORTRAIT==='1',context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:900,height:650},deviceScaleFactor:.5,hasTouch:portrait,isMobile:portrait}),page=await context.newPage(),errors=[];
const display=process.env.RATLAW_DISPLAY_MODE||'standard';await context.addInitScript(mode=>{if(window===window.top&&location.origin==='http://ratlaw.test'){try{localStorage.setItem('ratlaw-museum-display-v1',mode)}catch{}}},display);
page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>livingDesktopTest.state()),activate=async()=>{if(portrait){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
const at=async key=>{const a=await page.evaluate(key=>livingDesktopTest.at(key),key);console.log('physical target',key,a);assert.equal(a.safe,true);assert.equal(a.kind,key);return a};
const capture=async name=>{if(process.env.RATLAW_NO_SCREENSHOT!=='1'){const u=await page.evaluate(()=>livingDesktopTest.render());writeFileSync(resolve(out,name+'.png'),Buffer.from(u.split(',')[1],'base64'))}};
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.livingDesktopTest,{},{timeout:150000,polling:200});
 await page.evaluate(()=>livingDesktopTest.enter());
 await at('aeroKiosk');await activate();const initial=await state();assert.notEqual(initial.power,'desktop');await at('aeroLivingDesktop');await activate();assert.equal((await state()).active,false);assert.match(await page.locator('#toast').textContent(),/Return AquaOS to its desktop/);
 await at('aeroKiosk');await activate();assert.equal((await state()).power,'feeding');await activate();assert.equal((await state()).power,'desktop');
 await at('aeroLivingDesktop');const entry=await state();await capture('kiosk-portal-key');await activate();
 let s=await state();console.log('entered',s.mode,s.title,s.swim);assert.equal(s.active,true);assert.equal(s.mode,'aero.demo-garden.living-desktop');assert.equal(s.selected,'Willow Sky');assert.match(s.title,/Living Desktop/);assert.equal(s.display,display);assert.equal(s.hudDisplay,display);assert.equal(s.buttonSize,display==='large'?'19px':'15px');await capture('willow-wallpaper');if(process.env.RATLAW_NO_SCREENSHOT!=='1')await page.screenshot({path:resolve(out,'willow-hud.png')});assert.ok(await page.locator('#aero-swim-hud').evaluate(el=>[...el.querySelectorAll('button')].every(b=>{const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight})));
 if(portrait)await page.getByRole('button',{name:'Return at portal',exact:true}).tap();else await page.keyboard.press('e');
 s=await state();assert.equal(s.active,false);assert.deepEqual(s.pose,entry.pose);assert.equal(s.wallet,entry.wallet);assert.deepEqual(s.bag,entry.bag);
 await at('aeroKioskWallpaper');await activate();assert.equal((await state()).wallpaper,'Ocean Glass');
 await at('aeroLivingDesktop');const second=await state();await activate();assert.equal((await state()).active,true);assert.equal((await state()).selected,'Ocean Glass');assert.equal((await state()).display,display);await capture('ocean-wallpaper');
 // Hold actual movement until outside normal return radius. On slow GPU frames
 // wait for observed progression, not a blind fixed duration.
 if(portrait){const move=page.getByRole('button',{name:'↑',exact:true});const b=await move.boundingBox();const cdp=await context.newCDPSession(page);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width/2,y:b.y+b.height/2}]});await page.waitForFunction(()=>livingDesktopTest.state().swim.z>-.8,{},{timeout:90000});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
 else{await page.keyboard.down('w');try{await page.waitForFunction(()=>livingDesktopTest.state().swim.z>-.8,{},{timeout:90000})}catch(e){console.log('motion timeout state',await state());throw e}finally{await page.keyboard.up('w')}}
 if(portrait)await page.getByRole('button',{name:'Return at portal',exact:true}).tap();else await page.keyboard.press('e');
 assert.equal((await state()).active,true);
 if(portrait)await page.getByRole('button',{name:'Emergency return',exact:true}).tap();else await page.keyboard.press('Escape');
 s=await state();assert.equal(s.active,false);assert.deepEqual(s.pose,second.pose);assert.equal(s.wallet,initial.wallet);assert.equal(s.wallpaper,'Ocean Glass');assert.deepEqual(s.bag,initial.bag);
 await at('aeroSwimPocket');const original=await state();await activate();s=await state();assert.equal(s.mode,'aero.ocean.swim-pocket');assert.match(s.title,/Ocean Rest Court/);await page.keyboard.press('Escape');s=await state();assert.equal(s.active,false);assert.deepEqual(s.pose,original.pose);
 assert.equal(errors.length,0,errors.join('\n'));console.log('PASS actual working AquaOS key, desktop-mode gate, two selected wallpaper worlds, exact normal/emergency return, bounded walking, unchanged wallet/bag and original swim');
}finally{await browser.close()}
