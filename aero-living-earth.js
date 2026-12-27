// B50: an original educational Earth model over the existing Canopy Rest Terrace.
// This is a stylized globe, not a geographic or meteorological map. No new saves/collision.
import {createEarthGraphic} from './aero-earth-globe.js';
export const LIVING_EARTH_ID='aero.great-aviary.living-earth';
export const EARTH_TOPICS=Object.freeze([
 {name:'Oceans',color:0x51c7ff,fact:'Oceans absorb and store much of the Sun’s heat. Currents move that heat around Earth.'},
 {name:'Forests',color:0x84f19c,fact:'Forests store carbon and provide habitat. Plants release water vapor that helps form clouds.'},
 {name:'Clouds',color:0xffefcf,fact:'Clouds consist of water droplets or ice crystals. As part of the water cycle, they can return water to the surface.'}
]);
export function isLivingEarthCourt(region,rest){return region?.id==='great-aviary'&&rest?.kind==='court'&&rest.name==='Canopy Rest Terrace'&&rest.style==='planted'}
export function createCloudGraphic(THREE,{lowCost=false}={}){
 const w=lowCost?128:256,h=w/2,data=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const lon=x/w*Math.PI*2,lat=(y/h-.5)*Math.PI;
  const wave=Math.sin(lon*6+Math.sin(lat*7)*2)+.52*Math.sin(lon*14-lat*11)+.35*Math.cos(lon*23+lat*16);
  const band=.55+.45*Math.cos(lat*6+lon*2);
  const alpha=Math.round(Math.min(1,Math.max(0,(wave-.30)*.65))*band*180*Math.cos(lat)**.4);
  data.set([235,249,255,alpha],(y*w+x)*4);
 }
 const texture=new THREE.DataTexture(data,w,h,THREE.RGBAFormat);texture.colorSpace=THREE.SRGBColorSpace;texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearFilter;texture.needsUpdate=true;return texture;
}
export function createLivingEarth(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=LIVING_EARTH_ID;root.userData={featureId:LIVING_EARTH_ID,educational:true,illustrative:true};
 const axis=new THREE.Group();axis.position.set(0,2.04,0);axis.rotation.z=-23.4*Math.PI/180;root.add(axis);
 const earth=new THREE.Mesh(new THREE.SphereGeometry(.65,lowCost?20:40,lowCost?12:24),new THREE.MeshStandardMaterial({map:createEarthGraphic(THREE,{lowCost}),roughness:.36,emissive:0x154564,emissiveIntensity:.20}));earth.name='Living Earth globe';axis.add(earth);
 const cloud=new THREE.Mesh(new THREE.SphereGeometry(.671,lowCost?20:40,lowCost?12:24),new THREE.MeshBasicMaterial({map:createCloudGraphic(THREE,{lowCost}),transparent:true,opacity:.82,depthWrite:false}));cloud.name='Illustrated moving cloud layer';cloud.renderOrder=2;axis.add(cloud);
 const trim=new THREE.MeshStandardMaterial({color:0xb0e6e8,metalness:.6,roughness:.25});
 const meridian=new THREE.Mesh(new THREE.TorusGeometry(.73,.027,8,40),trim);axis.add(meridian);
 const stem=new THREE.Mesh(new THREE.CylinderGeometry(.065,.11,.55,12),trim);stem.position.set(0,1.04,0);root.add(stem);
 const ringMat=new THREE.MeshStandardMaterial({color:0x51c7ff,emissive:0x51c7ff,emissiveIntensity:.25,roughness:.3});
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.73,.038,8,40),ringMat);ring.position.y=1.31;ring.rotation.x=Math.PI/2;root.add(ring);
 const controlStem=new THREE.Mesh(new THREE.CylinderGeometry(.06,.10,.73,10),trim);controlStem.position.set(1.48,.69,.42);root.add(controlStem);
 const controlMat=new THREE.MeshStandardMaterial({color:0x51c7ff,emissive:0x51c7ff,emissiveIntensity:.5,roughness:.3});
 const marker=new THREE.Mesh(new THREE.SphereGeometry(.13,12,8),controlMat);marker.name='Living Earth lesson selector';marker.position.set(1.48,1.10,.42);root.add(marker);
 // Three distinguishable 3D lesson icons: a blue droplet, a green leaf, a white cloud.
 const icons=[];
 // The indicator plaque faces the reachable selector side rather than hiding behind the Classic planter.
 const plaque=new THREE.Mesh(new THREE.BoxGeometry(.10,.32,1.32),new THREE.MeshStandardMaterial({color:0x173e45,roughness:.42,metalness:.15}));
 plaque.name='Living Earth lesson indicator plaque';plaque.position.set(1.05,1.53,0);root.add(plaque);
 const plaqueLeg=new THREE.Mesh(new THREE.CylinderGeometry(.037,.065,.79,8),trim);plaqueLeg.position.set(1.05,.97,0);root.add(plaqueLeg);
 const iconMat=EARTH_TOPICS.map(t=>new THREE.MeshStandardMaterial({color:t.color,emissive:t.color,emissiveIntensity:.12,roughness:.45}));
 for(let i=0;i<3;i++){
  const a=new THREE.Group();a.name=EARTH_TOPICS[i].name;a.position.set(1.13,1.53,(i-1)*.41);a.rotation.y=Math.PI/2;root.add(a);icons.push(a);
  if(i===0){const m=new THREE.Mesh(new THREE.SphereGeometry(.105,12,8),iconMat[i]);m.scale.set(.72,1.25,.72);a.add(m)}
  if(i===1){const m=new THREE.Mesh(new THREE.SphereGeometry(.12,12,8),iconMat[i]);m.scale.set(.5,1.2,.3);m.rotation.z=-.6;a.add(m)}
  if(i===2)for(const [x,y,r] of [[-.075,0,.067],[0,.037,.09],[.075,0,.067]]){const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,7),iconMat[i]);m.position.set(x,y,0);a.add(m)}
 }
 let selected=-1,angle=.44,cloudAngle=.55;
 const paint=()=>{earth.rotation.y=angle;cloud.rotation.y=cloudAngle;const color=EARTH_TOPICS[Math.max(0,selected)].color;ringMat.color.setHex(color);ringMat.emissive.setHex(color);ringMat.emissiveIntensity=selected<0?.25:.8;controlMat.color.setHex(color);controlMat.emissive.setHex(color);for(let i=0;i<icons.length;i++){icons[i].scale.setScalar(i===selected?1.33:1);iconMat[i].emissiveIntensity=i===selected?.95:.12;}cloud.material.opacity=selected===2?1:.82;};
 const reset=()=>{selected=-1;angle=.44;cloudAngle=.55;paint()};
 const state={id:LIVING_EARTH_ID,root,earth,cloud,ring,marker,icons,get selected(){return selected},get angle(){return angle},get cloudAngle(){return cloudAngle},
  observe(){selected=(selected+1)%EARTH_TOPICS.length;paint();const topic=EARTH_TOPICS[selected];return topic.name+': '+topic.fact;},
  tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(selected!==-1||angle!==.44||cloudAngle!==.55)reset();return}if(reducedMotion||!Number.isFinite(dt)||dt<=0)return;const step=Math.min(dt,.1);angle=(angle+step*.075)%(Math.PI*2);cloudAngle=(cloudAngle+step*.105)%(Math.PI*2);paint()},reset};
 reset();root.livingEarth=state;return root;
}
