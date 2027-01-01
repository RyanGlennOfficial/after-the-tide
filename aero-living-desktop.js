// AERO-DEV-021: original, bounded wallpaper paths. The public computer's
// current desktop selects a scenery pocket, never a real computer or network.
import {AERO_WALLPAPERS} from './aero-kiosk.js';
import {livingDesktopDisplay} from './aero-device-display.js?v=ratlaw-b119';
export const LIVING_DESKTOP_ID='aero.demo-garden.living-desktop';
export const LIVING_ENTRY=Object.freeze({x:0,y:1.62,z:-3.8,yaw:0,pitch:0});
export const LIVING_EXIT=Object.freeze({x:0,y:1.62,z:-4.35});
const bounds=Object.freeze({minX:-2.65,maxX:2.65,minZ:-4.55,maxZ:4.55});
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),finite=x=>Number.isFinite(x)?x:0;
export function livingDesktopReady(station){return !!station&&station.mode==='desktop'&&AERO_WALLPAPERS.includes(station.wallpaper)}
export function livingDesktopCanReturn(p){return !!p&&Math.hypot(p.x-LIVING_EXIT.x,p.z-LIVING_EXIT.z)<=1.05}
export function createLivingDesktopMovement(){let active=false,returnPose=null,position={...LIVING_ENTRY};return {get active(){return active},get position(){return {...position}},get returnPose(){return returnPose&&{...returnPose}},
 enter(pose){if(active||!pose||![pose.x,pose.z,pose.yaw,pose.pitch,pose.zone].every(Number.isFinite)||!Number.isInteger(pose.zone)||pose.zone<0)return false;returnPose={...pose};position={...LIVING_ENTRY};active=true;return true},
 look(yaw,pitch){if(!active||!Number.isFinite(yaw)||!Number.isFinite(pitch))return false;position.yaw=yaw;position.pitch=clamp(pitch,-1.05,1.05);return true},
 step(dt,{forward=0,strafe=0,turn=0}={}){if(!active||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(.075,dt);const f=clamp(finite(forward),-1,1),s=clamp(finite(strafe),-1,1);position.yaw+=clamp(finite(turn),-1,1)*1.7*dt;const scale=2.25*dt/Math.max(1,Math.hypot(f,s));position.x=clamp(position.x+(Math.sin(position.yaw)*f-Math.cos(position.yaw)*s)*scale,bounds.minX,bounds.maxX);position.z=clamp(position.z+(Math.cos(position.yaw)*f+Math.sin(position.yaw)*s)*scale,bounds.minZ,bounds.maxZ);},
 leave({emergency=false}={}){if(!active||(!emergency&&!livingDesktopCanReturn(position)))return null;const pose={...returnPose};active=false;returnPose=null;position={...LIVING_ENTRY};return pose}
}}
const themes=[
 {sky:0x8be5ff,land:0x75ca75,hill:0x39a68b,accent:0xb1fff0},
 {sky:0x3899cf,land:0x28a6a3,hill:0x136c83,accent:0x7eeaf4},
 {sky:0xb2e7ff,land:0xc3e8ed,hill:0x6db9d3,accent:0xeaffff},
 {sky:0x91d8ff,land:0x6fc568,hill:0x348c60,accent:0xffd64b},
 {sky:0xeabff2,land:0xb9a5c8,hill:0xa678ba,accent:0xffe6bd},
 {sky:0x90d5be,land:0x6db777,hill:0x28644f,accent:0xd3f5a8}
];
export function createLivingDesktopPocket(THREE,wallpaper){
 const index=AERO_WALLPAPERS.indexOf(wallpaper);if(index<0)throw Error('Unknown wallpaper');const theme=themes[index],movement=createLivingDesktopMovement(),scene=new THREE.Scene();scene.background=new THREE.Color(theme.sky);scene.fog=new THREE.Fog(theme.sky,9,31);
 const camera=new THREE.PerspectiveCamera(67,1,.05,60);scene.add(new THREE.HemisphereLight(0xecffff,theme.hill,2.0));let sunLight=new THREE.DirectionalLight(0xfff4ce,2.1);sunLight.position.set(-8,12,3);scene.add(sunLight);const root=new THREE.Group();root.name='Original '+wallpaper+' wallpaper world';scene.add(root);
 const mat=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.42,metalness:.08,...extra});const grass=mat(theme.land),hill=mat(theme.hill),ceramic=mat(0xe9ffe9),trim=mat(theme.accent,{emissive:theme.accent,emissiveIntensity:.18});
 const add=(name,geo,m,x,y,z)=>{let o=new THREE.Mesh(geo,m);o.name=name;o.position.set(x,y,z);root.add(o);return o};const box=(n,w,h,d,x,y,z,m)=>add(n,new THREE.BoxGeometry(w,h,d),m,x,y,z);
 box('Wallpaper meadow floor',19,.3,24,0,-.15,3,grass);box('Bounded pearl walkway',5.6,.07,9.5,0,.035,0,ceramic);
 for(const x of [-2.94,2.94]){box('Glass railing base',.16,.20,9.6,x,.11,0,trim);for(let j=0;j<6;j++)box('Pearl railing post',.13,.60,.13,x,.36,-4.3+j*1.72,ceramic)}
 for(const z of [-4.79,4.79])box('Walkway end edge',5.92,.18,.12,0,.09,z,trim);
 for(let j=0;j<5;j++){const o=add('Layered wallpaper hill',new THREE.SphereGeometry(1,24,12),hill,-10+j*5,-1.4,9.5+(j%2)*3);o.scale.set(4.9,3.2+(j%3)*.55,3.8)}
 const glass=mat(0xd7ffff,{transparent:true,opacity:.24,depthWrite:false,roughness:.12,metalness:.12}),gold=mat(0xffd34a),brown=mat(0x805631),stem=mat(0x338454),bubble=[];
 const ball=(x,y,z,r)=>{let o=add('Floating wallpaper glass bubble',new THREE.SphereGeometry(r,24,16),glass,x,y,z);let h=add('Bubble highlight',new THREE.SphereGeometry(r*.18,12,8),new THREE.MeshBasicMaterial({color:0xf2ffff}),x-r*.32,y+r*.39,z-.73*r);bubble.push({o,h,x,y,z,r})};
 if(index===0||index===2||index===4){for(let i=0;i<(index===2?12:6);i++)ball((i%2?1:-1)*(3.6+(i%3)*.7),1.8+(i%4)*.66,-3.3+i*1.22,.25+(i%3)*.19)}
 if(index===1){for(let i=0;i<7;i++){const x=(i%2?1:-1)*(3.4+(i%3)*.55),z=-3.8+i*1.4,y=1.8+(i%3)*.52;let b=add('Floating ocean wallpaper fish',new THREE.SphereGeometry(1,16,9),mat(i%2?0xffca62:0x8ff8ed),x,y,z);b.scale.set(.43,.19,.13);let t=add('Fish tail',new THREE.ConeGeometry(.19,.26,5),mat(i%2?0xc68056:0x158ea5),x-.43,y,z);t.rotation.z=Math.PI/2}}
 if(index===3){for(let i=0;i<8;i++){const x=(i%2?1:-1)*3.65,z=-4.3+i*1.2,y=1.15+(i%3)*.28;add('Sunflower stem',new THREE.CylinderGeometry(.045,.065,y,10),stem,x,y/2,z);for(let j=0;j<12;j++){let a=j*Math.PI/6;const p=add('Sunflower petal',new THREE.SphereGeometry(.14,12,8),gold,x+Math.cos(a)*.28,y+Math.sin(a)*.28,z);p.scale.set(1,1,.45)}add('Sunflower center',new THREE.SphereGeometry(.22,16,10),brown,x,y,z-.04)}}
 if(index===4){box('Rosewater bay',13,.025,4.3,0,.02,7.7,mat(0xb3deef,{roughness:.18,metalness:.23}));for(let i=0;i<5;i++)box('Rosewater reflection ripple',7-i*.65,.026,.04,0,.04,5.8+i*.7,trim)}
 if(index===5){for(let i=0;i<8;i++){const x=(i%2?1:-1)*(4+(i%3)*.3),z=-4.5+i*1.3;add('Forest wallpaper trunk',new THREE.CylinderGeometry(.11,.16,2.7,12),brown,x,1.35,z);const canopy=add('Forest wallpaper crown',new THREE.SphereGeometry(1,20,12),mat(0x438968),x,2.9,z);canopy.scale.set(.8,1.05,.78)}}
 // Compose the approach for narrow phones too: recognizable scenery sits ahead of the far rail, not only at the edges. All these features are beyond the walk boundary.
 for(const x of [-1.8,1.8])for(let j=0;j<8;j++)box('Pearlescent path light',.12,.016,.62,x,.078,-4.12+j*1.11,trim);
 box('Glass overlook plinth',2.7,.18,.64,0,.09,5.15,trim);
 const farSun=add('Wallpaper sun',new THREE.SphereGeometry(.53,24,16),new THREE.MeshBasicMaterial({color:index===4?0xffe6b2:0xfff3af}),0,4.7,10.2);
 if(index===0||index===2||index===4){ball(-.94,2.72,6.2,.63);ball(.91,3.15,6.8,.79);ball(0,2.13,5.8,.40)}
 if(index===1){for(let i=0;i<3;i++){const x=(i-1)*.94,y=2.17+i*.38,z=5.74+.32*i;let o=add('Overlook ocean fish',new THREE.SphereGeometry(1,22,14),mat(i===1?0xffd36d:0x9cfff0),x,y,z);o.scale.set(.43,.20,.14);const t=add('Overlook fish tail',new THREE.ConeGeometry(.19,.29,6),mat(i===1?0xd27d4d:0x35aeb9),x-.48,y,z);t.rotation.z=Math.PI/2;const eye=add('Fish tiny glossy eye',new THREE.SphereGeometry(.047,10,6),mat(0x174b63),x+.23,y+.04,z-.103)}for(let i=0;i<3;i++)ball((i-1)*.63,3.23+i*.29,6.2,.22)}
 if(index===3){for(let i=0;i<3;i++){const x=(i-1)*.7,y=1.75+(i%2)*.6,z=5.75;add('Overlook sunflower stem',new THREE.CylinderGeometry(.055,.07,y,10),stem,x,y/2,z);for(let k=0;k<12;k++){const q=k*Math.PI/6;let petal=add('Overlook sunflower petal',new THREE.SphereGeometry(.17,12,8),gold,x+.33*Math.cos(q),y+.33*Math.sin(q),z);petal.scale.set(1,1,.38)}add('Overlook sunflower center',new THREE.SphereGeometry(.24,18,10),brown,x,y,z-.09)}}
 if(index===5){for(let i=0;i<3;i++){const x=(i-1)*1.1,z=5.9+(i%2)*.43;add('Overlook forest trunk',new THREE.CylinderGeometry(.14,.20,2.8,12),brown,x,1.4,z);const crown=add('Overlook forest crown',new THREE.SphereGeometry(1,22,12),mat(0x438968),x,3.05,z);crown.scale.set(.75,.95,.65)}}
 const ring=add('Physical return ring',new THREE.TorusGeometry(.78,.09,12,40),trim,0,LIVING_EXIT.y,LIVING_EXIT.z);ring.rotation.y=Math.PI;box('Return marker base',1.6,.33,.10,0,2.69,-4.45,ceramic);
 let sign=null,signCanvas=null,signTexture=null,displayMode='standard';
 if(typeof document!=='undefined'){signCanvas=document.createElement('canvas');signCanvas.width=512;signCanvas.height=112;const ctx=signCanvas.getContext('2d');if(ctx){signTexture=new THREE.CanvasTexture(signCanvas);signTexture.colorSpace=THREE.SRGBColorSpace;sign=add('Readable AquaOS return sign',new THREE.PlaneGeometry(1.56,.32),new THREE.MeshBasicMaterial({map:signTexture,side:THREE.DoubleSide}),0,2.69,-4.39)}}
 function setDisplay(mode){const style=livingDesktopDisplay(mode);displayMode=style.id;if(!sign)return;const ctx=signCanvas.getContext('2d');ctx.fillStyle=style.background;ctx.fillRect(0,0,512,112);ctx.strokeStyle=style.border;ctx.lineWidth=6;ctx.strokeRect(3,3,506,106);ctx.fillStyle=style.text;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold '+style.font+'px sans-serif';ctx.fillText('RETURN TO AQUAOS',256,56,484);sign.scale.set(style.signWidth/1.56,style.signWidth/1.56,1);signTexture.needsUpdate=true}
 setDisplay(displayMode);
 let time=0,highDetail=true;function tick(dt,{aspect=1,reducedMotion=false}={}){if(!movement.active)return;const p=movement.position;camera.aspect=Math.max(.1,aspect);camera.updateProjectionMatrix();camera.position.set(p.x,p.y,p.z);camera.lookAt(p.x+Math.sin(p.yaw)*Math.cos(p.pitch),p.y+Math.sin(p.pitch),p.z+Math.cos(p.yaw)*Math.cos(p.pitch));camera.updateMatrixWorld();if(!reducedMotion&&Number.isFinite(dt)&&dt>0)time=(time+Math.min(dt,.075))%3600;for(let j=0;j<bubble.length;j++){const b=bubble[j],offset=Math.sin(time*.6+j)*.12;b.o.position.y=b.y+offset;b.h.position.y=b.y+b.r*.39+offset}}
 return {id:LIVING_DESKTOP_ID,wallpaper,scene,camera,movement,tick,ring,root,setDisplay,get displayMode(){return displayMode},get medium(){return 'ground'},setHighDetail(high){highDetail=!!high;for(let i=0;i<bubble.length;i++){bubble[i].o.visible=highDetail||i<5;bubble[i].h.visible=bubble[i].o.visible}}};
}
