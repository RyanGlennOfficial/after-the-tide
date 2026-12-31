// Original retro aquatic display fixed to the existing wishing fountain.
// All placement is inside the pre-existing basin and collision envelope.
export const WATER_SCREEN_ID='aero.moonlight.water-screen';
export const WATER_SCREEN_MARKER=Object.freeze({x:-1.27,y:1.14,z:.42});
export const SCREENBREAK_PORTAL_MARKER=Object.freeze({x:1.24,y:1.16,z:.54});
export const WATER_SCREEN_FLOW_MARKER=Object.freeze({x:WATER_SCREEN_MARKER.x,y:.85,z:WATER_SCREEN_MARKER.z});
export function spillPoint(u,lane,mode='curtain'){
 const t=Math.max(0,Math.min(1,u)),x=(lane-3)*.145*(mode==='ribbon'?.48:1);
 return [x,2.33-1.68*t,.79+.39*Math.sin(t*Math.PI/2)];
}
export function createWaterScreen(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=WATER_SCREEN_ID;root.userData={featureId:WATER_SCREEN_ID,fictional:true,visitLocal:true};
 const porcelain=new THREE.MeshStandardMaterial({color:0xc9f1f0,roughness:.31,metalness:.27});
 const teal=new THREE.MeshStandardMaterial({color:0x167d8d,roughness:.32,metalness:.35});
 const screen=new THREE.MeshStandardMaterial({color:0x124963,emissive:0x17699a,emissiveIntensity:.55,roughness:.19});
 const glow=new THREE.MeshBasicMaterial({color:0x87ffff});
 const box=(name,w,h,d,x,y,z,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.name=name;m.position.set(x,y,z);root.add(m);return m};
 for(const x of [-1.05,1.05]){box('Basin-mounted support',.16,2.1,.16,x,1.52,.62,teal);box('Support footing',.26,.12,.28,x,.68,.62,porcelain)}
 box('Retro translucent display casing',2.26,1.7,.40,0,3.13,.49,porcelain);
 box('Deep aqua display bezel',2.04,1.45,.12,0,3.12,.72,teal);
 box('Lit screen',1.85,1.20,.055,0,3.13,.80,screen);
 // Original in-world graphic: two luminous waves and the portal outlet,
 // actual 3D water emerges below this screen rather than a movie texture.
 const lineMat=new THREE.LineBasicMaterial({color:0x8cf8e9});
 for(let j=0;j<3;j++){const pts=[];for(let n=0;n<=32;n++){const x=-.83+n/32*1.66;pts.push(new THREE.Vector3(x,3.10+j*.17+.075*Math.sin(n/32*Math.PI*3+j*.7),.837))}root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lineMat))}
 box('Physical spill lip',1.18,.10,.24,0,2.35,.76,teal);
 box('Screen flow status',.60,.045,.06,0,3.84,.79,glow);
 const controlMat=new THREE.MeshStandardMaterial({color:0x45dfcc,emissive:0x158c86,emissiveIntensity:.48,roughness:.24});
 box('Basin control stem',.09,.49,.09,WATER_SCREEN_MARKER.x,.84,WATER_SCREEN_MARKER.z,porcelain);
 const marker=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),controlMat);marker.name='Screen spill control';marker.position.set(WATER_SCREEN_MARKER.x,WATER_SCREEN_MARKER.y,WATER_SCREEN_MARKER.z);root.add(marker);
 const flowMat=new THREE.MeshStandardMaterial({color:0xf1a5d5,emissive:0x9c427e,emissiveIntensity:.55,roughness:.28});
 const flowMarker=new THREE.Mesh(new THREE.SphereGeometry(.105,14,10),flowMat);flowMarker.name='Screen spill width selector';flowMarker.position.set(WATER_SCREEN_FLOW_MARKER.x,WATER_SCREEN_FLOW_MARKER.y,WATER_SCREEN_FLOW_MARKER.z);root.add(flowMarker);
 const portalMat=new THREE.MeshStandardMaterial({color:0x3b777e,emissive:0x173a42,emissiveIntensity:.2,roughness:.24});
 const portalMarker=new THREE.Mesh(new THREE.TorusGeometry(.145,.038,8,24),portalMat);portalMarker.name='Physical Screenbreak portal ring';portalMarker.position.set(SCREENBREAK_PORTAL_MARKER.x,SCREENBREAK_PORTAL_MARKER.y,SCREENBREAK_PORTAL_MARKER.z);portalMarker.rotation.y=Math.PI/2;root.add(portalMarker);
 box('Screenbreak portal mount',.09,.49,.09,SCREENBREAK_PORTAL_MARKER.x,.88,SCREENBREAK_PORTAL_MARKER.z,porcelain);
 if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=512;c.height=160;const ctx=c.getContext('2d');if(ctx){ctx.fillStyle='#16495b';ctx.fillRect(0,0,512,160);ctx.fillStyle='#b7fff0';ctx.font='bold 46px sans-serif';ctx.textAlign='center';ctx.fillText('SCREENBREAK',256,63);ctx.font='34px sans-serif';ctx.fillText('ENTER WHEN LIT',256,125);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const sign=new THREE.Mesh(new THREE.PlaneGeometry(.55,.17),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));sign.rotation.y=Math.PI/2;sign.position.set(SCREENBREAK_PORTAL_MARKER.x+.028,1.48,SCREENBREAK_PORTAL_MARKER.z);sign.name='Physical portal sign';root.add(sign)}}

 const water=new THREE.MeshStandardMaterial({color:0x74e3fa,emissive:0x28adca,emissiveIntensity:.38,transparent:true,opacity:.58,roughness:.16,side:THREE.DoubleSide,depthWrite:false});
 const verts=[],idx=[];for(let n=0;n<=24;n++){const t=n/24,p=spillPoint(t,0),q=spillPoint(t,6);verts.push(p[0]-.055,p[1],p[2],q[0]+.055,q[1],q[2]);if(n<24){const a=n*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();const sheet=new THREE.Mesh(geo,water);sheet.name='Continuous water curtain into existing basin';sheet.renderOrder=5;root.add(sheet);
 const count=lowCost?35:63,droplets=new THREE.InstancedMesh(new THREE.SphereGeometry(.027,8,6),new THREE.MeshStandardMaterial({color:0xd4fbff,emissive:0x49c9da,emissiveIntensity:.7,roughness:.2}),count);droplets.name='Moving screen spill droplets';droplets.frustumCulled=false;root.add(droplets);
 const ripple=new THREE.Mesh(new THREE.TorusGeometry(.17,.018,5,24),glow);ripple.rotation.x=Math.PI/2;ripple.position.set(0,.65,1.10);root.add(ripple);
 const fish=[];for(let i=0;i<3;i++){const g=new THREE.Group();g.name='Fantasy fish from screen';const body=new THREE.Mesh(new THREE.SphereGeometry(1,10,7),new THREE.MeshStandardMaterial({color:i%2?0xf5c56e:0x38d9e6,roughness:.21,emissive:0x1b4d53,emissiveIntensity:.15}));body.scale.set(.095,.04,.028);g.add(body);const tail=new THREE.Mesh(new THREE.ConeGeometry(.04,.078,4),body.material);tail.rotation.z=Math.PI/2;tail.position.x=-.111;g.add(tail);root.add(g);fish.push(g)}
 const obj=new THREE.Object3D();let active=false,time=0,mode='curtain';
 const paint=()=>{portalMat.color.setHex(active?0x85ffff:0x3b777e);portalMat.emissive.setHex(active?0x25c4d4:0x173a42);portalMat.emissiveIntensity=active?1.1:.2;sheet.scale.x=mode==='ribbon'?.48:1;water.color.setHex(mode==='ribbon'?0xacefff:0x74e3fa);flowMat.emissiveIntensity=mode==='ribbon'?1.12:.55;sheet.visible=droplets.visible=ripple.visible=active;screen.emissiveIntensity=active?1.12:.40;controlMat.emissiveIntensity=active?1.05:.48;
 for(let i=0;i<count;i++){const lane=i%7,t=(Math.floor(i/7)/(count/7)+lane*.117+time*.59)%1,p=spillPoint(t,lane,mode);obj.position.set(...p);obj.scale.set(.7,2.6,.75);obj.updateMatrix();droplets.setMatrixAt(i,obj.matrix)}droplets.instanceMatrix.needsUpdate=true;ripple.scale.setScalar(1+.32*Math.sin(time*6));
 for(let i=0;i<fish.length;i++){const t=(time*.39+i/3)%1,p=spillPoint(t,1+i*2,mode);fish[i].visible=active;fish[i].position.set(p[0],p[1],p[2]+.035);fish[i].rotation.z=-Math.PI/2+.20*Math.sin(time*4+i);}
 };
 const station={id:WATER_SCREEN_ID,root,marker,flowMarker,portalMarker,sheet,droplets,ripple,fish,get mode(){return mode},get active(){return active},get time(){return time},toggle(){active=!active;time=0;paint();return active?'Water screen: flowing into the fountain basin.':'Water screen: spill paused.'},selectFlow(){if(!active)return 'Start the water screen before adjusting its spill.';mode=mode==='curtain'?'ribbon':'curtain';paint();return mode==='ribbon'?'Water screen: narrow ribbon.':'Water screen: wide curtain.'},tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(active||time||mode!=='curtain')this.reset();return}if(!active||reducedMotion||!Number.isFinite(dt)||dt<=0)return;time=(time+Math.min(dt,.1))%1000;paint()},reset(){active=false;time=0;mode='curtain';paint()}};
 paint();root.waterScreen=station;return root;
}
