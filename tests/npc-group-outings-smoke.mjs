import assert from 'node:assert/strict';
import {createNpcGroupOutingPlan, selectNpcGroupInvitee} from '../npc-group-outings.js';

const a = 'npc.wildlands.alice';
const b = 'npc.wildlands.bob';
const c = 'npc.wildlands.cara';
const d = 'npc.wildlands.drew';
const relations = new Map([
  [`${a}|${c}`, {familiarity: 20, trust: 4}],
  [`${b}|${c}`, {familiarity: 10, trust: 2}],
  [`${a}|${d}`, {familiarity: 20, trust: 4}],
  [`${b}|${d}`, {familiarity: 20, trust: 4}]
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

const plan = createNpcGroupOutingPlan({participants: [a, b, c], topic: 'wildlife',
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', capacity: 3,
  planningWindowId: 'social.outing.1.7', nowMinute: 540});
assert.deepEqual(plan.participants, [a, b, c]);
assert.equal(createNpcGroupOutingPlan({participants: [a, b], topic: 'wildlife',
  activityId: 'leisure.wildlife-watching', venueId: 'venue.wildlands.lookout', capacity: 3,
  planningWindowId: 'social.outing.1.7', nowMinute: 540}), null);
console.log('npc-group-outings-smoke: trust-gated invitee selection, district bounds and three-person plan validation passed');
