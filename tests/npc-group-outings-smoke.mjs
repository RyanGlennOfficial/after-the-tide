import assert from 'node:assert/strict';
import {createNpcGroupOutingHistory, createNpcGroupOutingPlan, selectNpcGroupInvitee, selectNpcGroupInvitees} from '../npc-group-outings.js';

const a = 'npc.wildlands.alice';
const b = 'npc.wildlands.bob';
const c = 'npc.wildlands.cara';
const d = 'npc.wildlands.drew';
const relations = new Map([
  [`${a}|${c}`, {familiarity: 20, trust: 4}],
  [`${b}|${c}`, {familiarity: 10, trust: 2}],
  [`${a}|${d}`, {familiarity: 20, trust: 4}],
  [`${b}|${d}`, {familiarity: 20, trust: 4}],
  [`${c}|${d}`, {familiarity: 20, trust: 4}]
]);
const relationshipFor = (first, second) => relations.get(`${first}|${second}`) || null;
const hosts = [{id: a, zone: 0, x: 0, z: 0}, {id: b, zone: 0, x: 2, z: 0}];
const invitee = selectNpcGroupInvitee({hosts, topic: 'wildlife', relationshipFor, candidates: [
  {id: c, zone: 0, x: 2.4, z: 0, ready: true, topicScore: 60, sociability: 50},
  {id: d, zone: 0, x: 0.2, z: 0, ready: false, topicScore: 100, sociability: 100}
]});
assert.equal(invitee.id, c, 'only an eligible, trusted third visitor may be invited');
assert.equal(selectNpcGroupInvitee({hosts, topic: 'games', relationshipFor, candidates: [invitee]}), null);
assert.equal(selectNpcGroupInvitee({hosts, topic: 'wildlife', relationshipFor, candidates: [
  {...invitee, zone: 1}
]}), null, 'groups stay within one district');
const fourth = selectNpcGroupInvitees({hosts, topic: 'wildlife', relationshipFor, maxAdditional: 2, candidates: [
  {...invitee, id: c},
  {id: d, zone: 0, x: 0.5, z: 0, ready: true, topicScore: 55, sociability: 40}
]});
assert.deepEqual(fourth.map(row => row.id), [c, d], 'a fourth member requires pairwise trust with the whole group');

const plan = createNpcGroupOutingPlan({participants: [a, b, c], topic: 'wildlife',
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', capacity: 3,
  planningWindowId: 'social.outing.1.7', nowMinute: 540});
assert.deepEqual(plan.participants, [a, b, c]);
assert.equal(createNpcGroupOutingPlan({participants: [a, b], topic: 'wildlife',
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', capacity: 3,
  planningWindowId: 'social.outing.1.7', nowMinute: 540}), null);
const fourPlan = createNpcGroupOutingPlan({participants: [a, b, c, d], topic: 'wildlife',
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', capacity: 4,
  planningWindowId: 'social.outing.1.8', nowMinute: 540});
assert.equal(fourPlan.participants.length, 4);
const gardenPlan = createNpcGroupOutingPlan({participants: [a, b, c], topic: 'exploring',
  activityId: 'leisure.garden-rest', venueId: 'venue.wildlands.garden-rest', capacity: 3,
  planningWindowId: 'social.outing.1.9', nowMinute: 540});
assert.equal(gardenPlan.activityId, 'leisure.garden-rest');

const history = createNpcGroupOutingHistory();
assert.equal(history.record({outingId: 'social.outing.1.8', participants: [a, b, c],
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', minute: 550, state: 'planned'}), true);
assert.equal(history.record({outingId: 'social.outing.1.8', participants: [a, b, c],
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', minute: 551, state: 'completed'}), true, 'outcomes replace planned intent');
assert.equal(history.record({outingId: 'social.outing.1.7', participants: [a, b, c],
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', minute: 552, state: 'completed'}), true);
assert.equal(history.record({outingId: 'social.outing.1.7', participants: [a, b, c],
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', minute: 552, state: 'completed'}), false, 'history writes are replay-safe');
const restored = createNpcGroupOutingHistory();
assert.equal(restored.restore(history.snapshot()), true);
assert.equal(restored.historyForActor(c).length, 2);
const pending = createNpcGroupOutingHistory();
pending.record({outingId: 'social.outing.1.9', participants: [a, b, c],
  activityId: 'leisure.refreshment', venueId: 'venue.wildlands.cafe', minute: 553, state: 'planned'});
const recovered = createNpcGroupOutingHistory();
assert.equal(recovered.restore(pending.snapshot()), true);
assert.equal(recovered.historyForActor(c)[0].state, 'reloaded-abandoned');
console.log('npc-group-outings-smoke: trust-gated selection, plan validation and replay-safe history restore passed');
