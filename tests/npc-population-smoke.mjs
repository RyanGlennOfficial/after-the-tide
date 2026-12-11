import assert from 'node:assert/strict';
import { createWorldGraph } from '../world-graph.js';
import { createNpcPopulationRegistry } from '../npc-population.js';

const graph = createWorldGraph();
graph.registerRegion({ id: 'wildlands', name: 'Wildlands', eraId: 'ratlaw.present', levelId: 'park.surface', bounds: { minX: -10, maxX: 10, minZ: 0, maxZ: 20 } });
const population = createNpcPopulationRegistry({ worldGraph: graph });
population.registerActor({ id: 'npc.wildlands.maya.visitor', homeRegionId: 'wildlands', kind: 'visitor', roles: ['visit.public'], mobilityPolicy: 'connected-public' });
population.registerActor({ id: 'npc.wildlands.finn.keeper', homeRegionId: 'wildlands', kind: 'staff', roles: ['visit.public', 'staff.keeper'], mobilityPolicy: 'connected-public', availability: [{ days: [0, 1, 2, 3, 4], startMinute: 480, endMinute: 1020 }] });
population.registerActor({ id: 'npc.wildlands.sol.performer', homeRegionId: 'wildlands', kind: 'performer', roles: ['visit.public', 'perform.live-music'], mobilityPolicy: 'connected-public' });
population.registerActor({ id: 'npc.wildlands.ranger.local', homeRegionId: 'wildlands', kind: 'staff', roles: ['staff.ranger'], mobilityPolicy: 'home-only' });
assert.equal(population.eligibleActors('wildlands', { day: 1, minute: 600 }).length, 4, 'current-home actors remain eligible');
assert.equal(population.eligibleActors('wildlands', { day: 6, minute: 1200, role: 'staff.keeper' }).length, 0, 'weekly staff availability is respected');

graph.registerRegion({ id: 'future-boardwalk', name: 'Future Boardwalk', eraId: 'ratlaw.present', levelId: 'park.surface', bounds: { minX: 12, maxX: 30, minZ: 0, maxZ: 20 } });
graph.registerLink({ id: 'wildlands.future-boardwalk', from: 'wildlands', to: 'future-boardwalk' });
const futureVisitors = population.eligibleActors('future-boardwalk', { day: 1, minute: 600, role: 'visit.public' });
assert.deepEqual(futureVisitors.map(actor => actor.id), ['npc.wildlands.finn.keeper', 'npc.wildlands.maya.visitor', 'npc.wildlands.sol.performer'], 'previously registered profiles can visit a later connected public district');
assert.deepEqual(population.eligibleActors('future-boardwalk', { day: 1, minute: 600, role: 'perform.live-music' }).map(actor => actor.id), ['npc.wildlands.sol.performer'], 'future districts can query compatible performer roles');
assert.equal(population.eligibleActors('future-boardwalk', { day: 1, minute: 600, role: 'visit.public', excludeActorIds: ['npc.wildlands.maya.visitor'] }).some(actor => actor.id === 'npc.wildlands.maya.visitor'), false, 'the caller can prevent duplicate actor presence');
graph.registerRegion({ id: 'future-secret-room', name: 'Future Secret Room', access: 'secret', eraId: 'ratlaw.present', levelId: 'park.surface', bounds: { minX: 32, maxX: 40, minZ: 0, maxZ: 8 } });
graph.registerLink({ id: 'future.boardwalk.secret', from: 'future-boardwalk', to: 'future-secret-room', access: 'secret' });
assert.equal(population.eligibleActors('future-secret-room', { day: 1, minute: 600 }).length, 0, 'ordinary profiles do not leak into undisclosed secret regions');
assert.equal(population.validate().valid, true);
assert.throws(() => population.registerActor({ id: 'npc.wildlands.invalid.profile', homeRegionId: 'missing', roles: ['visit.public'] }), /home region is not registered/);
console.log('npc-population-smoke: existing identities, schedules, future regions, role matching, duplicate exclusion and secret access passed');
