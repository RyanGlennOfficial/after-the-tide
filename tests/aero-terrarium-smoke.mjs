import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroTerrarium,AERO_TERRARIUM_ID} from '../aero-terrarium.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const lowCost of [false,true]){
 const root=createAeroTerrarium(THREE,{lowCost}),t=root.terrarium;
 assert.equal(t.id,AERO_TERRARIUM_ID);assert.equal(t.plants.length,3);assert.equal(t.active,false);assert.equal(t.drops.every(x=>!x.visible),true);
 assert.equal(t.shell.material.transparent,true);assert.ok(t.shell.material.opacity<.35);
 const timers=[];const schedule=(fn,ms)=>timers.push({fn,ms});
 assert.equal(t.observe({schedule}),true);assert.equal(t.observe({schedule}),false);assert.equal(t.intensity,.85);assert.ok(t.drops.every(x=>x.visible));
 const before=t.orb.position.y;t.tick(.25);assert.notEqual(t.orb.position.y,before);
 for(const mesh of t.drops)assert.ok(mesh.position.length()<.38);
 t.tick(.25,{reducedMotion:true});assert.equal(t.orb.position.y,1.05);assert.ok(t.plants.every(p=>p.rotation.z===0));
 t.tick(.25,{visible:false});assert.equal(t.active,false);assert.equal(t.intensity,.06);assert.ok(t.drops.every(x=>!x.visible));
 assert.equal(t.observe({schedule,reducedMotion:true}),true);timers[0].fn();assert.equal(t.active,true);timers[1].fn();assert.equal(t.active,false);
 assert.equal(t.observe(),true);for(let i=0;i<20;i++)t.tick(.25);assert.equal(t.active,false);
 assert.equal(t.growth,0);assert.match(t.toggleLight(),/Grow light on/);assert.equal(t.lit,true);assert.equal(t.intensity,.48);for(let cycle=0;cycle<4;cycle++){assert.equal(t.observe(),true);assert.equal(t.observe(),false);assert.match(t.toggleLight(),/Wait/);for(let i=0;i<20;i++)t.tick(.25);assert.equal(t.growth,Math.min(3,cycle+1));}t.tick(.25,{visible:false});assert.equal(t.growth,0);assert.equal(t.lit,false);
 root.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(root);assert.ok(bounds.max.y<1.5);assert.ok(bounds.min.y>=0);
}
console.log('PASS original flora sphere bounds, observation, mist, motion reduction, exit and stale-timer reset');
