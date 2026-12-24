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
 return {version:1,id,owner:createOwnershipRef(ownerId,'personal'),assetId:CLASSIC_CAR_ASSET,appearanceId:CLASSIC_CAR_APPEARANCE,access:'owner-only',parkingAnchorId:CLASSIC_PARKING_ANCHOR.id,hoodOrnament:null};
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
 return {...src,...classic,parkingAnchorId:CLASSIC_PARKING_ANCHOR.id,hoodOrnament:Object.hasOwn(src,'hoodOrnament')?src.hoodOrnament:null};
}
export function resolvePlayerCarParking(state,ownerId,worldGraph){
 if(!state||!worldGraph)return null;const valid=readPlayerCar(state,ownerId);if(!valid)return null;
 const anchor=worldGraph.getAnchor(valid.parkingAnchorId);
 const p=anchor?.position,expected=CLASSIC_PARKING_ANCHOR.position;return anchor?.id===CLASSIC_PARKING_ANCHOR.id&&anchor.regionId===CLASSIC_PARKING_ANCHOR.regionId&&anchor.kind===CLASSIC_PARKING_ANCHOR.kind&&p?.x===expected.x&&p?.y===expected.y&&p?.z===expected.z&&(p?.yaw||0)===expected.yaw?anchor:null;
}

// The only supported placement is a car-provided hood ornament mount. Its local
// bounds sit inside the existing hood and existing collision envelope.
export const CAR_HOOD_SLOT=Object.freeze({id:'slot.vehicle.classic.hood-ornament',x:0,y:.94,z:1.55,maxWidth:.30,maxDepth:.24,maxHeight:.29});
export const CAR_HOOD_PARTS=Object.freeze([
 Object.freeze({id:'part.vehicle.hood.brass-leaf',label:'Brass leaf',width:.26,depth:.12,height:.25}),
 Object.freeze({id:'part.vehicle.hood.copper-star',label:'Copper star',width:.27,depth:.12,height:.28})
]);
function compatibleHoodPart(id){const part=CAR_HOOD_PARTS.find(p=>p.id===id);return part&&part.width<=CAR_HOOD_SLOT.maxWidth&&part.depth<=CAR_HOOD_SLOT.maxDepth&&part.height<=CAR_HOOD_SLOT.maxHeight?part:null}
export function visibleCarHoodPart(state){const placement=state?.hoodOrnament;if(!placement||placement.slotId!==CAR_HOOD_SLOT.id)return null;return compatibleHoodPart(placement.partId)}
/** Preview and confirmation use the same immutable owner-bound placement plan.
 * Slot is car-provided, not a park inventory item; no stacking or transfers. */
export function planCarHoodPlacement(state,ownerId,partId,{solo,carId}={}){
 if(!state||solo!==true||carId!==state.id)return null;
 const current=readPlayerCar(state,ownerId);if(!current)return null;
 if(partId!==null&&!compatibleHoodPart(partId))return null;
 return {...current,hoodOrnament:partId===null?null:{slotId:CAR_HOOD_SLOT.id,partId}};
}
