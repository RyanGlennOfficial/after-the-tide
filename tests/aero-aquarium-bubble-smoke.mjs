import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroDemoGarden} from '../aero-demo-garden.js';
import {AERO_AQUARIUM_BUBBLE_ID} from '../aero-aquarium-bubble.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const lowCost of [false,true]){
 const g=createAeroDemoGarden(THREE,{lowCost}),a=g.aeroAquarium;
 assert.equal(a.id,AERO_AQUARIUM_BUBBLE_ID);assert.ok(a.root.userData.fictional);assert.equal(a.shell.material.transparent,true);
 assert.equal(a.fish.length,lowCost?2:3);assert.equal(a.active,false);assert.equal(a.ring.material.emissiveIntensity,.04);assert.equal(a.currentSwitch.material.emissiveIntensity,.04);
 const previous=a.fish[0].f.position.clone();a.tick(.25);assert.ok(a.fish[0].f.position.distanceTo(previous)>.01);
 for(let i=0;i<150;i++){a.tick(.25);a.root.updateMatrixWorld(true);for(const {f} of a.fish){const p=f.position.clone();const box=new THREE.Box3().setFromObject(f);for (const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])assert.ok(new THREE.Vector3(x,y,z).distanceTo(a.root.position)<.43,'fish outside transparent shell');const direction=new THREE.Vector3(1,0,0).applyQuaternion(f.quaternion);assert.ok(Math.abs(direction.dot(new THREE.Vector3(p.x,0,p.z)))<.001);}}
 const beforeTurn=a.fish[0].f.quaternion.clone(),beforePosition=a.fish[0].f.position.clone();assert.ok(a.toggleCurrent());assert.equal(a.current,-1);assert.equal(a.ring.material.emissiveIntensity,.42);assert.equal(a.currentSwitch.material.emissiveIntensity,.42);assert.equal(a.currentSwitch.material.emissive.getHex(),0x8754e0);assert.ok(a.fish[0].f.position.distanceTo(beforePosition)<1e-9);assert.ok(Math.abs(a.fish[0].f.quaternion.dot(beforeTurn))<1e-6);
 const reversed=a.time;a.tick(.25);assert.ok(a.time<reversed);for(const {f} of a.fish){const d=new THREE.Vector3(1,0,0).applyQuaternion(f.quaternion);assert.ok(Math.abs(d.dot(new THREE.Vector3(f.position.x,0,f.position.z)))<.001);}
 const time=a.time;a.tick(.25,{reducedMotion:true});assert.equal(a.time,time);assert.equal(a.fish[0].tail.rotation.y,0);a.tick(.25,{visible:false});assert.equal(a.time,time);assert.equal(a.current,1);assert.equal(a.ring.material.emissiveIntensity,.04);
 const fns=[];const schedule=(f,ms)=>{assert.equal(ms,4500);fns.push(f)};assert.ok(a.observe({schedule}));assert.equal(a.observe(),false);assert.equal(a.toggleCurrent(),false);assert.equal(a.ring.material.emissiveIntensity,.75);a.tick(.25,{visible:false});assert.ok(!a.active);assert.ok(a.observe({schedule}));fns[0]();assert.ok(a.active);fns[1]();assert.ok(!a.active);
 let meshes=0;g.traverse(o=>{if(o.isMesh)meshes++});assert.ok(meshes<=100);console.log('mesh count',meshes);
}
console.log('PASS bounded aquarium fish orientation, shell, observation, reduced motion, exit and stale timer');
