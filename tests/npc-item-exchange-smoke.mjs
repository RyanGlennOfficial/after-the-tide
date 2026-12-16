import assert from 'node:assert/strict';
import {createNpcItemExchange} from '../npc-item-exchange.js';

const exchange = createNpcItemExchange();
const first = 'npc.wildlands.alice';
const second = 'npc.wildlands.bob';
assert.equal(exchange.register(first, {'keepsake.animal-postcard': 1, 'keepsake.cafe-token': 1}), true);
assert.equal(exchange.register(second, {'keepsake.park-sticker': 1}), true);
assert.equal(exchange.register(first, {'keepsake.music-pick': 1}), false, 'registration is idempotent');

assert.equal(exchange.plan({fromId: first, toId: second, topic: 'wildlife', minute: 20, relationship: {familiarity: 10, trust: 4}, generosity: 80}), null, 'casual pairs cannot transfer keepsakes');
const plan = exchange.plan({fromId: first, toId: second, topic: 'wildlife', minute: 20, relationship: {familiarity: 20, trust: 4}, generosity: 80});
assert.equal(plan.itemId, 'keepsake.animal-postcard');
assert.equal(exchange.commit(plan, {minute: 40}).ok, true);
assert.equal(exchange.commit(plan, {minute: 40}).duplicate, true, 'replay is idempotent');
assert.equal(exchange.list(first).some(row => row.itemId === plan.itemId), false);
assert.equal(exchange.list(second).find(row => row.itemId === plan.itemId)?.quantity, 1);
assert.equal(exchange.plan({fromId: first, toId: second, topic: 'wildlife', minute: 50, relationship: {familiarity: 20, trust: 4}, generosity: 80}), null, 'a transferred item is not duplicated');

const declined = exchange.plan({fromId: first, toId: second, topic: 'refreshments', minute: 60, relationship: {important: true}, generosity: 80});
assert.equal(declined.itemId, 'keepsake.cafe-token');
assert.deepEqual(exchange.commit(declined, {minute: 61, accepted: false}), {ok: false, reason: 'declined'});
assert.equal(exchange.list(first).find(row => row.itemId === 'keepsake.cafe-token')?.quantity, 1);

const snapshot = exchange.snapshot();
const restored = createNpcItemExchange();
assert.equal(restored.restore(snapshot), true);
assert.deepEqual(restored.list(second), exchange.list(second));
assert.equal(restored.snapshot().history.length, 1);
console.log('npc-item-exchange-smoke: bounded inventories, trust gate, atomic transfer, replay safety and restore passed');
