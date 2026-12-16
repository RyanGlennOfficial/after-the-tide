const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const MAX_EVENTS = 32;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

function optionalId(value, label) {
  return value == null ? null : stableId(value, label);
}

function text(value, fallback = null, maxLength = 160) {
  if (value == null) return fallback;
  return String(value).slice(0, maxLength);
}

function position(value) {
  if (!value || !['x', 'y', 'z'].every(key => Number.isFinite(value[key]))) return null;
  return Object.freeze({ x: value.x, y: value.y, z: value.z });
}

function occurrence(value) {
  if (!value) return null;
  return Object.freeze({
    id: text(value.id), entryId: optionalId(value.entry?.id, 'Schedule entry ID'),
    activityId: optionalId(value.entry?.activityId, 'Schedule activity ID'),
    venueId: optionalId(value.entry?.venueId, 'Schedule venue ID'),
    commitment: value.entry?.commitment === 'hard' || value.entry?.commitment === 'flexible' ? value.entry.commitment : null,
    day: Number.isInteger(value.day) ? value.day : null,
    startMinute: Number.isFinite(value.startMinute) ? value.startMinute : null,
    endMinute: Number.isFinite(value.endMinute) ? value.endMinute : null,
    status: text(value.status), resolvedActivityId: optionalId(value.resolvedActivityId, 'Resolved activity ID'),
    reason: text(value.reason)
  });
}

