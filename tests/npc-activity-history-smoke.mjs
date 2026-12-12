import assert from 'node:assert/strict';
import { createNpcActivityHistory } from '../npc-activity-history.js';

const history = createNpcActivityHistory({ maxActors: 2, maxEventsPerActor: 2, maxEventsTotal: 3 });
const plan = history.record({ actorId: 'npc.ada', minute: 600, type: 'plan-selected', state: 'travel', activityId: 'leisure.wildlife-watching', venueId: 'venue.viewpoint' });
assert.equal(Object.isFrozen(plan), true);
history.record({ actorId: 'npc.ada', minute: 601, type: 'activity-started', state: 'working', activityId: 'leisure.wildlife-watching', venueId: 'venue.viewpoint' });
history.record({ actorId: 'npc.ben', minute: 602, type: 'route-failed', state: 'waiting', reason: 'no-route' });
history.record({ actorId: 'npc.ada', minute: 603, type: 'activity-completed', state: 'waiting', activityId: 'leisure.wildlife-watching', venueId: 'venue.viewpoint' });
assert.deepEqual(history.forActor('npc.ada').map(event => event.type), ['activity-started', 'activity-completed'], 'per-actor history stays within its ring bound');
assert.equal(history.count(), 3, 'global history stays within its total bound');
assert.equal(history.snapshot().actorCount, 2);
assert.equal(history.clearActor('npc.ben'), true);
assert.equal(history.forActor('npc.ben').length, 0);
assert.equal(history.clearActor('npc.ben'), false);
assert.throws(() => history.record({ actorId: 'npc.bad', minute: -1, type: 'failed' }), /minute/);
assert.throws(() => history.record({ actorId: 'bad id', minute: 0, type: 'failed' }), /stable lowercase ID/);
assert.throws(() => history.forActor('npc.ada', { limit: 99 }), /History limit/);
assert.deepEqual(history.forActor('npc.ada', { limit: 0 }), [], 'zero-event requests return an empty history');
const tight = createNpcActivityHistory({ maxActors: 1, maxEventsPerActor: 1, maxEventsTotal: 1 });
tight.record({ actorId: 'npc.one', minute: 0, type: 'started' });
tight.record({ actorId: 'npc.one', minute: 1, type: 'completed' });
assert.deepEqual(tight.forActor('npc.one').map(event => event.type), ['completed'], 'global eviction does not detach the active actor ring');
tight.record({ actorId: 'npc.two', minute: 2, type: 'started' });
assert.deepEqual(tight.forActor('npc.one'), [], 'actor-count bounds evict the oldest actor history');
assert.deepEqual(tight.forActor('npc.two').map(event => event.type), ['started']);

console.log('npc-activity-history-smoke: bounded per-actor/global history, immutable events, clear and validation passed');
