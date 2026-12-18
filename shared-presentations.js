// The world revision and clock are checked before presentation rows reach this boundary.
// Use the local schedule for the host's day. Network rows never supply actors, labels or durations.
const states = new Set(['waiting','show','ended'])

export function readSharedPresentation(event, row, day) {
  if (!event || !row || typeof row !== 'object' || Array.isArray(row) ||
      typeof row.id !== 'string' || row.id !== event.id || !states.has(row.state) ||
      !Number.isSafeInteger(day) || day < 0 || !Number.isFinite(row.elapsed) || row.elapsed < 0) return null
  const slot = event.weeklySlots?.[day%7]
  const duration = slot?.duration ?? event.weeklyBase?.duration ?? event.duration
  if (!Number.isFinite(duration) || duration <= 0) return null
  const showing = row.state === 'show'
  const sameDay = event.calendarDay === day
  const wasShowing = event.state === 'show'
  const completed = row.state === 'ended' && sameDay && wasShowing
  return {
    day, state:row.state, elapsed:row.state==='waiting' ? 0 : Math.min(duration,row.elapsed),
    start:showing && (!wasShowing || !sameDay),
    finish:completed,
    interrupt:wasShowing && (!sameDay || row.state==='waiting')
  }
}

// The legacy event flag remains valid for quests and older saves. Day keys distinguish
// different programs at the same venue during a single week.
export function attendanceKey(event,day) {
  return event.id+'@day-'+day
}

export function attendedPrograms(events,ledger) {
  const entries=[]
  for(const event of events) {
    if(!ledger[event.id])continue
    if(!event.weeklySlots) {
      entries.push({name:event.name,minute:event.minute})
      continue
    }
    const prefix=event.id+'@day-'
    const days=new Set()
    for(const key of Object.keys(ledger)) {
      if(!key.startsWith(prefix)||!ledger[key])continue
      const suffix=key.slice(prefix.length)
      if(!/^\d+$/.test(suffix))continue
      const day=Number(suffix)
      if(Number.isSafeInteger(day))days.add(day%7)
    }
    const before=entries.length
    for(const [weekday,slot] of Object.entries(event.weeklySlots)) {
      if(days.has(Number(weekday)))entries.push({name:slot.name,minute:slot.minute})
    }
    // Old week-only records cannot tell us which slot was attended.
    if(entries.length===before)entries.push({name:event.venueName||'Live performance',minute:null})
  }
  return entries
}
