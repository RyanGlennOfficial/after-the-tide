const ID_PATTERN = /^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const REGION_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const CHANNELS = new Set(['text', 'telephone', 'pager', 'letter']);
const MAX_CONTACTS = 512;
const MAX_TEXT = 96;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable NPC identity`);
  return value;
}

function regionId(value) {
  if (typeof value !== 'string' || !REGION_PATTERN.test(value)) throw new TypeError('Contact home region must be a stable region ID');
  return value;
}

function text(value, label) {
  if (typeof value !== 'string' || !value.trim() || value.length > MAX_TEXT) throw new TypeError(`${label} must be nonempty text of at most ${MAX_TEXT} characters`);
  return value.trim();
}

function minute(value, label, {nullable = false} = {}) {
  if (nullable && value === null) return null;
  if (!Number.isSafeInteger(value) || value < 0) throw new TypeError(`${label} must be a nonnegative safe integer${nullable ? ' or null' : ''}`);
  return value;
}

function normalizeContact(value, {requireAddedAt = true} = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('A contact record is required');
  const actorId = stableId(value.actorId, 'Contact actor ID');
  const displayName = text(value.displayName, 'Contact display name');
  const role = text(value.role, 'Contact role');
  const homeRegionId = regionId(value.homeRegionId);
  const addedAtMinute = requireAddedAt || value.addedAtMinute !== undefined ? minute(value.addedAtMinute, 'Contact addedAtMinute') : 0;
  const lastInteractionMinute = value.lastInteractionMinute === undefined ? addedAtMinute : minute(value.lastInteractionMinute, 'Contact lastInteractionMinute');
  const preferredChannel = value.preferredChannel === undefined ? 'text' : value.preferredChannel;
  if (!CHANNELS.has(preferredChannel)) throw new TypeError('Unsupported contact communication channel');
  return {
    actorId,
    displayName,
    role,
    homeRegionId,
    addedAtMinute,
    lastInteractionMinute: Math.max(addedAtMinute, lastInteractionMinute),
    preferredChannel,
    notifications: value.notifications !== false,
    muted: value.muted === true,
    blocked: value.blocked === true
  };
}

/** Personal, opt-in contact records. This stores preferences only; it does not create messages. */
export function createNpcContactBook({maxContacts = MAX_CONTACTS} = {}) {
  if (!Number.isInteger(maxContacts) || maxContacts < 1 || maxContacts > MAX_CONTACTS) throw new TypeError(`maxContacts must be an integer from 1 through ${MAX_CONTACTS}`);
  const contacts = new Map();

  function add(value) {
    const contact = normalizeContact(value);
    if (contacts.has(contact.actorId)) return {ok: false, reason: 'already-added', contact: contacts.get(contact.actorId)};
    if (contacts.size >= maxContacts) return {ok: false, reason: 'contact-limit'};
    contacts.set(contact.actorId, Object.freeze(contact));
    return {ok: true, contact: contacts.get(contact.actorId)};
  }

  function get(actorId) {
    if (typeof actorId !== 'string' || !ID_PATTERN.test(actorId)) return null;
    return contacts.get(actorId) || null;
  }

  function has(actorId) { return !!get(actorId); }

  function updateInteraction(actorId, absoluteMinute) {
    const current = get(actorId);
    if (!current) return {ok: false, reason: 'not-added'};
    const nextMinute = minute(absoluteMinute, 'Contact interaction minute');
    const next = Object.freeze({...current, lastInteractionMinute: Math.max(current.lastInteractionMinute, nextMinute)});
    contacts.set(actorId, next);
    return {ok: true, contact: next};
  }

  function setPreferences(actorId, patch = {}) {
    const current = get(actorId);
    if (!current) return {ok: false, reason: 'not-added'};
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) throw new TypeError('Contact preferences must be an object');
    const next = {...current};
    for (const key of ['notifications', 'muted', 'blocked']) if (Object.hasOwn(patch, key)) {
      if (typeof patch[key] !== 'boolean') throw new TypeError(`Contact preference ${key} must be boolean`);
      next[key] = patch[key];
    }
    contacts.set(actorId, Object.freeze(next));
    return {ok: true, contact: contacts.get(actorId)};
  }

  function remove(actorId) {
    if (typeof actorId !== 'string' || !ID_PATTERN.test(actorId)) return false;
    return contacts.delete(actorId);
  }

  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.contacts)) return false;
    const restored = new Map();
    for (const row of snapshot.contacts.slice(-maxContacts)) {
      try {
        const contact = normalizeContact(row);
        if (restored.has(contact.actorId)) continue;
        restored.set(contact.actorId, Object.freeze(contact));
      } catch { /* Preserve the rest of an older save if one contact is malformed. */ }
    }
    contacts.clear();
    for (const [id, contact] of restored) contacts.set(id, contact);
    return true;
  }

  function list() {
    return [...contacts.values()].sort((a, b) => b.lastInteractionMinute - a.lastInteractionMinute || a.displayName.localeCompare(b.displayName) || a.actorId.localeCompare(b.actorId));
  }

  return Object.freeze({add, get, has, updateInteraction, setPreferences, remove, restore, list, snapshot: () => ({schema: 1, contacts: list()})});
}

