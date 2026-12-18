import assert from 'node:assert/strict';
import { createActivityTargetRegistry } from '../activity-targets.js';
import { createVenueRegistry } from '../venue-registry.js';
import { createWorldGraph } from '../world-graph.js';

const worldGraph = createWorldGraph();
worldGraph.registerRegion({ id: 'wildlands', name: 'The Wildlands', bounds: { minX: -10, maxX: 10, minZ: 0, maxZ: 40 } });
worldGraph.registerRegion({ id: 'new-garden', name: 'New Garden', bounds: { minX: -10, maxX: 10, minZ: 50, maxZ: 90 } });
worldGraph.registerLink({ id: 'wildlands-to-garden', from: 'wildlands', to: 'new-garden' });
const venues = createVenueRegistry({ worldGraph });
for (const activityId of ['leisure.wildlife-watching', 'leisure.garden-rest']) {
  venues.declareCapability({ id: activityId, name: activityId, category: 'leisure' });
  venues.registerActivityHandler(activityId, { id: `handler.${activityId}`, implementation: { activityId } });
}
venues.registerVenue({ id: 'venue.wildlands-viewpoint', name: 'Wildlands Viewpoint', regionId: 'wildlands', capabilities: ['leisure.wildlife-watching'], activityCapability: 'leisure.wildlife-watching', metadata: { routineTargetId: 'venue.wildlands-viewpoint' } });
const targets = createActivityTargetRegistry({ venueRegistry: venues, worldGraph });
const first = targets.registerTarget({ venueId: 'venue.wildlands-viewpoint', regionId: 'wildlands', activityId: 'leisure.wildlife-watching', districtIndex: 0, task: 'camera', point: [0, 10], face: [0, 12] });
assert.equal(first, targets.getTarget(first.venueId));
assert.deepEqual(targets.forRegion('wildlands'), [first]);
assert.equal(Object.isFrozen(first), true);
assert.equal(Object.isFrozen(first.point), true);

worldGraph.registerAnchor({ id: 'anchor.new-garden.rest', regionId: 'new-garden', kind: 'activity-target', position: { x: 3, z: 66 } });
venues.registerVenue({ id: 'venue.new-garden-rest', name: 'New Garden Rest Point', regionId: 'new-garden', anchorId: 'anchor.new-garden.rest', capabilities: ['leisure.garden-rest'], activityCapability: 'leisure.garden-rest', metadata: { routineTargetId: 'venue.new-garden-rest' } });
const futureTarget = targets.registerTarget({ venueId: 'venue.new-garden-rest', regionId: 'new-garden', activityId: 'leisure.garden-rest', districtIndex: 1, task: 'rest', point: [2, 65] });
assert.equal(futureTarget.anchorId, 'anchor.new-garden.rest');
assert.deepEqual(futureTarget.point, [3, 66], 'the registered anchor is authoritative over the legacy point');
assert.deepEqual(targets.forRegion('new-garden'), [futureTarget], 'a district adds its target once and immediately exposes it through the shared registry');
assert.deepEqual(targets.snapshot().targets.map(target => target.venueId), ['venue.wildlands-viewpoint', 'venue.new-garden-rest']);
assert.equal(targets.count(), 2);

assert.throws(() => targets.replaceTarget(futureTarget.venueId, { anchorId: 'anchor.wrong', regionId: 'new-garden', activityId: 'leisure.garden-rest', districtIndex: 1, task: 'rest', point: [2, 65] }), /anchor/);
assert.throws(() => targets.registerTarget({ venueId: 'venue.missing', regionId: 'wildlands', activityId: 'leisure.wildlife-watching', districtIndex: 0, task: 'camera', point: [0, 0] }), /unregistered venue/);
assert.throws(() => targets.registerTarget({ venueId: 'venue.wildlands-viewpoint', regionId: 'new-garden', activityId: 'leisure.wildlife-watching', districtIndex: 0, task: 'camera', point: [0, 0] }), /does not match/);
assert.throws(() => targets.registerTarget({ venueId: 'venue.wildlands-viewpoint', regionId: 'wildlands', activityId: 'leisure.wildlife-watching', districtIndex: 0, task: 'camera', point: [0, Number.NaN] }), /finite/);
assert.throws(() => targets.registerTarget({ venueId: 'venue.wildlands-viewpoint', regionId: 'wildlands', activityId: 'leisure.wildlife-watching', districtIndex: -1, task: 'camera', point: [0, 0] }), /district index/);

const revised = targets.replaceTarget(first.venueId, { regionId: 'wildlands', activityId: 'leisure.wildlife-watching', districtIndex: 0, task: 'camera', point: [1, 11] });
assert.deepEqual(revised.point, [1, 11]);
assert.equal(targets.removeTarget(futureTarget.venueId), true);
assert.equal(targets.removeTarget(futureTarget.venueId), false);
console.log('activity-targets-smoke: shared target registration, anchor-backed location resolution, district extension, venue binding, validation and lifecycle passed');
