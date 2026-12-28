import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroKiosk,AERO_KIOSK_ID,AERO_KIOSK_SAVER_DELAY,AERO_KIOSK_SLEEP_DELAY} from '../aero-kiosk.js';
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
 k.activate();assert.equal(k.mode,'desktop');assert.equal(k.app.visible,false);assert.ok(k.desktop.visible);assert.ok(k.idleArmed);
 for(let i=0;i<AERO_KIOSK_SAVER_DELAY*4;i++)k.tick(.25);
 assert.equal(k.mode,'screensaver');assert.ok(k.app.visible&&!k.desktop.visible&&!k.feed.visible);
 const drift=fish.position.clone(),clock=k.time;k.tick(.25);assert.notDeepEqual(fish.position.toArray(),drift.toArray());
 const held=k.time,idle=k.idleTime;k.tick(.25,{reducedMotion:true});assert.equal(k.time,held);assert.equal(k.idleTime,idle);assert.ok(held>clock);
 for(let i=0;i<AERO_KIOSK_SLEEP_DELAY*4;i++)k.tick(.25);
 assert.equal(k.mode,'sleep');assert.ok(!k.app.visible&&!k.feed.visible&&!k.desktop.visible);
 const asleep=k.time;k.tick(.25);assert.equal(k.time,asleep);
 assert.match(k.activate(),/awake/);assert.equal(k.mode,'desktop');assert.ok(!k.idleArmed&&k.desktop.visible&&!k.feed.visible);
 k.activate();k.activate();k.activate();
 for(let i=0;i<AERO_KIOSK_SAVER_DELAY*4;i++)k.tick(.25);
 assert.equal(k.mode,'screensaver');assert.equal(k.saverKind,'bubble');assert.equal(k.bubbleVisible,true);assert.ok(!k.app.visible&&!k.feed.visible);
 const beforeBubble=k.bubblePositions.map(p=>p.toArray());assert.equal(k.bubbleCount,lowCost?4:6);assert.ok(k.screen.material.isShaderMaterial);
 k.tick(.25);assert.notDeepEqual(k.bubblePositions.map(p=>p.toArray()),beforeBubble);
 const holdBubble=k.bubblePositions.map(p=>p.toArray());k.tick(.25,{reducedMotion:true});assert.deepEqual(k.bubblePositions.map(p=>p.toArray()),holdBubble);
 for(const pos of k.bubblePositions.slice(0,k.bubbleCount)){assert.ok(Math.abs(pos.x)+pos.z<.34);assert.ok(Math.abs(pos.y)+pos.z<.24)}
 for(let i=0;i<AERO_KIOSK_SLEEP_DELAY*4;i++)k.tick(.25);assert.equal(k.mode,'sleep');assert.equal(k.bubbleVisible,false);
 k.activate();assert.equal(k.mode,'desktop');assert.ok(!k.feed.visible&&!k.bubbleVisible);assert.equal(k.nextSaver,'ocean');
 k.activate();k.activate();k.activate();k.tick(.25,{visible:false});assert.equal(k.mode,'desktop');assert.equal(k.idleArmed,false);
 k.activate();k.tick(.25,{visible:false});assert.equal(k.mode,'desktop');assert.equal(k.time,0);
 model.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(model);assert.ok(bounds.max.y<1.3&&bounds.max.x<.5&&bounds.min.x>-.5);
}
console.log('PASS AquaOS physical case, original simulated aquarium open/feed/close/reset, reduced motion and local bounds');
