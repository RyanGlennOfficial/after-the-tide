import assert from 'node:assert/strict';
import {createDevTestSession} from '../dev-test-session.js';

const session=createDevTestSession();
const save='normal-save-bytes';
assert.equal(session.canWritePersistentData(),true);
assert.equal(session.begin({connected:true,normalSave:save}).reason,'shared-room-active');
assert.equal(session.begin({connected:false,normalSave:save,startedAt:10}).ok,true);
assert.deepEqual(session.getState(),{active:true,startedAt:10,saveCheckpointPresent:true,storageMode:'memory-only',clockFrozen:false,simulationRate:1,followActorId:null,followView:'third-person'});
assert.equal(session.normalSaveCheckpoint(),save);
assert.equal(session.canWritePersistentData(),false);
assert.equal(session.canJoinSharedRoom(),false);
assert.equal(session.setClockFrozen(true),true);
assert.equal(session.getState().clockFrozen,true);
assert.equal(session.setSimulationRate(5),true);
assert.equal(session.getState().simulationRate,5);
assert.equal(session.setSimulationRate(3),false);
assert.equal(session.setSimulationRate(0),true);
assert.equal(session.getState().simulationRate,0);
assert.equal(session.setFollowActor('npc.wildlands.visitor.maya'),true);
assert.equal(session.getState().followActorId,'npc.wildlands.visitor.maya');
assert.equal(session.setFollowView('first-person'),true);
assert.equal(session.getState().followView,'first-person');
assert.equal(session.setFollowView('invalid'),false);
assert.equal(session.setFollowActor('npc.wildlands.visitor.jules'),true);
assert.equal(session.getState().followView,'first-person','cycling tracked actor preserves selected camera mode');
assert.equal(session.begin().reason,'already-active');
assert.deepEqual(session.end(),{ended:true,reloadRequired:true,saveCheckpointPresent:true});
assert.equal(session.canWritePersistentData(),true);
assert.deepEqual(session.getState(),{active:false,storageMode:'normal'});
assert.deepEqual(session.end(),{ended:false,reloadRequired:false});

const empty=createDevTestSession();
assert.equal(empty.setSimulationRate(2),false,'normal play cannot be changed through the dev session contract');
assert.equal(empty.begin({normalSave:null}).ok,true);
assert.equal(empty.getState().saveCheckpointPresent,false);
assert.equal(empty.normalSaveCheckpoint(),null);

console.log('dev-test-session-smoke: offline-only memory session blocks persistent writes and multiplayer, retains the normal-save checkpoint, and requires reload to restore it');
