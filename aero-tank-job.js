// Training aquarium service desk: a fictional museum instrument, not actual animal-care settings.
export const TANK_JOB_ID='aero.museum.tank-calibration';
export const TANK_SHIFT=Object.freeze({opens:480,closes:1020,pay:3});
export const TANK_CHANNELS=Object.freeze(['flow','light','filter']);
export const TANK_LEVELS=Object.freeze(['LOW','MID','HIGH']);
const schedules=Object.freeze([[2,0,1],[0,2,1],[1,1,2],[2,1,0],[1,2,0],[0,1,2]]);
export function tankClaimId(day){return Number.isInteger(day)&&day>=0&&day<=1000000?TANK_JOB_ID+'.day.'+day:null}
export function tankTargets(day){return tankClaimId(day)?[...schedules[day%schedules.length]]:null}
export function tankShiftOpen(minute){return Number.isFinite(minute)&&minute>=TANK_SHIFT.opens&&minute<TANK_SHIFT.closes}
export function newTankJob(day){const targets=tankTargets(day);return targets?{day,phase:'idle',levels:targets.map(v=>(v+1)%3),message:'Start a calibration shift'}:null}
const valid=s=>s&&tankClaimId(s.day)&&['idle','active','ready','complete'].includes(s.phase)&&Array.isArray(s.levels)&&s.levels.length===3&&s.levels.every(v=>Number.isInteger(v)&&v>=0&&v<=2);
export function tankPress(state,key,{day,minute,claimed=false}={}){
 let s=valid(state)&&state.day===day?state:newTankJob(day);if(!s||!['start','flow','light','filter','submit'].includes(key))return null;
 if(claimed)return {...s,phase:'complete',message:'Today’s calibration is logged'};
 if(!tankShiftOpen(minute))return {...s,message:'Desk hours 08:00–17:00'};
 if(key==='start')return s.phase==='idle'?{...s,phase:'active',message:'Set channels to the target readings'}:{...s,message:'Shift already in progress'};
 if(s.phase==='idle')return {...s,message:'Start the shift first'};
 if(s.phase==='complete')return {...s,message:'Today’s calibration is logged'};
 if(key==='submit'){
  const matched=tankTargets(day).every((v,i)=>v===s.levels[i]);
  return {...s,phase:matched?'ready':'active',message:matched?'Readings verified; ready to log':'Readings differ from target'};
 }
 const i=TANK_CHANNELS.indexOf(key);let levels=[...s.levels];levels[i]=(levels[i]+1)%3;
 return {...s,levels,phase:'active',message:TANK_CHANNELS[i].toUpperCase()+' adjusted'};
}
export function tankFrame(state,{day,minute,claimed=false}={}){
 const s=valid(state)&&state.day===day?state:newTankJob(day);if(!s)return null;
 const phase=claimed?'complete':s.phase,open=tankShiftOpen(minute),target=tankTargets(day);
 return {day,phase,open,levels:[...s.levels],targets:target,matches:target.map((v,i)=>v===s.levels[i]),message:claimed?'Today’s calibration is logged':!open?'Desk hours 08:00–17:00':s.message,canClaim:phase==='ready'&&open&&!claimed&&target.every((v,i)=>v===s.levels[i])};
}
