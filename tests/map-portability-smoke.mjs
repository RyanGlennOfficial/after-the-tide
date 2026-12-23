// One portable module-level rehearsal, not a playable replacement map.
import assert from 'node:assert/strict';
import {createWorldGraph} from '../world-graph.js';
import {createSpatialAnchorAdapter} from '../spatial-anchor-adapter.js';
import {createVenueRegistry} from '../venue-registry.js';
import {createActivityTargetRegistry} from '../activity-targets.js';
import {createActivityReservationManager} from '../activity-reservations.js';
import {createOwnershipRef} from '../identity-contract.js';
import {encodeSaveRecord,decodeSaveRecord} from '../save-contract.js';
import {applyRewardClaim} from '../reward-transaction.js';

const regions=['wildlands','great-aviary','world-ocean','hidden-kingdom','celestial-observatory'];
const venueId='venue.portability.lookout', newVenueId='venue.portability.future-lookout';
const capability='leisure.wildlife-watching', owner=createOwnershipRef('player.portability-test','personal');
const questId='quest.portability.lookout', claimId=`${questId}.reward`;
const handler={perform:venue=>venue.id};
function makeWorld({expanded=false}={}) {
  const graph=createWorldGraph();
  const order=expanded?['wildlands','future-garden','world-ocean','great-aviary','celestial-observatory','hidden-kingdom']:regions;
  for(const [index,id] of order.entries()) {
    const z=index*100;
    graph.registerRegion({id,name:id,bounds:{minX:-30,maxX:30,minZ:z,maxZ:z+80},legacyZoneIndex:index});
    if(index)graph.registerLink({id:`link.${order[index-1]}.${id}`,from:order[index-1],to:id,kind:'walk',accessibility:'accessible'});
  }
  const anchors=createSpatialAnchorAdapter({worldGraph:graph});
  anchors.register({id:'anchor.portability.arrival',regionId:'wildlands',position:{x:0,z:5},kind:'entrance',accessibility:'accessible'});
  const venues=createVenueRegistry({worldGraph:graph});
  venues.declareCapability({id:capability,name:'Wildlife watching',category:'leisure'});
  venues.registerActivityHandler(capability,{id:'handler.portability.wildlife',implementation:handler});
  const targets=createActivityTargetRegistry({venueRegistry:venues,worldGraph:graph});
  function add(id,region,x,z) {
    const anchor=anchors.registerVenueAnchor({venueId:id,regionId:region,position:{x,z,y:0}});
    const venue=venues.registerVenue({id,name:'Lookout',regionId:region,anchorId:anchor.id,capabilities:[capability],activityCapability:capability,metadata:{routineTargetId:id},capacity:2});
    const target=targets.registerTarget({venueId:id,regionId:region,activityId:capability,districtIndex:order.indexOf(region),task:'camera',point:[0,0]});
    return {venue,target,anchor};
  }
  const existing=expanded?add(venueId,'world-ocean',12,232):add(venueId,'great-aviary',2,128);
  const future=expanded?add(newVenueId,'future-garden',-8,125):null;
  assert.equal(graph.validate().valid,true);
  return {graph,venues,targets,existing,future,order};
}
const classic=makeWorld();
const relocated=makeWorld({expanded:true});
assert.equal(classic.order.length,5);
assert.equal(relocated.order.length,6);
assert.equal(classic.existing.venue.id,relocated.existing.venue.id);
assert.equal(classic.existing.anchor.id,relocated.existing.anchor.id);
assert.notEqual(classic.existing.target.regionId,relocated.existing.target.regionId);
assert.notEqual(classic.existing.target.districtIndex,relocated.existing.target.districtIndex);
assert.deepEqual(relocated.existing.target.point,[12,232]);
assert.deepEqual(relocated.future.target.point,[-8,125]);
assert.equal(relocated.targets.forRegion('future-garden')[0].venueId,newVenueId);
assert.equal(relocated.graph.routeBetweenAnchors('anchor.portability.arrival',relocated.existing.anchor.id).toAnchorId,classic.existing.anchor.id);
assert.equal(handler.perform(classic.existing.venue),handler.perform(relocated.existing.venue));
assert.equal(handler.perform(relocated.future.venue),newVenueId);

const earned=applyRewardClaim({owner,wallet:20,bag:{},claims:{},claimId,currency:5,items:{postcard:1}});
assert.equal(earned.applied,true);
const raw=encodeSaveRecord({wallet:earned.wallet,bag:earned.bag,completed:{[questId]:true},questStates:{[questId]:{goal:venueId,found:true}},rewardClaims:earned.claims},{owner});
const recovered=decodeSaveRecord(raw);
assert.equal(recovered.ok,true);
assert.equal(recovered.data.questStates[questId].goal,relocated.existing.venue.id);
assert.equal(recovered.data.completed[questId],true);
const repeat=applyRewardClaim({owner,wallet:recovered.data.wallet,bag:recovered.data.bag,claims:recovered.data.rewardClaims,claimId,currency:5,items:{postcard:1}});
assert.equal(repeat.reason,'already-claimed');
assert.equal(recovered.data.wallet,25);
const host=createActivityReservationManager(),guest=createActivityReservationManager();
const booking=host.reserve({actorId:'npc.portability-visitor',planningWindowId:'day.1.hour.10',venueId,capacity:2,nowMinute:600,activityDurationMinutes:10});
assert.equal(booking.status,'reserved');
assert.equal(guest.applySnapshot(host.snapshot()).applied,true);
assert.equal(guest.get(booking.reservation.id).venueId,relocated.existing.venue.id);
assert.equal(relocated.targets.getTarget(guest.get(booking.reservation.id).venueId).point[1],232);
console.log('PASS module-level five-to-six-region relocation, unchanged venue/anchor/quest/reward identity, save recovery and host snapshot; playable runtime gate remains open');
