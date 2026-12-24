const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const ACTIVITY_STATES = new Set(['waiting', 'travel', 'waiting-slot', 'working']);
const ROUTINE_TASKS = new Set(['camera', 'drink', 'rest']);
const RESERVATION_STATES = new Set(['reserved', 'arrived', 'active', 'completed', 'released', 'expired']);
const MAX_ACTORS = 64;

function validId(value) { return typeof value === 'string' && ID_PATTERN.test(value); }
function finite(value) { return Number.isFinite(value); }
function optionalId(value) { return value == null || validId(value); }

function normalizeActor(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('An NPC activity record is required');
  if (!validId(value.actorId) || !value.actorId.startsWith('npc.') || value.actorId.length>160 || !Number.isInteger(value.zone) || value.zone < 0 || value.zone > 31) throw new TypeError('NPC activity identity or district is invalid');
  if (![value.x, value.z, value.yaw].every(finite) || Math.abs(value.x) > 10000 || Math.abs(value.z) > 10000 || Math.abs(value.yaw) > 100) throw new TypeError('NPC activity position is invalid');
  if (!ACTIVITY_STATES.has(value.state)) throw new TypeError('NPC activity state is invalid');
  if (!optionalId(value.regionId) || !optionalId(value.activityId) || !optionalId(value.venueId) || !optionalId(value.reservationId) || !optionalId(value.planningWindowId)) throw new TypeError('NPC activity references an invalid stable ID');
  if (value.task != null && !ROUTINE_TASKS.has(value.task)) throw new TypeError('NPC routine task is invalid');
  if (value.reservationState != null && !RESERVATION_STATES.has(value.reservationState)) throw new TypeError('NPC reservation state is invalid');
  if (value.reservationStartMinute != null && (!finite(value.reservationStartMinute) || value.reservationStartMinute < 0)) throw new TypeError('NPC reservation start is invalid');
  for (const key of ['targetX', 'targetZ', 'faceX', 'faceZ', 'anchorX', 'anchorZ']) {
    if (value[key] != null && (!finite(value[key]) || Math.abs(value[key]) > 10000)) throw new TypeError(`NPC ${key} is invalid`);
  }
  const actor = {
    actorId: value.actorId, zone: value.zone, regionId: value.regionId ?? null, x: value.x, z: value.z, yaw: value.yaw,
    state: value.state, task: value.task ?? null, activityId: value.activityId ?? null,
    venueId: value.venueId ?? null, anchorX: value.anchorX ?? null, anchorZ: value.anchorZ ?? null, targetX: value.targetX ?? null, targetZ: value.targetZ ?? null,
    faceX: value.faceX ?? null, faceZ: value.faceZ ?? null,
    reservationId: value.reservationId ?? null, reservationState: value.reservationState ?? null,
    reservationStartMinute: value.reservationStartMinute ?? null,
    planningWindowId: value.planningWindowId ?? null
  };
  if ((actor.anchorX === null) !== (actor.anchorZ === null) || (actor.faceX === null) !== (actor.faceZ === null)) throw new TypeError('NPC activity coordinate pair is incomplete');
  if (actor.state !== 'waiting' && (!actor.activityId || !actor.venueId || actor.targetX === null || actor.targetZ === null)) {
    throw new TypeError('An active NPC routine needs its activity, venue and target');
  }
  return Object.freeze(actor);
}

/** Small, validated host-owned snapshots for recurring NPC flexible activities. */
export function createNpcActivitySnapshot(records, revision) {
  if (!Array.isArray(records) || records.length > MAX_ACTORS || !Number.isInteger(revision) || revision < 0) throw new TypeError('NPC activity snapshot is invalid');
  const actors = records.map(normalizeActor).sort((a, b) => a.actorId.localeCompare(b.actorId));
  if (new Set(actors.map(actor => actor.actorId)).size !== actors.length) throw new TypeError('NPC activity snapshot has duplicate actors');
  return Object.freeze({ schema: 1, revision, actors: Object.freeze(actors) });
}

/** Reject stale or malformed guest updates without partially applying any actor. */
export function readNpcActivitySnapshot(snapshot, { afterRevision = 0 } = {}) {
  if (!snapshot || typeof snapshot !== 'object' || snapshot.schema !== 1 || !Number.isInteger(snapshot.revision) || snapshot.revision <= afterRevision || !Array.isArray(snapshot.actors) || snapshot.actors.length > MAX_ACTORS) {
    return Object.freeze({ applied: false, reason: snapshot?.revision <= afterRevision ? 'stale-snapshot' : 'invalid-snapshot' });
  }
  try {
    const normalized = createNpcActivitySnapshot(snapshot.actors, snapshot.revision);
    return Object.freeze({ applied: true, snapshot: normalized });
  } catch {
    return Object.freeze({ applied: false, reason: 'invalid-actor-state' });
  }
}
