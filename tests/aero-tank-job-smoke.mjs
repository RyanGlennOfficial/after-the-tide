import assert from 'node:assert/strict';
import {TANK_JOB_ID,TANK_SHIFT,tankClaimId,tankTargets,tankShiftOpen,newTankJob,tankPress,tankFrame,TANK_CHANNELS} from '../aero-tank-job.js';
import {applyRewardClaim} from '../reward-transaction.js';
assert.equal(tankShiftOpen(479),false);assert.equal(tankShiftOpen(480),true);assert.equal(tankShiftOpen(1019),true);assert.equal(tankShiftOpen(1020),false);assert.equal(tankClaimId(-1),null);assert.equal(tankClaimId(1),TANK_JOB_ID+'.day.1');
let ctx={day:0,minute:480,claimed:false},s=newTankJob(0);
assert.equal(tankPress(s,'submit',ctx).phase,'idle');assert.equal(tankPress(s,'start',{...ctx,minute:1020}).phase,'idle');assert.equal(tankPress(s,'unknown',ctx),null);
s=tankPress(s,'start',ctx);assert.equal(s.phase,'active');assert.equal(tankPress(s,'submit',ctx).phase,'active');
for(const [i,k] of TANK_CHANNELS.entries()){while(s.levels[i]!==tankTargets(0)[i])s=tankPress(s,k,ctx)}
s=tankPress(s,'submit',ctx);assert.equal(s.phase,'ready');assert.equal(tankFrame(s,ctx).canClaim,true);assert.equal(tankFrame(s,{...ctx,minute:1020}).canClaim,false);assert.equal(tankFrame(s,{...ctx,claimed:true}).canClaim,false);assert.equal(tankFrame(s,{...ctx,day:1}).phase,'idle');assert.notDeepEqual(tankTargets(0),tankTargets(1));
let owner={id:'player-test',scope:'personal'},q=applyRewardClaim({wallet:35,bag:{},claims:{},owner,claimId:tankClaimId(0),currency:TANK_SHIFT.pay});assert.equal(q.applied,true);assert.equal(q.wallet,38);assert.equal(applyRewardClaim({wallet:q.wallet,bag:q.bag,claims:q.claims,owner,claimId:tankClaimId(0),currency:TANK_SHIFT.pay}).reason,'already-claimed');
console.log('PASS daily training tank calibration shift, physical controls, full match, hours, reward idempotence and next day');
