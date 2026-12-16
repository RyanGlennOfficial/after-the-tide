import {NPC_SOCIAL_TOPICS} from './npc-social-relations.js?v=3.15.90';

const TOPICS = new Set(NPC_SOCIAL_TOPICS);
const ID = /^[a-z0-9][a-z0-9._:-]{0,159}$/;
const MAX_CONVERSATIONS = 4;
const MAX_GROUP_OUTINGS = 3;
const MIN_GROUP_PARTICIPANTS = 3;
const MAX_GROUP_PARTICIPANTS = 4;
const MAX_LINE = 500;
const GROUP_ACTIVITIES = new Set(['leisure.wildlife-watching', 'leisure.refreshment', 'leisure.garden-rest']);
const GROUP_PHASES = new Set(['travel', 'working']);

function validId(value) { return typeof value === 'string' && ID.test(value); }
function npcId(value) { return validId(value) && value.startsWith('npc.'); }
function district(value) { return Number.isInteger(value) && value >= 0 && value <= 31; }
function actor(value) {
  if (!value || !npcId(value.actorId) || ![value.x, value.z, value.yaw].every(Number.isFinite) ||
      Math.abs(value.x) > 10000 || Math.abs(value.z) > 10000 || Math.abs(value.yaw) > 100) {
    throw new TypeError('Invalid social actor');
  }
  return Object.freeze({actorId: value.actorId, x: value.x, z: value.z, yaw: value.yaw});
}
function groupOuting(value) {
  if (!value || !validId(value.id) || !district(value.zone) || !GROUP_ACTIVITIES.has(value.activityId) ||
      !validId(value.venueId) || !GROUP_PHASES.has(value.phase) || !Array.isArray(value.participants) ||
      value.participants.length < MIN_GROUP_PARTICIPANTS || value.participants.length > MAX_GROUP_PARTICIPANTS) throw new TypeError('Invalid NPC group outing');
  const participants = value.participants.map(actor);
  const ids = participants.map(participant => participant.actorId);
  if (new Set(ids).size !== ids.length) throw new TypeError('Duplicate group-outing participant');
  return Object.freeze({id: value.id, zone: value.zone, activityId: value.activityId, venueId: value.venueId,
    phase: value.phase, participants: Object.freeze(participants)});
}

/** A bounded visual view of host-owned conversations and nearby speech. */
export function createNpcSocialSnapshot({conversations = [], groupOutings = [], comment = null, revision} = {}) {
  if (!Number.isInteger(revision) || revision < 0 || !Array.isArray(conversations) || conversations.length > MAX_CONVERSATIONS ||
      !Array.isArray(groupOutings) || groupOutings.length > MAX_GROUP_OUTINGS) {
    throw new TypeError('Invalid NPC social snapshot');
  }
  const normalized = conversations.map(c => {
    if (!c || !validId(c.id) || !district(c.zone) || !TOPICS.has(c.topic) || !Array.isArray(c.participants) || c.participants.length !== 2) {
      throw new TypeError('Invalid NPC conversation');
    }
    const participants = c.participants.map(actor);
    if (participants[0].actorId === participants[1].actorId) throw new TypeError('Duplicate conversation participant');
    return Object.freeze({id: c.id, zone: c.zone, topic: c.topic, participants: Object.freeze(participants)});
  });
  const normalizedGroups = groupOutings.map(groupOuting);
  const ids = normalized.flatMap(c => c.participants.map(p => p.actorId));
  const groupIds = normalizedGroups.flatMap(group => group.participants.map(p => p.actorId));
  const allIds = [...ids, ...groupIds];
  if (new Set(ids).size !== ids.length || new Set(groupIds).size !== groupIds.length || new Set(allIds).size !== allIds.length) {
    throw new TypeError('NPC appears in multiple social activities');
  }
  let speech = null;
  if (comment) {
    if (!npcId(comment.actorId) || !district(comment.zone) || typeof comment.line !== 'string' || !comment.line.trim() ||
        comment.line.length > MAX_LINE || !Number.isFinite(comment.remainingMs) || comment.remainingMs <= 0 || comment.remainingMs > 5000) {
      throw new TypeError('Invalid NPC social speech');
    }
    speech = Object.freeze({actorId: comment.actorId, zone: comment.zone, line: comment.line, remainingMs: comment.remainingMs});
  }
  return Object.freeze({schema: 1, revision, conversations: Object.freeze(normalized), groupOutings: Object.freeze(normalizedGroups), comment: speech});
}

/** Reject a stale or malformed snapshot before changing any guest state. */
export function readNpcSocialSnapshot(value, {afterRevision = 0} = {}) {
  if (!value || value.schema !== 1 || !Number.isInteger(value.revision) || value.revision <= afterRevision) {
    return Object.freeze({applied: false, reason: 'stale-or-invalid-snapshot'});
  }
  try {
    return Object.freeze({applied: true, snapshot: createNpcSocialSnapshot(value)});
  } catch {
    return Object.freeze({applied: false, reason: 'invalid-social-state'});
  }
}
