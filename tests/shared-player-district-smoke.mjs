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
console.log('remote player district: Classic legacy, six regions, reordered identity and invalid geometry rejection passed');
