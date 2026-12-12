const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const CLASSIFICATIONS = new Set(['regular', 'transient', 'rare-event']);
const COMMITMENTS = new Set(['hard', 'flexible']);
const MINUTES_PER_DAY = 1440;
const MINUTES_PER_WEEK = 7 * MINUTES_PER_DAY;
const MAX_ACTORS = 2048;
const MAX_ENTRIES = 256;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

function normalizeEntry(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('A schedule entry is required');
  const id = stableId(value.id, 'Schedule entry ID');
  const activityId = stableId(value.activityId, 'Schedule activity ID');
  if (!Array.isArray(value.days) || !value.days.length || value.days.some(day => !Number.isInteger(day) || day < 0 || day > 6)) {
    throw new TypeError('Schedule days must contain one or more weekday indexes from 0 through 6');
  }
  const days = [...new Set(value.days)].sort((a, b) => a - b);
  if (!Number.isInteger(value.startMinute) || value.startMinute < 0 || value.startMinute >= MINUTES_PER_DAY) {
    throw new TypeError('Schedule startMinute must be an integer from 0 through 1439');
  }
  if (!Number.isInteger(value.durationMinutes) || value.durationMinutes < 1 || value.durationMinutes > MINUTES_PER_DAY) {
    throw new TypeError('Schedule durationMinutes must be an integer from 1 through 1440');
  }
  const commitment = value.commitment;
  if (!COMMITMENTS.has(commitment)) throw new TypeError('Schedule commitment must be hard or flexible');
  const priority = value.priority === undefined ? 50 : value.priority;
  if (!Number.isInteger(priority) || priority < 0 || priority > 100) throw new TypeError('Schedule priority must be an integer from 0 through 100');
  const venueId = value.venueId == null ? null : stableId(value.venueId, 'Schedule venue ID');
  const fallbackActivityId = value.fallbackActivityId == null ? null : stableId(value.fallbackActivityId, 'Fallback activity ID');
  return Object.freeze({ id, activityId, days: Object.freeze(days), startMinute: value.startMinute, durationMinutes: value.durationMinutes, commitment, priority, venueId, fallbackActivityId });
}

function weeklySegments(entry) {
  const segments = [];
  for (const day of entry.days) {
    const start = day * MINUTES_PER_DAY + entry.startMinute;
    const end = start + entry.durationMinutes;
    const normalizedStart = start % MINUTES_PER_WEEK;
    const normalizedEnd = normalizedStart + entry.durationMinutes;
    if (normalizedEnd <= MINUTES_PER_WEEK) segments.push([normalizedStart, normalizedEnd]);
    else {
      segments.push([normalizedStart, MINUTES_PER_WEEK]);
      segments.push([0, normalizedEnd - MINUTES_PER_WEEK]);
    }
    if (end - start !== entry.durationMinutes) throw new Error('Invalid schedule interval');
  }
  return segments;
}

function overlappingHardEntries(entries) {
  const issues = [];
  const hard = entries.filter(entry => entry.commitment === 'hard');
  const segments = new Map(hard.map(entry => [entry.id, weeklySegments(entry)]));
  for (let i = 0; i < hard.length; i++) {
    for (let j = i + 1; j < hard.length; j++) {
      const a = hard[i], b = hard[j];
      const overlap = segments.get(a.id).some(([aStart, aEnd]) => segments.get(b.id).some(([bStart, bEnd]) => aStart < bEnd && bStart < aEnd));
      if (overlap) issues.push(Object.freeze({ code: 'hard-overlap', entryIds: Object.freeze([a.id, b.id]) }));
    }
  }
  return issues;
}

function normalizeDefinition(actorId, value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('An NPC schedule definition is required');
  const classification = value.classification || 'regular';
  if (!CLASSIFICATIONS.has(classification)) throw new TypeError(`Unsupported schedule classification: ${classification}`);
  if (!Array.isArray(value.entries) || !value.entries.length || value.entries.length > MAX_ENTRIES) throw new TypeError(`A schedule needs 1 through ${MAX_ENTRIES} entries`);
  const entries = value.entries.map(normalizeEntry).sort((a, b) => a.id.localeCompare(b.id));
  if (new Set(entries.map(entry => entry.id)).size !== entries.length) throw new TypeError(`Schedule entry IDs must be unique for ${actorId}`);
  const issues = overlappingHardEntries(entries);
  if (issues.length) throw new RangeError(`Hard schedule entries overlap for ${actorId}: ${issues.map(issue => issue.entryIds.join(' / ')).join(', ')}`);
  return Object.freeze({ actorId, classification, entries: Object.freeze(entries) });
}

