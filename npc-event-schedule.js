const DAY_COUNT = 7;
const MINUTES_PER_DAY = 1440;
const MINUTES_PER_WEEK = DAY_COUNT * MINUTES_PER_DAY;
const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;

function stablePart(value) {
  return String(value || 'event').toLowerCase().replace(/[^a-z0-9._:-]+/g, '-').replace(/^-|-$/g, '') || 'event';
}

function eventOccurrences(event) {
  if (event.weeklySlots) return Object.entries(event.weeklySlots).flatMap(([rawDay, slot]) => {
    const day = Number(rawDay), minute = slot?.minute ?? event.weeklyBase?.minute ?? event.minute;
    const duration = slot?.duration ?? event.weeklyBase?.duration ?? event.duration;
    return Number.isInteger(day) && day >= 0 && day < DAY_COUNT && Number.isInteger(minute) && minute >= 0 && minute < 1440 && Number.isFinite(duration) && duration > 0 ? [{ day, minute, duration }] : [];
  });
  const days = Number.isInteger(event.weekday) && event.weekday >= 0 && event.weekday < DAY_COUNT ? [event.weekday] : Array.from({ length: DAY_COUNT }, (_, day) => day);
  return Number.isInteger(event.minute) && event.minute >= 0 && event.minute < 1440 && Number.isFinite(event.duration) && event.duration > 0 ? days.map(day => ({ day, minute: event.minute, duration: event.duration })) : [];
}

function hardOverlap(a, b) {
  if (a.commitment !== 'hard' || b.commitment !== 'hard') return false;
  for (const day of a.days) for (const otherDay of b.days) {
    const aStart = (day * MINUTES_PER_DAY + a.startMinute) % MINUTES_PER_WEEK;
    const bStart = (otherDay * MINUTES_PER_DAY + b.startMinute) % MINUTES_PER_WEEK;
    const aEnd = aStart + a.durationMinutes, bEnd = bStart + b.durationMinutes;
    const aSegments = aEnd <= MINUTES_PER_WEEK ? [[aStart, aEnd]] : [[aStart, MINUTES_PER_WEEK], [0, aEnd - MINUTES_PER_WEEK]];
    const bSegments = bEnd <= MINUTES_PER_WEEK ? [[bStart, bEnd]] : [[bStart, MINUTES_PER_WEEK], [0, bEnd - MINUTES_PER_WEEK]];
    if (aSegments.some(([start, end]) => bSegments.some(([otherStart, otherEnd]) => start < otherEnd && otherStart < end))) return true;
  }
  return false;
}

/** Projects already-authored recurring events into inspectable NPC schedules. It never executes events. */
export function registerNpcEventSchedules({ events, scheduleRegistry, activityId, role = null, gameMinutesPerRealSecond = 1 }) {
  if (!Array.isArray(events) || !scheduleRegistry || typeof scheduleRegistry.registerSchedule !== 'function') throw new TypeError('Events and a schedule registry are required');
  if (activityId != null && (typeof activityId !== 'string' || !ID_PATTERN.test(activityId))) throw new TypeError('The fallback event activity ID must be stable');
  if (!Number.isFinite(gameMinutesPerRealSecond) || gameMinutesPerRealSecond <= 0) throw new TypeError('A positive park-minute scale is required');

  const byActor = new Map();
  const actorProfiles = new Map();
  for (const event of events) {
    if (!event?.id) continue;
    const actors = Array.isArray(event.scheduleActors)
      ? event.scheduleActors
      : [event.keeper || event.handler?.keeper].filter(Boolean);
    const eventActivityId = event.scheduleActivityId || activityId;
    if (typeof eventActivityId !== 'string' || !ID_PATTERN.test(eventActivityId)) continue;
    const occurrences = eventOccurrences(event);
    if (!occurrences.length) continue;
    for (const actor of actors) {
      if (!actor?.identityId || (role && actor.role !== role)) continue;
      if (!actorProfiles.has(actor.identityId)) actorProfiles.set(actor.identityId, { ...actor, id: actor.identityId });
      const actorEntries = byActor.get(actor.identityId) || new Map();
      for (const { day, minute, duration } of occurrences) {
        const entry = {
          id: `event.${stablePart(event.id)}.${day}.presentation`,
          activityId: eventActivityId,
          days: [day],
          startMinute: minute,
          durationMinutes: Math.max(1, Math.ceil(duration * gameMinutesPerRealSecond)),
          commitment: 'hard',
          priority: 100,
          venueId: event.scheduleVenueId || null,
          fallbackActivityId: null
        };
        actorEntries.set(entry.id, entry);
      }
      byActor.set(actor.identityId, actorEntries);
    }
  }

  const projectionSnapshot = typeof scheduleRegistry.snapshot === 'function' ? scheduleRegistry.snapshot() : null;
  const priorProjectionActors = new Set(Array.isArray(projectionSnapshot?.eventProjectionActors)
    ? projectionSnapshot.eventProjectionActors.map(actor => actor.id)
    : []);
  const registered = [];
  for (const [actorId, entryMap] of byActor) {
    const actor = actorProfiles.get(actorId) || { id: actorId };
    const resolved = typeof scheduleRegistry.resolveBaseSchedule === 'function'
      ? scheduleRegistry.resolveBaseSchedule(actor)
      : typeof scheduleRegistry.resolveSchedule === 'function' ? scheduleRegistry.resolveSchedule(actor) : { schedule: scheduleRegistry.getSchedule(actor), source: null };
    const existing = resolved.schedule;
    const candidateEntries = [...entryMap.values()];
    const accepted = [], conflicts = [];
    for (const entry of candidateEntries) {
      const overlap = (existing?.entries || []).concat(accepted).find(prior => hardOverlap(prior, entry));
      if (overlap) conflicts.push(Object.freeze({ entryId: entry.id, conflictsWith: overlap.id, reason: 'hard-time-overlap' }));
      else accepted.push(entry);
    }
    const classification = existing?.classification || 'regular';
    if (typeof scheduleRegistry.replaceEventProjection === 'function') {
      scheduleRegistry.replaceEventProjection(actor, { classification, entries: accepted });
    } else if (accepted.length && typeof scheduleRegistry.mergeEventProjection === 'function') {
      scheduleRegistry.mergeEventProjection(actor, { classification, entries: accepted });
    } else if (accepted.length) {
      const source = existing ? (resolved.source === 'event-projection' ? 'event-projection' : 'mixed') : 'event-projection';
      const definition = { classification, source, entries: [...(existing?.entries || []), ...accepted] };
      if (scheduleRegistry.getSchedule({ id: actorId })) scheduleRegistry.replaceSchedule(actorId, definition);
      else scheduleRegistry.registerSchedule(actorId, definition);
    }
    registered.push(Object.freeze({ actorId, entryCount: accepted.length, conflictCount: conflicts.length, conflicts: Object.freeze(conflicts) }));
  }
  if (typeof scheduleRegistry.replaceEventProjection === 'function' && typeof scheduleRegistry.removeEventProjection === 'function') {
    for (const actorId of priorProjectionActors) if (!byActor.has(actorId)) scheduleRegistry.removeEventProjection(actorId);
  }
  return Object.freeze(registered);
}
