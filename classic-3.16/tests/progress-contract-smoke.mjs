import assert from 'node:assert/strict';
import {createProgressSnapshot, progressMatchesLegacyState, PROGRESS_FORMAT} from '../progress-contract.js';
import {createOwnershipRef} from '../identity-contract.js';

const owner = createOwnershipRef('player.progress-test', 'personal');
const completed = {'quest.old|visitor': true, 'stamp-meadow-01': true, 'secret.deep-room': {found: true, visits: 2}};
const questStates = {
  'quest.photo.red-panda': {found: true, pinned: true, goal: 'habitat.red-panda', arrived: false, acceptedAt: 1234},
  'quest.visit.cafe': {found: true, pinned: false, goal: null, arrived: true, acceptedAt: 99}
};
const snapshot = createProgressSnapshot(completed, questStates, owner);
assert.equal(snapshot.format, PROGRESS_FORMAT);
assert.deepEqual(snapshot.owner, owner);
assert.deepEqual(snapshot.completionFlags.map(x => x.id), Object.keys(completed).sort());
assert.deepEqual(snapshot.activeQuests.map(x => x.id), Object.keys(questStates).sort());
assert(snapshot.completionFlags.every(x => x.ownerId === owner.id));
assert(snapshot.activeQuests.every(x => x.ownerId === owner.id));
assert.equal(progressMatchesLegacyState(snapshot, completed, questStates, owner), true);

const reordered = JSON.parse(JSON.stringify(snapshot));
reordered.activeQuests[0].state = Object.fromEntries(Object.entries(reordered.activeQuests[0].state).reverse());
assert.equal(progressMatchesLegacyState(reordered, completed, questStates, owner), true, 'object property order is not progress drift');
for (const mutate of [
  s => { s.completionFlags[0].value = false; },
  s => { s.activeQuests[0].ownerId = 'player.someone-else'; },
  s => { s.activeQuests.reverse(); },
  s => { s.owner.id = 'player.someone-else'; }
]) {
  const invalid = JSON.parse(JSON.stringify(snapshot));
  mutate(invalid);
  assert.equal(progressMatchesLegacyState(invalid, completed, questStates, owner), false);
}
assert.equal(progressMatchesLegacyState(snapshot, {...completed, 'stamp-new': true}, questStates, owner), false);
assert.throws(() => createProgressSnapshot({}, {'': {found: true}}, owner), /cannot be empty/);
assert.throws(() => createProgressSnapshot({'bad': Number.NaN}, {}, owner), /finite, acyclic JSON data/);
console.log('Progress contract checks passed: stable quest/activity keys, owner matching, exact legacy projections, and malformed state rejection.');
