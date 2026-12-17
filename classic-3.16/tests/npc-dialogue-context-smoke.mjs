import assert from 'node:assert/strict';
import { resolveNpcDialogueLine } from '../npc-dialogue-context.js';

const candidates = [
  { id: 'wildlands.visitor.wildlife.morning', lineIndex: 0, when: { activityId: 'leisure.wildlife-watching', activityState: 'working', daypart: 'morning', regionId: 'wildlands', personality: 'curious' }, text: 'I keep noticing new things in the habitat this morning.' },
  { id: 'wildlands.visitor.refreshment.afternoon', lineIndex: 0, when: { activityId: 'leisure.refreshment', activityState: 'working', daypart: 'afternoon', regionId: 'wildlands' }, text: 'A quiet drink break feels just right this afternoon.' },
  { id: 'wildlands.visitor.travel', lineIndex: 0, when: { activityState: 'travel', regionId: 'wildlands' }, text: 'I am taking the path toward my next stop.' },
  { id: 'wildlands.visitor.generic', lineIndex: 0, when: { regionId: 'wildlands' }, text: 'I am glad to spend some time here.' }
];
const base = { actorId: 'npc.wildlands.visitor.maya', lineIndex: 0, candidates, fallback: 'I came here for a little quiet after work.' };

assert.equal(resolveNpcDialogueLine({ ...base, context: { activityId: 'leisure.wildlife-watching', activityState: 'working', daypart: 'morning', regionId: 'wildlands', personality: 'curious' } }), candidates[0].text);
assert.equal(resolveNpcDialogueLine({ ...base, context: { activityId: 'leisure.refreshment', activityState: 'working', daypart: 'afternoon', regionId: 'wildlands', personality: 'thoughtful' } }), candidates[1].text);
assert.equal(resolveNpcDialogueLine({ ...base, context: { activityId: 'leisure.wildlife-watching', activityState: 'travel', daypart: 'evening', regionId: 'wildlands', personality: 'reserved' } }), candidates[2].text);
assert.equal(resolveNpcDialogueLine({ ...base, context: { activityId: null, activityState: 'waiting', daypart: 'night', regionId: 'wildlands', personality: 'cheerful' } }), candidates[3].text);
assert.equal(resolveNpcDialogueLine({ ...base, context: { activityId: null, activityState: 'waiting', daypart: 'night', regionId: 'aviary' } }), base.fallback, 'unmatched context preserves the existing authored line');
assert.equal(resolveNpcDialogueLine({ ...base, context: { activityId: 'leisure.wildlife-watching', activityState: 'working', daypart: 'morning', regionId: 'wildlands', personality: 'curious' } }), resolveNpcDialogueLine({ ...base, context: { personality: 'curious', regionId: 'wildlands', daypart: 'morning', activityState: 'working', activityId: 'leisure.wildlife-watching' } }), 'selection is deterministic when context key order changes');
const ambientCandidates = [
  { id: 'ambient.snack.morning.cheerful', lineIndex: 0, when: { activityId: 'social.observed-snacking', activityState: 'observing', daypart: 'morning', regionId: ['wildlands', 'great-aviary'], settingId: ['zoo', 'aviary'], personality: 'cheerful', mood: 'concerned' }, text: 'A kind morning reminder, in a cheerful voice.' },
  { id: 'ambient.snack.evening.reserved', lineIndex: 0, when: { activityId: 'social.observed-snacking', activityState: 'observing', daypart: 'evening', regionId: 'wildlands', settingId: 'zoo', personality: 'reserved', mood: 'concerned' }, text: 'A quiet evening reminder.' }
];
const ambient = { actorId: 'npc.wildlands.visitor.maya', lineIndex: 0, candidates: ambientCandidates, fallback: 'Original ambient line.' };
assert.equal(resolveNpcDialogueLine({ ...ambient, context: { activityId: 'social.observed-snacking', activityState: 'observing', daypart: 'morning', regionId: 'great-aviary', settingId: 'aviary', personality: 'cheerful', mood: 'concerned' } }), ambientCandidates[0].text, 'ambient line matches its observed activity, voice, time and setting');
assert.equal(resolveNpcDialogueLine({ ...ambient, context: { activityId: 'social.observed-snacking', activityState: 'observing', daypart: 'evening', regionId: 'wildlands', settingId: 'zoo', personality: 'reserved', mood: 'concerned' } }), ambientCandidates[1].text);
assert.equal(resolveNpcDialogueLine({ ...ambient, context: { activityId: 'social.observed-snacking', activityState: 'observing', daypart: 'night', regionId: 'world-ocean', settingId: 'water', personality: 'reserved', mood: 'concerned' } }), ambient.fallback, 'ambient context safely retains the original line when no authored variant applies');
const questCandidates = [
  { id: 'quest.available.morning.curious', lineIndex: 0, when: { channel: 'player-quest', questState: 'available', questType: 'lost', activityState: 'travel', daypart: 'morning', regionId: 'wildlands', role: 'Visitor', personality: 'curious' }, text: 'Could I ask for your help this morning?' },
  { id: 'quest.ready.morning.curious', lineIndex: 0, when: { channel: 'player-quest', questState: 'ready', questType: 'lost', activityState: 'travel', daypart: 'morning', regionId: 'wildlands', role: 'Visitor', personality: 'curious' }, text: 'Welcome back; how did it go this morning?' }
];
const questBase = { actorId: 'npc.wildlands.visitor.maya', lineIndex: 0, candidates: questCandidates, fallback: 'Original objective text.' };
const questContext = { channel: 'player-quest', questType: 'lost', activityState: 'travel', daypart: 'morning', regionId: 'wildlands', role: 'Visitor', personality: 'curious' };
assert.equal(resolveNpcDialogueLine({ ...questBase, context: { ...questContext, questState: 'available' } }), questCandidates[0].text, 'quest introduction respects channel, phase, role, activity, time, setting and voice');
assert.equal(resolveNpcDialogueLine({ ...questBase, context: { ...questContext, questState: 'ready' } }), questCandidates[1].text, 'ready-to-return dialogue cannot select an available-request line');
assert.equal(resolveNpcDialogueLine({ ...questBase, context: { ...questContext, questState: 'active' } }), questBase.fallback, 'unmatched quest phase preserves the original text');
assert.throws(() => resolveNpcDialogueLine({ ...base, candidates: [...candidates, candidates[0]], context: { regionId: 'wildlands' } }), /unique/);
assert.throws(() => resolveNpcDialogueLine({ ...base, candidates: [{ ...candidates[0], when: { invented: 'value' } }], context: {} }), /context key/);

console.log('npc-dialogue-context-smoke: activity, personality, time, setting, fallback and deterministic selection passed');
