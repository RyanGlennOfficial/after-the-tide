import assert from 'node:assert/strict';
import {createNpcContactBook} from '../npc-communications.js';
import {createNpcMessageBook} from '../npc-messaging.js';

const contacts = createNpcContactBook({maxContacts: 3});
const maya = {actorId: 'npc.wildlands.maya.fern', displayName: 'Maya', role: 'Visitor', homeRegionId: 'wildlands', addedAtMinute: 100, preferredChannel: 'text'};
const eli = {actorId: 'npc.aviary.eli.sage', displayName: 'Eli', role: 'Visitor', homeRegionId: 'great-aviary', addedAtMinute: 110, preferredChannel: 'pager'};
contacts.add(maya);
contacts.add(eli);

const messages = createNpcMessageBook({contacts, maxThreads: 2, maxMessagesPerThread: 2});
assert.equal(messages.receiveNpc({actorId: 'npc.ocean.nora.tide', body: 'Hello', absoluteMinute: 120}).reason, 'no-contact');
const first = messages.receiveNpc({actorId: maya.actorId, body: 'The garden is peaceful today.', absoluteMinute: 1325});
assert.equal(first.ok, true);
assert.equal(first.notification, 'enabled');
assert.equal(messages.get(maya.actorId).unreadCount, 1);
assert.equal(messages.markRead(maya.actorId, first.message.id, 1330).ok, true);
assert.equal(messages.get(maya.actorId).unreadCount, 0);

contacts.setPreferences(maya.actorId, {muted: true});
const muted = messages.receiveNpc({actorId: maya.actorId, body: 'A quiet follow-up.', absoluteMinute: 1340});
assert.equal(muted.notification, 'muted');
contacts.setPreferences(maya.actorId, {muted: false, notifications: false});
const off = messages.receiveNpc({actorId: maya.actorId, body: 'Notifications are optional.', absoluteMinute: 1350});
assert.equal(off.ok, true);
assert.equal(off.notification, 'notifications-off');
messages.setQuietHours({enabled: true, startMinute: 1320, endMinute: 480});
const quiet = messages.receiveNpc({actorId: eli.actorId, body: 'This can wait until morning.', absoluteMinute: 1410});
assert.equal(quiet.notification, 'quiet-hours');
assert.equal(messages.sendPlayer({actorId: eli.actorId, body: 'I will visit later.', absoluteMinute: 1420, channel: 'pager'}).replyState, 'not-scheduled');
assert.equal(messages.list().length, 2);
assert.equal(messages.get(eli.actorId).messages.at(-1).sender, 'player');

contacts.setPreferences(maya.actorId, {blocked: true});
assert.equal(messages.receiveNpc({actorId: maya.actorId, body: 'Blocked should not arrive.', absoluteMinute: 1500}).reason, 'blocked');
assert.equal(messages.sendPlayer({actorId: maya.actorId, body: 'Blocked should not send.', absoluteMinute: 1501}).reason, 'blocked');

const snapshot = messages.snapshot();
const restored = createNpcMessageBook({contacts, maxThreads: 2, maxMessagesPerThread: 2});
assert.equal(restored.restore(snapshot), true);
assert.equal(restored.get(eli.actorId).messages.length, 2);
assert.equal(restored.snapshot().quietHours.enabled, true);
assert.equal(restored.restore({schema: 1, quietHours: {}, threads: [{id: 'thread.aviary.eli.sage', actorId: 'npc.aviary.eli.sage', messages: [{id: 'message.1', threadId: 'thread.aviary.eli.sage', actorId: 'npc.aviary.eli.sage', sender: 'npc', body: 'valid', channel: 'pager', createdAtMinute: 1, delivery: 'delivered', readAtMinute: null}, {id: 'message.2', threadId: 'thread.aviary.eli.sage', actorId: 'npc.aviary.eli.sage', sender: 'npc', body: ''}]}]}), true);
assert.equal(restored.list().length, 1);
assert.equal(restored.get(eli.actorId).messages.length, 1);
assert.throws(() => messages.receiveNpc({actorId: eli.actorId, body: 'x', absoluteMinute: 1, channel: 'fax'}), /Unsupported message channel/);
assert.throws(() => createNpcMessageBook({contacts, maxThreads: 0}), /maxThreads/);

console.log('NPC messaging contract keeps personal threads bounded, privacy-aware, quiet-hour aware, and reply-honest.');
