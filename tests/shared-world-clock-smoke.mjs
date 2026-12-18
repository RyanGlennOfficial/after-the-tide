import assert from 'node:assert/strict';
import { acceptSharedWorldClock } from '../shared-world-clock.js';

const first = acceptSharedWorldClock({ revision: 1, day: 2, minute: 480 });
assert.deepEqual(first, { revision: 1, day: 2, minute: 480, absoluteMinute: 3360 });
assert.equal(Object.isFrozen(first), true);
assert.deepEqual(acceptSharedWorldClock({ revision: 2, day: 2, minute: 480 }, { afterRevision: 1, afterAbsoluteMinute: 3360 })?.revision, 2, 'same-time state updates remain valid when their revision advances');
assert.equal(acceptSharedWorldClock({ revision: 1, day: 2, minute: 480 }, { afterRevision: 1 }), null, 'duplicate revisions are ignored');
assert.equal(acceptSharedWorldClock({ revision: 3, day: 1, minute: 1439 }, { afterRevision: 2, afterAbsoluteMinute: 3360 }), null, 'a stale clock cannot move a connected guest backward');
assert.equal(acceptSharedWorldClock({ revision: 3, day: 2, minute: 1440 }, { afterRevision: 2 }), null, 'minutes cannot cross the day boundary');
assert.equal(acceptSharedWorldClock({ revision: 3, day: -1, minute: 10 }, { afterRevision: 2 }), null, 'negative days are rejected');
assert.equal(acceptSharedWorldClock({ revision: 3, day: 0, minute: 10 }, { afterRevision: 0, afterAbsoluteMinute: -Infinity })?.absoluteMinute, 10, 'a new room can establish its own host clock');
console.log('shared-world-clock-smoke: 7 checks passed');
