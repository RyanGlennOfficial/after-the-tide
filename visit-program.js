import {runsToday, durationText} from './inn-calendar.js?v=3.16.3'

// Read each day's slot without applying it to the running stage or its actors.
export function programForDay(events,day){
 const program=[]
 for(const event of events){
  if(event.secret||event.access==='secret'||event.public===false||!runsToday(event,day))continue
  const slot=event.weeklySlots?.[day%7]??event
  if(!Number.isInteger(slot.minute)||slot.minute<0||slot.minute>=1440)continue
  const start=day*1440+slot.minute
  program.push({event,title:slot.name,day,start,wake:start-15})
 }
 return program.sort((a,b)=>a.start-b.start||a.title.localeCompare(b.title))
}

export function resolveReminder(record,events,now){
 if(!record||typeof record.id!=='string'||!Number.isSafeInteger(record.start)||
    record.start<Math.floor(now)||record.start>now+10080)return null
 return programForDay(events,Math.floor(record.start/1440))
  .find(show=>show.event.id===record.id&&show.start===record.start)??null
}

export function showProgram({panel,choice,paragraph,events,weekdayName,clockText,now,
                             regions,regionIdForEvent,district,reminder,setReminder,directions}){
 const div=(parent,cls)=>{
  const el=document.createElement('div')
  el.className=cls
  parent.append(el)
  return el
 }
 const root=div(panel,'visitProgram')
 const days=div(root,'programDays')
 const filters=div(root,'programFilters')
 const select=document.createElement('select')
 select.setAttribute('aria-label','Filter by district')
 select.add(new Option('All districts','-1'))
 regions.filter(region=>region.access!=='secret').forEach(region=>select.add(new Option(region.name,region.id)))
 select.value=String(district)
 filters.append(select)
 const clock=paragraph(filters,'')
 const pinned=div(root,'programPin')
 pinned.setAttribute('aria-live','polite')
 const list=div(root,'programList')
 let firstDay=Math.floor(now()/1440),day=firstDay,rows=[]
 const regionName=event=>regions.find(region=>region.id===regionIdForEvent(event))?.name||'The sanctuary'
 const dayButtons=Array.from({length:7},(_,offset)=>choice(days,'',()=>{
  day=firstDay+offset
  render()
 }))
 const matches=s=>reminder?.start===s.start&&reminder?.event.id===s.event.id
 function pin(show){
  reminder=show
  setReminder(show)
  updatePin()
  refresh()
 }
 function updatePin(){
  pinned.replaceChildren()
  if(!reminder){
   paragraph(pinned,'Set a reminder for one show. The Lantern Inn can wake you 15 park minutes early.')
   return
  }
  const {day,start,title,event}=reminder
  paragraph(pinned,'★ '+weekdayName(day)+' · '+clockText(start%1440)+' · '+title+' · '+regionName(event))
  const actions=div(pinned,'programActions')
  choice(actions,'Directions',()=>directions(reminder))
  choice(actions,'Clear',()=>pin(null))
 }
 function render(){
  dayButtons.forEach((button,i)=>{
   button.textContent=i===0?'Today':i===1?'Tomorrow':weekdayName(firstDay+i).slice(0,3)
   button.setAttribute('aria-label',weekdayName(firstDay+i)+' · Day '+(firstDay+i+1))
   button.setAttribute('aria-pressed',String(day===firstDay+i))
  })
  list.replaceChildren()
  paragraph(list,weekdayName(day)+'   /   Day '+(day+1),'caption')
  rows=programForDay(events,day).filter(s=>select.value==='-1'||regionIdForEvent(s.event)===select.value).map(show=>{
   const {event,start,title}=show
   const card=div(list,'programRow')
   const time=document.createElement('strong')
   time.textContent=clockText(start%1440)
   card.append(time)
   const info=div(card,'programInfo')
   const name=document.createElement('b')
   name.textContent=title
   info.append(name)
   const status=paragraph(info,'')
   const actions=div(card,'programActions')
   choice(actions,'Directions',()=>directions(show))
   const button=choice(actions,'Remind me',()=>{
    if(show.start<=now()){refresh();return}
    pin(matches(show)?null:show)
   })
   return {show,status,button}
  })
  if(!rows.length)paragraph(list,'No scheduled events here on this day. Try another day or choose all districts.')
  refresh()
 }
 function refresh(){
  const total=now(),today=Math.floor(total/1440)
  clock.textContent=weekdayName(today)+' · '+clockText(total%1440)+' now'
  if(reminder&&total>=reminder.start){reminder=null;updatePin()}
  if(firstDay!==today){
   firstDay=today
   day=Math.max(today,Math.min(today+6,day))
   render()
   return
  }
  for(const {show,status,button} of rows){
   const {event,start}=show
   const live=day===today&&event.state==='show'
   const upcoming=start>total
   const label=live?'Now on':upcoming?'In '+durationText(total,start):'Past start time'
   status.textContent=regionName(event)+' · '+label
   button.hidden=!upcoming
   button.disabled=!upcoming
   button.textContent=matches(show)?'★ Clear':reminder?'Replace reminder':'Remind me'
   button.setAttribute('aria-pressed',String(matches(show)))
  }
 }
 select.onchange=render
 updatePin()
 render()
 return refresh
}