import {applyRewardClaim} from './reward-transaction.js';
const classicPenny=n=>'P'+String(n).padStart(2,'0');
const ORIGINAL=Object.freeze(Array.from({length:40},(_,i)=>classicPenny(i+1)));
const EXPANSION=Object.freeze(['P41','P42','P43','P44']);
const owned=(map,id)=>Object.hasOwn(map,id)&&!!map[id];
const ownsAll=(map,ids)=>ids.every(id=>owned(map,id));

/** Prepare purchase and collection awards together without changing the saved state. */
export function planPennyPurchase(state,design,entry,owner){
 if(!design||typeof design.id!=='string'||!Number.isFinite(design.price)||design.price<=0||!Number.isFinite(state.wallet)||state.wallet<design.price||owned(state.pennies,design.id))return null;
 let next={wallet:Math.round((state.wallet-design.price)*100)/100,bag:state.bag,pennies:{...state.pennies,[design.id]:entry},pennyAwards:{...state.pennyAwards},rewardClaims:state.rewardClaims};
 let bonus=0,claimConflict=false;
 const issue=(key,amount)=>{if(owned(next.pennyAwards,key))return;try{const claim=applyRewardClaim({wallet:next.wallet,bag:next.bag,claims:next.rewardClaims,owner,claimId:'penny.collection.'+key+'.reward',currency:amount,items:{}});if(claim.applied){next.wallet=claim.wallet;next.rewardClaims=claim.claims;next.pennyAwards[key]=true;bonus+=amount}else if(claim.reason==='already-claimed')next.pennyAwards[key]=true;else claimConflict=true}catch{claimConflict=true}};
 // Region award definitions follow the original collectible set, not currently placed machines.
 const originalIndex=ORIGINAL.indexOf(design.id),expansionIndex=EXPANSION.indexOf(design.id),region=originalIndex>=0?Math.floor(originalIndex/8):expansionIndex;
 if(region>=0&&ownsAll(next.pennies,ORIGINAL.slice(region*8,region*8+8)))issue('region-'+region,25);
 if(ownsAll(next.pennies,ORIGINAL))issue('all',100);
 if(ownsAll(next.pennies,EXPANSION))issue('expansion',20);
 return {next,bonus,claimConflict};
}

/** Runtime commits exactly once after its existing synchronous save succeeds. If
 * storage rejects the write, restore the unchanged wallet/collection/reward refs. */
export function persistPennyPurchase(before,plan,write,save){
 if(!plan)return false;
 write(plan.next);
 try{if(save()===true)return true}catch{/* a failed save must not leave staged state */}
 write(before);
 return false;
}
