const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;

function requiredId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) {
    throw new TypeError(`${label} must be a stable lowercase ID`);
  }
  return value;
}

function copyPoint(point) {
  if (!Array.isArray(point) || point.length < 2 || !point.slice(0, 3).every(Number.isFinite)) {
    throw new TypeError('Route points must contain finite x, z, and optional y coordinates');
  }
  return point.slice(0, 3);
}

/** Shared registry for present-day and future Ratlaw regions and their routes. */
export function createWorldGraph() {
  const regions = new Map();
  const links = new Map();

  function registerRegion(definition) {
    if (!definition || typeof definition !== 'object') throw new TypeError('A region definition is required');
    const id = requiredId(definition.id, 'Region ID');
    if (regions.has(id)) throw new Error(`Region already registered: ${id}`);
    if (typeof definition.name !== 'string' || !definition.name.trim()) throw new TypeError(`Region ${id} needs a name`);
    const bounds = definition.bounds;
    if (!bounds || !['minX', 'maxX', 'minZ', 'maxZ'].every(key => Number.isFinite(bounds[key])) || bounds.minX > bounds.maxX || bounds.minZ > bounds.maxZ) {
      throw new TypeError(`Region ${id} needs valid spatial bounds`);
    }
    const region = Object.freeze({
      id,
      name: definition.name.trim(),
      eraId: requiredId(definition.eraId || 'ratlaw.present', 'Era ID'),
      levelId: requiredId(definition.levelId || 'park.surface', 'Level ID'),
      access: definition.access === 'secret' ? 'secret' : 'public',
      legacyZoneIndex: Number.isInteger(definition.legacyZoneIndex) ? definition.legacyZoneIndex : null,
      bounds: Object.freeze({ minX: bounds.minX, maxX: bounds.maxX, minZ: bounds.minZ, maxZ: bounds.maxZ }),
      metadata: Object.freeze({ ...(definition.metadata || {}) })
    });
    regions.set(id, region);
    return region;
  }

  function registerLink(definition) {
    if (!definition || typeof definition !== 'object') throw new TypeError('A route definition is required');
    const id = requiredId(definition.id, 'Route ID');
    if (links.has(id)) throw new Error(`Route already registered: ${id}`);
    const from = requiredId(definition.from, 'Route origin');
    const to = requiredId(definition.to, 'Route destination');
    if (!regions.has(from) || !regions.has(to)) throw new Error(`Route ${id} references an unknown region`);
    if (from === to) throw new Error(`Route ${id} must connect two different regions`);
    const cost = definition.cost === undefined ? 1 : definition.cost;
    if (!Number.isFinite(cost) || cost <= 0) throw new TypeError(`Route ${id} needs a positive cost`);
    const accessibility = ['accessible', 'not-accessible', 'unverified'].includes(definition.accessibility)
      ? definition.accessibility
      : definition.accessible === true ? 'accessible' : definition.accessible === false ? 'not-accessible' : 'unverified';
    const link = Object.freeze({
      id, from, to, kind: definition.kind || 'path', cost,
      bidirectional: definition.bidirectional !== false,
      accessibility,
      accessible: accessibility === 'accessible',
      access: definition.access === 'secret' ? 'secret' : 'public',
      points: Object.freeze((definition.points || []).map(copyPoint)),
      metadata: Object.freeze({ ...(definition.metadata || {}) })
    });
    links.set(id, link);
    return link;
  }

  function shortestRoute(from, to, { includeSecret = false, accessibleOnly = false } = {}) {
    if (!regions.has(from) || !regions.has(to)) return null;
    if (!includeSecret && (regions.get(from).access === 'secret' || regions.get(to).access === 'secret')) return null;
    if (from === to) return { regionIds: [from], linkIds: [], cost: 0 };
    const distances = new Map([[from, 0]]);
    const previous = new Map();
    const pending = new Set([from]);
    while (pending.size) {
      let current = null;
      for (const candidate of pending) {
        if (current === null || distances.get(candidate) < distances.get(current)) current = candidate;
      }
      pending.delete(current);
      if (current === to) break;
      for (const link of links.values()) {
        if ((!includeSecret && link.access === 'secret') || (accessibleOnly && !link.accessible)) continue;
        let next = null;
        if (link.from === current) next = link.to;
        else if (link.bidirectional && link.to === current) next = link.from;
        if (!next) continue;
        if (!includeSecret && regions.get(next).access === 'secret') continue;
        const nextCost = distances.get(current) + link.cost;
        if (nextCost >= (distances.get(next) ?? Infinity)) continue;
        distances.set(next, nextCost);
        previous.set(next, { region: current, link: link.id });
        pending.add(next);
      }
    }
    if (!previous.has(to)) return null;
    const regionIds = [to], linkIds = [];
    for (let cursor = to; cursor !== from;) {
      const step = previous.get(cursor);
      if (!step) return null;
      linkIds.unshift(step.link);
      regionIds.unshift(step.region);
      cursor = step.region;
    }
    return { regionIds, linkIds, cost: distances.get(to) };
  }

  function validate() {
    const issues = [];
    for (const link of links.values()) {
      if (!regions.has(link.from) || !regions.has(link.to)) issues.push({ code: 'missing-region', id: link.id });
      if (link.points.length === 1) issues.push({ code: 'incomplete-route-geometry', id: link.id });
    }
    return { valid: issues.length === 0, issues, regionCount: regions.size, linkCount: links.size };
  }

  return Object.freeze({
    registerRegion,
    registerLink,
    getRegion: id => regions.get(id) || null,
    getLink: id => links.get(id) || null,
    regions: () => [...regions.values()],
    links: () => [...links.values()],
    shortestRoute,
    validate
  });
}
