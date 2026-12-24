const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const ACTIVE_STATES = new Set(['reserved', 'arrived', 'active']);
const STATES = new Set([...ACTIVE_STATES, 'completed', 'released', 'expired']);

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

function finiteNonnegative(value, label) {
  if (!Number.isFinite(value) || value < 0) throw new TypeError(`${label} must be a finite nonnegative number`);
  return value;
}

function immutable(record) {
  return Object.freeze({ ...record });
}

function normalizeRecord(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('A reservation record is required');
  const record = {
    id: stableId(value.id, 'Reservation ID'),
    actorId: stableId(value.actorId, 'Actor ID'),
    planningWindowId: stableId(value.planningWindowId, 'Planning window ID'),
    venueId: stableId(value.venueId, 'Venue ID'),
    capacity: value.capacity,
    requestedAtMinute: value.requestedAtMinute,
    estimatedArrivalMinute: value.estimatedArrivalMinute,
    arrivalBufferMinutes: value.arrivalBufferMinutes,
    startMinute: value.startMinute,
    endMinute: value.endMinute,
    state: value.state,
    arrivedAtMinute: value.arrivedAtMinute ?? null,
    startedAtMinute: value.startedAtMinute ?? null,
    finishedAtMinute: value.finishedAtMinute ?? null,
    releaseReason: value.releaseReason ?? null
  };
  if (!Number.isInteger(record.capacity) || record.capacity < 1) throw new TypeError('Reservation capacity must be a positive integer');
  for (const [key, label] of [['requestedAtMinute', 'Requested time'], ['estimatedArrivalMinute', 'Estimated arrival'], ['arrivalBufferMinutes', 'Arrival buffer'], ['startMinute', 'Reservation start'], ['endMinute', 'Reservation end']]) {
    finiteNonnegative(record[key], label);
  }
  if (record.endMinute <= record.startMinute || record.estimatedArrivalMinute > record.startMinute || record.startMinute < record.requestedAtMinute) {
    throw new TypeError('Reservation times must leave room for travel, buffer, and positive activity duration');
  }
  if (!STATES.has(record.state)) throw new TypeError('Reservation state is invalid');
  for (const key of ['arrivedAtMinute', 'startedAtMinute', 'finishedAtMinute']) {
    if (record[key] !== null) finiteNonnegative(record[key], key);
  }
  if (record.releaseReason !== null) stableId(record.releaseReason, 'Release reason');
  return immutable(record);
}

/**
 * Capacity-aware flexible-activity reservations. The caller supplies authoritative
 * time, venue capacity, and movement speed; this service does not move actors or
 * infer map distance units. A snapshot can be carried by a host-authoritative
 * multiplayer message, but transport and authority remain the caller's concern.
 */
