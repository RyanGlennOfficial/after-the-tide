import assert from 'node:assert/strict';
import { createSharedInnMessage, normalizeSharedInnMessage } from '../shared-inn-vote.js';

const id = '123e4567-e89b-12d3-a456-426614174000';
const offer = createSharedInnMessage('offer', id, 900);
assert.deepEqual(offer, { type: 'inn', action: 'offer', id, total: 900 });
assert.equal(Object.isFrozen(offer), true);
assert.deepEqual(normalizeSharedInnMessage({ ...offer, ignored: 'field' }), offer);

for (const action of ['accept', 'cancel', 'busy']) {
  assert.deepEqual(createSharedInnMessage(action, id, 900).action, action);
}
for (const bad of [
  null,
  [],
  {},
  { type: 'chat', action: 'offer', id, total: 900 },
  { type: 'inn', action: 'unknown', id, total: 900 },
  { type: 'inn', action: 'offer', id: 'not-a-uuid', total: 900 },
  { type: 'inn', action: 'offer', id, total: -1 },
  { type: 'inn', action: 'offer', id, total: 1.5 },
  { type: 'inn', action: 'offer', id, total: Number.MAX_SAFE_INTEGER + 1 }
]) assert.equal(normalizeSharedInnMessage(bad), null);

console.log('shared-inn-vote-smoke: normalized four-action message contract passed');
