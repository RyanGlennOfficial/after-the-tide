import {applyRewardClaim} from './reward-transaction.js?v=3.15.21';

const SAFE_KEY_CHAR = /^[A-Za-z0-9:._-]$/;

/** Map a legacy photo-ledger key to a stable, URL-safe reward claim ID. */
export function createPhotoRewardClaimId(legacyKey) {
  if (typeof legacyKey !== 'string' || !legacyKey.length) {
    throw new TypeError('A legacy photo claim key is required');
  }
  let encoded = '';
  for (const char of legacyKey) {
    // Escape the sentinel too, so this encoding remains injective.
    if (SAFE_KEY_CHAR.test(char) && char !== 'z' && char !== 'Z') encoded += char;
    else encoded += `z${char.codePointAt(0).toString(16)}z`;
  }
  const claimId = `photo.${encoded}.reward`;
  if (claimId.length > 160) throw new RangeError('Photo claim key is too long');
  return claimId;
}

/**
 * Stage owner-scoped photo rewards alongside their existing photoLedger flags.
 * Legacy flags suppress retroactive claims; matching modern claims restore a
 * missing legacy flag without another payout. Inputs are never mutated.
 */
export function applyPhotoRewardBatch({wallet, bag, claims, owner, legacyPhotoLedger, rewards} = {}) {
  if (!legacyPhotoLedger || typeof legacyPhotoLedger !== 'object' || Array.isArray(legacyPhotoLedger)) {
    throw new TypeError('A legacy photo ledger is required');
  }
  if (!Array.isArray(rewards)) throw new TypeError('Photo rewards must be an array');
  const result = {
    wallet,
    bag,
    claims,
    photoLedger: {...legacyPhotoLedger},
    credit: 0,
    conflicts: []
  };
  for (const reward of rewards) {
    if (!reward || typeof reward.id !== 'string' || !Number.isFinite(reward.currency) || reward.currency <= 0) {
      throw new TypeError('Photo reward entries need a stable key and positive currency amount');
    }
    if (result.photoLedger[reward.id]) continue;
    const claim = applyRewardClaim({
      wallet: result.wallet,
      bag: result.bag,
      claims: result.claims,
      owner,
      claimId: createPhotoRewardClaimId(reward.id),
      currency: reward.currency,
      items: {}
    });
    if (claim.applied) {
      result.wallet = claim.wallet;
      result.bag = claim.bag;
      result.claims = claim.claims;
      result.photoLedger[reward.id] = true;
      result.credit += reward.currency;
    } else if (claim.reason === 'already-claimed') {
      result.photoLedger[reward.id] = true;
    } else {
      result.conflicts.push(reward.id);
    }
  }
  return result;
}
