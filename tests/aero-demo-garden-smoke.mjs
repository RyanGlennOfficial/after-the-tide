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
 g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g);
 assert.ok(b.min.x>-1.7&&b.max.x<1.7&&b.min.z>-1.7&&b.max.z<1.7);
 assert.ok(b.min.y>=0&&b.max.y<2.4);
 let meshes=0;g.traverse(o=>{if(o.isMesh)meshes++});assert.ok(meshes<40);
}
console.log('PASS original globe and two modeled flowers fit existing planter collider; role identity and low-cost materials checked');
