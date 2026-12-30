// AERO-BUB-025 foundation: authored physical ride routes only.
// Integration must validate the actual world geometry and mount/unmount player
// controls; this module alone does not transport a player or modify world saves.
export const TRANSIT_ID='aero.bubble.transit';
const validPoint=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite);
const point=p=>Object.freeze([...p]);
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export function createTransitNetwork({stops,routes,validatePoint}){
 if(typeof validatePoint!=='function')throw new TypeError('A world clearance validator is required');
 const stopMap=new Map(),routeMap=new Map();
 for(const s of stops){
  if(!s.id||!s.label||stopMap.has(s.id)||!validPoint(s.dock)||!validPoint(s.accessibleExit)||!Number.isInteger(s.zone)||s.zone<0||!validatePoint(s.dock,s.zone,'dock')||!validatePoint(s.accessibleExit,s.zone,'exit'))throw new Error('Invalid or obstructed transit stop');
  stopMap.set(s.id,Object.freeze({id:s.id,label:s.label,zone:s.zone,dock:point(s.dock),accessibleExit:point(s.accessibleExit)}));
 }
 for(const r of routes){
  const from=stopMap.get(r.from),to=stopMap.get(r.to);
  if(!r.id||routeMap.has(r.id)||!from||!to||from===to||from.zone!==to.zone||!Number.isFinite(r.seconds)||r.seconds<4||r.seconds>120||!Array.isArray(r.waypoints)||r.waypoints.length<2||!r.waypoints.every(validPoint)||distance(from.dock,r.waypoints[0])>.001||distance(to.dock,r.waypoints.at(-1))>.001)throw new Error('Invalid authored transit route');
  const waypoints=r.waypoints.map(point),lengths=[0];
  for(let i=1;i<waypoints.length;i++){
   const a=waypoints[i-1],b=waypoints[i],len=distance(a,b);
   if(len<.01||len>100)throw new Error('Invalid transit segment');
   const samples=Math.ceil(len/.25);
   for(let j=0;j<=samples;j++){const p=a.map((v,k)=>v+(b[k]-v)*j/samples);if(!validatePoint(p,from.zone,'route'))throw new Error('Obstructed transit route')}
   lengths.push(lengths.at(-1)+len);
  }
  if(lengths.at(-1)>250)throw new Error('Transit route exceeds local budget');
  routeMap.set(r.id,Object.freeze({id:r.id,from:from.id,to:to.id,zone:from.zone,seconds:r.seconds,waypoints:Object.freeze(waypoints),lengths:Object.freeze(lengths),length:lengths.at(-1)}));
 }
 let active=null;
 const sample=(r,t)=>{const d=r.length*Math.max(0,Math.min(1,t/r.seconds));let i=1;while(i<r.lengths.length-1&&r.lengths[i]<d)i++;const f=(d-r.lengths[i-1])/(r.lengths[i]-r.lengths[i-1]);return r.waypoints[i-1].map((v,k)=>v+(r.waypoints[i][k]-v)*f)};
 const api={
  stops:Object.freeze([...stopMap.values()]),routes:Object.freeze([...routeMap.values()]),
  get active(){if(!active)return null;return Object.freeze({route:active.route.id,elapsed:active.elapsed,seconds:active.route.seconds,position:point(sample(active.route,active.elapsed)),phase:active.elapsed>=active.route.seconds?'arrived':'riding'})},
  departures(id){return api.routes.filter(r=>r.from===id).map(r=>({id:r.id,to:stopMap.get(r.to).label,seconds:r.seconds}))},
  board(routeID,{zone,position,interactDistance=1.5}={}){
   if(active)return {ok:false,reason:'already riding'};
   const r=routeMap.get(routeID),s=r&&stopMap.get(r.from);
   if(!r||!validPoint(position)||zone!==s.zone||!Number.isFinite(interactDistance)||interactDistance<=0||distance(position,s.accessibleExit)>Math.min(interactDistance,1.5)||!validatePoint(s.accessibleExit,s.zone,'exit'))return {ok:false,reason:'approach registered boarding stop'};
   active={route:r,elapsed:0};return {ok:true,position:point(s.dock),seconds:r.seconds};
  },
  // Route positions are sampled against validated geometry, not physics-integrated.
  // Use elapsed wall-frame time so low frame rates cannot trap a visitor.
  tick(dt){if(active&&Number.isFinite(dt)&&dt>0)active.elapsed=Math.min(active.route.seconds,active.elapsed+dt);return api.active},
  dismount(){if(!active||active.elapsed<active.route.seconds)return {ok:false,reason:'wait for arrival'};const s=stopMap.get(active.route.to);if(!validatePoint(s.accessibleExit,s.zone,'exit'))return {ok:false,reason:'arrival clearance unavailable'};active=null;return {ok:true,stop:s.id,position:point(s.accessibleExit),zone:s.zone}},
  cancel(){if(!active)return {ok:false,reason:'not riding'};const s=stopMap.get(active.route.from);if(!validatePoint(s.accessibleExit,s.zone,'exit'))return {ok:false,reason:'boarding clearance unavailable'};active=null;return {ok:true,stop:s.id,position:point(s.accessibleExit),zone:s.zone}},
  reset(){return active?api.cancel():{ok:true,stop:null}}
 };
 return Object.freeze(api);
}
// Wayfinding derives its text from the same registered route used to board.
export function describeTransitDeparture(network,stopId){
 const stop=network?.stops?.find(s=>s.id===stopId),route=stop&&network.departures(stop.id)[0];
 if(!route||!Number.isFinite(route.seconds)||route.seconds<=0)return null;
 return Object.freeze({stop:stop.label,route:route.id,destination:route.to,seconds:route.seconds,title:stop.label,subtitle:`To ${route.to} · ${route.seconds}s`});
}
export function createTransitBubble(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=TRANSIT_ID;root.userData={featureId:TRANSIT_ID,fictional:true,prototype:true};
 const glass=new THREE.MeshStandardMaterial({color:0x92f4f1,transparent:true,opacity:.25,depthWrite:false,roughness:.12,side:THREE.DoubleSide});
 const trim=new THREE.MeshStandardMaterial({color:0xe8fff6,metalness:.38,roughness:.23});
 const teal=new THREE.MeshStandardMaterial({color:0x127a8a,roughness:.4});
 const shell=new THREE.Mesh(new THREE.SphereGeometry(1.38,lowCost?20:32,lowCost?12:22),glass);
 shell.position.y=1.45;shell.name='Transit bubble shell';root.add(shell);const fineShell=shell.geometry,economyShell=lowCost?fineShell:new THREE.SphereGeometry(1.38,20,12);
 root.setHighDetail=high=>{shell.geometry=high&&!lowCost?fineShell:economyShell;};
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.91,1.03,.15,lowCost?16:28),trim);base.position.y=.3;root.add(base);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.05,.04,7,lowCost?30:44),teal);ring.rotation.x=Math.PI/2;ring.position.y=.39;root.add(ring);
 const seat=new THREE.Mesh(new THREE.BoxGeometry(.72,.12,.43),teal);seat.position.set(0,.72,-.37);root.add(seat);
 const back=new THREE.Mesh(new THREE.BoxGeometry(.72,.46,.10),teal);back.position.set(0,.96,-.55);root.add(back);
 const rail=new THREE.Mesh(new THREE.TorusGeometry(.55,.035,6,24,Math.PI),trim);rail.rotation.x=-Math.PI/2;rail.position.set(0,.93,-.2);root.add(rail);
 // A visible interior window rim and handrail distinguish the mounted point
 // of view from free walking, keeping the centre of the window unobstructed.
 const cabinTrim=new THREE.Group();cabinTrim.name="bubble-window-trim";
 const windowRim=new THREE.Mesh(new THREE.TorusGeometry(.79,.035,8,lowCost?24:40),teal);windowRim.position.set(0,1.45,.86);cabinTrim.add(windowRim);
 const handrail=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,1.12,8),trim);handrail.rotation.z=Math.PI/2;handrail.position.set(0,1.12,.92);cabinTrim.add(handrail);root.add(cabinTrim);
 return root;
}

