import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),origin='http://ratlaw.test/';
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
try{
 for(const portrait of [false,true]){
  const context=await browser.newContext({viewport:portrait?{width:390,height:844}:{width:960,height:700},hasTouch:portrait,isMobile:portrait,deviceScaleFactor:.5});
  const page=await context.newPage(),errors=[],graphics=[],cdn=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async route=>{
   const url=route.request().url();
   if(!url.startsWith(origin)){if(/three@0\.170\.0|three\.module|CSS3DRenderer|Reflector\.js/.test(url))cdn.push(url);return route.abort()}
   const path=resolve(root,new URL(url).pathname.slice(1)||'index.html');
   if(!path.startsWith(root.endsWith(sep)?root:root+sep))return route.abort();
   if(/three\.module|CSS3DRenderer|Reflector\.js/.test(url))graphics.push(path);
   return route.fulfill({path});
  });
  await page.goto(origin,{waitUntil:'commit',timeout:90000});
  await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready',{},{timeout:150000,polling:200});
  assert.equal(cdn.length,0);assert.equal(errors.length,0,errors.join('\n'));
  for(const f of ['three.module.min.js','CSS3DRenderer.js','Reflector.js'])assert.ok(graphics.some(x=>x.endsWith(f)),f);
  const enter=page.locator('#enter');assert.ok(await enter.isEnabled());if(portrait)await enter.tap();else await enter.click();
  await page.keyboard.press('Escape');
  await page.waitForFunction(()=>document.getElementById('intro').hidden,{},{timeout:90000});
  const entry=await page.evaluate(()=>({zone:document.getElementById('zone').textContent,bag:document.getElementById('inventory').textContent,boot:window.RatlawBoot.status().state}));
  assert.match(entry.zone,/Wildlands/);assert.match(entry.bag,/\$35/);assert.equal(entry.boot,'ready');
  assert.equal(errors.length,0,errors.join('\n'));console.log('PASS '+(portrait?'portrait touch':'desktop mouse')+' original unmodified HTML, all three graphics modules from same origin, actual entry '+JSON.stringify(entry));
  if(process.env.RATLAW_QA_OUT)await page.screenshot({path:resolve(process.env.RATLAW_QA_OUT,portrait?'portrait.png':'desktop.png')});
  await context.close();
 }
}finally{await browser.close()}
