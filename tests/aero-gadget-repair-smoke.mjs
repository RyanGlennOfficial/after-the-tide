import assert from 'node:assert/strict';
import {newRepair,repairPress,repairFrame,REPAIR_PARTS} from '../aero-gadget-repair.js';
for(let cycle=0;cycle<3;cycle++){
 let s=newRepair(cycle);assert.equal(repairFrame(s).working,false);
 s=repairPress(s,REPAIR_PARTS[cycle]);assert.equal(s.selected,null);
 s=repairPress(s,'test');assert.equal(s.phase,'fault');
 s=repairPress(s,'inspect');assert.equal(s.phase,'inspected');assert.equal(repairFrame(s).parts[cycle].fault,true);
 s=repairPress(s,REPAIR_PARTS[(cycle+1)%3]);s=repairPress(s,'fit');assert.equal(s.phase,'inspected');assert.equal(repairFrame(s).working,false);
 s=repairPress(s,REPAIR_PARTS[cycle]);s=repairPress(s,'fit');assert.equal(s.phase,'fitted');assert.equal(repairFrame(s).working,false);
 s=repairPress(s,'test');assert.equal(s.phase,'restored');assert.equal(repairFrame(s).working,true);
 assert.equal(repairPress(s,'reset').cycle,(cycle+1)%3);
}
assert.equal(repairPress({cycle:9,phase:'fault',selected:null},'inspect'),null);
assert.equal(repairPress(newRepair(),'invalid'),null);
console.log('PASS all three diagnosed faults, wrong-part/test gates, fit, restored, repeat');
