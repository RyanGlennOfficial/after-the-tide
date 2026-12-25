import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {AERO_DEMO_GARDEN_ID,isAeroDemoGarden,createAeroDemoGarden} from '../aero-demo-garden.js';
const require=createRequire(import.meta.url),THREE=require('three');
const rest={kind:'court',style:'planted',name:'Willow Garden'};
assert.ok(isAeroDemoGarden({id:'wildlands'},rest));
assert.ok(!isAeroDemoGarden({id:'future'},rest));
assert.ok(!isAeroDemoGarden({id:'wildlands'},{...rest,name:'Other court'}));
for(const lowCost of [false,true]){
 const g=createAeroDemoGarden(THREE,{lowCost});
 assert.equal(g.name,AERO_DEMO_GARDEN_ID);
 assert.equal(g.userData.featureId,AERO_DEMO_GARDEN_ID);
 assert.ok(g.getObjectByName('sunflower east'));assert.ok(g.getObjectByName('sunflower west'));
 const globe=g.getObjectByName('glass globe');assert.ok(globe.material.transparent);assert.equal(globe.material.depthWrite,false);
 g.updateMatrixWorld(true);const b=new THREE.Box3();for(const child of g.children)if(child!==g.aeroFish.group)b.union(new THREE.Box3().setFromObject(child));
 assert.ok(b.min.x>-1.7&&b.max.x<1.7&&b.min.z>-1.7&&b.max.z<1.7);
 assert.ok(b.min.y>=0&&b.max.y<2.4);
 let meshes=0;g.traverse(o=>{if(o.isMesh)meshes++});assert.ok(meshes<=100);
 const school=g.aeroFish;assert.equal(school.group.userData.fictional,true);assert.equal(school.group.children.length,lowCost?2:3);
 const first=school.group.children[0],before=first.position.clone();school.tick(.15);assert.ok(first.position.distanceTo(before)>.01);
 const time=school.time;school.tick(.2,{visible:false});assert.equal(school.time,time);school.tick(.2,{reducedMotion:true});assert.equal(school.time,time);assert.equal(first.getObjectByName('swimming tail').rotation.y,0);
 for(let k=0;k<100;k++){school.tick(.2);g.updateMatrixWorld(true);const air=new THREE.Box3().setFromObject(school.group);assert.ok(air.min.y>3.3&&air.max.y<4.2);assert.ok(air.min.x>-1.7&&air.max.x<1.7&&air.min.z>-1.7&&air.max.z<1.7);}
 const station=g.aeroBubbles;assert.ok(station.button&&station.cloud);assert.equal(station.cloud.visible,false);
 assert.equal(station.release(),true);assert.ok(station.cloud.children.filter(o=>o.visible).length>=5);assert.equal(station.release(),false);
 for(let k=0;k<10;k++)station.tick(.1);assert.ok(station.active);assert.ok(station.cloud.children.some(o=>o.visible&&o.position.y>1.64));
 for(let k=0;k<30;k++)station.tick(.1);assert.equal(station.active,false);assert.equal(station.cloud.visible,false);
 assert.equal(station.release(),true);for(let k=0;k<10;k++)station.tick(.1,{reducedMotion:true});assert.ok(station.cloud.children.every(o=>!o.visible||o.position.y<2.03));station.stop();assert.equal(station.active,false);
 const scheduled=[];const schedule=(fn,ms)=>scheduled.push({fn,ms});assert.equal(station.release({schedule}),true);assert.equal(scheduled[0].ms,4500);station.stop();assert.equal(station.release({schedule}),true);scheduled[0].fn();assert.equal(station.active,true);scheduled[1].fn();assert.equal(station.active,false);assert.equal(station.cloud.visible,false);
}
console.log('PASS original globe and two modeled flowers fit existing planter collider; role identity and low-cost materials checked');
