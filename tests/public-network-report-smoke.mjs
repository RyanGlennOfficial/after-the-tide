import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import {
  comparePublicNetworkReports,
  createPublicNetworkReport,
  detectPublicNetworkBrowser,
  formatPublicNetworkReport,
  formatPublicNetworkComparison,
  parsePublicNetworkReport,
} from '../public-network-report.js';

assert.equal(detectPublicNetworkBrowser('Mozilla/5.0 Edg/143.0.0.0'), 'Edge 143.0');
assert.equal(detectPublicNetworkBrowser('Mozilla/5.0 Chrome/143.0.0.0 Safari/537.36'), 'Chrome 143.0');
assert.equal(detectPublicNetworkBrowser('Mozilla/5.0 Version/26.0 Safari/605.1.15'), 'Safari 26.0');

const passed = createPublicNetworkReport({
  role: 'guest',
  state: 'handshake-ok',
  attempt: 2,
  handshake: true,
  diagnosis: 'connected',
  startedAt: 1000,
  now: 2345,
  userAgent: 'Mozilla/5.0 Firefox/147.0',
  diagnostics: {
    peerOpen: true,
    dataOpen: true,
    rtcObserved: true,
    iceState: 'completed',
    rtcState: 'connected',
    signalingState: 'stable',
    gatheringState: 'complete',
  },
});
assert.equal(passed.result, 'pass');
assert.equal(passed.browser, 'Firefox 147.0');
assert.equal(passed.elapsedMs, 1345);
assert.equal(passed.dataChannel, 'open');
assert.equal(passed.networkContext, 'not-measured-by-browser');

const summary = formatPublicNetworkReport(passed);
assert.match(summary, /Result: pass/);
assert.match(summary, /Data channel: open/);
assert.match(summary, /Network context: not measured by browser/);
assert.doesNotMatch(summary, /room-code|peer-id|192\.0\.2\.1|secret-room/);
const parsed = parsePublicNetworkReport(summary);
assert.equal(parsed?.role, 'guest');
assert.equal(parsed?.dataChannel, 'open');
assert.equal(parsed?.networkContext, 'not-measured-by-browser');

const failed = createPublicNetworkReport({
  role: 'host',
  state: 'failed',
  diagnosis: 'negotiation-failed',
  handshake: false,
  diagnostics: { peerOpen: true, rtcObserved: true, iceState: 'failed', rtcState: 'failed' },
});
assert.equal(failed.result, 'fail');
assert.equal(failed.diagnosis, 'negotiation-failed');
assert.equal(formatPublicNetworkReport(failed).split('\n').length, 19);
const hostSummary = formatPublicNetworkReport(createPublicNetworkReport({
  role: 'host',
  state: 'handshake-ok',
  handshake: true,
  diagnosis: 'connected',
  userAgent: 'Mozilla/5.0 Chrome/143.0.0.0 Safari/537.36',
  diagnostics: { peerOpen: true, dataOpen: true, rtcObserved: true, iceState: 'connected', rtcState: 'connected', signalingState: 'stable', gatheringState: 'complete' },
}));
const comparison = comparePublicNetworkReports(hostSummary, summary);
assert.equal(comparison.passed, true);
assert.equal(comparison.networkClaim, 'not-proven');
assert.match(formatPublicNetworkComparison(comparison), /both sanitized reports passed/);
assert.match(formatPublicNetworkComparison(comparison), /separate networks and NAT\/TURN/);
assert.equal(comparePublicNetworkReports(hostSummary, 'not a report').valid, false);

const harness = readFileSync(new URL('../multiplayer-room-harness.html', import.meta.url), 'utf8');
assert.match(harness, /multiplayer room harness · 3\.16\.39/);
assert.match(harness, /id="copyReportBtn"/);
assert.match(harness, /id="compareReportsBtn"/);
assert.match(harness, /id="reportA"/);
assert.match(harness, /id="reportB"/);
assert.match(harness, /window\.ratlawPublicNetworkReport/);
assert.match(harness, /public-network-report\.js\?v=3\.16\.39/);
assert.match(harness, /formatPublicNetworkComparison/);
assert.match(harness, /omits peer IDs, room codes and network addresses/);
const inline = harness.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
assert.ok(inline, 'harness module exists');
const syntaxCheck = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: inline, encoding: 'utf8' });
assert.equal(syntaxCheck.status, 0, syntaxCheck.stderr);

console.log('public-network-report-smoke: bounded browser and transport summaries passed');
