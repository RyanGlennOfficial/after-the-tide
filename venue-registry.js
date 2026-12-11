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

/** A region-graph-backed capability index for public and future Ratlaw venues. */
export function createVenueRegistry({ worldGraph } = {}) {
  if (!worldGraph || typeof worldGraph.getRegion !== 'function' || typeof worldGraph.shortestRoute !== 'function') {
    throw new TypeError('Venue registry requires the shared world graph');
  }
  const venues = new Map();

  function registerVenue(definition) {
    if (!definition || typeof definition !== 'object') throw new TypeError('A venue definition is required');
    const id = stableId(definition.id, 'Venue ID');
    if (venues.has(id)) throw new Error(`Venue already registered: ${id}`);
    const regionId = stableId(definition.regionId, 'Venue region ID');
    if (!worldGraph.getRegion(regionId)) throw new Error(`Venue ${id} references an unknown region: ${regionId}`);
    if (typeof definition.name !== 'string' || !definition.name.trim()) throw new TypeError(`Venue ${id} needs a name`);
    const capacity = definition.capacity === undefined ? 1 : definition.capacity;
    if (!Number.isInteger(capacity) || capacity < 1) throw new TypeError(`Venue ${id} needs a positive integer capacity`);
    const venue = Object.freeze({
      id,
      name: definition.name.trim(),
      regionId,
      eraId: stableId(definition.eraId || worldGraph.getRegion(regionId).eraId, 'Venue era ID'),
      access: ['secret', 'private'].includes(definition.access) ? definition.access : 'public',
      capabilities: stringSet(definition.capabilities, 'Venue capabilities'),
      requiredEquipment: stringSet(definition.requiredEquipment, 'Venue equipment'),
      preferences: stringSet(definition.preferences, 'Venue preferences'),
      windows: normalizeWindows(definition.windows || []),
      capacity,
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
    const capabilities = new Set(stringSet(actor.capabilities, 'Actor capabilities'));
    const equipment = new Set(stringSet(actor.equipment, 'Actor equipment'));
    const preferences = new Set(stringSet(actor.preferences, 'Actor preferences'));
    const actorEras = new Set([worldGraph.getRegion(regionId).eraId, ...stringSet(actor.eras, 'Actor eras')]);
    const includePrivate = actor.access === 'staff' || actor.access === 'owner';
    const matches = [];
    for (const venue of venues.values()) {
      if (venue.access === 'secret' && !includeSecret) continue;
      if (venue.access === 'private' && !includePrivate) continue;
      if (!actorEras.has(venue.eraId)) continue;
      if (!venue.capabilities.every(capability => capabilities.has(capability))) continue;
      if (!venue.requiredEquipment.every(item => equipment.has(item))) continue;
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
    registerVenue,
    getVenue,
    venues: () => [...venues.values()],
    findCompatibleVenues
  });
}
