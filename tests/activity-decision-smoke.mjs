import assert from 'node:assert/strict';
import { createWorldGraph } from '../world-graph.js';
import { createVenueRegistry } from '../venue-registry.js';
import { createActivityDecisionPlanner } from '../activity-decision.js';

function makeWorld({ extraBowling = false } = {}) {
  const worldGraph = createWorldGraph();
  for (const [id, name, bounds] of [
    ['wildlands', 'The Wildlands', { minX: -10, maxX: 10, minZ: 0, maxZ: 100 }],
    ['future-amusements', 'Future Amusements', { minX: -10, maxX: 10, minZ: 110, maxZ: 200 }],
    ['remote-coast', 'Remote Coast', { minX: -10, maxX: 10, minZ: 220, maxZ: 300 }]
  ]) worldGraph.registerRegion({ id, name, eraId: 'ratlaw.present', bounds });
  worldGraph.registerLink({ id: 'wildlands-amusements', from: 'wildlands', to: 'future-amusements', kind: 'path', cost: 4, accessibility: 'accessible' });
  worldGraph.registerLink({ id: 'wildlands-coast', from: 'wildlands', to: 'remote-coast', kind: 'path', cost: 4, accessibility: 'accessible' });

  const registry = createVenueRegistry({ worldGraph });
  const capabilities = [
    { id: 'activity.recreation', name: 'Recreation', category: 'activity' },
    { id: 'minigame.bowling', name: 'Bowling', category: 'minigame', catalogRefs: ['MG-032', 'DN-052'] },
    { id: 'minigame.mini-golf', name: 'Miniature golf', category: 'minigame', catalogRefs: ['MG-031', 'DN-051'] },
    { id: 'leisure.wildlife-watching', name: 'Wildlife watching', category: 'leisure' },
    { id: 'leisure.garden-rest', name: 'Garden rest', category: 'leisure' }
  ];
  for (const capability of capabilities) registry.declareCapability(capability);

  const registrations = [
    ['minigame.mini-golf', 'handler.mini-golf', 'venue.mini-golf', 'Miniature Golf', 'future-amusements', 'mini-golf-course'],
    ['leisure.wildlife-watching', 'handler.wildlife', 'venue.wildlife', 'Wildlife Lookout', 'wildlands', 'wildlife-lookout'],
    ['leisure.garden-rest', 'handler.garden', 'venue.garden', 'Garden Rest', 'wildlands', 'rest-garden']
  ];
  if (extraBowling) registrations.push(['minigame.bowling', 'handler.bowling', 'venue.bowling', 'Bowling Hall', 'future-amusements', 'bowling-lanes']);
  for (const [activityId, handlerId, venueId, name, regionId, asset] of registrations) {
    registry.registerActivityHandler(activityId, { id: handlerId, implementation: { activityId }, assetTags: [asset] });
    registry.registerVenue({
      id: venueId, name, regionId, capabilities: ['activity.recreation'], activityCapability: activityId,
      requiredAssets: [asset], windows: [], capacity: 8
    });
  }
  return { registry, worldGraph };
}

const actor = {
  id: 'npc.example-visitor', homeRegionId: 'wildlands', capabilities: ['activity.recreation'], equipment: [],
  interests: {
    'minigame.bowling': { weekday: 50, weekend: 90 },
    'minigame.mini-golf': { weekday: 30, weekend: 5 },
    'leisure.wildlife-watching': { weekday: 10, weekend: 3 },
    'leisure.garden-rest': { weekday: 10, weekend: 2 }
  }
};
const slot = { worldSeed: 'shared-world-test-seed', planningWindowId: 'day-004:window-03', day: 1, minute: 600, duration: 30 };
const dormantWorld = makeWorld();
const dormantPlanner = createActivityDecisionPlanner({ registry: dormantWorld.registry });
assert.equal(dormantWorld.registry.validateActorProfile(actor).valid, true, 'future bowling preference is valid before its handler or venue exists');
const dormant = dormantPlanner.plan(actor, slot);
assert.equal(dormant.status, 'selected', 'available registered activities still run when a preference is dormant');
assert.notEqual(dormant.activityId, 'minigame.bowling', 'unbuilt bowling cannot be selected as an executable activity');
assert.equal(dormant.totalEligibleWeight, 50, 'weights normalize only across runnable eligible categories');

