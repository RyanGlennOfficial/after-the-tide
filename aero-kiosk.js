// Original AquaOS demonstration terminal. Visitor-local fictional aquarium;
// no remote cameras, economy, wildlife, saves, or network ownership.
import {createAeroMaterial} from './aero-materials.js';
export const AERO_KIOSK_ID='aero.demo-garden.willow.aquaos';
export const AERO_KIOSK_SAVER_DELAY=6, AERO_KIOSK_SLEEP_DELAY=18;
export function createAeroKiosk(THREE,{lowCost=false,canvasFactory=null,touch=false}={}){
 const root=new THREE.Group();root.name='AquaOS translucent terminal';
 root.userData={featureId:AERO_KIOSK_ID,fictionalAquarium:true};
 const ceramic=createAeroMaterial(THREE,'ceramic',{lowCost});
 const acrylic=createAeroMaterial(THREE,'acrylic',{lowCost});
 const metal=createAeroMaterial(THREE,'brushedMetal',{lowCost});
 const dark=new THREE.MeshStandardMaterial({color:0x18434d,roughness:.45});
 const add=(parent,geom,mat,x,y,z,name)=>{const m=new THREE.Mesh(geom,mat);m.position.set(x,y,z);m.name=name;parent.add(m);return m};
 const box=(parent,mat,x,y,z,w,h,d,name)=>add(parent,new THREE.BoxGeometry(w,h,d),mat,x,y,z,name);
 box(root,metal,0,.18,0,.35,.36,.26,'terminal stand');
 box(root,ceramic,0,.4,.045,.8,.10,.55,'terminal shelf');
 const shell=box(root,acrylic,0,.83,-.03,.87,.73,.34,'translucent case');shell.renderOrder=2;
 box(root,dark,0,.83,.155,.76,.61,.035,'screen bezel');
 const screen=add(root,new THREE.PlaneGeometry(.68,.48),new THREE.MeshBasicMaterial({color:0x113e59}),0,.84,.177,'screen');
 // A fully in-world idle desktop, not a park overlay. All artwork is original
 // and rendered from geometric primitives; the aquarium remains an actual app.
 const desktopMaterial=new THREE.MeshBasicMaterial({color:0x8bcbd9});
 const desktop=add(root,new THREE.PlaneGeometry(.68,.48),desktopMaterial,0,.84,.181,'AquaOS original desktop');
 const desktopCanvas=canvasFactory?.()??(typeof document!=='undefined'?document.createElement('canvas'):null);
 if(desktopCanvas){
  desktopCanvas.width=512;desktopCanvas.height=360;
  const dc=desktopCanvas.getContext('2d');
  if(dc){
   const sky=dc.createLinearGradient(0,0,0,360);sky.addColorStop(0,'#2ea9ec');sky.addColorStop(.71,'#b7ecff');sky.addColorStop(1,'#e0fbca');dc.fillStyle=sky;dc.fillRect(0,0,512,360);
   dc.fillStyle='#6fcf72';dc.beginPath();dc.moveTo(0,246);dc.bezierCurveTo(130,130,245,296,512,183);dc.lineTo(512,360);dc.lineTo(0,360);dc.fill();
   dc.fillStyle='#30a28c';dc.beginPath();dc.moveTo(0,313);dc.bezierCurveTo(120,219,338,350,512,264);dc.lineTo(512,360);dc.lineTo(0,360);dc.fill();
   for(const [bx,by,r] of [[374,124,48],[442,68,20],[278,180,24]]){dc.fillStyle='rgba(220,255,255,.22)';dc.strokeStyle='rgba(255,255,255,.86)';dc.lineWidth=3;dc.beginPath();dc.arc(bx,by,r,0,2*Math.PI);dc.fill();dc.stroke();dc.fillStyle='rgba(255,255,255,.72)';dc.beginPath();dc.arc(bx-r*.3,by-r*.35,r*.15,0,2*Math.PI);dc.fill();}
   dc.fillStyle='#103c52';dc.fillRect(0,0,512,36);dc.fillRect(0,326,512,34);
   dc.fillStyle='#e0fffc';dc.font='bold 23px sans-serif';dc.fillText('AquaOS',16,26);
   dc.fillStyle='#ecffff';dc.fillRect(27,58,168,94);dc.fillStyle='#17617c';dc.fillRect(32,63,158,84);
   dc.fillStyle='#f9c96c';dc.beginPath();dc.ellipse(108,103,25,12,0,0,2*Math.PI);dc.fill();dc.beginPath();dc.moveTo(80,103);dc.lineTo(64,91);dc.lineTo(64,115);dc.closePath();dc.fill();
   dc.fillStyle='#103c52';dc.font='bold 20px sans-serif';dc.fillText('Aquarium',32,174);
   dc.fillStyle='#e0fffc';dc.font='bold 18px sans-serif';dc.fillText('Willow Garden',14,349);
   const dt=new THREE.CanvasTexture(desktopCanvas);dt.colorSpace=THREE.SRGBColorSpace;desktopMaterial.map=dt;desktopMaterial.color.setHex(0xffffff);desktopMaterial.needsUpdate=true;
  }
 }
 const labelMaterial=new THREE.MeshBasicMaterial({color:0x89efda});
 const label=add(root,new THREE.PlaneGeometry(.68,.105),labelMaterial,0,.55,.179,'screen status ribbon');
 const canvas=canvasFactory?.()??(typeof document!=='undefined'?document.createElement('canvas'):null);
 let ctx=null,texture=null;
 if(canvas){canvas.width=512;canvas.height=80;ctx=canvas.getContext('2d');if(ctx){texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;labelMaterial.map=texture;labelMaterial.color.setHex(0xffffff);labelMaterial.needsUpdate=true;}}
 const renderLabel=(str)=>{if(!ctx)return;ctx.fillStyle='#062e36';ctx.fillRect(0,0,512,80);ctx.font='bold 35px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#baffeb';ctx.fillText(str,256,40,502);texture.needsUpdate=true};
 const app=new THREE.Group();app.name='AquaOS aquarium simulation';root.add(app);app.visible=false;
 const plantMat=new THREE.MeshBasicMaterial({color:0x59cc89});
 for(let j=0;j<3;j++){const p=add(app,new THREE.PlaneGeometry(.047,.09+j*.01),plantMat,-.28+j*.045,.675,.184,'aquarium plant');p.rotation.z=(j-1)*.26}
 const fish=[];for(let i=0;i<(lowCost?2:3);i++){
  const f=new THREE.Group();f.name='simulated fish '+i;app.add(f);
  const mat=new THREE.MeshBasicMaterial({color:[0xf8c154,0xf5a9bc,0x8aeef2][i]});
  const body=add(f,new THREE.CircleGeometry(.055,12),mat,0,0,0,'fish silhouette');body.scale.x=1.45;
  const tail=add(f,new THREE.CircleGeometry(.038,3),mat,-.088,0,0,'tail');tail.rotation.z=Math.PI;
  fish.push(f);
 }
 const feed=new THREE.Group();feed.name='simulated feed';app.add(feed);feed.visible=false;
 for(let j=0;j<3;j++)add(feed,new THREE.CircleGeometry(.012,8),new THREE.MeshBasicMaterial({color:0xffd38a}),-.05+j*.05,.99,.195,'feed pellet');
 // Keep the entire workstation footprint within the existing rim envelope.
 const inputBase=box(root,metal,-.085,.469,.232,.49,.034,.15,'AquaOS keyboard deck');
 const keycaps=new THREE.InstancedMesh(new THREE.BoxGeometry(.041,.018,.025),ceramic,24);
 keycaps.name='AquaOS raised keyboard caps';const keyMatrix=new THREE.Matrix4();
 for(let i=0;i<24;i++){const row=Math.floor(i/8),col=i%8;keyMatrix.makeTranslation(-.267+col*.052+(row%2)*.012,.495,.188+row*.030);keycaps.setMatrixAt(i,keyMatrix)}keycaps.instanceMatrix.needsUpdate=true;root.add(keycaps);
 const key=box(root,ceramic,-.085,.495,.286,.21,.032,.033,'physical AquaOS key');
 const mouse=add(root,new THREE.SphereGeometry(.065,lowCost?8:16,lowCost?6:12),acrylic,.293,.488,.243,'AquaOS translucent mouse');mouse.scale.set(.76,.58,1.12);
 const control=touch?'Tap':'E';
 let mode='desktop',time=0,feedTime=0,pressTime=0,idleTime=0,idleArmed=false;const keyY=key.position.y;
 const depress=()=>{pressTime=.18;key.position.y=keyY-.012};
 const reset=()=>{mode='desktop';time=0;feedTime=0;pressTime=0;idleTime=0;idleArmed=false;key.position.y=keyY;desktop.visible=true;app.visible=false;feed.visible=false;screen.material.color.setHex(0x113e59);key.material=ceramic;renderLabel('AquaOS / '+control+': open aquarium')};
 const pose=()=>{for(let i=0;i<fish.length;i++){const f=fish[i],a=time*.9+i*2.1;if(mode==='feeding'){const u=Math.min(1,feedTime/.85);f.position.set(Math.sin(a)*.19*(1-u)+(.07*(i-1))*u,.84+Math.cos(a)*.09*(1-u)+(.06-i*.018)*u,.194);f.scale.x=1}else{f.position.set(Math.sin(a)*.22,.84+Math.cos(a)*.105,.194);f.scale.x=Math.cos(a)<0?-1:1}}for(const p of feed.children)p.position.y=.99-Math.min(feedTime*.06,.15)};
 reset();
 root.aquaOS={
  id:AERO_KIOSK_ID,app,screen,desktop,feed,key,inputBase,keycaps,mouse,get mode(){return mode},get time(){return time},get idleTime(){return idleTime},get idleArmed(){return idleArmed},
  activate(){depress();if(mode==='screensaver'||mode==='sleep'){reset();depress();return 'AquaOS awake.'}if(mode==='desktop'){mode='aquarium';desktop.visible=false;app.visible=true;screen.material.color.setHex(0x17617c);renderLabel('Aquarium / '+control+': feed');pose();return 'Aquarium simulation opened.'}
   if(mode==='aquarium'){mode='feeding';feedTime=0;feed.visible=true;key.material=metal;renderLabel('Feeding / '+control+': close');pose();return 'Virtual fish fed. '+control+' closes the aquarium.'}
   reset();idleArmed=true;depress();return 'AquaOS closed.'},
  tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(mode!=='desktop'||pressTime>0||idleArmed)reset();return}if(!Number.isFinite(dt)||dt<=0)return;
   if(reducedMotion){pressTime=0;key.position.y=keyY;return}
   if(pressTime>0){pressTime=Math.max(0,pressTime-dt);key.position.y=keyY-.012*(pressTime/.18)}
   const step=Math.min(dt,.25);
   if(mode==='desktop'||mode==='screensaver'){
    if(!idleArmed)return;
    idleTime+=step;
    if(idleTime>=AERO_KIOSK_SLEEP_DELAY){
     mode='sleep';app.visible=false;desktop.visible=false;feed.visible=false;screen.material.color.setHex(0x071a24);
     renderLabel('Power saving / '+control+': wake');return;
    }
    if(mode==='desktop'&&idleTime>=AERO_KIOSK_SAVER_DELAY){
     mode='screensaver';time=0;desktop.visible=false;app.visible=true;feed.visible=false;
     screen.material.color.setHex(0x146176);renderLabel('Ocean drift / '+control+': wake');pose();
    }
    if(mode==='screensaver'){time+=step*.55;pose();}
    return;
   }
   if(mode==='sleep')return;
   time+=step;if(mode==='feeding')feedTime+=Math.min(dt,.25);pose();if(feedTime>2.5)feed.visible=false;
  },reset
 };
 return root;
}
