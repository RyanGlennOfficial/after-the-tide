const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const KINDS = new Set(['authored', 'encounter', 'performer', 'procedural', 'staff', 'visitor']);
const MOBILITY = new Set(['home-only', 'connected-public']);

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}
function normalizeIds(values, label) {
  if (values === undefined) return Object.freeze([]);
  if (!Array.isArray(values) || values.some(value => typeof value !== 'string' || !ID_PATTERN.test(value))) throw new TypeError(`${label} must contain stable IDs`);
  return Object.freeze([...new Set(values)].sort());
}
function normalizeWindows(windows) {
  if (windows === undefined || windows === null) return null;
  if (!Array.isArray(windows)) throw new TypeError('NPC availability must be an array of weekly windows');
  return Object.freeze(windows.map(window => {
    if (!window || !Array.isArray(window.days) || !window.days.length || window.days.some(day => !Number.isInteger(day) || day < 0 || day > 6)) throw new TypeError('NPC window days must be weekdays 0 through 6');
    if (!Number.isInteger(window.startMinute) || !Number.isInteger(window.endMinute) || window.startMinute < 0 || window.startMinute >= 1440 || window.endMinute <= window.startMinute || window.endMinute > 1440) throw new TypeError('NPC windows must be same-day intervals within 0–1440 minutes');
    return Object.freeze({ days: Object.freeze([...new Set(window.days)].sort()), startMinute: window.startMinute, endMinute: window.endMinute });
  }));
}

/** Registry-backed NPC presence candidates over the live world graph. Profiles may predate regions. */
export function createNpcPopulationRegistry({ worldGraph } = {}) {
  if (!worldGraph || typeof worldGraph.getRegion !== 'function' || typeof worldGraph.shortestRoute !== 'function') throw new TypeError('NPC population registry requires the shared world graph');
  const actors = new Map();

  function registerActor(definition) {
    if (!definition || typeof definition !== 'object') throw new TypeError('NPC population profile is required');
    const id = stableId(definition.id, 'NPC identity');
    if (!id.startsWith('npc.')) throw new TypeError('Population profiles must use a stable npc.* identity');
    if (actors.has(id)) throw new Error(`NPC population profile already registered: ${id}`);
    const homeRegionId = stableId(definition.homeRegionId, 'NPC home region');
    const home = worldGraph.getRegion(homeRegionId);
    if (!home) throw new Error(`NPC home region is not registered: ${homeRegionId}`);
    const kind = definition.kind || 'authored';
    if (!KINDS.has(kind)) throw new TypeError(`Unsupported NPC population kind: ${kind}`);
    const roles = normalizeIds(definition.roles, 'NPC roles');
    if (!roles.length) throw new TypeError('NPC population profiles need at least one role capability');
    const mobilityPolicy = definition.mobilityPolicy || 'connected-public';
    if (!MOBILITY.has(mobilityPolicy)) throw new TypeError(`Unsupported NPC mobility policy: ${mobilityPolicy}`);
    const eraIds = normalizeIds(definition.eraIds === undefined ? [home.eraId] : definition.eraIds, 'NPC era access');
    const allowedSecretRegionIds = normalizeIds(definition.allowedSecretRegionIds, 'NPC secret access');
    const profile = Object.freeze({
      id, homeRegionId, kind, roles, mobilityPolicy, eraIds,
      allowedSecretRegionIds,
      availability: normalizeWindows(definition.availability)
    });
    actors.set(id, profile);
    return profile;
  }

  function isAvailable(profile, day, minute) {
    return profile.availability === null || profile.availability.some(window => window.days.includes(day) && minute >= window.startMinute && minute < window.endMinute);
  }

  function canOccupy(profile, region) {
    if (!region) return false;
    if (region.access === 'secret') return profile.homeRegionId === region.id || profile.allowedSecretRegionIds.includes(region.id);
    if (!profile.eraIds.includes(region.eraId)) return false;
    if (profile.homeRegionId === region.id) return true;
    if (profile.mobilityPolicy !== 'connected-public') return false;
    return worldGraph.shortestRoute(profile.homeRegionId, region.id) !== null;
  }

  function eligibleActors(regionId, { day, minute, role, excludeActorIds = [] } = {}) {
    const region = worldGraph.getRegion(stableId(regionId, 'Population region'));
    if (!region) return [];
    if (!Number.isInteger(day) || day < 0 || day > 6 || !Number.isInteger(minute) || minute < 0 || minute >= 1440) throw new TypeError('Population query needs a weekday and minute in the park calendar');
    const roleId = role === undefined ? null : stableId(role, 'Population role');
    if (!Array.isArray(excludeActorIds) || excludeActorIds.some(id => typeof id !== 'string')) throw new TypeError('Excluded actor IDs must be an array of strings');
    const excluded = new Set(excludeActorIds);
    return [...actors.values()]
      .filter(profile => !excluded.has(profile.id) && (!roleId || profile.roles.includes(roleId)) && isAvailable(profile, day, minute) && canOccupy(profile, region))
      .sort((a, b) => a.id.localeCompare(b.id));
  }

  function validate() {
    const issues = [];
    for (const profile of actors.values()) {
      if (!worldGraph.getRegion(profile.homeRegionId)) issues.push({ code: 'missing-home-region', id: profile.id });
      if (!profile.roles.length) issues.push({ code: 'missing-role', id: profile.id });
    }
    return { valid: issues.length === 0, issues, actorCount: actors.size };
  }

  return Object.freeze({
    registerActor,
    getActor: id => actors.get(id) || null,
    listActors: () => [...actors.values()],
    eligibleActors,
    validate
  });
}
