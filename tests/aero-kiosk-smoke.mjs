import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroKiosk,AERO_KIOSK_ID,AERO_KIOSK_SAVER_DELAY,AERO_KIOSK_SLEEP_DELAY,AERO_WALLPAPERS} from '../aero-kiosk.js';
const require=createRequire(import.meta.url),THREE=require('three');
for(const lowCost of [false,true]){
 const model=createAeroKiosk(THREE,{lowCost}),k=model.aquaOS;
 assert.equal(k.id,AERO_KIOSK_ID);assert.equal(model.userData.fictionalAquarium,true);
 assert.ok(model.getObjectByName('translucent case').material.transparent);
 assert.equal(k.powerButton,null);assert.match(k.togglePower(),/no manual power/);assert.equal(k.powered,true);
 assert.equal(k.mode,'desktop');assert.equal(k.displayMode,'standard');k.setDisplay('large');assert.equal(k.displayMode,'large');assert.equal(k.wallpaper,'Willow Sky');k.reset();assert.equal(k.displayMode,'large');k.setDisplay('contrast');assert.equal(k.displayMode,'contrast');k.setDisplay('standard');assert.equal(k.app.visible,false);assert.ok(k.desktop.visible);assert.equal(k.disk,null);assert.match(k.toggleDisk(),/unavailable/);assert.equal(k.mode,'desktop');
 assert.equal(AERO_WALLPAPERS.length,6);assert.equal(k.wallpaper,AERO_WALLPAPERS[0]);for(const name of AERO_WALLPAPERS.slice(1)){assert.match(k.cycleWallpaper(),/Wallpaper/);assert.equal(k.wallpaper,name)}assert.equal(k.cycleWallpaper(),'Wallpaper: Willow Sky.');
 k.cycleWallpaper();assert.equal(k.wallpaper,'Ocean Glass');k.tick(.25,{visible:false});assert.equal(k.wallpaper,'Willow Sky');
 k.cycleWallpaper();assert.equal(k.wallpaper,'Ocean Glass');
 const restY=k.key.position.y;assert.equal(k.keycaps.count,24);assert.ok(k.mouse.material.transparent);assert.ok(k.inputBase);
 k.activate();assert.equal(k.mode,'aquarium');assert.equal(k.app.visible,true);assert.equal(k.desktop.visible,false);assert.match(k.cycleWallpaper(),/Close the aquarium/);assert.equal(k.wallpaper,'Ocean Glass');assert.ok(k.key.position.y<restY);k.tick(.25);assert.equal(k.key.position.y,restY);
 const fish=k.app.children.find(o=>o.name==='simulated fish 0'),p=fish.position.clone();
 k.tick(.25);assert.notDeepEqual(fish.position.toArray(),p.toArray());
 const t=k.time;k.tick(.25,{reducedMotion:true});assert.equal(k.time,t);
 k.activate();assert.equal(k.mode,'feeding');assert.ok(k.feed.visible);
 for(let i=0;i<12;i++)k.tick(.25);assert.equal(k.feed.visible,false);
 k.activate();assert.equal(k.mode,'desktop');assert.equal(k.app.visible,false);assert.ok(k.desktop.visible);assert.equal(k.wallpaper,'Ocean Glass');assert.ok(k.idleArmed);
 for(let i=0;i<AERO_KIOSK_SAVER_DELAY*4;i++)k.tick(.25);
 assert.equal(k.mode,'screensaver');assert.ok(k.app.visible&&!k.desktop.visible&&!k.feed.visible);
 const drift=fish.position.clone(),clock=k.time;k.tick(.25);assert.notDeepEqual(fish.position.toArray(),drift.toArray());
 const held=k.time,idle=k.idleTime;k.tick(.25,{reducedMotion:true});assert.equal(k.time,held);assert.equal(k.idleTime,idle);assert.ok(held>clock);
 for(let i=0;i<AERO_KIOSK_SLEEP_DELAY*4;i++)k.tick(.25);
 assert.equal(k.mode,'sleep');assert.ok(!k.app.visible&&!k.feed.visible&&!k.desktop.visible);
 const asleep=k.time;k.tick(.25);assert.equal(k.time,asleep);
 assert.match(k.activate(),/awake/);assert.equal(k.mode,'desktop');assert.equal(k.wallpaper,'Ocean Glass');assert.ok(!k.idleArmed&&k.desktop.visible&&!k.feed.visible);
 k.activate();k.activate();k.activate();
 for(let i=0;i<AERO_KIOSK_SAVER_DELAY*4;i++)k.tick(.25);
 assert.equal(k.mode,'screensaver');assert.equal(k.saverKind,'bubble');assert.equal(k.bubbleVisible,true);assert.ok(!k.app.visible&&!k.feed.visible);
 const beforeBubble=k.bubblePositions.map(p=>p.toArray());assert.equal(k.bubbleCount,lowCost?4:6);assert.ok(k.screen.material.isShaderMaterial);
 k.tick(.25);assert.notDeepEqual(k.bubblePositions.map(p=>p.toArray()),beforeBubble);
 const holdBubble=k.bubblePositions.map(p=>p.toArray());k.tick(.25,{reducedMotion:true});assert.deepEqual(k.bubblePositions.map(p=>p.toArray()),holdBubble);
 for(const pos of k.bubblePositions.slice(0,k.bubbleCount)){assert.ok(Math.abs(pos.x)+pos.z<.34);assert.ok(Math.abs(pos.y)+pos.z<.24)}
 for(let i=0;i<AERO_KIOSK_SLEEP_DELAY*4;i++)k.tick(.25);assert.equal(k.mode,'sleep');assert.equal(k.bubbleVisible,false);
 k.activate();assert.equal(k.mode,'desktop');assert.ok(!k.feed.visible&&!k.bubbleVisible);assert.equal(k.nextSaver,'ocean');
 k.activate();k.activate();k.activate();k.tick(.25,{visible:false});assert.equal(k.mode,'desktop');assert.equal(k.idleArmed,false);assert.equal(k.wallpaper,'Willow Sky');
 k.activate();k.tick(.25,{visible:false});assert.equal(k.mode,'desktop');assert.equal(k.time,0);
 assert.match(k.togglePuzzle(),/Pearl Pairs opened/);assert.equal(k.mode,'puzzle');assert.ok(k.desktop.visible&&!k.app.visible);
 const choose=(i)=>{for(let n=0;n<8&&k.puzzle.cursor!==i;n++)k.cycleWallpaper();assert.equal(k.puzzle.cursor,i);k.activate()};
 choose(0);choose(1);assert.equal(k.puzzle.open.length,2);assert.equal(k.puzzle.moves,1);assert.equal(k.puzzle.pairs,0);
 choose(0);choose(5);assert.equal(k.puzzle.pairs,1);
 choose(1);choose(7);assert.equal(k.puzzle.pairs,2);
 choose(2);choose(4);choose(3);choose(6);assert.equal(k.puzzle.pairs,4);assert.equal(k.puzzle.moves,5);
 k.tick(20,{reducedMotion:true});assert.equal(k.mode,'puzzle');assert.match(k.togglePuzzle(),/closed/);assert.equal(k.puzzle,null);assert.equal(k.mode,'desktop');
 k.togglePuzzle();k.tick(.25,{visible:false});assert.equal(k.puzzle,null);assert.equal(k.mode,'desktop');
 assert.match(k.toggleReef(),/Reef Survey opened/);assert.equal(k.mode,'reef');assert.ok(k.desktop.visible&&!k.app.visible);
 const chooseReef=i=>{for(let n=0;n<16&&k.reef.cursor!==i;n++)k.cycleWallpaper();assert.equal(k.reef.cursor,i)};
 chooseReef(3);assert.match(k.togglePuzzle(),/marker placed/);assert.ok(k.reef.flags.includes(3));assert.match(k.activate(),/Remove the marker/);assert.match(k.togglePuzzle(),/removed/);assert.match(k.activate(),/Reef reached/);assert.equal(k.reef.state,'lost');assert.match(k.toggleReef(),/closed/);
 k.toggleReef();for(let i=0;i<16;i++){if([1,10,12].includes(i)||k.reef.revealed.includes(i))continue;chooseReef(i);k.activate()}
 assert.equal(k.reef.state,'won');assert.equal(k.reef.revealed.length,13);assert.match(k.toggleReef(),/closed/);assert.equal(k.reef,null);
 k.toggleReef();k.tick(.25,{visible:false});assert.equal(k.reef,null);assert.equal(k.mode,'desktop');
 assert.match(k.togglePaint(),/Mosaic Studio opened/);assert.equal(k.mode,'paint');assert.deepEqual(k.paint.cells,Array(24).fill(6));assert.ok(k.desktop.visible&&!k.app.visible);
 k.activate();assert.equal(k.paint.cells[0],0);k.cycleWallpaper();k.togglePuzzle();k.activate();assert.equal(k.paint.cells[1],1);assert.equal(k.paint.undo,2);assert.match(k.toggleReef(),/undone/);assert.equal(k.paint.cells[1],6);assert.equal(k.paint.cursor,1);k.activate();
 for(let i=0;i<5;i++)k.togglePuzzle();assert.equal(k.paint.color,6);assert.match(k.activate(),/erased/);assert.equal(k.paint.cells[1],6);k.toggleReef();assert.equal(k.paint.cells[1],1);assert.equal(k.mode,'paint');k.tick(.25,{reducedMotion:true});assert.equal(k.mode,'paint');
 assert.match(k.togglePaint(),/closed/);assert.equal(k.paint,null);assert.equal(k.mode,'desktop');k.togglePaint();assert.deepEqual(k.paint.cells,Array(24).fill(6));k.tick(.25,{visible:false});assert.equal(k.paint,null);assert.equal(k.mode,'desktop');
 assert.match(k.toggleTide(),/Tide Stacks opened/);assert.equal(k.mode,'tide');assert.deepEqual(k.tide.foundation,[0,0,0]);
 const chooseTide=i=>{for(let n=0;n<3&&k.tide.cursor!==i;n++)k.cycleWallpaper();assert.equal(k.tide.cursor,i)};
 chooseTide(1);assert.match(k.activate(),/lower rank/);assert.deepEqual(k.tide.foundation,[0,0,0]);chooseTide(0);k.activate();assert.deepEqual(k.tide.foundation,[1,0,0]);const tideSnapshot=structuredClone(k.tide);for(const display of ['contrast','large','standard']){k.setDisplay(display);assert.equal(k.displayMode,display);assert.equal(k.mode,'tide');assert.deepEqual(k.tide,tideSnapshot)}assert.match(k.toggleReef(),/undone/);assert.deepEqual(k.tide.foundation,[0,0,0]);
 for(const i of [0,1,1,2,0,1,2,0,2]){chooseTide(i);k.activate()};assert.deepEqual(k.tide.foundation,[3,3,3]);assert.deepEqual(k.tide.reserve,[[],[],[]]);assert.ok(k.tide.won);assert.match(k.toggleReef(),/undone/);assert.equal(k.tide.won,false);k.activate();assert.ok(k.tide.won);k.tick(.25,{reducedMotion:true});assert.equal(k.mode,'tide');assert.match(k.toggleTide(),/closed/);assert.equal(k.tide,null);k.toggleTide();assert.deepEqual(k.tide.foundation,[0,0,0]);k.tick(.25,{visible:false});assert.equal(k.tide,null);
 model.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(model);assert.ok(bounds.max.y<1.3&&bounds.max.x<.5&&bounds.min.x>-.5);
}
console.log('PASS AquaOS physical case, original simulated aquarium open/feed/close/reset, reduced motion and local bounds');

