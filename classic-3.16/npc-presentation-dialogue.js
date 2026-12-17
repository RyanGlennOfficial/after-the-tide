import { resolveNpcDialogueLine } from './npc-dialogue-context.js';

const voices = {
  cheerful: 'It’s lovely to share this animal’s story',
  curious: 'I’m always excited to explore this animal’s story',
  reserved: 'I appreciate you taking a moment to hear about this animal',
  thoughtful: 'I enjoy taking a thoughtful moment to share this animal’s story'
};
const times = { night: 'tonight', morning: 'this morning', afternoon: 'this afternoon', evening: 'this evening' };
const activityPhrases = { waiting: 'while we get ready', show: 'as we share the presentation', ended: 'as we wrap up' };

/** Contextual framing for an existing keeper presentation; authored facts stay separate. */
export function resolvePresentationFrame({ actorId, context, placeName } = {}) {
  if (typeof placeName !== 'string' || !placeName.trim() || !context || typeof context !== 'object') return '';
  const { channel, eventId, activityId, activityState, daypart, regionId, settingId, role, personality } = context;
  if (![actorId, channel, eventId, activityId, activityState, daypart, regionId, settingId, role, personality].every(value => typeof value === 'string' && value.length > 0)) return '';
  const candidates = Object.entries(voices).flatMap(([voice, opening]) => Object.entries(times).flatMap(([time, temporal]) => Object.entries(activityPhrases).map(([state, phrase]) => ({
    id: `presentation.${eventId}.${voice}.${time}.${state}`,
    lineIndex: 0,
    when: { channel, eventId, activityId, activityState: state, daypart: time, regionId, settingId, role, personality: voice },
    text: `${opening} ${phrase} here in ${placeName} ${temporal}.`
  }))));
  return resolveNpcDialogueLine({ actorId, lineIndex: 0, candidates, context, fallback: '' });
}
