import assert from 'node:assert/strict';
import {applyRewardClaim} from '../reward-transaction.js';
import {createOwnershipRef} from '../identity-contract.js';
import {applyPhotoRewardBatch, createPhotoRewardClaimId} from '../photo-reward-contract.js';

const owner = createOwnershipRef('player.photo-test', 'personal');
const key = 'behavior:fox:browsing posture';
const id = createPhotoRewardClaimId(key);
assert.match(id, /^photo\.[A-Za-z0-9:._-]+\.reward$/);
assert.equal(id, createPhotoRewardClaimId(key), 'claim IDs remain stable');
assert.notEqual(createPhotoRewardClaimId('field photo'), createPhotoRewardClaimId('field-photo'), 'escaped keys cannot collide');
assert.throws(() => createPhotoRewardClaimId(''), /required/);
assert.throws(() => createPhotoRewardClaimId('x'.repeat(160)), /too long/);

const legacy = {'species:fox': false};
const first = applyPhotoRewardBatch({
  wallet: 12, bag: {guide: 1}, claims: {}, owner,
  legacyPhotoLedger: legacy,
  rewards: [{id: 'species:fox', currency: 3}, {id: key, currency: 1}]
});
assert.equal(first.wallet, 16);
assert.equal(first.credit, 4);
assert.equal(first.photoLedger['species:fox'], true);
assert.equal(first.photoLedger[key], true);
assert.deepEqual(legacy, {'species:fox': false}, 'batch staging does not mutate existing save state');
assert.equal(Object.keys(first.claims).length, 2);

const oldPaid = applyPhotoRewardBatch({
  wallet: 12, bag: {}, claims: {}, owner,
  legacyPhotoLedger: {'species:fox': true},
  rewards: [{id: 'species:fox', currency: 3}]
});
assert.equal(oldPaid.credit, 0, 'legacy photo ledger entries are never paid retroactively');
assert.equal(Object.keys(oldPaid.claims).length, 0);

const challenge = applyPhotoRewardBatch({
  wallet: first.wallet, bag: first.bag, claims: first.claims, owner,
  legacyPhotoLedger: first.photoLedger,
  rewards: [{id: 'challenge:collection-1', currency: 30}]
});
assert.equal(challenge.wallet, first.wallet + 30);
assert.equal(challenge.credit, 30);
assert.equal(challenge.photoLedger['challenge:collection-1'], true);

const repeatChallenge = applyPhotoRewardBatch({
  wallet: challenge.wallet, bag: challenge.bag, claims: challenge.claims, owner,
  legacyPhotoLedger: challenge.photoLedger,
  rewards: [{id: 'challenge:collection-1', currency: 30}]
});
assert.equal(repeatChallenge.credit, 0);
assert.equal(repeatChallenge.wallet, challenge.wallet);

const repeat = applyPhotoRewardBatch({
  wallet: first.wallet, bag: first.bag, claims: first.claims, owner,
  legacyPhotoLedger: first.photoLedger,
  rewards: [{id: 'species:fox', currency: 3}, {id: key, currency: 1}]
});
assert.equal(repeat.wallet, first.wallet);
assert.equal(repeat.credit, 0);
assert.deepEqual(repeat.conflicts, []);

const reconciled = applyPhotoRewardBatch({
  wallet: first.wallet, bag: first.bag, claims: first.claims, owner,
  legacyPhotoLedger: {},
  rewards: [{id: 'species:fox', currency: 3}]
});
assert.equal(reconciled.wallet, first.wallet, 'a prior reward claim is not paid twice');
assert.equal(reconciled.photoLedger['species:fox'], true, 'missing legacy metadata is restored');

const conflictingClaims = applyRewardClaim({
  wallet: 0, bag: {}, claims: {}, owner,
  claimId: createPhotoRewardClaimId('species:fox'),
  currency: 4, items: {}
}).claims;
const conflict = applyPhotoRewardBatch({
  wallet: 20, bag: {}, claims: conflictingClaims, owner,
  legacyPhotoLedger: {},
  rewards: [{id: 'species:fox', currency: 3}]
});
assert.equal(conflict.wallet, 20);
assert.deepEqual(conflict.conflicts, ['species:fox']);
assert.equal(conflict.photoLedger['species:fox'], undefined);
console.log('Photo reward checks passed: stable IDs, legacy suppression, subject and challenge payouts, reconciliation, and conflict handling.');
