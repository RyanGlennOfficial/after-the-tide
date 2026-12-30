// A small WebGL harness for actual production geometry and art. The separate
// arrival and garden tests exercise the live game's controls, inventory and route.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://ratlaw.test/',out=process.env.RATLAW_QA_OUT||resolve(root,'qa-evidence/aero-earth-quality');mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:520,height:520}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.route('**/*',route=>{const url=route.request().url();if(!url.startsWith(origin))return route.abort();const rel=url.slice(origin.length);if(!rel)return route.fulfill({contentType:'text/html',body:'<!doctype html><title>Earth quality render</title>'});const dir=rel.startsWith('three/')?three:root,path=resolve(dir,rel.replace(/^three\//,''));if(!path.startsWith(dir))return route.abort();return route.fulfill({path})});
 await page.goto(origin);
 await page.evaluate(async()=>{const THREE=await import('/three/build/three.module.js'),{createAeroEarthGlobe}=await import('/aero-earth-globe.js'),{createLivingEarth}=await import('/aero-living-earth.js');const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(480,480);document.body.append(renderer.domElement);window.globeQA={THREE,renderer,entrance:createAeroEarthGlobe(THREE),living:createLivingEarth(THREE)};});
 const render=async (kind,high,topic)=>{
  const result=await page.evaluate(({kind,high,topic})=>{const {THREE,renderer,entrance,living}=window.globeQA;const obj=kind==='entrance'?entrance:living,state=kind==='entrance'?obj.earthGlobe:obj.livingEarth;state.setHighDetail(high);if(kind==='living'){state.reset();for(let i=0;i<=topic;i++)state.observe();}
   const scene=new THREE.Scene();scene.background=new THREE.Color(0xa9dff1);scene.add(obj,new THREE.HemisphereLight(0xffffff,0x456d65,2));const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(3,6,8);scene.add(sun);const view=new THREE.PerspectiveCamera(37,1,.01,30);if(kind==='entrance'){view.position.set(0,0,9);view.lookAt(0,0,0)}else{view.position.set(3.6,2.7,1.5);view.lookAt(0,2.04,0)}renderer.render(scene,view);return {image:renderer.domElement.toDataURL('image/png'),triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,high:state.highDetail};
  },{kind,high,topic});const label=kind+'-'+topic+'-'+(high?'high':'economy');writeFileSync(resolve(out,label+'.png'),Buffer.from(result.image.split(',')[1],'base64'));return {label,triangles:result.triangles,calls:result.calls,high:result.high};
 };
 const rows=[];for(const [kind,topic] of [['entrance',-1],['living',-1],['living',0],['living',1],['living',2]]){const high=await render(kind,true,topic),low=await render(kind,false,topic);assert.ok(low.triangles<high.triangles);assert.equal(low.calls,high.calls);assert.equal(low.high,false);rows.push(high,low)}
 assert.equal(errors.length,0);writeFileSync(resolve(out,'trace.json'),JSON.stringify(rows,null,2));console.log('PASS actual production WebGL globe renders, fewer triangles with unchanged draw calls',rows);
}finally{await browser.close()}
