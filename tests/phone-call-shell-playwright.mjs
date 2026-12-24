// Actual in-person interaction, opt-in phone, silent captioned call, modal interruption,
// local call history, reload and Map launcher. Test-only admission/physical approach;
// no speech, external phone service or public multiplayer is used.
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
 let selectedId=null;
 window.phoneTest={
  approach(){if(!admission)admission={name:'Phone Test',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;closePanel();keys.clear();third=0;
   const now=Math.floor(routineAbsoluteMinute());for(const o of people.filter(o=>o.role==='Visitor'&&!o.job&&!phoneContacts.has(o.identityId))){const c=phoneCallContext(o.identityId);if(!c?.present||c.busy||['presenting','working','socializing'].includes(c.activityState)||c.schedule?.week?.some(e=>e.entry?.commitment==='hard'&&['ready','fallback-ready'].includes(e.status)&&e.startMinute<=now&&now<e.endMinute))continue;
    let p=pointOf(o);for(const [dx,dz] of [[0,-2],[0,2],[-2,0],[2,0],[-1.8,-1.8],[1.8,1.8]]){let xx=p.x+dx,zz=p.z+dz;if(!valid(xx,zz))continue;x=xx;z=zz;yaw=Math.atan2(-dx,-dz);pitch=0;zone=position(z,x).i;pxLast=x;pzLast=z;footX=x;footZ=z;bodyYaw=yaw;skyState(zone);cameraUpdate();if(interactionTarget()===o){selectedId=o.identityId;return {id:selectedId,name:o.name,role:o.role,position:[x,z],activity:c.activityState}}}}
   throw Error('No safe available visitor approach');
  },
  state(id=selectedId){const save=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data;return {modal:modalKind,contact:phoneContacts.get(id),active:phoneCalls.active(),call:phoneCalls.get(id),history:phoneCalls.snapshot(),messages:phoneMessages.get(id),saved:save?{calls:save.phoneCalls,contacts:save.phoneContacts}:null}}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const enter=async()=>{await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.phoneTest,{},{timeout:150000,polling:200});await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const click=name=>page.getByRole('button',{name,exact:true}).click({timeout:45000});const heading=name=>page.getByRole('heading',{name,exact:true}).waitFor({timeout:40000});
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await enter();const actor=await page.evaluate(()=>phoneTest.approach());const state=()=>page.evaluate(id=>phoneTest.state(id),actor.id);assert.equal((await state()).contact,null);
 await page.keyboard.press('e');await heading(actor.name);await click('Add '+actor.name+' to contacts');let s=await state();assert.equal(s.contact.actorId,actor.id);assert.equal(s.messages.messages.length,1);assert.equal(s.messages.unreadCount,1);await page.keyboard.press('Escape');
 await page.keyboard.press('x');await heading('Ratlaw phone');await click('Contacts');await heading('Contacts');await click(actor.name+' · '+actor.role);await heading(actor.name);await click('Call '+actor.name);await heading('Call with '+actor.name);s=await state();assert.equal(s.active.actorId,actor.id);assert.equal(s.active.captions.length,4);assert.ok(await page.getByText('This is an in-game conversation. It does not use your phone service or contact anyone outside Ratlaw.',{exact:true}).isVisible());assert.equal(s.history.calls.length,0);
 await page.keyboard.press('F1');await heading('Controls');s=await state();assert.equal(s.active,null,JSON.stringify(s));assert.equal(s.call.status,'ended');assert.deepEqual(s.saved.calls,s.history);await page.keyboard.press('Escape');
 await page.keyboard.press('x');await heading('Ratlaw phone');await click('Calls');await heading('Calls');assert.ok(await page.getByText('Captioned fictional call · ended',{exact:true}).isVisible());console.log('PASS physical NPC opt-in, graphical phone Contacts, actual captioned call, F1 replacement ends and saves call, Calls history visible',JSON.stringify({actor,call:s.call}));
 const savedCall=s.call;await page.reload({waitUntil:'commit',timeout:90000});await enter();s=await state();assert.equal(s.active,null);assert.deepEqual(s.call,savedCall);assert.equal(s.contact.actorId,actor.id);assert.equal(s.messages.messages.length,1);
 await page.keyboard.press('x');await heading('Ratlaw phone');await click('Messages');await heading('Messages');await click(actor.name+' · '+actor.role);s=await state();assert.equal(s.messages.unreadCount,0);await click('Phone home');await heading('Ratlaw phone');await click('Map');await heading('Sanctuary visitor map');await page.keyboard.press('Escape');assert.notEqual((await state()).modal,'map');assert.equal(errors.length,0);console.log('PASS reload restores private ended-call/contact record, Messages read state and Map launcher navigation');
}finally{await browser.close()}
