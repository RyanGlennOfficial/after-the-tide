import assert from 'node:assert/strict'
import {restoreWelcome,firstWalk,welcomeEntryHint} from '../welcome.js'
import {encodeSaveRecord,decodeSaveRecord} from '../save-contract.js'
import {readFileSync} from 'node:fs'
const empty=restoreWelcome(null)
assert.equal(empty.oriented,false)
assert.equal(restoreWelcome({wallet:35,admission:null}).oriented,false)
assert.equal(restoreWelcome({wallet:5}).oriented,true)
assert.equal(restoreWelcome({wallet:5,admission:{name:'Returning visitor'}}).oriented,true)
assert.deepEqual(restoreWelcome({admission:null,welcome:{first:'not-registered',oriented:1}}),empty)
const welcome={oriented:true,first:'farm',hints:false}
const saved=encodeSaveRecord({admission:null,wallet:35,welcome},{owner:{id:'player.welcome-test',scope:'personal'}})
assert.deepEqual(restoreWelcome(decodeSaveRecord(saved).data),welcome)
assert.equal(firstWalk(0,null,{'stamp-1-0':true}).filter(s=>s.done).length,0)
assert.ok(firstWalk(1,{score:45},{'stamp-0-1':true}).every(s=>s.done))
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const save=html.match(/function currentVisitSave[\s\S]*?\n\}/)[0]
for(const field of ['trail','npcSocialRelations','npcPlaceKnowledge','npcItemExchange','npcGroupOutingHistory','admission','welcome'])assert.ok(save.includes(field))
assert.equal(html.split("localStorage.setItem('after-the-tide-life-v1',currentVisitSave(").length-1,2)
console.log('Welcome and visit persistence checks passed')

assert.equal(welcomeEntryHint('admission'),'');
assert.ok(welcomeEntryHint('person').includes('Clara')&&!welcomeEntryHint('person').includes(' E '));
assert.ok(welcomeEntryHint(null).includes('E at Clara'));
console.log('Admission proximity guidance yields to the actual crosshair E prompt and retains directions otherwise');
