import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroPublicBench} from '../aero-public-bench.js';
const THREE=createRequire(import.meta.url)('three');
for(const variant of ['willow','ocean']){
 const b=createAeroPublicBench(THREE,variant),bounds=new THREE.Box3().setFromObject(b);
 assert.equal(b.userData.aeroBenchVariant,variant);
 assert.ok(bounds.min.y>=-.005&&bounds.max.y<=1.29);
 assert.ok(bounds.min.x>=-1.16&&bounds.max.x<=1.16);
 assert.ok(bounds.min.z>=-.56&&bounds.max.z<=.56);
 assert.equal(b.children.filter(m=>m.name==='translucent backrest'&&m.material.transparent).length,2);
 assert.ok(b.children.length<=17);
 assert.equal(b.children.some(m=>m.name==='ocean back seam'),variant==='ocean');
}
assert.throws(()=>createAeroPublicBench(THREE,'unknown'),RangeError);
console.log('PASS two original translucent bench shells, footprint, pose height, materials and bounded mesh count');
