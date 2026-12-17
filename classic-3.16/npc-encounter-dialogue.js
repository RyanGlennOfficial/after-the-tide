import { resolveNpcDialogueLine } from './npc-dialogue-context.js';

const timeWords = { night: 'tonight', morning: 'this morning', afternoon: 'this afternoon', evening: 'this evening' };
const scripts = {
  offering: {
    cheerful: ({ animal, place, time }) => `It’s a lovely ${time} to spend with our ${animal} here in ${place}. Would you like to hold them? Stay beside me, and I’ll take them back when you’re ready.`,
    curious: ({ animal, place, time }) => `I’m glad you stopped by ${time}; our ${animal} has so much to notice here in ${place}. Would you like to hold them? I’ll stay right here and take them back when you’re ready.`,
    reserved: ({ animal, place, time }) => `Thanks for visiting ${time} here in ${place}. If you’d like, you can hold our ${animal}; stay beside me, and I’ll take them back when you’re ready.`,
    thoughtful: ({ animal, place, time }) => `A gentle visit with our ${animal} can be a nice pause ${time} here in ${place}. Would you like to hold them? I’ll take them back whenever you’re ready.`
  },
  holding: {
    cheerful: ({ animal, place, time }) => `You’re being so gentle with our ${animal}. I’m glad we could share a moment ${time} here in ${place}. May I take them back now?`,
    curious: ({ animal, place, time }) => `You’re handling our ${animal} so gently. Isn’t it interesting to spend time with them here in ${place} ${time}? May I take them back now?`,
    reserved: ({ animal, place, time }) => `Thank you for being gentle with our ${animal} here in ${place} ${time}. May I take them back now, please?`,
    thoughtful: ({ animal, place, time }) => `Thank you for giving our ${animal} a gentle moment here in ${place} ${time}. May I take them back when you’re ready?`
  }
};

/** Selects keeper-authored framing for the existing hold/return encounter. */
export function resolveKeeperEncounterLine({ actorId, context, phase, animal, placeName, fallback } = {}) {
  if (!scripts[phase] || typeof animal !== 'string' || !animal.trim() || typeof placeName !== 'string' || !placeName.trim() || typeof fallback !== 'string' || !context || typeof context !== 'object') return fallback || '';
  const { channel, eventId, activityId, activityState, daypart, regionId, settingId, role, personality } = context;
  if (![actorId, channel, eventId, activityId, activityState, daypart, regionId, settingId, role, personality].every(value => typeof value === 'string' && value.length > 0)) return fallback;
  const candidates = Object.entries(scripts[phase]).flatMap(([voice, script]) => Object.entries(timeWords).map(([time, temporal]) => ({
    id: `encounter.${eventId}.${phase}.${voice}.${time}`,
    lineIndex: 0,
    when: { channel, eventId, activityId, activityState, daypart: time, regionId, settingId, role, personality: voice },
    text: script({ animal: animal.toLowerCase(), place: placeName, time: temporal })
  })));
  return resolveNpcDialogueLine({ actorId, lineIndex: 0, candidates, context, fallback });
}
