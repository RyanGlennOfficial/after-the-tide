const ROLES = new Set(['host', 'guest']);
const STATES = new Set(['offline', 'starting', 'ready', 'dialing', 'connected', 'failed', 'closed']);

function frozen(state) { return Object.freeze({ ...state }); }

/** Small deterministic state machine for one PeerJS room attempt. */
export function createRoomConnectionState(role = 'offline') {
  if (role !== 'offline' && !ROLES.has(role)) throw new TypeError('Room role is invalid');
  return frozen({ role, state: 'offline', attempt: 0, error: null });
}

export function transitionRoomConnection(current, event) {
  if (!current || typeof current !== 'object' || !STATES.has(current.state) ||
      (current.role !== 'offline' && !ROLES.has(current.role)) || !Number.isInteger(current.attempt) || current.attempt < 0 ||
      !event || typeof event !== 'object' || typeof event.type !== 'string') return null;
  const type = event.type;
  if (type === 'start') {
    if (!['offline', 'failed', 'closed'].includes(current.state)) return null;
    const role = event.role ?? current.role;
    if (!ROLES.has(role)) return null;
    return frozen({ role, state: 'starting', attempt: current.attempt + 1, error: null });
  }
  if (type === 'peer-open') {
    if (current.state !== 'starting') return null;
    return frozen({ ...current, state: current.role === 'host' ? 'ready' : 'dialing' });
  }
  if (type === 'data-open') {
    if (!['ready', 'dialing'].includes(current.state)) return null;
    return frozen({ ...current, state: 'connected', error: null });
  }
  if (type === 'timeout') {
    if (!['starting', 'ready', 'dialing'].includes(current.state)) return null;
    return frozen({ ...current, state: 'failed', error: 'timeout' });
  }
  if (type === 'error') {
    if (current.state === 'offline' || current.state === 'closed') return null;
    const error = typeof event.error === 'string' && event.error.trim() ? event.error.trim().slice(0, 64) : 'connection';
    return frozen({ ...current, state: 'failed', error });
  }
  if (type === 'close') {
    if (current.state === 'offline') return null;
    return frozen({ ...current, state: 'closed' });
  }
  if (type === 'reset') return createRoomConnectionState();
  return null;
}
