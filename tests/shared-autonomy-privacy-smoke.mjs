import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createDollhouse,createResident,setDollhouseWorldAutonomy,readDollhouse,DOLLHOUSE_VERSION} from '../dollhouse-state.js';
import {chooseMiniatureAutonomy} from '../dollhouse-world-autonomy.js';
import {createDollhouseActionQueue} from '../dollhouse-action-queue.js';
import {createOwnershipRef} from '../identity-contract.js';
import {encodeSaveRecord,decodeSaveRecord} from '../save-contract.js';
import {projectSharedAvatarPacket} from '../shared-avatar-public-state.js';
import {readSharedDiscoveries} from '../shared-discoveries.js';
import {createNpcActivitySnapshot} from '../npc-activity-sync.js';
const profile={name:'Ari',appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Curious']};
const ownerA='player.autonomy-host',ownerB='player.autonomy-guest';
const household=(owner,name)=>{const s=createResident(createDollhouse(owner),{...profile,name});return {...s,residents:s.residents.map(r=>({...r,needs:{...r.needs,hunger:24,energy:22,hygiene:19,bladder:30}}))}};
const host=household(ownerA,'Ari'),guest=setDollhouseWorldAutonomy(household(ownerB,'Bea'),true);
assert.equal(DOLLHOUSE_VERSION,18);assert.equal(host.worldAutonomy,false);assert.equal(guest.worldAutonomy,true);
const choice=chooseMiniatureAutonomy(guest,{eligible:()=>true});assert.ok(choice);assert.equal(chooseMiniatureAutonomy(host,{eligible:()=>true}),null);
// Independent view-session queues; resident IDs can be equal across owners,
// but claiming/finishing a guest token must not touch the host queue or save.
const makeQueue=s=>createDollhouseActionQueue({validResident:id=>s.residents.some(r=>r.id===id),validAction:()=>true});
const hQueue=makeQueue(host),gQueue=makeQueue(guest);
const queued=gQueue.enqueue(choice.residentId,choice.kind,choice.target,true);assert.ok(queued);assert.equal(gQueue.claim().automatic,true);assert.deepEqual(hQueue.snapshot(),{active:null,pending:[]});
const privateQueue=gQueue.snapshot();
const save=(owner,s)=>decodeSaveRecord(encodeSaveRecord({wallet:35,bag:{},dollhouse:s},{owner:createOwnershipRef(owner,'personal')}));
const hSave=save(ownerA,host),gSave=save(ownerB,guest);
assert.ok(hSave.ok&&gSave.ok);assert.equal(hSave.owner.id,ownerA);assert.equal(gSave.owner.id,ownerB);
assert.deepEqual(readDollhouse(hSave.data.dollhouse,ownerA),host);assert.deepEqual(readDollhouse(gSave.data.dollhouse,ownerB),guest);
assert.equal(readDollhouse(gSave.data.dollhouse,ownerA),null);assert.equal(readDollhouse(hSave.data.dollhouse,ownerB),null);
assert.ok(!Object.hasOwn(gSave.data,'actionQueue')&&!Object.hasOwn(gSave.data.dollhouse,'actionQueue'));
const base={id:'shared-peer',name:'Visitor',x:0,z:100,yaw:0,talkingTo:'npc.wildlands.mira'};
const district={zone:0,regionId:'wildlands'},style={skin:1,hair:2,cut:'short',shirt:3,trousers:4,pose:0,seated:false,equipped:{}};
const projected=projectSharedAvatarPacket(base,district,style);
for(const [s,q] of [[host,hQueue.snapshot()],[guest,privateQueue]]){
  const injected={...base,dollhouse:s,owner:s.owner,worldAutonomy:s.worldAutonomy,residentAutonomy:s.residents[0].autonomy,actionQueue:q,automatic:q.active?.automatic,autonomousState:{selected:s.residents[0].id,phase:q.active?'travel':'idle'}};
  const actual=projectSharedAvatarPacket(injected,district,style);assert.deepEqual(actual,projected);
}
assert.throws(()=>createNpcActivitySnapshot([{actorId:choice.residentId,zone:0,x:0,z:100,yaw:0,state:'waiting'}],1),/identity or district/);
const publicAmenity={id:'secret.public',kind:'secret'},privateAmenity={id:choice.target,kind:'dollhouse'};
assert.deepEqual(readSharedDiscoveries([publicAmenity.id,choice.residentId,choice.target,'miniature.autonomy.queue'],[publicAmenity,privateAmenity]),[publicAmenity.id]);
gQueue.clear();assert.deepEqual(gQueue.snapshot(),{active:null,pending:[]});assert.deepEqual(hQueue.snapshot(),{active:null,pending:[]});assert.deepEqual(save(ownerA,host).data,hSave.data);assert.deepEqual(save(ownerB,guest).data,gSave.data);
// Verify the real production builders still use explicit scoped records.
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const own=html.split('\n').find(line=>line.startsWith('function netOwnState()'));
const world=html.split('\n').find(line=>line.startsWith('function netWorldSnapshot()'));
const visit=html.split('function currentVisitSave(transaction={}){')[1]?.split('\n}')[0];
assert.ok(own&&world&&visit);assert.doesNotMatch(own,/dollhouse|autonomy|automatic|queue/i);assert.doesNotMatch(world,/dollhouse|autonomy|automatic|queue/i);assert.match(visit,/dollhouse:/);assert.doesNotMatch(visit,/actionQueue|dollhouseWorld/);
console.log('PASS independent schema15 autonomy save owners, local automatic queue, public avatar and NPC/discovery boundaries; normal public discovery retained');
