import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroDewdropOrb,isAeroDewdropCourt,AERO_DEWDROP_ID} from '../aero-dewdrop-orb.js';
const THREE=createRequire(import.meta.url)('three');
const rest={kind:'court',name:'Ocean Rest Court',style:'aquatic'};
assert.ok(isAeroDewdropCourt({id:'world-ocean'},rest));assert.ok(!isAeroDewdropCourt({id:'wildlands'},rest));assert.ok(!isAeroDewdropCourt({id:'world-ocean'},{...rest,name:'Other'}));
for(const lowCost of [false,true]){
 const root=createAeroDewdropOrb(THREE,{lowCost}),s=root.dewdrop;
 assert.equal(root.name,AERO_DEWDROP_ID);assert.equal(root.userData.fictional,true);assert.equal(s.drops.count,lowCost?8:15);
 root.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(root);assert.ok(bounds.min.x>=-1.7&&bounds.max.x<=1.7&&bounds.min.z>=-1.7&&bounds.max.z<=1.7&&bounds.min.y>=0&&bounds.max.y<2.4);
 const matrix=new THREE.Matrix4(),pos=new THREE.Vector3();
 for(let i=0;i<s.drops.count;i++){s.drops.getMatrixAt(i,matrix);pos.setFromMatrixPosition(matrix);assert.ok(Math.abs(pos.distanceTo(s.orb.position)-.665)<1e-5)}
 assert.ok(s.orb.material.isShaderMaterial);s.tick(.1,{minute:720});assert.equal(s.day,1);s.tick(.1,{minute:1320});assert.equal(s.day,0);
 assert.equal(s.prism,false);assert.ok(s.togglePrism());assert.equal(s.prism,true);assert.equal(s.orb.material.uniforms.prism.value,1);assert.equal(s.dropMat.color.getHex(),0xffd9ec);assert.equal(s.stem.material.emissive.getHex(),0xc04fa4);
 const scheduled=[];assert.ok(s.observe({schedule:(f)=>scheduled.push(f)}));assert.equal(s.glow,1);assert.ok(!s.observe());assert.equal(s.togglePrism(),false);assert.equal(s.prism,true);s.tick(.2,{reducedMotion:true});assert.equal(s.glow,1);s.tick(.2,{visible:false});assert.equal(s.active,false);assert.equal(s.glow,0);assert.equal(s.prism,false);assert.equal(s.orb.material.uniforms.prism.value,0);assert.equal(s.dropMat.color.getHex(),0xe0fcff);
 assert.ok(s.observe());scheduled[0]();assert.ok(s.active);for(let i=0;i<4;i++)s.tick(1);assert.equal(s.active,false);
}
console.log('PASS chrome orb has bounded surface drops, physical prism selector, day/night reflection palette, reduced motion, visit reset and original collider footprint');
