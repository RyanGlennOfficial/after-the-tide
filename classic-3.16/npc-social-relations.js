const ID = /^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const MAX_PAIRS = 512;
const MAX_TOPICS = 4;
const TOPICS = Object.freeze({
  wildlife: {
    themes: ['zoo', 'aviary', 'water'],
    lines: [
      'I like seeing what the animals do when you give them a little time.',
      'Me too. The longer I watch, the more I notice.',
      'Do you watch the whole enclosure or pick one animal?',
      'I usually follow one animal for a while. It makes the little movements stand out.'
    ],
    alternate: ['I like giving the animals time to settle into their own routines.', 'I wonder which little habits I have missed so far.', 'Have you noticed how often they change places?', 'Yes, I enjoy seeing where they decide to go next.'],
    openings: {curious: 'I always notice something new when I watch the animals.', reserved: 'I could watch the animals here for a while.'}
  },
  photography: {
    themes: ['aviary', 'water', 'night'],
    lines: [
      'I wonder how the light will look here in a photograph.',
      'I like waiting for the shadows to move a little.',
      'Do you prefer a wide view or a close detail?',
      'A close detail usually reminds me most clearly of the visit.'
    ],
    alternate: ['I like finding a good angle before taking a picture.', 'I usually take a moment to see what is in the background.', 'Do you keep many pictures from a visit?', 'Only a few favorites. They bring the whole day back.'],
    openings: {curious: 'I keep noticing how the light changes the view here.', cheerful: 'This would be a lovely place to take a picture.'}
  },
  music: {
    themes: [],
    lines: [
      'I always enjoy finding out what music people like.',
      'I tend to listen for the rhythm before anything else.',
      'Does a melody stay with you after you leave?',
      'Sometimes for the rest of the day, especially if I can hum along.'
    ],
    alternate: ['A good tune can change the feel of a whole afternoon.', 'I know what you mean. I remember the places where I first heard songs.', 'Is it the words or the melody you remember?', 'Usually the melody first, then a line of the words comes back.'],
    openings: {cheerful: 'I love hearing a tune I can hum along with.', thoughtful: 'I sometimes remember a place by the music I heard there.'}
  },
  games: {
    themes: [],
    lines: [
      'Do you like a game where you can try again and improve your score?',
      'I do, as long as everyone gets a fair turn.',
      'Would you rather play for points or just for fun?',
      'A little friendly competition makes the next round interesting.'
    ],
    alternate: ['I like games where you can get better with practice.', 'A close game is especially fun when everyone understands the rules.', 'Would you play another round after a close finish?', 'Probably. I like seeing what I could do differently.'],
    openings: {cheerful: 'I love a game where everyone gets a turn.', curious: 'I like seeing how much practice changes a game.'}
  },
  refreshments: {
    themes: [],
    lines: [
      'A little break and something to drink sounds good right now.',
      'A stop along the way can make a long walk feel shorter.',
      'Do you like a quick snack or a longer sit down?',
      'I like enough time to enjoy what I picked.'
    ],
    alternate: ['I like finding a good place to sit during a long walk.', 'A drink and a few minutes off my feet sound nice.', 'Do you prefer a break early in the visit or later?', 'Somewhere in the middle, when there is still plenty to see.'],
    openings: {reserved: 'I would enjoy a quiet break and a drink.', cheerful: 'A snack break always makes a walk more fun.'}
  },
  exploring: {
    themes: ['cave', 'night'],
    lines: [
      'I like taking the scenic path when I have time.',
      'The quieter paths can have the most interesting details.',
      'Do you plan your route or see where the path goes?',
      'I usually leave room for a surprise along the way.'
    ],
    alternate: ['I like coming across a view I did not expect.', 'That is why I enjoy slowing down along the path.', 'Do you usually take the same route back?', 'Sometimes I try a different public path if I have time.'],
    openings: {curious: 'I wonder what we might see farther along the path.', thoughtful: 'I like leaving a little time to explore without a plan.'}
  }
});
const VOICES = {
  cheerful: [65, 42, 62, 65, 66, 58],
  curious: [76, 67, 48, 58, 43, 79],
  reserved: [61, 66, 42, 34, 46, 69],
  thoughtful: [67, 55, 68, 43, 54, 72]
};
const TOPIC_IDS = Object.keys(TOPICS);
export const NPC_SOCIAL_TOPICS = Object.freeze([...TOPIC_IDS]);
const SHARED_ACTIVITIES = new Set(['leisure.wildlife-watching', 'leisure.refreshment', 'leisure.garden-rest']);
const ACTIVITY_TOPICS = Object.freeze({
  'minigame.bowling': 'games',
  'minigame.mini-golf': 'games',
  'leisure.wildlife-watching': 'wildlife',
  'leisure.garden-rest': 'exploring',
  'leisure.refreshment': 'refreshments'
});
function hash(text) {
  let n = 2166136261;
  for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 16777619);
  return n >>> 0;
}
function validId(id) { return typeof id === 'string' && ID.test(id); }
function pairKey(a, b) {
  if (!validId(a) || !validId(b) || a === b) throw new TypeError('Two distinct NPC identities are required');
  return [a, b].sort().join('|');
}
function bounded(value, min, max) { return Math.max(min, Math.min(max, Math.round(value))); }

