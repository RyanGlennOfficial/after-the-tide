const ACTOR_ID = /^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const STATES = new Set(['pending', 'replied', 'expired', 'cancelled']);
const MAX_REQUESTS = 256;
const REPLY_DELAY = 5;
const REQUEST_COOLDOWN = 90;
const REQUEST_LIFETIME = 2880;

function validMinute(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

/** True only for an actual runnable hard commitment overlapping this minute. */
export function npcHasHardCommitment(schedule, absoluteMinute) {
  if (!schedule || !Array.isArray(schedule.week)) return false;
  return schedule.week.some(item => item?.entry?.commitment === 'hard' &&
    ['ready', 'fallback-ready'].includes(item.status) &&
    item.startMinute <= absoluteMinute && absoluteMinute < item.endMinute);
}

function available(context, absoluteMinute) {
  if (!context || context.present !== true) return false;
  if (context.busy === true || ['presenting', 'working', 'socializing'].includes(context.activityState)) return false;
  return !npcHasHardCommitment(context.schedule, absoluteMinute);
}

function replyText(context) {
  if (context.affinityBand === 'strained') return 'Thanks for checking in. I hope your day goes smoothly.';
  if (context.affinityBand === 'close') return 'It is good to hear from you! I hope you are enjoying the sanctuary.';
  return 'Thanks for checking in. I hope you are enjoying your visit.';
}

/** Personal authored check-ins; processing only reads world context and never changes an NPC's plans. */
export function createNpcReplyService({contacts, messages, maxRequests = MAX_REQUESTS} = {}) {
  if (!contacts || typeof contacts.get !== 'function' || !messages || typeof messages.get !== 'function' ||
      typeof messages.sendPlayer !== 'function' || typeof messages.receiveNpc !== 'function') {
    throw new TypeError('Contact and message books are required');
  }
  if (!Number.isInteger(maxRequests) || maxRequests < 1 || maxRequests > MAX_REQUESTS) throw new TypeError('Invalid reply request limit');
  const requests = new Map();

  function requestCheckIn(actorId, absoluteMinute) {
    if (!validMinute(absoluteMinute)) throw new TypeError('Request minute must be a nonnegative safe integer');
    const contact = contacts.get(actorId);
    if (!contact) return {ok: false, reason: 'no-contact'};
    if (contact.blocked) return {ok: false, reason: 'blocked'};
    const previous = requests.get(actorId);
    if (previous?.status === 'pending') return {ok: false, reason: 'pending'};
    if (previous && absoluteMinute < previous.requestedAtMinute + REQUEST_COOLDOWN) return {ok: false, reason: 'cooldown', availableAtMinute: previous.requestedAtMinute + REQUEST_COOLDOWN};
    if (!previous && requests.size >= maxRequests) return {ok: false, reason: 'request-limit'};
    const sent = messages.sendPlayer({actorId, body: 'Hi! How is your day going?', absoluteMinute});
    if (!sent.ok) return sent;
    const request = {actorId, messageId: sent.message.id, requestedAtMinute: absoluteMinute, status: 'pending', completedAtMinute: null};
    requests.set(actorId, request);
    return {ok: true, request: {...request}};
  }

  function cancel(actorId, absoluteMinute) {
    if (!validMinute(absoluteMinute)) throw new TypeError('Cancellation minute must be a nonnegative safe integer');
    const request = requests.get(actorId);
    if (!request || request.status !== 'pending') return false;
    requests.set(actorId, {...request, status: 'cancelled', completedAtMinute: Math.max(request.requestedAtMinute, absoluteMinute)});
    return true;
  }

  function process(absoluteMinute, resolveContext) {
    if (!validMinute(absoluteMinute) || typeof resolveContext !== 'function') throw new TypeError('Reply processing requires a minute and context resolver');
    const changes = [];
    for (const [actorId, request] of requests) {
      if (request.status !== 'pending') continue;
      const contact = contacts.get(actorId);
      if (!contact || contact.blocked) {
        cancel(actorId, absoluteMinute);
        changes.push({actorId, status: 'cancelled'});
        continue;
      }
      if (absoluteMinute < request.requestedAtMinute + REPLY_DELAY) continue;
      if (absoluteMinute >= request.requestedAtMinute + REQUEST_LIFETIME) {
        requests.set(actorId, {...request, status: 'expired', completedAtMinute: absoluteMinute});
        changes.push({actorId, status: 'expired'});
        continue;
      }
      const context = resolveContext(actorId);
      if (!available(context, absoluteMinute)) continue;
      const received = messages.receiveNpc({actorId, body: replyText(context), absoluteMinute});
      if (!received.ok) continue;
      requests.set(actorId, {...request, status: 'replied', completedAtMinute: absoluteMinute});
      changes.push({actorId, status: 'replied', notification: received.notification});
    }
    return changes;
  }

  function get(actorId) {
    const request = requests.get(actorId);
    return request ? {...request} : null;
  }

  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.requests)) return false;
    const restored = new Map();
    for (const row of snapshot.requests.slice(-maxRequests)) {
      if (!row || typeof row.actorId !== 'string' || !ACTOR_ID.test(row.actorId) || restored.has(row.actorId) ||
          !contacts.get(row.actorId) || !STATES.has(row.status) || !validMinute(row.requestedAtMinute) ||
          (row.status === 'pending' ? row.completedAtMinute !== null : !validMinute(row.completedAtMinute) || row.completedAtMinute < row.requestedAtMinute)) continue;
      const source = messages.get(row.actorId)?.messages.find(item => item.id === row.messageId && item.sender === 'player');
      if (!source || source.createdAtMinute !== row.requestedAtMinute || source.body !== 'Hi! How is your day going?') continue;
      const status = row.status === 'pending' && contacts.get(row.actorId).blocked ? 'cancelled' : row.status;
      restored.set(row.actorId, {actorId: row.actorId, messageId: row.messageId, requestedAtMinute: row.requestedAtMinute, status, completedAtMinute: status === 'cancelled' && row.completedAtMinute === null ? row.requestedAtMinute : row.completedAtMinute});
    }
    requests.clear();
    for (const [actorId, request] of restored) requests.set(actorId, request);
    return true;
  }

  return Object.freeze({requestCheckIn, process, cancel, get, restore, snapshot: () => ({schema: 1, requests: [...requests.values()].map(row => ({...row}))})});
}
