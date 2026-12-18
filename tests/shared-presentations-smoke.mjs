import assert from 'node:assert/strict'
import {attendanceKey,attendedPrograms,readSharedPresentation} from '../shared-presentations.js'

const stage=Object.freeze({
  id:'lantern-trio',state:'waiting',calendarDay:5,venueName:'Lantern Stage',
  duration:180,weeklyBase:{duration:180},weeklySlots:{
    5:{name:'Saturday jazz',minute:1200,duration:180},
    6:{name:'Sunday brunch',minute:600,duration:150}
  }
})
const playing={...stage,state:'show'}
const update=(state='show',elapsed=13)=>({id:stage.id,state,elapsed})
const joined=readSharedPresentation(stage,update(),5)
assert.equal(joined.start,true)
assert.equal(joined.elapsed,13,'keep host time on entry')
assert.equal(readSharedPresentation(playing,update(),5).start,false,'steady updates do not restart the set')
const done=readSharedPresentation(playing,update('ended',180),5)
assert.equal(done.finish,true)
assert.equal(done.interrupt,false)
assert.equal(readSharedPresentation({...stage,state:'ended'},update('ended',180),5).finish,false)
const next=readSharedPresentation(playing,update('show',173),6)
assert.equal(next.elapsed,150,'use the local duration for the host weekday')
assert.equal(next.interrupt,true)
assert.equal(next.start,true)
assert.equal(readSharedPresentation(playing,update('waiting',2),5).elapsed,0)
assert.equal(readSharedPresentation(playing,update('waiting'),5).interrupt,true)
for(const row of [null,42,[],{},update('paused'),update('show',-1),update('show',NaN),
  update('show',Infinity),update('ended','180'),{...update(),id:'other'}]) {
  assert.equal(readSharedPresentation(playing,row,5),null)
}
for(const day of [NaN,-1,1.5])assert.equal(readSharedPresentation(stage,update(),day),null)

const ledger={[stage.id]:true,'lantern-trio@week-0':true}
assert.deepEqual(attendedPrograms([stage],ledger),[{name:'Lantern Stage',minute:null}])
ledger[attendanceKey(stage,5)]=true
assert.deepEqual(attendedPrograms([stage],ledger),[{name:'Saturday jazz',minute:1200}])
ledger[attendanceKey(stage,6)]=true
ledger[attendanceKey(stage,12)]=true
const diver={id:'diver-reef',name:'Aquarium window maintenance',minute:900}
ledger[diver.id]=true
assert.deepEqual(attendedPrograms([stage,diver],ledger),[
  {name:'Saturday jazz',minute:1200},{name:'Sunday brunch',minute:600},
  {name:'Aquarium window maintenance',minute:900}
])
assert.deepEqual(attendedPrograms([stage,diver],{}),[])
assert.equal(ledger['lantern-trio@week-0'],true,'preserve older records')
console.log('Shared presentation transitions, reconnect, weekday duration and personal attendance passed')
