const NPC_ID = /^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const GROUP_TOPICS = new Set(['wildlife', 'photography', 'refreshments', 'exploring']);
const GROUP_ACTIVITIES = Object.freeze({
  wildlife: 'leisure.wildlife-watching',
  photography: 'leisure.wildlife-watching',
  refreshments: 'leisure.refreshment',
  exploring: 'leisure.garden-rest'
});
const MIN_GROUP_SIZE = 3;
const MAX_GROUP_SIZE = 4;
const MAX_HISTORY = 256;

function validNpc(id) { return typeof id === 'string' && NPC_ID.test(id); }
function validMinute(value) { return Number.isFinite(value) && value >= 0; }
function relationshipReady(row) {
  return !!row && Number.isFinite(row.familiarity) && row.familiarity >= 10 &&
    Number.isFinite(row.trust) && row.trust >= 2;
}

/**
 * Select a third visitor for a small, already-familiar NPC group.
 * The caller supplies runtime eligibility and relationship lookup so this
 * module does not own world state or invent social connections.
 */
export function selectNpcGroupInvitees({hosts = [], candidates = [], topic, relationshipFor, maxDistance = 4.5, maxAdditional = 2} = {}) {
  if (!Array.isArray(hosts) || hosts.length !== 2 || !hosts.every(host => validNpc(host?.id))) return null;
  if (hosts[0].id === hosts[1].id || !GROUP_TOPICS.has(topic) || typeof relationshipFor !== 'function') return null;
  if (!Number.isFinite(maxDistance) || maxDistance <= 0 || !Number.isInteger(maxAdditional) || maxAdditional < 1 || maxAdditional > 2) return null;
  const hostZone = hosts[0].zone;
  if (hosts.some(host => host.zone !== hostZone || !Number.isFinite(host.x) || !Number.isFinite(host.z))) return null;
  const ranked = [];
  for (const candidate of candidates) {
    if (!validNpc(candidate?.id) || hosts.some(host => host.id === candidate.id) || candidate.zone !== hostZone ||
        candidate.ready !== true || !Number.isFinite(candidate.x) || !Number.isFinite(candidate.z) ||
        !Number.isFinite(candidate.topicScore) || candidate.topicScore < 45) continue;
    const distances = hosts.map(host => Math.hypot(candidate.x - host.x, candidate.z - host.z));
    const distance = Math.min(...distances);
    if (distance > maxDistance || !hosts.every(host => relationshipReady(relationshipFor(host.id, candidate.id)))) continue;
    const sociability = Number.isFinite(candidate.sociability) ? candidate.sociability : 0;
    ranked.push({candidate, score: distance * 2 - candidate.topicScore / 25 - sociability / 100});
  }
  ranked.sort((a, b) => a.score - b.score || a.candidate.id.localeCompare(b.candidate.id));
  const selected = [];
  for (const row of ranked) {
    if (selected.length >= maxAdditional) break;
    if (selected.every(previous => relationshipReady(relationshipFor(previous.candidate.id, row.candidate.id)))) selected.push(row);
  }
  return selected.map(row => row.candidate);
}

export function selectNpcGroupInvitee(options = {}) {
  return selectNpcGroupInvitees({...options, maxAdditional: 1})?.[0] || null;
}

export function createNpcGroupOutingPlan({participants = [], topic, activityId, venueId, capacity, planningWindowId, nowMinute} = {}) {
  const ids = participants.map(participant => typeof participant === 'string' ? participant : participant?.identityId);
  if (ids.length < MIN_GROUP_SIZE || ids.length > MAX_GROUP_SIZE || new Set(ids).size !== ids.length || !ids.every(validNpc) ||
      !GROUP_TOPICS.has(topic) || GROUP_ACTIVITIES[topic] !== activityId || typeof venueId !== 'string' ||
      !Number.isInteger(capacity) || capacity < ids.length || typeof planningWindowId !== 'string' ||
      !validMinute(nowMinute)) return null;
  return Object.freeze({schema: 1, participants: Object.freeze([...ids]), topic, activityId, venueId,
    capacity, planningWindowId, plannedMinute: Math.floor(nowMinute)});
}

export function createNpcGroupOutingHistory() {
  const history = [];
  function record({outingId, participants = [], activityId, venueId, minute, state = 'completed'} = {}) {
    const ids = participants.map(participant => typeof participant === 'string' ? participant : participant?.identityId);
    if (typeof outingId !== 'string' || outingId.length < 1 || outingId.length > 180 ||
        ids.length < MIN_GROUP_SIZE || ids.length > MAX_GROUP_SIZE || new Set(ids).size !== ids.length || !ids.every(validNpc) ||
        !Object.values(GROUP_ACTIVITIES).includes(activityId) || typeof venueId !== 'string' ||
        !validMinute(minute) || typeof state !== 'string' || state.length < 1 || state.length > 64) return false;
    const plannedIndex = history.findIndex(row => row.outingId === outingId && row.state === 'planned');
    if (state !== 'planned' && plannedIndex >= 0) history.splice(plannedIndex, 1);
    if (state === 'planned' && plannedIndex >= 0) return false;
    const key = `${outingId}|${state}|${Math.floor(minute)}`;
    if (history.some(row => row.key === key)) return false;
    history.push(Object.freeze({key, outingId, participants: Object.freeze([...ids]), groupSize: ids.length,
      activityId, venueId, minute: Math.floor(minute), state}));
    while (history.length > MAX_HISTORY) history.shift();
    return true;
  }
  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.history)) return false;
    history.length = 0;
    for (const row of snapshot.history.slice(-MAX_HISTORY)) {
      record({...row, state: row.state === 'planned' ? 'reloaded-abandoned' : row.state});
    }
    return true;
  }
  return Object.freeze({record, restore,
    historyForActor: actorId => validNpc(actorId) ? history.filter(row => row.participants.includes(actorId)) : [],
    snapshot: () => ({schema: 1, history: [...history]})});
}

export const NPC_GROUP_OUTING_MAX_PARTICIPANTS = MAX_GROUP_SIZE;
