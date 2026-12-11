// Stable player identity and state-ownership contract checks.
import assert from 'node:assert/strict';
import {createIdentityRegistry, createPlayerIdentity, createOwnershipRef, isStableIdentityId} from '../identity-contract.js';

const profile = createPlayerIdentity('player.test-profile');
assert.deepEqual(profile, {id: 'player.test-profile', kind: 'player'});
assert.throws(() => createPlayerIdentity('npc.test-profile'), /player\.\*/);
assert.equal(isStableIdentityId(profile.id), true);
assert.equal(isStableIdentityId('Not A Stable ID'), false);

const personal = createOwnershipRef(profile.id, 'personal');
assert.deepEqual(personal, {id: profile.id, scope: 'personal'});
for (const scope of ['shared', 'cooperative', 'contextual']) {
  assert.equal(createOwnershipRef('npc.future-performer', scope).scope, scope);
}
assert.throws(() => createOwnershipRef('bad owner', 'personal'), /stable owner ID/);
assert.throws(() => createOwnershipRef(profile.id, 'unknown'), /Unsupported ownership scope/);

const registry = createIdentityRegistry();
registry.register({...profile, ownership: personal});
registry.register({id: 'npc.future-performer', kind: 'npc'});
registry.register({id: 'item.collectible.sample', kind: 'item', ownership: personal});
assert.equal(registry.validate().valid, true);
assert.equal(registry.validate().identityCount, 3);
assert.equal(registry.get(profile.id).ownership.scope, 'personal');
assert.equal(registry.get('npc.future-performer').kind, 'npc');
assert.throws(() => registry.register({id: 'npc.future-performer', kind: 'npc'}), /already registered/);
assert.throws(() => registry.register({id: 'bad ID', kind: 'entity'}), /stable lowercase/);
assert.throws(() => registry.register({id: 'entity.invalid-kind', kind: 'unknown'}), /Unsupported identity kind/);
const removeItem = registry.register({id: 'item.temporary', kind: 'item'});
removeItem();
assert.equal(registry.get('item.temporary'), null);
console.log('Identity contract checks passed: player profiles, extensible actors/items, ownership scopes, duplicate and malformed ID validation.');
