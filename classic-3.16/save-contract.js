import {createOwnershipRef} from './identity-contract.js?v=3.15.10';
import {createInventorySnapshot,inventoryMatchesLegacyBag} from './inventory-contract.js?v=3.15.11';
import {createProgressSnapshot,progressMatchesLegacyState} from './progress-contract.js?v=3.15.12';
import {createRewardLedgerSnapshot,rewardLedgerMatchesLegacyClaims} from './reward-transaction.js?v=3.15.13';
/** Compatibility boundary for the existing local Ratlaw save slot. */
export const CURRENT_SAVE_SCHEMA = 1;
export const SAVE_FORMAT = 'ratlaw.save';

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isSavePayload(value) {
  return isRecord(value) && Number.isFinite(value.wallet) && value.wallet >= 0;
}

/**
 * Decode the legacy flat save or a versioned envelope without mutating it.
 * Unsupported/corrupt records are explicitly rejected so callers can preserve
 * them instead of silently replacing progress with a new save.
 */
function readOwner(owner) {
  if (owner === undefined || owner === null) return null;
  try { return createOwnershipRef(owner.id, owner.scope); }
  catch { return false; }
}

export function decodeSaveRecord(raw) {
  if (raw === null || raw === undefined || raw === '') {
    return {ok: true, kind: 'empty', schemaVersion: null, owner: null, data: null};
  }

  let record;
  try {
    record = typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    return {ok: false, kind: 'invalid', reason: 'malformed-json', data: null};
  }
  if (!isRecord(record)) return {ok: false, kind: 'invalid', reason: 'not-an-object', data: null};

  if (Object.hasOwn(record, 'format')) {
    if (record.format !== SAVE_FORMAT) return {ok: false, kind: 'unsupported', reason: 'unknown-format', data: null};
    if (!Number.isInteger(record.schemaVersion) || record.schemaVersion < 1) {
      return {ok: false, kind: 'invalid', reason: 'invalid-schema-version', data: null};
    }
    if (record.schemaVersion > CURRENT_SAVE_SCHEMA) {
      return {ok: false, kind: 'unsupported', reason: 'newer-schema', schemaVersion: record.schemaVersion, data: null};
    }
    const owner = readOwner(record.owner);
    const inventoryValid = record.inventory === undefined ? true : owner && inventoryMatchesLegacyBag(record.inventory, record.data?.bag || {}, owner);
    const progressValid = record.progress === undefined ? true : owner && progressMatchesLegacyState(record.progress, record.data?.completed || {}, record.data?.questStates || {}, owner);
    const rewardsValid = record.rewards === undefined ? true : owner && rewardLedgerMatchesLegacyClaims(record.rewards, record.data?.rewardClaims || {}, owner);
    if (record.schemaVersion !== CURRENT_SAVE_SCHEMA || !isSavePayload(record.data) || owner === false || !inventoryValid || !progressValid || !rewardsValid) {
      return {ok: false, kind: 'invalid', reason: 'invalid-envelope', schemaVersion: record.schemaVersion, owner: null, data: null};
    }
    return {ok: true, kind: 'envelope', schemaVersion: record.schemaVersion, owner, inventory: record.inventory || null, progress: record.progress || null, rewards: record.rewards || null, data: record.data};
  }

  if (!isSavePayload(record)) return {ok: false, kind: 'invalid', reason: 'invalid-legacy-save', data: null};
  return {ok: true, kind: 'legacy', schemaVersion: 0, owner: null, data: record};
}

export function encodeSaveRecord(data, {owner} = {}) {
  if (!isSavePayload(data)) throw new TypeError('Save data must be an object with a valid wallet balance');
  const stableOwner = createOwnershipRef(owner?.id, owner?.scope || 'personal');
  const inventory = createInventorySnapshot(data.bag || {}, stableOwner);
  const progress = createProgressSnapshot(data.completed || {}, data.questStates || {}, stableOwner);
  const rewards = createRewardLedgerSnapshot(data.rewardClaims || {}, stableOwner);
  return JSON.stringify({format: SAVE_FORMAT, schemaVersion: CURRENT_SAVE_SCHEMA, owner: stableOwner, inventory, progress, rewards, data});
}
