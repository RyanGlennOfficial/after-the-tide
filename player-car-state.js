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
 return {version:1,id,owner:createOwnershipRef(ownerId,'personal'),assetId:CLASSIC_CAR_ASSET,appearanceId:CLASSIC_CAR_APPEARANCE,access:'owner-only',parkingAnchorId:CLASSIC_PARKING_ANCHOR.id,hoodOrnament:null,dashboardKeepsake:null};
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
 return {...src,...classic,parkingAnchorId:CLASSIC_PARKING_ANCHOR.id,hoodOrnament:Object.hasOwn(src,'hoodOrnament')?src.hoodOrnament:null,dashboardKeepsake:Object.hasOwn(src,'dashboardKeepsake')?src.dashboardKeepsake:null};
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
 Object.freeze({id:'part.vehicle.hood.copper-star',label:'Copper star',width:.27,depth:.12,height:.28}),
 Object.freeze({id:'part.vehicle.hood.enamel-sailboat',label:'Enamel sailboat',width:.25,depth:.17,height:.27})
]);
// Original glass and roof enclose this small authored shelf position. The player
// can inspect from outside; there is no cabin entry or drivable interaction.
export const CAR_DASHBOARD_SLOT=Object.freeze({id:'slot.vehicle.classic.dashboard-keepsake',x:0,y:1.01,z:.50,maxWidth:.24,maxDepth:.22,maxHeight:.22});
export const CAR_DASHBOARD_PARTS=Object.freeze([
 Object.freeze({id:'part.vehicle.dashboard.acorn',label:'Wooden acorn',width:.17,depth:.17,height:.19}),
 Object.freeze({id:'part.vehicle.dashboard.folded-map',label:'Folded park map',width:.09,depth:.20,height:.17}),
 Object.freeze({id:'part.vehicle.dashboard.ceramic-bird',label:'Ceramic bird',width:.21,depth:.18,height:.19}),
 Object.freeze({id:'part.vehicle.dashboard.vintage-compass',label:'Vintage compass',width:.14,depth:.17,height:.19})
]);
function slotSpec(slotId){if(slotId===CAR_HOOD_SLOT.id)return {slot:CAR_HOOD_SLOT,parts:CAR_HOOD_PARTS,field:'hoodOrnament'};if(slotId===CAR_DASHBOARD_SLOT.id)return {slot:CAR_DASHBOARD_SLOT,parts:CAR_DASHBOARD_PARTS,field:'dashboardKeepsake'};return null}
function compatibleCarPart(spec,id){const part=spec?.parts.find(p=>p.id===id),slot=spec?.slot;return part&&part.width<=slot.maxWidth&&part.depth<=slot.maxDepth&&part.height<=slot.maxHeight?part:null}
function visibleCarPart(state,slotId){const spec=slotSpec(slotId),placement=state?.[spec?.field];if(!placement||placement.slotId!==slotId)return null;return compatibleCarPart(spec,placement.partId)}
export function visibleCarHoodPart(state){return visibleCarPart(state,CAR_HOOD_SLOT.id)}
export function visibleCarDashboardPart(state){return visibleCarPart(state,CAR_DASHBOARD_SLOT.id)}
/** Shared owner-bound, single-slot plan for both authored car-provided sets.
 * No inventory grant, charge, transfer, arbitrary positioning or stacking. */
export function planCarSlotPlacement(state,ownerId,slotId,partId,{solo,carId}={}){
 if(!state||solo!==true||carId!==state.id)return null;
 const current=readPlayerCar(state,ownerId),spec=slotSpec(slotId);if(!current||!spec)return null;
 if(partId!==null&&!compatibleCarPart(spec,partId))return null;
 return {...current,[spec.field]:partId===null?null:{slotId,partId}};
}
export function planCarHoodPlacement(state,ownerId,partId,context){return planCarSlotPlacement(state,ownerId,CAR_HOOD_SLOT.id,partId,context)}
export function planCarDashboardPlacement(state,ownerId,partId,context){return planCarSlotPlacement(state,ownerId,CAR_DASHBOARD_SLOT.id,partId,context)}
