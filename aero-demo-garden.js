// B3 demonstration garden: original, bounded sculptural planting.
// Mount only on an already-collidable visitor planter; never add a map obstacle.
import {createAeroAquariumBubble} from './aero-aquarium-bubble.js?v=ratlaw-aero3';
import {createAeroMaterial} from './aero-materials.js';
import {createAeroKiosk} from './aero-kiosk.js?v=ratlaw-b120';
import {createAeroMascot} from './aero-mascot.js?v=ratlaw-aero1';
import {createAeroTerrarium} from './aero-terrarium.js?v=ratlaw-aero2';
import {createAeroBubbleMaterial} from './aero-bubble-material.js?v=ratlaw-aero2';
export const AERO_DEMO_GARDEN_ID='aero.demo-garden.willow';
export const AERO_BUBBLE_ID='aero.demo-garden.willow.bubbles';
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
 const aquarium=createAeroAquariumBubble(THREE,{lowCost,shell:globe,ring:arc});aquarium.position.copy(globe.position);root.add(aquarium);root.aeroAquarium=aquarium.aquarium;
 const viewStem=add(root,new THREE.CylinderGeometry(.08,.11,.72,10),trim,-1.34,.78,.48,'aquarium current switch stem');
 viewStem.material=viewStem.material.clone();viewStem.material.emissive.setHex(0x0a96b8);viewStem.material.emissiveIntensity=.04;root.aeroAquarium.currentSwitch=viewStem;
 const viewButton=add(root,new THREE.SphereGeometry(.11,12,8),ceramic,-1.49,1.15,.48,'aquarium viewing marker button');viewButton.material=viewButton.material.clone();viewButton.material.emissive.setHex(0x19a1b3);viewButton.material.emissiveIntensity=.22;root.aeroAquarium.marker=viewButton;
 // Individually modeled sunflowers; distinct heads, leaves and stems.
 for(const side of [-1,1]){
   const flower=new THREE.Group();flower.name=side<0?'sunflower west':'sunflower east';flower.position.set(side*.92,.40,.54);root.add(flower);
   const h=side<0?.95:1.08;
   add(flower,new THREE.CylinderGeometry(.023,.032,h,8),green,0,h/2,0,'stem');
   for(const s of [-1,1]){const leaf=add(flower,new THREE.SphereGeometry(1,8,6),green,s*.13,h*(s<0?.38:.60),0,'leaf');leaf.scale.set(.19,.055,.078);leaf.rotation.z=s*.55;}
   const head=new THREE.Group();head.position.set(0,h,0);head.rotation.y=side*.16;flower.add(head);
   add(head,new THREE.SphereGeometry(.095,12,8),dark,0,0,0,'flower center');
   const petals=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),yellow,10);petals.name='sunflower petals';const petalPose=new THREE.Object3D();for(let k=0;k<10;k++){const a=k*Math.PI*2/10;petalPose.position.set(Math.cos(a)*.155,Math.sin(a)*.155,0);petalPose.scale.set(.105,.058,.034);petalPose.rotation.z=a;petalPose.updateMatrix();petals.setMatrixAt(k,petalPose.matrix);}petals.computeBoundingBox();head.add(petals);
 }
 // A reachable, mounted release button sits on the east planter rim, within
 // the existing collider. The effect is entirely visitor-local and cosmetic.
 const dispenser=new THREE.Group();dispenser.name='bubble release';dispenser.position.set(1.39,.67,.58);root.add(dispenser);
 add(dispenser,new THREE.CylinderGeometry(.13,.16,.68,12),trim,0,.34,0,'release stem');
 const button=add(dispenser,new THREE.SphereGeometry(.15,12,8),ceramic,.10,.72,0,'release button');
 button.scale.set(.82,1,1);
 const nozzle=add(dispenser,new THREE.CylinderGeometry(.12,.10,.2,12),trim,0,.87,0,'bubble nozzle');
 const cloud=new THREE.Group();cloud.name='bubble cloud';root.add(cloud);cloud.visible=false;
 const fineFilm=createAeroBubbleMaterial(THREE,{lowCost}),economyFilm=lowCost?fineFilm:createAeroBubbleMaterial(THREE,{lowCost:true});
 let film=fineFilm,highDetail=!lowCost,lastReducedMotion=false;const bubbleMaterial=film.material;
 const bubbles=[];
 for(let i=0;i<(lowCost?5:8);i++){
   const mesh=add(cloud,new THREE.SphereGeometry(.12+(i%3)*.045,lowCost?10:16,lowCost?6:10),bubbleMaterial,1.39,1.64,.58,'floating bubble '+i);
   mesh.renderOrder=3;mesh.visible=false;bubbles.push(mesh);
 }
 let elapsed=0,active=false,generation=0;
 const stop=()=>{generation++;active=false;elapsed=0;cloud.visible=false;fineFilm.reset();economyFilm.reset();for(const mesh of bubbles)mesh.visible=false;button.scale.x=.82;};
 // Seed a small dispersed cloud immediately on the real release, so slow
 // devices visibly respond even before their next animation frame.
 const paint=(reducedMotion)=>{
   lastReducedMotion=reducedMotion;
   for(let i=0;i<bubbles.length;i++){
     const age=elapsed+.65-i*.07,mesh=bubbles[i];mesh.visible=(highDetail||i<5)&&age>=0&&age<2.6;
     if(!mesh.visible)continue;
     const u=age/2.6,ang=i*2.4;
     mesh.position.set(1.39-(.20+i*.045)*u+Math.cos(ang)*.36*u,1.64+(reducedMotion?.38:1.28)*u,.58+Math.sin(ang)*.38*u);
     mesh.scale.setScalar(Math.max(.1,Math.min(1,age*7,(2.6-age)*5)));
   }
 };
 root.aeroBubbles={
   id:AERO_BUBBLE_ID,button,cloud,get film(){return film},get highDetail(){return highDetail},
   setHighDetail(high){highDetail=!!high&&!lowCost;film=highDetail?fineFilm:economyFilm;for(const mesh of bubbles)mesh.material=film.material;if(active)paint(lastReducedMotion);},
   get active(){return active;},
   release({schedule=null,reducedMotion=false}={}){if(active)return false;active=true;elapsed=0;cloud.visible=true;button.scale.x=.60;paint(reducedMotion);const own=++generation;if(typeof schedule==='function')schedule(()=>{if(active&&generation===own)stop();},4500);return true;},
   tick(dt,{reducedMotion=false}={}){
     if(!active||!Number.isFinite(dt)||dt<=0)return;
     elapsed+=Math.min(dt,1);
     if(elapsed>=3.1){stop();return;}
     button.scale.x=elapsed<.25?.60:.82;
     film.advance(dt,{reducedMotion});
     paint(reducedMotion);
   },stop
 };
 // A deliberately fictional sky-fish mobile: original sculptural fish swim
 // along staggered overhead lanes above the globe, not wildlife exhibits.
 // The loop's vertical clearance avoids the sculpture, flowers and bubbles;
 // only the visible garden district advances it. Reduced motion holds pose.
 const aerial=new THREE.Group();aerial.name='fantasy aerial fish';root.add(aerial);
 aerial.userData={featureId:'aero.demo-garden.willow.sky-fish',fictional:true,route:'overhead elliptical lanes',minimumHeight:3.3};
 const fish=[];
 const fins=createAeroMaterial(THREE,'acrylic',{lowCost});
 for(let i=0;i<(lowCost?2:3);i++){
   const f=new THREE.Group();f.name='sky fish '+i;f.userData={fictional:true,id:'willow.sky-fish.'+i};aerial.add(f);
   const skin=new THREE.MeshStandardMaterial({color:[0x2ac8d1,0xf6b84c,0x86d2ac][i],roughness:.28,metalness:.08});
   const body=add(f,new THREE.SphereGeometry(1,lowCost?10:16,lowCost?6:10),skin,0,0,0,'fish body');body.scale.set(.32,.15,.12);
   const tail=new THREE.Group();tail.name='swimming tail';tail.position.x=-.28;f.add(tail);
   for(const side of [-1,1]){const fin=add(tail,new THREE.SphereGeometry(1,8,5),fins,-.10,side*.085,0,'tail lobe');fin.scale.set(.19,.07,.035);fin.rotation.z=-side*.51;}
   const dorsal=add(f,new THREE.SphereGeometry(1,8,5),fins,-.04,.13,0,'dorsal fin');dorsal.scale.set(.17,.10,.028);
   for(const side of [-1,1]){const eye=add(f,new THREE.SphereGeometry(.027,8,5),dark,.18,.04,side*.10,'eye');}
   fish.push({f,tail});
 }
 let skyTime=0;
 const poseFish=(still=false)=>{for(let i=0;i<fish.length;i++){
   const {f,tail}=fish[i],phase=skyTime*.53+i*Math.PI*2/fish.length,r=1.08+i*.09;
   f.position.set(Math.cos(phase)*r,3.66+i*.11+(still?0:Math.sin(phase*2)*.06),Math.sin(phase)*.78);
   // Local +X points along route tangent. All lanes remain over the planter.
   f.rotation.y=Math.atan2(-.78*Math.cos(phase),-r*Math.sin(phase));
   tail.rotation.y=still?0:Math.sin(skyTime*9+i)*.46;
 }};
 poseFish();
 root.aeroFish={id:aerial.userData.featureId,group:aerial,setHighDetail(high){fish.forEach(({f},i)=>f.visible=!!high||i<2);},get time(){return skyTime;},tick(dt,{reducedMotion=false,visible=true}={}){
   if(!visible||!Number.isFinite(dt)||dt<=0)return;
   if(!reducedMotion)skyTime+=Math.min(dt,.25);
   poseFish(reducedMotion);
 }};
 // The west rim terminal faces the open visitor deck, entirely above existing planter.
 const kiosk=createAeroKiosk(THREE,{lowCost,livingPortal:true,touch:typeof window!=='undefined'&&window.matchMedia?.('(pointer: coarse)').matches===true});kiosk.position.set(-1.13,.45,-.66);kiosk.rotation.y=-Math.PI/2;root.add(kiosk);root.aquaOS=kiosk.aquaOS;
 const guide=createAeroMascot(THREE,{lowCost});guide.position.set(0,.41,1.31);root.add(guide);root.aeroGuide=guide.guide;
 const terrarium=createAeroTerrarium(THREE,{lowCost});terrarium.position.set(1.10,.42,-.94);root.add(terrarium);root.aeroTerrarium=terrarium.terrarium;
 return root;
}
