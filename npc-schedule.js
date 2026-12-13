const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const CLASSIFICATIONS = new Set(['regular', 'transient', 'rare-event']);
const COMMITMENTS = new Set(['hard', 'flexible']);
const SCHEDULE_SOURCES = new Set(['authored', 'event-projection', 'mixed']);
const MINUTES_PER_DAY = 1440;
const MINUTES_PER_WEEK = 7 * MINUTES_PER_DAY;
const MAX_ACTORS = 2048;
const MAX_ENTRIES = 256;
const MAX_TEMPLATES = 128;
const MAX_ROLES_PER_TEMPLATE = 32;
const MAX_ACTOR_ROLES_PER_TEMPLATE = 32;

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
  const source = value.source || 'authored';
  if (!SCHEDULE_SOURCES.has(source)) throw new TypeError(`Unsupported schedule source: ${source}`);
  if (!Array.isArray(value.entries) || !value.entries.length || value.entries.length > MAX_ENTRIES) throw new TypeError(`A schedule needs 1 through ${MAX_ENTRIES} entries`);
  const entries = value.entries.map(normalizeEntry).sort((a, b) => a.id.localeCompare(b.id));
  if (new Set(entries.map(entry => entry.id)).size !== entries.length) throw new TypeError(`Schedule entry IDs must be unique for ${actorId}`);
  const issues = overlappingHardEntries(entries);
  if (issues.length) throw new RangeError(`Hard schedule entries overlap for ${actorId}: ${issues.map(issue => issue.entryIds.join(' / ')).join(', ')}`);
  return Object.freeze({ actorId, classification, source, entries: Object.freeze(entries) });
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

