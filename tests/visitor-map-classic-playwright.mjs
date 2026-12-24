// Actual Classic map open/search/mark/clear and map-only future region draw.
// Test-only complimentary admission and render throttling, no production map geometry changes.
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
  window.mapTest={
    admit(){if(!admission)admission={name:'Map Test',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;jump(0)},
    state(){return {regionIds:visitorMapRegions().map(r=>r.id),legacyAliases:visitorMapRegions().map(r=>r.marker.legacyId),destination:destination&&{id:destination.id,name:destination.name,zone:destination.zone,pt:destination.pt,valid:valid(...destination.pt)},modal:modalKind,canvasHidden:mapCanvas?.hidden,projection:mapCanvas?.mapProjection,rigVisible:mapRig?.visible}},
    future(){const c=document.createElement('canvas');zones.push({id:'test-future-garden',name:'Future Garden',a:900,b:960,w:25,y:0});try{const test=visitorMapRegions().at(-1);drawParkMap(c,true,[0,8]);return {region:test,projection:c.mapProjection}}finally{zones.pop()}},
    downloadFutureBrochure(){
      const old=zones.length;zones.push({id:'test-brochure-future',name:'Far Future Garden',a:2000,b:2600,w:30,y:0});
      try{[...$('panel').querySelectorAll('button')].find(b=>b.textContent==='Download brochure PDF').click()}finally{zones.length=old}
    },
    futureClick(){
      // Test-only region with no geometry, routes or actionable entries. Use the
      // actual open map, detailed-map button and canvas DOM click event handler.
      // Keep this fixture synchronous and remove it before the simulation resumes.
      const id='test-map-only-edge',old=zones.length;zones.push({id,name:'Map-only Garden',a:860,b:890,w:25,y:0});
      function clickWorld(xx,zz){const f=mapCanvas.mapProjection,b=mapCanvas.getBoundingClientRect();if(!(b.width>0&&b.height>0))throw Error('Detailed map canvas is not displayed');mapCanvas.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:b.left+(f.ox+xx*f.sx)/f.w*b.width,clientY:b.top+(f.oy-zz*f.sz)/f.h*b.height}));return destination&&{id:destination.id,regionId:destination.regionId,pt:destination.pt}}
      try{closePanel();map();const buttons=[...$('panel').querySelectorAll('button')];buttons.find(b=>b.textContent==='Open / fold detailed map').click();buttons.find(b=>b.textContent==='Clear marker').click();
        const own=mapEntries.filter(e=>e.regionId===id).map(e=>({id:e.id,markable:e.markable})),blank=clickWorld(0,862),label=$('mapDestination').textContent,chosen=clickWorld(0,228),retained=clickWorld(0,875);
        return {own,blank,label,chosen,retained};
      }finally{closePanel();zones.length=old;map()}
    }
  };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:{width:1024,height:720},deviceScaleFactor:.5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html')return route.fulfill({contentType:'text/html',body:readFileSync(path,'utf8').replace('</script></body>',()=> '\n('+fixture.toString()+')()\n</script></body>')});return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
