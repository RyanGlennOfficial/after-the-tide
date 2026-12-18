const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const ACCESSIBILITY_VALUES = new Set(['accessible', 'not-accessible', 'unverified']);
const ACCESS_VALUES = new Set(['public', 'private', 'secret']);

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

function copyPosition(position) {
  if (!position || typeof position !== 'object' || Array.isArray(position) ||
      !Number.isFinite(position.x) || !Number.isFinite(position.z) ||
      (position.y !== undefined && !Number.isFinite(position.y)) ||
      (position.yaw !== undefined && !Number.isFinite(position.yaw))) {
    throw new TypeError('Anchor positions must contain finite x and z coordinates');
  }
  return Object.freeze({
    x: position.x,
    z: position.z,
    y: position.y ?? 0,
    yaw: position.yaw ?? 0
  });
}

function contains(region, position) {
  return position.x >= region.bounds.minX && position.x <= region.bounds.maxX &&
    position.z >= region.bounds.minZ && position.z <= region.bounds.maxZ;
}

function regionArea(region) {
  return (region.bounds.maxX - region.bounds.minX) * (region.bounds.maxZ - region.bounds.minZ);
}

/** Shared registry for present-day and future Ratlaw regions and their routes. */
export function createWorldGraph() {
  const regions = new Map();
  const links = new Map();
  const anchors = new Map();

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

  /**
   * Register a stable spatial handoff without creating or moving any geometry.
   * Anchors are the seam used by future entrances, venues, rooms and portals.
   */
  function registerAnchor(definition) {
    if (!definition || typeof definition !== 'object') throw new TypeError('An anchor definition is required');
    const id = requiredId(definition.id, 'Anchor ID');
    if (anchors.has(id)) throw new Error(`Anchor already registered: ${id}`);
    const regionId = requiredId(definition.regionId, 'Anchor region ID');
    const region = regions.get(regionId);
    if (!region) throw new Error(`Anchor ${id} references an unknown region: ${regionId}`);
    const kind = requiredId(definition.kind || 'landmark', 'Anchor kind');
    const levelId = requiredId(definition.levelId || region.levelId, 'Anchor level ID');
    const access = definition.access === undefined ? region.access : definition.access;
    if (!ACCESS_VALUES.has(access)) throw new TypeError(`Anchor ${id} has an invalid access state`);
    const accessibility = ACCESSIBILITY_VALUES.has(definition.accessibility)
      ? definition.accessibility
      : definition.accessible === true ? 'accessible' : definition.accessible === false ? 'not-accessible' : 'unverified';
    const anchor = Object.freeze({
      id,
      regionId,
      levelId,
      kind,
      position: copyPosition(definition.position),
      access,
      accessibility,
      accessible: accessibility === 'accessible',
      metadata: Object.freeze({ ...(definition.metadata || {}) })
    });
    anchors.set(id, anchor);
    return anchor;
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

  function anchorsInRegion(regionValue, { includeSecret = false, accessibleOnly = false, kind = null } = {}) {
    const regionId = requiredId(regionValue, 'Anchor region ID');
    const region = regions.get(regionId);
    if (!region) throw new Error(`Unknown anchor region: ${regionId}`);
    const kindId = kind == null ? null : requiredId(kind, 'Anchor kind');
    return Object.freeze([...anchors.values()]
      .filter(anchor => anchor.regionId === regionId)
      .filter(anchor => includeSecret || (region.access !== 'secret' && anchor.access !== 'secret'))
      .filter(anchor => !accessibleOnly || anchor.accessible)
      .filter(anchor => !kindId || anchor.kind === kindId)
      .sort((a, b) => a.id.localeCompare(b.id)));
  }

  function regionAt(x, z, { includeSecret = false } = {}) {
    if (!Number.isFinite(x) || !Number.isFinite(z)) throw new TypeError('Region lookup coordinates must be finite');
    const matches = [...regions.values()]
      .filter(region => includeSecret || region.access !== 'secret')
      .filter(region => x >= region.bounds.minX && x <= region.bounds.maxX && z >= region.bounds.minZ && z <= region.bounds.maxZ)
      .sort((a, b) => regionArea(a) - regionArea(b) || a.id.localeCompare(b.id));
    return matches[0] || null;
  }

  function nearestAnchor(regionValue, point, options = {}) {
    if (!point || typeof point !== 'object' || !Number.isFinite(point.x) || !Number.isFinite(point.z)) {
      throw new TypeError('Anchor lookup points must contain finite x and z coordinates');
    }
    const candidates = anchorsInRegion(regionValue, options);
    let nearest = null;
    let distance = Infinity;
    for (const anchor of candidates) {
      const next = Math.hypot(anchor.position.x - point.x, anchor.position.z - point.z);
      if (next < distance || (next === distance && anchor.id.localeCompare(nearest?.id || '') < 0)) {
        nearest = anchor;
        distance = next;
      }
    }
    return nearest ? Object.freeze({ anchor: nearest, distance }) : null;
  }

  function routeBetweenAnchors(fromValue, toValue, options = {}) {
    const fromId = requiredId(fromValue, 'Origin anchor ID');
    const toId = requiredId(toValue, 'Destination anchor ID');
    const from = anchors.get(fromId), to = anchors.get(toId);
    if (!from || !to) return null;
    if (!options.includeSecret && (from.access === 'secret' || to.access === 'secret')) return null;
    const route = shortestRoute(from.regionId, to.regionId, options);
    return route ? Object.freeze({ ...route, fromAnchorId: from.id, toAnchorId: to.id }) : null;
  }

  function validate() {
    const issues = [];
    for (const link of links.values()) {
      if (!regions.has(link.from) || !regions.has(link.to)) issues.push({ code: 'missing-region', id: link.id });
      if (link.points.length === 1) issues.push({ code: 'incomplete-route-geometry', id: link.id });
    }
    for (const anchor of anchors.values()) {
      const region = regions.get(anchor.regionId);
      if (!region) issues.push({ code: 'missing-anchor-region', id: anchor.id, regionId: anchor.regionId });
      else if (!contains(region, anchor.position)) issues.push({ code: 'anchor-outside-region-bounds', id: anchor.id, regionId: anchor.regionId });
    }
    return { valid: issues.length === 0, issues, regionCount: regions.size, linkCount: links.size, anchorCount: anchors.size };
  }

  return Object.freeze({
    registerRegion,
    registerLink,
    registerAnchor,
    getRegion: id => regions.get(id) || null,
    getLink: id => links.get(id) || null,
    getAnchor: id => anchors.get(id) || null,
    regions: () => [...regions.values()],
    links: () => [...links.values()],
    anchors: () => [...anchors.values()],
    anchorsInRegion,
    regionAt,
    nearestAnchor,
    shortestRoute,
    routeBetweenAnchors,
    validate
  });
}

