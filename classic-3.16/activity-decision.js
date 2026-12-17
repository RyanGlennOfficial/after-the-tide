const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const DAY_MINUTES = 1440;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

function stableFraction(parts) {
  let hash = 2166136261;
  const input = parts.join('\u001f');
  for (let index = 0; index < input.length; index++) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x7feb352d);
  hash ^= hash >>> 15;
  hash = Math.imul(hash, 0x846ca68b);
  hash ^= hash >>> 16;
  return (hash >>> 0) / 0x100000000;
}

function contextWeight(value, day) {
  if (typeof value === 'number') return value;
  if (!value || typeof value !== 'object' || Array.isArray(value)) return 0;
  const period = day === 5 || day === 6 ? 'weekend' : 'weekday';
  const selected = Object.hasOwn(value, period) ? value[period] : value.default;
  return Number.isFinite(selected) && selected >= 0 ? selected : 0;
}

function weightedChoice(candidates, fraction) {
  const total = candidates.reduce((sum, candidate) => sum + candidate.weight, 0);
  let cursor = fraction * total;
  for (const candidate of candidates) {
    cursor -= candidate.weight;
    if (cursor < 0) return candidate;
  }
  return candidates.at(-1);
}

function selectVenue(matches, fraction) {
  if (matches.length === 1) return matches[0];
  const best = matches[0];
  const tied = matches.filter(match => match.preferenceScore === best.preferenceScore && match.route.cost === best.route.cost);
  return tied[Math.floor(fraction * tied.length)];
}

/**
 * Creates deterministic, registry-backed activity decisions for recurring actors.
 * Decisions are reproducible across clients when they share the same world seed,
 * actor ID, planning-window ID and registry snapshot. This does not reserve venues,
 * move actors, or execute activities.
 */
export function createActivityDecisionPlanner({ registry } = {}) {
  if (!registry || typeof registry.findCompatibleVenues !== 'function' || typeof registry.validateActorProfile !== 'function') {
    throw new TypeError('Activity planner requires the shared venue registry');
  }

  function plan(actor, {
    worldSeed,
    planningWindowId,
    day = 0,
    minute = 0,
    duration = 0,
    accessibleOnly = false,
    includeSecret = false,
    allowedVenueIds,
    schedulePreference
  } = {}) {
    const actorId = stableId(actor?.id, 'Actor ID');
    if (typeof worldSeed !== 'string' || !worldSeed.trim()) throw new TypeError('A shared world seed is required');
    const windowId = stableId(planningWindowId, 'Planning window ID');
    if (!Number.isInteger(day) || day < 0 || day > 6 || !Number.isFinite(minute) || minute < 0 || minute >= DAY_MINUTES || !Number.isFinite(duration) || duration < 0) {
      throw new TypeError('A valid weekday, minute, and duration are required');
    }

    const profile = registry.validateActorProfile(actor);
    if (!profile.valid) {
      return Object.freeze({ status: 'invalid-profile', actorId, issues: profile.issues, plannedCapabilities: profile.plannedCapabilities });
    }

    if (allowedVenueIds !== undefined && (!Array.isArray(allowedVenueIds) || allowedVenueIds.some(id => typeof id !== 'string' || !ID_PATTERN.test(id)))) {
      throw new TypeError('Allowed venue IDs must be an array of stable lowercase IDs');
    }
    const allowed = allowedVenueIds === undefined ? null : new Set(allowedVenueIds);
    const compatible = registry.findCompatibleVenues(actor, { day, minute, duration, accessibleOnly, includeSecret })
      .filter(match => !allowed || allowed.has(match.venue.id));
    const interests = actor.interests || {};
    const candidates = Object.keys(interests).sort().flatMap(activityId => {
      const weight = contextWeight(interests[activityId], day);
      if (weight <= 0 || !registry.isCapabilityRunnable(activityId)) return [];
      const venues = compatible.filter(match => match.venue.activityCapability === activityId);
      return venues.length ? [{ activityId, weight, venues }] : [];
    });

    let schedulePreferenceApplied = false;
    if (schedulePreference !== undefined && schedulePreference !== null) {
      if (!schedulePreference || typeof schedulePreference !== 'object' || Array.isArray(schedulePreference)) {
        throw new TypeError('A schedule preference must include an activity ID and priority');
      }
      const activityId = stableId(schedulePreference.activityId, 'Scheduled activity ID');
      const priority = schedulePreference.priority;
      if (!Number.isInteger(priority) || priority < 0 || priority > 100) throw new TypeError('Schedule preference priority must be an integer from 0 through 100');
      const venues = compatible.filter(match => match.venue.activityCapability === activityId);
      if (priority > 0 && venues.length) {
        schedulePreferenceApplied = true;
        const existing = candidates.find(candidate => candidate.activityId === activityId);
        if (existing) existing.weight *= 1 + priority / 100;
        else {
          const authoredWeight = candidates.reduce((sum, candidate) => sum + candidate.weight, 0);
          candidates.push({ activityId, weight: Math.max(1, authoredWeight) * priority / 100, venues });
          candidates.sort((a, b) => a.activityId.localeCompare(b.activityId));
        }
      }
    }

    const totalWeight = candidates.reduce((sum, candidate) => sum + candidate.weight, 0);
    if (!(totalWeight > 0) || !Number.isFinite(totalWeight)) {
      return Object.freeze({
        status: 'idle',
        actorId,
        regionId: actor.regionId || actor.homeRegionId || null,
        reason: 'no-eligible-positive-weight-activity',
        plannedCapabilities: profile.plannedCapabilities
      });
    }

    const seed = [worldSeed.trim(), actorId, windowId];
    const selected = weightedChoice(candidates, stableFraction([...seed, 'activity-category']));
    const venue = selectVenue(selected.venues, stableFraction([...seed, selected.activityId, 'venue-instance']));
    return Object.freeze({
      status: 'selected',
      actorId,
      activityId: selected.activityId,
      venueId: venue.venue.id,
      regionId: venue.venue.regionId,
      route: venue.route,
      eligibleCategoryCount: candidates.length,
      categoryWeight: selected.weight,
      totalEligibleWeight: totalWeight,
      schedulePreferenceApplied,
      plannedCapabilities: profile.plannedCapabilities
    });
  }

  return Object.freeze({ plan });
}
