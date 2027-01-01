// Optional original camera shell finishes; no new camera instances or claims.
export const CAMERA_SKINS=Object.freeze([
 Object.freeze({id:'classic',label:'Classic charcoal',body:0x263d37,cap:0x8a6e4a,glass:0x8ed7d7}),
 Object.freeze({id:'aqua',label:'Aqua glass',body:0x37a4ad,cap:0xf0fafa,glass:0xc4fff5}),
 Object.freeze({id:'pearl',label:'Pearl blue',body:0xd1eaf0,cap:0x76aecb,glass:0x87d6e8}),
 Object.freeze({id:'rose',label:'Rose glass',body:0xe1a1b7,cap:0xffeadf,glass:0xb8f1e8})
]);
export function cameraSkin(raw){return CAMERA_SKINS.find(s=>s.id===raw)||CAMERA_SKINS[0]}
export function nextCameraSkin(raw){const i=CAMERA_SKINS.indexOf(cameraSkin(raw));return CAMERA_SKINS[(i+1)%CAMERA_SKINS.length]}
