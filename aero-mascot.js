// Original park guide, mounted within the existing Willow planter. Its local
// greeting has no inventory, wallet, network, quest or save-state effects.
import {createAeroMaterial} from './aero-materials.js';
export const AERO_MASCOT_ID='aero.demo-garden.willow.guide';
export function createAeroMascot(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name='Willow glass guide';root.userData={featureId:AERO_MASCOT_ID,fictional:true};
 const glass=createAeroMaterial(THREE,'acrylic',{lowCost});
 const enamel=createAeroMaterial(THREE,'ceramic',{lowCost});
 const face=new THREE.MeshStandardMaterial({color:0x1b6777,roughness:.45});
 const accent=new THREE.MeshStandardMaterial({color:0x76e6bf,roughness:.40,emissive:0x176d58,emissiveIntensity:.18});
 const ball=new THREE.SphereGeometry(1,lowCost?10:16,lowCost?6:10);
 const shape=(parent,mat,x,y,z,sx,sy,sz,name)=>{const m=new THREE.Mesh(ball,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.name=name;parent.add(m);return m};
 shape(root,enamel,0,.09,0,.24,.085,.19,'guide base');
 shape(root,glass,0,.36,0,.15,.20,.12,'guide body');
 const head=shape(root,glass,0,.67,0,.22,.24,.16,'guide head');head.renderOrder=3;
 for(const side of [-1,1]){
   shape(root,face,side*.069,.69,.143,.026,.039,.015,'guide eye');
   shape(root,enamel,side*.075,.19,.035,.062,.086,.075,'guide foot');
 }
 shape(root,accent,0,.61,.157,.046,.017,.011,'guide smile');
 const arm=new THREE.Group();arm.name='greeting arm';arm.position.set(.125,.43,0);root.add(arm);
 shape(arm,glass,.074,-.07,.01,.062,.12,.055,'guide forearm');
 shape(arm,enamel,.116,-.146,.023,.066,.062,.058,'guide hand');
 shape(root,glass,-.15,.34,0,.058,.12,.055,'guide resting arm');
 const light=shape(root,accent,0,.36,.105,.057,.057,.022,'guide status light');
 let active=false,elapsed=0,generation=0;
 const stop=()=>{generation++;active=false;elapsed=0;arm.rotation.z=0;light.scale.set(.057,.057,.022)};
 root.guide={id:AERO_MASCOT_ID,arm,light,get active(){return active;},greet({schedule=null,reducedMotion=false}={}){
   if(active)return false;active=true;elapsed=0;arm.rotation.z=reducedMotion?1.35:1.75;light.scale.set(.075,.075,.026);
   const own=++generation;if(typeof schedule==='function')schedule(()=>{if(active&&generation===own)stop()},5000);return true;
 },tick(dt,{visible=true,reducedMotion=false}={}){
   if(!visible){if(active)stop();return}if(!active||!Number.isFinite(dt)||dt<=0)return;
   elapsed+=Math.min(dt,.25);if(elapsed>=3.2){stop();return}
   arm.rotation.z=reducedMotion?1.35:1.75+Math.sin(elapsed*7)*.35;
 },stop};
 return root;
}
