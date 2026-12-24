import assert from 'node:assert/strict';
import {MINI_WILLOW_MEAL,MINI_MEAL_DINING_SECONDS,miniatureMealDiningRoute,miniatureChairObject} from '../dollhouse-world-layout.js';
import {MINI_CHAIR_CELLS} from '../dollhouse-build-state.js';
import {createDollhouse,createResident,buyDollhouseGroceries,setDollhouseChairPlacement,prepareDollhouseMealAtTable,readDollhouse,DOLLHOUSE_IDS} from '../dollhouse-state.js';
const owner='player.dining',profile={name:'Ari',appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Curious']};
const h=buyDollhouseGroceries(createResident(createDollhouse(owner),profile),DOLLHOUSE_IDS.lot),id=h.residents[0].id;
assert.ok(MINI_MEAL_DINING_SECONDS>1);
for(const c of MINI_CHAIR_CELLS)for(let rotation=0;rotation<4;rotation++){
 const p={cellId:c.id,rotation},chair=miniatureChairObject(p),route=miniatureMealDiningRoute(p);
 assert.deepEqual(route[0],MINI_WILLOW_MEAL.approach);assert.deepEqual(route[1],{x:-6,z:-4});assert.deepEqual(route.at(-1),chair.approach);
 assert.equal(chair.seat.yaw,rotation*Math.PI/2);
 for(let i=1;i<route.length;i++)for(let j=0;j<=20;j++){
  const a=route[i-1],b=route[i],x=a.x+(b.x-a.x)*j/20,z=a.z+(b.z-a.z)*j/20;
  assert.ok(Math.hypot(x-chair.seat.x,z-chair.seat.z)>.65,'carry route crosses dining seat');
 }
 const placed=rotation===0&&c===MINI_CHAIR_CELLS[0]?h:setDollhouseChairPlacement(h,p),served=prepareDollhouseMealAtTable(placed,id,DOLLHOUSE_IDS.lot);
 assert.equal(served.minute,placed.minute+30);assert.equal(served.pantries[0].portions,placed.pantries[0].portions-1);assert.deepEqual(served.build,placed.build);assert.deepEqual(readDollhouse(served,owner),served);
}
assert.equal(miniatureMealDiningRoute({cellId:'invalid',rotation:0}),null);
console.log('PASS eight movable chair dining configurations, clear carry routes, same one-portion 30-minute owner-scoped meal transaction');