/** Creates a JSON-safe, bounded NPC report without player relationship/dialogue data. */
export function buildNpcDiagnosticRecord({ build, capturedMinute, actor, location, routine, activityProfile, schedule, reservation, scheduledEvent = null, social = null, history = [] } = {}) {
  if (typeof build !== 'string' || !/^\d+\.\d+\.\d+$/.test(build)) throw new TypeError('A semantic Ratlaw build version is required');
  if (!Number.isFinite(capturedMinute) || capturedMinute < 0) throw new TypeError('Captured park minute must be nonnegative and finite');
  if (!actor || typeof actor !== 'object' || Array.isArray(actor)) throw new TypeError('A selected NPC actor is required');
  const actorId = stableId(actor.identityId, 'NPC actor ID');
  if (!Array.isArray(history) || history.length > MAX_EVENTS) throw new TypeError(`Routine history must be an array of at most ${MAX_EVENTS} events`);
  if (activityProfile != null && (!activityProfile || typeof activityProfile !== 'object' || Array.isArray(activityProfile))) throw new TypeError('Activity profile must be an object');

  const safeHistory = history.map(event => Object.freeze({
    id: optionalId(event.id, 'History event ID'),
    minute: Number.isFinite(event.minute) ? event.minute : null,
    type: stableId(event.type, 'History event type'),
    state: optionalId(event.state, 'History state'),
    activityId: optionalId(event.activityId, 'History activity ID'),
    venueId: optionalId(event.venueId, 'History venue ID'),
    reason: text(event.reason)
  }));

  const safeInterests = activityProfile?.interests && typeof activityProfile.interests === 'object'
    ? Object.freeze(Object.fromEntries(Object.entries(activityProfile.interests).slice(0, 64).map(([id, weights]) => [
      stableId(id, 'Interest activity ID'),
      typeof weights === 'number' ? weights : Object.freeze({ weekday: Number.isFinite(weights?.weekday) ? weights.weekday : null, weekend: Number.isFinite(weights?.weekend) ? weights.weekend : null, default: Number.isFinite(weights?.default) ? weights.default : null })
    ])))
    : Object.freeze({});

  const safeSchedule = Object.freeze({
    status: text(schedule?.status, 'unregistered'),
    classification: text(schedule?.classification),
    source: text(schedule?.source),
    templateId: optionalId(schedule?.templateId, 'Schedule template ID'),
    current: occurrence(schedule?.current),
    next: occurrence(schedule?.next),
    today: Object.freeze((schedule?.today || []).slice(0, 64).map(occurrence)),
    week: Object.freeze((schedule?.week || []).slice(0, 256).map(occurrence))
  });

  const socialProfile = social?.profile;
  const safeSocial = socialProfile?.id === actorId ? Object.freeze({
    items: Object.freeze((Array.isArray(social.items) ? social.items : []).slice(0, 12)
      .filter(row => row && typeof row.itemId === 'string' && /^(?:item|keepsake)\.[a-z0-9][a-z0-9._:-]{0,122}$/.test(row.itemId) && Number.isInteger(row.quantity) && row.quantity >= 0 && row.quantity <= 4)
      .map(row => Object.freeze({itemId: row.itemId, quantity: row.quantity}))),
    exchangeHistory: Object.freeze((Array.isArray(social.exchangeHistory) ? social.exchangeHistory : []).slice(-8)
      .filter(row => row && typeof row.transactionId === 'string' && typeof row.fromId === 'string' && typeof row.toId === 'string' && typeof row.itemId === 'string' && /^(?:item|keepsake)\.[a-z0-9][a-z0-9._:-]{0,122}$/.test(row.itemId) && Number.isFinite(row.minute))
      .map(row => Object.freeze({transactionId: row.transactionId.slice(0, 220), fromId: row.fromId.slice(0, 160), toId: row.toId.slice(0, 160), itemId: row.itemId, minute: Math.floor(row.minute)}))),
    places: Object.freeze((Array.isArray(social.places) ? social.places : []).slice(0, 8)
      .filter(row => row && row.actorId === actorId && typeof row.venueId === 'string' &&
        row.venueId.length <= 160 && ID_PATTERN.test(row.venueId) && Number.isInteger(row.hops) &&
        row.hops >= 0 && row.hops <= 3 && Number.isFinite(row.learnedMinute) && row.learnedMinute >= 0)
      .map(row => Object.freeze({venueId: row.venueId, hops: row.hops, learnedMinute: Math.floor(row.learnedMinute),
        sourceId: typeof row.sourceId === 'string' && row.sourceId.startsWith('npc.') && ID_PATTERN.test(row.sourceId) ? row.sourceId : null}))),
    outing: social.outing && ['travel', 'working'].includes(social.outing.phase) ? Object.freeze({
      activityId: optionalId(social.outing.activityId, 'Shared activity ID'),
      venueId: optionalId(social.outing.venueId, 'Shared venue ID'),
      phase: social.outing.phase
    }) : null,
    interests: Object.freeze(Object.fromEntries(Object.entries(socialProfile.interests || {}).slice(0, 16)
      .filter(([key, value]) => ID_PATTERN.test(key) && Number.isFinite(value))
      .map(([key, value]) => [key, Math.max(0, Math.min(100, value))]))),
    sociability: Number.isFinite(socialProfile.sociability) ? socialProfile.sociability : null,
    competitiveness: Number.isFinite(socialProfile.competitiveness) ? socialProfile.competitiveness : null,
    relationships: Object.freeze((Array.isArray(social.relationships) ? social.relationships : []).slice(0, 12)
      .filter(row => row && (row.first === actorId || row.second === actorId) && typeof row.first === 'string' && typeof row.second === 'string' && row.first.startsWith('npc.') && row.second.startsWith('npc.') && ID_PATTERN.test(row.first) && ID_PATTERN.test(row.second))
      .map(row => Object.freeze({partnerId: row.first === actorId ? row.second : row.first,
        important: row.important === true,
        conversations: Number.isInteger(row.conversations) ? row.conversations : 0,
        familiarity: Number.isFinite(row.familiarity) ? row.familiarity : 0,
        affinity: Number.isFinite(row.affinity) ? row.affinity : 0,
        trust: Number.isFinite(row.trust) ? row.trust : 0,
        rivalry: Number.isFinite(row.rivalry) ? row.rivalry : 0,
        sharedCount: Number.isInteger(row.sharedCount) ? row.sharedCount : 0,
        lastSharedActivity: optionalId(row.lastSharedActivity, 'Shared activity ID'),
        lastMinute: Number.isFinite(row.lastMinute) ? row.lastMinute : null,
        recentTopics: Object.freeze((Array.isArray(row.recentTopics) ? row.recentTopics : []).filter(topic => typeof topic === 'string' && ID_PATTERN.test(topic)).slice(-4))
      })))
  }) : null;

  return Object.freeze({
    schema: 1,
    build,
    capturedMinute,
    actor: Object.freeze({
      id: actorId,
      name: text(actor.name, 'Unknown NPC', 100),
      role: text(actor.role, 'Unknown role', 100),
      personality: text(actor.personality, 'Unknown personality', 80)
    }),
    location: Object.freeze({
      homeRegionId: optionalId(location?.homeRegionId, 'Home region ID'),
      currentRegionId: optionalId(location?.currentRegionId, 'Current region ID'),
      presence: text(location?.presence),
      position: position(location?.position)
    }),
    routine: Object.freeze({
      state: optionalId(routine?.state, 'Routine state'),
      task: optionalId(routine?.task, 'Routine task'),
      activityId: optionalId(routine?.target?.activityId, 'Routine activity ID'),
      venueId: optionalId(routine?.target?.venueId, 'Routine venue ID'),
      plannedWindowId: optionalId(routine?.plannedWindowId, 'Planning window ID'),
      planningFailureCount: Number.isInteger(routine?.planningFailureCount) ? routine.planningFailureCount : 0,
      reservationId: optionalId(routine?.reservationId, 'Reservation ID'),
      routeIndex: Number.isInteger(routine?.routeIndex) ? routine.routeIndex : null
    }),
    scheduledEvent: scheduledEvent ? Object.freeze({
      id: optionalId(scheduledEvent.id, 'Scheduled event ID'),
      name: text(scheduledEvent.name, 'Scheduled event', 120),
      activityId: optionalId(scheduledEvent.activityId, 'Scheduled event activity ID'),
      state: text(scheduledEvent.state)
    }) : null,
    activityProfile: Object.freeze({ id: optionalId(activityProfile?.id, 'Activity profile ID'), interests: safeInterests }),
    schedule: safeSchedule,
    reservation: reservation ? Object.freeze({
      id: optionalId(reservation.id, 'Reservation ID'),
      venueId: optionalId(reservation.venueId, 'Reservation venue ID'),
      state: text(reservation.state),
      startMinute: Number.isFinite(reservation.startMinute) ? reservation.startMinute : null,
      endMinute: Number.isFinite(reservation.endMinute) ? reservation.endMinute : null
    }) : null,
    social: safeSocial,
    history: Object.freeze(safeHistory)
  });
}
