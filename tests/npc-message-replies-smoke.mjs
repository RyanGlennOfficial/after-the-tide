import assert from 'node:assert/strict';
import {createNpcContactBook} from '../npc-communications.js';
import {createNpcMessageBook} from '../npc-messaging.js';
import {createNpcReplyService, npcHasHardCommitment} from '../npc-message-replies.js';
import {createNpcScheduleRegistry} from '../npc-schedule.js';

const actorId = 'npc.wildlands.maya.fern';
const contacts = createNpcContactBook();
contacts.add({actorId, displayName: 'Maya', role: 'Visitor', homeRegionId: 'wildlands', addedAtMinute: 100});
let messages = createNpcMessageBook({contacts});
messages.receiveNpc({actorId, body: 'Welcome!', absoluteMinute: 100});
let replies = createNpcReplyService({contacts, messages});
const schedules = createNpcScheduleRegistry();
schedules.registerSchedule(actorId, {classification: 'regular', entries: [
  {id: 'shift', activityId: 'work.shift', days: [0], startMinute: 110, durationMinutes: 30, commitment: 'hard', priority: 10},
  {id: 'leisure', activityId: 'leisure.walk', days: [0], startMinute: 100, durationMinutes: 90, commitment: 'flexible', priority: 90}
]});
const context = minute => ({present: true, affinityBand: 'close', activityState: 'idle', schedule: schedules.inspect(actorId, minute, {isRunnable: () => true})});

assert.equal(replies.requestCheckIn(actorId, 105).ok, true);
assert.equal(replies.requestCheckIn(actorId, 106).reason, 'pending');
assert.deepEqual(replies.process(109, () => context(109)), []);
const overlapping = context(110);
assert.equal(overlapping.schedule.current.entry.id, 'leisure', 'a flexible item can outrank a simultaneous hard commitment');
assert.equal(npcHasHardCommitment(overlapping.schedule, 110), true, 'the lower-priority hard commitment still blocks a reply');
assert.deepEqual(replies.process(110, () => overlapping), []);
assert.deepEqual(replies.process(139, () => context(139)), []);
assert.deepEqual(replies.process(140, () => ({...context(140), activityState: 'presenting'})), []);
assert.deepEqual(replies.process(140, () => null), []);

// A pending request survives a normal save and cannot send twice on replay.
const messageSave = messages.snapshot();
const replySave = replies.snapshot();
messages = createNpcMessageBook({contacts});
assert.equal(messages.restore(messageSave), true);
replies = createNpcReplyService({contacts, messages});
assert.equal(replies.restore(replySave), true);
assert.equal(replies.get(actorId).status, 'pending');
const delivered = replies.process(140, () => context(140));
assert.deepEqual(delivered, [{actorId, status: 'replied', notification: 'enabled'}]);
assert.match(messages.get(actorId).messages.at(-1).body, /good to hear from you/i);
assert.deepEqual(replies.process(140, () => context(140)), []);
assert.equal(replies.requestCheckIn(actorId, 194).reason, 'cooldown');
assert.equal(replies.requestCheckIn(actorId, 195).ok, true);
messages.setQuietHours({enabled: true});
assert.deepEqual(replies.process(1320, () => ({present: true, activityState: 'idle', affinityBand: 'strained', schedule: {week: []}})), [{actorId, status: 'replied', notification: 'quiet-hours'}]);
assert.match(messages.get(actorId).messages.at(-1).body, /day goes smoothly/);

assert.equal(replies.requestCheckIn(actorId, 1400).ok, true);
contacts.setPreferences(actorId, {blocked: true});
assert.deepEqual(replies.process(1405, () => context(1405)), [{actorId, status: 'cancelled'}]);
const blockedMessages = messages.snapshot();
const blockedReplies = replies.snapshot();
const restoredMessages = createNpcMessageBook({contacts});
assert.equal(restoredMessages.restore(blockedMessages), true);
assert.equal(restoredMessages.get(actorId).messages.length, messages.get(actorId).messages.length, 'blocking preserves prior history through reload');
const restoredReplies = createNpcReplyService({contacts, messages: restoredMessages});
assert.equal(restoredReplies.restore(blockedReplies), true);
contacts.setPreferences(actorId, {blocked: false});
assert.deepEqual(restoredReplies.process(1410, () => context(1410)), [], 'unblocking does not resurrect a cancelled request');
assert.equal(restoredReplies.requestCheckIn(actorId, 1500).ok, true);
assert.deepEqual(restoredReplies.process(4380, () => context(4380)), [{actorId, status: 'expired'}]);
assert.equal(restoredReplies.get(actorId).status, 'expired');

const malformed = {schema: 1, requests: [{actorId, messageId: 'message.fake', requestedAtMinute: 0, status: 'pending', completedAtMinute: null}]};
assert.equal(restoredReplies.restore(malformed), true);
assert.equal(restoredReplies.get(actorId), null);
assert.equal(npcHasHardCommitment({week: [{entry: {commitment: 'hard'}, status: 'dormant', startMinute: 100, endMinute: 200}]}, 120), false);
const legacyActorId = 'npc.aviary.eli.sage';
contacts.add({actorId: legacyActorId, displayName: 'Eli', role: 'Visitor', homeRegionId: 'aviary', addedAtMinute: 10});
assert.equal(restoredMessages.get(legacyActorId), null, 'older contacts can have no thread yet');
assert.equal(restoredReplies.requestCheckIn(legacyActorId, 4500).ok, true);
assert.equal(restoredMessages.get(legacyActorId).messages[0].sender, 'player', 'the first check-in creates a thread without inventing a welcome');
const reloadedMessages = createNpcMessageBook({contacts});
assert.equal(reloadedMessages.restore(restoredMessages.snapshot()), true);
const reloadedReplies = createNpcReplyService({contacts, messages: reloadedMessages});
assert.equal(reloadedReplies.restore(restoredReplies.snapshot()), true);
assert.equal(reloadedReplies.get(legacyActorId).status, 'pending');
console.log('Authored check-ins respect live schedules, availability, privacy, save recovery and expiry.');
