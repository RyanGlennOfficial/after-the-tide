import assert from 'node:assert/strict';
import {createRoomDecor,readRoomDecor,placeRoomDecor,ROOM_DECOR_ROOM,ROOM_DECOR_ITEM,ROOM_DECOR_CONTROL,ROOM_DECOR_SLOTS,ROOM_DECOR_WEST_MOUNT} from '../room-decor-state.js';
import {encodeSaveRecord,decodeSaveRecord} from '../save-contract.js';
const owner='player.room',context={roomId:ROOM_DECOR_ROOM,solo:true},s=createRoomDecor(owner);
assert.equal(s.itemId,ROOM_DECOR_ITEM);assert.equal(s.placement,null);
assert.equal(placeRoomDecor(s,'player.foreign',ROOM_DECOR_SLOTS[0].id,context),null);
assert.equal(placeRoomDecor(s,owner,'unknown',context),null);assert.equal(placeRoomDecor(s,owner,ROOM_DECOR_SLOTS[0].id,{...context,solo:false}),null);assert.equal(placeRoomDecor(s,owner,ROOM_DECOR_SLOTS[0].id,{...context,roomId:'room.other'}),null);
let next=placeRoomDecor(s,owner,ROOM_DECOR_SLOTS[0].id,context);assert.equal(s.placement,null);assert.equal(next.placement,ROOM_DECOR_SLOTS[0].id);assert.deepEqual(placeRoomDecor(next,owner,next.placement,context),next);
next=placeRoomDecor(next,owner,ROOM_DECOR_SLOTS[1].id,context);assert.equal(next.itemId,s.itemId);assert.equal(next.placement,ROOM_DECOR_SLOTS[1].id);assert.deepEqual(placeRoomDecor(next,owner,null,context),s);
const encoded=encodeSaveRecord({wallet:42,bag:{},roomDecor:next},{owner:s.owner});const decoded=decodeSaveRecord(encoded);assert.equal(decoded.ok,true);assert.equal(decoded.data.wallet,42);assert.deepEqual(readRoomDecor(decoded.data.roomDecor,owner),next);assert.deepEqual(decoded.data.bag,{});
assert.equal(readRoomDecor({...next,version:2},owner),null);assert.equal(readRoomDecor({...next,owner:{id:owner,scope:'cooperative'}},owner),null);assert.equal(readRoomDecor({...next,placement:'forged'},owner),null);assert.equal(readRoomDecor(next,'player.foreign'),null);
assert.ok(ROOM_DECOR_SLOTS.every(v=>v.z===ROOM_DECOR_CONTROL.z&&v.y>1&&Math.abs(v.x)<4));assert.ok(Math.abs(ROOM_DECOR_CONTROL.approachX)<.5&&ROOM_DECOR_CONTROL.approachZ>-3.6);
console.log('PASS single personal room decor ownership, authored wall slots, reversible storage, no wallet or bag changes, malformed record protection');

const m=ROOM_DECOR_WEST_MOUNT;assert.equal(m.slotId,ROOM_DECOR_SLOTS[0].id);assert.equal(m.x,ROOM_DECOR_SLOTS[0].x);assert.ok(Math.hypot(m.x-m.approachX,m.z-m.approachZ)<m.reach);assert.ok(m.approachZ<-1.47&&m.approachZ>-3.6);assert.notEqual(m.id,ROOM_DECOR_CONTROL.id);console.log('PASS direct west wall mount references same owned sign and reachable physical approach');
