import {createOwnershipRef} from './identity-contract.js?v=3.15.10';

export const PROGRESS_FORMAT = 'ratlaw.progress';
export const PROGRESS_SCHEMA = 1;

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function stableValue(value, seen = new Set()) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value !== 'object' || seen.has(value)) throw new TypeError('Progress values must be finite, acyclic JSON data');
  seen.add(value);
  let result;
  if (Array.isArray(value)) result = value.map(item => stableValue(item, seen));
  else {
    if (!isRecord(value)) throw new TypeError('Progress objects must be plain records');
    result = Object.create(null);
    for (const key of Object.keys(value).sort()) result[key] = stableValue(value[key], seen);
  }
  seen.delete(value);
  return result;
}

function stableJson(value) {
  return JSON.stringify(stableValue(value));
}

function requireMap(value, label) {
  if (value === undefined || value === null) return {};
  if (!isRecord(value)) throw new TypeError(`${label} progress must be an object`);
  return value;
}

function entries(map, ownerId, valueName) {
  return Object.keys(map).sort().map(id => {
    if (!id) throw new TypeError('Progress IDs cannot be empty');
    return {id, [valueName]: stableValue(map[id]), ownerId};
  });
}

/** Mirror the existing completion and journal maps under the save owner. */
export function createProgressSnapshot(completed, questStates, owner) {
  const stableOwner = createOwnershipRef(owner?.id, owner?.scope || 'personal');
  const completionFlags = entries(requireMap(completed, 'Completion'), stableOwner.id, 'value');
  const activeQuests = entries(requireMap(questStates, 'Quest'), stableOwner.id, 'state');
  return Object.freeze({format: PROGRESS_FORMAT, schemaVersion: PROGRESS_SCHEMA, owner: stableOwner,
    completionFlags, activeQuests});
}

/** Verify IDs, values, ownership, ordering, and both compatibility projections. */
export function progressMatchesLegacyState(snapshot, completed, questStates, owner) {
  try {
    const expected = createProgressSnapshot(completed, questStates, owner);
    if (!snapshot || snapshot.format !== PROGRESS_FORMAT || snapshot.schemaVersion !== PROGRESS_SCHEMA ||
        snapshot.owner?.id !== expected.owner.id || snapshot.owner?.scope !== expected.owner.scope ||
        !Array.isArray(snapshot.completionFlags) || !Array.isArray(snapshot.activeQuests)) return false;
    return stableJson(snapshot.completionFlags) === stableJson(expected.completionFlags) &&
      stableJson(snapshot.activeQuests) === stableJson(expected.activeQuests);
  } catch {
    return false;
  }
}
