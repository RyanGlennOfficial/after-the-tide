import assert from 'node:assert/strict';
import {createNpcContactBook} from '../npc-communications.js';
import {createActivityReservationManager} from '../activity-reservations.js';
import {createNpcScheduleRegistry} from '../npc-schedule.js';
import {createNpcInvitationBook, reserveInvitationPair, reserveInvitationGroup, scheduleAllowsInvitation} from '../npc-invitations.js';

const actorId = 'npc.wildlands.maya.fern';
const contacts = createNpcContactBook();
contacts.add({actorId, displayName: 'Maya', role: 'Visitor', homeRegionId: 'wildlands', addedAtMinute: 100});
const schedules = createNpcScheduleRegistry();
schedules.registerSchedule(actorId, {entries: [
  {id: 'leisure', activityId: 'leisure.walk', days: [0], startMinute: 100, durationMinutes: 200, commitment: 'flexible', priority: 90},
  {id: 'shift', activityId: 'work.shift', days: [0], startMinute: 160, durationMinutes: 20, commitment: 'hard', priority: 10}
]});
const occurrences = schedules.inspect(actorId, 110, {isRunnable: () => true}).week;
assert.equal(scheduleAllowsInvitation(occurrences, 110, 150), true);
assert.equal(scheduleAllowsInvitation(occurrences, 110, 161), false, 'a lower-priority hard commitment blocks any overlapping meeting');
assert.equal(scheduleAllowsInvitation(occurrences, 110, 301), false, 'the whole meeting needs a real flexible schedule window');

let book = createNpcInvitationBook({contacts});
const offer = book.offer({actorId, venueId: 'venue.garden', createdAtMinute: 110, expiresAtMinute: 115, startMinute: 130, endMinute: 140});
assert.equal(offer.ok, true);
assert.equal(book.offer({actorId, venueId: 'venue.garden', createdAtMinute: 110, expiresAtMinute: 115, startMinute: 130, endMinute: 140}).reason, 'active-invitation');
const manager = createActivityReservationManager();
const claim = row => reserveInvitationPair({manager, invitation: row, nowMinute: 112, npcTravelMinutes: 4, playerTravelMinutes: 6, capacity: 2, isOpenAt: () => true});
const accepted = book.accept(offer.invitation.id, 112, claim);
assert.equal(accepted.ok, true);
assert.equal(manager.get(accepted.commitment.npcReservationId).startMinute, 130);
assert.equal(manager.get(accepted.commitment.playerReservationId).startMinute, 130);
assert.equal(manager.snapshot({activeOnly: true}).reservations.length, 2);
assert.equal(book.accept(offer.invitation.id, 112, claim).reason, 'not-offered', 'an accepted invitation cannot reserve twice');
const saved = book.snapshot();
book = createNpcInvitationBook({contacts});
assert.equal(book.restore(saved), true);
assert.equal(book.active().status, 'accepted', 'the accepted plan survives a personal save round trip');
assert.equal(book.finish(offer.invitation.id, 'completed', 140), true);
assert.equal(book.finish(offer.invitation.id, 'completed', 140), false, 'completion is idempotent');

const next = book.offer({actorId, venueId: 'venue.garden', createdAtMinute: 150, expiresAtMinute: 155, startMinute: 170, endMinute: 180});
assert.equal(book.accept(next.invitation.id, 155, () => ({ok: true})).reason, 'expired');
assert.equal(book.forActor(actorId).status, 'expired');
const declining = book.offer({actorId, venueId: 'venue.garden', createdAtMinute: 160, expiresAtMinute: 165, startMinute: 180, endMinute: 190});
assert.equal(book.finish(declining.invitation.id, 'declined', 161), true);

const crowded = createActivityReservationManager();
crowded.reserve({actorId: 'npc.blocker', planningWindowId: 'test.slot', venueId: 'venue.garden', capacity: 2, nowMinute: 200, activityDurationMinutes: 10, arrivalBufferMinutes: 10});
const crowdedPlan = {id: 'invitation.9', actorId, venueId: 'venue.garden', startMinute: 210, endMinute: 220};
assert.equal(reserveInvitationPair({manager: crowded, invitation: crowdedPlan, nowMinute: 200, npcTravelMinutes: 2, playerTravelMinutes: 2, capacity: 2, isOpenAt: () => true}).ok, false);
assert.equal(crowded.snapshot({activeOnly: true}).reservations.length, 1, 'a failed two-person booking rolls back the first new slot');
assert.equal(reserveInvitationPair({manager: crowded, invitation: crowdedPlan, nowMinute: 209, npcTravelMinutes: 2, playerTravelMinutes: 2, capacity: 2, isOpenAt: () => true}).reason, 'unreachable');
const errorManager = createActivityReservationManager();
let attempts = 0;
const throwingManager = {reserve: options => {if (++attempts === 2) throw new Error('venue changed'); return errorManager.reserve(options)},
  release: (...args) => errorManager.release(...args)};
assert.equal(reserveInvitationPair({manager: throwingManager, invitation: crowdedPlan, nowMinute: 200, npcTravelMinutes: 2, playerTravelMinutes: 2, capacity: 2, isOpenAt: () => true}).reason, 'reservation-error');
assert.equal(errorManager.snapshot({activeOnly: true}).reservations.length, 0, 'an exception during the second claim rolls back the first');

const shared = {manager:crowded, invitation:crowdedPlan, nowMinute:200, npcTravelMinutes:2,
  playerTravelMinutes:3, partnerTravelMinutes:7, capacity:3, isOpenAt:()=>true};
assert.equal(reserveInvitationGroup(shared).reason, 'partner-unavailable');
assert.deepEqual(crowded.snapshot({activeOnly:true}).reservations.map(r=>r.actorId), ['npc.blocker'],
  'all new seats roll back if the third place is taken');
assert.equal(reserveInvitationGroup({...shared, partnerTravelMinutes:11}).reason, 'unreachable');
assert.equal(reserveInvitationGroup({...shared, capacity:2}).ok, false);
const group = reserveInvitationGroup({...shared, capacity:4});
assert.equal(group.ok, true);
assert.equal(crowded.get(group.partnerReservationId).estimatedArrivalMinute, 207);
assert.deepEqual([group.npcReservationId,group.playerReservationId,group.partnerReservationId]
  .map(id=>crowded.get(id).startMinute), [210,210,210]);

const pending = book.offer({actorId, venueId: 'venue.garden', createdAtMinute: 200, expiresAtMinute: 205, startMinute: 220, endMinute: 230});
contacts.setPreferences(actorId, {blocked: true});
const blockedSave = book.snapshot();
const blockedBook = createNpcInvitationBook({contacts});
assert.equal(blockedBook.restore(blockedSave), true);
assert.equal(blockedBook.active(), null);
assert.equal(blockedBook.forActor(actorId).reason, 'blocked', 'a blocked contact cannot restore an active invitation');
assert.equal(book.accept(pending.invitation.id, 201, () => ({ok: true})).reason, 'blocked');
console.log('Invitations honor full schedule windows, atomic capacity, expiry, consent and save recovery.');
