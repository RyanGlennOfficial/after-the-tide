import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createUndergrass,undergrassFishPose,UNDERGRASS_BOUNDS as b,UNDERGRASS_ID} from '../aero-undergrass.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const lowCost of [false,true]){
 const r=createUndergrass(THREE,{lowCost}),s=r.undergrass;
 assert.equal(r.name,UNDERGRASS_ID);assert.equal(s.fish.length,lowCost?3:6);
 assert.ok(s.top.position.y>b.waterTop);assert.ok(s.surface.position.y<b.grassBottom);assert.ok(s.top.material.transparent&&!s.top.material.depthWrite);
 for(let t=0;t<360;t+=.1)for(let i=0;i<s.fish.length;i++){const p=undergrassFishPose(i,t,s.fish.length);assert.ok(Math.abs(p.x)+.2<b.halfX&&Math.abs(p.z)+.2<b.halfZ);assert.ok(p.y-.075>b.bottom&&p.y+.075<b.waterTop);assert.equal(p.depth,i%2?'lower':'upper');assert.ok(i%2?p.y+.075<.75:p.y-.075>.75);}
 assert.ok(r.children.some(x=>x.name==='submerged vegetation'));assert.equal(r.children.filter(x=>x.name==='deep water depth sightline').length,2);
 const before=s.fish.map(p=>p.f.position.toArray());s.tick(.1);assert.notDeepEqual(s.fish.map(p=>p.f.position.toArray()),before);const t=s.time;s.tick(.1,{reducedMotion:true});assert.equal(s.time,t);s.tick(.1,{visible:false});assert.equal(s.time,0);assert.deepEqual(s.fish.map(p=>p.f.position.toArray()),before);
}
console.log('PASS undergrass vertically separate grass, water, constrained fish, low-cost and reduced-motion reset');
