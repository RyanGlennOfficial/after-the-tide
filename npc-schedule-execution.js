const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;

function stableId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value)) throw new TypeError(`${label} must be a stable lowercase ID`);
  return value;
}

/** Resolves an inspected weekly entry into an executable routine window. */
export function resolveNpcScheduleWindow(inspection) {
  if (!inspection || typeof inspection !== 'object' || Array.isArray(inspection)) throw new TypeError('A schedule inspection is required');
  if (inspection.status === 'unregistered') return Object.freeze({ active: false, status: 'unregistered', reason: 'no-schedule' });
  if (!['active', 'dormant-current'].includes(inspection.status) || !inspection.current) {
    return Object.freeze({ active: false, status: 'outside-window', reason: inspection.status || 'no-current-entry' });
  }
  const current = inspection.current;
  if (!current.entry || typeof current.entry !== 'object') throw new TypeError('An active schedule occurrence needs an entry');
  if (current.status === 'dormant') return Object.freeze({ active: false, status: 'blocked', reason: current.reason || 'activity-unavailable', entryId: current.entry.id || null });
  if (!['ready', 'fallback-ready'].includes(current.status)) {
    return Object.freeze({ active: false, status: 'blocked', reason: current.reason || 'activity-not-validated', entryId: current.entry.id || null });
  }
  const activityId = stableId(current.resolvedActivityId || current.entry.activityId, 'Resolved schedule activity ID');
  const entryId = stableId(current.entry.id, 'Schedule entry ID');
  return Object.freeze({
    active: true,
    status: current.status,
    reason: null,
    entryId,
    activityId,
    commitment: current.entry.commitment === 'hard' || current.entry.commitment === 'flexible' ? current.entry.commitment : null,
    priority: current.entry.priority,
    venueId: current.entry.venueId || null
  });
}

/** Bounded transition decisions for a regular staff member's local home return. */
export function resolveStaffHomeIntent({shiftActive,phase=null,atHome=false,retryReady=true}={}) {
  if(shiftActive)return phase?'resume-shift':'work';
  if(atHome)return phase==='resting'?'stay-home':'arrive-home';
  if(phase==='returning')return 'continue-return';
  if(phase==='blocked'&&!retryReady)return 'wait-retry';
  return 'route-home';
}
