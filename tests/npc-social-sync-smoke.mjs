import assert from 'node:assert/strict';
import {createNpcSocialSnapshot, readNpcSocialSnapshot} from '../npc-social-sync.js';

const actor = actorId => ({actorId, x: 1, z: 2, yaw: 0});
const group = {
  id: 'social.outing.4.12',
  zone: 0,
  activityId: 'leisure.wildlife-watching',
  venueId: 'venue.wildlands.lookout',
  phase: 'travel',
  participants: [actor('npc.wildlands.alice'), actor('npc.wildlands.bob'), actor('npc.wildlands.cara')]
};
const snapshot = createNpcSocialSnapshot({revision: 3, groupOutings: [group]});
assert.equal(snapshot.groupOutings.length, 1);
assert.equal(snapshot.groupOutings[0].participants.length, 3);
const applied = readNpcSocialSnapshot(snapshot, {afterRevision: 2});
assert.equal(applied.applied, true);
assert.equal(applied.snapshot.groupOutings[0].venueId, group.venueId);
assert.equal(readNpcSocialSnapshot(snapshot, {afterRevision: 3}).applied, false);
const fourGroup = {...group, id: 'social.outing.4.13', participants: [
  actor('npc.wildlands.alice'), actor('npc.wildlands.bob'), actor('npc.wildlands.cara'), actor('npc.wildlands.drew')
]};
assert.equal(createNpcSocialSnapshot({revision: 6, groupOutings: [fourGroup]}).groupOutings[0].participants.length, 4);
assert.equal(createNpcSocialSnapshot({revision: 7, groupOutings: [{...group, activityId: 'leisure.garden-rest'}]}).groupOutings[0].activityId, 'leisure.garden-rest');

assert.throws(() => createNpcSocialSnapshot({revision: 4, groupOutings: [{
  ...group,
  participants: [actor('npc.wildlands.alice'), actor('npc.wildlands.alice'), actor('npc.wildlands.cara')]
}]}), /Duplicate group-outing participant/);
assert.throws(() => createNpcSocialSnapshot({revision: 5, conversations: [{
  id: 'social.conversation.5.1',
  zone: 0,
  topic: 'wildlife',
  participants: [actor('npc.wildlands.alice'), actor('npc.wildlands.bob')]
}], groupOutings: [group]}), /multiple social activities/);
console.log('npc-social-sync-smoke: bounded three-to-four-person projection, stale rejection and overlap validation passed');

