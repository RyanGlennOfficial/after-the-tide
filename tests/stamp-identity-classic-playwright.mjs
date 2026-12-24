// Actual Classic runtime boot and legacy stamp collection.
// Test-only adapter opens the real stamp panel without changing world geometry;
// external feeds are blocked, no public multiplayer or remote provider claim.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 window.stampTest={
  stamps(){return amenities.filter(a=>a.kind==='stamp').map(a=>({id:a.id,key:a.stampKey,zone:a.zone}))},
  quests(){return people.filter(o=>o.job?.type==='stamp').map(o=>[o.name,o.job.targetId])},
  journal(){return journalPages().find(p=>p[0]==='Discovery trail')[1]},
  open(){stampPanel(amenities.find(a=>a.id==='stamp-0-0'))},
  snapshot(){return {wallet,done:!!completed['stamp-0-0'],claim:rewardClaims['stamp.stamp-0-0.reward']?.id??null}}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});
 await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.stampTest,{},{timeout:150000,polling:200});
 const data=await page.evaluate(()=>({stamps:stampTest.stamps(),quests:stampTest.quests(),journal:stampTest.journal(),before:stampTest.snapshot()}));
 assert.deepEqual(data.stamps.map(a=>a.id),['stamp-0-0','stamp-0-1','stamp-0-2','stamp-1-0','stamp-1-1','stamp-1-2','stamp-2-0','stamp-2-1','stamp-2-2','stamp-2-3','stamp-3-0','stamp-3-1','stamp-3-2','stamp-4-0']);
 assert.equal(new Set(data.stamps.map(a=>a.key)).size,14);
 assert.deepEqual(data.quests,[['Hugo','stamp-0-2'],['Owen','stamp-1-2'],['Pearl','stamp-2-3'],['Clara','stamp-4-0']]);
 assert.equal(data.journal[0],'Stamps collected: 0 / 14');
 console.log('PASS real Classic boot: exact 14 saved stamp IDs, four historical quest targets and journal total');
 await page.evaluate(()=>stampTest.open());
 await page.getByText('Collect stamp · earn $2',{exact:true}).evaluate(button=>button.click());
 const collected=await page.evaluate(()=>({journal:stampTest.journal(),state:stampTest.snapshot()}));
 assert.equal(collected.state.wallet,data.before.wallet+2);
 assert.equal(collected.state.done,true);
 assert.equal(collected.state.claim,'stamp.stamp-0-0.reward');
 assert.equal(collected.journal[0],'Stamps collected: 1 / 14');
 await page.evaluate(()=>stampTest.open());
 assert.equal(await page.getByText('Already collected.',{exact:true}).count(),1);
 assert.equal(await page.getByText('Collect stamp · earn $2',{exact:true}).count(),0);
 assert.deepEqual(await page.evaluate(()=>stampTest.snapshot()),collected.state);
 console.log('PASS actual Classic stamp panel payout and no duplicate collection');
 assert.equal(errors.length,0);
}finally{await browser.close()}