/** Stable interests can be overridden by an actor's authored topic preferences. */
export function createNpcSocialProfile({id, personality, role, interests = [], activityInterests = {}} = {}) {
  if (!validId(id)) throw new TypeError('A stable NPC identity is required');
  const base = VOICES[personality] || VOICES.thoughtful;
  const weights = Object.fromEntries(TOPIC_IDS.map((topic, i) => {
    let weight = base[i] + (hash(`${id}|${topic}`) % 25) - 12;
    if ((role === 'Keeper' && topic === 'wildlife') || (role === 'Musician' && topic === 'music')) weight += 22;
    if (Array.isArray(interests) && interests.includes(topic)) weight += 20;
    const related = Object.entries(ACTIVITY_TOPICS).filter(([, value]) => value === topic)
      .map(([activity]) => activityInterests[activity])
      .filter(value => value && Number.isFinite(value.weekday) && Number.isFinite(value.weekend));
    if (related.length) {
      const average = related.reduce((sum, value) => sum + (value.weekday + value.weekend) / 2, 0) / related.length;
      weight += bounded((average - 20) / 2, -8, 15);
    }
    return [topic, bounded(weight, 0, 100)];
  }));
  return Object.freeze({id, interests: Object.freeze(weights), sociability: 35 + hash(`${id}|sociability`) % 56, competitiveness: 20 + hash(`${id}|competition`) % 71});
}

/** Store only observed conversations, keeping the graph and recent topics bounded. */
export function createNpcSocialRelations() {
  const pairs = new Map();
  function get(a, b) { return pairs.get(pairKey(a, b)) || null; }
  function record({a, b, topic, minute, firstProfile, secondProfile, important = false} = {}) {
    const key = pairKey(a, b);
    if (!Object.hasOwn(TOPICS, topic) || !Number.isFinite(minute) || minute < 0) throw new TypeError('A valid conversation topic and time are required');
    const previous = pairs.get(key);
    const shared = Math.min(firstProfile?.interests?.[topic] ?? 50, secondProfile?.interests?.[topic] ?? 50);
    const competitive = topic === 'games' && Math.min(firstProfile?.competitiveness ?? 0, secondProfile?.competitiveness ?? 0) >= 70;
    const [first, second] = [a, b].sort();
    const next = Object.freeze({first, second, important: !!important || !!previous?.important, conversations: Math.min(1000000, (previous?.conversations || 0) + 1),
      familiarity: bounded((previous?.familiarity || 0) + 10, 0, 100),
      affinity: bounded((previous?.affinity || 0) + (shared >= 60 ? 4 : 2), -100, 100),
      trust: bounded((previous?.trust || 0) + 2, 0, 100),
      rivalry: bounded((previous?.rivalry || 0) + (competitive ? 5 : 0), 0, 100),
      lastMinute: Math.floor(minute), recentTopics: Object.freeze([...(previous?.recentTopics || []), topic].slice(-MAX_TOPICS)),
      sharedCount: previous?.sharedCount || 0, lastSharedActivity: previous?.lastSharedActivity || null, giftCount: previous?.giftCount || 0, lastGiftItem: previous?.lastGiftItem || null});
    pairs.delete(key);
    pairs.set(key, next);
    while (pairs.size > MAX_PAIRS) {
      const oldest = pairs.keys().next().value;
      const disposable = [...pairs].find(([, row]) => !row.important && row.conversations < 3 && !row.sharedCount)?.[0];
      pairs.delete(disposable || oldest);
    }
    return next;
  }
  function recordGift({a, b, itemId, minute} = {}) {
    const key=pairKey(a,b),previous=pairs.get(key);
    if(!previous||typeof itemId!=='string'||!/^(?:item|keepsake)\.[a-z0-9][a-z0-9._:-]{0,122}$/.test(itemId)||!Number.isFinite(minute)||minute<0)return null;
    const next=Object.freeze({...previous,giftCount:Math.min(1000000,(previous.giftCount||0)+1),lastGiftItem:itemId,lastMinute:Math.floor(minute)});
    pairs.delete(key);pairs.set(key,next);return next;
  }
  function recordShared({a, b, activityId, minute} = {}) {
    const key = pairKey(a, b), previous = pairs.get(key);
    if (!previous || !SHARED_ACTIVITIES.has(activityId) || !Number.isFinite(minute) || minute < 0) return null;
    const next = Object.freeze({...previous, familiarity: bounded(previous.familiarity + 5, 0, 100),
      affinity: bounded(previous.affinity + 2, -100, 100), trust: bounded(previous.trust + 1, 0, 100),
      lastMinute: Math.floor(minute), sharedCount: Math.min(1000000, (previous.sharedCount || 0) + 1), lastSharedActivity: activityId});
    pairs.delete(key);
    pairs.set(key, next);
    return next;
  }
  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.pairs)) return false;
    const restored = new Map();
    for (const row of snapshot.pairs.slice(-MAX_PAIRS)) {
      if (!row || !validId(row.first) || !validId(row.second) || row.first === row.second || !Number.isFinite(row.lastMinute) || row.lastMinute < 0 || !Number.isInteger(row.conversations) || row.conversations < 1) continue;
      if (['familiarity', 'affinity', 'trust', 'rivalry'].some(field => !Number.isFinite(row[field]))) continue;
      const [first, second] = [row.first, row.second].sort();
      restored.set(pairKey(first, second), Object.freeze({first, second, important: row.important === true, conversations: Math.min(1000000, row.conversations),
        familiarity: bounded(row.familiarity, 0, 100), affinity: bounded(row.affinity, -100, 100), trust: bounded(row.trust, 0, 100), rivalry: bounded(row.rivalry, 0, 100),
        lastMinute: Math.floor(row.lastMinute), recentTopics: Object.freeze((Array.isArray(row.recentTopics) ? row.recentTopics : []).filter(t => Object.hasOwn(TOPICS, t)).slice(-MAX_TOPICS)),
        sharedCount: Number.isInteger(row.sharedCount) ? bounded(row.sharedCount, 0, 1000000) : 0,
        lastSharedActivity: SHARED_ACTIVITIES.has(row.lastSharedActivity) ? row.lastSharedActivity : null,
        giftCount: Number.isInteger(row.giftCount) ? bounded(row.giftCount, 0, 1000000) : 0,
        lastGiftItem: typeof row.lastGiftItem==='string' && /^(?:item|keepsake)\.[a-z0-9][a-z0-9._:-]{0,122}$/.test(row.lastGiftItem) ? row.lastGiftItem : null}));
    }
    pairs.clear();
    for (const [key, row] of restored) pairs.set(key, row);
    return true;
  }
  function prune(minute) {
    if (!Number.isFinite(minute) || minute < 0) return 0;
    let removed = 0;
    for (const [key, row] of pairs) {
      if (!row.important && row.conversations < 3 && !row.sharedCount && minute - row.lastMinute > 7 * 1440) {
        pairs.delete(key);
        removed++;
      }
    }
    return removed;
  }
  return Object.freeze({get, record, recordGift, recordShared, restore, prune,
    forActor: id => validId(id) ? [...pairs.values()].filter(row => row.first === id || row.second === id).sort((a, b) => b.lastMinute - a.lastMinute) : [],
    snapshot: () => ({schema: 1, pairs: [...pairs.values()]})});
}

