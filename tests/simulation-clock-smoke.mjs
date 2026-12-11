import assert from 'node:assert/strict';
import {createSimulationClock, SIMULATION_RATES} from '../simulation-clock.js';

const clock=createSimulationClock();
assert.deepEqual([...SIMULATION_RATES],[0,.25,.5,1,2,5,10]);
assert.equal(clock.getRate(),1);
assert.equal(clock.advance(.05).steps.length,2);
assert.equal(clock.getState().totalSeconds,.05);
assert.equal(clock.setRate(3),false,'unsupported rates are rejected');
assert.equal(clock.setRate(10),true);
const fast=clock.advance(.05);
assert.equal(fast.steps.length,20,'10x uses bounded 25 ms simulation steps');
assert.ok(fast.steps.every(step=>step<=.025));
assert.equal(fast.droppedSeconds,0,'the maximum supported rate stays within the substep budget');
const beforePause=clock.getState().totalSeconds;
assert.equal(clock.setRate(0),true);
assert.deepEqual(clock.advance(.05).steps,[],'paused time does not advance by itself');
assert.equal(clock.getState().totalSeconds,beforePause);
assert.equal(clock.requestStep(),true);
assert.deepEqual(clock.advance(.05).steps,[.025],'one requested step advances exactly one bounded quantum');
assert.deepEqual(clock.advance(.05).steps,[],'a requested step is consumed once');
assert.equal(clock.requestStep(),true);
assert.equal(clock.setRate(1),true);
assert.deepEqual(clock.advance(.05).steps,[.025,.025],'resuming discards queued test steps');
assert.equal(clock.advance(5).steps.length,2,'long frame gaps are clamped rather than caught up');
assert.ok(clock.advance(5).droppedSeconds>0,'the clock reports time intentionally dropped after a long frame');

console.log('simulation-clock-smoke: selectable rates, pause, bounded substeps, single-step and long-frame clamp pass');
