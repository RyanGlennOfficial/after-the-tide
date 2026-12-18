import assert from 'node:assert/strict';
import { createWorldGraph } from '../world-graph.js';
import { createVenueRegistry } from '../venue-registry.js';
import { createSpatialAnchorAdapter } from '../spatial-anchor-adapter.js';

const graph = createWorldGraph();
graph.registerRegion({
  id: 'wildlands',
  name: 'The Wildlands',
  bounds: { minX: -20, maxX: 20, minZ: -20, maxZ: 120 }
});

const anchors = createSpatialAnchorAdapter({ worldGraph: graph });
const home = anchors.registerNpcHome({
  actorId: 'npc.maya',
  regionId: 'wildlands',
  position: { x: 2, z: 18, y: 0 },
  metadata: { role: 'Visitor' }
});
assert.equal(home.id, 'anchor.home.npc.maya');
assert.equal(home.metadata.actorId, 'npc.maya');

const stage = anchors.registerVenueAnchor({
  venueId: 'venue.lantern-trio',
  regionId: 'wildlands',
  kind: 'performance-stage',
  position: { x: 0, z: 76, y: 0 },
  metadata: { eventId: 'lantern-trio' }
});
assert.equal(stage.id, 'anchor.venue.venue.lantern-trio');
assert.equal(stage.metadata.venueId, 'venue.lantern-trio');

const registry = createVenueRegistry({ worldGraph: graph });
registry.declareCapability({ id: 'performance.live-music', name: 'Live music', category: 'performance' });
const venue = registry.registerVenue({
  id: 'venue.lantern-trio',
  name: 'Lantern Stage',
  regionId: 'wildlands',
  anchorId: stage.id,
  capabilities: ['performance.live-music'],
  activityCapability: 'performance.live-music',
  windows: [],
  capacity: 3
});
assert.equal(venue.anchorId, stage.id, 'the live venue can resolve its stable spatial anchor');
assert.equal(graph.nearestAnchor('wildlands', { x: 1, z: 75 }).anchor.id, stage.id);

assert.equal(anchors.registerNpcHome({
  actorId: 'npc.maya',
  regionId: 'wildlands',
  position: { x: 2, z: 18, y: 0 },
  metadata: { role: 'Visitor' }
}), home, 're-registering the same authored home is idempotent');
assert.throws(() => anchors.registerVenueAnchor({
  venueId: 'venue.lantern-trio',
  regionId: 'wildlands',
  kind: 'performance-stage',
  position: { x: 1, z: 76, y: 0 }
}), /definition changed/);
assert.equal(graph.validate().valid, true);
console.log('spatial-anchor-adapter-smoke: 8 checks passed');
