import assert from 'node:assert/strict';
import {
  advanceCalendarMinute,
  CLOCK_HUD_INTERVAL_MINUTES,
  GAME_MINUTES_PER_REAL_SECOND,
  floorClockDisplayMinute
} from '../calendar-contract.js';

assert.equal(GAME_MINUTES_PER_REAL_SECOND, 0.2);
assert.equal(CLOCK_HUD_INTERVAL_MINUTES, 15);
assert.equal(advanceCalendarMinute(10, 0.25), 10.05);
assert.equal(advanceCalendarMinute(10, 0.5), 10.05, 'long frames retain the existing 0.25-second cap');
assert.equal(advanceCalendarMinute(10, 0.01), 10.002);
assert.equal(advanceCalendarMinute(10, -1), 10);
assert.equal(advanceCalendarMinute(10, Number.NaN), 10);
assert.equal(1440 / GAME_MINUTES_PER_REAL_SECOND / 60, 120, 'a full 24-hour game day takes 120 real minutes');
assert.equal(60 / GAME_MINUTES_PER_REAL_SECOND / 60, 5, 'one game hour takes five real minutes');
let accumulated = 0;
for (let i = 0; i < 28800; i++) accumulated = advanceCalendarMinute(accumulated, 0.25);
assert.ok(Math.abs(accumulated - 1440) < 1e-8, 'frame-by-frame advancement reaches one full game day');
assert.equal(floorClockDisplayMinute(0), 0);
assert.equal(floorClockDisplayMinute(14.999), 0);
assert.equal(floorClockDisplayMinute(15), 15);
assert.equal(floorClockDisplayMinute(29.999), 15);
assert.equal(floorClockDisplayMinute(1439.999), 1425);
assert.throws(() => floorClockDisplayMinute(1440), /within the current day/);
assert.throws(() => floorClockDisplayMinute(Number.NaN), /within the current day/);
console.log('calendar-contract-smoke: 16 checks passed');
