// Real WebGL render of the production film: isolate the sunlight contribution
// by subtracting the exact same pose rendered at zero sunlight.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {dirname,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const origin='http://film.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.route('**/*',route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();if(url===origin)return route.fulfill({contentType:'text/html',body:'<!doctype html><title>Film render test</title>'});const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]);if(!path.startsWith(dir))return route.abort();return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
 await page.goto(origin);
 const result=await page.evaluate(async({cdn,origin})=>{
  const THREE=await import(cdn+'build/three.module.js'),{createAeroBubbleMaterial}=await import(origin+'aero-bubble-material.js');
  const renderer=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});renderer.setSize(192,192);renderer.setClearColor(0x121212,1);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,1,.1,20),film=createAeroBubbleMaterial(THREE);
  const sphere=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),film.material);scene.add(sphere);
  const target=new THREE.WebGLRenderTarget(192,192),warm=new THREE.Color(0xffe4b9);
  const capture=(angle,sun,intensity)=>{
   camera.position.set(4*Math.sin(angle),0,4*Math.cos(angle));camera.lookAt(0,0,0);camera.updateMatrixWorld();
   film.setLighting(new THREE.Vector3(...sun),warm,intensity);renderer.setRenderTarget(target);renderer.render(scene,camera);
   const pixels=new Uint8Array(192*192*4);renderer.readRenderTargetPixels(target,0,0,192,192,pixels);
   return pixels;
  };
  const measure=(angle,sun,intensity)=>{
   const dark=capture(angle,sun,0),lit=capture(angle,sun,intensity);let sum=0,xsum=0,peak=0,maxAlphaDifference=0;
   for(let y=40;y<152;y++)for(let x=32;x<160;x++){
    const i=(y*192+x)*4,d=Math.max(0,lit[i]+lit[i+1]+lit[i+2]-dark[i]-dark[i+1]-dark[i+2]);
    // Squared signal weights the compact reflected lens glint over the broad rim.
    sum+=d*d;xsum+=d*d*x;peak=Math.max(peak,d);maxAlphaDifference=Math.max(maxAlphaDifference,Math.abs(lit[i+3]-dark[i+3]));
   }
   return {centroid:xsum/sum,sum,peak,maxAlphaDifference,calls:renderer.info.render.calls};
  };
  const left=measure(0,[-.8,.1,.6],2.5),right=measure(0,[.8,.1,.6],2.5),turned=measure(.8,[.8,.1,.6],2.5),dim=measure(0,[.8,.1,.6],.3);
  const opposed=measure(0,[0,0,-1],2.5);
  const phase=film.phase;film.advance(.2,{reducedMotion:true});const frozen=film.phase===phase;
  target.dispose();sphere.geometry.dispose();film.material.dispose();renderer.dispose();
  return {left,right,turned,dim,opposed,frozen};
 },{cdn,origin});
 console.log(JSON.stringify(result));assert.deepEqual(errors,[]);
 assert.ok(result.left.centroid<80&&result.right.centroid>112,'opposite world sun directions move the visible glint');
 assert.ok(Math.abs(result.turned.centroid-result.right.centroid)>12,'viewpoint moves the reflected lens highlight');
 assert.ok(result.right.peak>result.dim.peak+15,'sunlight rather than night dominates visible shimmer');
 assert.ok(result.opposed.peak<result.right.peak,'backlighting does not produce a false front glint');
 assert.ok(Object.values(result).filter(v=>typeof v==='object').every(v=>v.calls===1),'one draw call per bubble');
 assert.ok(result.frozen);
 console.log('PASS production film WebGL sunlight/viewpoint reflection, bounded night/backlighting, reduced motion and draw count');
}finally{await browser.close()}
