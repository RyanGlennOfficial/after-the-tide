import assert from 'node:assert/strict';
import { createWorldGraph } from '../world-graph.js';
import { createVenueRegistry } from '../venue-registry.js';

const graph = createWorldGraph();
for (const [id, name, bounds] of [
  ['wildlands', 'The Wildlands', { minX: -10, maxX: 10, minZ: 0, maxZ: 100 }],
  ['new-lakeside-stage', 'Lakeside Stage', { minX: -10, maxX: 10, minZ: 110, maxZ: 200 }],
  ['unconnected-district', 'Unconnected District', { minX: -10, maxX: 10, minZ: 220, maxZ: 300 }]
]) graph.registerRegion({ id, name, eraId: 'ratlaw.present', bounds });
graph.registerLink({ id: 'wildlands-to-lakeside', from: 'wildlands', to: 'new-lakeside-stage', kind: 'path', cost: 4, accessibility: 'accessible' });
graph.registerAnchor({id: 'anchor.wildlands.lantern-stage', regionId: 'wildlands', kind: 'stage', position: {x: 0, z: 80}, accessibility: 'accessible'});
const registry = createVenueRegistry({ worldGraph: graph });
for (const definition of [
  { id: 'activity.minigame', name: 'Playable minigame', category: 'activity' },
  { id: 'minigame.bowling', name: 'Bowling', category: 'minigame', catalogRefs: ['MG-032', 'DN-052'] },
  { id: 'minigame.mini-golf', name: 'Miniature golf', category: 'minigame', catalogRefs: ['MG-031', 'DN-051'] },
  { id: 'leisure.wildlife-watching', name: 'Wildlife watching', category: 'leisure' },
  { id: 'leisure.garden-rest', name: 'Garden rest', category: 'leisure' },
  { id: 'performance.live-music', name: 'Live music', category: 'performance' }
]) registry.declareCapability(definition);
const eddie = {
  id: 'npc.eddie', homeRegionId: 'wildlands', capabilities: ['activity.minigame'], equipment: ['bowling-shoes'],
  interests: {
    'minigame.bowling': { weekday: 50, weekend: 90 },
    'minigame.mini-golf': { weekday: 30, weekend: 5 },
    'leisure.wildlife-watching': { weekday: 10, weekend: 3 },
    'leisure.garden-rest': { weekday: 10, weekend: 2 }
  }
};
registry.registerActivityHandler('performance.live-music', { id: 'handler.lantern-trio', implementation: { eventId: 'lantern-trio' }, assetTags: ['performance-stage'] });
registry.registerVenue({
  id: 'venue.lantern-trio', name: 'Lantern Stage', regionId: 'wildlands', anchorId: 'anchor.wildlands.lantern-stage',
  capabilities: ['performance.live-music'], activityCapability: 'performance.live-music',
  requiredEquipment: ['instrument'], requiredAssets: ['performance-stage'],
  windows: [{ days: [5], startMinute: 1200, endMinute: 1380 }, { days: [6], startMinute: 600, endMinute: 750 }], capacity: 3
});
const existingMusician = { id: 'npc.lantern-trio.pianist', homeRegionId: 'wildlands', capabilities: ['performance.live-music'], equipment: ['instrument'] };
assert.equal(registry.getVenue('venue.lantern-trio').anchorId, 'anchor.wildlands.lantern-stage');
assert.equal(registry.findCompatibleVenues(existingMusician, { day: 5, minute: 1200, duration: 180 }).length, 1, 'existing Saturday performance uses a runnable handler');
assert.equal(registry.findCompatibleVenues(existingMusician, { day: 6, minute: 600, duration: 150 }).length, 1, 'existing Sunday performance uses a runnable handler');
const profileStatus = registry.validateActorProfile(eddie);
assert.equal(profileStatus.valid, true, 'future-only preferences validate');
assert.equal(profileStatus.plannedCapabilities.length, 4, 'unimplemented preferences remain declared and dormant');
assert.equal(registry.isCapabilityRunnable('minigame.bowling'), false, 'declaration is not executable gameplay');
assert.throws(() => registry.declareCapability({ id: 'minigame.bowling', name: 'Duplicate', category: 'minigame' }), /already declared/);
assert.equal(registry.validateActorProfile({ interests: { 'minigame.unknown': 1 } }).issues[0].code, 'unknown-capability');
assert.equal(registry.validateActorProfile({ interests: { 'minigame.bowling': -1 } }).issues[0].code, 'invalid-weight');
assert.equal(registry.findCompatibleVenues(eddie, { day: 5, minute: 1200 }).length, 0, 'empty venue registry is safe');
const futureVenue = registry.registerVenue({
  id: 'venue.lakeside.bowling', name: 'Lakeside Bowling', regionId: 'new-lakeside-stage',
  capabilities: ['activity.minigame'], activityCapability: 'minigame.bowling',
  requiredEquipment: ['bowling-shoes'], requiredAssets: ['bowling-lanes'],
  windows: [{ days: [5], startMinute: 1200, endMinute: 1320 }], capacity: 4
});
assert.equal(registry.findCompatibleVenues(eddie, { day: 5, minute: 1200, duration: 60 }).length, 0, 'registered future venue stays dormant without a handler');
assert.throws(() => registry.registerActivityHandler('minigame.bowling', { id: 'handler.invalid' }), /implementation reference/);
registry.registerActivityHandler('minigame.bowling', { id: 'handler.bowling', implementation: { testOnly: true }, assetTags: [] });
assert.equal(registry.findCompatibleVenues(eddie, { day: 5, minute: 1200, duration: 60 }).length, 0, 'missing venue asset keeps activity unavailable');
registry.setActivityHandlerEnabled('minigame.bowling', false);
assert.equal(registry.findCompatibleVenues(eddie, { day: 5, minute: 1200, duration: 60 }).length, 0, 'disabled activity is not runnable');
registry.setActivityHandlerEnabled('minigame.bowling', true);
registry.setActivityHandlerEnabled('minigame.bowling', false);
registry.setActivityHandlerEnabled('minigame.bowling', true);
assert.equal(registry.getVenue(futureVenue.id), futureVenue);
assert.throws(() => registry.registerVenue({ id: 'venue.bad', name: 'Bad', regionId: 'unconnected-district', capabilities: ['minigame.typo'] }), /undeclared capability/);
assert.throws(() => registry.registerVenue({ id: 'venue.no-capability', name: 'Bad', regionId: 'unconnected-district', capabilities: [] }), /at least one/);
registry.setActivityHandlerEnabled('minigame.bowling', false);
registry.setActivityHandlerEnabled('minigame.bowling', true);
const handler = registry.getActivityHandler('minigame.bowling');
registry.setActivityHandlerEnabled('minigame.bowling', false);
registry.setActivityHandlerEnabled('minigame.bowling', true);
const fullyRunnable = createVenueRegistry({ worldGraph: graph });
for (const definition of registry.capabilities()) fullyRunnable.declareCapability(definition);
fullyRunnable.registerActivityHandler('minigame.bowling', { id: 'handler.bowling', implementation: handler.implementation, assetTags: ['bowling-lanes'] });
fullyRunnable.registerVenue(futureVenue);
const match = fullyRunnable.findCompatibleVenues(eddie, { day: 5, minute: 1200, duration: 90 });
assert.equal(match.length, 1);
assert.deepEqual(match[0].route.regionIds, ['wildlands', 'new-lakeside-stage']);
assert.equal(match[0].route.cost, 4);
assert.equal(fullyRunnable.findCompatibleVenues(eddie, { day: 5, minute: 1231, duration: 90 }).length, 0, 'activity cannot overrun venue hours');
assert.equal(fullyRunnable.findCompatibleVenues({ ...eddie, equipment: [] }, { day: 5, minute: 1200, duration: 60 }).length, 0, 'required actor equipment is enforced');
assert.equal(fullyRunnable.findCompatibleVenues({ ...eddie, homeRegionId: 'unconnected-district' }, { day: 5, minute: 1200, duration: 60 }).length, 0, 'unconnected venue is excluded');
console.log('venue-registry-smoke: 22 checks passed');
