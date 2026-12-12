import assert from 'node:assert/strict';
import { selectRoutineEligibleVisitors } from '../npc-routine-enrollment.js';

const actors = [
  { id: 'npc.late-visitor', role: 'Visitor', route: [[1, 1]] },
  { id: 'npc.future-visitor', role: 'Visitor', route: [[2, 2]] },
  { id: 'npc.staff', role: 'Keeper', route: [[3, 3]] },
  { id: 'npc.job-visitor', role: 'Visitor', job: { id: 'quest.active' }, route: [[4, 4]] },
  { id: 'npc.seated-visitor', role: 'Visitor', seated: true, route: [[5, 5]] },
  { id: 'npc.existing-routine', role: 'Visitor', routine: { state: 'working' }, route: [[6, 6]] },
  { id: 'npc.no-route', role: 'Visitor', route: [] }
];
const registeredTargets = new Set();
const eligible = () => selectRoutineEligibleVisitors(actors, { hasTargets: actor => registeredTargets.has(actor.id) });

assert.deepEqual(eligible(), [], 'visitors wait safely until their district has a runnable target');
registeredTargets.add('npc.late-visitor');
assert.deepEqual(eligible().map(actor => actor.id), ['npc.late-visitor'], 'an already-present eligible visitor is discovered after a target is registered');
actors.push({ id: 'npc.created-later', role: 'Visitor', route: [[7, 7]] });
registeredTargets.add('npc.created-later');
assert.deepEqual(eligible().map(actor => actor.id), ['npc.late-visitor', 'npc.created-later'], 'new visitors join the same planner without per-actor authoring');
assert.equal(Object.isFrozen(eligible()), true);
assert.throws(() => selectRoutineEligibleVisitors(null, { hasTargets: () => true }), /array/);
assert.throws(() => selectRoutineEligibleVisitors(actors), /target check/);

console.log('npc-routine-enrollment-smoke: late targets, new actors, existing-work protection and safe eligibility passed');
