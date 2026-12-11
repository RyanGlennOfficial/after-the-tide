export const GAME_MINUTES_PER_REAL_SECOND = 0.2;
export const MAX_ACTIVE_FRAME_SECONDS = 0.25;
export const CLOCK_HUD_INTERVAL_MINUTES = 15;

/** Advance continuous simulated time from active frame time; retain the existing long-frame cap. */
export function advanceCalendarMinute(minute, realSeconds) {
  if (!Number.isFinite(minute) || minute < 0) throw new TypeError('Calendar minute must be finite and nonnegative');
  if (!Number.isFinite(realSeconds) || realSeconds <= 0) return minute;
  return minute + Math.min(MAX_ACTIVE_FRAME_SECONDS, realSeconds) * GAME_MINUTES_PER_REAL_SECOND;
}

/** Floor a continuous calendar minute for display only; never use this value for event logic. */
export function floorClockDisplayMinute(minute) {
  if (!Number.isFinite(minute) || minute < 0 || minute >= 1440) throw new TypeError('HUD minute must be within the current day');
  return Math.floor(minute / CLOCK_HUD_INTERVAL_MINUTES) * CLOCK_HUD_INTERVAL_MINUTES;
}
