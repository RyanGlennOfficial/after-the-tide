/** A bounded physical free-will policy. No save mutation, no offscreen clock,
 * and no fallback to stat increases. Only the existing object actions qualify. */
import {MINI_WILLOW_BED,MINI_WILLOW_FRIDGE,MINI_WILLOW_SINK,MINI_WILLOW_TOILET,MINI_WILLOW_CHAIR} from './dollhouse-world-layout.js?v=3.16.54-mini-world16';
export const MINI_AUTONOMY_IDLE_SECONDS=2;
export const MINI_AUTONOMY_CANCEL_SECONDS=30;
export const MINI_AUTONOMY_RETRY_SECONDS=12;
const needs=Object.freeze([
 {need:'hunger',kind:'eat',target:MINI_WILLOW_FRIDGE.id,threshold:40},
 {need:'bladder',kind:'toilet',target:MINI_WILLOW_TOILET.id,threshold:35},
 {need:'energy',kind:'rest',target:MINI_WILLOW_BED.id,threshold:40},
 {need:'hygiene',kind:'wash',target:MINI_WILLOW_SINK.id,threshold:40}
]);
export function chooseMiniatureAutonomy(state,{eligible=()=>false,suppressed=()=>false}={}){
 if(state?.worldAutonomy!==true||!Array.isArray(state.residents))return null;
 const candidates=[],leisure=[];
 for(const r of state.residents){
  if(r.autonomy!==true||r.homeId!==MINI_WILLOW_BED.lotId||suppressed(r.id))continue;
  const fun=r.needs?.fun;if(Number.isFinite(fun)&&fun<40&&eligible('read',r.id,r.location))leisure.push({residentId:r.id,kind:'read',target:MINI_WILLOW_CHAIR.id,value:fun,order:0});
  for(const n of needs){const value=r.needs?.[n.need];if(!Number.isFinite(value)||value>=n.threshold||!eligible(n.kind,r.id,r.location))continue;candidates.push({residentId:r.id,kind:n.kind,target:n.target,value,order:needs.indexOf(n)})}
 }
 // Leisure is a fallback only; never displace an eligible basic need.
 const available=candidates.length?candidates:leisure;available.sort((a,b)=>a.value-b.value||a.order-b.order||a.residentId.localeCompare(b.residentId));
 if(!available.length)return null;const {residentId,kind,target}=available[0];return {residentId,kind,target};
}