const state=()=>page.evaluate(()=>mapTest.state());
async function brochureDetails(download){assert.equal(download.suggestedFilename(),'ratlaw-visitor-map.pdf');const pdf=readFileSync(await download.path(),'latin1'),size=pdf.match(/\/Subtype \/Image \/Width (\d+) \/Height (\d+)/),matrix=pdf.match(/q ([\d.]+) 0 0 ([\d.]+) ([\d.]+) ([\d.]+) cm \/Map Do Q/);assert.ok(pdf.startsWith('%PDF-1.4')&&size&&matrix);const [imageW,imageH]=size.slice(1).map(Number),[w,h,x,y]=matrix.slice(1).map(Number);return {imageW,imageH,w,h,x,y}}
try{
 await page.goto(origin,{waitUntil:'commit',timeout:90000});
 await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.mapTest,{},{timeout:150000,polling:200});
 await page.evaluate(()=>document.getElementById('enter').click());await page.keyboard.press('Escape');await page.locator('#intro').waitFor({state:'hidden',timeout:40000});await page.evaluate(()=>mapTest.admit());
 await page.keyboard.press('m');await page.getByRole('heading',{name:'Sanctuary visitor map'}).waitFor({timeout:40000});
 let s=await state();assert.deepEqual(s.regionIds,['wildlands','great-aviary','world-ocean','hidden-kingdom','celestial-observatory']);assert.deepEqual(s.legacyAliases,['zone-0','zone-1','zone-2','zone-3','zone-4']);assert.equal(s.modal,'map');assert.equal(s.rigVisible,true);
 await page.getByRole('button',{name:'Open / fold detailed map',exact:true}).click();s=await state();assert.equal(s.canvasHidden,false);assert.equal(s.rigVisible,false);assert.equal(s.projection.w,1000);
 const view=()=>page.locator('.mapViewport').evaluate(v=>({width:v.clientWidth,height:v.clientHeight,scrollHeight:v.scrollHeight,scrollTop:v.scrollTop,canvasWidth:v.querySelector('canvas').getBoundingClientRect().width,mode:v.querySelector('canvas').mapLabelMode,panelWidth:document.getElementById('panel').getBoundingClientRect().width}));const wildView=await view();assert.ok(wildView.panelWidth>700&&wildView.canvasWidth>400&&wildView.scrollHeight>wildView.height,JSON.stringify(wildView));assert.equal(wildView.mode,'overview');await page.getByRole('combobox',{name:'Focus map on district'}).selectOption('celestial-observatory');const skyView=await view();assert.ok(skyView.scrollTop<wildView.scrollTop,JSON.stringify({wildView,skyView}));assert.equal((await state()).destination,null);await page.getByRole('combobox',{name:'Map labels'}).selectOption('attractions');assert.equal((await view()).mode,'attractions');await page.getByRole('region',{name:'Scrollable park map'}).focus();await page.keyboard.press('End');await page.waitForFunction(()=>{let v=document.querySelector('.mapViewport');return v.scrollTop>v.scrollHeight-v.clientHeight-10},{},{timeout:10000});await page.getByRole('combobox',{name:'Map labels'}).selectOption('overview');assert.equal((await view()).mode,'overview');if(process.env.RATLAW_MAP_SCREENSHOT)await page.screenshot({path:process.env.RATLAW_MAP_SCREENSHOT});console.log('PASS expanded map readable panel and scrollable canvas, district focus, local label switch, keyboard scroll without changing marker',JSON.stringify({wildView,skyView}));
 await page.getByRole('searchbox',{name:'Search park'}).fill('Great Aviary');await page.getByRole('button',{name:'The Great Aviary · The Great Aviary',exact:true}).click();s=await state();assert.equal(s.destination.id,'region:great-aviary');assert.equal(s.destination.zone,1);assert.equal(s.destination.valid,true);assert.ok((await page.locator('#mapDestination').textContent()).includes('Great Aviary'));
 await page.getByRole('button',{name:'Clear marker',exact:true}).click();assert.equal((await state()).destination,null);assert.equal(await page.locator('#mapDestination').textContent(),'No destination marked');
 const f=await page.evaluate(()=>mapTest.future());assert.equal(f.region.id,'test-future-garden');assert.equal(f.region.marker.markable,false);assert.ok(f.projection.maxZ>=960);assert.ok(f.projection.h<=4096);assert.deepEqual((await state()).regionIds,s.regionIds);
 const clicks=await page.evaluate(()=>mapTest.futureClick());assert.deepEqual(clicks.own,[{id:'region:test-map-only-edge',markable:false}]);assert.equal(clicks.blank,null,JSON.stringify(clicks));assert.equal(clicks.label,'No destination marked');assert.equal(clicks.chosen.id,'region:great-aviary',JSON.stringify(clicks));assert.deepEqual(clicks.retained,clicks.chosen);console.log('PASS actual detailed-map canvas DOM clicks reject map-only region, select real Classic region, retain previous marker on refused click',JSON.stringify(clicks));
 const [classicDownload]=await Promise.all([page.waitForEvent('download',{timeout:40000}),page.getByRole('button',{name:'Download brochure PDF',exact:true}).click()]);const classicPdf=await brochureDetails(classicDownload);if(classicPdf.imageW===1000&&classicPdf.imageH===1930)assert.deepEqual([classicPdf.w,classicPdf.h,classicPdf.x,classicPdf.y],[308,595,143,80]);else assert.ok(Math.abs(classicPdf.w/classicPdf.h-classicPdf.imageW/classicPdf.imageH)<0.001);
 const [futureDownload]=await Promise.all([page.waitForEvent('download',{timeout:40000}),page.evaluate(()=>mapTest.downloadFutureBrochure())]);const futurePdf=await brochureDetails(futureDownload);assert.ok(futurePdf.imageH>classicPdf.imageH);assert.ok(futurePdf.w<=308&&futurePdf.h<=595);assert.ok(Math.abs(futurePdf.w/futurePdf.h-futurePdf.imageW/futurePdf.imageH)<0.00001,JSON.stringify(futurePdf));assert.ok(Math.abs(futurePdf.x+futurePdf.w/2-297)<0.001);assert.ok(Math.abs(futurePdf.y+futurePdf.h/2-377.5)<0.001);console.log('PASS actual brochure PDF downloads retain Classic placement and future map image aspect',JSON.stringify({classicPdf,futurePdf}));
 await page.getByRole('button',{name:'Fold map · M',exact:true}).click();assert.notEqual((await state()).modal,'map');assert.equal(errors.length,0);console.log('PASS actual Classic map open, detailed canvas, search, stable-ID destination, clear and fold; future map-only region drawn in a temporary fixture');
}finally{await browser.close()}
