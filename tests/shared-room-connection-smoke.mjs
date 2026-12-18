import assert from 'node:assert/strict';
import { createRoomConnectionState, transitionRoomConnection } from '../shared-room-connection.js';

let host = createRoomConnectionState();
host = transitionRoomConnection(host, { type: 'start', role: 'host' });
assert.deepEqual(host, { role: 'host', state: 'starting', attempt: 1, error: null });
host = transitionRoomConnection(host, { type: 'peer-open' });
assert.equal(host.state, 'ready');
host = transitionRoomConnection(host, { type: 'data-open' });
assert.equal(host.state, 'connected');
assert.equal(transitionRoomConnection(host, { type: 'timeout' }), null, 'a connected room cannot time out');

let guest = createRoomConnectionState();
guest = transitionRoomConnection(guest, { type: 'start', role: 'guest' });
guest = transitionRoomConnection(guest, { type: 'peer-open' });
assert.equal(guest.state, 'dialing');
guest = transitionRoomConnection(guest, { type: 'timeout' });
assert.deepEqual(guest, { role: 'guest', state: 'failed', attempt: 1, error: 'timeout' });
guest = transitionRoomConnection(guest, { type: 'start' });
assert.equal(guest.attempt, 2, 'a failed room can be retried');
assert.equal(guest.state, 'starting');
guest = transitionRoomConnection(guest, { type: 'error', error: 'network-failure-with-extra-detail-that-is-trimmed-after-sixty-four-characters' });
assert.equal(guest.state, 'failed');
assert.ok(guest.error.length <= 64);
guest = transitionRoomConnection(guest, { type: 'reset' });
assert.deepEqual(guest, { role: 'offline', state: 'offline', attempt: 0, error: null });

assert.equal(transitionRoomConnection({ role: 'host', state: 'ready', attempt: 0, error: null }, { type: 'data-open' }).state, 'connected');
assert.equal(transitionRoomConnection({ role: 'host', state: 'offline', attempt: 0, error: null }, { type: 'peer-open' }), null);
assert.throws(() => createRoomConnectionState('spectator'), /role is invalid/);
console.log('shared-room-connection-smoke: host/guest lifecycle, timeout and retry contract passed');
