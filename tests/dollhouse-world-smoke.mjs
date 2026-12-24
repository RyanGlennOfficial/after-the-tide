import assert from 'node:assert/strict';
import {MINI_DESTINATIONS,miniatureRoute} from '../dollhouse-world-layout.js';
import {createDollhouse,createResident,readDollhouse,arriveDollhouseResident,startDollhouseCareer,DOLLHOUSE_IDS} from '../dollhouse-state.js';
const owner='player.world',profile={name:'Ari',appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Creative']};
const s=createResident(createDollhouse(owner),profile),id=s.residents[0].id;
for(const a of MINI_DESTINATIONS)for(const b of MINI_DESTINATIONS){const p=miniatureRoute(a.id,b.id);assert.ok(p);assert.equal(p[0].id,a.id);assert.equal(p.at(-1).id,b.id);assert.equal(new Set(p.map(x=>x.id)).size,p.length)}
const route=miniatureRoute(DOLLHOUSE_IDS.lot,DOLLHOUSE_IDS.park);assert.ok(route.some(a=>a.id==='dollhouse.route.cottage-door'));assert.ok(route.some(a=>a.id==='dollhouse.route.garden-entry'));assert.equal(miniatureRoute('park.public',DOLLHOUSE_IDS.park),null);
const next=arriveDollhouseResident(s,id,DOLLHOUSE_IDS.lot,DOLLHOUSE_IDS.park);assert.equal(next.residents[0].location,DOLLHOUSE_IDS.park);assert.equal(next.residents[0].homeId,s.residents[0].homeId);assert.deepEqual(next.residents[0].needs,s.residents[0].needs);assert.equal(next.credits,s.credits);assert.equal(next.minute,s.minute);assert.deepEqual(readDollhouse(next,owner),next);
assert.equal(arriveDollhouseResident(next,id,DOLLHOUSE_IDS.lot,DOLLHOUSE_IDS.park),null);assert.equal(arriveDollhouseResident(next,id,DOLLHOUSE_IDS.park,'public.park'),null);assert.equal(arriveDollhouseResident(startDollhouseCareer(s,id,'gardener'),id,DOLLHOUSE_IDS.park,DOLLHOUSE_IDS.lot),null);
console.log('PASS authored nested miniature routes and arrival-only persistence with uninterrupted private tasks, no wallet/time gain');
