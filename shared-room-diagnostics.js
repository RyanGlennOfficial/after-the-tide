const ICE_STATES = new Set(['new', 'checking', 'connected', 'completed', 'disconnected', 'failed', 'closed', 'unknown']);
const RTC_STATES = new Set(['new', 'connecting', 'connected', 'disconnected', 'failed', 'closed', 'unknown']);
const SIGNALING_STATES = new Set(['stable', 'have-local-offer', 'have-remote-offer', 'have-local-pranswer', 'have-remote-pranswer', 'closed', 'unknown']);
const GATHERING_STATES = new Set(['new', 'gathering', 'complete', 'unknown']);

function frozen(value) { return Object.freeze({ ...value }); }

function safeState(value, allowed) {
  const state = typeof value === 'string' ? value.trim().toLowerCase() : '';
  return allowed.has(state) ? state : state ? 'unknown' : '';
}

function safeElapsed(value) {
  return Number.isFinite(value) && value >= 0 ? Math.min(Math.floor(value), 900000) : 0;
}

/** Immutable, bounded evidence for a single private-room transport attempt. */
export function createRoomTransportDiagnostics() {
  return frozen({
    peerOpen: false,
    dataOpen: false,
    rtcObserved: false,
    iceState: '',
    rtcState: '',
    signalingState: '',
    gatheringState: '',
    elapsedMs: 0,
    timedOut: false,
    error: null,
  });
}

export function updateRoomTransportDiagnostics(current, event) {
  if (!current || typeof current !== 'object' || typeof event !== 'object' || !event) return null;
  if (typeof current.peerOpen !== 'boolean' || typeof current.dataOpen !== 'boolean' || typeof current.rtcObserved !== 'boolean' ||
      typeof current.timedOut !== 'boolean' || !Number.isFinite(current.elapsedMs) || current.elapsedMs < 0) return null;
  const next = { ...current };
  switch (event.type) {
    case 'peer-open':
      next.peerOpen = true;
      break;
    case 'data-open':
      next.dataOpen = true;
      next.timedOut = false;
      next.error = null;
      break;
    case 'rtc-state':
      next.rtcObserved = true;
      next.iceState = safeState(event.iceState, ICE_STATES);
      next.rtcState = safeState(event.rtcState, RTC_STATES);
      next.signalingState = safeState(event.signalingState, SIGNALING_STATES);
      next.gatheringState = safeState(event.gatheringState, GATHERING_STATES);
      break;
    case 'timeout':
      next.timedOut = true;
      next.elapsedMs = safeElapsed(event.elapsedMs);
      break;
    case 'error':
      next.error = typeof event.error === 'string' && event.error.trim() ? event.error.trim().slice(0, 64) : 'connection';
      break;
    case 'reset':
      return createRoomTransportDiagnostics();
    default:
      return null;
  }
  return frozen(next);
}

export function classifyRoomTransport(diagnostics) {
  if (!diagnostics || typeof diagnostics !== 'object') return 'invalid';
  if (diagnostics.dataOpen) return 'connected';
  if (diagnostics.timedOut && !diagnostics.peerOpen) return 'room-service-timeout';
  if (['failed', 'closed'].includes(diagnostics.rtcState) || ['failed', 'closed'].includes(diagnostics.iceState)) return 'negotiation-failed';
  if (diagnostics.rtcState === 'connected' || ['connected', 'completed'].includes(diagnostics.iceState)) {
    return diagnostics.timedOut ? 'data-channel-timeout' : 'negotiating';
  }
  if (diagnostics.timedOut && diagnostics.peerOpen && diagnostics.rtcObserved &&
      diagnostics.iceState === 'new' && diagnostics.rtcState === 'new' &&
      ['','stable'].includes(diagnostics.signalingState) && ['','new'].includes(diagnostics.gatheringState)) return 'ice-negotiation-not-started';
  if (diagnostics.rtcState === 'connecting' || diagnostics.iceState === 'checking' ||
      ['have-local-offer', 'have-remote-offer', 'have-local-pranswer', 'have-remote-pranswer'].includes(diagnostics.signalingState) ||
      ['gathering'].includes(diagnostics.gatheringState)) return 'negotiating';
  if (diagnostics.timedOut) return 'data-channel-timeout';
  if (diagnostics.peerOpen) return 'dialing';
  return 'offline';
}

export function roomTransportFailureMessage(diagnostics) {
  switch (classifyRoomTransport(diagnostics)) {
    case 'room-service-timeout':
      return 'The room service did not respond. Check your connection and retry.';
    case 'ice-negotiation-not-started':
      return 'WebRTC ICE negotiation did not begin in this client. Retry from a WebRTC-capable browser or device.';
    case 'negotiation-failed':
      return 'WebRTC negotiation failed after signaling. Check network policy or TURN access, then retry.';
    case 'negotiating':
      return 'PeerJS reached negotiation but the data channel did not finish opening. Retry from another client.';
    case 'data-channel-timeout':
      return 'The room service responded, but the data channel did not open. Check the room code and retry.';
    default:
      return 'Check the room code and retry.';
  }
}
