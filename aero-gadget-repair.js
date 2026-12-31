// Original fictional Aqua Pulse instrument: inspect, isolate a fault, select,
// replace and prove operation. The cycle is deterministic and never rewards guessing.
export const GADGET_REPAIR_ID='aero.wildlands.aqua-repair';
export const REPAIR_PARTS=Object.freeze(['cell','lens','relay']);
const cases=Object.freeze([
 {part:'cell',symptom:'No power',diagnosis:'Cell voltage below threshold'},
 {part:'lens',symptom:'Weak beam',diagnosis:'Lens fractured; light scatters'},
 {part:'relay',symptom:'Intermittent pulse',diagnosis:'Relay contacts are open'}
]);
const valid=s=>s&&Number.isInteger(s.cycle)&&s.cycle>=0&&s.cycle<cases.length&&['fault','inspected','fitted','restored'].includes(s.phase)&&(s.selected===null||REPAIR_PARTS.includes(s.selected));
export function newRepair(cycle=0){return {cycle,phase:'fault',selected:null,message:cases[cycle].symptom}}
export function repairPress(s,key){
 if(!valid(s))return null;
 const fault=cases[s.cycle],withMessage=message=>({...s,message});
 if(key==='reset')return newRepair(s.phase==='restored'?(s.cycle+1)%cases.length:s.cycle);
 if(key==='inspect'){
  if(s.phase==='fault'||s.phase==='inspected')return {...s,phase:'inspected',message:fault.diagnosis};
  return withMessage(s.phase==='restored'?'Output stable; repair verified':'Replacement seated; run TEST');
 }
 if(REPAIR_PARTS.includes(key)){
  if(s.phase!=='inspected')return withMessage(s.phase==='fault'?'Inspect the device first':'Component bay is already sealed');
  return {...s,selected:key,message:key.toUpperCase()+' selected; press FIT'};
 }
 if(key==='fit'){
  if(s.phase!=='inspected'||!s.selected)return withMessage('Inspect and select a component');
  if(s.selected!==fault.part)return withMessage('That component passed inspection');
  return {...s,phase:'fitted',message:'Correct part seated; press TEST'};
 }
 if(key==='test'){
  if(s.phase==='restored')return withMessage('Output stable; repair verified');
  if(s.phase!=='fitted')return withMessage('Test failed: fault still present');
  return {...s,phase:'restored',message:'Pulse restored! Reset for next fault'};
 }
 return null
}
export function repairFrame(s){
 if(!valid(s))return null;
 const fault=cases[s.cycle],working=s.phase==='restored';
 return {working,phase:s.phase,title:working?'OUTPUT STABLE':s.phase==='fitted'?'READY TO TEST':fault.symptom.toUpperCase(),message:s.message,parts:REPAIR_PARTS.map(k=>({id:k,selected:s.selected===k,fault:s.phase!=='fault'&&k===fault.part&&(s.phase==='inspected'),fitted:k===fault.part&&['fitted','restored'].includes(s.phase)}))};
}
