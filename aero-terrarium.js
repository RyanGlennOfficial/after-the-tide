// B45/B78: original miniature flora and visit-local physical light/watering care.
// Everything is mounted over the existing planter; no new collider or save state.
import {createAeroMaterial} from './aero-materials.js';
export const AERO_TERRARIUM_ID='aero.demo-garden.willow.terrarium';
export function createAeroTerrarium(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name='Willow flora terrarium';root.userData={featureId:AERO_TERRARIUM_ID,fictional:true};
 const orb=new THREE.Group();orb.name='hovering flora sphere';orb.position.y=1.05;root.add(orb);
 const glass=createAeroMaterial(THREE,'acrylic',{lowCost});glass.opacity=lowCost?.28:.22;
 const trim=createAeroMaterial(THREE,'brushedMetal',{lowCost});
 const ceramic=createAeroMaterial(THREE,'ceramic',{lowCost});
 const soil=new THREE.MeshStandardMaterial({color:0x654a33,roughness:.9});
 const leafMat=new THREE.MeshStandardMaterial({color:0x528e32,roughness:.72});
 const lightMat=new THREE.MeshStandardMaterial({color:0x8ff0b8,emissive:0x1d9b68,emissiveIntensity:.06,roughness:.46});
 const dropMat=new THREE.MeshStandardMaterial({color:0x87e7ff,transparent:true,opacity:.7,depthWrite:false,roughness:.22});
 const add=(p,g,m,x,y,z,n)=>{const a=new THREE.Mesh(g,m);a.position.set(x,y,z);a.name=n;p.add(a);return a;};
 add(root,new THREE.CylinderGeometry(.26,.30,.10,16),ceramic,0,.07,0,'terrarium base');
 add(root,new THREE.CylinderGeometry(.065,.12,.45,12),trim,0,.32,0,'support stem');
 const ring=add(root,new THREE.TorusGeometry(.25,.026,8,24),lightMat,0,.56,0,'observation light ring');ring.rotation.x=Math.PI/2;
 const shell=add(orb,new THREE.SphereGeometry(.38,lowCost?12:24,lowCost?8:16),glass,0,0,0,'clear flora shell');shell.renderOrder=4;
 add(orb,new THREE.CylinderGeometry(.22,.16,.07,16),soil,0,-.23,0,'miniature soil island');
 // Instanced leaves, stems, tips and droplets keep the entire garden within its
 // existing 100-visible-mesh budget; individual poses are still spatially distinct.
 const plants=[],drops=[];
 const bulb=new THREE.SphereGeometry(1,lowCost?8:12,6);
 const stemBatch=new THREE.InstancedMesh(new THREE.CylinderGeometry(.009,.013,1,7),leafMat,3);
 const leafBatch=new THREE.InstancedMesh(bulb,leafMat,6);
 const tipBatch=new THREE.InstancedMesh(bulb,lightMat,3);
 const mistBatch=new THREE.InstancedMesh(new THREE.SphereGeometry(.017,8,6),dropMat,4);
 stemBatch.name='sprout stems';leafBatch.name='sprout leaves';tipBatch.name='new growth tips';mistBatch.name='mist droplets';mistBatch.renderOrder=3;
 for(const batch of [stemBatch,leafBatch,tipBatch,mistBatch]){batch.boundingSphere=new THREE.Sphere(new THREE.Vector3(),.38);orb.add(batch)}
 for(let i=0;i<3;i++){
  const angle=i*Math.PI*2/3,plant=new THREE.Group();plant.name='living sprout '+i;plant.position.set(Math.cos(angle)*.11,-.19,Math.sin(angle)*.11);orb.add(plant);plants.push(plant);
 }
 for(let i=0;i<4;i++){const a=new THREE.Object3D();a.name='mist droplet '+i;a.visible=false;orb.add(a);drops.push(a)}
 const dummy=new THREE.Object3D(),matrix=new THREE.Matrix4();
 function setPart(batch,index,plant,x,y,z,sx,sy,sz,rz=0){dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(0,0,rz);dummy.updateMatrix();matrix.multiplyMatrices(plant.matrix,dummy.matrix);batch.setMatrixAt(index,matrix)}
 const paintPlantBatches=()=>{for(let i=0;i<3;i++){const plant=plants[i],h=(.23+i*.035)*(1+growth*.075);plant.updateMatrix();setPart(stemBatch,i,plant,0,h/2,0,1,h,1);for(const side of [-1,1])setPart(leafBatch,i*2+(side>0?1:0),plant,side*.052,h*(side<0?.48:.75),0,.075,.028,.043,side*.48);setPart(tipBatch,i,plant,0,h,0,.037,.043,.031)}for(const b of [stemBatch,leafBatch,tipBatch])b.instanceMatrix.needsUpdate=true};
 let active=false,elapsed=0,generation=0,hoverTime=0,lit=false,growth=0,waterEligible=false;
 const paint=(still=false)=>{orb.position.y=1.05+(still?0:Math.sin(hoverTime*1.4)*.035);lightMat.emissiveIntensity=active?.85:lit?.48:.06;mistBatch.visible=active;for(let i=0;i<drops.length;i++){const a=drops[i],theta=i*Math.PI/2+elapsed*.7;a.visible=active;a.position.set(Math.cos(theta)*.245,still?.12:.18-Math.min(.30,elapsed*.085)+i*.012,Math.sin(theta)*.245);a.updateMatrix();mistBatch.setMatrixAt(i,a.matrix)}mistBatch.instanceMatrix.needsUpdate=true;for(let i=0;i<plants.length;i++)plants[i].rotation.z=active&&!still?Math.sin(elapsed*4+i)*.08:0;paintPlantBatches()};
 const stop=()=>{generation++;active=false;waterEligible=false;elapsed=0;hoverTime=0;paint(true)};
 const finish=()=>{if(active&&waterEligible&&lit)growth=Math.min(3,growth+1);stop()};
 const reset=()=>{lit=false;growth=0;stop()};
 root.terrarium={id:AERO_TERRARIUM_ID,orb,shell,ring,plants,drops,get active(){return active;},get intensity(){return lightMat.emissiveIntensity;},get lit(){return lit;},get growth(){return growth;},toggleLight(){if(active)return 'Wait for the mist to finish.';lit=!lit;paint(true);return lit?'Grow light on. Observe to water the sprouts.':'Grow light off.';},observe({schedule=null,reducedMotion=false}={}){
  if(active)return false;active=true;waterEligible=lit;elapsed=0;paint(reducedMotion);const own=++generation;
  if(typeof schedule==='function')schedule(()=>{if(active&&generation===own)finish()},6500);return true;
 },tick(dt,{visible=true,reducedMotion=false}={}){
  if(!visible){if(active||hoverTime||lit||growth)reset();return}if(!Number.isFinite(dt)||dt<=0)return;
  const step=Math.min(dt,.25);if(!reducedMotion)hoverTime+=step;if(active){elapsed+=step;if(elapsed>=4.5){finish();return}}paint(reducedMotion);
 },stop};
 paint(true);return root;
}