// The owner-private switch adds exactly one physical mesh and never changes a saved wallpaper.
let changed=0;const personal=createAeroKiosk(THREE,{powerControl:true,getWallpaperIndex:()=>2,onWallpaperChange:()=>{changed++;return true}}).aquaOS;
assert.ok(personal.powerButton);assert.equal(personal.wallpaper,'Bubble Sky');assert.equal(personal.powered,true);personal.togglePuzzle();assert.equal(personal.mode,'puzzle');
assert.match(personal.togglePower(),/powered off/);assert.equal(personal.powered,false);assert.equal(personal.mode,'off');assert.equal(personal.puzzle,null);assert.ok(!personal.desktop.visible&&!personal.app.visible&&!personal.feed.visible);assert.equal(personal.screen.material.color.getHex(),0x06141c);
for(const method of ['activate','cycleWallpaper','togglePuzzle','toggleReef','togglePaint','toggleTide','toggleDisk'])assert.match(personal[method](),/is off/);
personal.tick(.25);assert.equal(personal.time,0);assert.equal(personal.idleTime,0);assert.equal(changed,0);assert.match(personal.togglePower(),/powered on/);assert.equal(personal.mode,'desktop');assert.equal(personal.wallpaper,'Bubble Sky');
personal.togglePower();personal.tick(.25,{visible:false});assert.equal(personal.mode,'desktop');assert.equal(personal.powered,true);assert.equal(changed,0);
console.log('PASS private manual power state, disabled app actions, saved theme preserved, leave reset and no public switch');

