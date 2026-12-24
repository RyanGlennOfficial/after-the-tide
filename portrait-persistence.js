// A portrait is paid only after its IndexedDB transaction commits. The receipt
// and wallet share one localStorage save; the staged image is never visible without it.
export function visibleSavedPortrait(photo,receipts,ownerId){
 if(!photo?.portraitPurchasePending)return true; // preserve historical photos unchanged
 return photo.portrait===true&&photo.purchaseOwnerId===ownerId&&receipts?.[photo.id]===ownerId;
}
export function portraitStoreTransaction(db,mode,idOrRecord){
 return new Promise((resolve,reject)=>{
  try{const tx=db.transaction('photos','readwrite');tx.oncomplete=()=>resolve(true);tx.onabort=tx.onerror=()=>reject(tx.error||new Error('Photo transaction failed'));const store=tx.objectStore('photos');if(mode==='put')store.put(idOrRecord);else store.delete(idOrRecord)}catch(error){reject(error)}
 });
}
export async function persistPaidPortrait({photo,ownerId,put,remove,commit}){
 const staged={...photo,portraitPurchasePending:true,purchaseOwnerId:ownerId};
 try{await put(staged)}catch{return {ok:false,reason:'photo-storage'}}
 try{if(commit(staged)===true)return {ok:true,photo:staged}}catch{/* no successful wallet receipt */}
 try{await remove(staged.id)}catch{/* marker remains invisible without receipt */}
 return {ok:false,reason:'visit-storage'};
}
