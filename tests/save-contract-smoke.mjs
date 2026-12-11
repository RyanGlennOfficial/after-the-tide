// Compatibility and non-destructive migration checks for Ratlaw's existing save slot.
import assert from 'node:assert/strict';
import {decodeSaveRecord, encodeSaveRecord, CURRENT_SAVE_SCHEMA, SAVE_FORMAT} from '../save-contract.js';
import {createOwnershipRef} from '../identity-contract.js';

const legacy = {
  wallet: 42.5,
  bag: {postcard: 3, plush: 1},
  completed: {quest_old_01: true},
  questStates: {quest_photo_01: {found: true, pinned: true, goal: 'species.river-otter', arrived: false, acceptedAt: 12}},
  rewardClaims: {'quest.old_01.reward': {id: 'quest.old_01.reward', ownerId: 'player.test-profile', scope: 'personal', currency: 6, items: {badge: 1}}},
  pennies: {'penny-legacy-01': true},
  photoLedger: {'animal:legacy-id': 1},
  admission: {legacy: true, name: 'Returning visitor', issued: null}
};
const legacyRaw = JSON.stringify(legacy);
const decodedLegacy = decodeSaveRecord(legacyRaw);
assert.equal(decodedLegacy.ok, true);
assert.equal(decodedLegacy.kind, 'legacy');
assert.equal(decodedLegacy.schemaVersion, 0);
assert.deepEqual(decodedLegacy.data, legacy);
assert.equal(JSON.stringify(legacy), legacyRaw, 'decoding must not mutate legacy progress');

const owner = createOwnershipRef('player.test-profile', 'personal');
const encoded = encodeSaveRecord(decodedLegacy.data, {owner});
const envelope = JSON.parse(encoded);
assert.equal(envelope.format, SAVE_FORMAT);
assert.equal(envelope.schemaVersion, CURRENT_SAVE_SCHEMA);
assert.deepEqual(envelope.owner, owner);
assert.equal(envelope.inventory.owner.id, owner.id);
assert.equal(envelope.inventory.stacks.find(stack => stack.itemId === 'plush').quantity, 1);
assert.equal(envelope.progress.owner.id, owner.id);
assert.deepEqual(envelope.progress.completionFlags.map(flag => flag.id), Object.keys(legacy.completed).sort());
assert.deepEqual(envelope.progress.activeQuests.map(quest => quest.id), Object.keys(legacy.questStates).sort());
assert.equal(envelope.rewards.claims.length, 1);
assert.equal(envelope.rewards.claims[0].id, 'quest.old_01.reward');
assert.deepEqual(envelope.data, legacy);
const decodedEnvelope = decodeSaveRecord(encoded);
assert.equal(decodedEnvelope.ok, true);
assert.equal(decodedEnvelope.kind, 'envelope');
assert.deepEqual(decodedEnvelope.owner, owner);
assert.deepEqual(decodedEnvelope.inventory, envelope.inventory);
assert.deepEqual(decodedEnvelope.progress, envelope.progress);
assert.deepEqual(decodedEnvelope.rewards, envelope.rewards);
assert.deepEqual(decodedEnvelope.data, legacy);

assert.equal(decodeSaveRecord(null).kind, 'empty');
const priorEnvelope = JSON.stringify({format: SAVE_FORMAT, schemaVersion: CURRENT_SAVE_SCHEMA, data: legacy});
assert.equal(decodeSaveRecord(priorEnvelope).ok, true, '3.15.6–3.15.7 envelopes without identity remain readable');
assert.equal(decodeSaveRecord(priorEnvelope).owner, null);
assert.equal(decodeSaveRecord(priorEnvelope).inventory, null);
const inventoryOnlyEnvelope = JSON.stringify({format: SAVE_FORMAT, schemaVersion: CURRENT_SAVE_SCHEMA, owner, inventory: envelope.inventory, data: legacy});
assert.equal(decodeSaveRecord(inventoryOnlyEnvelope).ok, true, '3.15.11 inventory envelopes without progress metadata remain readable');
assert.equal(decodeSaveRecord(inventoryOnlyEnvelope).progress, null);
assert.equal(decodeSaveRecord(inventoryOnlyEnvelope).rewards, null);
for (const raw of ['{bad json', 'null', '[]', '{}', '{"wallet":"42"}', '{"wallet":-1}']) {
  assert.equal(decodeSaveRecord(raw).ok, false, `reject ${raw}`);
}
const future = JSON.stringify({format: SAVE_FORMAT, schemaVersion: CURRENT_SAVE_SCHEMA + 1, data: legacy});
assert.equal(decodeSaveRecord(future).ok, false);
assert.equal(decodeSaveRecord(future).reason, 'newer-schema');
for (const data of [{}, {wallet: '42'}, {wallet: -1}]) {
  assert.equal(decodeSaveRecord(JSON.stringify({format: SAVE_FORMAT, schemaVersion: CURRENT_SAVE_SCHEMA, data})).ok, false);
  assert.throws(() => encodeSaveRecord(data), /valid wallet balance/);
}
assert.throws(() => encodeSaveRecord([],{owner}), /valid wallet balance/);
assert.throws(() => encodeSaveRecord(legacy), /Ownership needs a stable owner ID/);
assert.throws(() => encodeSaveRecord({...legacy,bag:{camera:-1}},{owner}), /Invalid quantity/);
const mismatchedInventory=JSON.parse(encoded);
mismatchedInventory.inventory.stacks[0].quantity+=1;
assert.equal(decodeSaveRecord(JSON.stringify(mismatchedInventory)).ok,false,'mismatched item stack must be protected');
const mismatchedProgress=JSON.parse(encoded);
mismatchedProgress.progress.completionFlags[0].value=false;
assert.equal(decodeSaveRecord(JSON.stringify(mismatchedProgress)).ok,false,'mismatched quest/activity progress must be protected');
const mismatchedReward=JSON.parse(encoded);
mismatchedReward.rewards.claims[0].currency+=1;
assert.equal(decodeSaveRecord(JSON.stringify(mismatchedReward)).ok,false,'mismatched reward claims must be protected');
console.log('Save contract checks passed: legacy round-trip, envelope round-trip, empty slot, invalid, missing-wallet and future-save preservation.');
