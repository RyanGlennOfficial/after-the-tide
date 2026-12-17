import assert from 'node:assert/strict';
import { createObservedDistrictScope } from '../observed-district.js';

const scope = createObservedDistrictScope(0, 4, 5);
assert.deepEqual(scope.simulationDistricts, [0, 4], 'the player and a followed NPC each receive full local simulation');
assert.deepEqual(scope.visibleDistricts, [0, 1, 3, 4], 'unvisited target districts and their adjoining context load for observation');
assert.equal(Object.isFrozen(scope), true);
assert.equal(Object.isFrozen(scope.simulationDistricts), true);
assert.equal(Object.isFrozen(scope.visibleDistricts), true);
assert.equal(createObservedDistrictScope(2, null, 5).observedDistrict, null, 'ordinary play has no remote observation target');
assert.deepEqual(createObservedDistrictScope(2, 99, 5).simulationDistricts, [2], 'invalid target districts cannot expand simulation scope');
assert.deepEqual(createObservedDistrictScope(-1, 1, 5).visibleDistricts, [0, 1, 2], 'invalid player districts safely fall back to the valid observation');
assert.throws(() => createObservedDistrictScope(0, null, 0), /positive integer/);
assert.throws(() => createObservedDistrictScope(0, null, 5, -1), /nonnegative integer/);
console.log('observed-district-smoke: remote district loading, paired simulation, view neighbors and invalid inputs passed');
