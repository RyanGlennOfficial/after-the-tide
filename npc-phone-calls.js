const ACTOR_ID = /^npc\\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const MAX_CALLS = 256;
const CALL_COOLDOWN = 90;

function validMinute(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

function hasHardCommitment(schedule, absoluteMinute) {
  return Array.isArray(schedule?.week) && schedule.week.some(item =>
    item?.entry?.commitment === 'hard' &&
    ['ready', 'fallback-ready'].includes(item.status) &&
    item.startMinute <= absoluteMinute && absoluteMinute < item.endMinute
  );
}

function captions(contact, context) {
  const opening = context.affinityBand === 'close'
    ? 'It is good to hear from you. I was hoping we would get to catch up.'
    : context.affinityBand === 'strained'
      ? 'Hi. I have a few minutes to talk.'
      : 'Hi! I am glad you called.';
  const place = typeof context.regionName === 'string' && context.regionName.trim()
    ? context.regionName.trim()
    : 'the sanctuary';
  const daypart = ({morning: 'morning', afternoon: 'afternoon', evening: 'evening', night: 'night'})[context.daypart] || null;
  const setting = daypart
    ? 'It is ' + (daypart === 'afternoon' ? 'a nice ' : daypart === 'evening' ? 'a quiet ' : 'a calm ') + daypart + ' here at ' + place + '.'
    : 'I am at ' + place + ' right now.';
  const activity = context.activityState === 'working' || context.activityState === 'presenting'
    ? 'I am between things at the moment. ' + setting
    : context.activityState === 'travelling' || context.activityState === 'travel'
      ? 'I am on my way across the sanctuary. ' + setting
      : 'I have a little time to talk. ' + setting;
  const close = context.affinityBand === 'strained'
    ? 'Thanks for checking in. I will see you around.'
    : context.affinityBand === 'close'
      ? 'Enjoy the rest of your day. I hope we run into each other again soon.'
      : 'Enjoy the rest of your visit. Maybe we will cross paths again.';
  return Object.freeze([
    Object.freeze({speaker: contact.displayName, text: opening}),
    Object.freeze({speaker: contact.displayName, text: activity}),
    Object.freeze({speaker: 'You', text: 'I just wanted to say hello and see how things were going.'}),
    Object.freeze({speaker: contact.displayName, text: close})
  ]);
}

/** Bounded, local-only fictional calls. The service never uses a device telephone or network. */
export function createNpcCallService({contacts, messages, maxCalls = MAX_CALLS} = {}) {
  if (!contacts || typeof contacts.get !== 'function' || !messages || typeof messages.snapshot !== 'function') {
    throw new TypeError('Contact and message books are required');
  }
  if (!Number.isInteger(maxCalls) || maxCalls < 1 || maxCalls > MAX_CALLS) throw new TypeError('Invalid call history limit');

  const calls = new Map();
  let sequence = 0;
  let activeCall = null;

  function start(actorId, absoluteMinute, resolveContext) {
    if (!validMinute(absoluteMinute) || typeof resolveContext !== 'function') throw new TypeError('Call requires a minute and context resolver');
    if (activeCall?.status === 'active') return {ok: false, reason: 'call-active'};
    if (typeof actorId !== 'string' || !ACTOR_ID.test(actorId)) return {ok: false, reason: 'no-contact'};
    const contact = contacts.get(actorId);
    if (!contact) return {ok: false, reason: 'no-contact'};
    if (contact.blocked) return {ok: false, reason: 'blocked'};
    if (contact.muted || !contact.notifications) return {ok: false, reason: 'muted'};
    const quiet = messages.snapshot().quietHours;
    const dayMinute = absoluteMinute % 1440;
    const quietNow = quiet?.enabled && (quiet.startMinute === quiet.endMinute ||
      (quiet.startMinute < quiet.endMinute
        ? dayMinute >= quiet.startMinute && dayMinute < quiet.endMinute
        : dayMinute >= quiet.startMinute || dayMinute < quiet.endMinute));
    if (quietNow) return {ok: false, reason: 'quiet-hours'};

    const previous = calls.get(actorId);
    if (previous && absoluteMinute < previous.startedAtMinute + CALL_COOLDOWN) {
      return {ok: false, reason: 'cooldown', availableAtMinute: previous.startedAtMinute + CALL_COOLDOWN};
    }
    const context = resolveContext(actorId);
    if (!context?.present) return {ok: false, reason: 'unavailable'};
    if (context.busy === true || ['presenting', 'working', 'socializing'].includes(context.activityState) ||
        hasHardCommitment(context.schedule, absoluteMinute)) return {ok: false, reason: 'busy'};

    if (!previous && calls.size >= maxCalls) return {ok: false, reason: 'call-limit'};
    activeCall = Object.freeze({
      id: 'call.' + (++sequence),
      actorId,
      displayName: contact.displayName,
      startedAtMinute: absoluteMinute,
      status: 'active',
      captions: captions(contact, context)
    });
    calls.set(actorId, activeCall);
    return {ok: true, call: activeCall};
  }

  function end(absoluteMinute) {
    if (!validMinute(absoluteMinute)) throw new TypeError('Call end minute must be a nonnegative safe integer');
    if (!activeCall || activeCall.status !== 'active') return {ok: false, reason: 'no-active-call'};
    activeCall = Object.freeze({...activeCall, status: 'ended', endedAtMinute: Math.max(activeCall.startedAtMinute, absoluteMinute)});
    calls.set(activeCall.actorId, activeCall);
    const ended = activeCall;
    activeCall = null;
    return {ok: true, call: ended};
  }

  function get(actorId) {
    const call = calls.get(actorId);
    return call ? {...call, captions: call.captions.map(line => ({...line}))} : null;
  }

  function remove(actorId) {
    if (typeof actorId !== 'string' || !ACTOR_ID.test(actorId)) return false;
    if (activeCall?.actorId === actorId) activeCall = null;
    return calls.delete(actorId);
  }

  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.calls)) return false;
    const restored = new Map();
    for (const row of snapshot.calls.slice(-maxCalls)) {
      if (!row || typeof row.actorId !== 'string' || !ACTOR_ID.test(row.actorId) ||
          !contacts.get(row.actorId) || !validMinute(row.startedAtMinute) ||
          !['ended'].includes(row.status) || !validMinute(row.endedAtMinute) ||
          row.endedAtMinute < row.startedAtMinute) continue;
      restored.set(row.actorId, Object.freeze({
        id: typeof row.id === 'string' && /^call\\.[1-9][0-9]*$/.test(row.id) ? row.id : 'call.' + (++sequence),
        actorId: row.actorId,
        displayName: contacts.get(row.actorId).displayName,
        startedAtMinute: row.startedAtMinute,
        endedAtMinute: row.endedAtMinute,
        status: 'ended',
        captions: Object.freeze(Array.isArray(row.captions) ? row.captions.slice(0, 8).filter(line =>
          line && typeof line.speaker === 'string' && line.speaker.length <= 96 &&
          typeof line.text === 'string' && line.text.length <= 280
        ).map(line => Object.freeze({speaker: line.speaker, text: line.text})) : [])
      }));
      const numeric = Number(String(row.id || '').slice(5));
      if (Number.isSafeInteger(numeric)) sequence = Math.max(sequence, numeric);
    }
    calls.clear();
    for (const [actorId, call] of restored) calls.set(actorId, call);
    activeCall = null;
    return true;
  }

  return Object.freeze({
    start,
    end,
    active: () => activeCall ? {...activeCall, captions: activeCall.captions.map(line => ({...line}))} : null,
    get,
    remove,
    restore,
    snapshot: () => ({schema: 1, calls: [...calls.values()].filter(call => call.status === 'ended').map(call => ({...call, captions: call.captions.map(line => ({...line}))}))})
  });
}