// Fixed candidate corridors in the current Great Aviary. This is intentionally
// not a new geography generator; if all authored pairs are obstructed it fails
// closed, leaving the existing park unchanged.
export const AVIARY_TRANSIT_CORRIDORS=Object.freeze([
 [37,236,248],[37,270,282],[37,304,316],
 [-37,236,248],[-37,270,282],[-37,304,316],
 [32,240,252],[-32,240,252],[32,309,321],[-32,309,321]
].map(p=>Object.freeze(p)));
export function findAviaryTransitPair({zone=1,groundY,validatePoint,validateStop}={}){
 if(typeof groundY!=='function'||typeof validatePoint!=='function'||typeof validateStop!=='function')throw new TypeError('Actual terrain and clearance validation required');
 for(const [x,z0,z1] of AVIARY_TRANSIT_CORRIDORS){
   const dx=Math.sign(x)*1.65;
   const coords=[[x,z0],[x,z1]],stops=coords.map(([xx,zz],i)=>({
     id:TRANSIT_ID+'.'+(i?'canopy':'garden'),label:i?'Canopy Landing':'Garden Landing',zone,
     dock:[xx,groundY(xx,zz)+.06,zz],
     accessibleExit:[xx+dx,groundY(xx+dx,zz),zz]
   }));
   if(!stops.every(s=>validateStop(s))) continue;
   const a=stops[0],b=stops[1],mid=[x,groundY(x,(z0+z1)/2)+1.1,(z0+z1)/2];
   const path=[a.dock,mid,b.dock],routes=[{id:TRANSIT_ID+'.outbound',from:a.id,to:b.id,seconds:11,waypoints:path},{id:TRANSIT_ID+'.return',from:b.id,to:a.id,seconds:11,waypoints:[...path].reverse()}];
   try {return createTransitNetwork({stops,routes,validatePoint});} catch (e) {if(!(e instanceof Error))throw e;}
 }
 return null;
}

