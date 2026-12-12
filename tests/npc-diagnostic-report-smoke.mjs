import assert from 'node:assert/strict';
import { buildNpcDiagnosticRecord } from '../npc-diagnostic-report.js';

const report = buildNpcDiagnosticRecord({
  build: '3.15.58', capturedMinute: 5000,
  actor: { identityId: 'npc.ada', name: 'Ada', role: 'Visitor', personality: 'curious', relationship: { affinity: 99 }, privateNote: 'not exported' },
  location: { homeRegionId: 'wildlands', currentRegionId: 'great-aviary', presence: 'observed', position: { x: 1, y: 0, z: 2 } },
  routine: { state: 'travel', task: 'camera', target: { activityId: 'leisure.wildlife-watching', venueId: 'venue.viewpoint' }, plannedWindowId: 'window.4', planningFailureCount: 1, reservationId: 'reservation.1' },
  activityProfile: { id: 'profile.visitor.curiosity', interests: { 'leisure.wildlife-watching': { weekday: 40, weekend: 55 } } },
  schedule: { status: 'active', classification: 'regular', source: 'template', templateId: 'template.visitor', current: { id: 'occurrence.current', entry: { id: 'visit', activityId: 'leisure.wildlife-watching', commitment: 'flexible' }, day: 2, startMinute: 4900, endMinute: 5100, status: 'ready' }, next: null, today: [], week: [] },
  reservation: { id: 'reservation.1', venueId: 'venue.viewpoint', state: 'reserved', startMinute: 5005, endMinute: 5015 },
  history: [{ id: 'routine-event.1', minute: 4999, type: 'route-started', state: 'travel', activityId: 'leisure.wildlife-watching', venueId: 'venue.viewpoint', reason: null }]
});

assert.equal(report.actor.id, 'npc.ada');
assert.equal(report.location.currentRegionId, 'great-aviary');
assert.equal(report.routine.venueId, 'venue.viewpoint');
assert.equal(report.schedule.current.entryId, 'visit');
assert.equal(report.history[0].type, 'route-started');
assert.equal('relationship' in report.actor, false, 'player-specific relationship data is deliberately excluded');
assert.equal('privateNote' in report.actor, false);
assert.equal(JSON.parse(JSON.stringify(report)).schema, 1, 'reports are JSON serializable');
assert.equal(Object.isFrozen(report), true);
assert.throws(() => buildNpcDiagnosticRecord({ build: 'latest', capturedMinute: 0, actor: { identityId: 'npc.ada' } }), /build version/);
assert.throws(() => buildNpcDiagnosticRecord({ build: '3.15.58', capturedMinute: 0, actor: { identityId: 'bad id' } }), /stable lowercase ID/);
assert.throws(() => buildNpcDiagnosticRecord({ build: '3.15.58', capturedMinute: -1, actor: { identityId: 'npc.ada' } }), /Captured park minute/);

console.log('npc-diagnostic-report-smoke: bounded structured output, privacy exclusions and JSON serialization passed');
