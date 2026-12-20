import assert from 'node:assert/strict';
import { createActionRegistry } from '../action-registry.js';
import { createPhoneAppRegistry } from '../phone-apps.js';

const actions = createActionRegistry();
const calls = [];
actions.register({id:'ui.map.open', stateOwnership:'personal', execute:(_payload, context) => calls.push(context)});
const apps = createPhoneAppRegistry(actions);
const remove = apps.register({id:'map', label:'Map', mark:'MAP', actionId:'ui.map.open'});
assert.equal(apps.open('map', {actorId:'player.one', source:'desktop'}).ok, true);
assert.equal(calls[0].source, 'phone');
assert.equal(calls[0].actorId, 'player.one');
assert.equal(calls[0].stateOwnership, 'personal');
assert.equal(apps.open('unavailable').code, 'unknown-app');
assert.throws(() => apps.register({id:'map', label:'Map', mark:'M', actionId:'ui.map.open'}), /already registered/);
assert.throws(() => apps.register({id:'future', label:'Future', mark:'F', actionId:'ui.not-built'}), /unavailable/);
remove();
assert.equal(apps.list().length, 0);
console.log('Phone apps use registered actions, preserve player context, and reject unavailable apps.');
