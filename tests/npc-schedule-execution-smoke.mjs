import assert from 'node:assert/strict';
import { resolveNpcScheduleWindow } from '../npc-schedule-execution.js';

const ready = resolveNpcScheduleWindow({ status: 'active', current: {
  status: 'ready', entry: { id: 'visitor.leisure', activityId: 'leisure.wildlife-watching', commitment: 'flexible' }, resolvedActivityId: 'leisure.wildlife-watching'
} });
assert.equal(ready.active, true);
assert.equal(ready.entryId, 'visitor.leisure');
assert.equal(ready.commitment, 'flexible');

const fallback = resolveNpcScheduleWindow({ status: 'active', current: {
  status: 'fallback-ready', reason: 'primary-closed', entry: { id: 'visitor.leisure', activityId: 'leisure.wildlife-watching', fallbackActivityId: 'leisure.refreshment', commitment: 'flexible' }, resolvedActivityId: 'leisure.refreshment'
} });
assert.equal(fallback.active, true);
assert.equal(fallback.status, 'fallback-ready');
assert.equal(fallback.activityId, 'leisure.refreshment');
assert.equal(resolveNpcScheduleWindow({ status: 'between-activities', current: null }).status, 'outside-window');
assert.equal(resolveNpcScheduleWindow({ status: 'unregistered' }).reason, 'no-schedule');
assert.deepEqual(resolveNpcScheduleWindow({ status: 'dormant-current', current: { status: 'dormant', reason: 'missing-handler', entry: { id: 'visitor.leisure' } } }), {
  active: false, status: 'blocked', reason: 'missing-handler', entryId: 'visitor.leisure'
});
assert.throws(() => resolveNpcScheduleWindow(null), /inspection/);
assert.throws(() => resolveNpcScheduleWindow({ status: 'active', current: { status: 'ready', entry: { id: 'bad id', activityId: 'leisure.x' } } }), /stable lowercase ID/);

console.log('npc-schedule-execution-smoke: active, fallback, blocked, unregistered and outside-window schedule intents passed');
