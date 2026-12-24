import assert from 'node:assert/strict';
import {createDollhouse,readDollhouse,createResident,moveResident,setDollhouseMode,stepDollhouse,inviteResident,canAcceptInvitation,respondToInvitation,rescheduleInvitation,cancelInvitation,canBeginInvitation,beginInvitation,DOLLHOUSE_LOTS,DOLLHOUSE_IDS,DOLLHOUSE_VERSION} from '../dollhouse-state.js';
const owner='player.calendar',profile={appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Creative']};
let s=createDollhouse(owner);for(const name of ['Ari','Bea','Chris','Dee'])s=createResident(s,{...profile,name});
const [a,b,c,d]=s.residents.map(r=>r.id);s=moveResident(s,b,DOLLHOUSE_LOTS[1].id);
s=setDollhouseMode(s,'calendar-step');const minute=s.minute;
const locs=x=>x.residents.map(r=>[r.homeId,r.location]);
assert.equal(DOLLHOUSE_VERSION,18);
const invalid=[minute-1,minute+10081,NaN,Infinity,minute+.5];
for(const m of invalid)assert.equal(inviteResident(s,a,b,'garden',m),null);
// Scheduled ahead; acceptance changes no whereabouts and does not execute automatically.
let p=inviteResident(s,a,b,'home-visit',minute+60),id=p.invitations[0].id;
assert.equal(p.invitations[0].scheduledMinute,minute+60);
assert.equal(p.invitations[0].expiresMinute,minute+120);
assert.equal(canAcceptInvitation(p,id,b),true);assert.equal(canAcceptInvitation(p,id,a),false);
let accepted=respondToInvitation(p,id,b,'accept');
assert.equal(canBeginInvitation(accepted,id),false);
assert.equal(beginInvitation(accepted,id,a),null);
assert.deepEqual(locs(accepted),locs(s));
let due=stepDollhouse(accepted,{minutes:60});
assert.equal(due.invitations[0].status,'accepted');assert.equal(canBeginInvitation(due,id),true);
assert.deepEqual(locs(due),locs(s));assert.deepEqual(due.relationships,[]);
assert.deepEqual(readDollhouse(JSON.stringify(due),owner),due);
const together=beginInvitation(due,id,b);
assert.equal(together.invitations[0].status,'completed');assert.equal(together.relationships[0].encounters,1);assert.equal(together.relationships[0].memories[0].kind,'home-visit');
assert.equal(together.residents[1].location,DOLLHOUSE_IDS.lot);assert.equal(together.residents[1].homeId,DOLLHOUSE_LOTS[1].id);assert.equal(together.credits,s.credits);assert.equal(beginInvitation(together,id,b),null);
assert.deepEqual(readDollhouse(together,owner),together);
// Pending and accepted plans remain valid through the inclusive end of their visit window.
const edge=stepDollhouse(accepted,{minutes:120});assert.equal(edge.minute,minute+120);assert.equal(canBeginInvitation(edge,id),true);
const expired=stepDollhouse(edge,{minutes:15});assert.equal(expired.invitations[0].status,'expired');assert.equal(expired.invitations[0].updatedMinute,minute+135);
assert.deepEqual(locs(expired),locs(s));assert.deepEqual(expired.relationships,[]);assert.equal(expired.credits,s.credits);
assert.equal(beginInvitation(expired,id,b),null);assert.equal(cancelInvitation(expired,id,a),null);assert.equal(rescheduleInvitation(expired,id,a,expired.minute+60),null);
assert.deepEqual(readDollhouse(expired,owner),expired);
const pendingExpired=stepDollhouse(p,{minutes:135});assert.equal(pendingExpired.invitations[0].status,'expired');assert.equal(respondToInvitation(pendingExpired,id,b,'accept'),null);
const paused=setDollhouseMode(p,'paused');assert.deepEqual(stepDollhouse(paused,{minutes:180}),paused);
const live=setDollhouseMode(p,'independent-live');assert.deepEqual(stepDollhouse(live,{minutes:180,source:'live',open:false}),live);
// Rescheduling by either participant requires fresh consent, and stale actions reject.
let changed=rescheduleInvitation(accepted,id,b,minute+120,0);
assert.equal(changed.invitations[0].revision,1);assert.equal(changed.invitations[0].proposedBy,b);assert.equal(changed.invitations[0].status,'pending');
assert.equal(changed.invitations[0].from,a);assert.equal(changed.invitations[0].to,b);assert.equal(changed.invitations[0].destination,DOLLHOUSE_IDS.lot);
assert.equal(canAcceptInvitation(changed,id,a),true);assert.equal(canAcceptInvitation(changed,id,b),false);
assert.equal(respondToInvitation(changed,id,a,'accept',0),null);assert.equal(respondToInvitation(changed,id,b,'accept',1),null);
assert.equal(cancelInvitation(changed,id,a,0),null);assert.equal(rescheduleInvitation(changed,id,a,minute+180,0),null);
assert.equal(rescheduleInvitation(changed,id,a,minute+120,1),null);
assert.equal(beginInvitation(changed,id,a,0),null);
const changedAgain=rescheduleInvitation(changed,id,a,minute+180,1);
assert.equal(changedAgain.invitations[0].revision,2);
assert.equal(respondToInvitation(changedAgain,id,b,'accept',1),null);
assert.equal(respondToInvitation(changedAgain,id,a,'accept',2),null);
let a2=respondToInvitation(changedAgain,id,b,'accept',2);assert.equal(a2.invitations[0].status,'accepted');
a2=stepDollhouse(a2,{minutes:180});assert.equal(beginInvitation(a2,id,b,1),null);
assert.equal(beginInvitation(a2,id,b,2).invitations[0].status,'completed');
assert.equal(cancelInvitation(changedAgain,id,b,2).invitations[0].status,'cancelled');
assert.deepEqual(locs(changed),locs(s));assert.deepEqual(changed.relationships,[]);
assert.deepEqual(readDollhouse(changed,owner),changed);
// No new overlapping accepted visit windows for a participant.
let overlap=inviteResident(accepted,a,c,'garden',minute+90);const overlapId=overlap.invitations[1].id;
assert.equal(canAcceptInvitation(overlap,overlapId,c),false);assert.equal(respondToInvitation(overlap,overlapId,c,'accept'),null);
let nonoverlap=rescheduleInvitation(overlap,overlapId,c,minute+135,0);
assert.equal(canAcceptInvitation(nonoverlap,overlapId,a),true);
nonoverlap=respondToInvitation(nonoverlap,overlapId,a,'accept',1);assert.equal(nonoverlap.invitations[1].status,'accepted');
const separate=inviteResident(accepted,c,d,'garden',minute+90),separateId=separate.invitations[1].id;
assert.equal(canAcceptInvitation(separate,separateId,d),true);assert.ok(respondToInvitation(separate,separateId,d,'accept'));
// Legacy v4 open/accepted state is unscheduled: migrate to current time, never
// retroactively expire or complete old plans. Terminal history stays terminal.
const toV4=state=>({...state,version:4,invitations:state.invitations.map(({scheduledMinute,expiresMinute,proposedBy,revision,...v})=>v)});
const legacyAccepted=toV4(accepted);legacyAccepted.minute=minute+360;
const migrated=readDollhouse(legacyAccepted,owner);assert.equal(migrated.invitations[0].status,'accepted');assert.equal(migrated.invitations[0].scheduledMinute,minute+360);assert.equal(migrated.invitations[0].expiresMinute,minute+420);assert.equal(migrated.invitations[0].proposedBy,a);assert.equal(canBeginInvitation(migrated,id),true);
assert.deepEqual(locs(migrated),locs(s));assert.equal(migrated.relationships.length,0);
const legacyDone=readDollhouse(toV4(together),owner);assert.equal(legacyDone.invitations[0].status,'completed');assert.deepEqual(legacyDone.relationships,together.relationships);
for(const fields of [
 {scheduledMinute:minute-1},{scheduledMinute:minute+10081,expiresMinute:minute+10141},
 {expiresMinute:minute+999},{proposedBy:c},{proposedBy:b,revision:0},{revision:-1},{status:'expired'},
])assert.equal(readDollhouse({...p,invitations:[{...p.invitations[0],...fields}]},owner),null);
assert.equal(readDollhouse({...p,minute:minute+135},owner),null);
assert.equal(readDollhouse(p,'player.foreign'),null);
console.log('PASS future-time invitation calendar, inclusive expiry, no offscreen clocks, renewed bilateral consent and stale-revision rejection, participant conflicts, v4 preservation, malformed schedule guards');
