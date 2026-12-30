// AERO-BUB-024: original bounded transparent terrain cross-section.
// Visual-only demonstration; the caller must supply an existing safe collider.
// Water/fish and grass occupy disjoint vertical ranges, not walkable water.
export const UNDERGRASS_ID='aero.undergrass.window';
export const UNDERGRASS_BOUNDS=Object.freeze({halfX:1.25,halfZ:.76,bottom:.38,waterTop:1.12,grassBottom:1.17,grassTop:1.25});
export function undergrassFishPose(i,elapsed,count){
 const lower=i%2===1, direction=lower?-1:1;
 const phase=i/count*Math.PI*2+elapsed*direction*(lower?.32:.64);
 const rx=lower?.77:.88,rz=lower?.39:.47;
 return {x:rx*Math.sin(phase),y:(lower?.58:.91)+.055*Math.sin(phase*1.7+i),z:rz*Math.cos(phase),heading:Math.atan2(direction*rx*Math.cos(phase),-direction*rz*Math.sin(phase)),depth:lower?'lower':'upper'};
}
export function createUndergrass(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=UNDERGRASS_ID;root.userData={featureId:UNDERGRASS_ID,fictional:true,visualOnly:true,prototype:true};
 const b=UNDERGRASS_BOUNDS,box=(name,w,h,d,mat,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.name=name;m.position.set(x,y,z);root.add(m);return m};
 const trim=new THREE.MeshStandardMaterial({color:0xceeae1,metalness:.50,roughness:.25});
 const seal=new THREE.MeshStandardMaterial({color:0x196c78,roughness:.35});
 const bottom=new THREE.MeshStandardMaterial({color:0x1d827f,roughness:.5,emissive:0x073f4a,emissiveIntensity:.27});
 const water=new THREE.MeshBasicMaterial({color:0x4ecce7,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide});
 const glass=new THREE.MeshStandardMaterial({color:0xb8f9ef,transparent:true,opacity:.23,roughness:.16,depthWrite:false,side:THREE.DoubleSide});
 const grass=new THREE.MeshStandardMaterial({color:0x79bd41,roughness:.72});
 box('deep water cell floor',2.5,.07,1.52,bottom,0,b.bottom,0);
 // A sandy shallow shelf and a dark central channel give depth a visible scale.
 const sand=new THREE.MeshStandardMaterial({color:0x92cfb8,roughness:.76});
 const stem=new THREE.MeshStandardMaterial({color:0x267d72,roughness:.55});
 const pebble=new THREE.MeshStandardMaterial({color:0x578d89,roughness:.72});
 for(const x of [-1.01,1.01]){
  box('underwater sandy shelf',.29,.045,1.37,sand,x,.435,0);
  for(let j=0;j<(lowCost?3:5);j++){
   const stone=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),pebble);
   stone.name='channel pebble';stone.scale.set(.065,.033,.05);stone.position.set(x,.472,-.51+j*.24);root.add(stone);
   const leaf=new THREE.Mesh(new THREE.ConeGeometry(.042,.25,5),stem);
   leaf.name='submerged vegetation';leaf.rotation.z=(j%2?1:-1)*.24;leaf.position.set(x,.54,-.55+j*.24);root.add(leaf);
  }
 }
 const stripe=new THREE.MeshBasicMaterial({color:0x3aaab7,transparent:true,opacity:.38,depthWrite:false});
 for(const side of [-1,1])box('deep water depth sightline',2.28,.018,.022,stripe,0,.75,side*.735).renderOrder=5;

 const surface=box('water surface below lawn',2.38,.015,1.40,water,0,b.waterTop,0);surface.renderOrder=4;
 const top=box('transparent ground observation window',1.58,.04,1.05,glass,0,1.20,0);top.renderOrder=5;
 for(const side of [-1,1]){
  box('grass lawn strip',.44,.08,1.50,grass,side*1.02,1.21,0);
  box('grass lawn strip',1.58,.08,.225,grass,0,1.21,side*.6375);
  box('water side window',2.40,.72,.025,glass,0,.77,side*.748).renderOrder=6;
  box('water end window',.025,.72,1.42,glass,side*1.238,.77,0).renderOrder=6;
  box('upper terrain rim',2.5,.065,.055,trim,0,1.17,side*.735);
  box('lower terrain rim',2.5,.065,.055,seal,0,.42,side*.735);
  for(const z of [-.735,.735])box('terrain corner support',.055,.82,.055,trim,side*1.22,.80,z);
 }
 // Short graphic blades emphasize grass rather than a generic aquarium.
 const blades=new THREE.InstancedMesh(new THREE.ConeGeometry(.035,.15,3),grass,lowCost?24:48);blades.name='lawn blades';let dummy=new THREE.Object3D();for(let i=0;i<blades.count;i++){const side=i%2?1:-1;dummy.position.set(side*(.86+((i*13)%31)/100),1.31,-.65+((i*17)%131)/100);dummy.rotation.set(0,i*1.7,(i%3-1)*.12);dummy.updateMatrix();blades.setMatrixAt(i,dummy.matrix)}root.add(blades);
 const fish=[];const colors=[0xffb453,0x4094d8,0xff786e,0x76d8e9,0xeeeead,0x717edc];const eyes=new THREE.MeshBasicMaterial({color:0x17363f});
 for(let i=0;i<(lowCost?3:6);i++){const f=new THREE.Group();f.name='undergrass fantasy fish '+i;const mat=new THREE.MeshStandardMaterial({color:colors[i%colors.length],roughness:.42,emissive:0x183c3e,emissiveIntensity:.17});const body=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),mat);body.scale.set(.07,.075,.135);f.add(body);const tail=new THREE.Mesh(new THREE.ConeGeometry(.075,.10,3),mat);tail.position.z=-.15;tail.rotation.x=-Math.PI/2;f.add(tail);for(const side of [-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.014,8,6),eyes);e.position.set(side*.055,.02,.08);f.add(e)}root.add(f);fish.push({f,tail,depth:i%2?'lower':'upper'})}
 let time=0,paused=false; const markerMat=new THREE.MeshStandardMaterial({color:0xa7fff2,emissive:0x32d7c9,emissiveIntensity:.65,roughness:.25}); const marker=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),markerMat);marker.name='Undergrass observation control';marker.position.set(0,1.41,.62);root.add(marker);
 const paint=()=>{for(let i=0;i<fish.length;i++){const p=undergrassFishPose(i,time,fish.length);fish[i].f.position.set(p.x,p.y,p.z);fish[i].f.rotation.y=p.heading;fish[i].tail.rotation.y=Math.sin(time*9+i)*.25}};
 const state={id:UNDERGRASS_ID,root,fish,surface,top,marker,get paused(){return paused},toggle(){paused=!paused;markerMat.emissiveIntensity=paused?.13:.65;return paused?'Undergrass: observation flow paused.':'Undergrass: water life in motion.'},get time(){return time},tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(time||paused)this.reset();return}if(paused||reducedMotion||!Number.isFinite(dt)||dt<=0)return;time=(time+Math.min(dt,.1))%360;paint()},reset(){time=0;paused=false;markerMat.emissiveIntensity=.65;paint()}};paint();root.undergrass=state;return root;
}
