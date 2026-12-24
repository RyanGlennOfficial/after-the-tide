// Independent regression: one prior versioned park save, not separate synthetic
// feature states. Exercise the actual save contract with v3 miniature data,
// retained Classic quest/stamp claims, and v4 consented home invitation.
// No browser/personal data; fixture only. RATLAW_QA_SOURCE is an optional path
// for testing the integrated read-only source from an isolated test checkout.
import assert from 'node:assert/strict';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=process.env.RATLAW_QA_SOURCE||fileURLToPath(new URL('../',import.meta.url));
const moduleAt=name=>import(pathToFileURL(resolve(root,name)).href);
const {encodeSaveRecord,decodeSaveRecord}=await moduleAt('save-contract.js');
const {applyRewardClaim}=await moduleAt('reward-transaction.js');
const {readDollhouse,inviteResident,respondToInvitation,beginInvitation}=await moduleAt('dollhouse-state.js');
const {stampSaveId,stampQuestTarget,stampProgress}=await moduleAt('stamp-identity.js');
const owner={id:'player.cross-feature-qa',scope:'personal'};
const a='dollhouse.resident.1',b='dollhouse.resident.2';
const cottage='dollhouse.lot.home',studio='dollhouse.lot.studio',lake='dollhouse.lot.lake';
const resident=(id,name,homeId)=>({id,name,appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Artist',traits:['Creative'],autonomy:false,socialOpen:true,homeId,location:homeId,needs:{energy:80,hunger:80,social:80,fun:80}});
// Actual historical v3 shape: no invitation fields, existing lot choices and resident data.
const priorMiniature={version:3,worldId:'sim.dollhouse.ratlaw',owner,minute:600,mode:'paused',nextId:3,credits:45,
 lots:[{id:cottage,roof:'Cedar',decor:'Flower boxes'},{id:studio,roof:'Moss',decor:'None'},{id:lake,roof:'Rose',decor:'None'}],
 residents:[resident(a,'Ari',cottage),resident(b,'Bea',studio)],relationships:[]};
const stampId='stamp-0-2',questId='social-0-2';
let results=applyRewardClaim({wallet:30,bag:{},claims:{},owner,claimId:'stamp.'+stampId+'.reward',currency:2});
results=applyRewardClaim({...results,owner,claimId:'quest.'+questId+'.reward',currency:8,items:{pin:1}});
assert.equal(results.wallet,40);assert.equal(results.bag.pin,1);
const lateQuest={found:false,pinned:true,goal:null,arrived:false,acceptedAt:125,discoveryCount:0,wishCount:0};
const priorData={wallet:results.wallet,bag:results.bag,rewardClaims:results.claims,
 completed:{[stampId]:true,[questId]:true},questStates:{'social-1-1':lateQuest},
 journey:{furthest:282,finale:false,events:{}},calendar:{day:2,minute:600},
 admission:{name:'QA visitor',legacy:false,complimentary:false,issued:'2026-12-01T17:00:00Z'},dollhouse:priorMiniature};
const envelope=JSON.parse(encodeSaveRecord(priorData,{owner})),restored=decodeSaveRecord(envelope);
assert.equal(restored.ok,true);assert.deepEqual(restored.owner,owner);
const mini=readDollhouse(restored.data.dollhouse,owner.id);
assert.equal(mini.version,17);assert.deepEqual(mini.pottery,[]);assert.deepEqual(mini.flowerCare,[{id:cottage+'.flower-boxes',lotId:cottage,lastWateredMinute:priorMiniature.minute,task:null}]);assert.deepEqual(mini.residents,priorMiniature.residents.map(r=>({...r,needs:{...r.needs,hygiene:80,bladder:80}})));assert.deepEqual(mini.lots,priorMiniature.lots);
assert.equal(mini.credits,priorMiniature.credits);assert.deepEqual(mini.invitations,[]);
assert.equal(readDollhouse(restored.data.dollhouse,'player.different'),null);
const plan=inviteResident(mini,a,b,'home-visit'),invitationId=plan.invitations[0].id;
assert.equal(respondToInvitation(plan,invitationId,a,'accept'),null);
const accepted=respondToInvitation(plan,invitationId,b,'accept');
const acceptedEnvelope=decodeSaveRecord(encodeSaveRecord({...restored.data,dollhouse:accepted},{owner}));
const afterAcceptance=readDollhouse(acceptedEnvelope.data.dollhouse,owner.id);
assert.equal(afterAcceptance.invitations[0].status,'accepted');assert.deepEqual(afterAcceptance.residents,mini.residents);
const visited=beginInvitation(afterAcceptance,invitationId,b);
assert.equal(visited.invitations[0].status,'completed');assert.equal(beginInvitation(visited,invitationId,a),null);
assert.equal(visited.residents[1].location,cottage);assert.equal(visited.residents[1].homeId,studio);assert.equal(visited.credits,45);
const updated=decodeSaveRecord(encodeSaveRecord({...acceptedEnvelope.data,dollhouse:visited},{owner}));
assert.equal(updated.ok,true);
const {dollhouse:_,...parkBefore}=restored.data,{dollhouse:__,...parkAfter}=updated.data;
assert.deepEqual(parkAfter,parkBefore,'Private visit must not touch any park progress, admission, clock, bag, wallet or reward claim');
const movedStamp={kind:'stamp',id:stampSaveId('forest-refuge'),stampKey:'forest-refuge',zone:5};
const placement=[{kind:'stamp',id:stampSaveId('future-test-garden'),stampKey:'future-test-garden',zone:5},movedStamp];
assert.equal(stampQuestTarget({id:'wildlands'},0,placement),movedStamp);
assert.equal(stampProgress(placement,updated.data.completed).byZone.get(5),1);
const replay=applyRewardClaim({wallet:updated.data.wallet,bag:updated.data.bag,claims:updated.data.rewardClaims,owner,claimId:'stamp.'+movedStamp.id+'.reward',currency:2});
assert.equal(replay.reason,'already-claimed');assert.equal(replay.applied,false);assert.equal(updated.data.wallet,40);assert.equal(updated.data.bag.pin,1);
console.log('PASS combined prior park+v3 miniature save, private v6 invitation and reload, untouched park data, relocated Classic stamp claim replay suppression');
