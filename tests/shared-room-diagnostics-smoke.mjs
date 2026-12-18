import {
  classifyRoomTransport,
  createRoomTransportDiagnostics,
  roomTransportFailureMessage,
  updateRoomTransportDiagnostics,
} from '../shared-room-diagnostics.js';

let state = createRoomTransportDiagnostics();
state = updateRoomTransportDiagnostics(state, { type: 'peer-open' });
state = updateRoomTransportDiagnostics(state, {
  type: 'rtc-state',
  iceState: 'new',
  rtcState: 'new',
  signalingState: 'stable',
  gatheringState: 'new',
});
state = updateRoomTransportDiagnostics(state, { type: 'timeout', elapsedMs: 12000 });
if (classifyRoomTransport(state) !== 'ice-negotiation-not-started') throw new Error('new/new timeout classification failed');
if (!roomTransportFailureMessage(state).includes('ICE negotiation did not begin')) throw new Error('diagnostic message failed');

let unobserved = createRoomTransportDiagnostics();
unobserved = updateRoomTransportDiagnostics(unobserved, { type: 'peer-open' });
unobserved = updateRoomTransportDiagnostics(unobserved, { type: 'timeout', elapsedMs: 12000 });
if (classifyRoomTransport(unobserved) !== 'data-channel-timeout') throw new Error('unobserved timeout was overclassified');

state = updateRoomTransportDiagnostics(state, { type: 'rtc-state', iceState: 'checking', rtcState: 'connecting', signalingState: 'have-local-offer', gatheringState: 'gathering' });
if (classifyRoomTransport(state) !== 'negotiating') throw new Error('negotiating classification failed');

state = updateRoomTransportDiagnostics(state, { type: 'data-open' });
if (classifyRoomTransport(state) !== 'connected') throw new Error('connected classification failed');

const malformed = updateRoomTransportDiagnostics(state, { type: 'rtc-state', iceState: 'bogus', rtcState: 'bogus', signalingState: 'bogus', gatheringState: 'bogus' });
if (!malformed || malformed.iceState !== 'unknown' || malformed.rtcState !== 'unknown') throw new Error('bounded state normalization failed');
if (updateRoomTransportDiagnostics(state, { type: 'unknown' }) !== null) throw new Error('unknown event was accepted');

console.log('shared-room-diagnostics-smoke: timeout classification, bounded RTC normalization and connected transition passed');
