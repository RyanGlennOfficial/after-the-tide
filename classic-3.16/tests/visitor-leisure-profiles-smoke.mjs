import assert from 'node:assert/strict';
import { createVisitorLeisureProfile } from '../visitor-leisure-profiles.js';
import { createWorldGraph } from '../world-graph.js';
import { createVenueRegistry } from '../venue-registry.js';
import { createActivityDecisionPlanner } from '../activity-decision.js';

const activities = [
  'minigame.bowling',
  'minigame.mini-golf',
  'leisure.wildlife-watching',
  'leisure.garden-rest',
  'leisure.refreshment'
];
const personalities = ['cheerful', 'curious', 'reserved', 'thoughtful'];
const profiles = personalities.map(createVisitorLeisureProfile);

for (const profile of profiles) {
  assert.match(profile.id, /^profile\.visitor\.[a-z-]+-leisure\.v1$/);
  assert.deepEqual(Object.keys(profile.interests).sort(), activities.slice().sort());
  assert.equal(Object.isFrozen(profile), true);
  assert.equal(Object.isFrozen(profile.interests), true);
  for (const day of ['weekday', 'weekend']) {
    const weights = Object.values(profile.interests).map(value => value[day]);
    assert.ok(weights.every(value => Number.isInteger(value) && value >= 0));
    assert.equal(weights.reduce((sum, value) => sum + value, 0), 100, `${profile.id} ${day} weights have a clear relative baseline`);
  }
  assert.equal(profile, createVisitorLeisureProfile(profile.id.split('.')[2].replace(/-leisure$/, '')), 'profile instances stay stable and reusable');
}

const baseline = createVisitorLeisureProfile('baseline');
assert.deepEqual(baseline.interests['minigame.bowling'], { weekday: 30, weekend: 55 }, 'the original Wildlands example retains its previous weights');
assert.deepEqual(baseline.interests['leisure.wildlife-watching'], { weekday: 40, weekend: 25 });
assert.equal(createVisitorLeisureProfile('unknown').id, baseline.id, 'unknown or future personality labels safely use the authored baseline');
assert.notDeepEqual(profiles[0].interests, profiles[1].interests, 'personality profiles produce different interests');
assert.ok(profiles.every(profile => profile.interests['minigame.bowling'].weekday > 0), 'unbuilt bowling preferences remain authored and latent');
assert.ok(profiles.every(profile => profile.interests['minigame.mini-golf'].weekend >= 0), 'future mini-golf data remains valid while dormant');

const worldGraph = createWorldGraph();
worldGraph.registerRegion({ id: 'wildlands', name: 'The Wildlands', bounds: { minX: -10, maxX: 10, minZ: 0, maxZ: 40 } });
const registry = createVenueRegistry({ worldGraph });
for (const id of ['activity.leisure', ...activities]) registry.declareCapability({ id, name: id, category: 'leisure' });
for (const [activityId, venueId, assetTag] of [
  ['leisure.wildlife-watching', 'venue.wildlife', 'habitat-viewpoint'],
  ['leisure.refreshment', 'venue.refreshment', 'refreshment-counter']
]) {
  registry.registerActivityHandler(activityId, { id: `handler.${activityId}`, implementation: { activityId }, assetTags: [assetTag] });
  registry.registerVenue({
    id: venueId, name: venueId, regionId: 'wildlands', capabilities: ['activity.leisure'],
    activityCapability: activityId, requiredAssets: [assetTag], windows: [], capacity: 4
  });
}
const planner = createActivityDecisionPlanner({ registry });
for (const [index, profile] of profiles.entries()) {
  const actor = { id: `npc.visitor.profile-${index}`, homeRegionId: 'wildlands', capabilities: ['activity.leisure'], equipment: [], interests: profile.interests };
  const slot = { worldSeed: 'ratlaw.profile-smoke.v1', planningWindowId: 'day-001.hour-10', day: 1, minute: 600, duration: 10 };
  const choice = planner.plan(actor, slot);
  assert.equal(choice.status, 'selected', `${profile.id} finds an executable local activity`);
  assert.ok(['leisure.wildlife-watching', 'leisure.refreshment'].includes(choice.activityId), 'unbuilt preference categories never become executable work');
  assert.deepEqual(choice, planner.plan(actor, slot), 'personality profile decisions remain deterministic for the actor and window');
}

console.log('visitor-leisure-profiles-smoke: stable personality weights, baseline compatibility and dormant activities passed');
