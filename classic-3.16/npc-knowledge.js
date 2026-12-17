const ID = /^[a-z0-9][a-z0-9._:-]{0,159}$/;
const MAX_ACTORS = 512;
const MAX_PLACES = 8;
const MAX_HOPS = 3;
const MEMORY_MINUTES = 14 * 1440;
const validId = value => typeof value === 'string' && ID.test(value);
const npcId = value => validId(value) && value.startsWith('npc.');
const validMinute = value => Number.isFinite(value) && value >= 0;

/** Bounded memories of public places, learned directly or from another NPC. */
export function createNpcPlaceKnowledge() {
  const actors = new Map();

  function list(actorId, minute) {
    if (!npcId(actorId) || !validMinute(minute)) return [];
    return [...(actors.get(actorId)?.values() || [])]
      .filter(row => minute >= row.learnedMinute && minute - row.learnedMinute <= MEMORY_MINUTES)
      .sort((a, b) => b.learnedMinute - a.learnedMinute || a.venueId.localeCompare(b.venueId));
  }

  function learn(actorId, venueId, {minute, sourceId = null, hops = 0} = {}) {
    if (!npcId(actorId) || !validId(venueId) || !validMinute(minute) || !Number.isInteger(hops) ||
        hops < 0 || hops > MAX_HOPS || (hops === 0 ? sourceId !== null : !npcId(sourceId) || sourceId === actorId)) return false;
    let places = actors.get(actorId);
    if (!places) places = new Map();
    const old = places.get(venueId);
    if (old && minute >= old.learnedMinute && minute - old.learnedMinute <= MEMORY_MINUTES && old.hops <= hops) return false;
    places.delete(venueId);
    places.set(venueId, Object.freeze({actorId, venueId, learnedMinute: Math.floor(minute), sourceId, hops}));
    while (places.size > MAX_PLACES) places.delete(places.keys().next().value);
    actors.delete(actorId);
    actors.set(actorId, places);
    while (actors.size > MAX_ACTORS) actors.delete(actors.keys().next().value);
    return true;
  }

  function planExchange(firstId, secondId, venueIds, minute) {
    if (!npcId(firstId) || !npcId(secondId) || firstId === secondId || !Array.isArray(venueIds)) return null;
    const allowed = new Set(venueIds);
    const first = list(firstId, minute), second = list(secondId, minute);
    const options = [];
    for (const [speakerId, listenerId, known, other] of [[firstId, secondId, first, second], [secondId, firstId, second, first]]) {
      const existing = new Set(other.map(row => row.venueId));
      for (const row of known) if (row.hops < MAX_HOPS && allowed.has(row.venueId) && !existing.has(row.venueId)) {
        options.push({speakerId, listenerId, venueId: row.venueId, hops: row.hops + 1, learnedMinute: row.learnedMinute});
      }
    }
    options.sort((a, b) => a.hops - b.hops || b.learnedMinute - a.learnedMinute || a.venueId.localeCompare(b.venueId));
    return options[0] || null;
  }

  function completeExchange(plan, minute) {
    if (!plan || !validMinute(minute)) return false;
    const source = list(plan.speakerId, minute).find(row => row.venueId === plan.venueId);
    if (!source || source.hops >= MAX_HOPS) return false;
    return learn(plan.listenerId, plan.venueId, {minute, sourceId: plan.speakerId, hops: source.hops + 1});
  }

  function prune(minute) {
    if (!validMinute(minute)) return 0;
    let removed = 0;
    for (const [actorId, places] of actors) {
      for (const [venueId, row] of places) if (minute - row.learnedMinute > MEMORY_MINUTES) {
        places.delete(venueId);
        removed++;
      }
      if (!places.size) actors.delete(actorId);
    }
    return removed;
  }

  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.places)) return false;
    actors.clear();
    for (const row of snapshot.places.slice(-MAX_ACTORS * MAX_PLACES)) {
      if (row) learn(row.actorId, row.venueId, {minute: row.learnedMinute, sourceId: row.sourceId, hops: row.hops});
    }
    return true;
  }

  return Object.freeze({list, learn, planExchange, completeExchange, prune, restore,
    snapshot: () => ({schema: 1, places: [...actors.values()].flatMap(places => [...places.values()])})});
}
