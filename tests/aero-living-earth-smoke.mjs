import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createLivingEarth,createCloudGraphic,isLivingEarthCourt,EARTH_TOPICS,LIVING_EARTH_ID} from '../aero-living-earth.js';
const require=createRequire(import.meta.url),THREE=require('three');
const profile={kind:'court',name:'Canopy Rest Terrace',style:'planted'};
assert.ok(isLivingEarthCourt({id:'great-aviary'},profile));
assert.ok(!isLivingEarthCourt({id:'wildlands'},profile));
for(const lowCost of [false,true]){
 const root=createLivingEarth(THREE,{lowCost}),s=root.livingEarth;
 assert.equal(s.id,LIVING_EARTH_ID);
 assert.equal(s.selected,-1);assert.ok(s.earth.visible&&!s.shell.visible&&!s.interior.root.visible);assert.equal(s.icons.length,3);assert.ok(root.getObjectByName('Living Earth lesson indicator plaque'));assert.ok(s.icons.every(i=>i.position.x>1&&i.position.y>1.5));assert.equal(new Set(s.icons.map(i=>i.position.z)).size,3);
 const texture=createCloudGraphic(THREE,{lowCost});assert.ok(texture.image.data.some((v,i)=>i%4===3&&v>0));assert.ok(texture.image.data.some((v,i)=>i%4===3&&v===0));
 const a=s.angle,ca=s.cloudAngle;s.tick(.1);assert.ok(s.angle>a&&s.cloudAngle>ca);assert.notEqual(s.cloudAngle-ca,s.angle-a);
 for(let i=0;i<3;i++){assert.ok(s.observe().startsWith(EARTH_TOPICS[i].name));assert.equal(s.selected,i);assert.equal(s.icons[i].scale.x,1.33);assert.ok(!s.earth.visible&&s.shell.visible&&s.interior.root.visible);assert.equal(s.interior.groups.filter(g=>g.visible).length,1);assert.ok(s.interior.groups[i].visible);root.updateMatrixWorld(true);const inv=s.interior.root.matrixWorld.clone().invert();let n=0;s.interior.groups[i].traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position,m=inv.clone().multiply(o.matrixWorld);for(let k=0;k<a.count;k++){const v=new THREE.Vector3().fromBufferAttribute(a,k).applyMatrix4(m);assert.ok(v.length()<.65,'interior vertex beyond globe '+o.name);n++}});assert.ok(n>100);}
 const before=[s.selected,s.angle,s.cloudAngle,s.marker,s.icons[2].scale.x,s.interior.groups[2].children.length],oldGeo=s.earth.geometry,oldMap=s.cloud.material.map,oldFish=s.interior.groups[0].getObjectByName('fish body').geometry;let disposed=0;[oldGeo,oldMap,oldFish].forEach(r=>r.addEventListener('dispose',()=>disposed++));
 s.setHighDetail(false);assert.equal(s.highDetail,false);assert.equal(disposed,lowCost?0:3);assert.equal(s.earth.material.map.image.width,256);assert.equal(s.cloud.material.map.image.width,128);assert.equal(s.earth.geometry.parameters.radius,.65);assert.equal(s.shell.geometry.parameters.radius,.65);assert.equal(s.interior.groups[0].getObjectByName('fish body').geometry.parameters.widthSegments,10);assert.deepEqual([s.selected,s.angle,s.cloudAngle,s.marker,s.icons[2].scale.x,s.interior.groups[2].children.length],before);assert.ok(s.shell.visible&&s.interior.groups[2].visible);
 const lowGeo=s.earth.geometry;s.setHighDetail(false);assert.equal(s.earth.geometry,lowGeo);s.setHighDetail(true);assert.equal(s.highDetail,!lowCost);assert.equal(s.earth.material.map.image.width,lowCost?256:512);assert.equal(s.cloud.material.map.image.width,lowCost?128:256);assert.deepEqual([s.selected,s.angle,s.cloudAngle,s.marker,s.icons[2].scale.x,s.interior.groups[2].children.length],before);
 const t=s.angle;s.tick(.1,{reducedMotion:true});assert.equal(s.angle,t);assert.equal(s.selected,2);
 assert.match(s.observe(),/^Oceans:/);s.tick(.1,{visible:false});assert.equal(s.selected,-1);assert.equal(s.angle,.44);assert.equal(s.cloudAngle,.55);assert.ok(s.earth.visible&&!s.shell.visible&&!s.interior.root.visible);assert.ok(s.interior.groups.every(g=>!g.visible));
}
console.log('PASS Living Earth: original cloud layer, distinct topics, bounded physical habitat models, selector and reduced-motion/exit reset');
