// Progress is personal. The trail never submits pictures or issues currency.
export const assignments = [
 {title:'First encounter',brief:'Make a portrait of a farm animal. Aim between the rails or walk through the gate.',minimum:45},
 {title:'Wings above',brief:'Find a bird in the aviary. Zoom in to separate it from the leaves.',minimum:50},
 {title:'Under glass',brief:'Photograph a swimming animal in the World Ocean. Wait for a clear view.',minimum:55},
 {title:'After dark',brief:'Look for a creature in the Hidden Kingdom. Fill the frame without clipping its silhouette.',minimum:60}
]
export function matchSubject(subject,zone){
 if(!assignments[zone]||subject.kind!=='animal')return false
 if(zone===0)return subject.habitatId==='farmyard'
 if(zone===2)return subject.behavior==='swimming'
 return true
}
export function restoreTrail(data){
 return assignments.map(({minimum},i)=>{
  const s=data?.[i]
  if(!s||!Number.isInteger(s.score)||s.score<minimum||s.score>100||typeof s.name!=='string'||typeof s.id!=='string')return null
  return {id:s.id.slice(0,100),name:s.name.slice(0,90),score:s.score}
 })
}
export function gradePlate(records,photo){
 const i=photo.zone, goal=assignments[i]
 if(!goal||photo.liveFrame||photo.portrait)return null
 const subject=photo.subjects.filter(s=>matchSubject(s,i)).sort((a,b)=>b.score-a.score)[0]
 if(!subject)return null
 if(subject.score<goal.minimum)return 'Try a closer, clearer angle · '+subject.score+' / '+goal.minimum
 if(records[i]&&records[i].score>=subject.score)return 'Personal best · '+records[i].score+' / 100'
 records[i]={id:photo.id,name:subject.name,score:subject.score}
 return (records.every(Boolean)?'Aurora unlocked':'Field trail · '+records.filter(Boolean).length+' / 4')+' · '+subject.name+' · '+subject.score
}
