import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroDemoGarden} from '../aero-demo-garden.js';
import {createAeroWildlifeBubble} from '../aero-bubble-wildlife.js';
import {createSwimPocket} from '../aero-swim-pocket.js';
import {createTransitBubble} from '../aero-bubble-transit.js';
const require=createRequire(import.meta.url),THREE=require('three');
const g=createAeroDemoGarden(THREE),station=g.aeroBubbles,fish=g.aeroFish,aquarium=g.aeroAquarium;
const globe=g.getObjectByName('glass globe');const id=station.id;
assert.ok(station.release());assert.equal(station.cloud.children.filter(m=>m.visible).length,8);station.tick(.15);const phase=station.film.phase;
station.setHighDetail(false);fish.setHighDetail(false);aquarium.setHighDetail(false);
assert.equal(station.active,true);assert.equal(station.id,id);assert.equal(station.cloud.children.filter(m=>m.visible).length,5);assert.ok(station.film.material.isMeshStandardMaterial);assert.equal(fish.group.children.filter(m=>m.visible).length,2);assert.equal(aquarium.fish.filter(m=>m.f.visible).length,2);assert.ok(globe.visible&&station.button.visible&&aquarium.marker.visible);
station.setHighDetail(true);fish.setHighDetail(true);aquarium.setHighDetail(true);assert.equal(station.film.phase,phase);assert.equal(station.cloud.children.filter(m=>m.visible).length,8);assert.equal(fish.group.children.filter(m=>m.visible).length,3);assert.equal(aquarium.fish.filter(m=>m.f.visible).length,3);station.stop();assert.equal(station.active,false);
for(const species of ['fish','penguin','jelly']){const b=createAeroWildlifeBubble(THREE,{species}),w=b.wildlifeBubble;w.tick(.2);const before=w.actor.position.clone(),geom=w.shell.geometry,material=w.shell.material;w.setHighDetail(false);assert.ok(w.shell.visible&&w.actor.visible);assert.ok(w.shell.geometry.attributes.position.count<geom.attributes.position.count);assert.equal(w.shell.geometry.parameters.radius,geom.parameters.radius);assert.ok(w.shell.material.isMeshStandardMaterial);assert.deepEqual(w.actor.position.toArray(),before.toArray());w.setHighDetail(true);assert.equal(w.shell.geometry,geom);assert.equal(w.shell.material,material);}
const swim=createSwimPocket(THREE),canopy=swim.canopy.geometry,scale=swim.canopy.scale.toArray();swim.setHighDetail(false);assert.ok(swim.canopy.visible&&swim.ring.visible&&swim.plaque.visible);assert.deepEqual(swim.canopy.scale.toArray(),scale);assert.ok(swim.canopy.geometry.attributes.position.count<canopy.attributes.position.count);assert.equal(swim.fish.filter(f=>f.visible).length,4);swim.setHighDetail(true);assert.equal(swim.canopy.geometry,canopy);assert.equal(swim.fish.filter(f=>f.visible).length,8);
const cabin=createTransitBubble(THREE),shell=cabin.getObjectByName('Transit bubble shell'),fine=shell.geometry;cabin.setHighDetail(false);assert.ok(shell.visible&&cabin.getObjectByName('bubble-window-trim').visible);assert.equal(shell.geometry.parameters.radius,fine.parameters.radius);assert.ok(shell.geometry.attributes.position.count<fine.attributes.position.count);cabin.setHighDetail(true);assert.equal(shell.geometry,fine);
console.log('PASS reversible economy bubble shed, signature shell/physical controls and motion state retained');
