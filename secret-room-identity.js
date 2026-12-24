// Stable authored secret identities and placement intents. Offsets are measured
// from the current authored district start, never from the original map origin.
const ROOMS=Object.freeze([
 Object.freeze({id:'room-retired-carriage',regionId:'wildlands',title:'The Retired Carriage',type:'carriage',reward:'postcard',preferredOffset:78,caption:'An old visitor carriage rests beside the path.'}),
 Object.freeze({id:'room-hidden-greenhouse',regionId:'great-aviary',title:'The Glasshouse',type:'greenhouse',reward:'guide',preferredOffset:8,caption:'Warm, damp air and rows of rescued seedlings.'}),
 Object.freeze({id:'room-photo-darkroom',regionId:'world-ocean',title:'The Photographer’s Darkroom',type:'darkroom',reward:'cameraStrap',preferredOffset:36,caption:'A red lamp glows over old drying lines and trays.'}),
 Object.freeze({id:'room-sanctuary-archives',regionId:'hidden-kingdom',title:'The Sanctuary Archives',type:'archives',reward:'star',preferredOffset:51,caption:'Ledgers and field notes from years of animal care.'}),
 Object.freeze({id:'room-camera-station',regionId:'celestial-observatory',title:'The Camera Room',type:'monitor',reward:'pin',preferredOffset:35,caption:'A quiet room for watching distant wildlife and park paths.'})
]);
export function classicSecretRoomSpecs(){return ROOMS}
export function resolveSecretRoomPlacement(spec,zones){
 if(!spec||typeof spec.regionId!=='string'||!Number.isFinite(spec.preferredOffset))return null;
 const zoneIndex=zones.findIndex(v=>v.id===spec.regionId);if(zoneIndex<0)return null;
 const zone=zones[zoneIndex];
 if(!Number.isFinite(zone.a)||!Number.isFinite(zone.b)||zone.b<=zone.a)return null;
 return {zoneIndex,preferred:zone.a+spec.preferredOffset};
}
