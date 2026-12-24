import assert from 'node:assert/strict';
import {MINI_EASEL_CELLS,MINI_EASEL_COST,defaultEasel,easelPlacementTransform,validateEaselPlacement} from '../dollhouse-build-state.js';
import {miniatureEaselObject,miniatureEaselRoute} from '../dollhouse-world-layout.js';
import {DOLLHOUSE_VERSION,createDollhouse,createResident,readDollhouse,arriveDollhouseResident,moveResident,setDollhouseEaselPlacement,undoDollhouseEaselPlacement,paintAtDollhouseEasel,setDollhouseLampPlacement,setDollhouseChairPlacement,startDollhousePottery,DOLLHOUSE_IDS,DOLLHOUSE_LOTS} from '../dollhouse-state.js';
const owner='player.easel',profile={name:'Ari',appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Creative']};
let h=createResident(createDollhouse(owner),profile),id=h.residents[0].id;
h=setDollhouseChairPlacement(h,{cellId:'dollhouse.lot.home.chair-window',rotation:2});
h=setDollhouseLampPlacement(h,{cellId:'dollhouse.lot.home.lamp-east',rotation:1});
assert.equal(DOLLHOUSE_VERSION,17);assert.deepEqual(h.build.easel,defaultEasel());
const {easel,...v13}=h.build;assert.deepEqual(readDollhouse({...h,version:13,build:v13},owner),h);
assert.equal(paintAtDollhouseEasel(h,id,DOLLHOUSE_IDS.lot),null);
const east={cellId:MINI_EASEL_CELLS[0].id,rotation:0},west={cellId:MINI_EASEL_CELLS[1].id,rotation:3};
for(const cell of MINI_EASEL_CELLS)for(let rotation=0;rotation<4;rotation++){
 const p={cellId:cell.id,rotation},e=miniatureEaselObject(p);assert.ok(e);assert.equal(e.yaw,rotation*Math.PI/2);assert.ok(e.approach.x<-7.1&&e.approach.z>-1.65);assert.ok(Math.hypot(e.x-e.approach.x,e.z-e.approach.z)>1);
 for(const from of [DOLLHOUSE_IDS.lot,DOLLHOUSE_IDS.park,DOLLHOUSE_LOTS[1].id,DOLLHOUSE_LOTS[2].id]){
  const route=miniatureEaselRoute(from,p);assert.ok(route.some(r=>r.id==='dollhouse.route.west'));assert.deepEqual(route.at(-1),e.approach);
  for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i];for(let j=0;j<=20;j++){const x=a.x+(b.x-a.x)*j/20,z=a.z+(b.z-a.z)*j/20;assert.ok(Math.hypot(x-e.x,z-e.z)>.7,'route crosses easel')}}
 }
}
assert.equal(validateEaselPlacement({cellId:'dollhouse.lot.home.chair-desk',rotation:0}),null);assert.equal(setDollhouseEaselPlacement({...h,credits:MINI_EASEL_COST-1},east),null);
const purchased=setDollhouseEaselPlacement(h,east);assert.equal(purchased.credits,h.credits-MINI_EASEL_COST);assert.deepEqual(purchased.build.lamp,h.build.lamp);assert.deepEqual(purchased.build.placement,h.build.placement);assert.equal(undoDollhouseEaselPlacement(purchased),null);
const moved=setDollhouseEaselPlacement(purchased,west);assert.equal(moved.credits,purchased.credits);assert.deepEqual(undoDollhouseEaselPlacement(moved),purchased);
const garden=arriveDollhouseResident(moved,id,DOLLHOUSE_IDS.lot,DOLLHOUSE_IDS.park),painted=paintAtDollhouseEasel(garden,id,DOLLHOUSE_IDS.park);assert.equal(painted.residents[0].location,DOLLHOUSE_IDS.lot);assert.deepEqual(painted.residents[0].needs,{...garden.residents[0].needs,energy:76,fun:100});assert.equal(painted.credits,garden.credits);assert.equal(painted.minute,garden.minute);assert.deepEqual(painted.build,garden.build);assert.deepEqual(painted.pantries,garden.pantries);
assert.ok(paintAtDollhouseEasel(painted,id,DOLLHOUSE_IDS.lot),'full fun does not block skill practice before mastery');assert.equal(paintAtDollhouseEasel(garden,id,DOLLHOUSE_IDS.lot),null);assert.equal(paintAtDollhouseEasel(moveResident(moved,id,DOLLHOUSE_LOTS[1].id),id,DOLLHOUSE_LOTS[1].id),null);assert.equal(paintAtDollhouseEasel(startDollhousePottery(moved,id,'Moss bowl'),id,DOLLHOUSE_IDS.lot),null);
assert.deepEqual(readDollhouse(painted,owner),painted);assert.equal(readDollhouse(painted,'player.other'),null);
console.log('PASS schema14 migration, all eight authored easel poses and approach routes, unique purchase, move/undo, bounded painting and isolated private save');
