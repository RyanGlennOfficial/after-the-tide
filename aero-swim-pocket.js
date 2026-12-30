// AERO-BUB-023 / FA-096: bounded, visit-local water/air movement.
// No park coordinates, persistence, rewards or multiplayer state are owned here.
export const SWIM_POCKET_ID='aero.ocean.swim-pocket';
export const SWIM_BOUNDS=Object.freeze({minX:-3.25,maxX:3.25,minY:.85,maxY:4.35,minZ:-4.3,maxZ:4.3});
export const SWIM_SURFACE_Y=3.22;
export const swimMedium=y=>Number.isFinite(y)&&y>=SWIM_SURFACE_Y?'air':'water';
export const SWIM_ENTRY=Object.freeze({x:0,y:1.65,z:-3.35,yaw:0,pitch:0});
export const SWIM_EXIT=Object.freeze({x:0,y:1.65,z:-4.05});
export const SWIM_OBSTACLES=Object.freeze([{x:-2.0,z:1.45,r:.55,bottom:.4,top:2.5},{x:2.0,z:1.45,r:.55,bottom:.4,top:2.5}]);
const radius=.26,clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
const finite=n=>Number.isFinite(n)?n:0;
export function swimWalkable(x,y,z){
 if(![x,y,z].every(Number.isFinite))return false;
 const b=SWIM_BOUNDS;if(x<b.minX||x>b.maxX||y<b.minY||y>b.maxY||z<b.minZ||z>b.maxZ)return false;
 return !SWIM_OBSTACLES.some(o=>y+radius>o.bottom&&y-radius<o.top&&Math.hypot(x-o.x,z-o.z)<o.r+radius);
}
export function canReturnFromPocket(p){return Math.hypot(p.x-SWIM_EXIT.x,p.y-SWIM_EXIT.y,p.z-SWIM_EXIT.z)<=1.15}
export function createSwimMovement(){
 let position={...SWIM_ENTRY},active=false,returnPose=null;
 return {get active(){return active},get position(){return {...position}},get returnPose(){return returnPose&&{...returnPose}},
 enter(pose){if(active||!pose||![pose.x,pose.z,pose.yaw,pose.pitch,pose.zone].every(Number.isFinite)||!Number.isInteger(pose.zone)||pose.zone<0)return false;returnPose={...pose};position={...SWIM_ENTRY};active=true;return true},
 look(yaw,pitch){if(!active||!Number.isFinite(yaw)||!Number.isFinite(pitch))return false;position.yaw=yaw;position.pitch=clamp(pitch,-1.2,1.2);return true},
 step(dt,{forward=0,strafe=0,vertical=0,turn=0}={}){if(!active||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(.075,dt);position.yaw+=clamp(finite(turn),-1,1)*1.7*dt;const f=clamp(finite(forward),-1,1),s=clamp(finite(strafe),-1,1),v=clamp(finite(vertical),-1,1),a=position.yaw,p=position.pitch;let dx=Math.sin(a)*Math.cos(p)*f-Math.cos(a)*s,dy=Math.sin(p)*f+v,dz=Math.cos(a)*Math.cos(p)*f+Math.sin(a)*s;const scale=2.55*dt/Math.max(1,Math.hypot(dx,dy,dz));dx*=scale;dy*=scale;dz*=scale;
 // Split axes, limiting each step to prevent tunneling through solid props.
 for(const [axis,delta] of [['x',dx],['y',dy],['z',dz]]){const next={...position,[axis]:position[axis]+delta};if(swimWalkable(next.x,next.y,next.z))position=next}
 },
 leave({emergency=false}={}){if(!active||(!emergency&&!canReturnFromPocket(position)))return null;const pose={...returnPose};active=false;returnPose=null;position={...SWIM_ENTRY};return pose}
 };
}
export function createSwimPocket(THREE){
 const movement=createSwimMovement(),scene=new THREE.Scene();scene.background=new THREE.Color(0x8fdef1);scene.fog=new THREE.FogExp2(0x74cbdc,.052);
 const camera=new THREE.PerspectiveCamera(67,1,.05,50);const root=new THREE.Group();scene.add(root);scene.add(new THREE.HemisphereLight(0xe3ffff,0x217d84,2.0));let light=new THREE.DirectionalLight(0xfff5d4,2.0);light.position.set(-4,8,2);scene.add(light);
 const mat=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.28,metalness:.15,...extra});const ceramic=mat(0xe2f8ed),teal=mat(0x198b99),glow=mat(0x8dfff5,{emissive:0x32cbd0,emissiveIntensity:.8}),glass=mat(0x7ae8ff,{transparent:true,opacity:.19,depthWrite:false,side:THREE.DoubleSide});
 const add=(name,geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.name=name;o.position.set(x,y,z);root.add(o);return o};
 add('Pearl floor',new THREE.BoxGeometry(7.15,.2,9.3),ceramic,0,.35,0);
 const lagoon=mat(0x9adbd3,{roughness:.18,metalness:.23}),champagne=mat(0xffedc4,{roughness:.35});
 // Inlaid lanes and perimeter rails stay below the player's lower collision bound.
 for(let j=0;j<9;j++){const z=-4+j;add('Lagoon glass floor inlay',new THREE.BoxGeometry(5.65,.025,.88),lagoon,0,.464,z);for(const x of [-2.96,2.96])add('Pearlescent illuminated floor edge',new THREE.BoxGeometry(.06,.03,.78),glow,x,.48,z)}
 for(const x of [-3.4,3.4])add('Rounded perimeter base',new THREE.BoxGeometry(.18,.24,8.9),teal,x,.47,0);
 for(let k=0;k<4;k++){const z=-3.1+k*1.9;for(const x of [-3.24,3.24]){add('Waterline gold detail',new THREE.SphereGeometry(.09,12,8),champagne,x,SWIM_SURFACE_Y,z)}}
 const canopy=add('Translucent water-air canopy',new THREE.SphereGeometry(1,40,20),glass,0,2.45,0);canopy.scale.set(3.65,2.75,4.95);const fineCanopy=canopy.geometry,economyCanopy=new THREE.SphereGeometry(1,24,12);
 // Real bounded visual interface, not a solid collider: existing swim controls cross it.
 const surface=add('Traversable water-air surface',new THREE.PlaneGeometry(7.0,9.0),new THREE.MeshBasicMaterial({color:0x8cf4ec,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}),0,SWIM_SURFACE_Y,0);surface.rotation.x=-Math.PI/2;
 const ripple=mat(0xc5fff4,{transparent:true,opacity:.52,depthWrite:false,emissive:0x3bbfc0,emissiveIntensity:.25});
 for(const x of [-3.43,3.43])add('Waterline side light',new THREE.BoxGeometry(.035,.035,8.8),ripple,x,SWIM_SURFACE_Y,0);
 for(const z of [-4.43,4.43])add('Waterline end light',new THREE.BoxGeometry(6.86,.035,.035),ripple,0,SWIM_SURFACE_Y,z);
 for(let j=0;j<7;j++){const z=-3.8+j*1.22;add('Quiet water surface ripple',new THREE.BoxGeometry(1.65,.014,.035),ripple,(j%2?1:-1)*.95,SWIM_SURFACE_Y,z)}
 let highDetail=true,medium='water';
 for(let j=0;j<5;j++){const r=add('Aqua chamber structural arch',new THREE.TorusGeometry(3.53,.075,8,48),teal,0,2.15,-4+j*2);r.scale.y=.67;}
 for(const o of SWIM_OBSTACLES){add('Solid kelp display plinth',new THREE.CylinderGeometry(o.r,o.r,.65,20),ceramic,o.x,.72,o.z);add('Solid kelp pillar',new THREE.CylinderGeometry(o.r*.76,o.r*.76,1.64,20),glass,o.x,1.56,o.z);
 add('Kelp display luminous cap',new THREE.CylinderGeometry(o.r*.92,o.r*.92,.10,24),glow,o.x,2.38,o.z);
 const foliage=mat(0x3fc69b,{roughness:.42});for(let k=0;k<5;k++){const a=k*2.399;const leaf=add('Kelp frond',new THREE.SphereGeometry(1,12,8),foliage,o.x+Math.cos(a)*.12,1.05+k*.225,o.z+Math.sin(a)*.12);leaf.scale.set(.11,.34,.07);leaf.rotation.z=Math.cos(a)*.36;leaf.rotation.x=Math.sin(a)*.3}
 }
 const ring=add('Physical return portal',new THREE.TorusGeometry(.77,.105,12,40),glow,SWIM_EXIT.x,SWIM_EXIT.y,SWIM_EXIT.z);ring.rotation.y=Math.PI;
 const plaque=add('Return portal marker',new THREE.BoxGeometry(1.45,.34,.09),ceramic,0,2.68,-4.07);
 if(typeof document!=='undefined'){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=120;const ctx=canvas.getContext('2d');if(ctx){ctx.fillStyle='#e7fffa';ctx.fillRect(0,0,512,120);ctx.fillStyle='#175867';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 55px sans-serif';ctx.fillText('RETURN TO PARK',256,60);const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;add('Readable physical return sign',new THREE.PlaneGeometry(1.42,.33),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide}),0,2.68,-4.015)}}
 for(let k=0;k<5;k++){const z=-3.85+k*.54;add('Exit path lights',new THREE.BoxGeometry(.14,.033,.22),glow,-.43,.50,z);add('Exit path lights',new THREE.BoxGeometry(.14,.033,.22),glow,.43,.50,z)}
 const fish=[];for(let j=0;j<8;j++){const g=new THREE.Group();g.name='Original fantasy pocket fish';let body=new THREE.Mesh(new THREE.SphereGeometry(1,14,9),mat(j%2?0xffce75:0x4eecfa));body.scale.set(.25,.11,.075);g.add(body);let tail=new THREE.Mesh(new THREE.ConeGeometry(.09,.16,5),mat(j%2?0xf39075:0x17a9c9));tail.rotation.z=-Math.PI/2;tail.position.x=-.26;g.add(tail);root.add(g);fish.push(g)}
 let time=0;function tick(dt,{reducedMotion=false,aspect=1}={}){if(!movement.active)return;const p=movement.position,nextMedium=swimMedium(p.y);if(nextMedium!==medium){medium=nextMedium;scene.background.setHex(medium==='air'?0xd7f5fc:0x8fdef1);scene.fog.color.setHex(medium==='air'?0xc5e9ef:0x74cbdc);scene.fog.density=medium==='air'?.018:.052;}camera.aspect=Math.max(.1,aspect);camera.updateProjectionMatrix();camera.position.set(p.x,p.y,p.z);camera.lookAt(p.x+Math.sin(p.yaw)*Math.cos(p.pitch),p.y+Math.sin(p.pitch),p.z+Math.cos(p.yaw)*Math.cos(p.pitch));camera.updateMatrixWorld();if(!reducedMotion&&dt>0&&Number.isFinite(dt))time=(time+Math.min(dt,.075))%1000;for(let j=0;j<fish.length;j++){let a=time*.38+j*Math.PI/4,r=2.45-.22*(j%3);fish[j].position.set(Math.cos(a)*r,2.75+.32*Math.sin(a*2+j),Math.sin(a)*3.2);fish[j].rotation.y=Math.atan2(-Math.sin(a)*r,Math.cos(a)*3.2)-Math.PI/2}}
 return {id:SWIM_POCKET_ID,scene,camera,movement,tick,fish,ring,plaque,canopy,surface,get medium(){return swimMedium(movement.position.y)},get surfaceY(){return SWIM_SURFACE_Y},get highDetail(){return highDetail},setHighDetail(high){highDetail=!!high;canopy.geometry=highDetail?fineCanopy:economyCanopy;for(let j=0;j<fish.length;j++)fish[j].visible=highDetail||j<4;}};
}
