import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroEarthGlobe,createEarthGraphic,AERO_EARTH_GLOBE_ID} from '../aero-earth-globe.js';
const THREE=createRequire(import.meta.url)('three');
for(const lowCost of [false,true]){
 const root=createAeroEarthGlobe(THREE,{lowCost}),s=root.earthGlobe,t=s.globe.material.map;
 assert.equal(root.name,AERO_EARTH_GLOBE_ID);assert.equal(root.userData.decorative,true);assert.equal(t.image.width,lowCost?256:512);
 assert.equal(s.atmosphere.name,'Earth atmospheric limb');assert.equal(s.atmosphere.geometry.parameters.radius,1.70);assert.equal(s.atmosphere.material.side,THREE.BackSide);assert.equal(s.atmosphere.material.depthWrite,false);assert.equal(s.atmosphere.material.depthTest,true);assert.equal(s.atmosphere.material.transparent,true);assert.equal(s.atmosphere.parent,s.axis);assert.ok(s.atmosphere.geometry.parameters.widthSegments<=(lowCost?24:48));
 const data=t.image.data;let land=0,ocean=0,ice=0;for(let i=0;i<data.length;i+=4){assert.equal(data[i+3],255);if(data[i]>200)ice++;else if(data[i+1]>data[i+2])land++;else ocean++}assert.ok(land>data.length/4*.15&&ocean>data.length/4*.4&&ice>0,'terrestrial graphic has oceans, land and ice');
 root.position.set(0,8.94,-2.65);root.updateMatrixWorld(true);let bounds=new THREE.Box3().setFromObject(root,true);assert.ok(bounds.min.y>5.6&&bounds.max.y<11.1);assert.ok(bounds.min.x>-2&&bounds.max.x<2);
 let angle=s.angle;s.tick(.1);assert.ok(s.angle>angle);angle=s.angle;s.tick(1000,{reducedMotion:true});s.tick(.1,{visible:false});s.tick(NaN);assert.equal(s.angle,angle);s.tick(1000);assert.ok(s.angle-angle<=.009);
 const pose=s.angle,mat=s.globe.material,limbMat=s.atmosphere.material,oldGeometry=s.globe.geometry,oldMap=s.globe.material.map,oldLimb=s.atmosphere.geometry;let disposed=0;for(const r of [oldGeometry,oldMap,oldLimb])r.addEventListener('dispose',()=>disposed++);
 s.setHighDetail(false);assert.equal(s.highDetail,false);assert.equal(s.angle,pose);assert.equal(s.globe.material,mat);assert.equal(s.atmosphere.material,limbMat);assert.equal(s.globe.geometry.parameters.radius,1.62);assert.equal(s.atmosphere.geometry.parameters.radius,1.70);assert.equal(s.globe.material.map.image.width,256);assert.equal(s.globe.geometry.parameters.widthSegments,24);assert.equal(disposed,lowCost?0:3);
 const geo=s.globe.geometry;s.setHighDetail(false);assert.equal(s.globe.geometry,geo);s.setHighDetail(true);assert.equal(s.highDetail,!lowCost);assert.equal(s.globe.material.map.image.width,lowCost?256:512);assert.equal(s.angle,pose);

}
console.log('PASS original bounded Earth globe graphic, support geometry, tilted axial rotation, bounded atmospheric limb, reduced motion, offscreen pause');
