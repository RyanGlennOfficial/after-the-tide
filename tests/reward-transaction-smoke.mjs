import assert from 'node:assert/strict';
import {applyRewardClaim, createRewardLedgerSnapshot, rewardLedgerMatchesLegacyClaims} from '../reward-transaction.js';
import {createOwnershipRef} from '../identity-contract.js';

const owner = createOwnershipRef('player.reward-test', 'personal');
const bag = {postcard: 2};
const claims = {};
const grant = {wallet: 20, bag, claims, owner, claimId: 'quest.social-0-1.reward', currency: 6, items: {badge: 1}};
const first = applyRewardClaim(grant);
assert.equal(first.applied, true);
assert.equal(first.wallet, 26);
assert.deepEqual(first.bag, {postcard: 2, badge: 1});
assert.equal(first.claims['quest.social-0-1.reward'].ownerId, owner.id);
assert.deepEqual(bag, {postcard: 2}, 'a claim does not mutate state before its caller commits it');
assert.deepEqual(claims, {});

const duplicate = applyRewardClaim({...grant, wallet: first.wallet, bag: first.bag, claims: first.claims});
assert.equal(duplicate.applied, false);
assert.equal(duplicate.reason, 'already-claimed');
assert.deepEqual(duplicate.claim, first.claim);
const conflicting = applyRewardClaim({...grant, wallet: first.wallet, bag: first.bag, claims: first.claims, currency: 7});
assert.equal(conflicting.applied, false);
assert.equal(conflicting.reason, 'claim-conflict', 'a stable claim ID cannot silently change its reward definition');

const snapshot = createRewardLedgerSnapshot(first.claims, owner);
assert.equal(snapshot.claims.length, 1);
assert.equal(rewardLedgerMatchesLegacyClaims(snapshot, first.claims, owner), true);
const tampered = JSON.parse(JSON.stringify(snapshot));
tampered.claims[0].currency = 7;
assert.equal(rewardLedgerMatchesLegacyClaims(tampered, first.claims, owner), false);
assert.equal(rewardLedgerMatchesLegacyClaims(snapshot, first.claims, createOwnershipRef('player.other-owner')), false);
assert.throws(() => applyRewardClaim({...grant, claimId: 'not a stable ID'}), /stable ID/);
assert.throws(() => applyRewardClaim({...grant, currency: Number.NaN}), /finite and nonnegative/);
assert.throws(() => applyRewardClaim({...grant, items: {constructor: 1}}), /Invalid reward item/);
console.log('Reward transaction checks passed: atomic result creation, stable owner claims, duplicate payout prevention, and tamper rejection.');


const activityGrant = applyRewardClaim({wallet: 35, bag: {}, claims: {}, owner, claimId: 'activity.quiz-0.reward', currency: 4, items: {cap: 1}});
assert.equal(activityGrant.applied, true);
assert.equal(activityGrant.wallet, 39);
assert.equal(activityGrant.bag.cap, 1);
const repeatedActivityGrant = applyRewardClaim({wallet: activityGrant.wallet, bag: activityGrant.bag, claims: activityGrant.claims, owner, claimId: 'activity.quiz-0.reward', currency: 4, items: {cap: 1}});
assert.equal(repeatedActivityGrant.reason, 'already-claimed');


const stampGrant = applyRewardClaim({wallet: 35, bag: {}, claims: {}, owner, claimId: 'stamp.stamp-0-0.reward', currency: 2, items: {}});
assert.equal(stampGrant.applied, true);
assert.equal(stampGrant.wallet, 37);
const repeatedStampGrant = applyRewardClaim({wallet: stampGrant.wallet, bag: stampGrant.bag, claims: stampGrant.claims, owner, claimId: 'stamp.stamp-0-0.reward', currency: 2, items: {}});
assert.equal(repeatedStampGrant.reason, 'already-claimed');


for (const [claimId, currency, items] of [['discovery.room-archive.reward', 1, {postcard: 1}], ['discovery.letter-willow.reward', 0, {guide: 1}], ['discovery.duck-east.reward', 0, {pin: 1}]]) {
  const discovery = applyRewardClaim({wallet: 35, bag: {}, claims: {}, owner, claimId, currency, items});
  assert.equal(discovery.applied, true, claimId);
  const repeat = applyRewardClaim({wallet: discovery.wallet, bag: discovery.bag, claims: discovery.claims, owner, claimId, currency, items});
  assert.equal(repeat.reason, 'already-claimed', claimId);
}


const keeperGrant = applyRewardClaim({wallet: 10, bag: {}, claims: {}, owner, claimId: 'encounter.keeper-0.reward', currency: 3, items: {badge: 1}});
assert.equal(keeperGrant.applied, true);
assert.equal(keeperGrant.wallet, 13);
assert.deepEqual(keeperGrant.bag, {badge: 1});
const repeatedKeeperGrant = applyRewardClaim({wallet: keeperGrant.wallet, bag: keeperGrant.bag, claims: keeperGrant.claims, owner, claimId: 'encounter.keeper-0.reward', currency: 3, items: {badge: 1}});
assert.equal(repeatedKeeperGrant.reason, 'already-claimed');


for (const [key, currency] of [['region-0', 25], ['all', 100], ['expansion', 20]]) {
  const penny = applyRewardClaim({wallet: 5, bag: {}, claims: {}, owner, claimId: `penny.collection.${key}.reward`, currency, items: {}});
  assert.equal(penny.applied, true, key);
  assert.equal(penny.wallet, 5 + currency, key);
  const replay = applyRewardClaim({wallet: penny.wallet, bag: penny.bag, claims: penny.claims, owner, claimId: `penny.collection.${key}.reward`, currency, items: {}});
  assert.equal(replay.reason, 'already-claimed', key);
}
