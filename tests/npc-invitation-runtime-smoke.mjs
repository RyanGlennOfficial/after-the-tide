import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createNpcContactBook} from '../npc-communications.js';
import {createNpcMessageBook} from '../npc-messaging.js';
import {createNpcInvitationBook, reserveInvitationPair, scheduleAllowsInvitation} from '../npc-invitations.js';
import {createActivityReservationManager} from '../activity-reservations.js';
import {createNpcScheduleRegistry} from '../npc-schedule.js';

// Execute the production adapter itself with a small, deterministic park and real
// reservation, schedule, contact, message and invitation services.
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const begin = html.indexOf('function phoneMeetDistance(');
const end = html.indexOf('function phoneReplyContext(', begin);
assert.ok(begin >= 0 && end > begin, 'the live invitation adapter is present');
const adapter = html.slice(begin, end);
const actorId = 'npc.wildlands.maya.fern';
const venueId = 'venue.wildlands.garden';

function makeWorld({invitationSave, messageSave, atMinute = 600} = {}) {
  const contacts = createNpcContactBook();
  contacts.add({actorId, displayName: 'Maya', role: 'Visitor', homeRegionId: 'wildlands', addedAtMinute: 100});
  const messages = createNpcMessageBook({contacts});
  if (messageSave) messages.restore(messageSave);
  else messages.receiveNpc({actorId, body: 'Welcome!', absoluteMinute: 100});
  const invitations = createNpcInvitationBook({contacts});
  if (invitationSave) invitations.restore(invitationSave);
  const reservations = createActivityReservationManager();
  const schedules = createNpcScheduleRegistry();
  schedules.registerSchedule(actorId, {entries: [
    {id: 'leisure', activityId: 'leisure.garden-rest', days: [0], startMinute: 0, durationMinutes: 1440, commitment: 'flexible'}
  ]});
  const actor = {identityId: actorId, name: 'Maya', role: 'Visitor', zone: 0, activityProfile: {}, speed: 1,
    g: {position: {x: 0, z: 0}}, route: [], routine: {state: 'waiting', reservationId: ''}, scheduleRoleIds: []};
  const target = {venueId, activityId: 'leisure.garden-rest', task: 'rest', pt: [12, 0], face: null};
  const venue = {id: venueId, name: 'Quiet garden', capacity: 2};
  const relationship = {affinity: 0, visits: 1};
  const ctx = {
    reserveInvitationPair, scheduleAllowsInvitation, phoneContacts: contacts, phoneMessages: messages,
    phoneInvitations: invitations, activityReservations: reservations, npcSchedules: schedules,
    people: [actor], zone: 0, x: -5, z: 0, admission: {}, netPeer: null, saveWriteBlocked: false,
    nowMinute: atMinute, simulationTime: 1000, GAME_MINUTES_PER_REAL_SECOND: .2,
    phoneMeetRuntime: null, destination: null, navRoute: [], navRecalc: 0,
    modalKind: '', activePhoneThread: null, notices: [], saved: 0,
    devIsActive: () => false, valid: () => true, npcOutingWindow: () => true,
    npcOutingActor: () => ({id: actorId}), activityTargetsForActor: () => [target],
    venueRegistry: {getVenue: id => id === venueId ? venue : null, isCapabilityRunnable: () => true,
      findCompatibleVenues: () => [{venue}]},
    npcOutingPointClear: () => true, routeTo: (_zone, _from, point) => [point],
    routineRouteDistance: (o, path) => Math.hypot(path[0][0] - o.g.position.x, path[0][1] - o.g.position.z),
    routinePlanningWindowId: () => 'test.window', recordRoutineEvent: () => {}, routineProp: () => {},
    relationship: () => relationship, scheduledEventForActor: () => null,
    clockText: n => String(n), notice: text => ctx.notices.push(text),
    saveLife: () => {ctx.saved++; return true}, messageThreadPanel: () => {}, $: () => ({hidden: true})
  };
  ctx.routineAbsoluteMinute = () => ctx.nowMinute;
  vm.createContext(ctx);
  vm.runInContext(adapter, ctx, {filename: 'index.html invitation adapter'});
  return {ctx, actor, target, contacts, messages, invitations, reservations, relationship};
}

const first = makeWorld();
first.ctx.phoneMeetOffer(actorId);
const invitation = first.invitations.active();
assert.equal(invitation.status, 'offered');
assert.match(first.messages.get(actorId).messages.at(-1).body, /Quiet garden/);
first.ctx.nowMinute++;
first.ctx.phoneMeetRespond(invitation.id, true);
assert.equal(first.invitations.active().status, 'accepted');
assert.equal(first.reservations.snapshot({activeOnly: true}).reservations.length, 2);
assert.equal(first.actor.routine.state, 'travel');
assert.equal(first.ctx.destination.invitationId, invitation.id);
const npcPoint = first.ctx.phoneMeetRuntime.npcPoint;
first.actor.g.position.x = npcPoint[0]; first.actor.g.position.z = npcPoint[1];
first.ctx.x = first.target.pt[0]; first.ctx.z = first.target.pt[1];
first.ctx.nowMinute = invitation.startMinute - 1;
first.ctx.phoneMeetTick();
assert.equal(first.actor.routine.state, 'waiting-slot');
first.ctx.nowMinute = invitation.startMinute;
first.ctx.phoneMeetTick();
assert.equal(first.ctx.phoneMeetRuntime.phase, 'active');
first.ctx.nowMinute = invitation.endMinute;
first.ctx.phoneMeetTick();
assert.equal(first.invitations.forActor(actorId).status, 'completed');
assert.equal(first.relationship.affinity, 1);
assert.equal(first.reservations.snapshot({activeOnly: true}).reservations.length, 0);
first.ctx.phoneMeetTick();
assert.equal(first.relationship.affinity, 1, 'repeated ticks cannot award the same meet-up twice');

