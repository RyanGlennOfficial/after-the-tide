// CPU Three geometry fixture. Uses the same real ray and scene graph as Live
// mode without launching Chromium; actual browser test remains separate.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {createDollhouseWorldView} from '../dollhouse-world-view.js';
import * as S from '../dollhouse-state.js';
const require=createRequire(import.meta.url),T=require('three');
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const profile={name:'Ari',appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Curious']};
let h=S.createResident(S.createDollhouse('player.test'),profile);let id=h.residents[0].id,home=S.DOLLHOUSE_IDS.lot;
h=S.prepareDollhouseMealAtTable(S.buyDollhouseGroceries(h,home),id,home);const dirty=h;let fail=false;
const v=createDollhouseWorldView(T,{canDishes:(...x)=>S.canWashDollhouseDishes(h,...x),onDishes:(...x)=>{if(fail)return false;h=S.washDollhouseDishes(h,...x);return !!h},getDishes:()=>S.describeDollhouseDishes(h),canWash:()=>true,onWash:()=>true});
v.sync(h);v.resize(1024,720);v.select(id);
const rect={left:0,top:0,width:1024,height:720};
function click(x,y,z){const p=new T.Vector3(x,y,z).project(v.camera);return v.click((p.x+1)*512,(1-p.y)*360,rect)}
const tickUntil=pred=>{for(let i=0;i<300;i++){if(pred(v.snapshot()))return;v.tick(.1)}throw Error('timeout')};
assert.ok(click(-6.56,.94,-6.43));tickUntil(s=>s.dishwashing);assert.equal(v.snapshot().scrubPlateVisible,true);
v.dishes();assert.deepEqual(h,dirty);assert.equal(v.snapshot().dirtyDishesVisible,1);
fail=true;assert.ok(click(-6.56,.94,-6.43));tickUntil(s=>s.dishwashing);tickUntil(s=>!s.queue.active);assert.equal(v.snapshot().dirtyDishesVisible,1);assert.deepEqual(h,dirty);
fail=false;assert.ok(click(-6.56,.94,-6.43));tickUntil(s=>s.dishwashing);tickUntil(s=>!s.queue.active);assert.equal(v.snapshot().dirtyDishesVisible,0);assert.equal(h.cleaning[0].washed,1);
// Move miniature back to its logical home marker as a cold save would. The
// existing basin's independently tested physical pointer must still resolve.
v.sync(h);v.select(id);assert.ok(click(-6,.86,-6.36));tickUntil(s=>s.washing);
console.log('PASS actual Three pointer ray, physical route, animation, cancel/rollback/success and existing basin picking');v.dispose();