// Rosewater is an alternate physical shell, not an alternate set of app rules.
for(const lowCost of [false,true]){
 const aqua=createAeroKiosk(THREE,{lowCost,powerControl:true});
 const rose=createAeroKiosk(THREE,{lowCost,powerControl:true,shellVariant:'rosewater'}),k=rose.aquaOS;
 assert.equal(aqua.userData.shellVariant,'aqua');assert.equal(rose.userData.shellVariant,'rosewater');
 const aCase=aqua.getObjectByName('translucent case'),rCase=rose.getObjectByName('translucent case');
 assert.equal(aCase.material.color.getHex(),0xa0e5e7);assert.equal(rCase.material.color.getHex(),0xf6a9ce);assert.ok(rCase.material.transparent);assert.equal(rCase.geometry.type,'ExtrudeGeometry');
 let aBounds=new THREE.Box3().setFromObject(aCase),rBounds=new THREE.Box3().setFromObject(rCase);
 for(const axis of ['x','y','z']){assert.ok(Math.abs(aBounds.min[axis]-rBounds.min[axis])<.001);assert.ok(Math.abs(aBounds.max[axis]-rBounds.max[axis])<.001)}
 assert.equal(rose.children.filter(m=>m.name==='Rosewater illuminated side trim').length,2);assert.equal(aqua.children.filter(m=>m.name==='Rosewater illuminated side trim').length,0);
 for(const control of ['screen','mouse','key','powerButton'])assert.deepEqual(k[control].position.toArray(),aqua.aquaOS[control].position.toArray());
 assert.equal(k.powerButton.material.color.getHex(),0xffc4e4);k.togglePower();assert.equal(k.powerButton.material.color.getHex(),0x775569);assert.equal(k.mode,'off');k.togglePower();assert.equal(k.powerButton.material.color.getHex(),0xffc4e4);
 k.activate();assert.equal(k.mode,'aquarium');k.activate();k.activate();assert.equal(k.mode,'desktop');k.togglePuzzle();assert.equal(k.mode,'puzzle');k.togglePuzzle();assert.equal(k.mode,'desktop');
}
console.log('PASS Rosewater rounded casing, equal bounds, pink illumination and same application controls');
