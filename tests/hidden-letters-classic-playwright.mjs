// All five original hidden letters: physical E targeting, exact UI, private
// discovery journal, cold reload and no duplicate guide reward. Synthetic visit only, not a
// player's personal save. No external feeds or public multiplayer.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=process.env.RATLAW_QA_SOURCE?resolve(process.env.RATLAW_QA_SOURCE)+sep:fileURLToPath(new URL('../',import.meta.url));
const three=dirname(dirname(require.resolve('three')))+sep,origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const key='after-the-tide-life-v1';
const legacy={wallet:35,bag:{},completed:{},admission:{name:'QA letter visitor',legacy:false,complimentary:false,issued:new Date().toISOString()}};
const regions=['wildlands','great-aviary','world-ocean','hidden-kingdom','celestial-observatory'];
const titles=['A note from a visitor','A keeper’s pocket note','A postcard never mailed','A folded garden letter','A message beneath the stars'];
const fixture=()=>{
 renderVisit=()=>camera.updateMatrixWorld();
 const letter=id=>amenities.find(o=>o.kind==='letter'&&o.id===id);
 function approach(o){
  if(!o)return null;
  const p=pointOf(o),district=o.zone;
  const height=p.y;
  for(const d of [1.4,2,2.6,3.2])for(let i=0;i<16;i++){
   const a=i*Math.PI/8, q=[p.x+d*Math.cos(a),p.z+d*Math.sin(a)];
   if(!valid(...q)||position(q[1],q[0]).i!==district)continue;
   [x,z]=q;zone=district;third=0;camMode=-1;pxLast=x;pzLast=z;footX=x;footZ=z;
   yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(height-(position(z,x).y+1.78),Math.hypot(p.x-x,p.z-z));cameraUpdate();
   const t=interactionTarget();
   if(t===o||t?.service===o)return {kind:t.kind,name:t.name,district:zones[district].id,position:[x,z]};
  }
  return null;
 }
 window.letterTest={
  state(){const saved=JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null');return {owner:playerOwnership.id,wallet,guides:bag.guide||0,discoveries:{...worldDiscoveries},claims:{...rewardClaims},letters:amenities.filter(o=>o.kind==='letter').map(o=>({id:o.id,title:o.title,text:o.text,region:zones[o.zone].id,world:pointOf(o).toArray(),mapVisible:mapEntries.some(e=>e.o===o||e.id===o.id)})),journal:journalPages().find(p=>p[0]==='Hidden finds')?.[1],save:saved?.data||saved}},
  approach(id){const a=approach(letter(id));if(!a)throw Error('Unable to physically target '+id);return a}
 };
};
const browserOptions={executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']};
let browser,page,panel;
const errors=[];
async function openBrowser(storageState){
 browser=await chromium.launch(browserOptions);
 const context=await browser.newContext({viewport:{width:1024,height:720},deviceScaleFactor:.5,...(storageState?{storageState}:{})});
 page=await context.newPage();panel=page.locator('#panel');
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
}
await openBrowser();
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.letterTest,{},{timeout:150000,polling:200});
const state=()=>page.evaluate(()=>letterTest.state());
const click=async name=>{const b=panel.getByRole('button',{name,exact:true});await b.waitFor({state:'visible',timeout:45000});assert.ok(await b.isEnabled());await b.evaluate(el=>el.click())};
const enter=async()=>{assert.equal(await page.evaluate(()=>{const b=document.getElementById('enter');if(!b||b.disabled||!b.getClientRects().length)throw Error('Entry unavailable');b.click();return document.getElementById('intro').hidden}),true)};
// Cold process, exact browser storage snapshot, no rewritten game save. Avoid
// software WebGL reload contention with the first renderer's pagehide teardown.
const restart=async expected=>{
 const storage=await page.context().storageState();
 const raw=storage.origins.find(o=>o.origin===new URL(origin).origin)?.localStorage.find(x=>x.name===key)?.value;
 assert.ok(raw,'Captured actual saved game envelope');
 const record=JSON.parse(raw);
 assert.equal(record.owner.id,expected.owner);assert.deepEqual(record.data,expected.save);
 await browser.close();browser=null;
 await openBrowser(storage);
 // Read the exact stored bytes at document initialization, before the game
 // can update its clocks or perform a normal save on entering the park.
 await page.addInitScript(k=>{if(window.top===window&&location.hostname==='ratlaw.test')window.letterQaBootSave=localStorage.getItem(k)},key);
 await page.goto(origin,{waitUntil:'commit',timeout:150000});await wait();
 const bootRaw=await page.evaluate(()=>window.letterQaBootSave);
 assert.equal(bootRaw,raw);
 const bootRecord=JSON.parse(bootRaw);assert.deepEqual(bootRecord.owner,record.owner);assert.deepEqual(bootRecord.data,record.data);
 await enter();
};
const openLetter=async id=>{console.log('Physical letter approach',id,await page.evaluate(id=>letterTest.approach(id),id));await page.keyboard.press('e');await panel.getByRole('heading',{name:titles[Number(id.slice(-1))],exact:true}).waitFor({timeout:45000})};
try{
 await page.addInitScript(({key,legacy})=>{if(window.top===window&&location.hostname==='ratlaw.test'&&!sessionStorage.getItem('ratlaw-letter-qa-seeded')){localStorage.setItem(key,JSON.stringify(legacy));sessionStorage.setItem('ratlaw-letter-qa-seeded','1')}},{key,legacy});
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();let s=await state();assert.equal(s.wallet,35);assert.equal(s.guides,0);assert.equal(s.letters.length,5);assert.deepEqual(s.letters.map(l=>l.id),regions.map((r,i)=>'letter-'+i));assert.deepEqual(s.letters.map(l=>l.region),regions);assert.deepEqual(s.letters.map(l=>l.title),titles);assert.ok(s.letters.every(l=>l.world.every(Number.isFinite)&&!l.mapVisible));assert.ok(!titles.some(t=>s.journal.join(' ').includes(t)));const owner=s.owner;
 for(let i=0;i<5;i++){const id='letter-'+i,l=s.letters[i];await openLetter(id);assert.equal(await panel.getByText('Dear QA letter visitor,',{exact:true}).count(),1);assert.equal(await panel.getByText(l.text,{exact:true}).count(),1);assert.equal(await panel.getByText('Saved in your discovery journal. You also found a small field guide tucked beside the note.',{exact:true}).count(),1);await click('Fold the note and continue');s=await state();assert.equal(s.wallet,35);assert.equal(s.guides,i+1);assert.equal(s.discoveries[id].name,titles[i]);assert.equal(s.discoveries[id].regionId,regions[i]);assert.equal(s.discoveries[id].zone,i);assert.equal(s.claims['discovery.'+id+'.reward'].ownerId,owner);assert.ok(s.journal.join(' ').includes(titles[i]));}
 const discovered=s.discoveries;assert.deepEqual(s.save.worldDiscoveries,discovered);await restart(await state());s=await state();assert.equal(s.owner,owner);assert.equal(s.wallet,35);assert.equal(s.guides,5);assert.deepEqual(s.discoveries,discovered);
 for(let i=0;i<5;i++){await openLetter('letter-'+i);assert.equal(await panel.getByText('Saved in your discovery journal. You also found a small field guide tucked beside the note.',{exact:true}).count(),0);await click('Fold the note and continue');assert.equal((await state()).guides,5)}
 assert.equal(errors.length,0);console.log('PASS all five original letters physically targeted, exact texts/guide credits, hidden before discovery, cold reload and no duplicate reward');
}finally{if(browser)await browser.close()}
