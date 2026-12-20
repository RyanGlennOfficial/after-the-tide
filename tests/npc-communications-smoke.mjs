import assert from 'node:assert/strict';
import {createNpcContactBook} from '../npc-communications.js';

const book = createNpcContactBook({maxContacts: 2});
const maya = {
  actorId: 'npc.wildlands.maya.fern',
  displayName: 'Maya',
  role: 'Visitor',
  homeRegionId: 'wildlands',
  addedAtMinute: 120,
  preferredChannel: 'text'
};
assert.deepEqual(book.add(maya).contact, {
  ...maya,
  lastInteractionMinute: 120,
  notifications: true,
  muted: false,
  blocked: false
});
assert.equal(book.add(maya).reason, 'already-added');
assert.equal(book.updateInteraction(maya.actorId, 180).contact.lastInteractionMinute, 180);
assert.equal(book.setPreferences(maya.actorId, {muted: true, notifications: false}).contact.muted, true);
assert.equal(book.get(maya.actorId).notifications, false);

assert.equal(book.add({
  actorId: 'npc.aviary.eli.sage', displayName: 'Eli', role: 'Visitor', homeRegionId: 'great-aviary', addedAtMinute: 90
}).ok, true);
assert.equal(book.add({
  actorId: 'npc.ocean.nora.tide', displayName: 'Nora', role: 'Visitor', homeRegionId: 'world-ocean', addedAtMinute: 200
}).reason, 'contact-limit');

const snapshot = book.snapshot();
const restored = createNpcContactBook();
assert.equal(restored.restore(snapshot), true);
assert.equal(restored.list().length, 2);
assert.equal(restored.get(maya.actorId).muted, true);
assert.equal(restored.remove(maya.actorId), true);
assert.equal(restored.get(maya.actorId), null);
assert.equal(restored.restore({schema: 1, contacts: [{actorId: 'bad', displayName: 'Bad'}]}), true);
assert.equal(restored.list().length, 0);
assert.throws(() => book.add({...maya, actorId: 'not-an-npc'}), /stable NPC identity/);
assert.throws(() => book.setPreferences('npc.aviary.eli.sage', {muted: 'yes'}), /must be boolean/);

console.log('NPC contact book keeps opt-in contacts, personal preferences, bounded saves, and malformed-record recovery safe.');

