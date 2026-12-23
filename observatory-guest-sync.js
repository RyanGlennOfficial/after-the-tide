// Visual-only snapshot of the host's staged Observatory visitors.
// No target IDs, progress, journal, rewards, or private NPC quest state travels.
const ID = /^npc\.[a-z0-9._:-]{1,156}$/;
const STATES = new Set(['arriving','waiting','returning']);
export function createObservatoryGuestSnapshot(actors, revision) {
  if (!Number.isSafeInteger(revision) || revision < 1 || !Array.isArray(actors) || actors.length > 12) throw new TypeError('Invalid Observatory snapshot');
  const keys = new Set();
  const visitors = actors.map(a => {
    if (!a || typeof a.actorId !== 'string' || !ID.test(a.actorId) || keys.has(a.actorId) ||
        a.zone !== 4 || !STATES.has(a.state) || ![a.x,a.z,a.yaw].every(Number.isFinite) ||
        Math.abs(a.x) > 30 || a.z < 791 || a.z > 855 || Math.abs(a.yaw) > Math.PI + 0.0001) throw new TypeError('Invalid Observatory visitor');
    keys.add(a.actorId);
    return Object.freeze({actorId:a.actorId,zone:4,state:a.state,x:a.x,z:a.z,yaw:a.yaw});
  });
  return Object.freeze({schema:1,revision,visitors:Object.freeze(visitors)});
}
export function readObservatoryGuestSnapshot(value, worldRevision, afterRevision=0) {
  if (!value || value.schema!==1 || value.revision!==worldRevision || value.revision<=afterRevision) return null;
  try { return createObservatoryGuestSnapshot(value.visitors,value.revision); } catch { return null; }
}
