import assert from 'node:assert/strict';
import { createNpcActivitySnapshot, readNpcActivitySnapshot } from '../npc-activity-sync.js';

const moving = {
  actorId: 'npc.visitor.wildlands.one', zone: 0, x: 8.25, z: 42.5, yaw: 1.2,
  state: 'travel', task: 'camera', activityId: 'leisure.wildlife-watching',
  venueId: 'venue.routine.wildlands.wildlife.bison-overlook', targetX: 10, targetZ: 50,
  faceX: 10, faceZ: 50, reservationId: 'reservation.npc.visitor.wildlands.one.slot.one.venue.one',
  reservationState: 'reserved', reservationStartMinute: 604, planningWindowId: 'park-day.2.hour.8'
};
const snapshot = createNpcActivitySnapshot([moving], 4);
assert.equal(snapshot.schema, 1);
assert.equal(snapshot.actors[0].actorId, moving.actorId);
assert.equal(Object.isFrozen(snapshot.actors[0]), true);
assert.equal(readNpcActivitySnapshot(snapshot, { afterRevision: 3 }).applied, true);
assert.equal(readNpcActivitySnapshot(snapshot, { afterRevision: 4 }).reason, 'stale-snapshot');
const garden = createNpcActivitySnapshot([{...moving, state:'working', task:'rest', activityId:'leisure.garden-rest'}], 5);
assert.equal(readNpcActivitySnapshot(garden, {afterRevision:4}).snapshot.actors[0].task, 'rest');

assert.throws(() => createNpcActivitySnapshot([moving, moving], 5), /duplicate actors/);
assert.throws(() => createNpcActivitySnapshot([{ ...moving, state: 'teleport' }], 5), /state is invalid/);
assert.throws(() => createNpcActivitySnapshot([{ ...moving, x: Infinity }], 5), /position is invalid/);
assert.throws(() => createNpcActivitySnapshot([{ ...moving, venueId: 'Venue One' }], 5), /stable ID/);
assert.equal(readNpcActivitySnapshot({ ...snapshot, actors: [{ ...moving, task: 'bowling' }], revision: 5 }, { afterRevision: 4 }).reason, 'invalid-actor-state');
assert.equal(readNpcActivitySnapshot({ schema: 1, revision: 5, actors: Array(65).fill(moving) }, { afterRevision: 4 }).reason, 'invalid-snapshot');

const idle = createNpcActivitySnapshot([{ actorId: moving.actorId, zone: 0, x: 1, z: 1, yaw: 0, state: 'waiting' }], 5);
assert.equal(idle.actors[0].activityId, null, 'safe idle state carries no phantom activity');
for(const actorId of ['player.private-owner','resident.miniature.one','dollhouse.resident.one','entity.vehicle.private','fishing.session.one','npc.'+'x'.repeat(160)]){
  assert.throws(()=>createNpcActivitySnapshot([{...moving,actorId}],6),/identity or district/);
  assert.equal(readNpcActivitySnapshot({schema:1,revision:6,actors:[{...moving,actorId}]},{afterRevision:5}).applied,false);
}
const clean=createNpcActivitySnapshot([{...moving,dollhouse:{version:14},easel:{placement:'private'},wallet:99,playerCar:{id:'private'},fishing:{session:'private'}}],6).actors[0];
for(const field of ['dollhouse','easel','wallet','playerCar','fishing'])assert.equal(Object.hasOwn(clean,field),false);
console.log('npc-activity-sync-smoke: host snapshot validation, monotonic revisions and idle state passed');
