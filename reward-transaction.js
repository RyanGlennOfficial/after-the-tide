import {createOwnershipRef} from './identity-contract.js?v=3.15.10';

export const REWARD_LEDGER_FORMAT = 'ratlaw.reward-ledger';
export const REWARD_LEDGER_SCHEMA = 1;
const CLAIM_ID = /^[A-Za-z][A-Za-z0-9._:-]{0,159}$/;
const ITEM_ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,39}$/;
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) &&
    (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
}

function stableJson(value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
  return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(',')}}`;
}

function stableOwner(owner) {
  return createOwnershipRef(owner?.id, owner?.scope || 'personal');
}

function validateItems(items, allowEmpty = true) {
  if (!isRecord(items)) throw new TypeError('Reward items must be an object');
  const normalized = Object.create(null);
  for (const itemId of Object.keys(items).sort()) {
    const quantity = items[itemId];
    if (!ITEM_ID.test(itemId) || UNSAFE_KEYS.has(itemId) || !Number.isFinite(quantity) || quantity <= 0) {
      throw new TypeError(`Invalid reward item: ${itemId}`);
    }
    normalized[itemId] = quantity;
  }
  if (!allowEmpty && !Object.keys(normalized).length) throw new TypeError('A reward claim must grant currency or an item');
  return normalized;
}

function validateLedger(ledger, owner) {
  if (!isRecord(ledger)) throw new TypeError('Reward claims must be an object');
  const claims = [];
  for (const id of Object.keys(ledger).sort()) {
    const claim = ledger[id];
    if (!CLAIM_ID.test(id) || !isRecord(claim) || claim.id !== id || claim.ownerId !== owner.id ||
        claim.scope !== owner.scope || !Number.isFinite(claim.currency) || claim.currency < 0) {
      throw new TypeError(`Invalid reward claim: ${id}`);
    }
    const items = validateItems(claim.items || {});
    if (claim.currency === 0 && !Object.keys(items).length) throw new TypeError(`Empty reward claim: ${id}`);
    claims.push({id, ownerId: owner.id, scope: owner.scope, currency: claim.currency, items});
  }
  return claims;
}

/** Create the owner-bound, deterministic view of the claim ledger. */
export function createRewardLedgerSnapshot(ledger, owner) {
  const stable = stableOwner(owner);
  const claims = validateLedger(ledger ?? {}, stable);
  return Object.freeze({format: REWARD_LEDGER_FORMAT, schemaVersion: REWARD_LEDGER_SCHEMA,
    owner: stable, claims: Object.freeze(claims)});
}

/** Verify the persisted claim ledger against its owner-scoped envelope copy. */
export function rewardLedgerMatchesLegacyClaims(snapshot, ledger, owner) {
  try {
    const expected = createRewardLedgerSnapshot(ledger, owner);
    return !!snapshot && snapshot.format === REWARD_LEDGER_FORMAT &&
      snapshot.schemaVersion === REWARD_LEDGER_SCHEMA && snapshot.owner?.id === expected.owner.id &&
      snapshot.owner?.scope === expected.owner.scope && Array.isArray(snapshot.claims) &&
      stableJson(snapshot.claims) === stableJson(expected.claims);
  } catch {
    return false;
  }
}

/**
 * Apply one stable reward exactly once. The caller commits all returned state
 * together before saving; a duplicate claim returns no changed game state.
 */
export function applyRewardClaim({wallet, bag, claims, owner, claimId, currency = 0, items = {}} = {}) {
  const stable = stableOwner(owner);
  if (typeof claimId !== 'string' || !CLAIM_ID.test(claimId)) throw new TypeError('Reward claim needs a stable ID');
  if (!Number.isFinite(wallet) || wallet < 0 || !Number.isFinite(currency) || currency < 0) {
    throw new TypeError('Reward currency must be finite and nonnegative');
  }
  if (!isRecord(bag)) throw new TypeError('Reward inventory must be an object');
  const priorClaims = claims ?? {};
  validateLedger(priorClaims, stable);
  const rewardItems = validateItems(items);
  if (currency === 0 && !Object.keys(rewardItems).length) throw new TypeError('A reward claim must grant currency or an item');
  if (Object.hasOwn(priorClaims, claimId)) {
    const previous = priorClaims[claimId];
    if (previous.currency !== currency || stableJson(validateItems(previous.items || {})) !== stableJson(rewardItems)) {
      return {applied: false, reason: 'claim-conflict', claim: previous};
    }
    return {applied: false, reason: 'already-claimed', claim: previous};
  }

  const nextBag = {...bag};
  for (const [itemId, quantity] of Object.entries(rewardItems)) {
    const prior = nextBag[itemId] ?? 0;
    if (!Number.isFinite(prior) || prior < 0) throw new TypeError(`Invalid inventory count: ${itemId}`);
    nextBag[itemId] = prior + quantity;
  }
  if (!Number.isFinite(wallet + currency)) throw new TypeError('Reward would exceed the supported wallet range');
  const claim = Object.freeze({id: claimId, ownerId: stable.id, scope: stable.scope, currency, items: rewardItems});
  const nextClaims = {...priorClaims, [claimId]: claim};
  return {applied: true, wallet: wallet + currency, bag: nextBag, claims: nextClaims, claim};
}
