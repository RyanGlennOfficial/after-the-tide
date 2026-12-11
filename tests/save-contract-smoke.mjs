// Compatibility and non-destructive migration checks for Ratlaw's existing save slot.
import assert from 'node:assert/strict';
import {decodeSaveRecord, encodeSaveRecord, CURRENT_SAVE_SCHEMA, SAVE_FORMAT} from '../save-contract.js';
import {createOwnershipRef} from '../identity-contract.js';

const legacy = {
  wallet: 42.5,
  bag: {postcard: 3, plush: 1},
  completed: {quest_old_01: true},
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
assert.deepEqual(envelope.data, legacy);
const decodedEnvelope = decodeSaveRecord(encoded);
assert.equal(decodedEnvelope.ok, true);
assert.equal(decodedEnvelope.kind, 'envelope');
assert.deepEqual(decodedEnvelope.owner, owner);
assert.deepEqual(decodedEnvelope.inventory, envelope.inventory);
assert.deepEqual(decodedEnvelope.data, legacy);

assert.equal(decodeSaveRecord(null).kind, 'empty');
const priorEnvelope = JSON.stringify({format: SAVE_FORMAT, schemaVersion: CURRENT_SAVE_SCHEMA, data: legacy});
assert.equal(decodeSaveRecord(priorEnvelope).ok, true, '3.15.6–3.15.7 envelopes without identity remain readable');
assert.equal(decodeSaveRecord(priorEnvelope).owner, null);
assert.equal(decodeSaveRecord(priorEnvelope).inventory, null);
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
console.log('Save contract checks passed: legacy round-trip, envelope round-trip, empty slot, invalid, missing-wallet and future-save preservation.');
