// Original AquaOS demonstration terminal. Visitor-local fictional aquarium;
// no remote cameras, economy, wildlife, saves, or network ownership.
import {createAeroMaterial} from './aero-materials.js';
export const AERO_KIOSK_ID='aero.demo-garden.willow.aquaos';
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
 box(root,ceramic,0,.4,0,.8,.10,.46,'terminal shelf');
 const shell=box(root,acrylic,0,.83,-.03,.87,.73,.34,'translucent case');shell.renderOrder=2;
 box(root,dark,0,.83,.155,.76,.61,.035,'screen bezel');
 const screen=add(root,new THREE.PlaneGeometry(.68,.48),new THREE.MeshBasicMaterial({color:0x113e59}),0,.84,.177,'screen');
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
 const key=box(root,ceramic,0,.46,.18,.25,.07,.12,'physical AquaOS key');
 const control=touch?'Tap':'E';
 let mode='desktop',time=0,feedTime=0;
 const reset=()=>{mode='desktop';time=0;feedTime=0;app.visible=false;feed.visible=false;screen.material.color.setHex(0x113e59);key.material=ceramic;renderLabel('AquaOS / '+control+': open aquarium')};
 const pose=()=>{for(let i=0;i<fish.length;i++){const f=fish[i],a=time*.9+i*2.1;if(mode==='feeding'){const u=Math.min(1,feedTime/.85);f.position.set(Math.sin(a)*.19*(1-u)+(.07*(i-1))*u,.84+Math.cos(a)*.09*(1-u)+(.06-i*.018)*u,.194);f.scale.x=1}else{f.position.set(Math.sin(a)*.22,.84+Math.cos(a)*.105,.194);f.scale.x=Math.cos(a)<0?-1:1}}for(const p of feed.children)p.position.y=.99-Math.min(feedTime*.06,.15)};
 reset();
 root.aquaOS={
  id:AERO_KIOSK_ID,app,screen,feed,key,get mode(){return mode},get time(){return time},
  activate(){if(mode==='desktop'){mode='aquarium';app.visible=true;screen.material.color.setHex(0x17617c);renderLabel('Aquarium / '+control+': feed');pose();return 'Aquarium simulation opened.'}
   if(mode==='aquarium'){mode='feeding';feedTime=0;feed.visible=true;key.material=metal;renderLabel('Feeding / '+control+': close');pose();return 'Virtual fish fed. '+control+' closes the aquarium.'}
   reset();return 'AquaOS closed.'},
  tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(mode!=='desktop')reset();return}if(mode==='desktop'||!Number.isFinite(dt)||dt<=0||reducedMotion)return;
   time+=Math.min(dt,.25);if(mode==='feeding')feedTime+=Math.min(dt,.25);pose();if(feedTime>2.5)feed.visible=false;
  },reset
 };
 return root;
}