/** Prefer shared interests and local context while avoiding recent topics. */
export function chooseNpcConversation({first, second, relationship = null, theme, day = 0} = {}) {
  if (!first || !second) throw new TypeError('Two NPC social profiles are required');
  const key = pairKey(first.id, second.id);
  const recent = relationship?.recentTopics || [];
  const scored = TOPIC_IDS.map(topic => {
    const shared = Math.min(first.interests[topic], second.interests[topic]);
    const local = TOPICS[topic].themes.includes(theme) ? 12 : 0;
    const repeat = recent.lastIndexOf(topic);
    const penalty = repeat < 0 ? 0 : 18 + repeat * 5;
    const variation = hash(`${key}|${day}|${relationship?.conversations || 0}|${topic}`) % 15;
    return {topic, score: shared + local + variation - penalty};
  }).sort((a, b) => b.score - a.score || a.topic.localeCompare(b.topic));
  return scored[0].topic;
}

/** Return a coherent exchange, with the opening shaped by voice and prior meetings. */
export function npcConversationLine({topic, turn, personality, relationship = null, variant = 0, daypart, placeName} = {}) {
  const definition = TOPICS[topic];
  if (!definition || !Number.isInteger(turn) || turn < 0 || turn > 3) throw new TypeError('A valid NPC conversation turn is required');
  const lines = variant % 2 ? definition.alternate : definition.lines;
  if (turn === 0) {
    let opening = variant % 2 ? lines[0] : definition.openings[personality] || lines[0];
    if (topic === 'photography' && !variant && ['morning', 'evening'].includes(daypart)) {
      opening = `I wonder how the ${daypart} light will look in a photograph.`;
    } else if (topic === 'exploring' && variant && typeof placeName === 'string' && placeName.length <= 80) {
      opening = `I like exploring ${placeName} when I have time.`;
    }
    if (!variant && relationship?.sharedCount > 0) {
      if (topic === 'wildlife' && relationship.lastSharedActivity === 'leisure.wildlife-watching') opening = 'I enjoyed watching the animals with you last time.';
      if (topic === 'photography' && relationship.lastSharedActivity === 'leisure.wildlife-watching') opening = 'I liked the view we found together last time.';
      if (topic === 'refreshments' && relationship.lastSharedActivity === 'leisure.refreshment') opening = 'That drink break we shared last time was nice.';
    }
    return relationship?.familiarity >= 20 ? `Good to see you again. ${opening}` : opening;
  }
  if (topic === 'games' && relationship?.rivalry >= 15 && turn >= 2) {
    return turn === 2 ? 'We both enjoy a close game, don’t we?' : 'We do. A friendly challenge makes it more fun.';
  }
  return lines[turn];
}