const completeWorld = makeWorld({ extraBowling: true });
const completePlanner = createActivityDecisionPlanner({ registry: completeWorld.registry });
const weekdayChoice = completePlanner.plan(actor, slot);
assert.equal(weekdayChoice.status, 'selected');
assert.equal(weekdayChoice.totalEligibleWeight, 100, 'weekday authored category weights remain relative and intact');
assert.deepEqual(weekdayChoice, completePlanner.plan(actor, slot), 'same world, actor and planning window reproduce the same decision');
assert.deepEqual(weekdayChoice.route.regionIds, ['wildlands', 'future-amusements'], 'future venues use the existing connected world graph');

const weekend = completePlanner.plan(actor, { ...slot, planningWindowId: 'day-006:window-03', day: 6 });
assert.equal(weekend.totalEligibleWeight, 100, 'weekend context weights are selected and normalized');
assert.ok(weekend.activityId, 'weekend returns a concrete eligible activity');

let weekdayBowling = 0;
let weekendBowling = 0;
for (let n = 0; n < 1000; n++) {
  const weekday = completePlanner.plan(actor, { ...slot, planningWindowId: `weekday-slot-${n}` });
  const saturday = completePlanner.plan(actor, { ...slot, planningWindowId: `weekend-slot-${n}`, day: 5 });
  if (weekday.activityId === 'minigame.bowling') weekdayBowling++;
  if (saturday.activityId === 'minigame.bowling') weekendBowling++;
}
assert.ok(weekdayBowling > 420 && weekdayBowling < 580, `weekday bowling share is plausible for 50/100 weights (${weekdayBowling}/1000)`);
assert.ok(weekendBowling > 850 && weekendBowling < 950, `weekend bowling share is plausible for 90/100 weights (${weekendBowling}/1000)`);

completeWorld.registry.registerVenue({
  id: 'venue.bowling.second', name: 'Second Bowling Hall', regionId: 'future-amusements',
  capabilities: ['activity.recreation'], activityCapability: 'minigame.bowling', requiredAssets: ['bowling-lanes'], windows: [], capacity: 6
});
const withSecondBowling = completePlanner.plan(actor, slot);
assert.equal(withSecondBowling.activityId, weekdayChoice.activityId, 'adding another venue does not multiply its activity category weight');
assert.equal(withSecondBowling.totalEligibleWeight, weekdayChoice.totalEligibleWeight);
assert.ok(['venue.bowling', 'venue.bowling.second'].includes(withSecondBowling.venueId) || withSecondBowling.activityId !== 'minigame.bowling', 'venue selection stays within the selected activity category');
const limited = completePlanner.plan(actor, { ...slot, planningWindowId: 'bounded-routine-slot', allowedVenueIds: ['venue.mini-golf'] });
assert.equal(limited.activityId, 'minigame.mini-golf', 'runtime adapters can restrict selection to actions they can execute');
assert.equal(limited.venueId, 'venue.mini-golf');
const noAllowedVenues = completePlanner.plan(actor, { ...slot, planningWindowId: 'bounded-routine-empty', allowedVenueIds: [] });
assert.equal(noAllowedVenues.status, 'idle', 'an empty runtime action set safely yields idle');
assert.throws(() => completePlanner.plan(actor, { ...slot, allowedVenueIds: ['UPPERCASE'] }), /stable lowercase IDs/);

const noOptionsWorld = makeWorld();
for (const venue of noOptionsWorld.registry.venues()) noOptionsWorld.registry.setActivityHandlerEnabled(venue.activityCapability, false);
const idle = createActivityDecisionPlanner({ registry: noOptionsWorld.registry }).plan(actor, slot);
assert.equal(idle.status, 'idle', 'no runnable venues yields a safe idle decision');
assert.equal(idle.reason, 'no-eligible-positive-weight-activity');

const invalidProfile = completePlanner.plan({ ...actor, interests: { 'minigame.typo': 10 } }, slot);
assert.equal(invalidProfile.status, 'invalid-profile', 'unknown undeclared IDs are diagnosed rather than treated as future content');
assert.throws(() => completePlanner.plan(actor, { ...slot, planningWindowId: '' }), /stable lowercase ID/);
console.log('activity-decision-smoke: assertions passed');
