import assert from 'node:assert/strict';
import { createActivityReservationManager } from '../activity-reservations.js';

const manager = createActivityReservationManager();
const first = manager.reserve({
  actorId: 'npc.visitor.one', planningWindowId: 'park-day.2.hour.8', venueId: 'venue.wildlife.lookout',
  capacity: 1, nowMinute: 600, travelDistance: 10, travelSpeed: 1, simulatedMinutesPerRealSecond: 0.2,
  activityDurationMinutes: 10, arrivalBufferMinutes: 2
});
assert.equal(first.status, 'reserved');
assert.equal(first.reservation.estimatedArrivalMinute, 602, 'travel time uses the simulated-minute rate');
assert.equal(first.reservation.startMinute, 604, 'arrival buffer is reserved after estimated travel');
assert.equal(first.reservation.endMinute, 614);
assert.equal(Object.isFrozen(first.reservation), true);

const repeat = manager.reserve({
  actorId: 'npc.visitor.one', planningWindowId: 'park-day.2.hour.8', venueId: 'venue.wildlife.lookout',
  capacity: 1, nowMinute: 600, activityDurationMinutes: 10
});
assert.equal(repeat.status, 'already-reserved', 'retries are idempotent for one actor/window/venue');
const doubleBook = manager.reserve({
  actorId: 'npc.visitor.one', planningWindowId: 'park-day.2.hour.9', venueId: 'venue.refreshment.counter',
  capacity: 2, nowMinute: 605, activityDurationMinutes: 5
});
assert.equal(doubleBook.status, 'actor-busy', 'one actor cannot hold overlapping flexible reservations');

const second = manager.reserve({
  actorId: 'npc.visitor.two', planningWindowId: 'park-day.2.hour.8', venueId: 'venue.wildlife.lookout',
  capacity: 1, nowMinute: 600, activityDurationMinutes: 10, arrivalBufferMinutes: 0,
  maxWaitMinutes: 30, slotStepMinutes: 5
});
assert.equal(second.status, 'reserved');
assert.equal(second.reservation.startMinute, 615, 'the next slot starts after a capacity-one interval ends');

assert.equal(manager.arrive(first.reservation.id, 603).ok, true, 'actors may arrive inside their planned buffer');
assert.equal(manager.start(first.reservation.id, 603).reason, 'reservation-not-open');
assert.equal(manager.start(first.reservation.id, 604).ok, true);
assert.equal(manager.complete(first.reservation.id, 606).reservation.state, 'completed');
assert.equal(manager.snapshot({ activeOnly: true }).reservations.some(record => record.id === first.reservation.id), false, 'network snapshots can omit terminal history');

const unavailable = manager.reserve({
  actorId: 'npc.visitor.three', planningWindowId: 'park-day.2.hour.8', venueId: 'venue.wildlife.lookout',
  capacity: 1, nowMinute: 606, activityDurationMinutes: 10, arrivalBufferMinutes: 0,
  maxWaitMinutes: 0
});
assert.equal(unavailable.status, 'unavailable', 'a full venue returns a safe unavailable result');
assert.equal(manager.release(second.reservation.id, 'travel-failed').reservation.state, 'released');

const openingWindow = manager.reserve({
  actorId: 'npc.visitor.hours', planningWindowId: 'park-day.2.hour.13', venueId: 'venue.lantern.stage',
  capacity: 2, nowMinute: 800, activityDurationMinutes: 5, arrivalBufferMinutes: 0,
  maxWaitMinutes: 20, slotStepMinutes: 5, isOpenAt: startMinute => startMinute >= 810
});
assert.equal(openingWindow.status, 'reserved');
assert.equal(openingWindow.reservation.startMinute, 810, 'reservation search rechecks venue opening hours at arrival time');

