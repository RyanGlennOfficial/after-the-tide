import assert from 'node:assert/strict';
import {resolveRemotePlayerDistrict as resolve} from '../shared-player-district.js';
const classic=['wildlands','great-aviary','world-ocean','hidden-kingdom','celestial-observatory'].map((id,i)=>({id,a:i*100,b:i*100+80,w:30}));
const future=[...classic,{id:'future-garden',a:500,b:580,w:35}];
const packet={zone:4,x:0,z:420};
assert.deepEqual(resolve(packet,classic),{zone:4,regionId:'celestial-observatory'});
assert.deepEqual(resolve({...packet,z:390},classic),{zone:4,regionId:'celestial-observatory'});
assert.equal(resolve({...packet,zone:5},classic),null); // no clamping
assert.equal(resolve({...packet,zone:4,regionId:'future-garden'},classic),null);
assert.deepEqual(resolve({zone:5,regionId:'future-garden',x:0,z:540},future),{zone:5,regionId:'future-garden'});
assert.deepEqual(resolve({zone:5,x:0,z:540},future),{zone:5,regionId:'future-garden'});
const reordered=[...classic.slice(0,2),future[5],...classic.slice(2)];
assert.deepEqual(resolve({zone:5,regionId:'future-garden',x:0,z:540},reordered),{zone:2,regionId:'future-garden'});
for(const invalid of [{...packet,regionId:'unknown'},{...packet,zone:-1},{...packet,zone:4.2},{...packet,regionId:null},{...packet,x:999},{...packet,z:-999},{...packet,zone:1,regionId:'world-ocean'}])assert.equal(resolve(invalid,future),null);
// Real Classic footprints and the appended fixture: z225 belongs to Aviary,
// not Wildlands; z880 belongs to the sixth garden, not Observatory. The
// connector tolerance must not make those geographically contradictory.
const authored=[
  {id:'wildlands',a:0,b:196,w:52},{id:'great-aviary',a:220,b:344,w:49},
  {id:'world-ocean',a:374,b:552,w:56},{id:'hidden-kingdom',a:584,b:712,w:46},
  {id:'celestial-observatory',a:792,b:854,w:29},{id:'test-shared-garden',a:880,b:930,w:24}
];
for(const claim of [{zone:0,regionId:'wildlands',x:0,z:225},{zone:4,regionId:'celestial-observatory',x:0,z:880}]) {
  assert.equal(resolve(claim,authored),null);
  const {regionId,...legacy}=claim;assert.equal(resolve(legacy,authored),null,'legacy claims cannot contradict an actual different district either');
}
assert.deepEqual(resolve({zone:0,x:0,z:208},authored),{zone:0,regionId:'wildlands'},'unclaimed connector remains tolerated');
assert.deepEqual(resolve({zone:1,regionId:'great-aviary',x:0,z:208},authored),{zone:1,regionId:'great-aviary'},'other legitimate connector half remains tolerated');
assert.deepEqual(resolve({zone:0,x:0,z:-18},authored),{zone:0,regionId:'wildlands'},'Classic forecourt retained');
assert.deepEqual(resolve({zone:1,x:-68,z:225},authored),{zone:1,regionId:'great-aviary'},'real return trail beside Aviary retained');
assert.deepEqual(resolve({zone:0,x:-68,z:208},authored),{zone:0,regionId:'wildlands'},'real return trail in connector retained');
assert.deepEqual(resolve({zone:4,x:-20,z:857},authored),{zone:4,regionId:'celestial-observatory'},'Observatory return trail entry retained');
assert.deepEqual(resolve({zone:5,x:0,z:880},authored),{zone:5,regionId:'test-shared-garden'});
const reversed=authored.slice().reverse();
assert.equal(resolve({zone:0,regionId:'wildlands',x:0,z:225},reversed),null);
assert.deepEqual(resolve({zone:1,regionId:'great-aviary',x:0,z:225},reversed),{zone:4,regionId:'great-aviary'});
const touching=[{id:'a',a:0,b:50,w:20},{id:'b',a:50,b:100,w:20}];
assert.deepEqual(resolve({zone:1,x:0,z:50},touching),{zone:1,regionId:'b'},'touching actual footprints do not create an order-dependent rejection');
console.log('remote player district: Classic legacy, six regions, reordered identity and invalid geometry rejection passed');
