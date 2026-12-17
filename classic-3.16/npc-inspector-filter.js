const MAX_ACTORS = 2048;
const MAX_QUERY_LENGTH = 200;

/** Filters a bounded, live NPC roster without changing actor state. */
export function filterNpcRoster(actors, {
  query = '',
  regionId = 'all',
  activity = 'all',
  presence = 'all',
  getRegion = actor => actor?.currentRegionId || actor?.homeRegionId || null,
  getActivity = actor => actor?.routine?.state || actor?.activityState || 'idle',
  getPresence = actor => actor?.presence || 'offscreen'
} = {}) {
  if (!Array.isArray(actors) || actors.length > MAX_ACTORS) throw new TypeError(`NPC roster must be an array of at most ${MAX_ACTORS} actors`);
  if (typeof query !== 'string' || query.length > MAX_QUERY_LENGTH) throw new TypeError(`NPC search text must be a string of at most ${MAX_QUERY_LENGTH} characters`);
  for (const [name, value] of [['region', regionId], ['activity', activity], ['presence', presence]]) {
    if (typeof value !== 'string' || value.length > 100) throw new TypeError(`NPC ${name} filter must be a string of at most 100 characters`);
  }
  if (typeof getRegion !== 'function' || typeof getActivity !== 'function' || typeof getPresence !== 'function') throw new TypeError('NPC filter resolvers must be functions');
  const term = query.trim().toLowerCase();
  return Object.freeze(actors.filter(actor => {
    if (!actor || typeof actor !== 'object') return false;
    const searchable = `${actor.name || ''} ${actor.role || ''} ${actor.identityId || actor.id || ''}`.toLowerCase();
    if (term && !searchable.includes(term)) return false;
    if (regionId !== 'all' && getRegion(actor) !== regionId) return false;
    if (activity !== 'all' && getActivity(actor) !== activity) return false;
    if (presence !== 'all' && getPresence(actor) !== presence) return false;
    return true;
  }));
}
