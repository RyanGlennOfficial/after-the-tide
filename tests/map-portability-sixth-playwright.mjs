// Test-only appended district in the real Classic runtime. No production map replacement.
// The fixture installs a plain geometry district AFTER Classic initialization and uses
// real movement input/simulation, real collision/routing, and the actual quest/dialogue UI.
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
 const id='future-test-garden',questId='social-future-test-garden-discovery',stampId='stamp-future-test-garden';
 const oldDistrictCount=zones.length,oldDuckCount=worldSecrets.filter(o=>o.id.startsWith('duck-')).length;
 function place(xx,zz,heading=0){if(!valid(xx,zz))throw Error('Invalid fixture placement '+xx+','+zz);x=xx;z=zz;yaw=heading;pitch=0;zone=position(z,x).i;pxLast=x;pzLast=z;footX=x;footZ=z;bodyYaw=yaw;skyState(zone);cameraUpdate();}
 function focus(o){let p=pointOf(o), candidates=[[0,-2],[0,2],[-2,0],[2,0],[-1.8,-1.8],[1.8,1.8]];for(let [dx,dz] of candidates){let xx=p.x+dx,zz=p.z+dz;if(!valid(xx,zz))continue;place(xx,zz,Math.atan2(-dx,-dz));let a=interactionTarget();if(a===o)return {kind:a.kind,name:a.name};}return {kind:null,name:interactionTarget()?.name??null}}
 function originalDigest(){return {zones:zones.slice(0,oldDistrictCount).map(v=>[v.id,v.a,v.b,v.w,v.y]),people:people.filter(o=>o.zone<oldDistrictCount).map(o=>[o.identityId,o.job?.id??null]),ducks:worldSecrets.filter(o=>o.id.startsWith('duck-')).map(o=>o.id),parking:[[0,-37],[0,-24],[0,-4],[-4,8],[0,8],[-68,300],[-18,852]].map(([xx,zz])=>[xx,zz,valid(xx,zz),position(zz,xx)])}}
 window.sixthTest={
  install(){
   if(zones.length!==oldDistrictCount)throw Error('Fixture already installed');
   if(!admission)admission={name:'Portability test visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;closePanel();
   const before=originalDigest(),i=zones.length,v={id,a:874,b:944,w:31,y:15,theme:'garden',name:'Fixture Garden',budget:1,population:{routines:true,schedule:true,groundskeeper:{name:'Sage',seed:1850},socialQuests:[{type:'stamp',id:'discovery',name:'Ivy',seed:1852}]}};
   zones.push(v);worldGraph.registerRegion({id:v.id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:v.y}});
   const p=new THREE.Group();scene.add(p);groups.push(p);courtPlans[i]=[{center:910,name:'Fixture court'}];
   rectangle(p,mats.grass,0,v.y,(v.a+v.b)/2,2*v.w,v.b-v.a);
   rectangle(p,mats.path,0,v.y+.025,(v.a+v.b)/2,10,v.b-v.a);
   rampPathBetween(p,[0,854],[0,v.a],10);
   worldGraph.registerLink({id:'fixture.prom.'+id,from:'celestial-observatory',to:id,kind:'ramp-path',accessibility:'unverified',points:[[0,854,25],[0,v.a,15]]});
   box(p,mats.rock[1],0,v.y+.65,886,12,1.3,1.5);collide(i,0,886,12,1.5);
   let g=group(p,7,v.y,920,Math.PI);box(g,mats.wood,0,.6,0,.25,1.2,.25);sign(g,0,1.65,0,0,'Fixture stamp','Discovery trail',2.2,.65);
   amenities.push({kind:'stamp',zone:i,x:7,z:920,name:'Fixture stamp',id:stampId,fact:'Test-only authored stamp'});
   buildSocialQuests([i]);buildLivingWorld([i]);restoreQuests();
   let after=originalDigest();
   let added=people.filter(o=>o.zone===i).map(o=>({name:o.name,id:o.identityId,job:o.job?.id??null,role:o.role,point:[o.g.position.x,o.g.position.z]}));
   return {before,after,oldDuckCount,added,graph:worldGraph.validate(),route:worldGraph.shortestRoute('wildlands',id),venues:activityTargets.snapshot().targets.filter(t=>t.regionId===id),futureBounds:[valid(0,880),valid(0,886),valid(0,941),valid(0,943),valid(40,895)]}
  },
  begin(){
   if(!admission)admission={name:'Portability test visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;closePanel();keys.clear();third=0;let xx=[0,-1,1,-2,2,-3,3,-4,4].find(xx=>{for(let zz=851.8;zz<881;zz+=.2)if(!valid(xx,zz))return false;return true});if(xx===undefined)throw Error('No continuous path across fixture connector');place(xx,851.8);return {x,z,zone,position:position(z,x)};
  },
  state(){return {x,z,zone,ground:position(z,x).y,valid:valid(x,z),wallet,quest:!!questStates[questId],ready:questStates[questId]?questReady(questStates[questId]):false,complete:!!completed[questId],stamp:!!completed[stampId],claims:Object.keys(rewardClaims).filter(k=>k.includes(id)),light:Number.isFinite(hemi.intensity)&&Number.isFinite(scene.fog.density),visible:groups[5]?.visible,route:routeTo(5,[0,881],[0,892]),persistent:JSON.parse(localStorage.getItem('after-the-tide-life-v1')||'null')?.data?.completed??null}},
  step(n=20){for(let j=0;j<n;j++){simulationTime+=50;simulationWorldStep(simulationTime,.05)}return {x,z,zone,ground:position(z,x).y}},
  focusQuest(){return focus(people.find(o=>o.job?.id===questId))},
  focusStamp(){return focus(amenities.find(o=>o.id===stampId))},
  render(){actualRender()},
  replay(){return {again:finishQuest(questId),wallet,claims:Object.keys(rewardClaims).filter(k=>k.includes(id))}}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const wait=()=>page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.sixthTest,{},{timeout:150000,polling:200});
const click=name=>page.getByRole('button',{name,exact:true}).click({timeout:45000});
const enter=async()=>{await page.locator('#enter').click({timeout:90000});await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000})};
const state=()=>page.evaluate(()=>sixthTest.state());
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});await wait();await enter();console.log('PASS actual Classic game entry');
 let f=await page.evaluate(()=>sixthTest.install());console.log('fixture installed',JSON.stringify(f.added),JSON.stringify(f.futureBounds),JSON.stringify(f.venues.map(v=>v.venueId)));
 assert.deepEqual(f.before,f.after);assert.ok(f.graph.valid,JSON.stringify(f.graph));assert.ok(f.route);assert.deepEqual(f.futureBounds,[true,false,true,false,false]);
 assert.equal(f.oldDuckCount,5);assert.deepEqual(f.added.map(o=>o.id),['npc.future-test-garden.1852.ivy','npc.future-test-garden.1850.sage']);assert.equal(f.added[0].job,'social-future-test-garden-discovery');assert.equal(f.venues.length,2);assert.ok(f.venues.every(v=>v.anchorId==='anchor.venue.'+v.venueId));
 console.log('PASS sixth district retains exact Classic geometry descriptors, actor/job identities, hidden ducks and parking/return checks; actual graph and new routines registered');
 const initial=await page.evaluate(()=>sixthTest.begin());console.log('start',initial);
 await page.keyboard.down('w');for(let i=0;i<18;i++){let s=await page.evaluate(()=>sixthTest.step(10));if(s.z>885)break}await page.keyboard.up('w');
 let s=await state();console.log('walk result',JSON.stringify(s));
 assert.equal(s.zone,5);assert.ok(s.z>874&&s.z<886);assert.ok(s.z>884);assert.equal(s.ground,15);assert.ok(s.valid&&s.light&&s.visible);assert.ok(s.route.length>1,JSON.stringify(s.route));assert.ok(s.route.some(p=>Math.abs(p[0])>6.3));
 await page.evaluate(()=>sixthTest.render());console.log('PASS held W traverses Classic→future district and stops at physical collider; real route detours around it; rendering and environment finite');
 const initialWallet=s.wallet;
 assert.equal((await page.evaluate(()=>sixthTest.focusQuest())).name,'Ivy');await page.keyboard.press('e');await click('I’d be happy to help');assert.equal((await state()).quest,true);
 assert.equal((await page.evaluate(()=>sixthTest.focusStamp())).name,'Fixture stamp');await page.keyboard.press('e');await click('Collect stamp · earn $2');
 s=await state();assert.equal(s.stamp,true);assert.equal(s.ready,true);assert.equal(s.wallet,initialWallet+2);
 assert.equal((await page.evaluate(()=>sixthTest.focusQuest())).name,'Ivy');await page.keyboard.press('e');await click('I found what you needed');
 s=await state();assert.equal(s.quest,false);assert.equal(s.complete,true);assert.equal(s.wallet,initialWallet+10);assert.equal(s.claims.length,2);assert.equal((await page.evaluate(()=>sixthTest.replay())).again,false);
 console.log('PASS actual new-district E/UI acceptance, stamp, reward and duplicate-reward rejection');
 await page.reload({waitUntil:'commit',timeout:90000});await wait();await enter();await page.evaluate(()=>sixthTest.install());s=await state();assert.equal(s.complete,true);assert.equal(s.stamp,true);assert.equal(s.wallet,initialWallet+10);assert.equal(s.claims.length,2);assert.equal((await page.evaluate(()=>sixthTest.replay())).again,false);assert.equal(errors.length,0);
 console.log('PASS reload preserves new-district quest, stamp, exact wallet and stable claims');
}finally{await browser.close()}
