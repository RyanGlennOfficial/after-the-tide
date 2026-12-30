import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createTransitNetwork,createTransitBubble,createTransitLanding,TRANSIT_ID,findAviaryTransitPair,AVIARY_TRANSIT_CORRIDORS,describeTransitDeparture} from '../aero-bubble-transit.js';
const THREE=createRequire(import.meta.url)('three');
const stops=[{id:'a',label:'Canopy',zone:1,dock:[0,1,0],accessibleExit:[0,0,1]},{id:'b',label:'Ocean',zone:1,dock:[10,1,0],accessibleExit:[10,0,1]}];
const routes=[{id:'ab',from:'a',to:'b',seconds:10,waypoints:[[0,1,0],[5,2,0],[10,1,0]]},{id:'ba',from:'b',to:'a',seconds:10,waypoints:[[10,1,0],[5,2,0],[0,1,0]]}];
let arrivalClear=true;
const check=(p,z,kind)=>z===1&&p[1]>=0&&(kind!=='exit'||p[0]!==10||arrivalClear);
const n=createTransitNetwork({stops,routes,validatePoint:check});
assert.deepEqual(n.departures('a'),[{id:'ab',to:'Ocean',seconds:10}]);
assert.deepEqual(describeTransitDeparture(n,'a'),{stop:'Canopy',route:'ab',destination:'Ocean',seconds:10,title:'Canopy',subtitle:'To Ocean · 10s'});
assert.equal(describeTransitDeparture(n,'missing'),null);
assert.equal(describeTransitDeparture(n,'b').destination,'Canopy');
assert.equal(n.board('ab',{zone:1,position:[10,0,1]}).ok,false);assert.equal(n.board('ab',{zone:2,position:[0,0,1]}).ok,false);
assert.equal(n.board('ab',{zone:1,position:[0,0,1]}).ok,true);assert.equal(n.board('ab',{zone:1,position:[0,0,1]}).ok,false);
assert.equal(n.dismount().ok,false);
for(let i=0;i<50;i++)n.tick(.1);
assert.ok(n.active.position[0]>4.9&&n.active.position[0]<5.1);
assert.ok(n.active.position[1]>1.9);
assert.equal(n.cancel().stop,'a');assert.equal(n.active,null);
assert.equal(n.board('ab',{zone:1,position:[0,0,1]}).ok,true);
for(let i=0;i<101;i++)n.tick(.1);
assert.equal(n.active.phase,'arrived');arrivalClear=false;assert.equal(n.dismount().ok,false);arrivalClear=true;
assert.deepEqual(n.dismount(),{ok:true,stop:'b',position:[10,0,1],zone:1});assert.equal(n.active,null);
assert.equal(n.board('ba',{zone:1,position:[10,0,1]}).ok,true);n.tick(1.7);assert.equal(n.active.elapsed,1.7);n.tick(NaN);n.tick(-1);assert.equal(n.active.elapsed,1.7);n.tick(20);assert.equal(n.active.phase,'arrived');assert.equal(n.active.elapsed,10);assert.equal(n.reset().stop,'b');
assert.throws(()=>createTransitNetwork({stops,routes,validatePoint:(p,z,k)=>k!=='route'||p[0]<4||p[0]>6}),/Obstructed/);
assert.throws(()=>createTransitNetwork({stops,routes:[{...routes[0],waypoints:[[2,1,0],[10,1,0]]}],validatePoint:check}),/Invalid authored/);
for(const lowCost of [false,true]){const root=createTransitBubble(THREE,{lowCost});assert.equal(root.name,TRANSIT_ID);assert.ok(root.children.length<=7);assert.equal(root.getObjectByName("bubble-window-trim").children.length,2);assert.ok(root.children[0].material.transparent&&!root.children[0].material.depthWrite);}
console.log('PASS authored transit route validation, near-stop boarding, timed interpolation, safe arrival, cancellation and bounded original bubble mesh');

const planned=findAviaryTransitPair({groundY:()=>0,validatePoint:(p,z,kind)=>z===1&&p[2]>260,validateStop:s=>s.dock[2]>260});
assert.equal(planned.stops[0].dock[2],270);
assert.equal(planned.routes.length,2);
assert.equal(findAviaryTransitPair({groundY:()=>0,validatePoint:()=>false,validateStop:()=>true}),null);
assert.throws(()=>findAviaryTransitPair({}),/Actual terrain/);
assert.ok(AVIARY_TRANSIT_CORRIDORS.every(Object.isFrozen));
console.log('PASS fixed Aviary corridor selection, reject blocked candidates and fail closed');

for(const stop of planned.stops){const mesh=createTransitLanding(THREE,stop);assert.equal(mesh.name,stop.id);assert.equal(mesh.children.length,7);const bounds=new THREE.Box3().setFromObject(mesh);assert.ok(bounds.min.x>=-1.5&&bounds.max.x<=1.5&&bounds.min.z>=-1.5&&bounds.max.z<=1.5);assert.ok(bounds.max.y<1.3);}
console.log('PASS compact physical landing mesh within validated footprint');
