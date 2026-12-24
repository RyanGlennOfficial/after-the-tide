import assert from 'node:assert/strict';
import {promenadeLocation,promenadeConnectorCenter,districtAcousticIndex,promenadeIndoorFraction} from '../district-navigation.js';
const zones=[
{id:'wildlands',a:0,b:196,w:52,y:0,theme:'zoo'},
{id:'great-aviary',a:220,b:344,w:49,y:0,theme:'aviary'},
{id:'world-ocean',a:374,b:552,w:56,y:-8,theme:'water'},
{id:'hidden-kingdom',a:584,b:712,w:46,y:-16,theme:'cave'},
{id:'celestial-observatory',a:792,b:854,w:29,y:25,theme:'night'}
];
function legacy(Z){for(let i=0;i<zones.length;i++){let v=zones[i];if(Z>=v.a&&Z<=v.b)return {i,y:v.y};if(i<4&&Z>v.b&&Z<zones[i+1].a){let t=(Z-v.b)/(zones[i+1].a-v.b);return {i:t<.5?i:i+1,y:v.y+(zones[i+1].y-v.y)*t}}}return null}
function legacyIndoor(Z,index){let indoor=[0,.14,.72,.82,0],inside=indoor[index];for(let i=0;i<4;i++)if(Z>zones[i].b&&Z<zones[i+1].a){let q=(Z-zones[i].b)/(zones[i+1].a-zones[i].b);inside=indoor[i]+(indoor[i+1]-indoor[i])*q;break}return inside}
for(let Z=-43;Z<=890;Z+=.25){assert.deepEqual(promenadeLocation(zones,Z),legacy(Z));const i=legacy(Z)?.i??0;assert.ok(Object.is(promenadeIndoorFraction(zones,Z,i),legacyIndoor(Z,i)));}
for(let i=0;i<4;i++){const a=zones[i],b=zones[i+1],Z=(a.b+b.a)/2;assert.equal(promenadeConnectorCenter(zones,Z),(a.w+b.w)/2-5.5);}
assert.deepEqual(zones.map(districtAcousticIndex),[0,1,2,3,4]);
const expanded=[...zones,{id:'future-garden',a:874,b:944,w:31,y:15,theme:'garden'}];
assert.deepEqual(promenadeLocation(expanded,864),{i:5,y:20});
assert.deepEqual(promenadeLocation(expanded,900),{i:5,y:15});
assert.equal(promenadeConnectorCenter(expanded,864),24.5);
assert.equal(promenadeIndoorFraction(expanded,900,5),0);
assert.equal(districtAcousticIndex(expanded[5]),0);
assert.equal(promenadeLocation(expanded,945),null);
assert.equal(promenadeLocation(expanded,NaN),null);
console.log('PASS exact 3,733 Classic sampled positions and lighting; sixth-district connector, slope and unknown-theme safety');

const {districtArrivalSpurPoints}=await import('../district-navigation.js');
const observatory={id:'celestial-observatory',a:772,b:854,w:29,y:25};
assert.deepEqual(districtArrivalSpurPoints(observatory,1),[[23.5,772.6],[18,778],[11,784],[0,789]]);
assert.deepEqual(districtArrivalSpurPoints({...observatory,a:1250},-1),[[-23.5,1250.6],[-18,1256],[-11,1262],[0,1267]]);
assert.deepEqual(districtArrivalSpurPoints({id:'future-last',a:874,w:31},1),[]);
assert.deepEqual(districtArrivalSpurPoints(observatory,0),[]);
console.log('Observatory arrival spur stays with authored district when another district is appended or it is relocated');
