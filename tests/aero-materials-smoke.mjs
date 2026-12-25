import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {AERO_SURFACES,createAeroMaterial} from '../aero-materials.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const kind of AERO_SURFACES){
 const m=createAeroMaterial(THREE,kind),l=createAeroMaterial(THREE,kind,{lowCost:true});
 assert.ok(m.isMeshStandardMaterial&&l.isMeshStandardMaterial);
 assert.equal(m.color.getHex(),l.color.getHex());
 assert.ok(l.roughness>=m.roughness);
 assert.equal(m.transparent,kind==='acrylic');
 assert.equal(m.depthWrite,kind!=='acrylic');
 assert.equal(m.map,null);
 assert.notEqual(m,l);
 m.dispose();l.dispose();
}
for(const invalid of ['toString','__proto__','unknown'])assert.throws(()=>createAeroMaterial(THREE,invalid),RangeError);
console.log('PASS original Aero water, ceramic, enamel and metal surfaces; opt-in acrylic and low-cost fallback parameters');
