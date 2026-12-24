const MINUTES_PER_DAY = 1440;

function absoluteMinute(day, minute) {
  return day * MINUTES_PER_DAY + minute;
}

/** Accepts only newer, forward-valid host clock snapshots. */
export function acceptSharedWorldClock(snapshot, { afterRevision = 0, afterAbsoluteMinute = -Infinity } = {}) {
  if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) return null;
  if (!Number.isSafeInteger(snapshot.revision) || snapshot.revision <= afterRevision) return null;
  if (!Number.isSafeInteger(snapshot.day) || snapshot.day < 0) return null;
  if (!Number.isFinite(snapshot.minute) || snapshot.minute < 0 || snapshot.minute >= MINUTES_PER_DAY) return null;
  const total = absoluteMinute(snapshot.day, snapshot.minute);
  // A day can be a safe integer while day * 1440 is not. Accepting an
  // unrepresentable absolute minute would poison monotonic clock comparison
  // and prevent subsequent legitimate host snapshots from being accepted.
  if (!Number.isSafeInteger(snapshot.day * MINUTES_PER_DAY) || !Number.isSafeInteger(Math.floor(total))) return null;
  if (!Number.isFinite(afterAbsoluteMinute) && afterAbsoluteMinute !== -Infinity) return null;
  if (total < afterAbsoluteMinute) return null;
  return Object.freeze({
    revision: snapshot.revision,
    day: snapshot.day,
    minute: snapshot.minute,
    absoluteMinute: total
  });
}
