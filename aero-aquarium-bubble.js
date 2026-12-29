// Original fantasy micro-aquarium contained inside the existing Willow globe.
// The exhibit is local cosmetic sculpture, not an animal exhibit or reward.
export const AERO_AQUARIUM_BUBBLE_ID='aero.demo-garden.willow.aquarium-bubble';
export function createAeroAquariumBubble(THREE,{lowCost=false,shell,ring}={}){
 const root=new THREE.Group();root.name=AERO_AQUARIUM_BUBBLE_ID;root.userData={fictional:true,featureId:AERO_AQUARIUM_BUBBLE_ID};
 const count=lowCost?2:3,fish=[],sphere=new THREE.SphereGeometry(1,lowCost?10:16,lowCost?6:10);
 const eyeMat=new THREE.MeshStandardMaterial({color:0x102a40,roughness:.4});
 ring.material=ring.material.clone();ring.material.emissive.setHex(0x0a96b8);ring.material.emissiveIntensity=.04;
 function mesh(group,geom,mat,x,y,z,sx,sy,sz,name){const m=new THREE.Mesh(geom,mat);m.name=name;m.position.set(x,y,z);m.scale.set(sx,sy,sz);group.add(m);return m;}
 for(let i=0;i<count;i++){
   const f=new THREE.Group();f.name='aquarium fish '+i;f.scale.setScalar(.85);root.add(f);
   const skin=new THREE.MeshStandardMaterial({color:[0xff9e39,0x2bdddd,0xf08eaa][i],roughness:.32,metalness:.03,emissive:[0x331705,0x004747,0x330b24][i],emissiveIntensity:.20});
   mesh(f,sphere,skin,0,0,0,.106,.062,.044,'body');
   const tail=mesh(f,sphere,skin,-.132,0,0,.058,.071,.021,'tail');tail.rotation.z=-.25;
   for(const z of [-.037,.037])mesh(f,sphere,eyeMat,.063,.022,z,.012,.012,.008,'eye');
   fish.push({f,tail,skin});
 }
 let elapsed=0,active=false,generation=0,time=0,current=1;
 const currentGlow=()=>current===1?.04:.42;
 const updateRing=()=>{ring.material.emissive.setHex(current===1?0x0a96b8:0x8754e0);ring.material.emissiveIntensity=active?.75:currentGlow();const switchMat=root.aquarium?.currentSwitch?.material;if(switchMat){switchMat.emissive.copy(ring.material.emissive);switchMat.emissiveIntensity=currentGlow();}};
 const pose=still=>{for(let i=0;i<fish.length;i++){
   const {f,tail}=fish[i],a=time*(.65+i*.12)+i*Math.PI*2/count,r=.135+i*.012;
   f.position.set(Math.cos(a)*r,(i-(count-1)/2)*.12+(still?0:Math.sin(a*2)*.018),Math.sin(a)*r);
   // Fish local +X leads tangentially around the globe, never along the radius.
   f.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a))+(current<0?Math.PI:0);
   tail.rotation.y=still?0:Math.sin(time*13+i)*.48;
 }};
 function stop(){generation++;active=false;elapsed=0;updateRing();for(const {skin} of fish)skin.emissiveIntensity=.20;}
 pose(true);
 root.aquarium={id:AERO_AQUARIUM_BUBBLE_ID,fish,shell,ring,root,setHighDetail(high){fish.forEach(({f},i)=>f.visible=!!high||i<2);},get time(){return time;},get active(){return active;},get current(){return current;},
   toggleCurrent({reducedMotion=false}={}){if(active)return false;current=-current;updateRing();pose(reducedMotion);return true;},
   observe({schedule=null,reducedMotion=false}={}){if(active)return false;active=true;elapsed=0;updateRing();for(const {skin} of fish)skin.emissiveIntensity=.65;pose(reducedMotion);const own=++generation;if(typeof schedule==='function')schedule(()=>{if(active&&generation===own)stop()},4500);return true;},
   tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(active)stop();if(current!==1){current=1;updateRing();pose(reducedMotion);}return;}if(!Number.isFinite(dt)||dt<=0)return;if(!reducedMotion)time+=Math.min(dt,.25)*current;pose(reducedMotion);if(active){elapsed+=Math.min(dt,1);if(elapsed>=3.5)stop();}},
   stop};
 return root;
}
