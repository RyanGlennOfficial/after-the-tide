import {createFishingSession} from './fishing-session.js';
// Reusable visual/controller seam for an authored recreational site. It has no
// install path in production Classic; caller owns validated site/gear and input.
export function createFishingWorld({THREE,parent,siteId,ownerId,rodId,readContext,resolveSite,groundY,waterY}){
 const site=resolveSite(siteId);if(!site||![groundY,waterY].every(Number.isFinite))return null;
 const root=new THREE.Group();root.name='fishing-site-'+siteId;parent.add(root);
 const make=(color,roughness=.9)=>new THREE.MeshStandardMaterial({color,roughness});
 const wood=make(0x795d40),metal=make(0x464d4a),cream=make(0xf1dcc1),floatMat=new THREE.MeshStandardMaterial({color:0xff5b22,emissive:0x8a2b08,emissiveIntensity:.35,roughness:.8});
 const box=(name,x,y,z,w,h,d,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.name=name;m.position.set(x,y,z);root.add(m);return m};
 const [sx,sz]=site.stand;
 const marker=box('fishing-stand-marker',sx,groundY+.015,sz,1.1,.03,1.1,wood);
 box('rod-rest',sx-1.15,groundY+.45,sz,.12,.90,.12,wood);
 const rod=new THREE.Group();rod.name='visible-fishing-rod';root.add(rod);
 const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.018,.039,1.8,12),metal);shaft.position.y=.9;rod.add(shaft);
 const grip=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.30,12),wood);grip.position.y=.15;rod.add(grip);
 const reel=new THREE.Mesh(new THREE.TorusGeometry(.085,.027,8,20),cream);reel.position.set(.08,.38,0);rod.add(reel);
 const float=new THREE.Mesh(new THREE.SphereGeometry(.15,16,12),floatMat);float.name='visible-fishing-float';root.add(float);const floatBand=new THREE.Mesh(new THREE.CylinderGeometry(.145,.145,.045,16),cream);floatBand.position.y=.02;float.add(floatBand);
 const line=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,1,10),new THREE.MeshBasicMaterial({color:0xffefb7}));line.name='visible-fishing-line';root.add(line);
 let session=null,next=0,reeling=false;const stand=new THREE.Vector3(sx+.48,groundY+.86,sz+.22);const rest=new THREE.Vector3(sx-1.15,groundY+.9,sz);
 const sync=()=>{const s=session?.snapshot(),active=s&&!['cancelled','missed','released'].includes(s.phase),point=s?.floatPosition;
  rod.position.copy(active?stand:rest);let aim=new THREE.Vector3(0,1,.1);if(active&&point)aim.set(.32,1.1,1.3).normalize();rod.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),aim.normalize());
  float.visible=!!(active&&s.floatVisible&&point);line.visible=float.visible;if(float.visible){float.position.set(point[0],waterY+.17+(s.phase==='bite'?.04:0),point[1]);const tip=new THREE.Vector3(0,1.8,0).applyQuaternion(rod.quaternion).add(rod.position),delta=float.position.clone().sub(tip);line.position.copy(tip).addScaledVector(delta,.5);line.scale.y=Math.max(.01,delta.length());line.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());}
  return s??null;
 };
 function interact(target,allocatedSessionId){
  const s=session?.snapshot();if(!s||['released','cancelled','missed'].includes(s.phase)){
   session=createFishingSession({sessionId:allocatedSessionId??siteId+'.cast.'+(++next),ownerId,rodId,siteId,readContext,resolveSite});reeling=false;
  }else if(s.phase==='ready')session.cast(target);else if(s.phase==='bite')session.hook();else if(s.phase==='caught')session.release();
  return sync();
 }
 function reelHeld(on){reeling=on===true;return sync();}
 function tick(ms){session?.tick(ms,reeling);return sync();}
 function cancel(){session?.cancel();reeling=false;return sync();}
 function dispose(){cancel();parent.remove(root);root.traverse(o=>{o.geometry?.dispose?.();o.material?.dispose?.()});}
 sync();
 return Object.freeze({root,marker,rod,float,line,interact,reelHeld,tick,cancel,dispose,snapshot:()=>session?.snapshot()??null});
}
