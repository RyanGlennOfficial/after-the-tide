const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const MAX_SNAPSHOT_ACTORS = 256;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

function normalizePresence(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('An NPC presence record is required');
  const actorId = stableId(value.actorId, 'NPC identity');
  const anchorId = stableId(value.anchorId, 'Spawn anchor');
  const regionId = stableId(value.regionId, 'NPC region');
  const state = value.state || 'present';
  if (!['reserved', 'present', 'traveling'].includes(state)) throw new TypeError('NPC presence state is invalid');
  const reservationId = value.reservationId == null ? null : stableId(value.reservationId, 'Presence reservation');
  if ((state === 'reserved') !== Boolean(reservationId)) throw new TypeError('Only reserved NPC presence may have a reservation ID');
  return Object.freeze({ actorId, anchorId, regionId, state, reservationId });
}

/** Registry for bounded NPC anchor occupancy and stable actor presence. */
export function createNpcPresenceRegistry({ worldGraph, populationRegistry } = {}) {
  if (!worldGraph || typeof worldGraph.getRegion !== 'function' || typeof worldGraph.shortestRoute !== 'function') throw new TypeError('NPC presence requires the shared world graph');
  if (!populationRegistry || typeof populationRegistry.getActor !== 'function' || typeof populationRegistry.eligibleActors !== 'function') throw new TypeError('NPC presence requires the shared population registry');
  const anchors = new Map();
  const presences = new Map();
  const reservations = new Map();
  let revision = 0;

  function registerAnchor(definition) {
    if (!definition || typeof definition !== 'object') throw new TypeError('An NPC spawn anchor is required');
    const id = stableId(definition.id, 'Spawn anchor');
    if (anchors.has(id)) throw new Error(`NPC spawn anchor already registered: ${id}`);
    const regionId = stableId(definition.regionId, 'Anchor region');
    const region = worldGraph.getRegion(regionId);
    if (!region) throw new Error(`NPC spawn anchor region is not registered: ${regionId}`);
    const position = definition.position;
    if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.z) || (position.y !== undefined && !Number.isFinite(position.y)) || (position.yaw !== undefined && !Number.isFinite(position.yaw))) throw new TypeError('NPC spawn anchor needs a finite position and optional yaw');
    if (position.x < region.bounds.minX || position.x > region.bounds.maxX || position.z < region.bounds.minZ || position.z > region.bounds.maxZ) throw new RangeError(`NPC spawn anchor ${id} at (${position.x}, ${position.z}) must lie within region ${regionId} bounds`);
    const capacity = definition.capacity === undefined ? 1 : definition.capacity;
    if (!Number.isSafeInteger(capacity) || capacity < 1) throw new RangeError('NPC spawn anchor capacity must be a positive safe integer');
    const roles = definition.roles == null ? null : [...new Set(definition.roles.map(role => stableId(role, 'Anchor role')))].sort();
    if (roles && !roles.length) throw new TypeError('An explicit anchor role list cannot be empty');
    const anchor = Object.freeze({ id, regionId, position: Object.freeze({ x: position.x, z: position.z, y: position.y ?? 0, yaw: position.yaw ?? 0 }), capacity, roles: roles && Object.freeze(roles) });
    anchors.set(id, anchor);
    return anchor;
  }

  function eligible(actorId, anchor, { day, minute, role } = {}) {
    const profile = populationRegistry.getActor(actorId);
    if (!profile || (anchor.roles && !anchor.roles.some(candidate => profile.roles.includes(candidate)))) return false;
    return populationRegistry.eligibleActors(anchor.regionId, { day, minute, role, excludeActorIds: [...presences.keys()] }).some(actor => actor.id === actorId);
  }

  function occupancy(anchorId, exceptActorId = null) {
    let count = 0;
    for (const value of presences.values()) if (value.anchorId === anchorId && value.actorId !== exceptActorId) count++;
    return count;
  }

  function reserve(actorId, anchorId, { day, minute, role } = {}) {
    stableId(actorId, 'NPC identity');
    const anchor = anchors.get(stableId(anchorId, 'Spawn anchor'));
    if (!anchor) throw new Error(`Unknown NPC spawn anchor: ${anchorId}`);
    if (presences.has(actorId)) throw new Error(`NPC already has an active presence: ${actorId}`);
    if (occupancy(anchor.id) >= anchor.capacity) return null;
    if (!eligible(actorId, anchor, { day, minute, role })) return null;
    const reservationId = `presence.${actorId}.${anchor.id}.${revision + 1}`;
    const record = normalizePresence({ actorId, anchorId: anchor.id, regionId: anchor.regionId, state: 'reserved', reservationId });
    presences.set(actorId, record);
    reservations.set(reservationId, record);
    revision++;
    return record;
  }

  function arrive(reservationId) {
    const id = stableId(reservationId, 'Presence reservation');
    const reserved = reservations.get(id);
    if (!reserved || presences.get(reserved.actorId)?.reservationId !== id) return null;
    const present = normalizePresence({ ...reserved, state: 'present', reservationId: null });
    reservations.delete(id);
    presences.set(present.actorId, present);
    revision++;
    return present;
  }

  function release(actorId) {
    const id = stableId(actorId, 'NPC identity');
    const current = presences.get(id);
    if (!current) return false;
    if (current.reservationId) reservations.delete(current.reservationId);
    presences.delete(id);
    revision++;
    return true;
  }

  /** Atomic logical relocation; visual movement/pathing remains the caller's responsibility. */
  function transfer(actorId, anchorId, { day, minute, role } = {}) {
    const id = stableId(actorId, 'NPC identity');
    const current = presences.get(id);
    const anchor = anchors.get(stableId(anchorId, 'Spawn anchor'));
    if (!current || current.state !== 'present' || current.anchorId === anchorId || !anchor) return null;
    if (occupancy(anchor.id, id) >= anchor.capacity || !eligibleForTransfer(id, anchor, { day, minute, role })) return null;
    const moved = normalizePresence({ actorId: id, anchorId: anchor.id, regionId: anchor.regionId, state: 'present' });
    presences.set(id, moved);
    revision++;
    return moved;
  }

  function eligibleForTransfer(actorId, anchor, context) {
    const profile = populationRegistry.getActor(actorId);
    if (!profile || (anchor.roles && !anchor.roles.some(candidate => profile.roles.includes(candidate)))) return false;
    return populationRegistry.eligibleActors(anchor.regionId, { ...context, excludeActorIds: [...presences.keys()].filter(id => id !== actorId) }).some(actor => actor.id === actorId);
  }

  function canRestore(actorId, anchor) {
    const profile = populationRegistry.getActor(actorId);
    const region = worldGraph.getRegion(anchor.regionId);
    if (!profile || !region || (anchor.roles && !anchor.roles.some(role => profile.roles.includes(role)))) return false;
    if (region.access === 'secret') return profile.homeRegionId === region.id || profile.allowedSecretRegionIds.includes(region.id);
    if (!profile.eraIds.includes(region.eraId)) return false;
    return profile.homeRegionId === region.id || (profile.mobilityPolicy === 'connected-public' && worldGraph.shortestRoute(profile.homeRegionId, region.id) !== null);
  }

  function snapshot() {
    const actors = [...presences.values()].sort((a, b) => a.actorId.localeCompare(b.actorId));
    return Object.freeze({ schema: 1, revision, actors: Object.freeze(actors) });
  }

  function applySnapshot(value, { afterRevision = revision } = {}) {
    if (!value || value.schema !== 1 || !Number.isInteger(value.revision) || value.revision <= afterRevision || !Array.isArray(value.actors) || value.actors.length > MAX_SNAPSHOT_ACTORS) return Object.freeze({ applied: false, reason: value?.revision <= afterRevision ? 'stale-snapshot' : 'invalid-snapshot' });
    try {
      const incoming = value.actors.map(normalizePresence);
      if (new Set(incoming.map(actor => actor.actorId)).size !== incoming.length) throw new TypeError('Duplicate actor presence');
      const reservationIds = incoming.map(actor => actor.reservationId).filter(Boolean);
      if (new Set(reservationIds).size !== reservationIds.length) throw new TypeError('Duplicate presence reservation');
      const next = new Map();
      const counts = new Map();
      for (const actor of incoming) {
        const anchor = anchors.get(actor.anchorId);
        if (!anchor || anchor.regionId !== actor.regionId || !canRestore(actor.actorId, anchor)) throw new TypeError('Actor is not authorized for the spawn anchor');
        counts.set(anchor.id, (counts.get(anchor.id) || 0) + 1);
        if (counts.get(anchor.id) > anchor.capacity) throw new TypeError('Snapshot exceeds spawn anchor capacity');
        next.set(actor.actorId, actor);
      }
      presences.clear(); reservations.clear();
      for (const [id, actor] of next) {
        presences.set(id, actor);
        if (actor.reservationId) reservations.set(actor.reservationId, actor);
      }
      revision = value.revision;
      return Object.freeze({ applied: true, snapshot: snapshot() });
    } catch {
      return Object.freeze({ applied: false, reason: 'invalid-presence-state' });
    }
  }

  return Object.freeze({
    registerAnchor,
    getAnchor: id => anchors.get(id) || null,
    listAnchors: () => [...anchors.values()],
    getPresence: id => presences.get(id) || null,
    listPresences: () => [...presences.values()],
    reserve, arrive, release, transfer, snapshot, applySnapshot,
    occupancy,
    get revision() { return revision; }
  });
}
