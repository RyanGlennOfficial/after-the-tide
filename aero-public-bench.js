/** Two original Aero public-seat shells fitted to the Classic bench anchor.
 * No route, collider, occupancy, quest, camera or persistence changes. */
import {createAeroMaterial} from './aero-materials.js';
export function createAeroPublicBench(THREE,variant,{lowCost=false}={}){
 if(!['willow','ocean'].includes(variant))throw new RangeError('Unknown public bench variant');
 const root=new THREE.Group();root.name='aero-public-bench-'+variant;root.userData.aeroBenchVariant=variant;
 const ocean=variant==='ocean';
 const ceramic=createAeroMaterial(THREE,'ceramic',{lowCost});
 const enamel=createAeroMaterial(THREE,'enamel',{lowCost});enamel.color.setHex(ocean?0x40a8c5:0x85c9b3);
 const glass=createAeroMaterial(THREE,'acrylic',{lowCost});glass.color.setHex(ocean?0x72d6f0:0xc5efda);glass.opacity=lowCost?.72:.63;
 const trim=createAeroMaterial(THREE,'brushedMetal',{lowCost});
 const add=(name,geo,mat,x,y,z,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.name=name;m.position.set(x,y,z);m.rotation.z=rz;root.add(m);return m;};
 const box=(name,mat,x,y,z,w,h,d)=>add(name,new THREE.BoxGeometry(w,h,d),mat,x,y,z);
 // Same seat top 0.57m, depth <0.9m, width <2.3m as the wooden original.
 box('seat deck',enamel,0,.515,-.04,1.98,.11,.68);
 for(const s of [-1,1]){
   const end=add('round seat edge',new THREE.CylinderGeometry(.34,.34,.11,12),enamel,s*.83,.515,-.04);end.scale.x=.43;
   // Broad sculptural ceramic pedestals with rounded outer contour.
   add('ceramic pedestal',new THREE.CapsuleGeometry(.14,.22,4,10),ceramic,s*.79,.25,-.03).scale.z=1.65;
   box('floor shoe',trim,s*.79,.055,-.03,.31,.11,.59);
   const arm=add('rounded end rail',new THREE.CapsuleGeometry(.052,.34,4,10),trim,s*1.05,.78,-.09,Math.PI/2);arm.rotation.set(Math.PI/2,0,0);
   box('back support',ceramic,s*.92,.86,-.36,.13,.59,.14);
 }
 // Two separate airy backrest panels; Ocean has an extra chrome divider,
 // Willow has a green-tinted shell. Both leave the original seated pose clear.
 for(const side of [-1,1]){
   const pane=add('translucent backrest',new THREE.CapsuleGeometry(.20,.69,4,12),glass,side*.52,.97,-.36,Math.PI/2);pane.scale.z=.25;pane.renderOrder=1;
 }
 if(ocean)box('ocean back seam',trim,0,.97,-.37,.038,.39,.10);
 return root;
}
