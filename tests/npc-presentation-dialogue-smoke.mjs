import assert from 'node:assert/strict';
import { resolvePresentationFrame } from '../npc-presentation-dialogue.js';

const base = {
  actorId: 'npc.wildlands.keeper.finn',
  context: {
    channel: 'scheduled-presentation', eventId: 'presentation-0',
    activityId: 'animal.education.presentation', activityState: 'show',
    daypart: 'morning', regionId: 'wildlands', settingId: 'zoo',
    role: 'Keeper', personality: 'curious'
  },
  placeName: 'The Wildlands'
};
const morning = resolvePresentationFrame(base);
assert.match(morning, /excited/);
assert.match(morning, /The Wildlands/);
assert.match(morning, /this morning/);
assert.equal(resolvePresentationFrame({ ...base, context: { ...base.context, personality: 'reserved' } }).includes('appreciate'), true, 'keeper personality changes the framing');
assert.match(resolvePresentationFrame({ ...base, context: { ...base.context, daypart: 'evening', activityState: 'waiting', eventId: 'presentation-1', regionId: 'great-aviary', settingId: 'aviary' }, placeName: 'The Great Aviary' }), /this evening/);
assert.notEqual(resolvePresentationFrame({ ...base, context: { ...base.context, activityState: 'waiting' } }), morning, 'live presentation state participates in eligibility');
assert.equal(resolvePresentationFrame({ ...base, context: { ...base.context, personality: 'unknown' } }), '', 'unsupported context retains the caller’s authored fallback');
assert.equal(resolvePresentationFrame({ ...base, context: { ...base.context, eventId: 'presentation-0' }, placeName: '' }), '');
console.log('npc-presentation-dialogue-smoke: keeper voice, event state, time, district and safe fallback passed');
