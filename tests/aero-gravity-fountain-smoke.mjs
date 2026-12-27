import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createGravityFountain,gravityWaterPoint,GRAVITY_MARKER,GRAVITY_FOUNTAIN_ID} from '../aero-gravity-fountain.js';
const THREE=createRequire(import.meta.url)('three');
for(let ray=0;ray<6;ray++){
 for(let n=0;n<=100;n++){const [x,y,z]=gravityWaterPoint(n/100,ray);assert.ok(Math.hypot(x,z)<1.32&&y>=.74&&y<=2.3)}
 assert.ok(gravityWaterPoint(.25,ray)[1]>gravityWaterPoint(.05,ray)[1]);assert.ok(gravityWaterPoint(.75,ray)[1]<gravityWaterPoint(.5,ray)[1]);assert.deepEqual(gravityWaterPoint(0,ray),gravityWaterPoint(1,ray));
}
for(const lowCost of [true,false]){const root=createGravityFountain(THREE,{lowCost}),s=root.gravityFountain;assert.equal(s.id,GRAVITY_FOUNTAIN_ID);assert.deepEqual(s.marker.position.toArray(),[GRAVITY_MARKER.x,GRAVITY_MARKER.y,GRAVITY_MARKER.z]);assert.equal(s.active,false);assert.equal(s.drops.visible,false);assert.match(s.toggle(),/climbs/);assert.ok(s.active&&s.drops.visible);const before=new THREE.Matrix4();s.drops.getMatrixAt(0,before);s.tick(.1);const after=new THREE.Matrix4();s.drops.getMatrixAt(0,after);assert.notDeepEqual(before.elements,after.elements);const time=s.time;s.tick(100,{reducedMotion:true});assert.equal(s.time,time);s.tick(.1,{visible:false});assert.equal(s.time,0);assert.equal(s.active,false);assert.equal(s.drops.visible,false);s.toggle();assert.match(s.toggle(),/restored/)}
console.log('PASS gravity fountain bounded particle paths, physical toggle, reduced motion and district reset');
