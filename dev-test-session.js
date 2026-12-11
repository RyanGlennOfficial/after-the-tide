/** Ephemeral local developer session. It never writes a test save or enables network mutation. */
import { SIMULATION_RATES } from './simulation-clock.js';

export function createDevTestSession() {
  let session = null;
  return Object.freeze({
    begin({ connected = false, normalSave = null, startedAt = Date.now() } = {}) {
      if (session) return { ok: false, reason: 'already-active' };
      if (connected) return { ok: false, reason: 'shared-room-active' };
      if (!Number.isFinite(startedAt)) return { ok: false, reason: 'invalid-start-time' };
      session = {
        startedAt,
        saveCheckpointPresent: typeof normalSave === 'string',
        saveCheckpoint: typeof normalSave === 'string' ? normalSave : null,
        storageMode: 'memory-only',
        clockFrozen: false,
        simulationRate: 1,
        followActorId: null,
        followView: 'third-person'
      };
      return { ok: true, state: this.getState() };
    },
    getState() {
      if (!session) return { active: false, storageMode: 'normal' };
      return {
        active: true,
        startedAt: session.startedAt,
        saveCheckpointPresent: session.saveCheckpointPresent,
        storageMode: session.storageMode,
        clockFrozen: session.clockFrozen,
        simulationRate: session.simulationRate,
        followActorId: session.followActorId,
        followView: session.followView
      };
    },
    normalSaveCheckpoint() { return session?.saveCheckpoint ?? null; },
    canWritePersistentData() { return !session; },
    canJoinSharedRoom() { return !session; },
    setClockFrozen(value) {
      if (!session) return false;
      session.clockFrozen = !!value;
      return true;
    },
    setSimulationRate(value) {
      if (!session || !SIMULATION_RATES.includes(value)) return false;
      session.simulationRate = value;
      return true;
    },
    setFollowActor(id) {
      if (!session || (id !== null && (typeof id !== 'string' || !id))) return false;
      session.followActorId = id;
      if (id === null) session.followView = 'third-person';
      return true;
    },
    setFollowView(view) {
      if (!session || !['first-person', 'third-person'].includes(view)) return false;
      session.followView = view;
      return true;
    },
    end() {
      if (!session) return { ended: false, reloadRequired: false };
      const result = { ended: true, reloadRequired: true, saveCheckpointPresent: session.saveCheckpointPresent };
      session = null;
      return result;
    }
  });
}
