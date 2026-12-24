const ACTIVITY_BY_TASK = Object.freeze({
  drink: 'taking a drink break',
  rest: 'taking a quiet rest',
  camera: 'taking photos',
  inspect: 'watching a habitat',
  sweep: 'checking the paths and displays'
});

const ACTIVITY_BY_ROLE = Object.freeze({
  Keeper: 'checking on the animals',
  Groundskeeper: 'keeping the sanctuary ready',
  'Park guide': 'helping visitors find their way',
  'Entrance guide': 'helping visitors find their way',
  'Kiosk attendant': 'welcoming guests',
  Musician: 'getting ready to play'
});

function textOrEmpty(value, maximum = 120) {
  return typeof value === 'string' && value.trim() && value.length <= maximum ? value.trim() : '';
}

/** Describe what an NPC is doing without assuming a future venue or naming an undiscovered destination. */
export function describeNpcActivity({ activityId = '', activityState = 'idle', task = '', role = 'Visitor', venueName = '', serviceName = '', presentation = false, handler = false, hasRoute = false } = {}) {
  const venue = textOrEmpty(venueName);
  const service = textOrEmpty(serviceName);
  const normalizedRole = textOrEmpty(role, 60) || 'Visitor';
  const normalizedTask = textOrEmpty(task, 60).toLowerCase();

  if (activityState === 'socializing') return 'talking with another guest';
  if (activityState === 'presenting') return activityId === 'performance.live-music' ? 'playing a scheduled music set' : activityId === 'animal.education.presentation' ? 'leading an animal presentation' : 'taking part in a scheduled presentation';
  if (activityState === 'travel') return activityId === 'work.animal-care' ? 'checking on the animals around the sanctuary' : 'making my way between park activities';
  if (activityState === 'working') return ACTIVITY_BY_TASK[normalizedTask] || (venue ? `working at ${venue}` : 'working through my routine');
  if (service) return `helping visitors at ${service}`;
  if (presentation) return 'sharing animal facts';
  if (handler) return 'caring for an animal';
  if (normalizedRole === 'Keeper') return 'checking on the animals';
  if (normalizedRole === 'Groundskeeper') return 'keeping the sanctuary ready';
  if (activityState === 'waiting' || activityState === 'waiting-slot') return 'taking a short pause';
  if (hasRoute) return 'walking the sanctuary paths';
  if (ACTIVITY_BY_ROLE[normalizedRole]) return ACTIVITY_BY_ROLE[normalizedRole];
  if (normalizedRole === 'Visitor') return 'exploring the grounds';
  return 'spending time with the sanctuary team';
}
