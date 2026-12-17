import assert from 'node:assert/strict'
import {gradePlate,restoreTrail,assignments} from '../field-trail.js'
import {encodeSaveRecord,decodeSaveRecord} from '../save-contract.js'
const trail=restoreTrail(null)
const photo={id:'frame',zone:0,subjects:[{name:'Maple',kind:'animal',score:92,habitatId:'farmyard'}]}
assert.equal(gradePlate(trail,{...photo,liveFrame:true}),null)
assert.equal(gradePlate(trail,{...photo,portrait:true}),null)
assert.equal(gradePlate(trail,{...photo,zone:2}),null)
assert.equal(gradePlate(trail,{...photo,zone:4}),null)
assert.equal(gradePlate(trail,{...photo,subjects:[{kind:'attraction',score:100}]}),null)
for(const [zone,task] of assignments.entries()){
 const test={...photo,id:'shot'+zone,zone,subjects:[{...photo.subjects[0],behavior:'swimming',score:task.minimum-1}]}
 assert.match(gradePlate(trail,test),/closer/)
 assert.equal(trail[zone],null)
 test.subjects[0].score++
 assert.match(gradePlate(trail,test),zone===3?/Aurora/:/Field trail/)
 assert.match(gradePlate(trail,test),/Personal best/)
}
gradePlate(trail,photo)
assert.equal(trail[0].score,92)
const record=decodeSaveRecord(encodeSaveRecord({wallet:30,trail},{owner:{id:'player.trail-test',scope:'personal'}}))
assert.equal(record.data.wallet,30)
assert.deepEqual(restoreTrail(record.data.trail),trail)
assert.deepEqual(restoreTrail([{score:101},true]),[null,null,null,null])
console.log('Field trail grading, bests, unlock and save round trip passed')