/** Registry for authored weekly intent and event projections. It does not move actors or execute activities. */
export function createNpcScheduleRegistry({ maxActors = MAX_ACTORS } = {}) {
  if (!Number.isInteger(maxActors) || maxActors < 1 || maxActors > MAX_ACTORS) throw new TypeError(`maxActors must be an integer from 1 through ${MAX_ACTORS}`);
  const schedules = new Map();
  const templates = new Map();
  const eventProjections = new Map();
  const eventProjectionActors = new Map();
  const templateRoles = new Map();
  const templateActorRoles = new Map();
  let revision = 0;

  function normalizeTemplate(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('An NPC schedule template is required');
    const templateId = stableId(value.id, 'Schedule template ID');
    if (!Array.isArray(value.roleIds) || !value.roleIds.length) throw new TypeError('Schedule templates need one or more stable role IDs');
    if (value.roleIds.length > MAX_ROLES_PER_TEMPLATE) throw new TypeError(`Schedule templates support at most ${MAX_ROLES_PER_TEMPLATE} role IDs`);
    const roleIds = [...new Set(value.roleIds.map(roleId => stableId(roleId, 'Schedule role ID')))].sort();
    const actorRoleNames = value.actorRoleNames ?? [];
    if (!Array.isArray(actorRoleNames) || actorRoleNames.length > MAX_ACTOR_ROLES_PER_TEMPLATE || actorRoleNames.some(role => typeof role !== 'string' || !role.trim() || role.length > 64)) throw new TypeError(`Schedule templates support at most ${MAX_ACTOR_ROLES_PER_TEMPLATE} nonempty actor role names of at most 64 characters`);
    const normalizedActorRoleNames = [...new Set(actorRoleNames.map(role => role.trim()))].sort((a, b) => a.localeCompare(b));
    const definition = normalizeDefinition(templateId, value);
    return Object.freeze({ id: templateId, roleIds: Object.freeze(roleIds), actorRoleNames: Object.freeze(normalizedActorRoleNames), classification: definition.classification, entries: definition.entries });
  }

  function actorMatchesTemplate(actor, template) {
    if (actor.scheduleTemplateId !== undefined) return actor.scheduleTemplateId === template.id;
    const actorRoleName = typeof actor.role === 'string' ? actor.role.trim() : '';
    const actorRoleIds = actor.scheduleRoleIds || actor.roleIds || [];
    return template.actorRoleNames.includes(actorRoleName) || template.roleIds.some(roleId => actorRoleIds.includes(roleId));
  }

  function assertTemplatePreservesEventCommitments(template) {
    for (const [actorId, actor] of eventProjectionActors) {
      if (schedules.has(actorId) || !actorMatchesTemplate(actor, template)) continue;
      const projection = eventProjections.get(actorId);
      if (projection && overlappingHardEntries([...template.entries, ...projection.entries]).length) {
        throw new RangeError(`Schedule template ${template.id} overlaps an event projection for ${actorId}`);
      }
    }
  }

  function registerTemplate(value) {
    const template = normalizeTemplate(value);
    if (templates.has(template.id)) throw new Error(`A schedule template is already registered for ${template.id}`);
    if (templates.size >= MAX_TEMPLATES) throw new RangeError('NPC schedule template registry is full');
    for (const roleId of template.roleIds) if (templateRoles.has(roleId)) throw new Error(`A schedule template already owns role ${roleId}`);
    for (const roleName of template.actorRoleNames) if (templateActorRoles.has(roleName)) throw new Error(`A schedule template already owns NPC actor role ${roleName}`);
    assertTemplatePreservesEventCommitments(template);
    templates.set(template.id, template);
    for (const roleId of template.roleIds) templateRoles.set(roleId, template.id);
    for (const roleName of template.actorRoleNames) templateActorRoles.set(roleName, template.id);
    revision++;
    return template;
  }

  function replaceTemplate(templateValue, value) {
    const templateId = stableId(templateValue, 'Schedule template ID');
    const current = templates.get(templateId);
    if (!current) throw new Error(`No schedule template is registered for ${templateId}`);
    const template = normalizeTemplate({ ...value, id: templateId });
    for (const roleId of template.roleIds) {
      const owner = templateRoles.get(roleId);
      if (owner && owner !== templateId) throw new Error(`A schedule template already owns role ${roleId}`);
    }
    for (const roleName of template.actorRoleNames) {
      const owner = templateActorRoles.get(roleName);
      if (owner && owner !== templateId) throw new Error(`A schedule template already owns NPC actor role ${roleName}`);
    }
    assertTemplatePreservesEventCommitments(template);
    for (const roleId of current.roleIds) if (!template.roleIds.includes(roleId)) templateRoles.delete(roleId);
    for (const roleName of current.actorRoleNames) if (!template.actorRoleNames.includes(roleName)) templateActorRoles.delete(roleName);
    templates.set(templateId, template);
    for (const roleId of template.roleIds) templateRoles.set(roleId, templateId);
    for (const roleName of template.actorRoleNames) templateActorRoles.set(roleName, templateId);
    revision++;
    return template;
  }

  function removeTemplate(value) {
    const templateId = stableId(value, 'Schedule template ID');
    const template = templates.get(templateId);
    if (!template) return false;
    templates.delete(templateId);
    for (const roleId of template.roleIds) if (templateRoles.get(roleId) === templateId) templateRoles.delete(roleId);
    for (const roleName of template.actorRoleNames) if (templateActorRoles.get(roleName) === templateId) templateActorRoles.delete(roleName);
    revision++;
    return true;
  }

  function actorRef(value) {
    const actor = typeof value === 'string' ? { id: value } : value;
    if (!actor || typeof actor !== 'object' || Array.isArray(actor)) throw new TypeError('An NPC ID or actor schedule profile is required');
    const actorId = stableId(actor.id, 'NPC actor ID');
    const roleIds = actor.scheduleRoleIds ?? actor.roleIds ?? [];
    if (!Array.isArray(roleIds) || roleIds.length > MAX_ROLES_PER_TEMPLATE || roleIds.some(roleId => typeof roleId !== 'string')) throw new TypeError(`Actor schedule role IDs must be an array of at most ${MAX_ROLES_PER_TEMPLATE} stable IDs`);
    const roles = [...new Set(roleIds.map(roleId => stableId(roleId, 'Schedule role ID')))];
    return { actor, actorId, roles };
  }

  function resolveBaseSchedule(value) {
    let { actor, actorId, roles } = actorRef(value);
    const storedProfile = eventProjectionActors.get(actorId);
    if (storedProfile && actor.role === undefined && actor.scheduleRoleIds === undefined && actor.roleIds === undefined && actor.scheduleTemplateId === undefined) {
      actor = { ...storedProfile, ...actor };
      roles = actorRef(actor).roles;
    }
    const authored = schedules.get(actorId);
    let base = authored || null, source = authored ? authored.source || 'authored' : null, templateId = null;
    if (!base && actor.scheduleTemplateId !== undefined) {
      templateId = stableId(actor.scheduleTemplateId, 'Schedule template ID');
      const template = templates.get(templateId);
      if (!base && template) { base = template; source = 'template'; }
      if (!template) templateId = null;
    } else if (!base) {
      const actorRoleTemplateId = typeof actor.role === 'string' ? templateActorRoles.get(actor.role.trim()) : null;
      const matchingTemplateIds = [...new Set([...roles.map(roleId => templateRoles.get(roleId)), actorRoleTemplateId].filter(Boolean))];
      if (matchingTemplateIds.length > 1) throw new Error(`Actor ${actorId} matches multiple schedule templates; assign one explicit scheduleTemplateId`);
      templateId = matchingTemplateIds[0] || null;
      base = templateId ? templates.get(templateId) || null : null;
      if (base) source = 'template';
    }
    return Object.freeze({ schedule: base, source, templateId, actor, actorId });
  }

  function resolveSchedule(value) {
    const resolved = resolveBaseSchedule(value);
    const { actorId, schedule: base, source, templateId } = resolved;
    const projection = eventProjections.get(actorId);
    if (!projection) return Object.freeze({ schedule: base, source, templateId });
    if (!base) return Object.freeze({ schedule: projection, source: 'event-projection', templateId: null });
    const entries = new Map(base.entries.map(entry => [entry.id, entry]));
    for (const entry of projection.entries) if (!entries.has(entry.id)) entries.set(entry.id, entry);
    const schedule = Object.freeze({ actorId, classification: base.classification, source: 'mixed', entries: Object.freeze([...entries.values()].sort((a, b) => a.id.localeCompare(b.id))) });
    return Object.freeze({ schedule, source: 'mixed', templateId });
  }

  function assertNoProjectionHardOverlap(actorId, schedule) {
    const projection = eventProjections.get(actorId);
    if (projection && overlappingHardEntries([...schedule.entries, ...projection.entries]).length) {
      throw new RangeError(`Weekly schedule overlaps an event projection for ${actorId}`);
    }
  }

  function registerSchedule(actorValue, definition) {
    const actorId = stableId(actorValue, 'NPC actor ID');
    if (schedules.has(actorId)) throw new Error(`A weekly schedule is already registered for ${actorId}`);
    if (schedules.size >= maxActors) throw new RangeError('NPC schedule registry is full');
    const schedule = normalizeDefinition(actorId, definition);
    assertNoProjectionHardOverlap(actorId, schedule);
    schedules.set(actorId, schedule);
    revision++;
    return schedule;
  }

  function replaceSchedule(actorValue, definition) {
    const actorId = stableId(actorValue, 'NPC actor ID');
    if (!schedules.has(actorId)) throw new Error(`No weekly schedule is registered for ${actorId}`);
    const schedule = normalizeDefinition(actorId, definition);
    assertNoProjectionHardOverlap(actorId, schedule);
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

  function replaceEventProjection(actorValue, definition) {
    const { actor, actorId } = actorRef(actorValue);
    if (!definition || typeof definition !== 'object' || Array.isArray(definition)) throw new TypeError('An NPC event schedule projection is required');
    if (!Array.isArray(definition.entries)) throw new TypeError('Event schedule projection entries must be an array');
    if (!definition.entries.length) {
      const removed = eventProjections.delete(actorId);
      if (removed) { eventProjectionActors.delete(actorId); revision++; }
      return null;
    }
    const incoming = normalizeDefinition(actorId, { ...definition, source: 'event-projection' });
    const existing = eventProjections.get(actorId);
    if (!existing && eventProjections.size >= maxActors) throw new RangeError('NPC event schedule projection registry is full');
    const resolvedBase = resolveBaseSchedule(actor);
    const base = resolvedBase.schedule;
    if (base && overlappingHardEntries([...base.entries, ...incoming.entries]).length) throw new RangeError(`Event schedule projection overlaps a hard commitment for ${actorId}`);
    const profile = resolvedBase.actor;
    eventProjections.set(actorId, incoming);
    eventProjectionActors.set(actorId, Object.freeze({
      id: actorId,
      role: typeof profile.role === 'string' ? profile.role : null,
      scheduleRoleIds: Object.freeze([...(profile.scheduleRoleIds ?? profile.roleIds ?? [])]),
      ...(profile.scheduleTemplateId === undefined ? {} : { scheduleTemplateId: profile.scheduleTemplateId })
    }));
    revision++;
    return incoming;
  }

  function mergeEventProjection(actorValue, definition) {
    const { actor, actorId } = actorRef(actorValue);
    const existing = eventProjections.get(actorId);
    const entries = new Map((existing?.entries || []).map(entry => [entry.id, entry]));
    for (const entry of definition?.entries || []) entries.set(entry.id, entry);
    return replaceEventProjection(actor, {
      classification: existing?.classification || definition?.classification || 'regular',
      entries: [...entries.values()]
    });
  }

  function removeEventProjection(actorValue) {
    const actorId = stableId(actorValue, 'NPC actor ID');
    const removed = eventProjections.delete(actorId);
    if (removed) { eventProjectionActors.delete(actorId); revision++; }
    return removed;
  }

  function getSchedule(actorValue) {
    return resolveSchedule(actorValue).schedule;
  }

  function inspect(actorValue, absoluteMinute, { isRunnable } = {}) {
    const { actorId } = actorRef(actorValue);
    if (!Number.isSafeInteger(absoluteMinute) || absoluteMinute < 0) throw new TypeError('Absolute schedule minute must be a nonnegative safe integer');
    const resolved = resolveSchedule(actorValue);
    const schedule = resolved.schedule;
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
    const active = occurrences.filter(item => item.startMinute <= absoluteMinute && absoluteMinute < item.endMinute)
      .sort((a, b) => b.entry.priority - a.entry.priority || b.startMinute - a.startMinute || a.entry.id.localeCompare(b.entry.id));
    const current = active[0] || null;
    const next = occurrences.find(item => item.startMinute > absoluteMinute) || null;
    const today = occurrences.filter(item => item.day === absoluteDay);
    const week = occurrences.filter(item => item.startMinute < weekEndMinute && item.endMinute > weekStartMinute);
    return Object.freeze({
      status: current ? current.status === 'dormant' ? 'dormant-current' : 'active' : 'between-activities',
      actorId,
      classification: schedule.classification,
      source: resolved.source,
      templateId: resolved.templateId,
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
    for (const schedule of [...schedules.values(), ...templates.values(), ...eventProjections.values()]) {
      for (const entry of schedule.entries) {
        if (typeof isRunnable === 'function') {
          const assessment = assessRunnable(entry, isRunnable);
          if (assessment.status === 'dormant') issues.push(Object.freeze({ actorId: schedule.actorId || null, templateId: schedule.id || null, entryId: entry.id, code: 'activity-unavailable', reason: assessment.reason }));
        }
      }
    }
    for (const [actorId, actor] of eventProjectionActors) {
      const schedule = resolveSchedule(actor).schedule;
      if (!schedule) continue;
      for (const overlap of overlappingHardEntries(schedule.entries)) issues.push(Object.freeze({ actorId, entryIds: overlap.entryIds, code: 'hard-overlap', reason: 'event-projection-conflict' }));
    }
    return Object.freeze({ valid: issues.length === 0, revision, scheduleCount: new Set([...schedules.keys(), ...eventProjections.keys()]).size, templateCount: templates.size, eventProjectionCount: eventProjections.size, issues: Object.freeze(issues) });
  }

  function snapshot() {
    return Object.freeze({ schema: 1, revision, schedules: Object.freeze([...schedules.values()]), eventProjections: Object.freeze([...eventProjections.values()]), eventProjectionActors: Object.freeze([...eventProjectionActors.values()]) });
  }

  function templateSnapshot() {
    return Object.freeze({ schema: 1, revision, templates: Object.freeze([...templates.values()]) });
  }

  function auditCoverage(actorValues) {
    if (!Array.isArray(actorValues) || actorValues.length > maxActors) throw new TypeError(`NPC audit roster must be an array of at most ${maxActors} actors`);
    const seen = new Set();
    const actors = actorValues.map(value => {
      const { actor, actorId } = actorRef(value);
      if (seen.has(actorId)) throw new Error(`Duplicate NPC in schedule audit: ${actorId}`);
      seen.add(actorId);
      const resolved = resolveSchedule(actor);
      const schedule = resolved.schedule;
      const declared = actor.classification ?? null;
      if (declared !== null && !CLASSIFICATIONS.has(declared)) throw new TypeError(`Unsupported audit classification for ${actorId}: ${declared}`);
      if (schedule && declared && schedule.classification !== declared) throw new Error(`Schedule classification conflicts with NPC audit record for ${actorId}`);
      const classification = declared || schedule?.classification || null;
      const status = schedule ? 'scheduled' : classification === 'rare-event' ? 'rare-event-lifecycle-unverified' : classification ? 'schedule-required' : 'classification-required';
      const role = typeof actor.role === 'string' && actor.role.trim() ? actor.role.trim() : null;
      return Object.freeze({ actorId, role, classification, status, source: resolved.source, templateId: resolved.templateId });
    }).sort((a, b) => a.actorId.localeCompare(b.actorId));
    const counts = Object.freeze({
      total: actors.length,
      scheduled: actors.filter(actor => actor.status === 'scheduled').length,
      templateScheduled: actors.filter(actor => actor.status === 'scheduled' && (actor.source === 'template' || actor.source === 'mixed' && actor.templateId)).length,
      scheduleRequired: actors.filter(actor => actor.status === 'schedule-required').length,
      classificationRequired: actors.filter(actor => actor.status === 'classification-required').length,
      rareEventLifecycleUnverified: actors.filter(actor => actor.status === 'rare-event-lifecycle-unverified').length
    });
    const grouped = new Map();
    for (const actor of actors) {
      const role = actor.role || 'Unlabeled role';
      const group = grouped.get(role) || { role, total: 0, scheduled: 0, templateScheduled: 0, scheduleRequired: 0, classificationRequired: 0, rareEventLifecycleUnverified: 0 };
      group.total++;
      const bucket = actor.status === 'schedule-required' ? 'scheduleRequired' : actor.status === 'classification-required' ? 'classificationRequired' : actor.status === 'rare-event-lifecycle-unverified' ? 'rareEventLifecycleUnverified' : 'scheduled';
      group[bucket]++;
      if (actor.status === 'scheduled' && (actor.source === 'template' || actor.source === 'mixed' && actor.templateId)) group.templateScheduled++;
      grouped.set(role, group);
    }
    const byRole = Object.freeze([...grouped.values()].sort((a, b) => a.role.localeCompare(b.role)).map(group => Object.freeze(group)));
    return Object.freeze({ complete: counts.scheduleRequired === 0 && counts.classificationRequired === 0 && counts.rareEventLifecycleUnverified === 0, revision, counts, byRole, actors: Object.freeze(actors) });
  }

  return Object.freeze({ registerSchedule, replaceSchedule, removeSchedule, mergeEventProjection, replaceEventProjection, removeEventProjection, registerTemplate, replaceTemplate, removeTemplate, getTemplate: id => templates.get(id) || null, getSchedule, resolveBaseSchedule, resolveSchedule, inspect, validate, auditCoverage, snapshot, templateSnapshot, getRevision: () => revision, count: () => schedules.size, templateCount: () => templates.size, eventProjectionCount: () => eventProjections.size });
}
