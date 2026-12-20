const BROWSERS = [
  ['Edge', /Edg(?:A|iOS)?\/(\d+(?:\.\d+)?)/i],
  ['Samsung Internet', /SamsungBrowser\/(\d+(?:\.\d+)?)/i],
  ['Chrome', /(?:Chrome|CriOS)\/(\d+(?:\.\d+)?)/i],
  ['Firefox', /(?:Firefox|FxiOS)\/(\d+(?:\.\d+)?)/i],
  ['Safari', /Version\/(\d+(?:\.\d+)?).*Safari\//i],
];

const ROLES = new Set(['offline', 'host', 'guest']);
const STATES = new Set(['offline', 'starting', 'ready', 'dialing', 'connected', 'handshake-ok', 'failed']);
const DIAGNOSES = new Set([
  '',
  'offline',
  'connected',
  'dialing',
  'room-full',
  'handshake-timeout',
  'room-service-timeout',
  'negotiation-failed',
  'negotiating',
  'data-channel-timeout',
  'ice-negotiation-not-started',
]);
const ICE_STATES = new Set(['', 'new', 'checking', 'connected', 'completed', 'disconnected', 'failed', 'closed', 'unknown']);
const RTC_STATES = new Set(['', 'new', 'connecting', 'connected', 'disconnected', 'failed', 'closed', 'unknown']);
const SIGNALING_STATES = new Set(['', 'stable', 'have-local-offer', 'have-remote-offer', 'have-local-pranswer', 'have-remote-pranswer', 'closed', 'unknown']);
const GATHERING_STATES = new Set(['', 'new', 'gathering', 'complete', 'unknown']);

function safeEnum(value, allowed, fallback) {
  const normalized = typeof value === 'string' ? value.trim().toLowerCase() : '';
  return allowed.has(normalized) ? normalized : fallback;
}

function safeInteger(value, maximum = 900000) {
  return Number.isFinite(value) && value >= 0 ? Math.min(Math.floor(value), maximum) : 0;
}

function safeIso(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? new Date(0).toISOString() : date.toISOString();
}

function safeBrowserLabel(value) {
  const label = typeof value === 'string' ? value.trim() : '';
  return /^[A-Za-z]+(?: [A-Za-z]+)? \d+(?:\.\d+){0,3}$/.test(label) ? label : 'Unknown browser';
}

export function detectPublicNetworkBrowser(userAgent = globalThis.navigator?.userAgent || '') {
  const text = typeof userAgent === 'string' ? userAgent : '';
  for (const [name, pattern] of BROWSERS) {
    const match = text.match(pattern);
    if (match) return `${name} ${match[1]}`;
  }
  return 'Unknown browser';
}

/** Return only bounded, non-identifying evidence suitable for manual public-network testing. */
export function createPublicNetworkReport({
  role = 'offline',
  state = 'offline',
  attempt = 0,
  handshake = false,
  diagnostics = null,
  diagnosis = '',
  startedAt = 0,
  now = Date.now(),
  userAgent = globalThis.navigator?.userAgent || '',
} = {}) {
  const safeStateValue = safeEnum(state, STATES, 'offline');
  const result = handshake === true ? 'pass' : safeStateValue === 'failed' ? 'fail' : 'not-run';
  const elapsed = startedAt > 0 && Number.isFinite(now) ? safeInteger(now - startedAt) : 0;
  const source = diagnostics && typeof diagnostics === 'object' ? diagnostics : {};
  return Object.freeze({
    format: 'ratlaw-public-network-report/v1',
    generatedAt: safeIso(now),
    browser: detectPublicNetworkBrowser(userAgent),
    role: safeEnum(role, ROLES, 'offline'),
    result,
    state: safeStateValue,
    diagnosis: safeEnum(diagnosis, DIAGNOSES, ''),
    attempt: safeInteger(attempt, 99),
    elapsedMs: elapsed,
    handshake: handshake === true ? 'passed' : 'not-passed',
    peerService: source.peerOpen === true ? 'open' : 'not-open',
    dataChannel: source.dataOpen === true ? 'open' : 'not-open',
    rtcObserved: source.rtcObserved === true,
    iceState: safeEnum(source.iceState, ICE_STATES, 'unobserved'),
    rtcState: safeEnum(source.rtcState, RTC_STATES, 'unobserved'),
    signalingState: safeEnum(source.signalingState, SIGNALING_STATES, 'unobserved'),
    gatheringState: safeEnum(source.gatheringState, GATHERING_STATES, 'unobserved'),
    networkContext: 'not-measured-by-browser',
  });
}

export function formatPublicNetworkReport(report) {
  const source = report && typeof report === 'object' ? report : createPublicNetworkReport();
  const lines = [
    'Ratlaw public-network harness report',
    'Format: ratlaw-public-network-report/v1',
    `Generated: ${safeIso(source.generatedAt)}`,
    `Browser: ${safeBrowserLabel(source.browser)}`,
    `Role: ${safeEnum(source.role, ROLES, 'offline')}`,
    `Result: ${safeEnum(source.result, new Set(['not-run', 'pass', 'fail']), 'not-run')}`,
    `State: ${safeEnum(source.state, STATES, 'offline')}`,
    `Diagnosis: ${safeEnum(source.diagnosis, DIAGNOSES, '') || 'none'}`,
    `Attempt: ${safeInteger(source.attempt, 99)}`,
    `Elapsed: ${safeInteger(source.elapsedMs)} ms`,
    `Handshake: ${source.handshake === 'passed' ? 'passed' : 'not-passed'}`,
    `Peer service: ${source.peerService === 'open' ? 'open' : 'not-open'}`,
    `Data channel: ${source.dataChannel === 'open' ? 'open' : 'not-open'}`,
    `RTC observed: ${source.rtcObserved === true ? 'yes' : 'no'}`,
    `ICE: ${safeEnum(source.iceState, ICE_STATES, 'unobserved')}`,
    `RTC: ${safeEnum(source.rtcState, RTC_STATES, 'unobserved')}`,
    `Signaling: ${safeEnum(source.signalingState, SIGNALING_STATES, 'unobserved')}`,
    `Gathering: ${safeEnum(source.gatheringState, GATHERING_STATES, 'unobserved')}`,
    'Network context: not measured by browser; do not infer separate networks or NAT/TURN success from this report alone.',
  ];
  return lines.join('\n');
}
