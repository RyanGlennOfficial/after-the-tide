// Bounded owner-private desktop settings, independent of public demo kiosks.
import {createOwnershipRef,isStableIdentityId} from './identity-contract.js';
export const PERSONAL_AQUAOS_ID='room.lantern-inn.personal.aquaos';
export const PERSONAL_AQUAOS_ROOM='room.lantern-inn.personal';
export const PERSONAL_AQUAOS_WALLPAPERS=Object.freeze(['willow-sky','ocean-glass','bubble-sky','sunflower-field','rosewater-bay','forest-light']);
const validOwner=id=>isStableIdentityId(id)&&id.startsWith('player.');
const validWallpaper=id=>PERSONAL_AQUAOS_WALLPAPERS.includes(id);
export const PERSONAL_AQUARIUM_DEFAULT=Object.freeze({visits:0,food:3,clarity:5});
const validAquarium=a=>a&&typeof a==='object'&&Object.keys(a).length===3&&Number.isInteger(a.visits)&&a.visits>=0&&a.visits<=9999&&Number.isInteger(a.food)&&a.food>=0&&a.food<=5&&Number.isInteger(a.clarity)&&a.clarity>=0&&a.clarity<=5;
const validMosaic=cells=>Array.isArray(cells)&&cells.length===24&&cells.every((n,i)=>Object.hasOwn(cells,i)&&Number.isInteger(n)&&n>=0&&n<=6)&&Object.keys(cells).length===24;
export function createPersonalAquaOS(ownerId){
 if(!validOwner(ownerId))throw new TypeError('AquaOS requires a personal player owner');
 return {version:1,deviceId:PERSONAL_AQUAOS_ID,roomId:PERSONAL_AQUAOS_ROOM,owner:createOwnershipRef(ownerId,'personal'),wallpaper:'willow-sky'};
}
export function readPersonalAquaOS(raw,ownerId){
 if(!validOwner(ownerId))return null;
 let s;try{s=typeof raw==='string'?JSON.parse(raw):raw}catch{return null}
 if(!s||s.version!==1||s.deviceId!==PERSONAL_AQUAOS_ID||s.roomId!==PERSONAL_AQUAOS_ROOM||s.owner?.id!==ownerId||s.owner?.scope!=='personal'||!validWallpaper(s.wallpaper))return null;
 if(Object.hasOwn(s,'mosaic')&&!validMosaic(s.mosaic))return null;
 if(Object.hasOwn(s,'aquarium')&&!validAquarium(s.aquarium))return null;
 return {...createPersonalAquaOS(ownerId),wallpaper:s.wallpaper,...(Object.hasOwn(s,'mosaic')?{mosaic:[...s.mosaic]}:{}),...(Object.hasOwn(s,'aquarium')?{aquarium:{...s.aquarium}}:{})};
}
export function setPersonalAquaOSWallpaper(state,ownerId,wallpaper,{deviceId,roomId,solo}={}){
 const s=readPersonalAquaOS(state,ownerId);
 if(!s||solo!==true||deviceId!==PERSONAL_AQUAOS_ID||roomId!==PERSONAL_AQUAOS_ROOM||!validWallpaper(wallpaper))return null;
 return {...s,wallpaper};
}

// A single bounded 24-tile original picture; no arbitrary file content or shared disk.
export function setPersonalAquaOSMosaic(state,ownerId,cells,{deviceId,roomId,solo}={}){
 const s=readPersonalAquaOS(state,ownerId);
 if(!s||solo!==true||deviceId!==PERSONAL_AQUAOS_ID||roomId!==PERSONAL_AQUAOS_ROOM||!validMosaic(cells))return null;
 return {...s,mosaic:[...cells]};
}

// One bounded virtual tank. Visits consume food and clarity, feeding and
// cleaning are distinct actions; no dependence on wall clock or park economy.
export function carePersonalAquaOSAquarium(state,ownerId,action,{deviceId,roomId,solo}={}){
 const s=readPersonalAquaOS(state,ownerId);
 if(!s||solo!==true||deviceId!==PERSONAL_AQUAOS_ID||roomId!==PERSONAL_AQUAOS_ROOM)return null;
 const a={...(s.aquarium||PERSONAL_AQUARIUM_DEFAULT)};
 if(action==='visit'){a.visits=Math.min(9999,a.visits+1);a.food=Math.max(0,a.food-1);a.clarity=Math.max(0,a.clarity-1)}
 else if(action==='feed'){if(a.food<5){a.food=Math.min(5,a.food+2);a.clarity=Math.max(0,a.clarity-1)}}
 else if(action==='clean'){a.clarity=5}
 else return null;
 return {...s,aquarium:a};
}
