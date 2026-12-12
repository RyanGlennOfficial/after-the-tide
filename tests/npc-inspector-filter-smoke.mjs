import assert from 'node:assert/strict';
import { filterNpcRoster } from '../npc-inspector-filter.js';

const actors = [
  { identityId: 'npc.ada', name: 'Ada', role: 'Visitor', homeRegionId: 'wildlands', routine: { state: 'travel' }, presence: 'current' },
  { identityId: 'npc.ben', name: 'Ben', role: 'Keeper', homeRegionId: 'great-aviary', routine: { state: 'working' }, presence: 'observed' },
  { identityId: 'npc.rae', name: 'Rae', role: 'Visitor', homeRegionId: 'wildlands', route: [[1, 2]], presence: 'offscreen' }
];

assert.deepEqual(filterNpcRoster(actors, { query: 'ada' }).map(actor => actor.identityId), ['npc.ada']);
assert.deepEqual(filterNpcRoster(actors, { query: 'visitor', regionId: 'wildlands' }).map(actor => actor.identityId), ['npc.ada', 'npc.rae']);
assert.deepEqual(filterNpcRoster(actors, { activity: 'working', presence: 'observed' }).map(actor => actor.identityId), ['npc.ben']);
assert.deepEqual(filterNpcRoster(actors, { activity: 'idle', presence: 'offscreen' }).map(actor => actor.identityId), ['npc.rae']);
assert.equal(Object.isFrozen(filterNpcRoster(actors)), true);
assert.throws(() => filterNpcRoster(null), /roster must be an array/);
assert.throws(() => filterNpcRoster(actors, { query: 'x'.repeat(201) }), /search text/);
assert.throws(() => filterNpcRoster(actors, { getRegion: true }), /resolvers/);

console.log('npc-inspector-filter-smoke: search, district, activity, presence, bounds and read-only behavior passed');