// Compact independent landing pad, entirely within the validated 1.5m radius.
// The sign and controls belong to the host world; this mesh makes no collision
// or persistent-state changes by itself.
export function createTransitLanding(THREE,stop,{lowCost=false}={}){
 if(!stop?.id||!validPoint(stop.dock)||!validPoint(stop.accessibleExit)) throw new TypeError('Validated transit stop required');
 const root=new THREE.Group();root.name=stop.id;root.userData={featureId:stop.id,fictional:true};
 const cream=new THREE.MeshStandardMaterial({color:0xe9fbeb,roughness:.34,metalness:.15});
 const teal=new THREE.MeshStandardMaterial({color:0x128c9c,roughness:.28,metalness:.25});
 const glow=new THREE.MeshStandardMaterial({color:0xafffe5,emissive:0x48bfb5,emissiveIntensity:.55,roughness:.3});
 const put=(geometry,mat,x,y,z)=>{const m=new THREE.Mesh(geometry,mat);m.position.set(x,y,z);root.add(m);return m};
 put(new THREE.CylinderGeometry(1.31,1.39,.10,lowCost?24:40),cream,0,.005,0);
 const rim=put(new THREE.TorusGeometry(1.18,.045,6,lowCost?28:44),teal,0,.07,0);rim.rotation.x=Math.PI/2;
 const inset=put(new THREE.TorusGeometry(.76,.025,6,lowCost?24:36),glow,0,.067,0);inset.rotation.x=Math.PI/2;
 const direction=Math.sign(stop.accessibleExit[0]-stop.dock[0])||1;
 for(let j=0;j<3;j++)put(new THREE.BoxGeometry(.21,.024,.055),glow,direction*(.87+j*.13),.08,0);
 // Back-mounted, low-profile sign support leaves the accessible side open.
 put(new THREE.CylinderGeometry(.048,.07,1.15,10),teal,-direction*.98,.62,0);
 return root;
}
