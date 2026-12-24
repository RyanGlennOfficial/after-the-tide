// Actual physical cafe menu and personal food lifecycle. Positions and simulation
// time are staged; no external feeds, production map changes or user save access.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 const actualRender=renderVisit;renderVisit=()=>camera.updateMatrixWorld();let shop=null;
 window.shopTest={
  stage(open=true){if(!admission)admission={name:'Cafe fixture',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();devSimulationClock.setRate(0);keys.clear();
   shop=amenities.find(o=>o.kind==='shop'&&o.name==='The Willow Café');if(!shop)throw Error('Missing Willow Cafe');const p=destinationPoint(shop);if(!p)throw Error('No physical cafe counter approach');zone=shop.zone;x=p[0];z=p[1];yaw=Math.atan2(shop.x-x,shop.z-z);pitch=0;third=0;cameraUpdate();if(!serviceReach(shop))throw Error('Cafe approach is outside service reach');if(open)action(shop);return this.get();},
  moveAway(){zone=1;x=0;z=zones[1].a+8;return this.get();},
  biteStart(){simulationTime=performance.now()-5000;bite();return this.get();},
  tick(ms){simulationTime+=ms;physicalTick(simulationTime);cameraUpdate();return this.get();},
  get(){return {wallet,bag:bag.coffee||0,food:food?{...food}:null,biteStart,simTime:simulationTime,zone,point:[x,z],shop:shop?.name??null,reach:shop?serviceReach(shop):null,model:foodModel?.prop?.children.length??0,worldModel:foodWorld?.children.length??0,notice:$('toast').textContent};},
  render(){cameraUpdate();actualRender();}
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
async function boot(){await page.goto(origin,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.shopTest,{},{timeout:150000,polling:200});await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});}
const menu=()=>page.getByRole('button',{name:/Fresh coffee · \$4\.00/});
const state=()=>page.evaluate(()=>shopTest.get());
async function sip(expected){const start=await page.evaluate(()=>shopTest.biteStart());assert.equal(start.biteStart,start.simTime,'Food action must start on the same simulation clock as physicalTick');const partial=await page.evaluate(()=>shopTest.tick(400));assert.equal(partial.food.bites,expected-1);const done=await page.evaluate(()=>shopTest.tick(500));assert.equal(done.biteStart,0);if(expected<3){assert.equal(done.food.bites,expected);assert.ok(done.model>0&&done.worldModel>0);}else assert.equal(done.food,null);return done;}
try{
 await boot();const initial=await page.evaluate(()=>shopTest.stage());assert.equal(initial.shop,'The Willow Café');assert.equal(initial.reach,true);assert.equal(initial.bag,0);
 await page.evaluate(()=>shopTest.moveAway());await menu().click();let s=await state();assert.equal(s.reach,false);assert.equal(s.wallet,initial.wallet);assert.equal(s.bag,0);assert.match(s.notice,/Return to the shop counter/);console.log('PASS stale cafe menu from different district cannot charge wallet or stock');
 await page.evaluate(()=>shopTest.stage());await menu().click();s=await state();assert.equal(s.wallet,initial.wallet-4);assert.equal(s.bag,1);await page.getByRole('button',{name:'Take in hand: Fresh coffee'}).click();s=await state();assert.deepEqual(s.food,{id:'coffee',bites:0});assert.ok(s.model>0&&s.worldModel>0);
 s=await sip(1);assert.equal(s.bag,1);const partial=s;await boot();await page.evaluate(()=>shopTest.stage(false));s=await state();assert.equal(s.wallet,partial.wallet);assert.equal(s.bag,1);assert.deepEqual(s.food,{id:'coffee',bites:1});assert.ok(s.model>0&&s.worldModel>0);console.log('PASS paid cafe purchase, physical held food, simulation-timed sip and partial reload');
 s=await sip(2);assert.equal(s.bag,1);s=await sip(3);assert.equal(s.bag,0);assert.equal(s.wallet,initial.wallet-4);await page.evaluate(()=>shopTest.render());await boot();s=await state();assert.equal(s.bag,0);assert.equal(s.food,null);assert.equal(s.wallet,initial.wallet-4);assert.equal(errors.length,0);console.log('PASS exactly three physical sips consume one purchased item, wallet remains exact after reload');
}finally{await browser.close()}
