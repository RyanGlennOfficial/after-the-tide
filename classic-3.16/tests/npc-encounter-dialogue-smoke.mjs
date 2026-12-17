import assert from 'node:assert/strict';
import { resolveKeeperEncounterLine } from '../npc-encounter-dialogue.js';

const base = {
  actorId: 'npc.wildlands.keeper.finn',
  context: {
    channel: 'player-encounter', eventId: 'keeper-0',
    activityId: 'animal.ambassador.encounter', activityState: 'offering',
    daypart: 'morning', regionId: 'wildlands', settingId: 'zoo',
    role: 'Keeper', personality: 'cheerful'
  },
  phase: 'offering', animal: 'Rabbit', placeName: 'The Wildlands',
  fallback: 'Would you like to hold the rabbit? Stay beside me, and I will take them back when you are ready.'
};
const offer = resolveKeeperEncounterLine(base);
assert.match(offer, /lovely this morning/);
assert.match(offer, /The Wildlands/);
assert.match(offer, /Would you like to hold/);
const holding = resolveKeeperEncounterLine({ ...base, phase: 'holding', context: { ...base.context, activityState: 'holding' }, fallback: 'Thank you for being gentle. May I take them back?' });
assert.match(holding, /gentle/);
assert.match(holding, /May I take them back/);
const thoughtful = resolveKeeperEncounterLine({ ...base, context: { ...base.context, personality: 'thoughtful', daypart: 'evening', regionId: 'world-ocean', settingId: 'water' }, placeName: 'The World Ocean' });
assert.match(thoughtful, /nice pause/);
assert.match(thoughtful, /this evening/);
assert.match(thoughtful, /The World Ocean/);
assert.notEqual(offer, resolveKeeperEncounterLine({ ...base, context: { ...base.context, eventId: 'keeper-1' }, placeName: 'The Great Aviary' }), 'keeper encounter identity and setting are part of eligibility and authored framing');
assert.equal(resolveKeeperEncounterLine({ ...base, context: { ...base.context, personality: 'unknown' } }), base.fallback, 'unmatched context keeps the original line');
assert.equal(resolveKeeperEncounterLine({ ...base, phase: 'unknown' }), base.fallback, 'unknown encounter phase keeps the original line');
console.log('npc-encounter-dialogue-smoke: keeper voice, phase, time, district and fallback passed');