const moveBlocker = manager.reserve({
  actorId: 'npc.visitor.blocker', planningWindowId: 'park-day.2.hour.10', venueId: 'venue.movable.destination',
  capacity: 1, nowMinute: 730, activityDurationMinutes: 5, arrivalBufferMinutes: 0
});
const movable = manager.reserve({
  actorId: 'npc.visitor.movable', planningWindowId: 'park-day.2.hour.10', venueId: 'venue.movable.source',
  capacity: 1, nowMinute: 720, activityDurationMinutes: 5, arrivalBufferMinutes: 0
});
assert.equal(moveBlocker.status, 'reserved');
assert.equal(movable.status, 'reserved');
const blockedMove = manager.reschedule(movable.reservation.id, {
  venueId: 'venue.movable.destination', startMinute: moveBlocker.reservation.startMinute, endMinute: moveBlocker.reservation.endMinute
});
assert.equal(blockedMove.reason, 'capacity-window-full', 'rescheduling cannot overbook the destination venue');
const moved = manager.reschedule(movable.reservation.id, {
  venueId: 'venue.movable.destination', startMinute: 740
});
assert.equal(moved.ok, true, 'an active reservation can move to a later venue/time slot');
assert.equal(moved.reservation.id, movable.reservation.id, 'rescheduling preserves the stable reservation ID');
assert.equal(moved.reservation.venueId, 'venue.movable.destination');
assert.equal(moved.reservation.startMinute, 740);
assert.equal(moved.reservation.endMinute, 745, 'omitting the end keeps the original duration');

const rerouting = manager.reserve({
  actorId: 'npc.visitor.rerouting', planningWindowId: 'park-day.2.hour.11', venueId: 'venue.rerouting.source',
  capacity: 1, nowMinute: 770, activityDurationMinutes: 10, arrivalBufferMinutes: 0
});
assert.equal(manager.arrive(rerouting.reservation.id, 770).ok, true);
assert.equal(manager.start(rerouting.reservation.id, 770).ok, true);
const rerouted = manager.reschedule(rerouting.reservation.id, {
  venueId: 'venue.rerouting.destination', startMinute: 780
});
assert.equal(rerouted.ok, true);
assert.equal(rerouted.reservation.state, 'reserved', 'a venue move returns an in-progress booking to the travel lifecycle');
assert.equal(rerouted.reservation.arrivedAtMinute, null);
assert.equal(rerouted.reservation.startedAtMinute, null);

const expiring = manager.reserve({
  actorId: 'npc.visitor.four', planningWindowId: 'park-day.2.hour.8', venueId: 'venue.garden',
  capacity: 2, nowMinute: 700, activityDurationMinutes: 5
});
assert.equal(expiring.status, 'reserved');
assert.equal(manager.expire(expiring.reservation.endMinute), 1, 'uncompleted reservations expire at the end of their slot');
assert.equal(manager.get(expiring.reservation.id).state, 'expired');

const host = createActivityReservationManager();
const hostReservation = host.reserve({
  actorId: 'npc.sync.test', planningWindowId: 'shared.day.1.slot.1', venueId: 'venue.shared',
  capacity: 1, nowMinute: 60, activityDurationMinutes: 10
});
const guest = createActivityReservationManager();
assert.equal(guest.applySnapshot(host.snapshot()).applied, true, 'a guest can consume a newer host snapshot');
assert.equal(guest.get(hostReservation.reservation.id).state, 'reserved');
assert.equal(guest.applySnapshot(host.snapshot()).reason, 'stale-snapshot');

const conflict = {
  schema: 1, revision: host.snapshot().revision + 1,
  reservations: [
    hostReservation.reservation,
    { ...hostReservation.reservation, id: 'reservation.npc.sync.two.shared', actorId: 'npc.sync.two' }
  ]
};
assert.equal(guest.applySnapshot(conflict).reason, 'snapshot-capacity-conflict', 'invalid host snapshots cannot overbook capacity');

assert.throws(() => manager.reserve({ actorId: 'Bad ID', planningWindowId: 'slot.one', venueId: 'venue.one', capacity: 1, nowMinute: 0, activityDurationMinutes: 1 }), /stable lowercase ID/);
assert.throws(() => manager.reserve({ actorId: 'npc.valid', planningWindowId: 'slot.one', venueId: 'venue.one', capacity: 0, nowMinute: 0, activityDurationMinutes: 1 }), /positive integer/);
console.log('activity-reservations-smoke: lifecycle, travel buffer, capacity, bounded expiry and snapshot checks passed');
