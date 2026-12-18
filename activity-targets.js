const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

function point(value, label) {
  if (!Array.isArray(value) || value.length !== 2 || value.some(part => !Number.isFinite(part))) {
    throw new TypeError(`${label} must be a finite [x, z] point`);
  }
  return Object.freeze([...value]);
}

/** Binds executable venue records to reusable district-local movement targets. */
export function createActivityTargetRegistry({ venueRegistry, worldGraph, maxTargets = 4096 } = {}) {
  if (!venueRegistry || typeof venueRegistry.getVenue !== 'function') throw new TypeError('Activity targets require the shared venue registry');
  if (!Number.isInteger(maxTargets) || maxTargets < 1 || maxTargets > 16384) throw new TypeError('Maximum activity targets must be an integer from 1 through 16384');
  const targets = new Map();
  let revision = 0;

  function normalize(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('An activity target is required');
    const venueId = stableId(value.venueId, 'Target venue ID');
    const regionId = stableId(value.regionId, 'Target region ID');
    const activityId = stableId(value.activityId, 'Target activity ID');
    const venue = venueRegistry.getVenue(venueId);
    if (!venue) throw new Error(`Activity target references an unregistered venue: ${venueId}`);
    if (venue.regionId !== regionId || venue.activityCapability !== activityId || venue.metadata.routineTargetId !== venueId) {
      throw new Error(`Activity target does not match its registered venue: ${venueId}`);
    }
    const anchorId = venue.anchorId || null;
    if (value.anchorId !== undefined && value.anchorId !== anchorId) throw new Error(`Activity target anchor does not match its registered venue: ${venueId}`);
    if (anchorId && (!worldGraph || typeof worldGraph.getAnchor !== 'function')) throw new Error(`Activity target requires the shared world graph to resolve its anchor: ${venueId}`);
    const anchor = anchorId ? worldGraph.getAnchor(anchorId) : null;
    if (anchorId && !anchor) throw new Error(`Activity target references a missing venue anchor: ${anchorId}`);
    if (!Number.isInteger(value.districtIndex) || value.districtIndex < 0) throw new TypeError('Activity target district index must be a nonnegative integer');
    const task = stableId(value.task, 'Target task ID');
    const requestedPoint = point(value.point, 'Target location');
    const targetPoint = anchor ? Object.freeze([anchor.position.x, anchor.position.z]) : requestedPoint;
    return Object.freeze({
      venueId, regionId, activityId, anchorId, districtIndex: value.districtIndex, task,
      point: targetPoint,
      face: value.face === undefined ? null : point(value.face, 'Target facing point')
    });
  }

  function registerTarget(value) {
    const target = normalize(value);
    if (targets.has(target.venueId)) throw new Error(`Activity target already registered: ${target.venueId}`);
    if (targets.size >= maxTargets) throw new RangeError('Activity target registry is full');
    targets.set(target.venueId, target);
    revision++;
    return target;
  }

  function replaceTarget(venueValue, value) {
    const venueId = stableId(venueValue, 'Target venue ID');
    if (!targets.has(venueId)) throw new Error(`No activity target is registered for ${venueId}`);
    const target = normalize({ ...value, venueId });
    targets.set(venueId, target);
    revision++;
    return target;
  }

  function removeTarget(value) {
    const venueId = stableId(value, 'Target venue ID');
    const removed = targets.delete(venueId);
    if (removed) revision++;
    return removed;
  }

  function forRegion(regionValue) {
    const regionId = stableId(regionValue, 'Target region ID');
    return [...targets.values()].filter(target => target.regionId === regionId).sort((a, b) => a.venueId.localeCompare(b.venueId));
  }

  return Object.freeze({
    registerTarget,
    replaceTarget,
    removeTarget,
    getTarget: value => targets.get(stableId(value, 'Target venue ID')) || null,
    forRegion,
    snapshot: () => Object.freeze({ schema: 1, revision, targets: Object.freeze([...targets.values()]) }),
    getRevision: () => revision,
    count: () => targets.size
  });
}
