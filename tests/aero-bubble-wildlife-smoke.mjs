import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroWildlifeBubble,sampleWildlifeBubble} from '../aero-bubble-wildlife.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const lowCost of [false,true])for(const species of ['fish','jelly','penguin']){
 const root=createAeroWildlifeBubble(THREE,{species,lowCost}),feature=root.wildlifeBubble;
 assert.equal(root.userData.fictional,true);assert.ok(feature.shell.material.transparent);assert.equal(feature.shell.material.depthWrite,false);
 const initial=feature.actor.position.clone();feature.tick(.2);assert.ok(feature.actor.position.distanceTo(initial)>0.001);
 let inCount=0,outCount=0,meshCount=0;const phases=new Set();root.traverse(o=>{if(o.isMesh)meshCount++});assert.ok(meshCount<=15);
 for(let j=0;j<120;j++){feature.tick(.1);root.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(root);assert.ok(bounds.min.x>-1.2&&bounds.max.x<1.2&&bounds.min.z>-1.2&&bounds.max.z<1.2&&bounds.min.y>-.6&&bounds.max.y<.6);phases.add(feature.approach);assert.equal(feature.approach==='Crossing',feature.inside);if(feature.inside)inCount++;else outCount++}
 assert.ok(inCount>0&&outCount>inCount);assert.deepEqual([...phases].sort(),['Approaching','Circling','Crossing','Departing']);
 const time=feature.time,position=feature.actor.position.clone(),status=feature.approach;feature.tick(1,{visible:false});feature.tick(1,{reducedMotion:true});assert.equal(feature.time,time);assert.equal(feature.approach,status);assert.ok(feature.actor.position.distanceTo(position)<1e-9);feature.reset();assert.equal(feature.time,0);assert.ok(feature.actor.position.distanceTo(initial)<1e-9);
}
assert.throws(()=>createAeroWildlifeBubble(THREE,{species:'penguin',compatibleSpecies:['fish']}));assert.throws(()=>sampleWildlifeBubble(NaN));assert.throws(()=>sampleWildlifeBubble(1,{species:'unregistered'}));
const paths=['fish','penguin','jelly'].map(species=>sampleWildlifeBubble(2.4,{species}).position);assert.equal(new Set(paths.map(JSON.stringify)).size,3);assert.throws(()=>sampleWildlifeBubble(1,{radius:10}));
console.log('PASS authored compatible fictional fish, jelly and penguin lanes, bounded passing/approach, low-cost, reduced motion and reset');
