// Dependency-free checks for stable semantic actions and input-source adapters.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source = readFileSync(new URL('../action-registry.js', import.meta.url));
const {createActionRegistry} = await import(`data:text/javascript;base64,${source.toString('base64')}`);

const registry = createActionRegistry();
const calls = [];
registry.register({
  id: 'world.interact', stateOwnership: 'contextual',
  execute: (target, context) => calls.push({target, source: context.source, actorId: context.actorId, ownership: context.ownership, stateOwnership: context.stateOwnership})
});
registry.register({id: 'inventory.open', stateOwnership: 'personal', execute: () => 'opened'});
assert.equal(registry.validate().valid, true);
assert.equal(registry.validate().actionCount, 2);

assert.equal(registry.dispatch('world.interact', {kind: 'bench'}, {source: 'desktop', actorId: 'player.test-profile', ownership: {id: 'player.test-profile', scope: 'personal'}}).ok, true);
assert.equal(registry.dispatch('world.interact', {kind: 'bench'}, {source: 'phone'}).ok, true);
assert.equal(registry.dispatch('world.interact', {kind: 'bench'}, {source: 'simulation'}).ok, true);
assert.deepEqual(calls.map(x => x.source), ['desktop', 'phone', 'simulation']);
assert.deepEqual(calls.map(x => x.stateOwnership), ['contextual', 'contextual', 'contextual']);
assert.equal(calls[0].actorId, 'player.test-profile');
assert.deepEqual(calls[0].ownership, {id: 'player.test-profile', scope: 'personal'});
assert.deepEqual(registry.dispatch('inventory.open').result, 'opened');
assert.equal(registry.dispatch('future.action').code, 'unknown-action');
assert.throws(() => registry.register({id: 'world.interact', execute: () => {}}), /already registered/);
assert.throws(() => registry.register({id: 'Bad ID', execute: () => {}}), /stable lowercase/);
assert.throws(() => registry.register({id: 'invalid.ownership', stateOwnership: 'none', execute: () => {}}), /Unsupported state ownership/);
const removeInventory = registry.register({id: 'temporary.action', execute: () => true});
assert.equal(registry.get('temporary.action').id, 'temporary.action');
removeInventory();
assert.equal(registry.get('temporary.action'), null);
console.log('Action registry checks passed: stable IDs, contextual ownership, shared dispatch across sources, validation, and removal.');
