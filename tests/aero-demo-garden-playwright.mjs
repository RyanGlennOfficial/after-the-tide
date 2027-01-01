// Actual Classic Willow Garden visitor approach; no new region or production debug hooks.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const three=dirname(dirname(require.resolve('three')))+sep,root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://ratlaw.test/',cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
 window.demoGardenTest={
  publicBenchApproach(variant){
   const all=benches.filter(b=>b.aeroBenchVariant===variant),available=all.filter(b=>!b.occupant);if(!available.length)throw Error('No vacant real '+variant+' bench');
   const counts={willow:benches.filter(b=>b.aeroBenchVariant==='willow').length,ocean:benches.filter(b=>b.aeroBenchVariant==='ocean').length,classic:benches.filter(b=>!b.aeroBenchVariant).length};
   let q=null,chosen=null;
   for(const b of available){const p=pointOf(b);zone=position(p.z,p.x).i;skyState(zone);for(const radius of [1.9,2.2,2.5,2.8,3.1]){for(let j=0;j<16;j++){const a=j*Math.PI/8,spot=[p.x+Math.cos(a)*radius,p.z+Math.sin(a)*radius];if(!valid(...spot)||position(spot[1],spot[0]).i!==zone||!benchExit(b,spot))continue;[x,z]=spot;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(p.x-x,p.z-z);pitch=Math.atan2(p.y+.62-zones[zone].y-1.78,Math.hypot(p.x-x,p.z-z));cameraUpdate();if(interactionTarget()===b){q=spot;chosen=b;break}}if(q)break}if(q)break;}
   if(!q)throw Error('No actual walkable '+variant+' bench approach');const pos=pointOf(chosen);return {counts,q,seat:[pos.x,pos.z],range:Math.hypot(pos.x-x,pos.z-z),target:interactionTarget()?.aeroBenchVariant,valid:valid(...q),exit:benchExit(chosen,q),wallet};
  },
  publicBenchState(){return {variant:seated?.aeroBenchVariant??null,kind:seated?.kind??null,position:[x,z],walkable:valid(x,z),wallet,panelHidden:$('panel').hidden,bodyYaw};},
  publicBenchCanvas(sitting=false){const prior=third;if(sitting)third=2;camMode=-1;cameraUpdate();posePlayer(performance.now(),.016);const bodyVisible=avatar.g.visible;renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');third=prior;camMode=-1;cameraUpdate();return {data,bodyVisible};},
  snapshot(){
   const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden'),a=amenities.find(o=>o.kind==='landmark'&&o.name===l.name);
   const root=groups[l.zone].getObjectByName('aero.demo-garden.willow');let n=0;scene.traverse(o=>{if(o.name==='aero.demo-garden.willow')n++});
   if(!admission)admission={name:'Demo Garden rehearsal',issued:new Date().toISOString(),legacy:false,complimentary:true};started=true;arrivalSequence=null;closePanel();keys.clear();third=0;camMode=-1;
   let spot;
   for(const d of [1.4,2,2.6,3.2]){for(let j=0;j<16;j++){const ang=j*Math.PI/8,q=[a.x+Math.cos(ang)*d,a.z+Math.sin(ang)*d];if(!valid(...q)||position(q[1],q[0]).i!==l.zone)continue;[x,z]=q;zone=l.zone;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(-.63,Math.hypot(a.x-x,a.z-z));skyState(zone);cameraUpdate();if(interactionTarget()===a){spot=q;break;}}if(spot)break;}
   if(!spot)throw Error('Cannot target actual Willow Garden landmark');
   const route=routeTo(l.zone,[0,a.z],spot);let prev=[0,a.z],segments=[];for(const p of route){const n=Math.max(1,Math.ceil(Math.hypot(p[0]-prev[0],p[1]-prev[1])/.5));for(let k=1;k<=n;k++)segments.push(valid(prev[0]+(p[0]-prev[0])*k/n,prev[1]+(p[1]-prev[1])*k/n));prev=p;}
   renderVisit=()=>camera.updateMatrixWorld();
   return {garden:[l.x,l.z],spot,route,routeValid:segments.every(Boolean),centerBlocked:!valid(l.x,l.z),target:interactionTarget()?.name,wallet,count:n,glass:!!root?.getObjectByName('glass globe'),flowers:!!root?.getObjectByName('sunflower west')&&!!root?.getObjectByName('sunflower east'),world:worldGraph.validate().valid};
  },
  fishState(){
   const root=scene.getObjectByName('aero.demo-garden.willow'),school=root.aeroFish;
   return {fictional:school.group.userData.fictional,time:school.time,count:school.group.children.length,positions:school.group.children.map(f=>f.position.toArray()),tail:school.group.children[0].getObjectByName('swimming tail').rotation.y};
  },
  fishCanvas(){
   const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');
   const q=[[l.x+3.5,l.z+2.1],[l.x+2.8,l.z+2.6]].find(p=>valid(...p));if(!q)throw Error('No walkable fish observation point');
   const old=[x,z,yaw,pitch,pxLast,pzLast,footX,footZ];[x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(l.x-x,l.z-z);pitch=Math.atan2(3.30-1.78,Math.hypot(l.x-x,l.z-z));cameraUpdate();renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');[x,z,yaw,pitch,pxLast,pzLast,footX,footZ]=old;cameraUpdate();return data;
  },
  swimApproach(){
   const a=amenities.find(o=>o.kind==='aeroSwimPocket'),l=parkLandmarks.find(o=>o.kind==='garden'&&o.name==='Ocean Rest Court');if(!a||!l)throw Error('Missing swim portal');
   zone=l.zone;skyState(zone);let q;for(const dz of [2.1,2.4,2.7,3.0,3.3]){for(const dx of [0,-.3,.3,-.7,.7]){const p=[l.x+dx,l.z+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No real walkable swim portal');return {q,target:interactionTarget()?.kind,pose:[x,z,yaw,pitch,zone],world:worldGraph.validate().valid,wallet,centerBlocked:!valid(l.x,l.z)};
  },
  swimState(){return {active:!!aeroSwim?.movement.active,pocket:aeroSwim?.movement.position,medium:aeroSwim?.medium,surfaceY:aeroSwim?.surfaceY,fog:aeroSwim?.scene.fog.density,surface:aeroSwim?.surface.position.y,status:$('swim-status')?.textContent,pose:[x,z,yaw,pitch,zone],minute:journey.minute,wallet,panel:$('panel').hidden,fish:aeroSwim?.fish.map(f=>f.position.toArray()),visibleFish:aeroSwim?.fish.filter(f=>f.visible).length,highDetail:aeroSwim?.highDetail,jumpHeight,jumpVelocity}},
  observeSwimDeparture(){sessionStorage.removeItem('swimDeparture');window.addEventListener('pagehide',e=>{sessionStorage.setItem('swimDeparture',JSON.stringify({trusted:e.isTrusted,state:this.swimState(),safe:playerWalkable(x,z),hud:!!$('aero-swim-hud'),body:document.body.classList.contains('aero-swim'),keys:keys.size,drag:!!swimDrag,css:$('css').style.display}))},{once:true})},
  swimCanvas(){aeroSwim.tick(0,{aspect:innerWidth/innerHeight});renderer.render(aeroSwim.scene,aeroSwim.camera);return renderer.domElement.toDataURL('image/png')},
  tubesApproach(direction=false){
   const a=amenities.find(o=>o.kind===(direction?'aeroWaterTubesDirection':'aeroWaterTubes')),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='world-ocean'&&o.name==='Ocean Rest Court');if(!a||!l)throw Error('Missing Ocean Rest waterways');zone=l.zone;skyState(zone);let q;
   for(const dx of [-2.1,-2.4,-2.7,-3.0]){for(const dz of [-.44,-.8,-.1,-1.2,.3]){const p=[l.x+dx,l.z+dz];if(!valid(...p)||position(p[1],p[0]).i!==zone)continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No walkable waterway control');return {q,centerBlocked:!valid(l.x,l.z),range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet,classicDewdrop:amenities.some(o=>o.kind==='aeroDewdrop'&&o.zone===zone),world:worldGraph.validate().valid};
  },
  tubesState(){const a=amenities.find(o=>o.kind==='aeroWaterTubes').station;return {paused:a.paused,elapsed:a.elapsed,phase:a.phase,direction:a.direction,fish:a.fish.map(o=>o.f.position.toArray()),heading:a.fish[0].f.quaternion.toArray(),arrows:a.arrows.map(o=>o.a.quaternion.toArray()),chambers:a.chambers.length,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind,toast:$('toast').textContent}},
  tubesIsolatedCanvas(){const a=amenities.find(o=>o.kind==='aeroWaterTubes').station;const isolated=new THREE.Scene();isolated.background=new THREE.Color(0x325165);const model=a.root.clone(true);model.position.set(0,0,0);isolated.add(model);isolated.add(new THREE.HemisphereLight(0xffffff,0x517167,2));const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(5,7,6);isolated.add(sun);const view=new THREE.PerspectiveCamera(41,1,.01,30);view.position.set(7.5,5.6,5.8);view.lookAt(0,2.25,0);const c=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});try{c.setSize(420,420);c.render(isolated,view);return c.domElement.toDataURL('image/png')}finally{c.dispose()}},
  tubesCanvas(){const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='world-ocean'&&o.name==='Ocean Rest Court');const q=[[l.x-4.8,l.z+3.8],[l.x-5.1,l.z+3.9],[l.x-4.5,l.z+4.3],[l.x-5.4,l.z+2.6]].find(p=>valid(...p)&&position(p[1],p[0]).i===l.zone);if(!q)throw Error('No valid waterway wide view');const old=[x,z,yaw,pitch,pxLast,pzLast,footX,footZ];[x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(l.x-x,l.z-z);pitch=Math.atan2(2.75-1.78,Math.hypot(l.x-x,l.z-z));cameraUpdate();renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');[x,z,yaw,pitch,pxLast,pzLast,footX,footZ]=old;cameraUpdate();return data},
  screenApproach(width=false){
   const a=amenities.find(o=>o.kind===(width?'aeroWaterScreenFlow':'aeroWaterScreen')),w=dateAttractions.find(o=>o.id==='wishing-fountain');if(!a||!w)throw Error('Missing water screen');const [gx,gz]=w.center;zone=w.zone;skyState(zone);let q;
   for(const dx of [-2.1,-2.4,-2.7,-3.0]){for(const dz of [.42,.8,.1,1.2,-.2]){const p=[gx+dx,gz+dz];if(!valid(...p)||position(p[1],p[0]).i!==zone)continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No walkable water screen target');return {q,centerBlocked:!valid(gx,gz),range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet,classicDrops:w.drops.length,wishTarget:amenities.includes(w),gravity:!!w.gravityFountain};
  },
  screenState(){const a=amenities.find(o=>o.kind==='aeroWaterScreen').station;return {active:a.active,time:a.time,mode:a.mode,width:a.sheet.scale.x,visible:a.sheet.visible,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind,toast:$('toast').textContent}},
  screenIsolatedCanvas(){
   const w=dateAttractions.find(o=>o.id==='wishing-fountain'),a=w.waterScreen,isolated=new THREE.Scene();isolated.background=new THREE.Color(0x28465b);
   const model=a.root.clone(true);model.position.set(0,0,0);isolated.add(model);
   for(const child of w.root.children){if(child.isMesh&&child.geometry.type==='CylinderGeometry'&&Math.abs(child.position.x)<.01&&Math.abs(child.position.z)<.01&&child.position.y<1.23&&child.visible)isolated.add(child.clone(true))}
   isolated.add(new THREE.HemisphereLight(0xffffff,0x456d65,2));const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(3,6,4);isolated.add(sun);
   const view=new THREE.PerspectiveCamera(36,1,.01,25);view.position.set(-2.5,3.3,5.5);view.lookAt(0,2.0,0);
   const canvas=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});try{canvas.setSize(420,420);canvas.render(isolated,view);return canvas.domElement.toDataURL('image/png')}finally{canvas.dispose()}
  },
  screenCanvas(){const w=dateAttractions.find(o=>o.id==='wishing-fountain'),[gx,gz]=w.center;const q=[[gx,gz+4.1],[gx+.4,gz+3.9],[gx-1.1,gz+3.6],[gx+1.1,gz+3.6],[gx,gz+3.15]].find(p=>valid(...p)&&position(p[1],p[0]).i===w.zone);if(!q)throw Error('No valid water screen view');const old=[x,z,yaw,pitch,pxLast,pzLast,footX,footZ];[x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(gx-x,gz-z);pitch=Math.atan2(2.3-1.78,Math.hypot(gx-x,gz-z));cameraUpdate();renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');[x,z,yaw,pitch,pxLast,pzLast,footX,footZ]=old;cameraUpdate();return data},
  gravityApproach(pattern=false){
   const a=amenities.find(o=>o.kind===(pattern?'aeroGravityPattern':'aeroGravityFountain')),w=dateAttractions.find(o=>o.id==='wishing-fountain');if(!a||!w)throw Error('Missing gravity fountain');const [gx,gz]=w.center;zone=w.zone;skyState(zone);let q;
   for(const dx of [2.1,2.4,2.7,3.0]){for(const dz of [-.52,-.2,-.85,-1.2,.2]){const p=[gx+dx,gz+dz];if(!valid(...p)||position(p[1],p[0]).i!==zone)continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No walkable gravity fountain target');return {q,centerBlocked:!valid(gx,gz),range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet,classicDrops:w.drops.length,wishTarget:amenities.includes(w)};
  },
  gravityState(){const a=amenities.find(o=>o.kind==='aeroGravityFountain').station;return {active:a.active,time:a.time,pattern:a.pattern,color:a.drops.material.color.getHex(),visible:a.drops.visible,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind,toast:$('toast').textContent}},
  gravityIsolatedCanvas(){
   const a=amenities.find(o=>o.kind==='aeroGravityFountain').station;
   const isolated=new THREE.Scene();isolated.background=new THREE.Color(0x28465b);const w=dateAttractions.find(o=>o.id==='wishing-fountain');
   const model=a.root.clone(true);model.position.set(0,0,0);isolated.add(model);
   // Actual installed basin meshes from the existing Classic fountain, not recreated test models.
   for(const child of w.root.children){if(child.isMesh&&child.geometry.type==='CylinderGeometry'&&Math.abs(child.position.x)<.01&&Math.abs(child.position.z)<.01&&child.position.y<1.23&&child.visible){isolated.add(child.clone(true))}}
   isolated.add(new THREE.HemisphereLight(0xffffff,0x456d65,2));const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(3,6,4);isolated.add(sun);
   const view=new THREE.PerspectiveCamera(36,1,.01,25);view.position.set(4.8,3.5,2.3);view.lookAt(0,1.08,0);
   const canvas=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});try{canvas.setSize(420,420);canvas.render(isolated,view);return canvas.domElement.toDataURL('image/png')}finally{canvas.dispose()}
  },
  gravityCanvas(){const w=dateAttractions.find(o=>o.id==='wishing-fountain'),[gx,gz]=w.center;const q=[[gx+4.4,gz-1.1],[gx+4.8,gz+.8],[gx+4.4,gz+1.4],[gx+3.8,gz-2]].find(p=>valid(...p)&&position(p[1],p[0]).i===w.zone);if(!q)throw Error('No valid wider gravity fountain view');const old=[x,z,yaw,pitch,pxLast,pzLast,footX,footZ];[x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(gx-x,gz-z);pitch=Math.atan2(1.5-1.78,Math.hypot(gx-x,gz-z));cameraUpdate();renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');[x,z,yaw,pitch,pxLast,pzLast,footX,footZ]=old;cameraUpdate();return data},
  undergrassApproach(){
   const a=amenities.find(o=>o.kind==='aeroUndergrass'),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='great-aviary'&&o.name==='Canopy Rest Terrace');if(!a||!l)throw Error('Missing undergrass water window');
   zone=l.zone;skyState(zone);let q=null;
   const [ux,uz]=a.exhibitCenter;
   for(const dz of [2.55,2.25,1.95,1.75]){for(const dx of [0,.4,-.4,.8,-.8]){const p=[ux+dx,uz+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No safe undergrass approach');
   const route=routeTo(zone,[0,q[1]],q);let prior=[0,q[1]],safe=true;for(const p of route){let n=Math.max(1,Math.ceil(Math.hypot(p[0]-prior[0],p[1]-prior[1])/.5));for(let k=1;k<=n;k++)safe&&=valid(prior[0]+(p[0]-prior[0])*k/n,prior[1]+(p[1]-prior[1])*k/n);prior=p}
   return {q,center:[ux,uz],separation:Math.hypot(ux-l.x,uz-l.z),centerBlocked:!valid(l.x,l.z)&&!valid(ux,uz),routeValid:safe,range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet,world:worldGraph.validate().valid};
  },
  undergrassState(){const a=amenities.find(o=>o.kind==='aeroUndergrass').station;return {paused:a.paused,time:a.time,fish:a.fish.map(i=>i.f.position.toArray()),wallet,panelHidden:$('panel').hidden,toast:$('toast').textContent,target:interactionTarget()?.kind}},
  undergrassCanvas(){cameraUpdate();renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png')},
  livingEarthApproach(){
   const a=amenities.find(o=>o.kind==='aeroLivingEarth'),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='great-aviary'&&o.name==='Canopy Rest Terrace');if(!a||!l)throw Error('Missing living Earth globe');
   zone=l.zone;skyState(zone);let q=null;
   for(const dx of [2.1,2.4,2.7,3.0]){for(const dz of [.42,.8,.1,1.2,-.3]){const p=[l.x+dx,l.z+dz];if(!valid(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No safe Living Earth approach');return {q,centerBlocked:!valid(l.x,l.z),range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet};
  },
  livingEarthState(){const a=amenities.find(o=>o.kind==='aeroLivingEarth').station;return {selected:a.selected,angle:a.angle,cloudAngle:a.cloudAngle,icons:a.icons.map(i=>i.scale.x),earth:a.earth.visible,shell:a.shell.visible,interior:a.interior.root.visible,habitats:a.interior.groups.map(g=>g.visible),habitatNames:a.interior.groups.map(g=>g.name),high:a.highDetail,maps:[a.earth.material.map.image.width,a.cloud.material.map.image.width],vertices:[a.earth,a.cloud,a.shell].map(m=>m.geometry.attributes.position.count),fishVertices:a.interior.groups[0].getObjectByName('fish body').geometry.attributes.position.count,counts:a.interior.groups.map(g=>g.children.length),wallet,panelHidden:$('panel').hidden,toast:$('toast').textContent,target:interactionTarget()?.kind}},
  livingEarthIsolatedCanvas(){
   const a=amenities.find(o=>o.kind==='aeroLivingEarth').station;
   const isolated=new THREE.Scene();isolated.background=new THREE.Color(0xb0e5f8);
   const model=a.root.clone(true);model.position.set(0,0,0);isolated.add(model);
   isolated.add(new THREE.HemisphereLight(0xffffff,0x456d65,2));
   const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(3,6,4);isolated.add(sun);
   const view=new THREE.PerspectiveCamera(37,1,.01,25);view.position.set(3.6,2.7,1.5);view.lookAt(0,2.04,0);
   const canvas=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});try{canvas.setSize(420,420);canvas.render(isolated,view);return canvas.domElement.toDataURL('image/png')}finally{canvas.dispose()}
  },
  livingEarthCanvas(){const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='great-aviary'&&o.name==='Canopy Rest Terrace');const q=[[l.x+4.4,l.z+1.4],[l.x+4.6,l.z+.8],[l.x+4.8,l.z+2.0]].find(p=>valid(...p)&&position(p[1],p[0]).i===l.zone);if(!q)throw Error('No valid wider Living Earth view');const old=[x,z,yaw,pitch,pxLast,pzLast,footX,footZ];[x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(l.x+.55-x,l.z-z);pitch=Math.atan2(1.89-1.78,Math.hypot(l.x+.55-x,l.z-z));cameraUpdate();renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');[x,z,yaw,pitch,pxLast,pzLast,footX,footZ]=old;cameraUpdate();return data},
  reflectionApproach(which){
   const kind=which==='turn'?'aeroReflectionTurn':which==='pattern'?'aeroReflectionPattern':'aeroReflectionObserve',a=amenities.find(o=>o.kind===kind),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='hidden-kingdom'&&o.name==='Lantern Alcove');if(!a||!l)throw Error('Missing physical Lantern Alcove reflection');
   zone=l.zone;skyState(zone);let q=null,side=which==='turn'?-1:1;
   for(const dx of [2.1,2.4,2.7,3.0]){for(const dz of [.42,.8,.1,1.2,-.3]){const p=[l.x+side*dx,l.z+dz];if(!valid(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No safe reflection approach');return {q,centerBlocked:!valid(l.x,l.z),range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet};
  },
  reflectionState(){const a=amenities.find(o=>o.kind==='aeroReflectionObserve').station;return {revealed:a.revealed,selected:a.selected,goal:a.goal,round:a.round,solved:a.solved,captures:a.captures,clue:a.clue.visible,goalGlyph:a.glyph.geometry.type,stem:a.stems[0].material.emissiveIntensity,wallet,panelHidden:$('panel').hidden,toast:$('toast').textContent}},
  reflectionCanvas(){const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='hidden-kingdom'&&o.name==='Lantern Alcove');const old=[yaw,pitch];yaw=Math.atan2(l.x-x,l.z-z);pitch=Math.atan2(1.67-1.78,Math.hypot(l.x-x,l.z-z));cameraUpdate();renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');[yaw,pitch]=old;cameraUpdate();return data},
  dewdropApproach(kind='aeroDewdrop'){
   const a=amenities.find(o=>o.kind===kind),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='world-ocean'&&o.name==='Ocean Rest Court');if(!a||!l)throw Error('Missing physical Ocean Rest dewdrop');
   zone=l.zone;skyState(zone);let q=null;
   for(const dx of [2.1,2.4,2.7,3.0]){for(const dz of [.42,.8,.1,1.2,-.3]){const p=[l.x+dx,l.z+dz];if(!valid(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No safe dewdrop approach');return {q,centerBlocked:!valid(l.x,l.z),range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet};
  },
  dewdropState(){const a=amenities.find(o=>o.kind==='aeroDewdrop').station;return {active:a.active,day:a.day,glow:a.glow,prism:a.prism,prismUniform:a.orb.material.uniforms.prism.value,dropColor:a.dropMat.color.getHex(),selector:a.stem.material.emissive.getHex(),drops:a.drops.count,marker:a.marker.material.emissiveIntensity,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind}},
  dewdropDay(minute){parkCalendar.minute=minute;journey.minute=minute;smoothLight(1);},
  dewdropCanvas(){const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='world-ocean'&&o.name==='Ocean Rest Court');const old=[yaw,pitch];yaw=Math.atan2(l.x-x,l.z-z);pitch=Math.atan2(1.69-1.78,Math.hypot(l.x-x,l.z-z));cameraUpdate();renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');[yaw,pitch]=old;cameraUpdate();return data},
  aquariumApproach(kind='aeroAquarium'){
   const a=amenities.find(o=>o.kind===kind),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');if(!a)throw Error('Missing aquarium globe');
   let q=null;for(const dx of [-2.1,-2.4,-2.7,-3.0,0,.5,-.5]){for(const dz of [.48,.8,.1,1.2,-.3,2.1,2.4,2.7,3.0]){const p=[l.x+dx,l.z+dz];if(!valid(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No actual walkable aquarium target');return {q,range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet};
  },
  aquariumState(){const a=amenities.find(o=>o.kind==='aeroAquarium').station;return {active:a.active,time:a.time,current:a.current,ringColor:a.ring.material.emissive.getHex(),fish:a.fish.length,positions:a.fish.map(o=>o.f.position.toArray()),ring:a.ring.material.emissiveIntensity,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind}},
  aquariumCanvas(){const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');const old=[yaw,pitch];yaw=Math.atan2(l.x-x,l.z-z);pitch=Math.atan2(1.86-1.78,Math.hypot(l.x-x,l.z-z));cameraUpdate();renderer.render(scene,camera);const data=renderer.domElement.toDataURL('image/png');[yaw,pitch]=old;cameraUpdate();return data},
  guideApproach(){
   const a=amenities.find(o=>o.kind==='aeroGuide'),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');if(!a)throw Error('Missing guide');
   let q=null;for(const dz of [2.1,2.4,2.7,3.0]){for(const dx of [0,.4,-.4,.8,-.8,1.2,-1.2]){const p=[l.x+dx,l.z+dz];if(!valid(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No actual walkable guide target');return {q,range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet};
  },
  guideState(){const g=amenities.find(o=>o.kind==='aeroGuide').station;return {active:g.active,arm:g.arm.rotation.z,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind}},
  guideCanvas(){cameraUpdate();renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png')},
  terrariumApproach(kind='aeroTerrarium'){
   const a=amenities.find(o=>o.kind===kind),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');if(!a)throw Error('Missing physical flora terrarium');
   let q=null;for(const dx of [2.10,2.4,2.7,3.0]){for(const dz of [-.94,-1.35,-.6,-1.8,-.2]){const p=[l.x+dx,l.z+dz];if(!valid(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}
   if(!q)throw Error('No actual walkable flora terrarium target');return {q,range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet};
  },
  terrariumState(){const t=amenities.find(o=>o.kind==='aeroTerrarium').station,tip=new THREE.Matrix4();t.orb.getObjectByName('new growth tips').getMatrixAt(2,tip);return {tipY:tip.elements[13],active:t.active,intensity:t.intensity,lit:t.lit,growth:t.growth,plants:t.plants.length,mist:t.drops.filter(x=>x.visible).length,height:t.orb.position.y,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind}},
  terrariumCanvas(){cameraUpdate();renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png')},
  kioskApproach(){
   const a=amenities.find(o=>o.kind==='aeroKiosk'),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');
   if(!a)throw Error('Missing physical AquaOS terminal');
   let q=null;
   for(const dx of [-2.7,-3.0,-3.2,-2.4,-2.1]){for(const dz of [-.66,-1.1,-1.5,.1,.6,-2.1]){
     const p=[l.x+dx,l.z+dz];if(!valid(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;
     yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();
     if(interactionTarget()===a){q=p;break}
   }if(q)break}
   if(!q)throw Error('No actual walkable AquaOS target');
   return {q,range:Math.hypot(a.x-x,a.z-z),target:interactionTarget()?.kind,wallet};
  },
  kioskWallpaperApproach(){const a=amenities.find(o=>o.kind==='aeroKioskWallpaper');if(!a)throw Error('Missing real AquaOS mouse target');zone=a.zone;skyState(zone);let q=null;for(const dx of [-1.3,-1.5,-1.7,-1.9]){for(const dz of [0,.25,-.25,.5,-.5]){const p=[a.x+dx,a.z+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}if(!q)throw Error('Cannot target real AquaOS wallpaper mouse');return {q,target:interactionTarget().kind,range:Math.hypot(a.x-x,a.z-z),mouse:[a.x,a.y,a.z]};},
  kioskDisplayApproach(){const a=amenities.find(o=>o.kind==='aeroKioskDisplay');if(!a)throw Error('Missing real AquaOS mouse target');zone=a.zone;skyState(zone);let q=null;for(const dx of [-1.3,-1.5,-1.7,-1.9]){for(const dz of [0,.25,-.25,.5,-.5]){const p=[a.x+dx,a.z+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}if(!q)throw Error('Cannot target real AquaOS display key');return {q,target:interactionTarget().kind,range:Math.hypot(a.x-x,a.z-z),key:[a.x,a.y,a.z]};},
  kioskPuzzleApproach(){const a=amenities.find(o=>o.kind==='aeroKioskPuzzle');if(!a)throw Error('Missing real AquaOS puzzle keyboard target');zone=a.zone;skyState(zone);let q=null;for(const dx of [-1.3,-1.5,-1.7,-1.9]){for(const dz of [0,.25,-.25,.5,-.5]){const p=[a.x+dx,a.z+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}if(!q)throw Error('Cannot target real AquaOS puzzle keyboard');return {q,target:interactionTarget().kind,range:Math.hypot(a.x-x,a.z-z),keyboard:[a.x,a.y,a.z]};},
  kioskReefApproach(){const a=amenities.find(o=>o.kind==='aeroKioskReef');if(!a)throw Error('Missing real AquaOS teal survey key');zone=a.zone;skyState(zone);let q=null;for(const dx of [-1.3,-1.5,-1.7,-1.9]){for(const dz of [0,.25,-.25,.5,-.5]){const p=[a.x+dx,a.z+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}if(!q)throw Error('Cannot target real AquaOS teal survey key');return {q,target:interactionTarget().kind,range:Math.hypot(a.x-x,a.z-z),keyboard:[a.x,a.y,a.z]};},
  kioskPaintApproach(){const a=amenities.find(o=>o.kind==='aeroKioskPaint');if(!a)throw Error('Missing real AquaOS gold painter key');zone=a.zone;skyState(zone);let q=null;for(const dx of [-1.3,-1.5,-1.7,-1.9]){for(const dz of [0,.25,-.25,.5,-.5]){const p=[a.x+dx,a.z+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}if(!q)throw Error('Cannot target real AquaOS gold painter key');return {q,target:interactionTarget().kind,range:Math.hypot(a.x-x,a.z-z),keyboard:[a.x,a.y,a.z]};},
  kioskTideApproach(){const a=amenities.find(o=>o.kind==='aeroKioskTide');if(!a)throw Error('Missing real AquaOS purple Tide Stacks key');zone=a.zone;skyState(zone);let q=null;for(const dx of [-1.3,-1.5,-1.7,-1.9]){for(const dz of [0,.25,-.25,.5,-.5]){const p=[a.x+dx,a.z+dz];if(!valid(...p)||!playerWalkable(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();if(interactionTarget()===a){q=p;break}}if(q)break}if(!q)throw Error('Cannot target real AquaOS purple Tide Stacks key');return {q,target:interactionTarget().kind,range:Math.hypot(a.x-x,a.z-z),keyboard:[a.x,a.y,a.z]};},
  kioskState(){const k=amenities.find(o=>o.kind==='aeroKiosk').station;return {displayMode:k.displayMode,displayPref:museumDisplayMode,fullSave:localStorage.getItem("after-the-tide-life-v1"),mode:k.mode,puzzle:k.puzzle,reef:k.reef,paint:k.paint,tide:k.tide,wallpaper:k.wallpaper,saverKind:k.saverKind,nextSaver:k.nextSaver,bubbleVisible:k.bubbleVisible,bubbleCount:k.bubbleCount,bubblePositions:k.bubblePositions.map(p=>p.toArray()),visible:k.app.visible,desktop:k.desktop.visible,desktopTexture:!!k.desktop.material.map,keys:k.keycaps.count,mouse:k.mouse.visible,feed:k.feed.visible,time:k.time,idleTime:k.idleTime,idleArmed:k.idleArmed,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind}},
  kioskCanvas(){cameraUpdate();renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png')},
  kioskLeave(){const next=zones.findIndex((v,i)=>i!==zone);jump(next);return zone},
  kioskSave(){if(!saveLife())throw Error('Unable to save');const raw=JSON.parse(localStorage.getItem('after-the-tide-life-v1'));return {owner:raw.owner,data:raw.data}},
  kioskNight(){parkCalendar.minute=1320;journey.minute=1320;smoothLight(1);return {minute:journey.minute,sun:sun.intensity}},
  bubbleApproach(){
   const a=amenities.find(o=>o.kind==='aeroBubble'),l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');
   if(!a)throw Error('Missing bubble station');
   let q=null;
   for(const dx of [2.2,2.5,2.8,3.1]){for(const dz of [1.75,1.15,2.1,-1.4,-1.8,.9]){
     const p=[l.x+dx,l.z+dz];if(!valid(...p))continue;[x,z]=p;pxLast=x;pzLast=z;footX=x;footZ=z;
     yaw=Math.atan2(a.x-x,a.z-z);pitch=Math.atan2(a.y-zones[zone].y-1.78,Math.hypot(a.x-x,a.z-z));cameraUpdate();
     if(interactionTarget()===a){q=p;break;}
   }if(q)break;}
   if(!q)throw Error('No actual walkable target for release button');
   return {q,target:interactionTarget()?.kind,range:Math.hypot(a.x-x,a.z-z),wallet,active:a.station.active,cloudVisible:a.station.cloud.visible};
  },
  // Register after the game's actual key handler. Preserve the immediate state
  // and optionally render one scene frame synchronously, even on slow CI GPUs.
  armBubbleCapture(screenshot,depart=false){
   window.addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='e')return;this.lastRelease=this.bubbleState();if(screenshot&&this.lastRelease.active)this.lastReleaseImage=this.bubbleCanvas();if(depart)this.lastDeparture=this.bubbleLeave();},{once:true});
  },
  bubbleLeave(){const prior=this.bubbleState();if(!prior.active)throw Error("Bubble was inactive before departure");const origin=zone,district=this.kioskLeave();return {origin,district,actual:position(z,x).i,station:this.bubbleState()}},
  bubbleState(){const a=amenities.find(o=>o.kind==='aeroBubble');return {active:a.station.active,visible:a.station.cloud.visible,meshes:a.station.cloud.children.filter(m=>m.visible).length,wallet,panelHidden:$('panel').hidden,target:interactionTarget()?.kind}},
  bubbleCanvas(){
   const old=[x,z,yaw,pitch,pxLast,pzLast,footX,footZ],l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');
   const spot=[[l.x+3.5,l.z+2.1],[l.x+3.1,l.z+2.6]].find(p=>valid(...p));if(!spot)throw Error('No walkable bubble observation point');
   [x,z]=spot;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(l.x+1.2-x,l.z+.58-z);pitch=.10;cameraUpdate();renderer.render(scene,camera);
   const data=renderer.domElement.toDataURL('image/png');[x,z,yaw,pitch,pxLast,pzLast,footX,footZ]=old;cameraUpdate();return data;
  },
  canvas(){
   const l=parkLandmarks.find(o=>o.kind==='garden'&&zones[o.zone].id==='wildlands'&&o.name==='Willow Garden');
   const old=[x,z,yaw,pitch,pxLast,pzLast,footX,footZ];
   // Photograph from a real walkable side approach, face the center planting.
   const spots=[[l.x+3.1,l.z+.6],[l.x-3.1,l.z+.6],[l.x+2.8,l.z+2],[l.x-2.8,l.z+2]];
   const q=spots.find(p=>valid(...p));if(!q)throw Error('No walkable sculpture viewing point');
   [x,z]=q;pxLast=x;pzLast=z;footX=x;footZ=z;yaw=Math.atan2(l.x-x,l.z-z);pitch=0;cameraUpdate();renderer.render(scene,camera);
   const data=renderer.domElement.toDataURL('image/png');
   [x,z,yaw,pitch,pxLast,pzLast,footX,footZ]=old;cameraUpdate();return data;
  }
 };
};
const browser=await chromium.launch({executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
const page=await browser.newPage({viewport:process.env.RATLAW_KIOSK_TOUCH?{width:390,height:844}:{width:1024,height:720},hasTouch:!!process.env.RATLAW_KIOSK_TOUCH,deviceScaleFactor:(process.env.RATLAW_BUBBLE_SCREENSHOT||process.env.RATLAW_GUIDE_SCREENSHOT||process.env.RATLAW_TERRARIUM_SCREENSHOT) ? .3 : .5});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});page.on('console',msg=>{const t=msg.text();if(msg.type()==='error'&&/shader|WebGLProgram|GL_INVALID/i.test(t)){errors.push(t);console.error(t)}});
await page.route('**/*',async route=>{const url=route.request().url(),base=url.startsWith(cdn)?cdn:origin;if(!url.startsWith(base))return route.abort();const dir=base===cdn?three:root,path=resolve(dir,url.slice(base.length).split('?')[0]||'index.html');if(!path.startsWith(dir))return route.abort();if(path===root+'index.html'){
 const source=readFileSync(path,'utf8'),needle='initPhysical();buildGeography();';assert.equal(source.split(needle).length,2);
 return route.fulfill({contentType:'text/html',body:source.replace(needle,()=>`initPhysical();\n(${fixture.toString()})();\nbuildGeography();`)});
 }return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}})});
async function boot(url,{cold=false}={}){await page.goto(url,{waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.demoGardenTest,{},{timeout:Number(process.env.RATLAW_BOOT_TIMEOUT||150000),polling:200});if(process.env.RATLAW_KIOSK_TOUCH){await page.locator('#enter').tap({timeout:90000});assert.equal(await page.locator('#intro').evaluate(el=>el.hidden),true);}else if(process.env.RATLAW_ECONOMY_QA||process.env.RATLAW_KIOSK_TEST||process.env.RATLAW_PUBLIC_BENCH_TEST||process.env.RATLAW_EARTH_QUALITY_QA){await page.locator('#enter').click({timeout:90000});assert.equal(await page.locator('#intro').evaluate(el=>el.hidden),true);}// Graphics detail is a session-local toggle in production, not a save field.
if(process.env.RATLAW_ECONOMY_QA&&!cold){await page.evaluate(()=>demoGardenTest.snapshot());await page.locator('#hud:not(.arriving)').waitFor({timeout:30000});const click=async id=>process.env.RATLAW_KIOSK_TOUCH?await page.locator(id).tap({timeout:30000}):await page.locator(id).click({timeout:30000});if(!/Economy/.test(await page.locator('#detail').textContent())){if(!await page.locator('#detail').isVisible())await click('#more');await click('#detail');}assert.match(await page.locator('#detail').textContent(),/Economy/);}
return page.evaluate(()=>demoGardenTest.snapshot());}
try{
 const check=await boot(origin);console.log('Actual Willow Garden approach',check);
 assert.equal(check.count,1);assert.equal(check.glass,true);assert.equal(check.flowers,true);assert.equal(check.world,true);
 // Current Classic district geometry puts Willow Garden here; the earlier B32 z-coordinate is obsolete.
 assert.deepEqual(check.garden,[-40,51.94666666666667]);assert.equal(check.target,'Willow Garden');assert.equal(check.centerBlocked,true);assert.equal(check.routeValid,true);assert.ok(check.route.length>0);
if(process.env.RATLAW_PUBLIC_BENCH_TEST){
 const click=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());
 for(const variant of ['willow','ocean']){
  const a=await page.evaluate(v=>demoGardenTest.publicBenchApproach(v),variant);console.log('Actual bench approach',variant,a);assert.equal(a.target,variant);assert.ok(a.valid&&a.exit&&a.range<=3.6&&a.counts.willow===2&&a.counts.ocean>=2&&a.counts.classic>0);
  if(process.env.RATLAW_BENCH_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.publicBenchCanvas());writeFileSync(process.env.RATLAW_BENCH_SCREENSHOT+'-'+variant+'-approach.png',Buffer.from(img.data.split(',')[1],'base64'))}
  await click();let seated=await page.evaluate(()=>demoGardenTest.publicBenchState());assert.equal(seated.variant,variant);assert.deepEqual(seated.position,a.seat);assert.ok(seated.panelHidden);assert.equal(seated.wallet,a.wallet);
  if(process.env.RATLAW_BENCH_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.publicBenchCanvas(true));writeFileSync(process.env.RATLAW_BENCH_SCREENSHOT+'-'+variant+'-seated.png',Buffer.from(img.data.split(',')[1],'base64'));console.log('Seated front-view avatar',variant,img.bodyVisible);assert.ok(img.bodyVisible,'front-view seat avatar should be visible') }
  await click();const standing=await page.evaluate(()=>demoGardenTest.publicBenchState());assert.equal(standing.kind,null);assert.ok(standing.walkable&&standing.panelHidden);assert.notDeepEqual(standing.position,a.seat);
  await page.evaluate(v=>demoGardenTest.publicBenchApproach(v),variant);await click();await page.keyboard.down('w');await page.waitForFunction(()=>!demoGardenTest.publicBenchState().kind,{},{timeout:15000,polling:100});await page.keyboard.up('w');assert.ok((await page.evaluate(()=>demoGardenTest.publicBenchState())).walkable);
 }
 const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin,{cold:true});assert.equal((await page.evaluate(()=>demoGardenTest.publicBenchState())).kind,null);assert.equal(errors.length,0);console.log('PASS two distinct physical Aero public seating variants, existing Classic seats and route preserved, actual sit/stand/movement, safe cold reload and unchanged economy');
}else if(process.env.RATLAW_SWIM_TEST){
 const touch=!!process.env.RATLAW_KIOSK_TOUCH;
 const enter=async()=>{if(touch){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e');await page.locator('#aero-swim-hud').waitFor({timeout:20000})};
 const session=touch?await page.context().newCDPSession(page):null;
 const holdUntil=async(key,label,predicate)=>{let b;if(touch){b=await page.getByRole('button',{name:label,exact:true}).boundingBox();assert.ok(b);await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width/2,y:b.y+b.height/2,id:1}]})}else await page.keyboard.down(key);
 try{await page.waitForFunction(predicate,{},{timeout:45000,polling:150})}finally{if(touch)await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});else await page.keyboard.up(key)}};
 const exit=async(emergency=false)=>{if(touch)await page.getByRole('button',{name:emergency?'Emergency return':'Return at portal',exact:true}).tap();else await page.keyboard.press(emergency?'Escape':'e')};
 const entry=await page.evaluate(()=>demoGardenTest.swimApproach());console.log('Actual swim portal approach',entry);assert.equal(entry.target,'aeroSwimPocket');assert.ok(entry.world&&entry.centerBlocked);
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await enter();
 await page.waitForFunction(()=>demoGardenTest.swimState().status?.includes('Underwater'),{},{timeout:20000,polling:150});
 const initial=await page.evaluate(()=>demoGardenTest.swimState());assert.equal(initial.active,true);assert.equal(initial.medium,'water');assert.equal(initial.surface,initial.surfaceY);assert.equal(initial.fog,.052);assert.match(initial.status,/Underwater/);assert.deepEqual(initial.pose,entry.pose);if(process.env.RATLAW_ECONOMY_QA){assert.equal(initial.highDetail,false);assert.equal(initial.visibleFish,4);}
 if(process.env.RATLAW_SWIM_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.swimCanvas());writeFileSync(process.env.RATLAW_SWIM_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'))}
 await page.keyboard.press('i');assert.equal((await page.evaluate(()=>demoGardenTest.swimState())).panel,true);
 await holdUntil('w','↑',()=>demoGardenTest.swimState().pocket.z>-2.65);
 const moved=await page.evaluate(()=>demoGardenTest.swimState());console.log('Swim motion',moved);assert.ok(moved.pocket.z>initial.pocket.z);assert.deepEqual(moved.pose,initial.pose);assert.equal(moved.minute,initial.minute);
 await exit();assert.equal((await page.evaluate(()=>demoGardenTest.swimState())).active,true,'far return must be rejected');
 await holdUntil(' ','Rise',()=>{const s=demoGardenTest.swimState();return s.pocket.y>s.surfaceY+.15&&s.fog===.018});
 const risen=await page.evaluate(()=>demoGardenTest.swimState());assert.ok(risen.pocket.y>risen.surfaceY);assert.equal(risen.medium,'air');assert.equal(risen.fog,.018);assert.match(risen.status,/Above the waterline/);assert.equal(risen.minute,initial.minute);
 if(process.env.RATLAW_SWIM_AIR_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.swimCanvas());writeFileSync(process.env.RATLAW_SWIM_AIR_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'))}
 await holdUntil('c','Sink',()=>{const s=demoGardenTest.swimState();return s.pocket.y<s.surfaceY-.2&&s.fog===.052});
 const submerged=await page.evaluate(()=>demoGardenTest.swimState());assert.equal(submerged.medium,'water');assert.match(submerged.status,/Underwater/);assert.equal(submerged.wallet,initial.wallet);assert.deepEqual(submerged.pose,initial.pose);console.log('Crossed the water-air boundary in both directions',risen.pocket,submerged.pocket);
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(1000);const fixed=(await page.evaluate(()=>demoGardenTest.swimState())).fish;await page.waitForTimeout(700);assert.deepEqual((await page.evaluate(()=>demoGardenTest.swimState())).fish,fixed);
 await exit(true);const returned=await page.evaluate(()=>demoGardenTest.swimState());assert.equal(returned.active,false);assert.deepEqual(returned.pose,entry.pose);assert.equal(returned.wallet,entry.wallet);assert.equal(returned.jumpHeight,0);assert.equal(returned.jumpVelocity,0);
 await enter();assert.deepEqual((await page.evaluate(()=>demoGardenTest.swimState())).pocket,initial.pocket);
 await exit();assert.equal((await page.evaluate(()=>demoGardenTest.swimState())).active,false,'near physical return');
 const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar','gardenWishes'])assert.deepEqual(after.data[key],before.data[key],key);
 await enter();await holdUntil('w','↑',()=>demoGardenTest.swimState().pocket.z>-2.65);
 await page.evaluate(()=>demoGardenTest.observeSwimDeparture());await page.reload({waitUntil:'commit',timeout:90000});await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.demoGardenTest,{},{timeout:150000,polling:200});const departure=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('swimDeparture')));assert.ok(departure?.trusted,'real browser pagehide observed');assert.equal(departure.state.active,false);assert.deepEqual(departure.state.pose,entry.pose);assert.equal(departure.state.wallet,entry.wallet);assert.equal(departure.safe,true);assert.equal(departure.hud,false);assert.equal(departure.body,false);assert.equal(departure.keys,0);assert.equal(departure.drag,false);console.log('Verified actual post-pagehide swim return',departure);if(touch){await page.locator('#enter').tap({timeout:30000})}await page.evaluate(()=>demoGardenTest.snapshot());await page.evaluate(()=>demoGardenTest.swimApproach());const cold=await page.evaluate(()=>demoGardenTest.swimState());assert.equal(cold.active,false);assert.equal(cold.wallet,entry.wallet);assert.equal(errors.length,0);
 console.log('PASS actual physical swim entry, water-air crossing and re-submersion, held movement/vertical input, far refusal, emergency and physical return, reduced motion, repeat and cold save');process.exitCode=0;
}else if(process.env.RATLAW_TUBES_TEST){
 const interact=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.tubesApproach());console.log('Actual waterway approach',a);assert.equal(a.target,'aeroWaterTubes');assert.ok(a.range<=2.8&&a.centerBlocked&&a.classicDewdrop&&a.world);
 const t=await page.evaluate(()=>demoGardenTest.tubesState());assert.equal(t.chambers,2);assert.equal(t.fish.length,7);await page.waitForFunction(t=>demoGardenTest.tubesState().elapsed>t+.03,t.elapsed,{timeout:40000});const moved=await page.evaluate(()=>demoGardenTest.tubesState());assert.notDeepEqual(moved.fish,t.fish);await interact();const held=await page.evaluate(()=>demoGardenTest.tubesState());assert.ok(held.paused&&held.panelHidden);assert.equal(held.wallet,check.wallet);await page.waitForTimeout(650);assert.equal((await page.evaluate(()=>demoGardenTest.tubesState())).elapsed,held.elapsed);await interact();assert.equal((await page.evaluate(()=>demoGardenTest.tubesState())).paused,false);
 if(process.env.RATLAW_TUBES_DIRECTION_TEST){
  await page.emulateMedia({reducedMotion:'reduce'});const a=await page.evaluate(()=>demoGardenTest.tubesApproach(true));assert.equal(a.target,'aeroWaterTubesDirection');assert.ok(a.range<=2.8&&a.centerBlocked);const prev=await page.evaluate(()=>demoGardenTest.tubesState());assert.equal(prev.direction,1);if(process.env.RATLAW_TUBES_ISOLATED_PREFIX){const img=await page.evaluate(()=>demoGardenTest.tubesIsolatedCanvas());writeFileSync(process.env.RATLAW_TUBES_ISOLATED_PREFIX+'-forward.png',Buffer.from(img.split(',')[1],'base64'))}await interact();const reverse=await page.evaluate(()=>demoGardenTest.tubesState());console.log('Actual waterway reverse',reverse);assert.equal(reverse.direction,-1);assert.equal(reverse.phase,prev.phase);assert.deepEqual(reverse.fish,prev.fish);assert.notDeepEqual(reverse.heading,prev.heading);assert.notDeepEqual(reverse.arrows,prev.arrows);assert.equal(reverse.wallet,check.wallet);if(process.env.RATLAW_TUBES_ISOLATED_PREFIX){const img=await page.evaluate(()=>demoGardenTest.tubesIsolatedCanvas());writeFileSync(process.env.RATLAW_TUBES_ISOLATED_PREFIX+'-reverse.png',Buffer.from(img.split(',')[1],'base64'))}await interact();assert.equal((await page.evaluate(()=>demoGardenTest.tubesState())).direction,1);await interact();assert.equal((await page.evaluate(()=>demoGardenTest.tubesState())).direction,-1);await page.evaluate(()=>demoGardenTest.tubesApproach());
 }
 if(process.env.RATLAW_TUBES_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.tubesCanvas());writeFileSync(process.env.RATLAW_TUBES_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'))}
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(600);const still=await page.evaluate(()=>demoGardenTest.tubesState());await page.waitForTimeout(650);assert.equal((await page.evaluate(()=>demoGardenTest.tubesState())).elapsed,still.elapsed);await interact();assert.equal((await page.evaluate(()=>demoGardenTest.tubesState())).paused,true);
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.tubesState().paused&&demoGardenTest.tubesState().elapsed===0&&demoGardenTest.tubesState().direction===1,{},{timeout:40000});await page.evaluate(()=>demoGardenTest.tubesApproach());const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar','gardenWishes'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.tubesApproach());assert.equal((await page.evaluate(()=>demoGardenTest.tubesState())).paused,false);assert.equal((await page.evaluate(()=>demoGardenTest.tubesState())).direction,1);assert.equal(errors.length,0);console.log('PASS actual Waterway circuit, physical pause, dewdrop, reduced motion, exit and cold reload');
 }else if(process.env.RATLAW_SCREEN_TEST){
 const observe=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.screenApproach());console.log('Actual screen approach',a);assert.equal(a.target,'aeroWaterScreen');assert.ok(a.range<=2.8&&a.centerBlocked&&a.wishTarget&&a.gravity&&a.classicDrops===18);
 assert.equal((await page.evaluate(()=>demoGardenTest.screenState())).active,false);await observe();let t=await page.evaluate(()=>demoGardenTest.screenState());assert.ok(t.active&&t.visible&&t.panelHidden);assert.equal(t.wallet,check.wallet);
 await page.waitForFunction(time=>demoGardenTest.screenState().time>time+.03,t.time,{timeout:40000});console.log('Actual screen spill',await page.evaluate(()=>demoGardenTest.screenState()));
 if(process.env.RATLAW_SCREEN_WIDTH_TEST){
   await page.emulateMedia({reducedMotion:'reduce'});
   const b=await page.evaluate(()=>demoGardenTest.screenApproach(true));console.log('Actual width approach',b);assert.equal(b.target,'aeroWaterScreenFlow');
   const old=await page.evaluate(()=>demoGardenTest.screenState());if(process.env.RATLAW_SCREEN_ISOLATED_PREFIX){const img=await page.evaluate(()=>demoGardenTest.screenIsolatedCanvas());writeFileSync(process.env.RATLAW_SCREEN_ISOLATED_PREFIX+'-curtain.png',Buffer.from(img.split(',')[1],'base64'))}await observe();const narrow=await page.evaluate(()=>demoGardenTest.screenState());assert.equal(narrow.mode,'ribbon');assert.equal(narrow.width,.48);assert.equal(narrow.time,old.time);assert.ok(narrow.active&&narrow.panelHidden);assert.equal(narrow.wallet,check.wallet);if(process.env.RATLAW_SCREEN_ISOLATED_PREFIX){const img=await page.evaluate(()=>demoGardenTest.screenIsolatedCanvas());writeFileSync(process.env.RATLAW_SCREEN_ISOLATED_PREFIX+'-ribbon.png',Buffer.from(img.split(',')[1],'base64'))}
   await observe();assert.equal((await page.evaluate(()=>demoGardenTest.screenState())).mode,'curtain');await observe();await page.evaluate(()=>demoGardenTest.screenApproach());await page.emulateMedia({reducedMotion:'no-preference'});
 }
 if(process.env.RATLAW_SCREEN_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.screenCanvas());writeFileSync(process.env.RATLAW_SCREEN_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'))}
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(600);const still=await page.evaluate(()=>demoGardenTest.screenState());await page.waitForTimeout(650);assert.equal((await page.evaluate(()=>demoGardenTest.screenState())).time,still.time);await observe();assert.equal((await page.evaluate(()=>demoGardenTest.screenState())).active,false);await observe();assert.equal((await page.evaluate(()=>demoGardenTest.screenState())).active,true);
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.screenState().active,{},{timeout:40000});await page.evaluate(()=>demoGardenTest.screenApproach());const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar','gardenWishes'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.screenApproach());assert.equal((await page.evaluate(()=>demoGardenTest.screenState())).active,false);assert.equal((await page.evaluate(()=>demoGardenTest.screenState())).mode,'curtain');assert.equal(errors.length,0);console.log('PASS actual Water Screen, physical flow, Classic wish and gravity, reduced motion, district reset and cold reload');
 }else if(process.env.RATLAW_GRAVITY_TEST){
 const observe=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.gravityApproach());console.log('Actual gravity approach',a);assert.equal(a.target,'aeroGravityFountain');assert.ok(a.range<=2.8&&a.centerBlocked&&a.wishTarget&&a.classicDrops===18);
 assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).active,false);
 if(process.env.RATLAW_GRAVITY_PATTERN_TEST){
  const p=await page.evaluate(()=>demoGardenTest.gravityApproach(true));console.log('Actual gravity pattern approach',p);assert.equal(p.target,'aeroGravityPattern');await observe();assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).pattern,'arc');await page.evaluate(()=>demoGardenTest.gravityApproach());
 }
 await observe();let t=await page.evaluate(()=>demoGardenTest.gravityState());assert.ok(t.active&&t.visible&&t.panelHidden);assert.equal(t.wallet,check.wallet);
 await page.waitForFunction(time=>demoGardenTest.gravityState().time>time+.03,t.time,{timeout:40000});console.log('Actual gravity flow',await page.evaluate(()=>demoGardenTest.gravityState()));
 if(process.env.RATLAW_GRAVITY_PATTERN_TEST){
  if(process.env.RATLAW_GRAVITY_ISOLATED_PREFIX){const img=await page.evaluate(()=>demoGardenTest.gravityIsolatedCanvas());writeFileSync(process.env.RATLAW_GRAVITY_ISOLATED_PREFIX+'-arc.png',Buffer.from(img.split(',')[1],'base64'))}
  await page.evaluate(()=>demoGardenTest.gravityApproach(true));await observe();const pattern=await page.evaluate(()=>demoGardenTest.gravityState());console.log('Actual spiral pattern',pattern);assert.equal(pattern.pattern,'spiral');assert.equal(pattern.color,0xe8b5ff);assert.ok(pattern.active&&pattern.panelHidden);assert.equal(pattern.wallet,check.wallet);
  if(process.env.RATLAW_GRAVITY_ISOLATED_PREFIX){const img=await page.evaluate(()=>demoGardenTest.gravityIsolatedCanvas());writeFileSync(process.env.RATLAW_GRAVITY_ISOLATED_PREFIX+'-spiral.png',Buffer.from(img.split(',')[1],'base64'))}
  await observe();assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).pattern,'arc');await observe();assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).pattern,'spiral');await page.evaluate(()=>demoGardenTest.gravityApproach());
 }
 if(process.env.RATLAW_GRAVITY_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.gravityCanvas());writeFileSync(process.env.RATLAW_GRAVITY_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'))}
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(600);const still=await page.evaluate(()=>demoGardenTest.gravityState());await page.waitForTimeout(650);assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).time,still.time);await observe();assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).active,false);await observe();assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).active,true);
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.gravityState().active,{},{timeout:40000});await page.evaluate(()=>demoGardenTest.gravityApproach());const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar','gardenWishes'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.gravityApproach());assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).active,false);assert.equal((await page.evaluate(()=>demoGardenTest.gravityState())).pattern,'arc');assert.equal(errors.length,0);console.log('PASS actual Gravity Fountain, bounded toggle, classic wish fixture, reduced motion, district reset and cold reload');
 }else if(process.env.RATLAW_UNDERGRASS_TEST){
 const observe=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.undergrassApproach());console.log('Actual undergrass approach',a);assert.equal(a.target,'aeroUndergrass');assert.ok(a.range<=2.8&&a.centerBlocked&&a.world&&a.routeValid&&a.separation>=6);
 let state=await page.evaluate(()=>demoGardenTest.undergrassState());assert.ok(!state.paused);assert.ok(state.fish.every((p,i)=>i%2?p[1]<.75:p[1]>.75));await page.waitForFunction(t=>demoGardenTest.undergrassState().time>t+.025,state.time,{timeout:40000});await observe();state=await page.evaluate(()=>demoGardenTest.undergrassState());assert.ok(state.paused&&state.panelHidden);assert.equal(state.wallet,check.wallet);await page.waitForTimeout(500);assert.equal((await page.evaluate(()=>demoGardenTest.undergrassState())).time,state.time);
 await observe();assert.ok(!(await page.evaluate(()=>demoGardenTest.undergrassState())).paused);
 if(process.env.RATLAW_UNDERGRASS_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.undergrassCanvas());writeFileSync(process.env.RATLAW_UNDERGRASS_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'))}
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(600);const still=await page.evaluate(()=>demoGardenTest.undergrassState());await page.waitForTimeout(650);assert.deepEqual((await page.evaluate(()=>demoGardenTest.undergrassState())).fish,still.fish);
 await observe();assert.ok((await page.evaluate(()=>demoGardenTest.undergrassState())).paused);
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.undergrassState().paused,{},{timeout:40000});await page.evaluate(()=>demoGardenTest.undergrassApproach());const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.undergrassApproach());assert.ok(!(await page.evaluate(()=>demoGardenTest.undergrassState())).paused);assert.equal(errors.length,0);console.log('PASS actual undergrass view/flow, reduced motion, safe reset and reload without modal or reward change');
 }else if(process.env.RATLAW_LIVING_EARTH_TEST){
 const observe=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.livingEarthApproach());console.log('Actual living Earth approach',a);assert.equal(a.target,'aeroLivingEarth');assert.ok(a.range<=2.8&&a.centerBlocked);
 const idle=await page.evaluate(()=>demoGardenTest.livingEarthState());assert.equal(idle.selected,-1);assert.ok(idle.earth&&!idle.shell&&!idle.interior);await page.waitForFunction(t=>demoGardenTest.livingEarthState().cloudAngle>t+.025,idle.cloudAngle,{timeout:40000});
 for(const [i,topic] of ['Oceans','Forests','Clouds'].entries()){await observe();const t=await page.evaluate(()=>demoGardenTest.livingEarthState());console.log('Actual lesson',t);assert.equal(t.selected,i);assert.ok(t.toast.includes(topic));assert.equal(t.icons[i],1.33);assert.ok(t.panelHidden&&!t.earth&&t.shell&&t.interior);assert.deepEqual(t.habitats,[0,1,2].map(n=>n===i));assert.equal(t.wallet,check.wallet);if(process.env.RATLAW_LIVING_EARTH_ISOLATED_PREFIX){const img=await page.evaluate(()=>demoGardenTest.livingEarthIsolatedCanvas());writeFileSync(process.env.RATLAW_LIVING_EARTH_ISOLATED_PREFIX+'-'+topic+'.png',Buffer.from(img.split(',')[1],'base64'));}}
 if(process.env.RATLAW_LIVING_EARTH_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.livingEarthCanvas());writeFileSync(process.env.RATLAW_LIVING_EARTH_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'));}
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(600);const still=await page.evaluate(()=>demoGardenTest.livingEarthState());await page.waitForTimeout(650);const again=await page.evaluate(()=>demoGardenTest.livingEarthState());assert.equal(again.angle,still.angle);assert.equal(again.cloudAngle,still.cloudAngle);await observe();assert.equal((await page.evaluate(()=>demoGardenTest.livingEarthState())).selected,0);
 if(process.env.RATLAW_EARTH_QUALITY_QA){
  const state=()=>page.evaluate(()=>demoGardenTest.livingEarthState()),toggle=async()=>{await page.locator('#hud:not(.arriving)').waitFor({timeout:60000});const click=async id=>{const el=page.locator(id);if(process.env.RATLAW_KIOSK_TOUCH)await el.tap({timeout:60000});else await el.click({timeout:60000})};if(!await page.locator('#detail').isVisible())await click('#more');await click('#detail');return page.locator('#detail').textContent();};
  const high=await state();assert.match(await toggle(),/Economy/);const low=await state();assert.equal(low.high,false);assert.deepEqual(low.maps,[256,128]);assert.ok(low.vertices.every((n,i)=>n<high.vertices[i])&&low.fishVertices<high.fishVertices);for(const key of ['selected','angle','cloudAngle','icons','earth','shell','interior','habitats','counts','wallet'])assert.deepEqual(low[key],high[key],key);
  for(const [i,topic] of [[0,'Oceans'],[1,'Forests'],[2,'Clouds']]){if(i>0)await observe();const q=await state();assert.equal(q.selected,i);assert.ok(q.shell&&q.interior&&q.habitats[i]);assert.equal(q.wallet,check.wallet);if(process.env.RATLAW_LIVING_EARTH_ISOLATED_PREFIX){const data=await page.evaluate(()=>demoGardenTest.livingEarthIsolatedCanvas());writeFileSync(process.env.RATLAW_LIVING_EARTH_ISOLATED_PREFIX+'-economy-'+topic+'.png',Buffer.from(data.split(',')[1],'base64'));}}
  const last=await state();assert.match(await toggle(),/High/);const restored=await state();assert.equal(restored.high,true);assert.deepEqual(restored.maps,high.maps);assert.deepEqual(restored.vertices,high.vertices);assert.equal(restored.fishVertices,high.fishVertices);for(const key of ['selected','angle','cloudAngle','icons','earth','shell','interior','habitats','counts','wallet'])assert.deepEqual(restored[key],last[key],key);console.log('PASS real Graphics toggle retains lesson, moving globe state, and every habitat',JSON.stringify({high,low,restored}));
 }

 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>demoGardenTest.livingEarthState().selected===-1,{},{timeout:40000});await page.evaluate(()=>demoGardenTest.livingEarthApproach());const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.livingEarthApproach());const reload=await page.evaluate(()=>demoGardenTest.livingEarthState());assert.equal(reload.selected,-1);assert.ok(reload.earth&&!reload.shell&&!reload.interior);assert.equal(errors.length,0);console.log('PASS actual Living Earth habitats and lessons, clouds, reduced motion, district reset and cold reload without modal or reward change');
 }else if(process.env.RATLAW_REFLECTION_TEST){
 const interact=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 let a=await page.evaluate(()=>demoGardenTest.reflectionApproach('turn'));assert.equal(a.target,'aeroReflectionTurn');assert.ok(a.centerBlocked&&a.range<2.8);await interact();let g=await page.evaluate(()=>demoGardenTest.reflectionState());assert.equal(g.selected,0);assert.match(g.toast,/Observe/);
 a=await page.evaluate(()=>demoGardenTest.reflectionApproach('observe'));assert.equal(a.target,'aeroReflectionObserve');await interact();g=await page.evaluate(()=>demoGardenTest.reflectionState());console.log('Actual mirror observation',g);assert.ok(g.revealed&&g.clue&&g.panelHidden);assert.equal(g.captures,1);assert.match(g.toast,/square/);
 if(process.env.RATLAW_REFLECTION_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.reflectionCanvas());writeFileSync(process.env.RATLAW_REFLECTION_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'))}
 await page.evaluate(()=>demoGardenTest.reflectionApproach('turn'));await interact();g=await page.evaluate(()=>demoGardenTest.reflectionState());assert.equal(g.selected,1);assert.equal(g.solved,false);await interact();g=await page.evaluate(()=>demoGardenTest.reflectionState());console.log('Actual solved reflection',g);assert.equal(g.selected,2);assert.ok(g.solved&&g.panelHidden);assert.equal(g.wallet,check.wallet);await interact();assert.equal((await page.evaluate(()=>demoGardenTest.reflectionState())).selected,2);
 const pat=await page.evaluate(()=>demoGardenTest.reflectionApproach('pattern'));console.log('Actual rose pattern stem',pat);assert.equal(pat.target,'aeroReflectionPattern');assert.ok(pat.range<=2.8);await interact();g=await page.evaluate(()=>demoGardenTest.reflectionState());assert.equal(g.goal,0);assert.equal(g.round,1);assert.equal(g.selected,1);assert.equal(g.goalGlyph,'TorusGeometry');assert.equal(g.captures,1);assert.ok(!g.solved&&g.clue&&g.panelHidden);assert.match(g.toast,/circle/);
 if(process.env.RATLAW_REFLECTION_REPLAY_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.reflectionCanvas());writeFileSync(process.env.RATLAW_REFLECTION_REPLAY_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'))}
 await interact();assert.match((await page.evaluate(()=>demoGardenTest.reflectionState())).toast,/Align the current/);
 await page.evaluate(()=>demoGardenTest.reflectionApproach('turn'));await interact();g=await page.evaluate(()=>demoGardenTest.reflectionState());assert.equal(g.selected,2);assert.ok(!g.solved);await interact();g=await page.evaluate(()=>demoGardenTest.reflectionState());assert.ok(g.solved);assert.equal(g.selected,0);assert.match(g.toast,/Circle aligned/);assert.equal(g.captures,1);
 await page.emulateMedia({reducedMotion:'reduce'});await page.evaluate(()=>demoGardenTest.reflectionApproach('pattern'));await interact();g=await page.evaluate(()=>demoGardenTest.reflectionState());assert.equal(g.goal,1);assert.equal(g.round,2);assert.equal(g.goalGlyph,'RingGeometry');assert.match(g.toast,/triangle/);await page.evaluate(()=>demoGardenTest.reflectionApproach('turn'));await interact();await interact();g=await page.evaluate(()=>demoGardenTest.reflectionState());assert.ok(g.solved&&g.panelHidden);assert.equal(g.selected,1);assert.equal(g.wallet,check.wallet);assert.equal(g.captures,1);
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.reflectionState().revealed,{},{timeout:40000});await page.evaluate(()=>demoGardenTest.reflectionApproach('observe'));const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);await boot(origin);await page.evaluate(()=>demoGardenTest.reflectionApproach('observe'));g=await page.evaluate(()=>demoGardenTest.reflectionState());assert.ok(!g.revealed&&!g.solved);assert.equal(g.goal,2);assert.equal(g.round,0);assert.equal(errors.length,0);console.log('PASS actual bounded reflection capture, three physical replay patterns, safe reset and reload');
 }else if(process.env.RATLAW_DEWDROP_TEST){
 const observe=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.dewdropApproach());console.log('Actual dewdrop approach',a);assert.equal(a.target,'aeroDewdrop');assert.ok(a.range<=2.8&&a.centerBlocked);
 await page.evaluate(()=>demoGardenTest.dewdropDay(720));await page.waitForFunction(()=>demoGardenTest.dewdropState().day>.99,{},{timeout:30000});
 if(process.env.RATLAW_DEWDROP_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.dewdropCanvas());writeFileSync(process.env.RATLAW_DEWDROP_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'));}
 const lens=await page.evaluate(()=>demoGardenTest.dewdropApproach('aeroDewdropLens'));console.log('Actual prism selector approach',lens);assert.equal(lens.target,'aeroDewdropLens');await observe();let l=await page.evaluate(()=>demoGardenTest.dewdropState());assert.ok(l.prism&&l.prismUniform===1&&l.dropColor===0xffd9ec&&l.selector===0xc04fa4&&l.panelHidden);
 if(process.env.RATLAW_DEWDROP_PRISM_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.dewdropCanvas());writeFileSync(process.env.RATLAW_DEWDROP_PRISM_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'));}
 await page.evaluate(()=>demoGardenTest.dewdropApproach());await observe();let g=await page.evaluate(()=>demoGardenTest.dewdropState());console.log('Actual dewdrop observation',g);assert.ok(g.active&&g.glow>0&&g.panelHidden);assert.equal(g.drops,15);assert.equal(g.wallet,check.wallet);
 await page.evaluate(()=>demoGardenTest.dewdropApproach('aeroDewdropLens'));await observe();assert.ok((await page.evaluate(()=>demoGardenTest.dewdropState())).prism);
 await page.waitForFunction(()=>!demoGardenTest.dewdropState().active,{},{timeout:40000,polling:100});
 await observe();assert.equal((await page.evaluate(()=>demoGardenTest.dewdropState())).prism,false);await page.evaluate(()=>demoGardenTest.dewdropApproach());
 await page.evaluate(()=>demoGardenTest.dewdropDay(1320));await page.waitForFunction(()=>demoGardenTest.dewdropState().day===0,{},{timeout:30000});
 await page.emulateMedia({reducedMotion:'reduce'});await observe();g=await page.evaluate(()=>demoGardenTest.dewdropState());assert.ok(g.active);assert.equal(g.glow,1);
 if(process.env.RATLAW_DEWDROP_NIGHT_SCREENSHOT){const img=await page.evaluate(()=>demoGardenTest.dewdropCanvas());writeFileSync(process.env.RATLAW_DEWDROP_NIGHT_SCREENSHOT,Buffer.from(img.split(',')[1],'base64'));}
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.dewdropState().active,{},{timeout:40000,polling:100});await page.evaluate(()=>demoGardenTest.dewdropApproach());const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.dewdropApproach());assert.ok(!(await page.evaluate(()=>demoGardenTest.dewdropState())).active);assert.equal((await page.evaluate(()=>demoGardenTest.dewdropState())).prism,false);assert.equal(errors.length,0);console.log('PASS actual physical dewdrop prism and observation, reflective day/night, reduced motion, safe exit and reload, no modal or reward changes');
 }else if(process.env.RATLAW_AQUARIUM_TEST){
 const observe=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.aquariumApproach());console.log('Actual aquarium approach',a);assert.equal(a.target,'aeroAquarium');assert.ok(a.range<=2.8);
 const idle=await page.evaluate(()=>demoGardenTest.aquariumState());assert.ok(!idle.active);assert.equal(idle.fish,3);
 await page.waitForFunction(t=>demoGardenTest.aquariumState().time>t+.05,idle.time,{timeout:40000});
 await observe();let g=await page.evaluate(()=>demoGardenTest.aquariumState());console.log('Actual aquarium observation',g);assert.ok(g.active);assert.equal(g.ring,.75);assert.ok(g.panelHidden);assert.equal(g.wallet,check.wallet);
 if(process.env.RATLAW_AQUARIUM_SCREENSHOT){const image=await page.evaluate(()=>demoGardenTest.aquariumCanvas());writeFileSync(process.env.RATLAW_AQUARIUM_SCREENSHOT,Buffer.from(image.split(',')[1],'base64'));}
 await page.waitForFunction(()=>!demoGardenTest.aquariumState().active,{}, {timeout:40000,polling:100});
 const ring=await page.evaluate(()=>demoGardenTest.aquariumApproach('aeroAquariumCurrent'));console.log('Actual current ring approach',ring);assert.equal(ring.target,'aeroAquariumCurrent');assert.ok(ring.range<=2.8);await observe();g=await page.evaluate(()=>demoGardenTest.aquariumState());assert.equal(g.current,-1);assert.equal(g.ring,.42);assert.equal(g.ringColor,0x8754e0);assert.ok(g.panelHidden);await page.waitForFunction(t=>demoGardenTest.aquariumState().time<t-.05,g.time,{timeout:40000});
 if(process.env.RATLAW_AQUARIUM_SCREENSHOT){const image=await page.evaluate(()=>demoGardenTest.aquariumCanvas());writeFileSync(process.env.RATLAW_AQUARIUM_SCREENSHOT.replace('.png','-reverse.png'),Buffer.from(image.split(',')[1],'base64'));}
 await page.evaluate(()=>demoGardenTest.aquariumApproach());await page.emulateMedia({reducedMotion:'reduce'});await observe();g=await page.evaluate(()=>demoGardenTest.aquariumState());assert.ok(g.active);await page.evaluate(()=>demoGardenTest.aquariumApproach('aeroAquariumCurrent'));await observe();assert.equal((await page.evaluate(()=>demoGardenTest.aquariumState())).current,-1);const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.aquariumState().active&&demoGardenTest.aquariumState().current===1,{}, {timeout:40000,polling:100});await page.evaluate(()=>{demoGardenTest.snapshot();demoGardenTest.aquariumApproach()});const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.aquariumApproach());assert.ok(!(await page.evaluate(()=>demoGardenTest.aquariumState())).active);assert.equal((await page.evaluate(()=>demoGardenTest.aquariumState())).current,1);assert.equal(errors.length,0);console.log('PASS actual fantasy aquarium, physical current reversal, observation, exit/reload, no modal or park save changes');
 }else if(process.env.RATLAW_TERRARIUM_TEST){
 const observe=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.terrariumApproach());console.log('Actual terrarium approach',a);assert.equal(a.target,'aeroTerrarium');assert.ok(a.range<=2.8);
 const idle=await page.evaluate(()=>demoGardenTest.terrariumState());assert.equal(idle.active,false);assert.equal(idle.plants,3);
 await observe();let t=await page.evaluate(()=>demoGardenTest.terrariumState());console.log('Actual terrarium observation',t);assert.equal(t.active,true);assert.equal(t.intensity,.85);assert.equal(t.mist,4);assert.equal(t.wallet,check.wallet);assert.ok(t.panelHidden);
 if(process.env.RATLAW_TERRARIUM_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.terrariumCanvas());writeFileSync(process.env.RATLAW_TERRARIUM_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
 await page.waitForFunction(()=>!demoGardenTest.terrariumState().active,{}, {timeout:40000,polling:100});assert.equal((await page.evaluate(()=>demoGardenTest.terrariumState())).mist,0);
 const light=await page.evaluate(()=>demoGardenTest.terrariumApproach('aeroTerrariumLight'));console.log('Actual grow light approach',light);assert.equal(light.target,'aeroTerrariumLight');assert.ok(light.range<=2.8);
 await observe();t=await page.evaluate(()=>demoGardenTest.terrariumState());assert.equal(t.lit,true);assert.equal(t.intensity,.48);assert.equal(t.growth,0);
 await page.evaluate(()=>demoGardenTest.terrariumApproach());await observe();t=await page.evaluate(()=>demoGardenTest.terrariumState());assert.equal(t.active,true);assert.equal(t.growth,0);
 await page.evaluate(()=>demoGardenTest.terrariumApproach('aeroTerrariumLight'));await observe();assert.equal((await page.evaluate(()=>demoGardenTest.terrariumState())).lit,true);
 await page.waitForFunction(()=>!demoGardenTest.terrariumState().active,{}, {timeout:40000,polling:100});t=await page.evaluate(()=>demoGardenTest.terrariumState());assert.equal(t.growth,1);assert.ok(t.tipY>idle.tipY);assert.equal(t.intensity,.48);
 await page.evaluate(()=>demoGardenTest.terrariumApproach());await observe();await page.waitForFunction(()=>!demoGardenTest.terrariumState().active,{}, {timeout:40000,polling:100});const grown=await page.evaluate(()=>demoGardenTest.terrariumState());assert.equal(grown.growth,2);assert.ok(grown.tipY>t.tipY);
 if(process.env.RATLAW_TERRARIUM_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.terrariumCanvas());writeFileSync(process.env.RATLAW_TERRARIUM_SCREENSHOT.replace('.png','-grown.png'),Buffer.from(data.split(',')[1],'base64'));}
 await page.evaluate(()=>demoGardenTest.terrariumApproach('aeroTerrariumLight'));await observe();assert.equal((await page.evaluate(()=>demoGardenTest.terrariumState())).lit,false);await page.evaluate(()=>demoGardenTest.terrariumApproach());

 await page.emulateMedia({reducedMotion:'reduce'});await observe();t=await page.evaluate(()=>demoGardenTest.terrariumState());assert.equal(t.active,true);assert.equal(t.height,1.05);
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.terrariumState().active,{}, {timeout:40000,polling:100});await page.evaluate(()=>{demoGardenTest.snapshot();demoGardenTest.terrariumApproach()});const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.terrariumApproach());assert.equal((await page.evaluate(()=>demoGardenTest.terrariumState())).active,false);assert.equal((await page.evaluate(()=>demoGardenTest.terrariumState())).growth,0);assert.equal((await page.evaluate(()=>demoGardenTest.terrariumState())).lit,false);assert.equal(errors.length,0);console.log('PASS actual physical grow-light/watering and visible plant growth, flora observation, mist, reset, reduced-motion repeat, district exit and cold reload, no modal or park save changes');
 }else if(process.env.RATLAW_GUIDE_TEST){
 const greet=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
 const a=await page.evaluate(()=>demoGardenTest.guideApproach());console.log('Actual guide approach',a);assert.equal(a.target,'aeroGuide');assert.ok(a.range<=2.8);
 await greet();let g=await page.evaluate(()=>demoGardenTest.guideState());console.log('Actual greeting',g);assert.equal(g.active,true);assert.ok(g.arm>1);assert.equal(g.wallet,check.wallet);assert.ok(g.panelHidden);
 if(process.env.RATLAW_GUIDE_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.guideCanvas());writeFileSync(process.env.RATLAW_GUIDE_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
 await page.waitForFunction(()=>!demoGardenTest.guideState().active,{}, {timeout:40000,polling:100});assert.equal((await page.evaluate(()=>demoGardenTest.guideState())).arm,0);
 await page.emulateMedia({reducedMotion:'reduce'});await greet();g=await page.evaluate(()=>demoGardenTest.guideState());assert.equal(g.active,true);assert.equal(g.arm,1.35);
 const before=await page.evaluate(()=>demoGardenTest.kioskSave());await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>!demoGardenTest.guideState().active,{}, {timeout:40000,polling:100});await page.evaluate(()=>{demoGardenTest.snapshot();demoGardenTest.guideApproach()});const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);
 await boot(origin);await page.evaluate(()=>demoGardenTest.guideApproach());assert.equal((await page.evaluate(()=>demoGardenTest.guideState())).active,false);assert.equal(errors.length,0);console.log('PASS actual guide greet, reset, reduced-motion repeat, district exit and cold reload, no modal or park save changes');
 }else if(process.env.RATLAW_KIOSK_TEST){
  if(process.env.RATLAW_KIOSK_NIGHT){const n=await page.evaluate(()=>demoGardenTest.kioskNight());assert.equal(n.minute,1320);assert.ok(n.sun<.4);console.log('Night lighting',n)}
  const activate=async()=>{if(process.env.RATLAW_KIOSK_TOUCH){const v=page.viewportSize();await page.touchscreen.tap(v.width/2,v.height/2)}else await page.keyboard.press('e')};
  const a=await page.evaluate(()=>demoGardenTest.kioskApproach());console.log('Actual terminal approach',a);assert.equal(a.target,'aeroKiosk');assert.ok(a.range<=2.8);
  if(process.env.RATLAW_KIOSK_DISPLAY){
   const before=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(before.displayMode,'standard');
   const target=await page.evaluate(()=>demoGardenTest.kioskDisplayApproach());console.log('Actual public black text key',target);assert.equal(target.target,'aeroKioskDisplay');assert.ok(target.range<=2.15);
   for(const mode of ['contrast','large','standard']){
    await activate();const w=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(w.displayMode,mode);assert.equal(w.displayPref,mode);assert.equal(w.fullSave,before.fullSave);assert.equal(w.wallpaper,before.wallpaper);assert.ok(w.desktop&&w.panelHidden&&w.wallet===check.wallet);
    if(process.env.RATLAW_KIOSK_DISPLAY_SCREENSHOT){await page.evaluate(()=>demoGardenTest.kioskApproach());const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_DISPLAY_SCREENSHOT+'-'+mode+'.png',Buffer.from(data.split(',')[1],'base64'));await page.evaluate(()=>demoGardenTest.kioskDisplayApproach())}
   }
   await page.evaluate(()=>demoGardenTest.kioskApproach());assert.equal(errors.length,0);console.log('PASS actual public black text key, all three shared display modes, no visit save or wallet change');
  }
  if(process.env.RATLAW_KIOSK_WALLPAPER){
   const m=await page.evaluate(()=>demoGardenTest.kioskWallpaperApproach());console.log('Actual physical wallpaper mouse',m);assert.equal(m.target,'aeroKioskWallpaper');assert.ok(m.range<=2.15);
   for(const name of ['Ocean Glass','Bubble Sky','Sunflower Field','Rosewater Bay','Forest Light','Willow Sky','Ocean Glass']){
    await activate();const w=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(w.wallpaper,name);assert.equal(w.mode,'desktop');assert.ok(w.desktop&&w.panelHidden&&w.wallet===check.wallet);
    if(name==='Rosewater Bay'&&process.env.RATLAW_KIOSK_WALLPAPER_SCREENSHOT){await page.evaluate(()=>demoGardenTest.kioskApproach());const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_WALLPAPER_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));await page.evaluate(()=>demoGardenTest.kioskWallpaperApproach());}
   }
   await page.evaluate(()=>demoGardenTest.kioskApproach());assert.equal((await page.evaluate(()=>demoGardenTest.kioskState())).target,'aeroKiosk');
   console.log('PASS all six original wallpapers selected by real E/tap mouse action, no modal.');
  }
  if(process.env.RATLAW_KIOSK_PUZZLE){
   const keyboard=await page.evaluate(()=>demoGardenTest.kioskPuzzleApproach());console.log('Actual Pearl Pairs keyboard',keyboard);assert.equal(keyboard.target,'aeroKioskPuzzle');assert.ok(keyboard.range<=2.15);await activate();
   let p=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(p.mode,'puzzle');assert.ok(p.desktop&&p.panelHidden&&!p.visible&&p.wallet===check.wallet);assert.equal(p.puzzle.pairs,0);
   const choose=async i=>{await page.evaluate(()=>demoGardenTest.kioskWallpaperApproach());for(let n=0;n<8;n++){let state=await page.evaluate(()=>demoGardenTest.kioskState());if(state.puzzle.cursor===i)break;await activate()}assert.equal((await page.evaluate(()=>demoGardenTest.kioskState())).puzzle.cursor,i);await page.evaluate(()=>demoGardenTest.kioskApproach());await activate()};
   await choose(0);await choose(1);p=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(p.puzzle.pairs,0);assert.equal(p.puzzle.moves,1);assert.equal(p.puzzle.open.length,2);
   await choose(0);await choose(5);await choose(1);await choose(7);await choose(2);await choose(4);await choose(3);await choose(6);p=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(p.puzzle.pairs,4);assert.equal(p.puzzle.moves,5);assert.ok(p.panelHidden&&p.wallet===check.wallet);
   if(process.env.RATLAW_KIOSK_PUZZLE_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_PUZZLE_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
   await page.evaluate(()=>demoGardenTest.kioskPuzzleApproach());await activate();p=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(p.mode,'desktop');assert.equal(p.puzzle,null);assert.ok(p.desktop);await page.evaluate(()=>demoGardenTest.kioskApproach());console.log('PASS actual Pearl Pairs mismatch, four matched pairs and keyboard exit; no modal or reward',p.wallet);
  }
  if(process.env.RATLAW_KIOSK_REEF){
   const key=await page.evaluate(()=>demoGardenTest.kioskReefApproach());console.log('Actual teal survey key',key);assert.equal(key.target,'aeroKioskReef');assert.ok(key.range<=2.15);await activate();
   let p=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(p.mode,'reef');assert.ok(p.desktop&&p.panelHidden&&!p.visible&&p.wallet===check.wallet);
   const chooseReef=async i=>{await page.evaluate(()=>demoGardenTest.kioskWallpaperApproach());for(let n=0;n<16;n++){let state=await page.evaluate(()=>demoGardenTest.kioskState());if(state.reef.cursor===i)break;await activate()}assert.equal((await page.evaluate(()=>demoGardenTest.kioskState())).reef.cursor,i)};
   const survey=async()=>{await page.evaluate(()=>demoGardenTest.kioskApproach());await activate()};
   const mark=async()=>{await page.evaluate(()=>demoGardenTest.kioskPuzzleApproach());await activate()};
   await chooseReef(3);await mark();p=await page.evaluate(()=>demoGardenTest.kioskState());assert.ok(p.reef.flags.includes(3));await survey();assert.equal((await page.evaluate(()=>demoGardenTest.kioskState())).reef.state,'playing');await mark();await survey();assert.equal((await page.evaluate(()=>demoGardenTest.kioskState())).reef.state,'lost');
   await page.evaluate(()=>demoGardenTest.kioskReefApproach());await activate();await activate();
   for(let i=0;i<16;i++){let state=await page.evaluate(()=>demoGardenTest.kioskState());if([1,10,12].includes(i)||state.reef.revealed.includes(i))continue;await chooseReef(i);await survey()}
   p=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(p.reef.state,'won');assert.equal(p.reef.revealed.length,13);assert.ok(p.panelHidden&&p.wallet===check.wallet);
   if(process.env.RATLAW_KIOSK_REEF_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_REEF_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
   await page.evaluate(()=>demoGardenTest.kioskReefApproach());await activate();p=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(p.mode,'desktop');assert.equal(p.reef,null);await page.evaluate(()=>demoGardenTest.kioskApproach());console.log('PASS actual Reef Survey marker, loss, restart, clear 13 tiles and exit; no modal or reward',p.wallet);
  }
  if(process.env.RATLAW_KIOSK_PAINT){
   const key=await page.evaluate(()=>demoGardenTest.kioskPaintApproach());console.log('Actual gold painting key',key);assert.equal(key.target,'aeroKioskPaint');assert.ok(key.range<=2.15);await activate();
   const state=()=>page.evaluate(()=>demoGardenTest.kioskState());
   let p=await state();assert.equal(p.mode,'paint');assert.deepEqual(p.paint.cells,Array(24).fill(6));assert.ok(p.desktop&&p.panelHidden&&!p.visible&&p.wallet===check.wallet);
   const brush=async()=>{await page.evaluate(()=>demoGardenTest.kioskApproach());await activate()};
   const select=async()=>{await page.evaluate(()=>demoGardenTest.kioskWallpaperApproach());await activate()};
   const color=async()=>{await page.evaluate(()=>demoGardenTest.kioskPuzzleApproach());await activate()};
   const undo=async()=>{await page.evaluate(()=>demoGardenTest.kioskReefApproach());await activate()};
   await brush();p=await state();assert.equal(p.paint.cells[0],0);await select();await color();await brush();p=await state();assert.equal(p.paint.cells[1],1);
   await color();await select();await brush();p=await state();assert.equal(p.paint.cells[2],2);await undo();p=await state();assert.equal(p.paint.cells[2],6);assert.equal(p.paint.cursor,2);await brush();
   for(let i=0;i<4;i++)await color();p=await state();assert.equal(p.paint.color,6);await brush();p=await state();assert.equal(p.paint.cells[2],6);await undo();p=await state();assert.equal(p.paint.cells[2],2);assert.ok(p.panelHidden&&p.wallet===check.wallet);
   if(process.env.RATLAW_KIOSK_PAINT_SCREENSHOT){await page.evaluate(()=>demoGardenTest.kioskApproach());const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_PAINT_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
   await page.evaluate(()=>demoGardenTest.kioskPaintApproach());await activate();p=await state();assert.equal(p.mode,'desktop');assert.equal(p.paint,null);await activate();p=await state();assert.deepEqual(p.paint.cells,Array(24).fill(6));await activate();await page.evaluate(()=>demoGardenTest.kioskApproach());console.log('PASS actual Mosaic Studio color, select, paint, erase, undo, exit and clean restart; no modal or reward',p.wallet);
  }
  if(process.env.RATLAW_KIOSK_TIDE){
   const key=await page.evaluate(()=>demoGardenTest.kioskTideApproach());console.log('Actual purple Tide Stacks key',key);assert.equal(key.target,'aeroKioskTide');assert.ok(key.range<=2.15);await activate();
   const state=()=>page.evaluate(()=>demoGardenTest.kioskState());let p=await state();assert.equal(p.mode,'tide');assert.deepEqual(p.tide.foundation,[0,0,0]);assert.ok(p.desktop&&p.panelHidden&&!p.visible&&p.wallet===check.wallet);
   const choose=async i=>{await page.evaluate(()=>demoGardenTest.kioskWallpaperApproach());for(let n=0;n<3&&(await state()).tide.cursor!==i;n++)await activate();assert.equal((await state()).tide.cursor,i)};
   const place=async()=>{await page.evaluate(()=>demoGardenTest.kioskApproach());await activate()};
   await choose(1);await place();p=await state();assert.deepEqual(p.tide.foundation,[0,0,0]);assert.equal(p.tide.reserve[1].length,3);
   await choose(0);await place();p=await state();assert.deepEqual(p.tide.foundation,[1,0,0]);await page.evaluate(()=>demoGardenTest.kioskReefApproach());await activate();p=await state();assert.deepEqual(p.tide.foundation,[0,0,0]);assert.equal(p.tide.reserve[0].length,3);
   for(const i of [0,1,1,2,0,1,2,0,2]){await choose(i);await place()}
   p=await state();assert.deepEqual(p.tide.foundation,[3,3,3]);assert.deepEqual(p.tide.reserve,[[],[],[]]);assert.ok(p.tide.won&&p.panelHidden&&p.wallet===check.wallet);
   if(process.env.RATLAW_KIOSK_TIDE_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_TIDE_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
   await page.evaluate(()=>demoGardenTest.kioskTideApproach());await activate();p=await state();assert.equal(p.mode,'desktop');assert.equal(p.tide,null);await activate();p=await state();assert.deepEqual(p.tide.foundation,[0,0,0]);await activate();await page.evaluate(()=>demoGardenTest.kioskApproach());console.log('PASS actual Tide Stacks invalid move, undo, all nine cards, exit/restart; no modal or reward',p.wallet);
  }
  const idle=await page.evaluate(()=>demoGardenTest.kioskState());assert.ok(idle.desktop&&idle.desktopTexture&&idle.mouse);assert.equal(idle.keys,24);
  if(process.env.RATLAW_KIOSK_DESKTOP_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_DESKTOP_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
  await activate();let k=await page.evaluate(()=>demoGardenTest.kioskState());console.log('Actual terminal open',k);assert.equal(k.mode,'aquarium');assert.ok(k.visible&&k.panelHidden&&!k.desktop);assert.equal(k.wallet,check.wallet);
  if(process.env.RATLAW_KIOSK_WALLPAPER){await page.evaluate(()=>demoGardenTest.kioskWallpaperApproach());await activate();const blocked=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(blocked.mode,'aquarium');assert.equal(blocked.wallpaper,'Ocean Glass');assert.ok(!blocked.feed);await page.evaluate(()=>demoGardenTest.kioskApproach());}

  await activate();k=await page.evaluate(()=>demoGardenTest.kioskState());console.log('Actual virtual feed',k);assert.equal(k.mode,'feeding');assert.ok(k.feed&&k.panelHidden);assert.equal(k.wallet,check.wallet);
  if(process.env.RATLAW_KIOSK_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
  await activate();k=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(k.mode,'desktop');assert.equal(k.visible,false);assert.ok(k.desktop);assert.equal(k.wallet,check.wallet);if(process.env.RATLAW_KIOSK_WALLPAPER)assert.equal(k.wallpaper,'Ocean Glass');assert.ok(k.panelHidden);assert.equal(errors.length,0);console.log('PASS actual physical AquaOS interaction, feed, close; no modal nor wallet change');
  if(process.env.RATLAW_KIOSK_SAVER){
   assert.ok(k.idleArmed);
   await page.waitForFunction(()=>demoGardenTest.kioskState().mode==='screensaver',{},{timeout:90000,polling:120});let saver=await page.evaluate(()=>demoGardenTest.kioskState());assert.ok(saver.visible&&!saver.desktop&&!saver.feed&&saver.panelHidden);
   if(process.env.RATLAW_KIOSK_SAVER_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_SAVER_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
   await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(400);const held=await page.evaluate(()=>demoGardenTest.kioskState());await page.waitForTimeout(500);const still=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(still.time,held.time);assert.equal(still.idleTime,held.idleTime);
   await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForFunction(()=>demoGardenTest.kioskState().mode==='sleep',{},{timeout:120000,polling:120});let sleep=await page.evaluate(()=>demoGardenTest.kioskState());assert.ok(!sleep.visible&&!sleep.desktop&&!sleep.feed&&sleep.panelHidden);assert.equal(sleep.wallet,check.wallet);
   await activate();let woke=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(woke.mode,'desktop');assert.ok(woke.desktop&&!woke.idleArmed&&!woke.feed);if(process.env.RATLAW_KIOSK_WALLPAPER)assert.equal(woke.wallpaper,'Ocean Glass');console.log('PASS actual screensaver motion freeze, low-power sleep, physical wake without feeding',saver,sleep,woke);
   if(process.env.RATLAW_KIOSK_BUBBLE_SAVER){
    assert.equal(woke.nextSaver,'bubble');await activate();await activate();await activate();
    await page.waitForFunction(()=>demoGardenTest.kioskState().mode==='screensaver'&&demoGardenTest.kioskState().saverKind==='bubble',{},{timeout:90000,polling:120});
    const bubbles=await page.evaluate(()=>demoGardenTest.kioskState());assert.ok(bubbles.bubbleVisible&&!bubbles.visible&&!bubbles.feed&&!bubbles.desktop&&bubbles.panelHidden);assert.ok(bubbles.bubbleCount>=4);
    await page.waitForFunction(p=>JSON.stringify(demoGardenTest.kioskState().bubblePositions)!==JSON.stringify(p),bubbles.bubblePositions,{timeout:30000});
    if(process.env.RATLAW_KIOSK_BUBBLE_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.kioskCanvas());writeFileSync(process.env.RATLAW_KIOSK_BUBBLE_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
    await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(400);const frozen=await page.evaluate(()=>demoGardenTest.kioskState());await page.waitForTimeout(500);assert.deepEqual((await page.evaluate(()=>demoGardenTest.kioskState())).bubblePositions,frozen.bubblePositions);
    await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForFunction(()=>demoGardenTest.kioskState().mode==='sleep',{},{timeout:120000,polling:120});
    const sleeping=await page.evaluate(()=>demoGardenTest.kioskState());assert.ok(!sleeping.bubbleVisible&&!sleeping.visible);await activate();const wake=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(wake.mode,'desktop');assert.equal(wake.nextSaver,'ocean');assert.ok(!wake.bubbleVisible&&!wake.feed&&wake.wallet===check.wallet);
    console.log('PASS actual Bubble Drift: pooled glass shapes animated, reduced motion frozen, same sleep and wake, no wallet change.');
   }
  }
  if(process.env.RATLAW_KIOSK_COLD){
   const before=await page.evaluate(()=>demoGardenTest.kioskSave());
   await activate();assert.equal((await page.evaluate(()=>demoGardenTest.kioskState())).mode,'aquarium');
   await page.evaluate(()=>demoGardenTest.kioskLeave());await page.waitForFunction(()=>demoGardenTest.kioskState().mode==='desktop',{},{timeout:30000});
   await page.evaluate(()=>{demoGardenTest.snapshot();demoGardenTest.kioskApproach()});await activate();assert.equal((await page.evaluate(()=>demoGardenTest.kioskState())).mode,'aquarium');
   const saved=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(saved.data[key],before.data[key],key);
   // The private device may legitimately have its own record; public kiosk activity must never change it.
   assert.deepEqual(saved.data.personalAquaOS,before.data.personalAquaOS,'private device state');
   const {personalAquaOS,...publicSaveData}=saved.data;
   assert.equal(/aeroKiosk|AquaOS|aero.demo-garden.kiosk/.test(JSON.stringify({...saved,data:publicSaveData})),false);
   await boot(origin);await page.evaluate(()=>demoGardenTest.kioskApproach());const cold=await page.evaluate(()=>demoGardenTest.kioskState());assert.equal(cold.mode,'desktop');assert.equal(cold.visible,false);assert.ok(cold.desktop&&cold.desktopTexture);assert.equal(cold.wallpaper,'Willow Sky');assert.equal(cold.nextSaver,'ocean');assert.equal(cold.bubbleVisible,false);assert.equal(cold.wallet,check.wallet);
   await activate();assert.equal((await page.evaluate(()=>demoGardenTest.kioskState())).mode,'aquarium');assert.equal(errors.length,0);console.log('PASS actual district exit reset, cold save reload and reopen; no duplicated rewards or park persistence');
  }
 }else if(process.env.RATLAW_FISH_TEST){
  const initial=await page.evaluate(()=>demoGardenTest.fishState());assert.equal(initial.fictional,true);assert.equal(initial.count,3);
  await page.waitForFunction(t=>demoGardenTest.fishState().time>t+.2,initial.time,{timeout:45000,polling:100});
  const moved=await page.evaluate(()=>demoGardenTest.fishState());assert.notDeepEqual(initial.positions,moved.positions);console.log('Actual overhead fish advance',initial,moved);
  await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>demoGardenTest.fishState().tail===0,{}, {timeout:45000});
  const still=await page.evaluate(()=>demoGardenTest.fishState());await page.waitForTimeout(1000);assert.equal((await page.evaluate(()=>demoGardenTest.fishState())).time,still.time);console.log('Reduced motion stationary',still);
  if(process.env.RATLAW_FISH_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.fishCanvas());writeFileSync(process.env.RATLAW_FISH_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
  assert.equal(errors.length,0);console.log('PASS actual scene aerial fish motion, safe visitor approach, reduced motion');
 }else{
 if(process.env.RATLAW_DEMO_SCREENSHOT){const data=await page.evaluate(()=>demoGardenTest.canvas());writeFileSync(process.env.RATLAW_DEMO_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));}
 await page.keyboard.press('e');await page.locator('#panel').getByRole('heading',{name:'Willow Garden',exact:true}).waitFor({timeout:15000});await page.keyboard.press('Escape');
 if(process.env.RATLAW_BUBBLE_NIGHT){const n=await page.evaluate(()=>demoGardenTest.kioskNight());assert.equal(n.minute,1320);assert.ok(n.sun<.4);console.log('Bubble night lighting',n)}
 const a=await page.evaluate(()=>demoGardenTest.bubbleApproach());console.log('Bubble approach',a);assert.equal(a.target,'aeroBubble');assert.equal(a.active,false);assert.ok(a.range<=2.8);
 await page.evaluate(()=>demoGardenTest.armBubbleCapture(false));await page.keyboard.press('e');
 const b=await page.evaluate(()=>demoGardenTest.lastRelease);console.log('Actual immediate release',b);assert.equal(b.active,true);assert.ok(b.meshes>=4);if(process.env.RATLAW_ECONOMY_QA)assert.equal(b.meshes,5);assert.equal(b.panelHidden,true);assert.equal(b.wallet,check.wallet);assert.ok(b.visible);
 if(process.env.RATLAW_BUBBLE_SCREENSHOT){const data=await page.evaluate(()=>{if(!demoGardenTest.bubbleState().active)throw Error('Bubble expired before visual capture');return demoGardenTest.bubbleCanvas()});writeFileSync(process.env.RATLAW_BUBBLE_SCREENSHOT,Buffer.from(data.split(',')[1],'base64'));assert.equal(errors.length,0);console.log('PASS actual E-release visual capture; reset/repeat tested separately without render readback');}else{
 await page.waitForFunction(()=>!demoGardenTest.bubbleState().active,{}, {timeout:40000,polling:100});assert.equal((await page.evaluate(()=>demoGardenTest.bubbleState())).visible,false);
 await page.evaluate(()=>demoGardenTest.armBubbleCapture(false));await page.keyboard.press('e');const repeat=await page.evaluate(()=>demoGardenTest.lastRelease);console.log('Actual repeat',repeat);assert.equal(repeat.active,true);assert.equal(repeat.wallet,check.wallet);
 assert.equal(errors.length,0);console.log('PASS actual Classic Willow Garden route, sculpture, two flowers, existing E interaction and return, actual bubble release-and-reset');
 if(process.env.RATLAW_BUBBLE_COLD){
  // Save before a distinct real release, then depart synchronously in the same key event.
  // Remote-render latency must not allow the short animation to expire first.
  await page.waitForFunction(()=>!demoGardenTest.bubbleState().active,{}, {timeout:40000,polling:100});
  const before=await page.evaluate(()=>demoGardenTest.kioskSave());
  await page.evaluate(()=>demoGardenTest.armBubbleCapture(false,true));await page.keyboard.press('e');
  const boundary=await page.evaluate(()=>({released:demoGardenTest.lastRelease,departed:demoGardenTest.lastDeparture}));assert.equal(boundary.released.active,true);const departed=boundary.departed;assert.equal(departed.district,departed.actual);assert.notEqual(departed.district,departed.origin);assert.equal(departed.station.active,false);assert.equal(departed.station.visible,false);
  await page.evaluate(()=>{demoGardenTest.snapshot();demoGardenTest.bubbleApproach()});assert.equal((await page.evaluate(()=>demoGardenTest.bubbleState())).visible,false);
  const after=await page.evaluate(()=>demoGardenTest.kioskSave());for(const key of ['wallet','trail','bag','rewardClaims','worldEncounterAwards','dollhouse','playerCar'])assert.deepEqual(after.data[key],before.data[key],key);
  await boot(origin,{cold:true});if(process.env.RATLAW_ECONOMY_QA){assert.match(await page.locator('#detail').textContent(),/High/);console.log('Cold reload restores existing session-local High graphics default');}await page.evaluate(()=>demoGardenTest.bubbleApproach());const cold=await page.evaluate(()=>demoGardenTest.bubbleState());assert.equal(cold.active,false);assert.equal(cold.visible,false);assert.equal(cold.wallet,check.wallet);await page.evaluate(()=>demoGardenTest.armBubbleCapture(false));await page.keyboard.press('e');assert.equal((await page.evaluate(()=>demoGardenTest.lastRelease)).active,true);assert.equal(errors.length,0);console.log('PASS actual bubble district exit, cold reload and repeat; park save fields unchanged');
 }
 }
 }
}finally{await browser.close()}
