// Absolute park minutes, Monday = day zero. A choice always names a future instant.
export const WEEK=10080
export function nextWake(now,weekday,minute){
 if(!Number.isFinite(now)||now<0||!Number.isInteger(weekday)||weekday<0||weekday>6||!Number.isInteger(minute)||minute<0||minute>=1440)return null
 const candidate=Math.floor(now/WEEK)*WEEK+weekday*1440+minute
 return candidate>now?candidate:candidate+WEEK
}
export function plannedShows(now,events){
 const result=[]
 for(const e of events){
  if(e.kind!=='jazz'||!e.weeklySlots)continue
  for(const [day,slot] of Object.entries(e.weeklySlots)){
   const start=nextWake(now+15,Number(day),slot.minute)
   if(start!==null)result.push({title:slot.name,wake:start-15,start,event:e})
  }
 }
 return result.sort((a,b)=>a.wake-b.wake)
}
export function validWake(total,now){
 return Number.isSafeInteger(total)&&Number.isFinite(now)&&now>=0&&total>now&&total<=now+WEEK
}
export function durationText(now,total){
 const minutes=Math.ceil(total-now)
 return [[Math.floor(minutes/1440),'d'],[Math.floor(minutes/60)%24,'h'],[minutes%60,'m']].filter(([v])=>v).map(([v,k])=>v+k).join(' ')
}
export function voteMatches(vote,conn,msg,now,real){
 return !!vote&&vote.conn===conn&&conn?.open===true&&vote.id===msg?.id&&vote.total===msg.total&&real<vote.deadline&&validWake(msg.total,now)
}
export function runsToday(event,day){
 return event.weeklySlots?!!event.weeklySlots[day%7]:event.weekday===undefined||event.weekday===day%7
}
export function wildlifeCalls(now,events){
 const calls=[]
 for(const event of events){
  if(!(event.handler||event.kind==='exhibitTalk'||event.kind==='diver'))continue
  const today=Math.floor(now/1440)
  for(let day=today;day<=today+7;day++){
   if(!runsToday(event,day))continue
   const slot=event.weeklySlots?.[day%7]??event
   const start=day*1440+slot.minute
   if(!validWake(start-15,now))continue
   calls.push({event,title:slot.name,wake:start-15,start})
   break
  }
 }
 return calls.sort((a,b)=>a.wake-b.wake)
}
