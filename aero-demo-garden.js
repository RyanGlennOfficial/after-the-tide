// B3 demonstration garden: original, bounded sculptural planting.
// Mount only on an already-collidable visitor planter; never add a map obstacle.
import {createAeroMaterial} from './aero-materials.js';
export const AERO_DEMO_GARDEN_ID='aero.demo-garden.willow';
export function isAeroDemoGarden(region,rest){
 return region?.id==='wildlands'&&rest?.kind==='court'&&rest.name==='Willow Garden'&&rest.style==='planted';
}
export function createAeroDemoGarden(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=AERO_DEMO_GARDEN_ID;
 root.userData={aeroDemoGarden:true,featureId:AERO_DEMO_GARDEN_ID};
 const green=new THREE.MeshStandardMaterial({color:0x56863d,roughness:.83});
 const yellow=new THREE.MeshStandardMaterial({color:0xffc83c,roughness:.64});
 const dark=new THREE.MeshStandardMaterial({color:0x70431c,roughness:.87});
 const ceramic=createAeroMaterial(THREE,'ceramic',{lowCost});
 const acrylic=createAeroMaterial(THREE,'acrylic',{lowCost});
 const trim=createAeroMaterial(THREE,'brushedMetal',{lowCost});
 const add=(parent,geometry,material,x,y,z,name)=>{const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.name=name;parent.add(m);return m;};
 // Central sculpture sits above the existing shrub, never on the walkable route.
 const pedestal=add(root,new THREE.CylinderGeometry(.20,.30,.68,12),ceramic,0,1.12,0,'globe pedestal');
 const globe=add(root,new THREE.SphereGeometry(.43,lowCost?12:24,lowCost?8:16),acrylic,0,1.86,0,'glass globe');
 globe.renderOrder=2;
 const arc=add(root,new THREE.TorusGeometry(.45,.025,6,28),trim,0,1.86,0,'globe equator');
 arc.rotation.x=Math.PI/2;
 // Individually modeled sunflowers; distinct heads, leaves and stems.
 for(const side of [-1,1]){
   const flower=new THREE.Group();flower.name=side<0?'sunflower west':'sunflower east';flower.position.set(side*.92,.40,.54);root.add(flower);
   const h=side<0?.95:1.08;
   add(flower,new THREE.CylinderGeometry(.023,.032,h,8),green,0,h/2,0,'stem');
   for(const s of [-1,1]){const leaf=add(flower,new THREE.SphereGeometry(1,8,6),green,s*.13,h*(s<0?.38:.60),0,'leaf');leaf.scale.set(.19,.055,.078);leaf.rotation.z=s*.55;}
   const head=new THREE.Group();head.position.set(0,h,0);head.rotation.y=side*.16;flower.add(head);
   add(head,new THREE.SphereGeometry(.095,12,8),dark,0,0,0,'flower center');
   for(let k=0;k<10;k++){const a=k*Math.PI*2/10,p=add(head,new THREE.SphereGeometry(1,8,6),yellow,Math.cos(a)*.155,Math.sin(a)*.155,0,'petal');p.scale.set(.105,.058,.034);p.rotation.z=a;}
 }
 return root;
}