const beforeReload = makeWorld();
beforeReload.ctx.phoneMeetOffer(actorId);
const second = beforeReload.invitations.active();
beforeReload.ctx.nowMinute++;
beforeReload.ctx.phoneMeetRespond(second.id, true);
const afterReload = makeWorld({invitationSave: beforeReload.invitations.snapshot(),
  messageSave: beforeReload.messages.snapshot(), atMinute: beforeReload.ctx.nowMinute});
afterReload.ctx.phoneMeetTick();
assert.equal(afterReload.invitations.active().status, 'accepted');
assert.equal(afterReload.reservations.snapshot({activeOnly: true}).reservations.length, 2, 'a valid accepted plan reclaims both slots after reload');
assert.equal(afterReload.actor.routine.state, 'travel');
afterReload.ctx.phoneMeetEnd('cancelled', 'player-cancelled');
assert.equal(afterReload.reservations.snapshot({activeOnly: true}).reservations.length, 0);
assert.equal(afterReload.actor.routine.state, 'waiting');
assert.equal(afterReload.invitations.forActor(actorId).status, 'cancelled');

const blocked = makeWorld();
blocked.ctx.phoneMeetOffer(actorId);
const third = blocked.invitations.active();
blocked.ctx.nowMinute++;
blocked.ctx.phoneMeetRespond(third.id, true);
blocked.contacts.setPreferences(actorId, {blocked: true});
blocked.ctx.phoneMeetTick();
assert.equal(blocked.invitations.active(), null);
assert.equal(blocked.reservations.snapshot({activeOnly: true}).reservations.length, 0);

const joined = makeWorld();
joined.ctx.phoneMeetOffer(actorId);
const fourth = joined.invitations.active();
joined.ctx.nowMinute++;
joined.ctx.phoneMeetRespond(fourth.id, true);
joined.ctx.netPeer = {};
joined.ctx.phoneMeetTick();
assert.equal(joined.invitations.active(), null, 'joining co-op cancels a solo commitment safely');
assert.equal(joined.reservations.snapshot({activeOnly: true}).reservations.length, 0);

const joinedBeforeResponse = makeWorld();
joinedBeforeResponse.ctx.phoneMeetOffer(actorId);
joinedBeforeResponse.ctx.netPeer = {};
joinedBeforeResponse.ctx.phoneMeetTick();
assert.equal(joinedBeforeResponse.invitations.active(), null, 'joining co-op also cancels an unanswered solo offer');

const occupiedActor = makeWorld();
occupiedActor.reservations.reserve({actorId, planningWindowId: 'other.activity', venueId: 'venue.other',
  capacity: 2, nowMinute: 600, activityDurationMinutes: 10});
assert.equal(occupiedActor.ctx.phoneMeetPlan(actorId), null, 'an existing ledger reservation blocks an offer even if a routine looks idle');

const missed = makeWorld();
missed.ctx.phoneMeetOffer(actorId);
const fifth = missed.invitations.active();
missed.ctx.nowMinute++;
missed.ctx.phoneMeetRespond(fifth.id, true);
missed.ctx.nowMinute = fifth.endMinute;
missed.ctx.phoneMeetTick();
assert.equal(missed.invitations.forActor(actorId).status, 'missed');
assert.equal(missed.relationship.affinity, 0, 'a missed meet-up cannot grant relationship credit');
assert.equal(missed.reservations.snapshot({activeOnly: true}).reservations.length, 0);

const lost = makeWorld();
lost.ctx.phoneMeetOffer(actorId);
const sixth = lost.invitations.active();
lost.ctx.nowMinute++;
lost.ctx.phoneMeetRespond(sixth.id, true);
lost.actor.g.position.x = lost.ctx.phoneMeetRuntime.npcPoint[0];
lost.actor.g.position.z = lost.ctx.phoneMeetRuntime.npcPoint[1];
lost.ctx.x = lost.target.pt[0]; lost.ctx.z = lost.target.pt[1];
lost.ctx.nowMinute = sixth.startMinute - 1;
lost.ctx.phoneMeetTick();
lost.ctx.nowMinute = sixth.startMinute;
lost.ctx.phoneMeetTick();
lost.reservations.release(lost.ctx.phoneMeetRuntime.playerReservationId, 'test-lost');
lost.ctx.nowMinute = sixth.endMinute;
lost.ctx.phoneMeetTick();
assert.equal(lost.invitations.forActor(actorId).status, 'missed', 'a lost booking cannot count as a completed meet-up');
assert.equal(lost.relationship.affinity, 0);

const recoveryFailed = makeWorld({invitationSave: beforeReload.invitations.snapshot(),
  messageSave: beforeReload.messages.snapshot(), atMinute: second.startMinute});
recoveryFailed.ctx.phoneMeetTick();
assert.equal(recoveryFailed.invitations.forActor(actorId).status, 'cancelled', 'an unrecoverable old route is not falsely promised');
assert.equal(recoveryFailed.reservations.snapshot({activeOnly: true}).reservations.length, 0);
console.log('The live meet-up adapter books, routes, completes, restores and cancels against real reservation services.');
