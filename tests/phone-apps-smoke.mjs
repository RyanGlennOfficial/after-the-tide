import assert from 'node:assert/strict';
import { createActionRegistry } from '../action-registry.js';
import { createPhoneAppRegistry,phoneGridFocusIndex } from '../phone-apps.js';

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

const move=(index,key,count=11,columns=3)=>phoneGridFocusIndex(index,count,columns,key);
assert.equal(move(0,'arrowdown'),3);assert.equal(move(3,'arrowright'),4);assert.equal(move(4,'arrowup'),1);assert.equal(move(2,'arrowright'),2);assert.equal(move(3,'arrowleft'),3);assert.equal(move(8,'arrowdown'),10);assert.equal(move(10,'arrowdown'),10);assert.equal(move(10,'home'),0);assert.equal(move(0,'end'),10);assert.equal(move(-1,'arrowup'),10);assert.equal(move(-1,'arrowdown'),0);assert.equal(move(1,'s',4,2),3);assert.equal(move(0,'a',1,1),0);assert.equal(move(0,'arrowdown',0),-1);
console.log('Phone home focus honors rendered columns, row boundaries, short final row and Home/End.');
