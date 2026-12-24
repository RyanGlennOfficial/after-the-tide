import assert from 'node:assert/strict';
import {persistPaidPortrait,visibleSavedPortrait,portraitStoreTransaction} from '../portrait-persistence.js';
import {createOwnershipRef} from '../identity-contract.js';
import {decodeSaveRecord,encodeSaveRecord} from '../save-contract.js';
const owner=createOwnershipRef('player.portrait-test','personal');const photo={id:'local-portrait',portrait:true,image:'data:image/jpeg;base64,test'};
let wallet=35,receipts={},stored=new Map(),raw;
const put=async p=>stored.set(p.id,p),remove=async id=>stored.delete(id);
const commit=p=>{raw=encodeSaveRecord({wallet:wallet-3,bag:{},portraitPurchases:{...receipts,[p.id]:owner.id}},{owner});wallet-=3;receipts[p.id]=owner.id;return true};
const failure=await persistPaidPortrait({photo,ownerId:owner.id,put:async()=>{throw Error('IDB failure')},remove,commit});assert.equal(failure.ok,false);assert.equal(wallet,35);
const saveFailure=await persistPaidPortrait({photo,ownerId:owner.id,put,remove,commit:()=>false});assert.equal(saveFailure.ok,false);assert.equal(wallet,35);assert.equal(stored.size,0);
await persistPaidPortrait({photo,ownerId:owner.id,put,remove:async()=>{throw Error('Cannot remove')},commit:()=>false});assert.equal(stored.size,1);assert.equal(visibleSavedPortrait(stored.get(photo.id),receipts,owner.id),false);
const success=await persistPaidPortrait({photo,ownerId:owner.id,put,remove,commit});assert.equal(success.ok,true);assert.equal(wallet,32);const restored=decodeSaveRecord(raw);assert.equal(restored.ok,true);assert.equal(restored.data.wallet,32);assert.equal(visibleSavedPortrait(stored.get(photo.id),restored.data.portraitPurchases,owner.id),true);assert.equal(visibleSavedPortrait(stored.get(photo.id),restored.data.portraitPurchases,'player.other'),false);assert.equal(visibleSavedPortrait(photo,{},owner.id),true);
// Actual IDB adapter awaits transaction commit, not merely objectStore.put.
let tx,job=portraitStoreTransaction({transaction(){return tx={objectStore(){return {put(){},delete(){}}}}}},'put',photo);let complete=false;job.then(()=>complete=true);await Promise.resolve();assert.equal(complete,false);tx.oncomplete();await job;assert.equal(complete,true);
console.log('PASS paid portrait staging/receipt, failed photo or wallet save no charge, invisible interrupted transaction, exact owner reload, legacy photo preservation and transaction commit wait.');
