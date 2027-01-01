import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {AERO_WALLPAPERS,createAeroKiosk} from '../aero-kiosk.js';
import {LIVING_DESKTOP_ID,LIVING_ENTRY,livingDesktopReady,livingDesktopCanReturn,createLivingDesktopPocket} from '../aero-living-desktop.js';
import {livingDesktopDisplay} from '../aero-device-display.js';
const THREE=createRequire(import.meta.url)('three');
const terminal=createAeroKiosk(THREE,{livingPortal:true}).aquaOS,privateTerminal=createAeroKiosk(THREE,{powerControl:true}).aquaOS;
assert.ok(terminal.portalButton);assert.equal(privateTerminal.portalButton,null);assert.ok(livingDesktopReady(terminal));terminal.activate();assert.equal(livingDesktopReady(terminal),false);terminal.reset();assert.ok(livingDesktopReady(terminal));
const pose={x:7.82,z:64.12,yaw:.23,pitch:-.2,zone:0};const skies=new Set(),names=[];
for(let i=0;i<AERO_WALLPAPERS.length;i++){
 assert.equal(terminal.wallpaper,AERO_WALLPAPERS[i]);const world=createLivingDesktopPocket(THREE,terminal.wallpaper);assert.equal(world.id,LIVING_DESKTOP_ID);assert.equal(world.wallpaper,terminal.wallpaper);world.setDisplay('large');assert.equal(world.displayMode,'large');world.setDisplay('contrast');assert.equal(world.displayMode,'contrast');world.setDisplay('bad');assert.equal(world.displayMode,'standard');skies.add(world.scene.background.getHex());names.push(world.root.name);
 assert.ok(world.movement.enter(pose));assert.equal(world.movement.enter(pose),false);assert.deepEqual(world.movement.position,LIVING_ENTRY);assert.ok(livingDesktopCanReturn(world.movement.position));
 assert.deepEqual(world.movement.leave(),pose);assert.ok(world.movement.enter(pose));world.movement.look(0,.9);for(let j=0;j<120;j++)world.movement.step(.07,{forward:1,vertical:1});assert.equal(world.movement.position.y,LIVING_ENTRY.y);assert.equal(world.movement.position.z,4.55);assert.equal(world.movement.leave(),null);assert.deepEqual(world.movement.leave({emergency:true}),pose);assert.equal(world.movement.active,false);
 terminal.cycleWallpaper();
}
assert.equal(skies.size,6);assert.equal(new Set(names).size,6);assert.equal(terminal.wallpaper,AERO_WALLPAPERS[0]);assert.throws(()=>createLivingDesktopPocket(THREE,'Unknown'));console.log('PASS six selected physical wallpaper worlds, desktop gate, bounded ground movement, exact normal/emergency return and no private kiosk changes');

assert.ok(livingDesktopDisplay('large').hudSize>livingDesktopDisplay('standard').hudSize);assert.ok(livingDesktopDisplay('large').signWidth>livingDesktopDisplay('standard').signWidth);assert.equal(livingDesktopDisplay('contrast').text,'#ffffff');
