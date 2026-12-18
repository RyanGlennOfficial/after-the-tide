const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const DAY_MINUTES = 1440;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

function stringSet(value, label) {
  if (value === undefined) return Object.freeze([]);
  if (!Array.isArray(value) || value.some(item => typeof item !== 'string' || !item.trim())) {
    throw new TypeError(`${label} must be an array of non-empty strings`);
  }
  return Object.freeze([...new Set(value.map(item => item.trim()))].sort());
}

function normalizeWindows(windows) {
  if (!Array.isArray(windows)) throw new TypeError('Venue hours must be an array');
  return Object.freeze(windows.map(window => {
    if (!window || !Array.isArray(window.days) || window.days.length === 0 || window.days.some(day => !Number.isInteger(day) || day < 0 || day > 6)) {
      throw new TypeError('Each venue window needs one or more weekdays from 0 through 6');
    }
    if (!Number.isFinite(window.startMinute) || !Number.isFinite(window.endMinute) || window.startMinute < 0 || window.startMinute >= DAY_MINUTES || window.endMinute <= window.startMinute || window.endMinute > DAY_MINUTES) {
      throw new TypeError('Venue hours must use a same-day interval within 0–1440 minutes');
    }
    return Object.freeze({ days: Object.freeze([...new Set(window.days)].sort()), startMinute: window.startMinute, endMinute: window.endMinute });
  }));
}

function normalizeWeights(interests) {
  if (interests === undefined) return { issues: [], ids: [] };
  if (!interests || typeof interests !== 'object' || Array.isArray(interests)) return { issues: [{ code: 'invalid-interests' }], ids: [] };
  const ids = Object.keys(interests);
  const issues = [];
  for (const [capabilityId, value] of Object.entries(interests)) {
    if (typeof value === 'number') {
      if (!Number.isFinite(value) || value < 0) issues.push({ code: 'invalid-weight', id: capabilityId });
      continue;
    }
    if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length === 0) {
      issues.push({ code: 'invalid-weight', id: capabilityId });
      continue;
    }
    for (const [context, weight] of Object.entries(value)) {
      if (!context.trim() || !Number.isFinite(weight) || weight < 0) issues.push({ code: 'invalid-weight', id: capabilityId, context });
    }
  }
  return { issues, ids };
}

