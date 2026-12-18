const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ACTIONS = new Set(['offer', 'accept', 'cancel', 'busy']);

function validTotal(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

/** Normalize the small host-authoritative message used by a shared inn vote. */
export function normalizeSharedInnMessage(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || value.type !== 'inn' || !ACTIONS.has(value.action)) return null;
  if (typeof value.id !== 'string' || !UUID.test(value.id) || !validTotal(value.total)) return null;
  return Object.freeze({ type: 'inn', action: value.action, id: value.id, total: value.total });
}

/** Build an outbound message only after validating the same wire contract used by guests. */
export function createSharedInnMessage(action, id, total) {
  return normalizeSharedInnMessage({ type: 'inn', action, id, total });
}
