import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroMascot,AERO_MASCOT_ID} from '../aero-mascot.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const lowCost of [false,true]){
 const root=createAeroMascot(THREE,{lowCost}),g=root.guide;
 assert.equal(g.id,AERO_MASCOT_ID);assert.equal(root.userData.fictional,true);
 assert.equal(g.active,false);assert.equal(g.arm.rotation.z,0);
 const timers=[];const schedule=(fn,ms)=>timers.push({fn,ms});
 assert.equal(g.greet({schedule}),true);assert.equal(g.greet({schedule}),false);assert.equal(timers[0].ms,5000);
 const start=g.arm.rotation.z;g.tick(.2);assert.notEqual(g.arm.rotation.z,start);
 g.tick(.2,{reducedMotion:true});assert.equal(g.arm.rotation.z,1.35);
 g.tick(.1,{visible:false});assert.equal(g.active,false);assert.equal(g.arm.rotation.z,0);
 assert.equal(g.greet({schedule,reducedMotion:true}),true);timers[0].fn();assert.equal(g.active,true);timers[1].fn();assert.equal(g.active,false);
 assert.equal(g.greet(),true);for(let i=0;i<20;i++)g.tick(.2);assert.equal(g.active,false);
 root.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(root);assert.ok(box.max.y<.95);assert.ok(box.min.y>=0);
}
console.log('PASS original guide physical bounds, visual wave, reduced motion and stale timer/exit reset');
