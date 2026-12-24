/** Personal identity foundation for the existing Classic arrival vehicle only.
 * No purchase, additional assets, arbitrary placements, driving or departure.
 * Ownership uses the shared identity registry and visit-save owner. */
import {createOwnershipRef,isStableIdentityId} from './identity-contract.js';
export const CLASSIC_CAR_ASSET='asset.vehicle.classic-arrival';
export const CLASSIC_CAR_APPEARANCE='appearance.vehicle.classic-blue-gray';
export const CLASSIC_CAR_PAINT=0x6b8291;
export const CLASSIC_PARKING_ANCHOR=Object.freeze({id:'anchor.parking.classic-arrival',regionId:'wildlands',kind:'landmark',position:Object.freeze({x:6.3,y:0,z:-16,yaw:0}),accessibility:'unverified'});
const validOwner=id=>isStableIdentityId(id)&&id.startsWith('player.');
export function playerCarIdentityId(ownerId){
 if(!validOwner(ownerId))return null;
 const id='entity.vehicle.'+ownerId;
 return isStableIdentityId(id)?id:null;
}
export function createPlayerCar(ownerId){
 const id=playerCarIdentityId(ownerId);if(!id)return null;
 return {version:1,id,owner:createOwnershipRef(ownerId,'personal'),assetId:CLASSIC_CAR_ASSET,appearanceId:CLASSIC_CAR_APPEARANCE,access:'owner-only',parkingAnchorId:CLASSIC_PARKING_ANCHOR.id};
}
/** Only the existing authored asset/appearance and safe parking slot are known.
 * Missing or obsolete location IDs recover to the same original parking anchor.
 * Unrecognized versions, appearance or ownership remain unreadable, not overwritten. */
export function readPlayerCar(raw,ownerId){
 const classic=createPlayerCar(ownerId);if(!classic)return null;
 if(raw===null||raw===undefined)return classic;
 let src;try{src=typeof raw==='string'?JSON.parse(raw):raw}catch{return null}
 if(!src||src.version!==1||src.id!==classic.id||src.owner?.id!==ownerId||src.owner?.scope!=='personal'||src.assetId!==CLASSIC_CAR_ASSET||src.appearanceId!==CLASSIC_CAR_APPEARANCE||src.access!=='owner-only')return null;
 // Retain the original record's extra uninterpreted fields, without activating them.
 return {...src,...classic,parkingAnchorId:CLASSIC_PARKING_ANCHOR.id};
}
export function resolvePlayerCarParking(state,ownerId,worldGraph){
 if(!state||!worldGraph)return null;const valid=readPlayerCar(state,ownerId);if(!valid)return null;
 const anchor=worldGraph.getAnchor(valid.parkingAnchorId);
 const p=anchor?.position,expected=CLASSIC_PARKING_ANCHOR.position;return anchor?.id===CLASSIC_PARKING_ANCHOR.id&&anchor.regionId===CLASSIC_PARKING_ANCHOR.regionId&&anchor.kind===CLASSIC_PARKING_ANCHOR.kind&&p?.x===expected.x&&p?.y===expected.y&&p?.z===expected.z&&(p?.yaw||0)===expected.yaw?anchor:null;
}
