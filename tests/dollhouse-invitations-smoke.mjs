import assert from 'node:assert/strict';
import {createDollhouse,readDollhouse,createResident,moveResident,directResident,directSocialEncounter,setDollhouseMode,setResidentSocialOpen,stepDollhouse,inviteResident,respondToInvitation,cancelInvitation,canBeginInvitation,beginInvitation,DOLLHOUSE_LOTS,DOLLHOUSE_IDS,DOLLHOUSE_VERSION} from '../dollhouse-state.js';
const owner='player.invites',profile={appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Creative']};
let s=createDollhouse(owner);for(const name of ['Ari','Bea','Chris'])s=createResident(s,{...profile,name});
const [a,b,c]=s.residents.map(r=>r.id);s=moveResident(s,b,DOLLHOUSE_LOTS[1].id);
assert.equal(DOLLHOUSE_VERSION,13);
const {invitations,nextInvitationId,...v3}=directSocialEncounter(s,a,c,'chat');
assert.deepEqual(readDollhouse({...v3,version:3},owner),{...v3,invitations:[],nextInvitationId:1});
const locs=x=>x.residents.map(r=>[r.homeId,r.location]);
assert.equal(inviteResident(s,a,a,'garden'),null);assert.equal(inviteResident(s,a,'unknown','garden'),null);
assert.equal(inviteResident(s,a,b,'restaurant'),null);
assert.equal(inviteResident(setResidentSocialOpen(s,b,false),a,b,'garden'),null);
let p=inviteResident(s,a,b,'garden'),id=p.invitations[0].id;
assert.equal(id,'dollhouse.invitation.1');assert.equal(p.invitations[0].status,'pending');
assert.deepEqual(locs(p),locs(s));assert.deepEqual(p.relationships,s.relationships);assert.equal(p.credits,s.credits);
assert.equal(inviteResident(p,b,a,'home-visit'),null);
assert.equal(respondToInvitation(p,id,a,'accept'),null);assert.equal(respondToInvitation(p,id,c,'decline'),null);
assert.equal(beginInvitation(p,id,b),null);assert.equal(canBeginInvitation(p,id),false);
assert.equal(cancelInvitation(p,id,c),null);
const declined=respondToInvitation(p,id,b,'decline');
assert.equal(declined.invitations[0].status,'declined');assert.deepEqual(locs(declined),locs(s));assert.deepEqual(declined.relationships,s.relationships);assert.equal(declined.credits,s.credits);
assert.equal(respondToInvitation(declined,id,b,'accept'),null);
p=inviteResident(declined,a,b,'home-visit');id=p.invitations[1].id;assert.equal(id,'dollhouse.invitation.2');
assert.equal(p.invitations[1].destination,s.residents[0].homeId);
assert.equal(respondToInvitation(setResidentSocialOpen(p,b,false),id,b,'accept'),null);
assert.equal(respondToInvitation(moveResident(p,a,DOLLHOUSE_LOTS[2].id),id,b,'accept'),null);
const approved=respondToInvitation(p,id,b,'accept');assert.equal(canBeginInvitation(approved,id),true);
assert.deepEqual(locs(approved),locs(s));assert.deepEqual(approved.relationships,s.relationships);
assert.deepEqual(readDollhouse(JSON.stringify(approved),owner),approved);
assert.equal(beginInvitation(approved,id,c),null);
const quiet=setResidentSocialOpen(approved,b,false);assert.equal(canBeginInvitation(quiet,id),false);assert.equal(beginInvitation(quiet,id,a),null);
const moved=moveResident(approved,a,DOLLHOUSE_LOTS[2].id);assert.equal(canBeginInvitation(moved,id),false);assert.equal(beginInvitation(moved,id,a),null);
assert.equal(cancelInvitation(moved,id,b).invitations[1].status,'cancelled');
const visited=beginInvitation(approved,id,b);
assert.equal(visited.invitations[1].status,'completed');assert.equal(canBeginInvitation(visited,id),false);assert.equal(beginInvitation(visited,id,a),null);
assert.equal(visited.residents[0].location,DOLLHOUSE_IDS.lot);assert.equal(visited.residents[1].location,DOLLHOUSE_IDS.lot);assert.equal(visited.residents[1].homeId,DOLLHOUSE_LOTS[1].id);
assert.equal(visited.relationships[0].memories[0].kind,'home-visit');assert.equal(visited.relationships[0].encounters,1);
assert.equal(visited.credits,s.credits);assert.equal(directSocialEncounter(visited,a,b,'home-visit'),null);
p=inviteResident(visited,b,a,'garden');id=p.invitations[2].id;
const a2=respondToInvitation(p,id,a,'accept');const garden=beginInvitation(a2,id,b);
assert.equal(garden.invitations[2].status,'completed');assert.equal(garden.residents[0].location,DOLLHOUSE_IDS.park);assert.equal(garden.residents[1].location,DOLLHOUSE_IDS.park);assert.equal(garden.relationships[0].memories.at(-1).kind,'garden');
assert.deepEqual(garden.residents.map(r=>r.homeId),s.residents.map(r=>r.homeId));assert.equal(garden.credits,s.credits);assert.deepEqual(readDollhouse(garden,owner),garden);assert.equal(readDollhouse(garden,'player.other'),null);
p=inviteResident(garden,b,a,'garden');id=p.invitations.at(-1).id;
const tick=stepDollhouse(setDollhouseMode(p,'calendar-step'),{minutes:60});
assert.equal(tick.invitations.at(-1).status,'pending');
for(const malformed of [
 {...p,nextInvitationId:1},
 {...p,invitations:[...p.invitations,{...p.invitations.at(-1),id:'dollhouse.invitation.1'}]},
 {...p,invitations:p.invitations.map(v=>({...v,to:v.from}))},
 {...p,invitations:p.invitations.map(v=>({...v,status:'unsupported'}))},
 {...p,invitations:p.invitations.map(v=>({...v,destination:'park.foreign'}))},
 {...p,invitations:p.invitations.map(v=>({...v,updatedMinute:p.minute+1}))},
 {...p,nextInvitationId:p.nextInvitationId+1,invitations:[...p.invitations,{...p.invitations.at(-1),id:'dollhouse.invitation.'+p.nextInvitationId}]}
])assert.equal(readDollhouse(malformed,owner),null);
let full=createDollhouse(owner);for(let i=0;i<12;i++)full=createResident(full,{...profile,name:'Resident '+i});
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)full=inviteResident(full,full.residents[i].id,full.residents[j].id,'garden');
assert.equal(full.invitations.length,66);assert.deepEqual(readDollhouse(full,owner),full);
const oldest=full.invitations[0];full=respondToInvitation(full,oldest.id,oldest.to,'decline');full=inviteResident(full,oldest.from,oldest.to,'garden');
assert.equal(full.invitations.length,66);assert.ok(!full.invitations.some(v=>v.id===oldest.id));assert.equal(full.invitations.filter(v=>v.status==='pending').length,66);
assert.deepEqual(readDollhouse(full,owner),full);
console.log('PASS v3-to-v4 preservation, directed invitations and consent, decline/cancel without penalty, no auto accept, exact-place social visits and one-time completion, private bounded history validation/retention');
