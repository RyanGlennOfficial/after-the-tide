import assert from 'node:assert/strict';
import {createPersonalAquaOS,readPersonalAquaOS,setPersonalAquaOSWallpaper,setPersonalAquaOSMosaic,PERSONAL_AQUAOS_ID,PERSONAL_AQUAOS_ROOM,PERSONAL_AQUAOS_WALLPAPERS} from '../personal-aquaos-state.js';
const owner='player.qa-aquaos',base=createPersonalAquaOS(owner),scope={deviceId:PERSONAL_AQUAOS_ID,roomId:PERSONAL_AQUAOS_ROOM,solo:true};
assert.equal(base.wallpaper,'willow-sky');
for(const id of PERSONAL_AQUAOS_WALLPAPERS){
 const next=setPersonalAquaOSWallpaper(base,owner,id,scope);
 assert.equal(next.wallpaper,id);assert.deepEqual(readPersonalAquaOS(JSON.stringify(next),owner),next);
}
assert.equal(setPersonalAquaOSWallpaper(base,'player.other','ocean-glass',scope),null);
assert.equal(setPersonalAquaOSWallpaper(base,owner,'ocean-glass',{...scope,solo:false}),null);
assert.equal(setPersonalAquaOSWallpaper(base,owner,'ocean-glass',{...scope,deviceId:'aero.demo-garden.willow.aquaos'}),null);
assert.equal(setPersonalAquaOSWallpaper(base,owner,'ocean-glass',{...scope,roomId:'other.room'}),null);
assert.equal(readPersonalAquaOS({...base,version:2},owner),null);
assert.equal(readPersonalAquaOS({...base,wallpaper:'unknown'},owner),null);
assert.equal(readPersonalAquaOS({...base,owner:{id:owner,scope:'shared'}},owner),null);
assert.equal(base.wallpaper,'willow-sky');
console.log('PASS bounded personal desktop state, stable owner and device gates');

const cells=Array(24).fill(6);cells[0]=0;
const mosaic=setPersonalAquaOSMosaic(base,owner,cells,scope);assert.deepEqual(readPersonalAquaOS(JSON.stringify(mosaic),owner),mosaic);cells[0]=5;assert.equal(mosaic.mosaic[0],0);
assert.equal(setPersonalAquaOSWallpaper(mosaic,owner,'ocean-glass',scope).mosaic[0],0);
for(const invalid of [Array(23).fill(6),Array(24),Array(24).fill(7),Array(24).fill('0'),null]){assert.equal(setPersonalAquaOSMosaic(base,owner,invalid,scope),null);assert.equal(readPersonalAquaOS({...base,mosaic:invalid},owner),null);}
assert.equal(setPersonalAquaOSMosaic(base,'player.other',cells,scope),null);assert.equal(setPersonalAquaOSMosaic(base,owner,cells,{...scope,solo:false}),null);
assert.equal(setPersonalAquaOSMosaic(base,owner,cells,{...scope,deviceId:'public.demo'}),null);assert.equal(Object.hasOwn(base,'mosaic'),false);
console.log('PASS bounded personal Mosaic disk record and backward compatibility');
