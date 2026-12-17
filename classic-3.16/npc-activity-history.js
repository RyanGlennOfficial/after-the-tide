const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const MAX_ACTORS = 2048;
const MAX_EVENTS_PER_ACTOR = 64;
const MAX_EVENTS_TOTAL = 8192;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

/** Bounded, in-memory evidence of NPC routine and scheduled-event activity. */
export function createNpcActivityHistory({ maxActors = MAX_ACTORS, maxEventsPerActor = 24, maxEventsTotal = 4096 } = {}) {
  if (!Number.isInteger(maxActors) || maxActors < 1 || maxActors > MAX_ACTORS) throw new TypeError(`maxActors must be an integer from 1 through ${MAX_ACTORS}`);
  if (!Number.isInteger(maxEventsPerActor) || maxEventsPerActor < 1 || maxEventsPerActor > MAX_EVENTS_PER_ACTOR) throw new TypeError(`maxEventsPerActor must be an integer from 1 through ${MAX_EVENTS_PER_ACTOR}`);
  if (!Number.isInteger(maxEventsTotal) || maxEventsTotal < maxEventsPerActor || maxEventsTotal > MAX_EVENTS_TOTAL) throw new TypeError(`maxEventsTotal must be an integer from maxEventsPerActor through ${MAX_EVENTS_TOTAL}`);

  const byActor = new Map();
  const order = [];
  let sequence = 0;
  let revision = 0;
  let eventCount = 0;

  function removeEvent(event) {
    const events = byActor.get(event.actorId);
    if (!events) return false;
    const index = events.findIndex(candidate => candidate.id === event.id);
    if (index < 0) return false;
    events.splice(index, 1);
    eventCount--;
    if (!events.length) byActor.delete(event.actorId);
    return true;
  }

  function record(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('An NPC activity history event is required');
    const actorId = stableId(value.actorId, 'NPC actor ID');
    const type = stableId(value.type, 'Activity history event type');
    if (!Number.isFinite(value.minute) || value.minute < 0) throw new TypeError('Activity history minute must be a nonnegative finite number');
    const state = value.state == null ? null : stableId(value.state, 'Activity state');
    const activityId = value.activityId == null ? null : stableId(value.activityId, 'Activity ID');
    const venueId = value.venueId == null ? null : stableId(value.venueId, 'Venue ID');
    const reason = value.reason == null ? null : String(value.reason).slice(0, 160);

    while (order.length >= maxEventsTotal) removeEvent(order.shift());
    let events = byActor.get(actorId);
    if (!events) {
      if (byActor.size >= maxActors) {
        const oldestActorId = byActor.keys().next().value;
        const removed = byActor.get(oldestActorId) || [];
        byActor.delete(oldestActorId);
        eventCount -= removed.length;
      }
      events = [];
      byActor.set(actorId, events);
    }

    const event = Object.freeze({
      id: `routine-event.${++sequence}`,
      actorId, minute: value.minute, type, state, activityId, venueId, reason
    });
    events.push(event);
    order.push(event);
    eventCount++;
    while (events.length > maxEventsPerActor) {
      const removed = events.shift();
      eventCount--;
      const globalIndex = order.findIndex(candidate => candidate.id === removed.id);
      if (globalIndex >= 0) order.splice(globalIndex, 1);
    }
    revision++;
    return event;
  }

  function forActor(value, { limit = maxEventsPerActor } = {}) {
    const actorId = stableId(value, 'NPC actor ID');
    if (!Number.isInteger(limit) || limit < 0 || limit > maxEventsPerActor) throw new TypeError(`History limit must be an integer from 0 through ${maxEventsPerActor}`);
    return Object.freeze(limit === 0 ? [] : (byActor.get(actorId) || []).slice(-limit));
  }

  return Object.freeze({
    record,
    forActor,
    clearActor(value) {
      const actorId = stableId(value, 'NPC actor ID');
      const events = byActor.get(actorId);
      if (!events) return false;
      byActor.delete(actorId);
      eventCount -= events.length;
      const ids = new Set(events.map(event => event.id));
      for (let index = order.length - 1; index >= 0; index--) if (ids.has(order[index].id)) order.splice(index, 1);
      revision++;
      return true;
    },
    snapshot: () => Object.freeze({ schema: 1, revision, actorCount: byActor.size, eventCount, maxActors, maxEventsPerActor, maxEventsTotal }),
    count: () => eventCount
  });
}
