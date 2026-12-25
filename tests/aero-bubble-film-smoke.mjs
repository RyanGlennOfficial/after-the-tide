import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroBubbleMaterial} from '../aero-bubble-material.js';
import {createAeroDemoGarden} from '../aero-demo-garden.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const lowCost of [false,true]){
 const film=createAeroBubbleMaterial(THREE,{lowCost});const mat=film.material;
 assert.equal(mat.transparent,true);assert.equal(mat.depthWrite,false);
 assert.ok(lowCost?mat.isMeshStandardMaterial:mat.isShaderMaterial);
 film.advance(.2);assert.equal(film.phase,lowCost?0:.2);film.advance(.2,{reducedMotion:true});assert.equal(film.phase,lowCost?0:.2);film.reset();assert.equal(film.phase,0);
 if(!lowCost)assert.equal(mat.uniforms.filmPhase.value,0);
 const root=createAeroDemoGarden(THREE,{lowCost}),bubble=root.aeroBubbles;
 assert.ok(bubble.cloud.children.every(m=>m.material===bubble.film.material));
 assert.equal(bubble.release(),true);bubble.tick(.2);assert.equal(bubble.film.phase,lowCost?0:.2);bubble.tick(.2,{reducedMotion:true});assert.equal(bubble.film.phase,lowCost?0:.2);bubble.stop();assert.equal(bubble.film.phase,0);
 assert.ok(root.getObjectByName('glass globe').material.isMeshStandardMaterial);
}
console.log('PASS lightweight original soap film, shared bounded material, static low-cost fallback, reduced-motion freeze and reset');
