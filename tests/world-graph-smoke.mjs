// Dependency-free checks for the extensible world graph contract.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source = readFileSync(new URL('../world-graph.js', import.meta.url));
const {createWorldGraph} = await import(`data:text/javascript;base64,${source.toString('base64')}`);

const graph = createWorldGraph();
const currentDistricts = [
  ['wildlands', 'The Wildlands', -52, 52, -48, 208, 0],
  ['great-aviary', 'The Great Aviary', -49, 49, 220, 344, 1],
  ['world-ocean', 'The World Ocean', -56, 56, 374, 552, 2],
  ['hidden-kingdom', 'The Hidden Kingdom', -46, 46, 584, 712, 3],
  ['celestial-observatory', 'Celestial Observatory', -29, 29, 792, 854, 4]
];
for (const [id, name, minX, maxX, minZ, maxZ, legacyZoneIndex] of currentDistricts) {
  graph.registerRegion({id, name, bounds: {minX, maxX, minZ, maxZ}, legacyZoneIndex});
}
for (let i = 0; i < currentDistricts.length - 1; i++) {
  const from = currentDistricts[i][0], to = currentDistricts[i + 1][0];
  for (const side of ['west', 'east']) graph.registerLink({
    id: `district-ramp:${from}:${to}:${side}`, from, to,
    kind: 'ramp-path', accessibility: 'unverified', points: [[0, 0, 0], [1, 1, 0]]
  });
}
assert.equal(graph.validate().valid, true);
assert.equal(graph.regions().length, 5);
assert.equal(graph.getRegion('wildlands').bounds.minZ, -48, 'the existing Wildlands graph region includes its entrance forecourt and attendant spawn anchors');
assert.equal(graph.getRegion('wildlands').bounds.maxZ, 208, 'the Wildlands graph region includes the current ride-attendant spawn at z=200.4 without changing physical zone geometry');
assert.equal(graph.getRegion('wildlands').bounds.minZ <= -41, true, 'the arrival guests and entrance staff remain inside their authored home district');
assert.equal(17.8 >= graph.getRegion('wildlands').bounds.minX && 17.8 <= graph.getRegion('wildlands').bounds.maxX && 200.4 >= graph.getRegion('wildlands').bounds.minZ && 200.4 <= graph.getRegion('wildlands').bounds.maxZ, true, 'the exact owner-reported ride-attendant anchor is valid');
assert.equal(graph.links().length, 8);
assert.deepEqual(graph.shortestRoute('wildlands', 'celestial-observatory').regionIds,
  ['wildlands', 'great-aviary', 'world-ocean', 'hidden-kingdom', 'celestial-observatory']);
assert.equal(graph.links().every(link => link.accessibility === 'unverified' && !link.accessible), true);
assert.equal(graph.shortestRoute('wildlands', 'celestial-observatory', {accessibleOnly: true}), null);

// A later district and era can join the existing graph without changing its legacy zones.
graph.registerRegion({id: 'coastal-pier', name: 'Coastal Pier', eraId: 'ratlaw.present', levelId: 'coast.boardwalk', bounds: {minX: -80, maxX: 80, minZ: 900, maxZ: 1040}});
graph.registerLink({id: 'observatory-to-coast', from: 'celestial-observatory', to: 'coastal-pier', kind: 'tram', cost: 2, accessibility: 'accessible'});
assert.equal(graph.shortestRoute('wildlands', 'coastal-pier').regionIds.at(-1), 'coastal-pier');
assert.deepEqual(graph.shortestRoute('celestial-observatory', 'coastal-pier', {accessibleOnly: true}).regionIds,
  ['celestial-observatory', 'coastal-pier']);
assert.equal(graph.regions().filter(region => region.legacyZoneIndex !== null).length, 5);

graph.registerRegion({id: 'nightglass-underworld', name: 'Nightglass', access: 'secret', levelId: 'belowground', bounds: {minX: -4, maxX: 4, minZ: 0, maxZ: 8}});
graph.registerLink({id: 'hidden-gate', from: 'coastal-pier', to: 'nightglass-underworld', access: 'secret'});
assert.equal(graph.shortestRoute('coastal-pier', 'nightglass-underworld'), null);
assert.equal(graph.shortestRoute('nightglass-underworld', 'coastal-pier'), null);
assert.equal(graph.shortestRoute('coastal-pier', 'nightglass-underworld', {includeSecret: true})?.regionIds.at(-1), 'nightglass-underworld');
assert.throws(() => graph.registerRegion({id: 'wildlands', name: 'Duplicate', bounds: {minX: 0, maxX: 1, minZ: 0, maxZ: 1}}), /already registered/);
assert.throws(() => graph.registerLink({id: 'orphaned-route', from: 'wildlands', to: 'future-unknown'}), /unknown region/);
assert.equal(graph.validate().valid, true);
console.log('World graph checks passed: legacy districts, ramps, future region registration, route finding, secret access, and stable-ID validation.');
