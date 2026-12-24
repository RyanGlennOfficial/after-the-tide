/** Session-local intent queue for the physical miniature scene.
 * No canonical state, rewards, currency or persistence is mutated here.
 * An action token is claimed once and completed/cancelled only by its owner. */
export const MINI_QUEUE_LIMITS=Object.freeze({perResident:4,total:24});
export function createDollhouseActionQueue({validResident,validAction}){
 let nextId=1,active=null,pending=[];
 const copy=v=>v?{...v}:null;
 function enqueue(residentId,kind,target,automatic=false){
  if(!validResident?.(residentId)||!validAction?.(kind,target)||!Number.isSafeInteger(nextId)||pending.length+(active?1:0)>=MINI_QUEUE_LIMITS.total||pending.filter(v=>v.residentId===residentId).length+(active?.residentId===residentId?1:0)>=MINI_QUEUE_LIMITS.perResident)return null;
  // Avoid double-click duplicates of the latest intention for that resident.
  const latest=pending.filter(v=>v.residentId===residentId).at(-1)||(active?.residentId===residentId?active:null);
  if(latest?.kind===kind&&latest?.target===target)return null;
  const action={id:nextId++,residentId,kind,target,...(automatic===true?{automatic:true}:{})};pending.push(action);return copy(action);
 }
 function claim(){if(active||!pending.length)return null;active=pending.shift();return copy(active)}
 function finish(id){if(active?.id!==id)return null;const item=active;active=null;return copy(item)}
 function cancel(id,residentId){const index=pending.findIndex(v=>v.id===id&&v.residentId===residentId);if(index<0)return null;return copy(pending.splice(index,1)[0])}
 function reorder(id,residentId,direction){
  if(![-1,1].includes(direction))return false;
  const indices=pending.map((v,i)=>v.residentId===residentId?i:-1).filter(i=>i>=0),at=indices.findIndex(i=>pending[i].id===id);
  if(at<0||at+direction<0||at+direction>=indices.length)return false;
  const a=indices[at],b=indices[at+direction];[pending[a],pending[b]]=[pending[b],pending[a]];return true;
 }
 function clear(){active=null;pending=[]}
 return {enqueue,claim,finish,cancel,reorder,clear,snapshot:()=>({active:copy(active),pending:pending.map(copy)})};
}
