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
export function decodeSaveRecord(raw) {
  if (raw === null || raw === undefined || raw === '') {
    return {ok: true, kind: 'empty', schemaVersion: null, data: null};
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
    if (record.schemaVersion !== CURRENT_SAVE_SCHEMA || !isSavePayload(record.data)) {
      return {ok: false, kind: 'invalid', reason: 'invalid-envelope', schemaVersion: record.schemaVersion, data: null};
    }
    return {ok: true, kind: 'envelope', schemaVersion: record.schemaVersion, data: record.data};
  }

  if (!isSavePayload(record)) return {ok: false, kind: 'invalid', reason: 'invalid-legacy-save', data: null};
  return {ok: true, kind: 'legacy', schemaVersion: 0, data: record};
}

export function encodeSaveRecord(data) {
  if (!isSavePayload(data)) throw new TypeError('Save data must be an object with a valid wallet balance');
  return JSON.stringify({format: SAVE_FORMAT, schemaVersion: CURRENT_SAVE_SCHEMA, data});
}
