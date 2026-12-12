const DAY_COUNT = 7;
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

/** Projects already-authored recurring events into inspectable NPC schedules. It never executes events. */
export function registerNpcEventSchedules({ events, scheduleRegistry, activityId, role = null, gameMinutesPerRealSecond = 1 }) {
  if (!Array.isArray(events) || !scheduleRegistry || typeof scheduleRegistry.registerSchedule !== 'function') throw new TypeError('Events and a schedule registry are required');
  if (activityId != null && (typeof activityId !== 'string' || !ID_PATTERN.test(activityId))) throw new TypeError('The fallback event activity ID must be stable');
  if (!Number.isFinite(gameMinutesPerRealSecond) || gameMinutesPerRealSecond <= 0) throw new TypeError('A positive park-minute scale is required');

  const byActor = new Map();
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
      const actorEntries = byActor.get(actor.identityId) || [];
      for (const { day, minute, duration } of occurrences) actorEntries.push({
        id: `event.${stablePart(event.id)}.${day}.presentation`,
        activityId: eventActivityId,
        days: [day],
        startMinute: minute,
        durationMinutes: Math.max(1, Math.ceil(duration * gameMinutesPerRealSecond)),
        commitment: 'hard',
        priority: 100,
        venueId: event.scheduleVenueId || null,
        fallbackActivityId: null
      });
      byActor.set(actor.identityId, actorEntries);
    }
  }

  const registered = [];
  for (const [actorId, entries] of byActor) {
    if (scheduleRegistry.getSchedule({ id: actorId })) continue;
    scheduleRegistry.registerSchedule(actorId, { classification: 'regular', source: 'event-projection', entries });
    registered.push(Object.freeze({ actorId, entryCount: entries.length }));
  }
  return Object.freeze(registered);
}