function assessRunnable(entry, isRunnable) {
  if (typeof isRunnable !== 'function') return Object.freeze({ status: 'unvalidated', resolvedActivityId: entry.activityId, reason: 'no-runtime-check-provided' });
  const result = isRunnable(entry.activityId, entry);
  const runnable = result === true || result?.runnable === true;
  if (runnable) return Object.freeze({ status: 'ready', resolvedActivityId: entry.activityId, reason: null });
  const reason = typeof result?.reason === 'string' ? result.reason : 'activity-unavailable';
  if (entry.fallbackActivityId) {
    const fallback = isRunnable(entry.fallbackActivityId, entry);
    if (fallback === true || fallback?.runnable === true) return Object.freeze({ status: 'fallback-ready', resolvedActivityId: entry.fallbackActivityId, reason });
  }
  return Object.freeze({ status: 'dormant', resolvedActivityId: null, reason });
}

/** Registry for authored weekly intent. It does not move actors or execute activities. */
export function createNpcScheduleRegistry({ maxActors = MAX_ACTORS } = {}) {
  if (!Number.isInteger(maxActors) || maxActors < 1 || maxActors > MAX_ACTORS) throw new TypeError(`maxActors must be an integer from 1 through ${MAX_ACTORS}`);
  const schedules = new Map();
  let revision = 0;

  function registerSchedule(actorValue, definition) {
    const actorId = stableId(actorValue, 'NPC actor ID');
    if (schedules.has(actorId)) throw new Error(`A weekly schedule is already registered for ${actorId}`);
    if (schedules.size >= maxActors) throw new RangeError('NPC schedule registry is full');
    const schedule = normalizeDefinition(actorId, definition);
    schedules.set(actorId, schedule);
    revision++;
    return schedule;
  }

  function replaceSchedule(actorValue, definition) {
    const actorId = stableId(actorValue, 'NPC actor ID');
    if (!schedules.has(actorId)) throw new Error(`No weekly schedule is registered for ${actorId}`);
    const schedule = normalizeDefinition(actorId, definition);
    schedules.set(actorId, schedule);
    revision++;
    return schedule;
  }

  function removeSchedule(actorValue) {
    const actorId = stableId(actorValue, 'NPC actor ID');
    const removed = schedules.delete(actorId);
    if (removed) revision++;
    return removed;
  }

  function getSchedule(actorValue) {
    const actorId = stableId(actorValue, 'NPC actor ID');
    return schedules.get(actorId) || null;
  }

  function inspect(actorValue, absoluteMinute, { isRunnable } = {}) {
    const actorId = stableId(actorValue, 'NPC actor ID');
    if (!Number.isSafeInteger(absoluteMinute) || absoluteMinute < 0) throw new TypeError('Absolute schedule minute must be a nonnegative safe integer');
    const schedule = schedules.get(actorId);
    if (!schedule) return Object.freeze({ status: 'unregistered', actorId, absoluteMinute, current: null, next: null, today: Object.freeze([]), week: Object.freeze([]) });

    const absoluteDay = Math.floor(absoluteMinute / MINUTES_PER_DAY);
    const weekday = absoluteDay % 7;
    const weekStartDay = absoluteDay - weekday;
    const weekStartMinute = weekStartDay * MINUTES_PER_DAY;
    const weekEndMinute = weekStartMinute + MINUTES_PER_WEEK;
    const occurrences = [];
    for (let day = Math.max(0, absoluteDay - 1); day <= absoluteDay + 7; day++) {
      const dayOfWeek = day % 7;
      for (const entry of schedule.entries) {
        if (!entry.days.includes(dayOfWeek)) continue;
        const startMinute = day * MINUTES_PER_DAY + entry.startMinute;
        const endMinute = startMinute + entry.durationMinutes;
        const assessment = assessRunnable(entry, isRunnable);
        occurrences.push(Object.freeze({
          id: `occurrence.${actorId}.${entry.id}.day.${day}`,
          actorId,
          entry,
          day,
          weekday: dayOfWeek,
          startMinute,
          endMinute,
          ...assessment
        }));
      }
    }
    occurrences.sort((a, b) => a.startMinute - b.startMinute || b.entry.priority - a.entry.priority || a.entry.id.localeCompare(b.entry.id));
    const active = occurrences.filter(item => item.startMinute <= absoluteMinute && absoluteMinute < item.endMinute);
    const current = active[0] || null;
    const next = occurrences.find(item => item.startMinute > absoluteMinute) || null;
    const today = occurrences.filter(item => item.day === absoluteDay);
    const week = occurrences.filter(item => item.startMinute < weekEndMinute && item.endMinute > weekStartMinute);
    return Object.freeze({
      status: current ? current.status === 'dormant' ? 'dormant-current' : 'active' : 'between-activities',
      actorId,
      classification: schedule.classification,
      absoluteMinute,
      weekday,
      minuteOfDay: absoluteMinute % MINUTES_PER_DAY,
      current,
      next,
      today: Object.freeze(today),
      week: Object.freeze(week),
      revision
    });
  }

  function validate({ isRunnable } = {}) {
    const issues = [];
    for (const schedule of schedules.values()) {
      for (const entry of schedule.entries) {
        if (typeof isRunnable === 'function') {
          const assessment = assessRunnable(entry, isRunnable);
          if (assessment.status === 'dormant') issues.push(Object.freeze({ actorId: schedule.actorId, entryId: entry.id, code: 'activity-unavailable', reason: assessment.reason }));
        }
      }
    }
    return Object.freeze({ valid: issues.length === 0, revision, scheduleCount: schedules.size, issues: Object.freeze(issues) });
  }

  function snapshot() {
    return Object.freeze({ schema: 1, revision, schedules: Object.freeze([...schedules.values()]) });
  }

  function auditCoverage(actorValues) {
    if (!Array.isArray(actorValues) || actorValues.length > maxActors) throw new TypeError(`NPC audit roster must be an array of at most ${maxActors} actors`);
    const seen = new Set();
    const actors = actorValues.map(value => {
      const actor = typeof value === 'string' ? { id: value } : value;
      if (!actor || typeof actor !== 'object' || Array.isArray(actor)) throw new TypeError('Each NPC audit record must be an ID or actor record');
      const actorId = stableId(actor.id, 'NPC actor ID');
      if (seen.has(actorId)) throw new Error(`Duplicate NPC in schedule audit: ${actorId}`);
      seen.add(actorId);
      const schedule = schedules.get(actorId);
      const declared = actor.classification ?? null;
      if (declared !== null && !CLASSIFICATIONS.has(declared)) throw new TypeError(`Unsupported audit classification for ${actorId}: ${declared}`);
      if (schedule && declared && schedule.classification !== declared) throw new Error(`Schedule classification conflicts with NPC audit record for ${actorId}`);
      const classification = declared || schedule?.classification || null;
      const status = schedule ? 'scheduled' : classification === 'rare-event' ? 'rare-event-lifecycle-unverified' : classification ? 'schedule-required' : 'classification-required';
      return Object.freeze({ actorId, classification, status });
    }).sort((a, b) => a.actorId.localeCompare(b.actorId));
    const counts = Object.freeze({
      total: actors.length,
      scheduled: actors.filter(actor => actor.status === 'scheduled').length,
      scheduleRequired: actors.filter(actor => actor.status === 'schedule-required').length,
      classificationRequired: actors.filter(actor => actor.status === 'classification-required').length,
      rareEventLifecycleUnverified: actors.filter(actor => actor.status === 'rare-event-lifecycle-unverified').length
    });
    return Object.freeze({ complete: counts.scheduleRequired === 0 && counts.classificationRequired === 0 && counts.rareEventLifecycleUnverified === 0, revision, counts, actors: Object.freeze(actors) });
  }

  return Object.freeze({ registerSchedule, replaceSchedule, removeSchedule, getSchedule, inspect, validate, auditCoverage, snapshot, count: () => schedules.size });
}