/** A capability, activity-handler and region-graph-backed venue index. */
export function createVenueRegistry({ worldGraph } = {}) {
  if (!worldGraph || typeof worldGraph.getRegion !== 'function' || typeof worldGraph.shortestRoute !== 'function') {
    throw new TypeError('Venue registry requires the shared world graph');
  }
  const capabilities = new Map();
  const handlers = new Map();
  const venues = new Map();
  let capabilityRevision = 0;

  function declareCapability(definition) {
    if (!definition || typeof definition !== 'object') throw new TypeError('A capability definition is required');
    const id = stableId(definition.id, 'Capability ID');
    if (capabilities.has(id)) throw new Error(`Capability already declared: ${id}`);
    if (typeof definition.name !== 'string' || !definition.name.trim()) throw new TypeError(`Capability ${id} needs a name`);
    const category = stableId(definition.category || 'activity', 'Capability category');
    const catalogRefs = Object.freeze([...new Set((definition.catalogRefs || []).map(String))].sort());
    const capability = Object.freeze({ id, name: definition.name.trim(), category, catalogRefs });
    capabilities.set(id, capability);
    capabilityRevision++;
    return capability;
  }

  function registerActivityHandler(capabilityId, definition) {
    const id = stableId(capabilityId, 'Activity capability ID');
    if (!capabilities.has(id)) throw new Error(`Activity handler references an undeclared capability: ${id}`);
    if (handlers.has(id)) throw new Error(`Activity handler already registered: ${id}`);
    if (!definition || typeof definition !== 'object') throw new TypeError(`Capability ${id} needs an activity handler`);
    const handlerId = stableId(definition.id, 'Activity handler ID');
    if (definition.enabled !== undefined && typeof definition.enabled !== 'boolean') throw new TypeError(`Handler ${handlerId} enabled flag must be boolean`);
    if (definition.implementation === undefined || definition.implementation === null) throw new TypeError(`Handler ${handlerId} needs a runtime implementation reference`);
    const handler = Object.freeze({
      id: handlerId,
      capabilityId: id,
      enabled: definition.enabled !== false,
      assetTags: stringSet(definition.assetTags, 'Handler asset tags'),
      implementation: definition.implementation
    });
    handlers.set(id, handler);
    capabilityRevision++;
    return handler;
  }

  function setActivityHandlerEnabled(capabilityId, enabled) {
    const id = stableId(capabilityId, 'Activity capability ID');
    if (typeof enabled !== 'boolean') throw new TypeError('Handler enabled flag must be boolean');
    const current = handlers.get(id);
    if (!current) throw new Error(`Activity handler is not registered: ${id}`);
    if (current.enabled === enabled) return current;
    const next = Object.freeze({ ...current, enabled });
    handlers.set(id, next);
    capabilityRevision++;
    return next;
  }

  function getCapability(id) { return capabilities.get(id) || null; }
  function getActivityHandler(id) { return handlers.get(id) || null; }
  function isCapabilityRunnable(id) {
    const handler = handlers.get(id);
    return !!capabilities.has(id) && !!handler?.enabled && handler.implementation !== null && handler.implementation !== undefined;
  }

  function validateActorProfile(profile) {
    if (!profile || typeof profile !== 'object' || Array.isArray(profile)) throw new TypeError('An actor preference profile is required');
    const normalized = normalizeWeights(profile.interests);
    const issues = [...normalized.issues];
    for (const id of normalized.ids) {
      try { stableId(id, 'Interest capability ID'); }
      catch { issues.push({ code: 'invalid-capability-id', id }); continue; }
      if (!capabilities.has(id)) issues.push({ code: 'unknown-capability', id });
    }
    const plannedCapabilities = normalized.ids.filter(id => capabilities.has(id) && !isCapabilityRunnable(id));
    return Object.freeze({ valid: issues.length === 0, issues: Object.freeze(issues), plannedCapabilities: Object.freeze(plannedCapabilities) });
  }

  function registerVenue(definition) {
    if (!definition || typeof definition !== 'object') throw new TypeError('A venue definition is required');
    const id = stableId(definition.id, 'Venue ID');
    if (venues.has(id)) throw new Error(`Venue already registered: ${id}`);
    const regionId = stableId(definition.regionId, 'Venue region ID');
    const anchorId = definition.anchorId == null ? null : stableId(definition.anchorId, 'Venue anchor ID');
    if (!worldGraph.getRegion(regionId)) throw new Error(`Venue ${id} references an unknown region: ${regionId}`);
    const anchor = anchorId ? (typeof worldGraph.getAnchor === 'function' ? worldGraph.getAnchor(anchorId) : null) : null;
    if (anchorId && !anchor) throw new Error(`Venue ${id} references an unknown anchor: ${anchorId}`);
    if (anchor && anchor.regionId !== regionId) throw new Error(`Venue ${id} anchor belongs to a different region: ${anchorId}`);
    if (typeof definition.name !== 'string' || !definition.name.trim()) throw new TypeError(`Venue ${id} needs a name`);
    const capacity = definition.capacity === undefined ? 1 : definition.capacity;
    if (!Number.isInteger(capacity) || capacity < 1) throw new TypeError(`Venue ${id} needs a positive integer capacity`);
    const venueCapabilities = stringSet(definition.capabilities, 'Venue capabilities');
    if (!venueCapabilities.length) throw new TypeError(`Venue ${id} needs at least one declared capability`);
    for (const capabilityId of venueCapabilities) {
      if (!capabilities.has(capabilityId)) throw new Error(`Venue ${id} references an undeclared capability: ${capabilityId}`);
    }
    const activityCapability = stableId(definition.activityCapability || venueCapabilities[0], 'Venue activity capability ID');
    if (!capabilities.has(activityCapability)) throw new Error(`Venue ${id} references an undeclared activity capability: ${activityCapability}`);
    const venue = Object.freeze({
      id,
      name: definition.name.trim(),
      regionId,
      anchorId,
      eraId: stableId(definition.eraId || worldGraph.getRegion(regionId).eraId, 'Venue era ID'),
      access: ['secret', 'private'].includes(definition.access) ? definition.access : 'public',
      capabilities: venueCapabilities,
      activityCapability,
      requiredEquipment: stringSet(definition.requiredEquipment, 'Venue equipment'),
      requiredAssets: stringSet(definition.requiredAssets, 'Venue asset requirements'),
      preferences: stringSet(definition.preferences, 'Venue preferences'),
      windows: normalizeWindows(definition.windows || []),
      capacity,
      enabled: definition.enabled !== false,
      metadata: Object.freeze({ ...(definition.metadata || {}) })
    });
    venues.set(id, venue);
    return venue;
  }

  function getVenue(id) { return venues.get(id) || null; }

  function isOpen(venue, day, minute, duration) {
    if (!venue.windows.length) return true;
    return venue.windows.some(window => window.days.includes(day) && minute >= window.startMinute && minute + duration <= window.endMinute);
  }

  function findCompatibleVenues(actor, { day = 0, minute = 0, duration = 0, accessibleOnly = false, includeSecret = false } = {}) {
    if (!actor || typeof actor !== 'object') throw new TypeError('An actor profile is required');
    const actorId = stableId(actor.id, 'Actor ID');
    const regionId = stableId(actor.regionId || actor.homeRegionId, 'Actor region ID');
    if (!worldGraph.getRegion(regionId)) throw new Error(`Actor ${actorId} references an unknown region: ${regionId}`);
    if (!Number.isInteger(day) || day < 0 || day > 6 || !Number.isFinite(minute) || minute < 0 || minute >= DAY_MINUTES || !Number.isFinite(duration) || duration < 0) {
      throw new TypeError('A valid weekday, minute, and duration are required');
    }
    const actorCapabilities = new Set(stringSet(actor.capabilities, 'Actor capabilities'));
    const equipment = new Set(stringSet(actor.equipment, 'Actor equipment'));
    const preferences = new Set(stringSet(actor.preferences, 'Actor preferences'));
    const actorEras = new Set([worldGraph.getRegion(regionId).eraId, ...stringSet(actor.eras, 'Actor eras')]);
    const includePrivate = actor.access === 'staff' || actor.access === 'owner';
    const matches = [];
    for (const venue of venues.values()) {
      const handler = handlers.get(venue.activityCapability);
      if (!venue.enabled || !handler?.enabled || !handler.implementation) continue;
      if (venue.access === 'secret' && !includeSecret) continue;
      if (venue.access === 'private' && !includePrivate) continue;
      if (!actorEras.has(venue.eraId)) continue;
      if (!venue.capabilities.every(capability => actorCapabilities.has(capability))) continue;
      if (!venue.requiredEquipment.every(item => equipment.has(item))) continue;
      if (!venue.requiredAssets.every(item => handler.assetTags.includes(item))) continue;
      if (!isOpen(venue, day, minute, duration)) continue;
      const route = worldGraph.shortestRoute(regionId, venue.regionId, { includeSecret, accessibleOnly });
      if (!route) continue;
      const preferenceScore = venue.preferences.filter(preference => preferences.has(preference)).length;
      matches.push({ venue, route, preferenceScore });
    }
    matches.sort((a, b) => b.preferenceScore - a.preferenceScore || a.route.cost - b.route.cost || a.venue.id.localeCompare(b.venue.id));
    return matches;
  }

  return Object.freeze({
    declareCapability,
    capabilities: () => [...capabilities.values()],
    getCapability,
    registerActivityHandler,
    setActivityHandlerEnabled,
    getActivityHandler,
    isCapabilityRunnable,
    getCapabilityRevision: () => capabilityRevision,
    validateActorProfile,
    registerVenue,
    getVenue,
    venues: () => [...venues.values()],
    findCompatibleVenues
  });
}
