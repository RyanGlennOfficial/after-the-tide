import assert from 'node:assert/strict';
import { createWorldGraph } from '../world-graph.js';
import { createVenueRegistry } from '../venue-registry.js';

const graph = createWorldGraph();
for (const [id, name, bounds] of [
  ['wildlands', 'The Wildlands', { minX: -10, maxX: 10, minZ: 0, maxZ: 100 }],
  ['new-lakeside-stage', 'Lakeside Stage', { minX: -10, maxX: 10, minZ: 110, maxZ: 200 }]
]) graph.registerRegion({ id, name, eraId: 'ratlaw.present', bounds });
graph.registerLink({ id: 'wildlands-to-lakeside', from: 'wildlands', to: 'new-lakeside-stage', kind: 'path', cost: 4, accessibility: 'accessible' });
const registry = createVenueRegistry({ worldGraph: graph });
const future = registry.registerVenue({
  id: 'venue.lakeside.music', name: 'Lakeside Stage', regionId: 'new-lakeside-stage',
  capabilities: ['performance.live-music'], requiredEquipment: ['instrument'], preferences: ['outdoors'],
  windows: [{ days: [5], startMinute: 1200, endMinute: 1320 }], capacity: 3
});
assert.equal(registry.getVenue(future.id), future);
const legacyMusician = { id: 'npc.lantern-trio.pianist', homeRegionId: 'wildlands', capabilities: ['performance.live-music'], equipment: ['instrument'], preferences: ['outdoors'] };
const result = registry.findCompatibleVenues(legacyMusician, { day: 5, minute: 1200, duration: 90 });
assert.equal(result.length, 1);
assert.deepEqual(result[0].route.regionIds, ['wildlands', 'new-lakeside-stage']);
assert.equal(result[0].route.cost, 4);
assert.equal(registry.findCompatibleVenues(legacyMusician, { day: 5, minute: 1231, duration: 90 }).length, 0, 'activities cannot overrun venue closing time');
assert.equal(registry.findCompatibleVenues({ ...legacyMusician, equipment: [] }, { day: 5, minute: 1200, duration: 60 }).length, 0, 'required equipment is enforced');
assert.equal(registry.findCompatibleVenues({ ...legacyMusician, capabilities: ['visitor'] }, { day: 5, minute: 1200, duration: 60 }).length, 0, 'capabilities are enforced');
assert.throws(() => registry.findCompatibleVenues({ ...legacyMusician, regionId: 'unknown' }, { day: 5, minute: 1200 }), /unknown region/);
assert.throws(() => registry.registerVenue({ ...future, id: 'venue.bad', regionId: 'unknown' }), /unknown region/);
assert.throws(() => registry.registerVenue({ ...future, id: 'venue.duplicate' }).id && registry.registerVenue({ ...future, id: 'venue.duplicate' }), /already registered/);
console.log('venue-registry-smoke: 10 checks passed');
