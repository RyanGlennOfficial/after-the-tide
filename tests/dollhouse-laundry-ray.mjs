import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {createDollhouseWorldView} from '../dollhouse-world-view.js';
import * as S from '../dollhouse-state.js';
const require=createRequire(import.meta.url),T=require('three');
globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},strokeRect(){},fillText(){}})})};
const profile={name:'Ari',appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Curious']};
let h=S.createResident(S.createDollhouse('player.test'),profile);let id=h.residents[0].id,home=S.DOLLHOUSE_IDS.lot;
const dirty=h;let fail=false;let status='';
const v=createDollhouseWorldView(T,{canLaundry:(...x)=>S.canWashDollhouseLaundry(h,...x),onLaundry:(...x)=>{if(fail)return false;h=S.washDollhouseLaundry(h,...x);return !!h},getLaundry:id=>S.describeDollhouseLaundry(h,id),onStatus:s=>status=s});
v.sync(h);v.resize(1024,720);v.select(id);
function click(w=1024,hh=720){const p=new T.Vector3(-2.05,.78,-3.24).project(v.camera);return v.click((p.x+1)*w/2,(1-p.y)*hh/2,{left:0,top:0,width:w,height:hh})}
const tickUntil=pred=>{for(let i=0;i<500;i++){if(pred(v.snapshot()))return;v.tick(.1)}throw Error('timeout '+status)};
assert.ok(click());tickUntil(s=>s.laundry?.phase==='scrub');assert.equal(v.snapshot().laundryScrubVisible,true);assert.equal(v.snapshot().laundryBubblesVisible,true);
v.laundry();assert.deepEqual(h,dirty);assert.equal(v.snapshot().laundryDirtyVisible,true);
fail=true;assert.ok(click());tickUntil(s=>s.laundry?.phase==='return');assert.equal(v.snapshot().actors[0].laundryBundleVisible,true);assert.deepEqual(h,dirty);tickUntil(s=>!s.queue.active);assert.deepEqual(h,dirty);assert.equal(v.snapshot().laundryDirtyVisible,true);
fail=false;assert.ok(click());tickUntil(s=>s.laundry?.phase==='return');tickUntil(s=>!s.queue.active);assert.equal(h.laundry[0].washed,1);assert.equal(h.minute,dirty.minute+30);assert.equal(v.snapshot().laundryCleanVisible,true);
for(const [w,hh] of [[640,480],[390,844]]){v.resize(w,hh);v.focusView('cottage',w,hh);assert.ok(click(w,hh));assert.ok(status.includes('Laundry unavailable'));assert.equal(h.laundry[0].washed,1)}
console.log('PASS Three ray desktop/compact/portrait, visible laundry scrubbing and carry, cancellation, failed write, one complete load and no repeat');v.dispose();
