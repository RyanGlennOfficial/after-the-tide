// Original Ratlaw gravity fountain illusion, confined to the existing wishing fountain basin.
// Does not change the standard drops, the wish transaction, collision, or presentation schedule.
export const GRAVITY_FOUNTAIN_ID='aero.moonlight.gravity-fountain';
export const GRAVITY_MARKER=Object.freeze({x:1.24,y:1.10,z:-.52});
export const GRAVITY_PATTERN_MARKER=Object.freeze({x:GRAVITY_MARKER.x,y:.80,z:GRAVITY_MARKER.z});
export function gravityWaterPoint(phase,ray,pattern='arc'){
 const u=((phase%1)+1)%1,a=ray*Math.PI/3;
 // Closed circuits: rise from the outer basin, curve over the upper bowl, return to the basin.
 // Keep all particles within radius 1.32 and above the existing water surface.
 const theta=u*Math.PI*2, r=pattern==='spiral'? .75+.48*Math.cos(theta):.83+.42*Math.cos(theta);
 const y=.74+1.55*Math.sin(Math.PI*u)**1.4;
 const twist=pattern==='spiral'?theta*2:Math.sin(theta)*.25;
 return [Math.cos(a+twist)*r,y,Math.sin(a+twist)*r];
}
export function createGravityFountain(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=GRAVITY_FOUNTAIN_ID;root.userData={featureId:GRAVITY_FOUNTAIN_ID,fictional:true,visitLocal:true};
 const trim=new THREE.MeshStandardMaterial({color:0xe1b3ce,emissive:0xc34784,emissiveIntensity:.25,metalness:.55,roughness:.31});
 const stem=new THREE.Mesh(new THREE.CylinderGeometry(.045,.08,.52,10),trim);stem.name='Gravity fountain pattern selector';stem.position.set(GRAVITY_PATTERN_MARKER.x,GRAVITY_PATTERN_MARKER.y,GRAVITY_PATTERN_MARKER.z);root.add(stem);
 const control=new THREE.MeshStandardMaterial({color:0x39bbf3,emissive:0x168fd8,emissiveIntensity:.55,roughness:.25});
 const marker=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),control);marker.name='Gravity fountain control';marker.position.set(GRAVITY_MARKER.x,GRAVITY_MARKER.y,GRAVITY_MARKER.z);root.add(marker);
 const glow=new THREE.MeshStandardMaterial({color:0x82e6ff,emissive:0x45b3fc,emissiveIntensity:.62,roughness:.2,metalness:.12,transparent:true,opacity:.87,depthWrite:false});
 const lanes=6,count=lowCost?36:60;
 const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(.044,10,7),glow,count);drops.name='Bounded upward and return water';drops.frustumCulled=false;root.add(drops);
 const obj=new THREE.Object3D();let active=false,time=0,pattern='arc';
 const paint=()=>{drops.visible=active;control.emissiveIntensity=active?1.15:.55;const spiral=pattern==='spiral';trim.emissiveIntensity=spiral&&active?1.1:.25;glow.color.setHex(spiral?0xe8b5ff:0x82e6ff);glow.emissive.setHex(spiral?0xb774e2:0x45b3fc);
  for(let n=0;n<count;n++){const ray=n%lanes,u=(Math.floor(n/lanes)/(count/lanes)+time*.36)%1,p=gravityWaterPoint(u,ray,pattern);obj.position.set(...p);obj.scale.set(.85,1.65,.85);obj.updateMatrix();drops.setMatrixAt(n,obj.matrix)}drops.instanceMatrix.needsUpdate=true;};
 const state={id:GRAVITY_FOUNTAIN_ID,root,marker,patternMarker:stem,drops,get pattern(){return pattern},get active(){return active},get time(){return time},
  toggle(){active=!active;time=0;pattern='arc';paint();return active?'Gravity Fountain: water climbs and returns to the basin.':'Gravity Fountain: normal fountain restored.'},
  selectPattern(){if(!active)return 'Turn on Gravity Fountain first.';pattern=pattern==='arc'?'spiral':'arc';time=0;paint();return pattern==='spiral'?'Gravity Fountain: spiral water rises and returns.':'Gravity Fountain: original water arches restored.'},
  tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(active||time!==0)this.reset();return}if(!active||reducedMotion||!Number.isFinite(dt)||dt<=0)return;time=(time+Math.min(dt,.1))%1000;paint()},
  reset(){active=false;time=0;pattern='arc';paint()}};
 paint();root.gravityFountain=state;return root;
}
