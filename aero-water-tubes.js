// A bounded, original floating waterway demonstration. All physical supports
// are contained inside the existing Ocean Rest planter collider; paths arch
// above visitor head height, with no new route obstruction or save state.
export const WATER_TUBES_ID='aero.ocean-rest.water-tubes';
export const WATER_TUBES_MARKER=Object.freeze({x:-1.38,y:1.13,z:-.44});
export function isWaterTubesCourt(region,rest){return region?.id==='world-ocean'&&rest?.kind==='court'&&rest?.name==='Ocean Rest Court'}
export function waterTubePath(THREE){
 // Two opposed curved lines connect shared east and west exchange nodes to
 // form one closed recirculation circuit with no teleport/discontinuity.
 return new THREE.CatmullRomCurve3([[-2.6,3.22,0],[-1.4,3.65,-1.65],[0,4.04,-1.87],[1.4,3.65,-1.65],[2.6,3.22,0],[1.4,3.48,1.65],[0,3.74,1.87],[-1.4,3.48,1.65]].map(p=>new THREE.Vector3(...p)),true,'catmullrom',.5);
}
export function createWaterTubes(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=WATER_TUBES_ID;root.userData={featureId:WATER_TUBES_ID,fictional:true,visitLocal:true,prototype:true};
 const curve=waterTubePath(THREE),radius=.31;
 const trim=new THREE.MeshStandardMaterial({color:0xc0e9e6,metalness:.56,roughness:.28});
 const seal=new THREE.MeshStandardMaterial({color:0x168b96,metalness:.25,roughness:.32});
 const water=new THREE.MeshStandardMaterial({color:0x53cfe6,emissive:0x155d83,emissiveIntensity:.15,transparent:true,opacity:.20,roughness:.17,metalness:.05,depthWrite:false,side:THREE.DoubleSide});
 const body=new THREE.Mesh(new THREE.TubeGeometry(curve,lowCost?64:112,radius,lowCost?8:14,true),water);body.name='Recirculating transparent water tubes';body.renderOrder=6;root.add(body);
 const lineMaterial=new THREE.MeshBasicMaterial({color:0xd4ffff,transparent:true,opacity:.46,depthWrite:false});
 // Thin glass rim bands reveal the transparent sections against the sky.
 for(let i=0;i<12;i++){const u=i/12,p=curve.getPointAt(u),t=curve.getTangentAt(u);const band=new THREE.Mesh(new THREE.TorusGeometry(radius,.024,6,lowCost?12:18),i%3===0?seal:lineMaterial);band.position.copy(p);band.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),t);root.add(band);}
 // Supports rise only inside the existing rigid planter. Braced arms meet
 // the two visibly shared end chambers above the visitor head clearance.
 const rod=(a,b,r,mat)=>{const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),d=q.clone().sub(p);const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),10),mat);m.position.copy(p).add(q).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());root.add(m);return m};
 const chambers=[];for(const side of [-1,1]){const center=[side*2.6,3.22,0];rod([side*1.1,.39,-.12],[side*1.1,2.80,-.12],.055,trim);rod([side*1.1,2.80,-.12],center,.045,trim);const sphere=new THREE.Mesh(new THREE.SphereGeometry(.43,lowCost?12:20,lowCost?8:14),water);sphere.position.set(...center);sphere.renderOrder=7;root.add(sphere);chambers.push(sphere);const cuff=new THREE.Mesh(new THREE.TorusGeometry(.43,.041,8,20),trim);cuff.position.copy(sphere.position);cuff.rotation.y=Math.PI/2;root.add(cuff);}
 const markerMat=new THREE.MeshStandardMaterial({color:0x4edeea,emissive:0x24bbdc,emissiveIntensity:.5,roughness:.27});rod([WATER_TUBES_MARKER.x,.40,WATER_TUBES_MARKER.z],[WATER_TUBES_MARKER.x,1.03,WATER_TUBES_MARKER.z],.05,trim);const marker=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),markerMat);marker.position.set(WATER_TUBES_MARKER.x,WATER_TUBES_MARKER.y,WATER_TUBES_MARKER.z);marker.name='Waterway flow control';root.add(marker);
 const eyeMat=new THREE.MeshBasicMaterial({color:0x173744}),pale=new THREE.MeshStandardMaterial({color:0xe2faf1,roughness:.45});
 const fish=[];for(let i=0;i<(lowCost?4:7);i++){const f=new THREE.Group();f.name='Original water tube fish '+i;const mat=new THREE.MeshStandardMaterial({color:[0xf6bb55,0x49c5e3,0xe98691,0x82d998][i%4],roughness:.35,emissive:0x243a3a,emissiveIntensity:.18});const fishBody=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),mat);fishBody.scale.set(.085,.082,.17);f.add(fishBody);const tail=new THREE.Mesh(new THREE.ConeGeometry(.09,.13,3),pale);tail.position.z=-.18;tail.rotation.x=-Math.PI/2;f.add(tail);for(const side of [-1,1]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.016,8,6),eyeMat);eye.position.set(side*.065,.025,.105);f.add(eye)}f.renderOrder=1;root.add(f);fish.push({f,tail});}
 let elapsed=0,paused=false;const paint=()=>{for(let i=0;i<fish.length;i++){const u=(i/fish.length+elapsed*.075)%1,o=fish[i];o.f.position.copy(curve.getPointAt(u));o.f.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),curve.getTangentAt(u));o.tail.rotation.y=Math.sin(elapsed*10+i*1.3)*.32;}markerMat.emissiveIntensity=paused?.18:.75;};
 const state={id:WATER_TUBES_ID,root,curve,body,chambers,marker,fish,get elapsed(){return elapsed},get paused(){return paused},toggle(){paused=!paused;paint();return paused?'Waterways: observation flow paused.':'Waterways: recirculation restored.'},tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(elapsed!==0||paused)this.reset();return}if(paused||reducedMotion||!Number.isFinite(dt)||dt<=0)return;elapsed=(elapsed+Math.min(dt,.1))%400;paint()},reset(){elapsed=0;paused=false;paint()}};paint();root.waterTubes=state;return root;
}
