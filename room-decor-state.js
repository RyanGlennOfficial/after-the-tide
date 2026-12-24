/** Personal Lantern Inn room decor, with deliberately authored wall slots.
 * No public inventory, reward, currency, free placement or shared room mutation. */
import {createOwnershipRef,isStableIdentityId} from './identity-contract.js';
export const ROOM_DECOR_ROOM='room.lantern-inn.personal';
export const ROOM_DECOR_ITEM='room.lantern-inn.framed-sign';
export const ROOM_DECOR_CONTROL=Object.freeze({id:'room.lantern-inn.decor-control',x:0,z:-3.82,approachX:0,approachZ:-2.4});
export const ROOM_DECOR_SLOTS=Object.freeze([
 Object.freeze({id:'room.lantern-inn.wall-west',label:'on the west wall',x:-2.15,y:1.85,z:-3.82}),
 Object.freeze({id:'room.lantern-inn.wall-east',label:'on the east wall',x:2.65,y:1.85,z:-3.82})
]);
export const ROOM_DECOR_WEST_MOUNT=Object.freeze({id:'room.lantern-inn.wall-west-interaction',slotId:ROOM_DECOR_SLOTS[0].id,x:ROOM_DECOR_SLOTS[0].x,z:ROOM_DECOR_SLOTS[0].z,approachX:ROOM_DECOR_SLOTS[0].x,approachZ:-2.65,reach:1.35});
const validOwner=id=>isStableIdentityId(id)&&id.startsWith('player.');
const validPlacement=id=>id===null||ROOM_DECOR_SLOTS.some(v=>v.id===id);
export function createRoomDecor(ownerId){
 if(!validOwner(ownerId))throw new TypeError('Private decor requires a player owner');
 return {version:1,roomId:ROOM_DECOR_ROOM,itemId:ROOM_DECOR_ITEM,owner:createOwnershipRef(ownerId,'personal'),placement:null};
}
export function readRoomDecor(raw,ownerId){
 if(!validOwner(ownerId))return null;
 let src;try{src=typeof raw==='string'?JSON.parse(raw):raw}catch{return null}
 if(!src||src.version!==1||src.roomId!==ROOM_DECOR_ROOM||src.itemId!==ROOM_DECOR_ITEM||src.owner?.id!==ownerId||src.owner?.scope!=='personal'||!validPlacement(src.placement))return null;
 return {...createRoomDecor(ownerId),placement:src.placement};
}
export function placeRoomDecor(state,ownerId,placement,{roomId,solo}={}){
 const s=readRoomDecor(state,ownerId);
 if(!s||roomId!==ROOM_DECOR_ROOM||solo!==true||!validPlacement(placement))return null;
 // The single room-provided object moves between storage and a wall. Repeating
 // the same operation cannot duplicate, consume or transfer anything.
 return {...s,placement};
}
