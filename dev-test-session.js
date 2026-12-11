/** Ephemeral local developer session. It never writes a test save or enables network mutation. */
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
        followActorId: null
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
        followActorId: session.followActorId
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
    setFollowActor(id) {
      if (!session || (id !== null && (typeof id !== 'string' || !id))) return false;
      session.followActorId = id;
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
