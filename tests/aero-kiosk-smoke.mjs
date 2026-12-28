import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroKiosk,AERO_KIOSK_ID} from '../aero-kiosk.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const lowCost of [false,true]){
 const model=createAeroKiosk(THREE,{lowCost}),k=model.aquaOS;
 assert.equal(k.id,AERO_KIOSK_ID);assert.equal(model.userData.fictionalAquarium,true);
 assert.ok(model.getObjectByName('translucent case').material.transparent);
 assert.equal(k.mode,'desktop');assert.equal(k.app.visible,false);assert.ok(k.desktop.visible);
 const restY=k.key.position.y;assert.equal(k.keycaps.count,24);assert.ok(k.mouse.material.transparent);assert.ok(k.inputBase);
 k.activate();assert.equal(k.mode,'aquarium');assert.equal(k.app.visible,true);assert.equal(k.desktop.visible,false);assert.ok(k.key.position.y<restY);k.tick(.25);assert.equal(k.key.position.y,restY);
 const fish=k.app.children.find(o=>o.name==='simulated fish 0'),p=fish.position.clone();
 k.tick(.25);assert.notDeepEqual(fish.position.toArray(),p.toArray());
 const t=k.time;k.tick(.25,{reducedMotion:true});assert.equal(k.time,t);
 k.activate();assert.equal(k.mode,'feeding');assert.ok(k.feed.visible);
 for(let i=0;i<12;i++)k.tick(.25);assert.equal(k.feed.visible,false);
 k.activate();assert.equal(k.mode,'desktop');assert.equal(k.app.visible,false);assert.ok(k.desktop.visible);
 k.activate();k.tick(.25,{visible:false});assert.equal(k.mode,'desktop');assert.equal(k.time,0);
 model.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(model);assert.ok(bounds.max.y<1.3&&bounds.max.x<.5&&bounds.min.x>-.5);
}
console.log('PASS AquaOS physical case, original simulated aquarium open/feed/close/reset, reduced motion and local bounds');
