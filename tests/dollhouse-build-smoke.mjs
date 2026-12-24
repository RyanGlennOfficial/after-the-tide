import assert from 'node:assert/strict';
import {MINI_CHAIR_CELLS,defaultDollhouseBuild,validateChairPlacement,chairPlacementTransform,readDollhouseBuild,placeDollhouseChair,undoDollhouseChair} from '../dollhouse-build-state.js';
import {miniatureChairObject,miniatureChairRoute} from '../dollhouse-world-layout.js';
import {DOLLHOUSE_VERSION,createDollhouse,createResident,readDollhouse,setDollhouseChairPlacement,undoDollhouseChairPlacement,DOLLHOUSE_IDS} from '../dollhouse-state.js';
const owner='player.builder',profile={name:'Ari',appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Creative']},s=createResident(createDollhouse(owner),profile);
assert.equal(DOLLHOUSE_VERSION,15);assert.deepEqual(s.build,defaultDollhouseBuild());
for(const c of MINI_CHAIR_CELLS)for(let rotation=0;rotation<4;rotation++){
 const p={cellId:c.id,rotation},t=chairPlacementTransform(p),chair=miniatureChairObject(p),route=miniatureChairRoute(DOLLHOUSE_IDS.park,p);
 assert.ok(t);assert.equal(t.yaw,rotation*Math.PI/2);assert.deepEqual(chair.approach,{x:c.approachX,z:c.approachZ});assert.equal(chair.seat.yaw,t.yaw);
 assert.ok(route.some(v=>v.id==='dollhouse.route.cottage-door'));assert.deepEqual(route.at(-1),chair.approach);
 // Chair's square .64m footprint and each approach stay inside east-side
 // authored floor sockets, clear of the central corridor, bed, basin, toilet,
 // desk and front wall. The exact transform is never trusted from save input.
 assert.ok(t.x-.34>-5.0&&t.x+.34<-3.4&&t.z-.34>-5.07&&t.z+.34<-1.8);assert.ok(t.approach.x<-5&&t.approach.x>-5.4);
}
for(const p of [{cellId:'door',rotation:0},{cellId:MINI_CHAIR_CELLS[0].id,rotation:4},{cellId:MINI_CHAIR_CELLS[1].id,rotation:-1},{cellId:MINI_CHAIR_CELLS[1].id,rotation:1.5},null])assert.equal(validateChairPlacement(p),null);
const candidate={cellId:MINI_CHAIR_CELLS[1].id,rotation:1};assert.equal(placeDollhouseChair(s.build,s.build.placement),null);
const placed=setDollhouseChairPlacement(s,candidate);assert.deepEqual(placed.build.placement,candidate);assert.deepEqual(placed.build.previous,s.build.placement);assert.deepEqual(s.build,defaultDollhouseBuild());assert.equal(placed.credits,s.credits);assert.equal(placed.minute,s.minute);assert.deepEqual(placed.residents,s.residents);assert.deepEqual(readDollhouse(placed,owner),placed);
const reverted=undoDollhouseChairPlacement(placed);assert.deepEqual(reverted.build,s.build);assert.equal(undoDollhouseChairPlacement(reverted),null);assert.equal(undoDollhouseChair(s.build),null);
const {build,...legacy}=placed;legacy.version=11;const migrated=readDollhouse(legacy,owner);assert.deepEqual(migrated.build,defaultDollhouseBuild());assert.deepEqual(migrated.residents,placed.residents);
assert.equal(readDollhouse({...placed,build:{...placed.build,placement:{...candidate,cellId:'outside'}}},owner),null);assert.equal(readDollhouseBuild({...placed.build,previous:candidate}),null);assert.equal(readDollhouse(placed,'player.foreign'),null);
console.log('PASS bounded build cells, rotation-dependent chair seat/approach, durable owner state, one-level undo, v11 migration and no resident/clock/currency changes');
