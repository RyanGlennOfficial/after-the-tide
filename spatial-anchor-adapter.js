const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;

function requiredId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) {
    throw new TypeError(`${label} must be a stable lowercase ID`);
  }
  return value;
}

function samePosition(left, right) {
  return left.x === right.x && left.z === right.z &&
    (left.y ?? 0) === (right.y ?? 0) && (left.yaw ?? 0) === (right.yaw ?? 0);
}

/**
 * Adapts current Classic runtime locations to the shared world-graph anchor contract.
 * This creates no geometry and owns no movement or activity behavior.
 */
export function createSpatialAnchorAdapter({ worldGraph } = {}) {
  if (!worldGraph || typeof worldGraph.getAnchor !== 'function' || typeof worldGraph.registerAnchor !== 'function') {
    throw new TypeError('Spatial anchor adapter requires the shared world graph');
  }

  function register(definition) {
    const id = requiredId(definition?.id, 'Anchor ID');
    const existing = worldGraph.getAnchor(id);
    if (existing) {
      const expectedKind = definition.kind || 'landmark';
      if (existing.regionId !== definition.regionId || existing.kind !== expectedKind || !samePosition(existing.position, definition.position)) {
        throw new Error(`Spatial anchor definition changed after registration: ${id}`);
      }
      return existing;
    }
    return worldGraph.registerAnchor({ ...definition, id });
  }

  function venueAnchorId(venueId) {
    return `anchor.venue.${requiredId(venueId, 'Venue ID')}`;
  }

  function npcHomeAnchorId(actorId) {
    return `anchor.home.${requiredId(actorId, 'Actor ID')}`;
  }

  function registerVenueAnchor({ venueId, regionId, position, kind = 'activity-target', accessibility = 'unverified', metadata = {} }) {
    return register({
      id: venueAnchorId(venueId),
      regionId,
      kind,
      position,
      accessibility,
      metadata: { ...metadata, venueId }
    });
  }

  function registerNpcHome({ actorId, regionId, position, metadata = {} }) {
    return register({
      id: npcHomeAnchorId(actorId),
      regionId,
      kind: 'npc-home',
      position,
      accessibility: 'unverified',
      metadata: { ...metadata, actorId }
    });
  }

  return Object.freeze({ register, venueAnchorId, npcHomeAnchorId, registerVenueAnchor, registerNpcHome });
}
