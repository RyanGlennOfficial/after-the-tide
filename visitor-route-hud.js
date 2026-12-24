// HUD navigation plans only. Classic centerline directions are retained for the
// four authored Classic crossings. Other crossings require an actual worldGraph
// route with explicit link points; no array-neighbour or geometry guesses.
const CLASSIC_CROSSINGS=new Set(['wildlands|great-aviary','great-aviary|world-ocean','world-ocean|hidden-kingdom','hidden-kingdom|celestial-observatory']);
const CLASSIC_IDS=new Set([...CLASSIC_CROSSINGS].flatMap(v=>v.split('|')));
const point=p=>Array.isArray(p)&&p.length>=2&&p.slice(0,2).every(Number.isFinite);
export function resolveDestinationZone(zones,destination){
  if(!destination)return -1;
  if(typeof destination.regionId==='string'&&destination.regionId)return zones.findIndex(v=>v.id===destination.regionId);
  return Number.isInteger(destination.zone)&&zones[destination.zone]?destination.zone:-1;
}
export function planVisitorRoute({zones,zone,destination,position,worldGraph}){
  const current=zones[zone],targetZone=resolveDestinationZone(zones,destination),target=zones[targetZone];
  if(!current||!target||!point(position)||!point(destination?.pt)||![current.a,current.b].every(Number.isFinite))return null;
  const inside=position[1]>=current.a&&position[1]<=current.b;
  const same=targetZone===zone;
  const local={zone,targetZone,inside,goal:destination.pt.slice(0,2),outsideGoal:null,fallback:null,linkPoints:[],outsidePoints:[]};
  if(same){if(!inside&&CLASSIC_IDS.has(current.id))local.outsideGoal=[0,position[1]<current.a?current.a+3:current.b-3];return local;}
  const route=worldGraph?.shortestRoute(current.id,target.id),nextId=route?.regionIds?.[1],link=worldGraph?.getLink(route?.linkIds?.[0]);
  if(!nextId||!link)return null;
  const next=zones.find(v=>v.id===nextId);
  if(!next||![next.a,next.b].every(Number.isFinite))return null;
  const forward=current.b<=next.a,backward=next.b<=current.a;
  const classic=forward&&CLASSIC_CROSSINGS.has(current.id+'|'+next.id)||backward&&CLASSIC_CROSSINGS.has(next.id+'|'+current.id);
  if(classic){
    local.goal=[0,forward?current.b-2.5:current.a+2.5];
    local.fallback=[0,forward?next.a+3:next.b-3];
    local.outsideGoal=forward?(position[1]<current.a?[0,current.a+3]:local.fallback):(position[1]>current.b?[0,current.b-3]:local.fallback);
    return local;
  }
  // Future explicitly authored routes use their actual direction and points.
  const reversed=link.to===current.id&&link.from===nextId&&link.bidirectional;
  if(!(link.from===current.id&&link.to===nextId||reversed)||!Array.isArray(link.points)||link.points.length<2||!link.points.every(point))return null;
  local.linkPoints=(reversed?[...link.points].reverse():link.points).map(p=>p.slice(0,2));
  local.goal=local.linkPoints[0];
  // Crossing in progress: use the closest segment projection, then aim toward
  // its far endpoint. Do not send a visitor back to the start of a link.
  let best=Infinity,segment=0;
  for(let i=0;i<local.linkPoints.length-1;i++){const a=local.linkPoints[i],b=local.linkPoints[i+1],dx=b[0]-a[0],dz=b[1]-a[1],den=dx*dx+dz*dz,t=den?Math.max(0,Math.min(1,((position[0]-a[0])*dx+(position[1]-a[1])*dz)/den)):0,d=Math.hypot(position[0]-a[0]-t*dx,position[1]-a[1]-t*dz);if(d<best){best=d;segment=i}}
  local.outsidePoints=local.linkPoints.slice(segment+1);
  local.outsideGoal=local.outsidePoints[0]||null;
  return local;
}
