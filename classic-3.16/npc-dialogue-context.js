const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;
const CONTEXT_KEYS = new Set([
  'activityId', 'activityState', 'actorId', 'channel', 'daypart', 'eventId', 'mood',
  'personality', 'regionId', 'role', 'settingId', 'venueId', 'affinityBand', 'questState', 'questType'
]);

function isRecord(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function validId(value) { return typeof value === 'string' && ID_PATTERN.test(value); }

function normalizeCandidate(candidate) {
  if (!isRecord(candidate) || !validId(candidate.id) || !Number.isInteger(candidate.lineIndex) || candidate.lineIndex < 0 || typeof candidate.text !== 'string' || !candidate.text.trim() || candidate.text.length > 500) {
    throw new TypeError('NPC dialogue candidate is invalid');
  }
  const when = candidate.when ?? {};
  if (!isRecord(when) || Object.keys(when).some(key => !CONTEXT_KEYS.has(key))) throw new TypeError('NPC dialogue context key is invalid');
  const constraints = {};
  for (const [key, value] of Object.entries(when)) {
    const values = Array.isArray(value) ? value : [value];
    if (!values.length || values.some(item => typeof item !== 'string' || !item || item.length > 120)) throw new TypeError('NPC dialogue context value is invalid');
    constraints[key] = values;
  }
  const priority = candidate.priority ?? 0;
  if (!Number.isFinite(priority) || Math.abs(priority) > 100) throw new TypeError('NPC dialogue priority is invalid');
  return { id: candidate.id, lineIndex: candidate.lineIndex, text: candidate.text.trim(), when: constraints, priority };
}

function stableHash(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
  return hash >>> 0;
}

/** Resolve one authored NPC line against live, shared-world context. */
export function resolveNpcDialogueLine({ actorId, lineIndex, candidates, context, fallback } = {}) {
  if (!validId(actorId) || !Number.isInteger(lineIndex) || lineIndex < 0 || !Array.isArray(candidates) || !isRecord(context) || typeof fallback !== 'string') {
    throw new TypeError('NPC dialogue resolution input is invalid');
  }
  if (candidates.length > 256) throw new TypeError('NPC dialogue candidate limit exceeded');
  const normalized = candidates.map(normalizeCandidate);
  if (new Set(normalized.map(line => line.id)).size !== normalized.length) throw new TypeError('NPC dialogue candidate IDs must be unique');
  const matches = normalized.filter(line => line.lineIndex === lineIndex && Object.entries(line.when).every(([key, values]) => values.includes(context[key])));
  if (!matches.length) return fallback;
  matches.sort((a, b) => b.priority - a.priority || Object.keys(b.when).length - Object.keys(a.when).length || stableHash(`${actorId}|${lineIndex}|${a.id}`) - stableHash(`${actorId}|${lineIndex}|${b.id}`));
  return matches[0].text;
}
