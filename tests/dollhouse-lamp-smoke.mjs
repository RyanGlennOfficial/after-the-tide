import assert from 'node:assert/strict';
import {MINI_LAMP_CELLS,MINI_LAMP_COST,defaultLamp,validateLampPlacement,lampPlacementTransform} from '../dollhouse-build-state.js';
import {DOLLHOUSE_VERSION,createDollhouse,createResident,readDollhouse,setDollhouseChairPlacement,setDollhouseLampPlacement,undoDollhouseLampPlacement,toggleDollhouseLampLight} from '../dollhouse-state.js';
const o='player.lamp',profile={name:'Ari',appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Creative']};
const initial=createResident(createDollhouse(o),profile),s=setDollhouseChairPlacement(initial,{cellId:'dollhouse.lot.home.chair-window',rotation:2});
assert.equal(DOLLHOUSE_VERSION,15);assert.deepEqual(s.build.lamp,defaultLamp());assert.equal(toggleDollhouseLampLight(s),null);
for(const c of MINI_LAMP_CELLS)for(let r=0;r<4;r++){
 const t=lampPlacementTransform({cellId:c.id,rotation:r});assert.equal(t.yaw,r*Math.PI/2);
 // All lamp transforms are tabletop sockets; rotation keeps .25m envelope
 // inside the authored table, above floor paths and other functional objects.
 assert.ok(t.y>.70&&t.x-.25>=-4.85&&t.x+.25<=-3.75&&t.z-.25>=-6.15&&t.z+.25<=-5.05);
}
const east={cellId:MINI_LAMP_CELLS[1].id,rotation:1},west={cellId:MINI_LAMP_CELLS[0].id,rotation:3};
assert.equal(validateLampPlacement({cellId:'dollhouse.lot.home.door',rotation:0}),null);assert.equal(setDollhouseLampPlacement(s,{...east,rotation:5}),null);assert.equal(setDollhouseLampPlacement({...s,credits:MINI_LAMP_COST-1},east),null);
let p=setDollhouseLampPlacement(s,east);assert.equal(p.credits,s.credits-MINI_LAMP_COST);assert.equal(p.build.lamp.lit,false);assert.equal(p.build.lamp.previous,null);assert.deepEqual(p.build.placement,s.build.placement);assert.deepEqual(p.build.previous,s.build.previous);assert.equal(undoDollhouseLampPlacement(p),null);assert.equal(setDollhouseLampPlacement(p,east),null);
p=toggleDollhouseLampLight(p);assert.equal(p.build.lamp.lit,true);
const moved=setDollhouseLampPlacement(p,west);assert.equal(moved.credits,p.credits);assert.equal(moved.build.lamp.lit,true);assert.deepEqual(moved.build.lamp.previous,east);assert.deepEqual(undoDollhouseLampPlacement(moved).build,p.build);assert.equal(undoDollhouseLampPlacement(undoDollhouseLampPlacement(moved)),null);
assert.deepEqual(readDollhouse(moved,o),moved);assert.equal(readDollhouse(moved,'player.foreign'),null);assert.deepEqual(moved.residents,s.residents);assert.equal(moved.minute,s.minute);
const {lamp,...priorBuild}=s.build;const migrated=readDollhouse({...s,version:12,build:priorBuild},o);assert.deepEqual(migrated.build,s.build);assert.equal(migrated.credits,s.credits);
assert.equal(readDollhouse({...s,build:priorBuild},o),null);assert.equal(readDollhouse({...s,build:{...s.build,lamp:{...s.build.lamp,lit:true}}},o),null);
console.log('PASS schema13 preserves chair transform/undo, authored lamp sockets, unique purchase, free move, independent undo and durable light, no clock/resident effects');
