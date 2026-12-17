import assert from 'node:assert/strict'
import {nextWake,validWake,plannedShows,durationText,voteMatches,WEEK,runsToday,wildlifeCalls} from '../inn-calendar.js'
assert.equal(nextWake(480,0,480),WEEK+480)
assert.equal(nextWake(480.5,0,481),481)
assert.equal(nextWake(WEEK-.2,0,0),WEEK)
assert.equal(nextWake(WEEK,6,1439),2*WEEK-1)
for(const bad of [-1,7,1.3,NaN,'3'])assert.equal(nextWake(30,bad,0),null)
for(const bad of [-1,1440,1.3,NaN,'3'])assert.equal(nextWake(30,1,bad),null)
for(const bad of [480,479,NaN,'540',Infinity,WEEK+481,480.3])assert.equal(validWake(bad,480),false)
assert.equal(durationText(480,480+1440+75),'1d 1h 15m')
assert.equal(durationText(1439.8,1440),'1m')
const jazz={kind:'jazz',weeklySlots:{5:{name:'Jazz',minute:1200},6:{name:'Brunch',minute:600}}}
const shows=plannedShows(480,[{...jazz,kind:'secret'},jazz])
assert.deepEqual(shows.map(s=>s.wake),[8385,9225])
assert.equal(plannedShows(8385,[jazz])[0].title,'Brunch')
assert.equal(plannedShows(8385,[jazz])[1].wake,8385+WEEK)
const conn={open:true},msg={id:'A',total:660},v={conn,deadline:100,...msg}
assert.ok(voteMatches(v,conn,msg,600,99))
assert.ok(!voteMatches(v,{open:true},msg,600,99))
assert.ok(!voteMatches(v,conn,{...msg,id:'B'},600,99))
assert.ok(!voteMatches(v,conn,{...msg,total:661},600,99))
assert.ok(!voteMatches(v,conn,msg,600,100))
assert.ok(!voteMatches(v,conn,msg,660,99))
conn.open=false
assert.ok(!voteMatches(v,conn,msg,600,99))
assert.equal(runsToday(jazz,7),false)
assert.equal(runsToday(jazz,12),true)
assert.equal(runsToday({weekday:2},9),true)
const calls=wildlifeCalls(480,[
 {handler:{},minute:495,name:'Tomorrow'},
 {kind:'diver',minute:580,name:'Window'},
 {kind:'exhibitTalk',minute:500,name:'Keeper'},
 {kind:'secret',minute:505,name:'Private'},jazz
])
assert.deepEqual(calls.map(c=>[c.title,c.wake]),[['Keeper',485],['Window',565],['Tomorrow',1920]])
console.log('Inn clock and consent contracts passed')
