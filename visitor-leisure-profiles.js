const INTEREST_IDS = Object.freeze([
  'minigame.bowling',
  'minigame.mini-golf',
  'leisure.wildlife-watching',
  'leisure.garden-rest',
  'leisure.refreshment'
]);

const PROFILE_WEIGHTS = Object.freeze({
  baseline: Object.freeze({ weekday: [30, 15, 40, 10, 5], weekend: [55, 5, 25, 5, 10] }),
  cheerful: Object.freeze({ weekday: [40, 25, 20, 5, 10], weekend: [55, 15, 15, 5, 10] }),
  curious: Object.freeze({ weekday: [20, 15, 50, 10, 5], weekend: [30, 10, 40, 10, 10] }),
  reserved: Object.freeze({ weekday: [10, 10, 45, 25, 10], weekend: [15, 5, 35, 25, 20] }),
  thoughtful: Object.freeze({ weekday: [15, 15, 40, 20, 10], weekend: [20, 10, 35, 20, 15] })
});

const PROFILE_CACHE = new Map();

/** Stable personality-based preference templates. Unsupported interests stay latent data. */
export function createVisitorLeisureProfile(personality = 'baseline') {
  const key = Object.hasOwn(PROFILE_WEIGHTS, personality) ? personality : 'baseline';
  if (PROFILE_CACHE.has(key)) return PROFILE_CACHE.get(key);
  const weights = PROFILE_WEIGHTS[key];
  const interests = Object.freeze(Object.fromEntries(INTEREST_IDS.map((activityId, index) => [
    activityId,
    Object.freeze({ weekday: weights.weekday[index], weekend: weights.weekend[index] })
  ])));
  const profile = Object.freeze({ id: `profile.visitor.${key}-leisure.v1`, interests });
  PROFILE_CACHE.set(key, profile);
  return profile;
}
