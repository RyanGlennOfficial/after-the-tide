import assert from 'node:assert/strict';
import {createDollhouse,readDollhouse,createResident,moveResident,setDollhouseMode,stepDollhouse,startDollhouseCareer,cancelDollhouseCareer,canStartDollhouseCareer,dollhouseCareerRank,dollhouseCareerPay,directResident,startDollhousePottery,DOLLHOUSE_LOTS} from '../dollhouse-state.js';
const owner='player.career',profile={appearance:'Brown hair',outfit:'Blue shirt',stage:'Adult',goal:'Garden keeper',traits:['Creative']};
let s=createDollhouse(owner);for(const name of ['Ari','Bea'])s=createResident(s,{...profile,name});
const [a,b]=s.residents.map(r=>r.id),initial=s.credits;
let p=startDollhouseCareer(s,a,'gardener');assert.ok(p);assert.equal(p.careers[0].id,a+'.career.gardener');assert.equal(p.credits,initial);assert.equal(p.careers[0].shift.pay,5);
assert.equal(startDollhouseCareer(p,b,'gardener'),null);assert.ok(startDollhouseCareer(p,b,'guide'));assert.equal(startDollhouseCareer(p,a,'guide'),null);
assert.deepEqual(stepDollhouse(p,{minutes:60}),p);assert.equal(cancelDollhouseCareer(p,b,'gardener'),null);assert.equal(cancelDollhouseCareer(p,a,'gardener').credits,initial);
assert.equal(directResident(p,a,'work'),null);assert.equal(moveResident(p,a,DOLLHOUSE_LOTS[1].id).careers[0].shift,null);assert.equal(directResident(p,a,'rest').careers[0].shift,null);assert.equal(startDollhousePottery(p,a,'Moss bowl').careers[0].shift,null);
p=stepDollhouse(setDollhouseMode(p,'calendar-step'),{minutes:45});assert.equal(p.credits,initial);assert.deepEqual(readDollhouse(JSON.stringify(p),owner),p);
p=stepDollhouse(p,{minutes:15});assert.equal(p.credits,initial+5);assert.equal(p.careers[0].shifts,1);assert.equal(p.careers[0].shift,null);assert.equal(p.careers[0].lastCompletedMinute,p.minute);assert.equal(canStartDollhouseCareer(p,a,'guide'),false);assert.equal(cancelDollhouseCareer(p,a,'gardener'),null);
assert.equal(dollhouseCareerRank(0),'Apprentice');assert.equal(dollhouseCareerRank(3),'Experienced');assert.equal(dollhouseCareerPay(3),6);assert.equal(dollhouseCareerPay(8),7);
// Jump through valid saved calendar state while preserving prior shift records.
// Separate realistic hour gate cases, then complete enough actual shifts to promote.
for(let i=1;i<=3;i++){
 p=readDollhouse({...p,minute:i*1440+480,residents:p.residents.map(r=>({...r,needs:{energy:80,hunger:80,social:80,fun:80,hygiene:80,bladder:80}}))},owner);
 p=startDollhouseCareer(p,a,'gardener');assert.equal(p.careers[0].shift.pay,i===3?6:5);p=stepDollhouse(p,{minutes:60});
}
assert.equal(p.careers[0].shifts,4);assert.equal(p.credits,initial+21);assert.equal(dollhouseCareerRank(p.careers[0].shifts),'Experienced');
const night={...s,minute:1100};assert.equal(canStartDollhouseCareer(night,a,'guide'),false);
for(const change of [{id:'bad'},{job:'invalid'},{lastCompletedMinute:0},{shifts:-1}])assert.equal(readDollhouse({...p,careers:[{...p.careers[0],...change}]},owner),null);
const {careers,...legacy}=p;legacy.version=7;assert.deepEqual(readDollhouse(legacy,owner),{...p,careers:[],residents:p.residents.map(r=>({...r,needs:{...r.needs,hygiene:80,bladder:80}}))});assert.equal(readDollhouse(p,'player.foreign'),null);assert.deepEqual(readDollhouse(p,owner),p);
console.log('PASS miniature career shift capacity, time gates, durable clock, interruption, daily pay, advancement and migration');
