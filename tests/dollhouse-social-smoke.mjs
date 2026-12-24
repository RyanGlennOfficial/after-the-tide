import assert from 'node:assert/strict';
import {createDollhouse,readDollhouse,createResident,moveResident,directResident,directSocialEncounter,describeDollhouseRelationship,setDollhouseMode,setResidentSocialOpen,setResidentAutonomy,stepDollhouse,DOLLHOUSE_LOTS,DOLLHOUSE_IDS,DOLLHOUSE_VERSION} from '../dollhouse-state.js';
const owner='player.social-test',profile={appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Creative']};
let s=createDollhouse(owner);
for(const name of ['Ari','Bea','Chris'])s=createResident(s,{...profile,name});
const [a,b,c]=s.residents.map(r=>r.id);
assert.equal(DOLLHOUSE_VERSION,12);
const {relationships,invitations,nextInvitationId,...v2}=s;
const legacy={...v2,version:2,residents:v2.residents.map(({socialOpen,...r})=>r)};
assert.deepEqual(readDollhouse(legacy,owner),s);
assert.deepEqual(s.relationships,[]);
assert.equal(directSocialEncounter(s,a,a,'chat'),null);
assert.equal(directSocialEncounter(s,a,'dollhouse.resident.1234','chat'),null);
assert.equal(directSocialEncounter(s,a,b,'garden'),null);
assert.equal(directSocialEncounter(s,a,b,'unrecognized'),null);
const first=directSocialEncounter(s,a,b,'chat');
assert.equal(first.relationships.length,1);assert.deepEqual(s.relationships,[]);
assert.equal(first.relationships[0].id,'dollhouse.relationship.1.2');
assert.equal(first.relationships[0].first,a);assert.equal(first.relationships[0].second,b);
assert.deepEqual(first.relationships[0].memories,[{kind:'chat',initiator:a,location:DOLLHOUSE_IDS.lot,minute:s.minute}]);
assert.equal(first.residents[0].needs.social,100);assert.equal(first.residents[1].needs.social,95);
assert.equal(first.residents[2].needs.social,80);assert.equal(first.credits,s.credits);
const reverse=directSocialEncounter(first,b,a,'encourage');
assert.equal(reverse.relationships.length,1);assert.equal(reverse.relationships[0].encounters,2);assert.equal(reverse.relationships[0].memories.at(-1).initiator,b);
assert.equal(describeDollhouseRelationship(reverse.relationships[0]),'Acquaintances');
const moved=moveResident(reverse,b,DOLLHOUSE_LOTS[1].id);
assert.equal(directSocialEncounter(moved,a,b,'chat'),null);
assert.deepEqual(moved.relationships,reverse.relationships);
const quiet=setResidentSocialOpen(reverse,b,false);
assert.equal(directSocialEncounter(quiet,a,b,'chat'),null);assert.equal(directSocialEncounter(quiet,b,a,'chat'),null);assert.deepEqual(quiet.relationships,reverse.relationships);
assert.equal(setResidentSocialOpen(quiet,b,'false'),null);assert.equal(setResidentSocialOpen(quiet,'missing',true),null);
let shared=setResidentSocialOpen(quiet,b,true);
shared=directResident(directResident(shared,a,'visit'),b,'visit');
shared=directSocialEncounter(shared,a,b,'garden');
assert.equal(shared.relationships[0].memories.at(-1).location,DOLLHOUSE_IDS.park);
assert.equal(shared.relationships[0].memories.at(-1).kind,'garden');
assert.equal(shared.credits,s.credits);
for(let i=0;i<12;i++)shared=directSocialEncounter(shared,a,b,'encourage');
assert.equal(shared.relationships[0].memories.length,4);assert.equal(shared.relationships[0].encounters,15);
assert.equal(shared.relationships[0].trust,100);assert.equal(describeDollhouseRelationship(shared.relationships[0]),'Close friends');
assert.deepEqual(readDollhouse(JSON.stringify(shared),owner),shared);
assert.equal(readDollhouse(shared,'player.other'),null);
for(const corrupt of [
 {...shared,relationships:[shared.relationships[0],shared.relationships[0]]},
 {...shared,relationships:[{...shared.relationships[0],first:c}]},
 {...shared,relationships:[{...shared.relationships[0],trust:101}]},
 {...shared,relationships:[{...shared.relationships[0],memories:[...shared.relationships[0].memories,{...shared.relationships[0].memories[0]}]}]},
 {...shared,relationships:[{...shared.relationships[0],memories:shared.relationships[0].memories.map(m=>({...m,minute:shared.minute+1}))}]},
 {...shared,relationships:[{...shared.relationships[0],memories:shared.relationships[0].memories.map(m=>({...m,initiator:c}))}]},
 {...shared,relationships:[{...shared.relationships[0],memories:shared.relationships[0].memories.map(m=>({...m,location:'park.foreign'}))}]},
 {...shared,residents:shared.residents.map(r=>r.id===a?{...r,socialOpen:'false'}:r)},
])assert.equal(readDollhouse(corrupt,owner),null);
let low=setDollhouseMode(s,'calendar-step');low.residents[0].needs.social=1;low.residents[1].needs.social=1;
low=setResidentAutonomy(low,c,false);low=setResidentSocialOpen(low,c,false);
const auto=stepDollhouse(low,{minutes:15});
assert.equal(auto.relationships.length,1);
assert.equal(auto.relationships[0].encounters,1);
assert.ok(auto.residents[0].needs.social>1&&auto.residents[1].needs.social>1);
assert.equal(auto.residents[2].needs.social,79);
const allQuiet=setResidentSocialOpen(setResidentSocialOpen(low,a,false),b,false);
assert.equal(stepDollhouse(allQuiet,{minutes:15}).relationships.length,0);
assert.deepEqual(stepDollhouse(setDollhouseMode(low,'paused')),setDollhouseMode(low,'paused'));
let full=createDollhouse(owner);
for(let i=0;i<12;i++)full=createResident(full,{...profile,name:'Resident '+i});
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)full=directSocialEncounter(full,full.residents[i].id,full.residents[j].id,'chat');
assert.equal(full.relationships.length,66);
assert.equal(new Set(full.relationships.map(r=>r.id)).size,66);
assert.deepEqual(readDollhouse(full,owner),full);
console.log('PASS v2-to-current migration, scoped symmetric relationship growth and bounded memories, co-location and quiet-time boundaries, autonomous interaction, 66 distinct pairs and private ownership');
