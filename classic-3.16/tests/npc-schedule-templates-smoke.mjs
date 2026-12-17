import assert from 'node:assert/strict';
import { createNpcScheduleRegistry } from '../npc-schedule.js';

const schedules = createNpcScheduleRegistry();
const template = schedules.registerTemplate({
  id: 'template.performer.weekly',
  roleIds: ['role.performer.live-music'],
  classification: 'regular',
  entries: [
    { id: 'stage.saturday', activityId: 'performance.live-music', days: [5], startMinute: 1200, durationMinutes: 180, commitment: 'hard', priority: 100 },
    { id: 'stage.sunday', activityId: 'performance.live-music', days: [6], startMinute: 600, durationMinutes: 150, commitment: 'hard', priority: 100 }
  ]
});
const first = { id: 'npc.performer.ada', scheduleRoleIds: ['role.performer.live-music'] };
const second = { id: 'npc.performer.ben', scheduleRoleIds: ['role.performer.live-music'] };
assert.deepEqual(schedules.getSchedule(first), template, 'many actors can reuse one role schedule template');
assert.equal(schedules.getSchedule(second), template);
assert.equal(schedules.count(), 0, 'template use does not materialize a hand-authored schedule per actor');
assert.equal(schedules.templateCount(), 1);
assert.deepEqual(schedules.templateSnapshot().templates, [template], 'shared templates have an exportable bounded snapshot');

const saturday = schedules.inspect(first, 5 * 1440 + 1200, { isRunnable: id => id === 'performance.live-music' });
assert.equal(saturday.status, 'active');
assert.equal(saturday.source, 'template');
assert.equal(saturday.templateId, 'template.performer.weekly');
assert.equal(saturday.current.entry.id, 'stage.saturday');
assert.equal(saturday.current.status, 'ready');
const secondSaturday = schedules.inspect(second, 5 * 1440 + 1200);
assert.equal(secondSaturday.current.id, `occurrence.${second.id}.stage.saturday.day.5`, 'generated occurrence IDs remain actor-specific');

schedules.registerSchedule(first.id, {
  classification: 'regular',
  entries: [{ id: 'ada.private-lesson', activityId: 'performance.live-music', days: [5], startMinute: 1100, durationMinutes: 30, commitment: 'hard' }]
});
assert.equal(schedules.getSchedule(first).entries[0].id, 'ada.private-lesson', 'explicit actor schedules override shared templates');
assert.equal(schedules.getSchedule(second), template, 'overrides remain isolated to one actor');

const coverage = schedules.auditCoverage([
  { ...first, classification: 'regular' },
  { ...second, classification: 'regular' },
  { id: 'npc.unknown', classification: null, scheduleRoleIds: [] }
]);
assert.deepEqual(coverage.counts, {
  total: 3,
  scheduled: 2,
  templateScheduled: 1,
  scheduleRequired: 0,
  classificationRequired: 1,
  rareEventLifecycleUnverified: 0
});
assert.equal(coverage.actors.find(actor => actor.actorId === second.id).source, 'template');
assert.equal(coverage.complete, false, 'template matching does not invent classifications for unknown NPCs');

assert.throws(() => schedules.registerTemplate({
  id: 'template.second', roleIds: ['role.performer.live-music'], classification: 'regular',
  entries: [{ id: 'one', activityId: 'performance.live-music', days: [1], startMinute: 600, durationMinutes: 30, commitment: 'flexible' }]
}), /already owns role/);
assert.throws(() => schedules.inspect({ id: first.id, scheduleRoleIds: ['Not A Stable Role'] }, 0), /stable lowercase ID/);
const replacement = schedules.replaceTemplate(template.id, {
  roleIds: ['role.performer.live-music'], classification: 'regular',
  entries: [{ id: 'stage.saturday-rehearsal', activityId: 'performance.live-music', days: [5], startMinute: 1080, durationMinutes: 60, commitment: 'flexible' }]
});
assert.equal(schedules.getSchedule(second), replacement, 'template edits flow to every matching actor without per-actor edits');
assert.equal(schedules.getSchedule(first).entries[0].id, 'ada.private-lesson', 'explicit actor schedules remain authoritative after template edits');
assert.equal(schedules.validate().templateCount, 1);
const secondTemplate = schedules.registerTemplate({
  id: 'template.visitor.weekly', roleIds: ['role.visitor'], classification: 'regular',
  entries: [{ id: 'visitor.weekend', activityId: 'leisure.wildlife-watching', days: [5, 6], startMinute: 600, durationMinutes: 30, commitment: 'flexible' }]
});
assert.throws(() => schedules.getSchedule({ ...second, scheduleRoleIds: ['role.performer.live-music', 'role.visitor'] }), /multiple schedule templates/);
assert.equal(schedules.getTemplate(secondTemplate.id), secondTemplate);
assert.equal(schedules.removeTemplate(secondTemplate.id), true);
assert.equal(schedules.removeTemplate(template.id), true);
assert.equal(schedules.getSchedule(second), null, 'removing a template exposes the actor as unscheduled without changing identity');
assert.equal(schedules.removeTemplate(template.id), false);

console.log('npc-schedule-templates-smoke: shared role schedules, live template edits, explicit overrides, actor-specific occurrences and honest coverage passed');
