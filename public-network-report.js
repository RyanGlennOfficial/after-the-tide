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

const REPORT_CONTEXT = 'not measured by browser; do not infer separate networks or NAT/TURN success from this report alone.';
const RESULT_VALUES = new Set(['not-run', 'pass', 'fail']);

function reportFields(text) {
  const fields = new Map();
  if (typeof text !== 'string') return fields;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line === 'Ratlaw public-network harness report') continue;
    const separator = line.indexOf(':');
    if (separator <= 0) continue;
    fields.set(line.slice(0, separator), line.slice(separator + 1).trim());
  }
  return fields;
}

/** Parse only the allowlisted lines emitted by formatPublicNetworkReport. */
export function parsePublicNetworkReport(text) {
  const fields = reportFields(text);
  const required = ['Format', 'Generated', 'Browser', 'Role', 'Result', 'State', 'Handshake', 'Peer service', 'Data channel', 'RTC observed', 'ICE', 'RTC', 'Signaling', 'Gathering', 'Network context'];
  if (required.some(key => !fields.has(key)) || fields.get('Format') !== 'ratlaw-public-network-report/v1' || fields.get('Network context') !== REPORT_CONTEXT) return null;
  const generated = new Date(fields.get('Generated'));
  const role = safeEnum(fields.get('Role'), ROLES, '');
  const result = safeEnum(fields.get('Result'), RESULT_VALUES, '');
  const state = safeEnum(fields.get('State'), STATES, '');
  const handshake = fields.get('Handshake');
  const peerService = fields.get('Peer service');
  const dataChannel = fields.get('Data channel');
  const rtcObserved = fields.get('RTC observed');
  const elapsed = fields.get('Elapsed')?.match(/^(\d+) ms$/);
  const attempt = Number(fields.get('Attempt'));
  if (Number.isNaN(generated.valueOf()) || !role || !result || !state || !RESULT_VALUES.has(result) || !['passed', 'not-passed'].includes(handshake) || !['open', 'not-open'].includes(peerService) || !['open', 'not-open'].includes(dataChannel) || !['yes', 'no'].includes(rtcObserved) || !elapsed || !Number.isInteger(attempt) || attempt < 0) return null;
  return Object.freeze({
    format: 'ratlaw-public-network-report/v1',
    generatedAt: generated.toISOString(),
    browser: safeBrowserLabel(fields.get('Browser')),
    role,
    result,
    state,
    diagnosis: safeEnum(fields.get('Diagnosis') || '', DIAGNOSES, ''),
    attempt: safeInteger(attempt, 99),
    elapsedMs: safeInteger(Number(elapsed[1])),
    handshake,
    peerService,
    dataChannel,
    rtcObserved: rtcObserved === 'yes',
    iceState: safeEnum(fields.get('ICE'), ICE_STATES, 'unobserved'),
    rtcState: safeEnum(fields.get('RTC'), RTC_STATES, 'unobserved'),
    signalingState: safeEnum(fields.get('Signaling'), SIGNALING_STATES, 'unobserved'),
    gatheringState: safeEnum(fields.get('Gathering'), GATHERING_STATES, 'unobserved'),
    networkContext: 'not-measured-by-browser',
  });
}

export function comparePublicNetworkReports(first, second) {
  const left = typeof first === 'string' ? parsePublicNetworkReport(first) : first;
  const right = typeof second === 'string' ? parsePublicNetworkReport(second) : second;
  if (!left || !right) return Object.freeze({valid: false, passed: false, checks: [], networkClaim: 'not-proven'});
  const roles = new Set([left.role, right.role]);
  const checks = [
    {id: 'roles', label: 'One host and one guest report are present', passed: roles.size === 2 && roles.has('host') && roles.has('guest')},
    {id: 'results', label: 'Both attempts report pass', passed: left.result === 'pass' && right.result === 'pass'},
    {id: 'handshake', label: 'Both two-way handshakes passed', passed: left.handshake === 'passed' && right.handshake === 'passed'},
    {id: 'channels', label: 'Both data channels opened', passed: left.dataChannel === 'open' && right.dataChannel === 'open'},
    {id: 'rtc', label: 'Both clients observed an RTC connection state', passed: left.rtcObserved && right.rtcObserved},
  ].map(check => Object.freeze(check));
  return Object.freeze({
    valid: true,
    passed: checks.every(check => check.passed),
    checks,
    browsers: Object.freeze([left.browser, right.browser]),
    networkClaim: 'not-proven',
  });
}

export function formatPublicNetworkComparison(comparison) {
  if (!comparison?.valid) return 'Paste two complete sanitized reports before comparing them.';
  const lines = [
    'Ratlaw public-network report comparison',
    `Transport result: ${comparison.passed ? 'both sanitized reports passed the required checks.' : 'manual review needed.'}`,
  ];
  for (const check of comparison.checks || []) lines.push(`${check.passed ? 'PASS' : 'FAIL'} · ${check.label}`);
  lines.push(`Browsers: ${(comparison.browsers || []).map(safeBrowserLabel).join(' / ')}`);
  lines.push('Network claim: not established; separate networks and NAT/TURN still require the physical-device test.');
  return lines.join('\n');
}
