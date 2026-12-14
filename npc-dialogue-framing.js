const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const DAYPARTS = new Set(['morning', 'afternoon', 'evening', 'night']);
const PERSONALITIES = new Set(['cheerful', 'curious', 'reserved', 'thoughtful']);
const ACTIVITY_STATES = new Set(['idle', 'waiting', 'waiting-slot', 'travel', 'working', 'observing', 'presenting', 'socializing']);

function validText(value, label, maximum = 120) {
  if (typeof value !== 'string' || !value.trim() || value.length > maximum) throw new TypeError(`${label} must be a non-empty bounded string`);
  return value.trim();
}

/** Add a reusable, voice-sensitive live-world frame while preserving the authored utterance verbatim. */
export function frameNpcDialogueLine({ actorId, lineIndex, daypart, personality, activityState, placeName, activityName, authoredLine } = {}) {
  if (typeof actorId !== 'string' || !ID_PATTERN.test(actorId) || !Number.isInteger(lineIndex) || lineIndex < 0 || lineIndex > 32) throw new TypeError('NPC dialogue framing needs a stable actor and line index');
  if (!DAYPARTS.has(daypart) || !PERSONALITIES.has(personality) || !ACTIVITY_STATES.has(activityState)) throw new TypeError('NPC dialogue framing context is invalid');
  const place = validText(placeName, 'Dialogue place');
  const activity = validText(activityName, 'Dialogue activity');
  if (typeof authoredLine !== 'string' || !authoredLine.trim() || authoredLine.length > 500) throw new TypeError('Authored dialogue must be a non-empty bounded string');
  const original = authoredLine;
  const cadence = lineIndex % 2;
  const lead = {
    cheerful: cadence ? `I’m having a lovely ${daypart} while ${activity} in ${place}.` : `It’s a lovely ${daypart} to spend ${activity} in ${place}.`,
    curious: cadence ? `While ${activity} in ${place} this ${daypart}, I keep finding new details.` : `I wonder what I’ll notice while ${activity} in ${place} this ${daypart}.`,
    reserved: cadence ? `I’m ${activity} in ${place} this ${daypart}; it’s a peaceful place to pause.` : `It’s quiet here in ${place} this ${daypart}; I’m ${activity}.`,
    thoughtful: cadence ? `Spending this ${daypart} ${activity} in ${place} gives me time to take it all in.` : `I’m taking the ${daypart} slowly while ${activity} in ${place}.`
  }[personality];
  return `${lead} ${original}`;
}
