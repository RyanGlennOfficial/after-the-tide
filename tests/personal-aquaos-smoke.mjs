import assert from 'node:assert/strict';
import {createPersonalAquaOS,readPersonalAquaOS,setPersonalAquaOSWallpaper,setPersonalAquaOSMosaic,carePersonalAquaOSAquarium,listPersonalAquaOSFiles,PERSONAL_AQUAOS_ID,PERSONAL_AQUAOS_ROOM,PERSONAL_AQUAOS_WALLPAPERS} from '../personal-aquaos-state.js';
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

const visit=carePersonalAquaOSAquarium(mosaic,owner,'visit',scope);
assert.deepEqual(visit.aquarium,{visits:1,food:2,clarity:4});
const fed=carePersonalAquaOSAquarium(visit,owner,'feed',scope);
assert.deepEqual(fed.aquarium,{visits:1,food:4,clarity:3});
const clean=carePersonalAquaOSAquarium(fed,owner,'clean',scope);
assert.deepEqual(clean.aquarium,{visits:1,food:4,clarity:5});
assert.deepEqual(readPersonalAquaOS(JSON.stringify(clean),owner),clean);
assert.equal(clean.mosaic[0],0);
assert.deepEqual(setPersonalAquaOSWallpaper(clean,owner,'ocean-glass',scope).aquarium,clean.aquarium);
assert.equal(Object.hasOwn(mosaic,'aquarium'),false);
for(const bad of [null,{visits:-1,food:3,clarity:3},{visits:1,food:6,clarity:3},{visits:1,food:1,clarity:'5'},{visits:1,food:1,clarity:5,extra:'unbounded'}])assert.equal(readPersonalAquaOS({...base,aquarium:bad},owner),null);
assert.equal(carePersonalAquaOSAquarium(clean,'player.other','visit',scope),null);
assert.equal(carePersonalAquaOSAquarium(clean,owner,'visit',{...scope,solo:false}),null);
assert.equal(carePersonalAquaOSAquarium(clean,owner,'visit',{...scope,deviceId:'public.demo'}),null);
assert.equal(carePersonalAquaOSAquarium(clean,owner,'edit',scope),null);
let empty={...clean,aquarium:{visits:9999,food:0,clarity:0}};
assert.deepEqual(carePersonalAquaOSAquarium(empty,owner,'visit',scope).aquarium,empty.aquarium);
let full={...clean,aquarium:{visits:1,food:5,clarity:4}};
assert.deepEqual(carePersonalAquaOSAquarium(full,owner,'feed',scope).aquarium,full.aquarium);
console.log('PASS bounded aquarium visit, feed, water care, persistence and ownership gates');

assert.deepEqual(listPersonalAquaOSFiles(null,owner,scope),{files:[],usedBytes:0,capacity:128});
const all={...mosaic,aquarium:{visits:9999,food:5,clarity:5}};
const disk=listPersonalAquaOSFiles(all,owner,scope);
assert.deepEqual(disk.files.map(f=>f.name),['Wallpaper.cfg','Mosaic.pic','Aquarium.tank']);
assert.equal(disk.usedBytes,disk.files.reduce((n,f)=>n+JSON.stringify(f.data).length,0));
assert.ok(disk.usedBytes<=disk.capacity);assert.ok(disk.files.every(f=>f.id.startsWith(PERSONAL_AQUAOS_ID+'.file.')));
assert.equal(new Set(disk.files.map(f=>f.id)).size,3);
disk.files[1].data[0]=3;assert.equal(all.mosaic[0],0);
disk.files[2].data.food=0;assert.equal(all.aquarium.food,5);
assert.equal(listPersonalAquaOSFiles(all,'player.foreign',scope),null);
assert.equal(listPersonalAquaOSFiles(all,owner,{...scope,solo:false}),null);
assert.equal(listPersonalAquaOSFiles(all,owner,{...scope,deviceId:'public.demo'}),null);
assert.equal(listPersonalAquaOSFiles(all,owner,{...scope,roomId:'wrong.room'}),null);
console.log('PASS bounded read-only file directory, stable IDs, actual payload size, ownership and data-copy isolation');
