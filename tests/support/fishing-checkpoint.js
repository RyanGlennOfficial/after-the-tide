// Test-only durable owner checkpoint. No Classic save, wallet or wildlife effects.
import {createFishingProgress,restoreFishingProgress,acquireFishingRod,equipFishingRod,beginFishingProgress,cancelFishingProgress,recordReleasedFishingCatch} from '../../fishing-progress.js';
export function createFishingCheckpoint({ownerId,rodId,siteId,supplierId,speciesId,load,save,readContext,resolveSite,resolveSupplier,allowedSpecies}){
 const raw=load();let state=raw==null?createFishingProgress(ownerId):restoreFishingProgress(raw,ownerId);
 if(!state)return null;
 const commit=next=>{if(!next)return false;try{if(save(next)!==true)return false;state=next;return true}catch{return false}};
 if(raw?.pending&&!commit(state))return null;
 const context=()=>({...readContext(),rodId:state.equippedRodId});
 function acquire(){const ctx=context();return commit(acquireFishingRod(state,rodId,supplierId,ctx,resolveSupplier))}
 function equip(){return commit(equipFishingRod(state,rodId,context()))}
 function begin(){return commit(beginFishingProgress(state,siteId,context(),resolveSite))?state.pending.sessionId:null}
 function cancel(){if(!state.pending)return false;return commit(cancelFishingProgress(state,context()))}
 function settle(result){if(!result||!state.pending)return false;
  if(['cancelled','missed'].includes(result.phase)){if(result.sessionId!==state.pending.sessionId||result.ownerId!==ownerId)return false;return cancel()}
  return commit(recordReleasedFishingCatch(state,result,speciesId,context(),resolveSite,allowedSpecies));
 }
 return Object.freeze({snapshot:()=>state,context,acquire,equip,begin,cancel,settle});
}