export function createActivityReservationManager({ maxRecords = 512 } = {}) {
  if (!Number.isInteger(maxRecords) || maxRecords < 1 || maxRecords > 10000) throw new TypeError('Reservation record limit must be an integer from 1 through 10000');
  const reservations = new Map();
  let revision = 0;

  function activeForActor(actorId) {
    return [...reservations.values()].find(record => record.actorId === actorId && ACTIVE_STATES.has(record.state));
  }

  function trimHistory() {
    while (reservations.size > maxRecords) {
      const terminal = [...reservations.values()].find(record => !ACTIVE_STATES.has(record.state));
      if (!terminal) break;
      reservations.delete(terminal.id);
    }
  }

  function put(record) {
    reservations.set(record.id, immutable(record));
    revision++;
    trimHistory();
    return reservations.get(record.id);
  }

  function reserve({
    actorId: actorValue,
    planningWindowId: windowValue,
    venueId: venueValue,
    capacity,
    nowMinute,
    travelDistance = 0,
    travelSpeed = 1,
    simulatedMinutesPerRealSecond = 0.2,
    activityDurationMinutes,
    arrivalBufferMinutes = 2,
    maxWaitMinutes = 0,
    slotStepMinutes = 1,
    isOpenAt
  } = {}) {
    const actorId = stableId(actorValue, 'Actor ID');
    const planningWindowId = stableId(windowValue, 'Planning window ID');
    const venueId = stableId(venueValue, 'Venue ID');
    if (!Number.isInteger(capacity) || capacity < 1) throw new TypeError('Venue capacity must be a positive integer');
    finiteNonnegative(nowMinute, 'Current time');
    finiteNonnegative(travelDistance, 'Travel distance');
    if (!Number.isFinite(travelSpeed) || travelSpeed <= 0) throw new TypeError('Travel speed must be a finite positive number');
    if (!Number.isFinite(simulatedMinutesPerRealSecond) || simulatedMinutesPerRealSecond <= 0) throw new TypeError('Clock rate must be a finite positive number');
    if (!Number.isFinite(activityDurationMinutes) || activityDurationMinutes <= 0) throw new TypeError('Activity duration must be a finite positive number');
    finiteNonnegative(arrivalBufferMinutes, 'Arrival buffer');
    finiteNonnegative(maxWaitMinutes, 'Maximum wait');
    if (!Number.isFinite(slotStepMinutes) || slotStepMinutes <= 0) throw new TypeError('Slot step must be a finite positive number');
    if (isOpenAt !== undefined && typeof isOpenAt !== 'function') throw new TypeError('Opening-window check must be a function');

    const id = `reservation.${actorId}.${planningWindowId}.${venueId}`;
    const existing = reservations.get(id);
    if (existing && ACTIVE_STATES.has(existing.state)) return Object.freeze({ status: 'already-reserved', reservation: existing });
    const actorReservation = activeForActor(actorId);
    if (actorReservation) return Object.freeze({ status: 'actor-busy', reservation: actorReservation });

    const travelMinutes = travelDistance / travelSpeed * simulatedMinutesPerRealSecond;
    const estimatedArrivalMinute = nowMinute + travelMinutes;
    const earliestStart = estimatedArrivalMinute + arrivalBufferMinutes;
    const latestStart = earliestStart + maxWaitMinutes;
    let startMinute = earliestStart;
    let slotsChecked = 0;
    while (startMinute <= latestStart + Number.EPSILON && slotsChecked++ < 10000) {
      const endMinute = startMinute + activityDurationMinutes;
      const occupying = [...reservations.values()].filter(record => record.venueId === venueId && ACTIVE_STATES.has(record.state) && record.startMinute < endMinute && startMinute < record.endMinute);
      if (occupying.length < capacity && (!isOpenAt || isOpenAt(startMinute, activityDurationMinutes) === true)) {
        const record = normalizeRecord({
          id, actorId, planningWindowId, venueId, capacity, requestedAtMinute: nowMinute,
          estimatedArrivalMinute, arrivalBufferMinutes, startMinute, endMinute, state: 'reserved'
        });
        return Object.freeze({ status: 'reserved', reservation: put(record) });
      }
      const nextStart = startMinute + slotStepMinutes;
      if (!(nextStart > startMinute)) break;
      startMinute = nextStart;
    }
    return Object.freeze({ status: 'unavailable', reason: 'capacity-window-full', earliestStartMinute: earliestStart, latestStartMinute: latestStart });
  }

  function get(id) { return reservations.get(id) || null; }

  function update(id, transform) {
    const record = reservations.get(id);
    if (!record) return Object.freeze({ ok: false, reason: 'unknown-reservation' });
    const result = transform(record);
    if (!result.ok) return Object.freeze(result);
    return Object.freeze({ ok: true, reservation: put(normalizeRecord(result.reservation)) });
  }

  function reschedule(id, { venueId: venueValue, capacity, startMinute, endMinute } = {}) {
    const record = reservations.get(id);
    if (!record) return Object.freeze({ ok: false, reason: 'unknown-reservation' });
    if (!ACTIVE_STATES.has(record.state)) return Object.freeze({ ok: false, reason: 'reservation-not-active' });
    const venueId = venueValue === undefined ? record.venueId : stableId(venueValue, 'Venue ID');
    const nextCapacity = capacity === undefined ? record.capacity : capacity;
    if (!Number.isInteger(nextCapacity) || nextCapacity < 1) return Object.freeze({ ok: false, reason: 'invalid-capacity' });
    if (startMinute !== undefined) finiteNonnegative(startMinute, 'Reservation start');
    if (endMinute !== undefined) finiteNonnegative(endMinute, 'Reservation end');
    const duration = record.endMinute - record.startMinute;
    const nextStart = startMinute === undefined ? record.startMinute : startMinute;
    const nextEnd = endMinute === undefined ? nextStart + duration : endMinute;
    if (nextEnd <= nextStart || record.estimatedArrivalMinute > nextStart || nextStart < record.requestedAtMinute) {
      return Object.freeze({ ok: false, reason: 'invalid-reschedule-window' });
    }
    const occupying = [...reservations.values()].filter(other => other.id !== record.id && other.venueId === venueId &&
      ACTIVE_STATES.has(other.state) && other.startMinute < nextEnd && nextStart < other.endMinute);
    if (occupying.length >= nextCapacity) return Object.freeze({ ok: false, reason: 'capacity-window-full' });
    const venueChanged = venueId !== record.venueId;
    return update(id, current => ({ ok: true, reservation: {
      ...current, venueId, capacity: nextCapacity, startMinute: nextStart, endMinute: nextEnd,
      ...(venueChanged ? { state: 'reserved', arrivedAtMinute: null, startedAtMinute: null, finishedAtMinute: null, releaseReason: null } : {})
    } }));
  }

  function arrive(id, atMinute) {
    finiteNonnegative(atMinute, 'Arrival time');
    return update(id, record => {
      if (record.state !== 'reserved') return { ok: false, reason: 'not-awaiting-arrival' };
      if (atMinute > record.startMinute || atMinute >= record.endMinute) {
        const expired = normalizeRecord({ ...record, state: 'expired', finishedAtMinute: atMinute, releaseReason: 'missed-arrival-window' });
        return { ok: true, reservation: expired };
      }
      return { ok: true, reservation: { ...record, state: 'arrived', arrivedAtMinute: atMinute } };
    });
  }

  function start(id, atMinute) {
    finiteNonnegative(atMinute, 'Activity start time');
    return update(id, record => {
      if (record.state !== 'arrived') return { ok: false, reason: 'actor-not-arrived' };
      if (atMinute < record.startMinute) return { ok: false, reason: 'reservation-not-open' };
      if (atMinute >= record.endMinute) {
        return { ok: true, reservation: normalizeRecord({ ...record, state: 'expired', finishedAtMinute: atMinute, releaseReason: 'missed-activity-window' }) };
      }
      return { ok: true, reservation: { ...record, state: 'active', startedAtMinute: atMinute } };
    });
  }

  function complete(id, atMinute) {
    finiteNonnegative(atMinute, 'Activity completion time');
    return update(id, record => {
      if (record.state !== 'active') return { ok: false, reason: 'activity-not-active' };
      return { ok: true, reservation: normalizeRecord({ ...record, state: 'completed', finishedAtMinute: atMinute }) };
    });
  }

  function release(id, reason = 'cancelled') {
    const releaseReason = stableId(reason, 'Release reason');
    return update(id, record => {
      if (!ACTIVE_STATES.has(record.state)) return { ok: false, reason: 'reservation-not-active' };
      return { ok: true, reservation: normalizeRecord({ ...record, state: 'released', releaseReason }) };
    });
  }

  function expire(nowMinute) {
    finiteNonnegative(nowMinute, 'Current time');
    let expired = 0;
    for (const record of reservations.values()) {
      if (!ACTIVE_STATES.has(record.state) || nowMinute < record.endMinute) continue;
      put(normalizeRecord({ ...record, state: 'expired', finishedAtMinute: nowMinute, releaseReason: 'activity-window-ended' }));
      expired++;
    }
    return expired;
  }

  function snapshot({ activeOnly = false } = {}) {
    const records = [...reservations.values()].filter(record => !activeOnly || ACTIVE_STATES.has(record.state));
    return Object.freeze({ schema: 1, revision, reservations: Object.freeze(records.map(immutable)) });
  }

  function applySnapshot(value, { venueRegistry } = {}) {
    if (!value || typeof value !== 'object' || value.schema !== 1 || !Number.isInteger(value.revision) || value.revision < 0 || !Array.isArray(value.reservations) || value.reservations.length > maxRecords) {
      return Object.freeze({ applied: false, reason: 'invalid-snapshot' });
    }
    if (value.revision <= revision) return Object.freeze({ applied: false, reason: 'stale-snapshot' });
    let incoming;
    try { incoming = value.reservations.map(normalizeRecord); }
    catch { return Object.freeze({ applied: false, reason: 'invalid-record' }); }
    if (venueRegistry && incoming.some(record => {const venue=venueRegistry.getVenue(record.venueId);return !venue || record.capacity>venue.capacity;})) return Object.freeze({applied:false,reason:'unknown-or-incompatible-venue'});
    if (new Set(incoming.map(record => record.id)).size !== incoming.length) return Object.freeze({ applied: false, reason: 'duplicate-reservation' });
    for (const venueId of new Set(incoming.filter(record => ACTIVE_STATES.has(record.state)).map(record => record.venueId))) {
      const records = incoming.filter(record => record.venueId === venueId && ACTIVE_STATES.has(record.state));
      const points = [...new Set(records.flatMap(record => [record.startMinute, record.endMinute]))].sort((a, b) => a - b);
      for (const minute of points.slice(0, -1)) {
        const occupying = records.filter(record => record.startMinute <= minute && minute < record.endMinute);
        if (occupying.length > Math.min(...occupying.map(record => record.capacity))) return Object.freeze({ applied: false, reason: 'snapshot-capacity-conflict' });
      }
    }
    reservations.clear();
    for (const record of incoming) reservations.set(record.id, record);
    revision = value.revision;
    return Object.freeze({ applied: true, revision });
  }

  return Object.freeze({ reserve, get, arrive, start, complete, release, reschedule, expire, snapshot, applySnapshot });
}
