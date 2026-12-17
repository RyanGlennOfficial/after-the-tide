/** Selects route-based visitors who can join the shared leisure planner. */
export function selectRoutineEligibleVisitors(actors, { hasTargets } = {}) {
  if (!Array.isArray(actors)) throw new TypeError('NPC actors must be an array');
  if (typeof hasTargets !== 'function') throw new TypeError('A district target check is required');
  return Object.freeze(actors.filter(actor =>
    actor && actor.role === 'Visitor' && !actor.job && !actor.seated && !actor.routine &&
    Array.isArray(actor.route) && actor.route.length > 0 && hasTargets(actor)
  ));
}
