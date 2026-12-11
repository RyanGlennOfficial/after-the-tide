/** Stable actor IDs and explicit ownership references shared by Ratlaw systems. */
const ID_PATTERN = /^[a-z][a-z0-9._:-]{1,126}$/;
const IDENTITY_KINDS = new Set(['player', 'npc', 'entity', 'item']);
const OWNERSHIP_SCOPES = new Set(['personal', 'shared', 'cooperative', 'contextual']);

export function isStableIdentityId(id) {
  return typeof id === 'string' && ID_PATTERN.test(id);
}

export function createPlayerIdentity(id) {
  let stableId = id;
  if (stableId === undefined) {
    const uuid = globalThis.crypto?.randomUUID?.();
    stableId = `player.${uuid || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`}`;
  }
  if (!isStableIdentityId(stableId) || !stableId.startsWith('player.')) {
    throw new TypeError('Player identity must use a stable player.* ID');
  }
  return Object.freeze({id: stableId, kind: 'player'});
}

export function createOwnershipRef(ownerId, scope = 'personal') {
  if (!isStableIdentityId(ownerId)) throw new TypeError('Ownership needs a stable owner ID');
  if (!OWNERSHIP_SCOPES.has(scope)) throw new TypeError(`Unsupported ownership scope: ${scope}`);
  return Object.freeze({id: ownerId, scope});
}

/** Small registry; content modules can add NPC, item, and world identities later. */
export function createIdentityRegistry() {
  const identities = new Map();

  function register({id, kind, ownership = null} = {}) {
    if (!isStableIdentityId(id)) throw new TypeError('Identity ID must be stable lowercase text');
    if (!IDENTITY_KINDS.has(kind)) throw new TypeError(`Unsupported identity kind: ${kind}`);
    if (identities.has(id)) throw new Error(`Identity already registered: ${id}`);
    const owner = ownership === null ? null : createOwnershipRef(ownership.id, ownership.scope);
    const identity = Object.freeze({id, kind, ownership: owner});
    identities.set(id, identity);
    return () => identities.delete(id);
  }

  function validate() {
    const issues = [];
    for (const identity of identities.values()) {
      if (!isStableIdentityId(identity.id)) issues.push({code: 'invalid-identity-id', id: identity.id});
      if (!IDENTITY_KINDS.has(identity.kind)) issues.push({code: 'invalid-identity-kind', id: identity.id});
      if (identity.ownership && !isStableIdentityId(identity.ownership.id)) issues.push({code: 'invalid-owner-id', id: identity.id});
    }
    return {valid: issues.length === 0, issues, identityCount: identities.size};
  }

  return Object.freeze({
    register,
    get: id => identities.get(id) || null,
    list: () => [...identities.values()],
    validate
  });
}
