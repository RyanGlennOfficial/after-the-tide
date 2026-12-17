// Stable player identity and state-ownership contract checks.
import assert from 'node:assert/strict';
import {createIdentityRegistry, createPlayerIdentity, createOwnershipRef, createNpcIdentity, identityLedgerKey, isStableIdentityId} from '../identity-contract.js';
import {readFileSync} from 'node:fs';

const profile = createPlayerIdentity('player.test-profile');
assert.deepEqual(profile, {id: 'player.test-profile', kind: 'player'});
assert.throws(() => createPlayerIdentity('npc.test-profile'), /player\.\*/);
assert.equal(isStableIdentityId(profile.id), true);
assert.equal(isStableIdentityId('Not A Stable ID'), false);

const npcIdentity=createNpcIdentity('wildlands', 702, 'Noah');
assert.deepEqual(npcIdentity, {id:'npc.wildlands.702.noah',kind:'npc',homeRegionId:'wildlands'});
assert.deepEqual(createNpcIdentity('wildlands', 702, 'Noah'), npcIdentity, 'NPC identity remains stable across rebuilds');
assert.notEqual(createNpcIdentity('future.coast', 702, 'Noah').id, npcIdentity.id);
assert.throws(() => createNpcIdentity('bad region', 1, 'Noah'), /home region/);
assert.throws(() => createNpcIdentity('wildlands', '', 'Noah'), /identity key/);
const legacyRelationships={'0|Noah':{visits:3,affinity:2}}, legacySpoken={'0|Noah':true};
assert.equal(identityLedgerKey(legacyRelationships,npcIdentity.id,'0|Noah'),npcIdentity.id);
assert.deepEqual(legacyRelationships[npcIdentity.id],{visits:3,affinity:2});
assert.equal(legacyRelationships['0|Noah'].affinity,2,'legacy data remains intact');
assert.equal(identityLedgerKey(legacySpoken,npcIdentity.id,'0|Noah'),npcIdentity.id);
assert.equal(legacySpoken[npcIdentity.id],true);
legacyRelationships[npcIdentity.id]={visits:8,affinity:5};
identityLedgerKey(legacyRelationships,npcIdentity.id,'0|Noah');
assert.equal(legacyRelationships[npcIdentity.id].affinity,5,'existing stable-key progress wins over legacy alias');
const runtime = readFileSync(new URL('../classic-3.16/index.html', import.meta.url), 'utf8');
assert.match(runtime, /createNpcIdentity\(zones\[i\]\.id,seed,name\)/);
assert.match(runtime, /identity-contract\.js\?v=3\.15\.10/);
assert.match(readFileSync(new URL('../save-contract.js', import.meta.url), 'utf8'), /identity-contract\.js\?v=3\.15\.10/);
assert.match(runtime, /identityRegistry\.register\(\{id:actorIdentity\.id,kind:'npc'\}\)/);
assert.match(runtime, /homeRegionId:actorIdentity\.homeRegionId,identityId:actorIdentity\.id/);
assert.match(runtime, /identityLedgerKey\(relationships,identityId,legacyKey\)/);
assert.match(runtime, /identityLedgerKey\(spoken,identityId,legacyKey\)/);

const personal = createOwnershipRef(profile.id, 'personal');
assert.deepEqual(personal, {id: profile.id, scope: 'personal'});
for (const scope of ['shared', 'cooperative', 'contextual']) {
  assert.equal(createOwnershipRef('npc.future-performer', scope).scope, scope);
}
assert.throws(() => createOwnershipRef('bad owner', 'personal'), /stable owner ID/);
assert.throws(() => createOwnershipRef(profile.id, 'unknown'), /Unsupported ownership scope/);

const registry = createIdentityRegistry();
registry.register({...profile, ownership: personal});
registry.register({...npcIdentity});
registry.register({id: 'npc.future-performer', kind: 'npc'});
registry.register({id: 'item.collectible.sample', kind: 'item', ownership: personal});
assert.equal(registry.validate().valid, true);
assert.equal(registry.validate().identityCount, 4);
assert.equal(registry.get(profile.id).ownership.scope, 'personal');
assert.equal(registry.get('npc.future-performer').kind, 'npc');
assert.equal(registry.get(npcIdentity.id).kind, 'npc');
assert.throws(() => registry.register({id: 'npc.future-performer', kind: 'npc'}), /already registered/);
assert.throws(() => registry.register({id: 'bad ID', kind: 'entity'}), /stable lowercase/);
assert.throws(() => registry.register({id: 'entity.invalid-kind', kind: 'unknown'}), /Unsupported identity kind/);
const removeItem = registry.register({id: 'item.temporary', kind: 'item'});
removeItem();
assert.equal(registry.get('item.temporary'), null);
console.log('Identity contract checks passed: player and travel-safe NPC identities, runtime NPC registration, legacy conversation/relationship migration without key deletion, ownership scopes, duplicate and malformed ID validation.');
