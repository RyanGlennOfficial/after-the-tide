import {chairPlacementTransform,defaultDollhouseBuild,easelPlacementTransform,MINI_EASEL_ITEM} from './dollhouse-build-state.js?v=3.16.54-mini-build3';
/** Stable miniature-only geometry and authored routes. No public park coordinates. */
export const MINI_WORLD_ID='sim.dollhouse.ratlaw';
export const MINI_ANCHORS=Object.freeze([
 {id:'dollhouse.lot.home',label:'Willow Cottage',x:-6,z:-4},
 {id:'dollhouse.lot.studio',label:'Artist House',x:0,z:-5},
 {id:'dollhouse.lot.lake',label:'Lake Cabin',x:6,z:-5},
 {id:'dollhouse.venue.garden',label:'Garden',x:3,z:5},
 {id:'dollhouse.route.cottage-door',x:-6,z:-1},
 {id:'dollhouse.route.west',x:-6,z:1},
 {id:'dollhouse.route.center',x:0,z:1},
 {id:'dollhouse.route.east',x:6,z:1},
 {id:'dollhouse.route.garden-entry',x:3,z:1}
].map(Object.freeze));
const nodes=new Map(MINI_ANCHORS.map(a=>[a.id,a]));
const edgeList=[
 ['dollhouse.lot.home','dollhouse.route.cottage-door'],
 ['dollhouse.route.cottage-door','dollhouse.route.west'],
 ['dollhouse.route.west','dollhouse.route.center'],
 ['dollhouse.lot.studio','dollhouse.route.center'],
 ['dollhouse.route.center','dollhouse.route.garden-entry'],
 ['dollhouse.route.garden-entry','dollhouse.route.east'],
 ['dollhouse.route.east','dollhouse.lot.lake'],
 ['dollhouse.route.garden-entry','dollhouse.venue.garden']
];
export const MINI_DESTINATIONS=Object.freeze(MINI_ANCHORS.slice(0,4));
export function miniatureRoute(from,to){
 if(!MINI_DESTINATIONS.some(a=>a.id===from)||!MINI_DESTINATIONS.some(a=>a.id===to))return null;
 const queue=[[from]],visited=new Set([from]);
 while(queue.length){
  const path=queue.shift(),current=path.at(-1);
  if(current===to)return path.map(id=>nodes.get(id));
  for(const edge of edgeList){if(!edge.includes(current))continue;const other=edge.find(v=>v!==current);if(!visited.has(other)){visited.add(other);queue.push([...path,other])}}
 }
 return null;
}
export function miniatureDestination(id){return MINI_DESTINATIONS.find(v=>v.id===id)||null;}

// One authored physical object and its collision-free bedside landing point.
// Rest has no new currency or clock reward; the existing rest action is used.
export const MINI_WILLOW_BED=Object.freeze({id:'dollhouse.lot.home.bed',lotId:'dollhouse.lot.home',approach:Object.freeze({x:-6.72,z:-5.4}),sleep:Object.freeze({x:-7.8,y:.86,z:-4.62}),restSeconds:3});
export function miniatureBedRoute(from){
 const p=miniatureRoute(from,MINI_WILLOW_BED.lotId);if(!p)return null;
 return [...p,MINI_WILLOW_BED.approach];
}

// The cottage reading chair has its own authored approach and seated pose.
export const MINI_WILLOW_CHAIR=Object.freeze({id:'dollhouse.lot.home.reading-chair',lotId:'dollhouse.lot.home',approach:Object.freeze({x:-5.15,z:-4.7}),seat:Object.freeze({x:-4.3,y:.49,z:-4.7}),readSeconds:3.5});
export function miniatureChairObject(placement=defaultDollhouseBuild().placement){
 const t=chairPlacementTransform(placement);if(!t)return null;
 return {...MINI_WILLOW_CHAIR,approach:t.approach,seat:{x:t.x,y:.49,z:t.z,yaw:t.yaw}};
}
export function miniatureChairRoute(from,placement){
 const p=miniatureRoute(from,MINI_WILLOW_CHAIR.lotId),chair=miniatureChairObject(placement);if(!p||!chair)return null;
 return [...p,chair.approach];
}

// The home's wash basin is reached along the open center of Willow Cottage.
export const MINI_WILLOW_SINK=Object.freeze({id:'dollhouse.lot.home.wash-basin',lotId:'dollhouse.lot.home',approach:Object.freeze({x:-6,z:-5.66}),use:Object.freeze({x:-6,y:.12,z:-5.85}),washSeconds:3});
export function miniatureSinkRoute(from){
 const p=miniatureRoute(from,MINI_WILLOW_SINK.lotId);if(!p)return null;
 return [...p,MINI_WILLOW_SINK.approach];
}

// Privacy-screened toilet in Willow Cottage's south-west corner. Approach
// follows the existing open central corridor without crossing the bed.
export const MINI_WILLOW_TOILET=Object.freeze({id:'dollhouse.lot.home.toilet',lotId:'dollhouse.lot.home',approach:Object.freeze({x:-6.65,z:-2.75}),use:Object.freeze({x:-7.9,y:.12,z:-2.75}),useSeconds:3});
export function miniatureToiletRoute(from){
 const p=miniatureRoute(from,MINI_WILLOW_TOILET.lotId);if(!p)return null;
 return [...p,MINI_WILLOW_TOILET.approach];
}

// Compact fridge on the east side of the cottage entrance. The approach is
// outside both movable chair sockets and the table, with the doorway clear.
export const MINI_WILLOW_FRIDGE=Object.freeze({id:'dollhouse.lot.home.fridge',lotId:'dollhouse.lot.home',approach:Object.freeze({x:-5.05,z:-2.2}),use:Object.freeze({x:-4.75,y:.12,z:-2.2}),eatSeconds:3.5});
export function miniatureFridgeRoute(from){
 const p=miniatureRoute(from,MINI_WILLOW_FRIDGE.lotId);if(!p)return null;
 return [...p,{x:-5.4,z:-3.5},MINI_WILLOW_FRIDGE.approach];
}

export function miniatureEaselObject(placement){
 const t=easelPlacementTransform(placement);if(!t)return null;
 return {id:MINI_EASEL_ITEM,lotId:'dollhouse.lot.home',...t,paintSeconds:4};
}
export function miniatureEaselRoute(from,placement){
 const e=miniatureEaselObject(placement);if(!e)return null;
 // Follow the exterior corridor, never route through the easel or cottage wall.
 const home=from===e.lotId, p=home?miniatureRoute(from,'dollhouse.venue.garden'):miniatureRoute(from,e.lotId);if(!p)return null;
 const west=p.findIndex(v=>v.id==='dollhouse.route.west');if(west<0)return null;
 const base=p.slice(0,west+1),a=e.approach;
 if(e.rotation===3)return [...base,{x:-7.1,z:1},{x:-7.1,z:e.z+1.35},{x:a.x,z:e.z+1.35},a];
 return [...base,{x:-7.1,z:1},{x:-7.1,z:a.z},a];
}

// Existing Willow table's left drop-leaf food prep surface; lamp sockets remain at
// its back edge. No new floor obstruction or movable-chair dependency.
export const MINI_WILLOW_MEAL=Object.freeze({id:'dollhouse.lot.home.meal-prep',lotId:'dollhouse.lot.home',approach:Object.freeze({x:-5.62,z:-5.47}),use:Object.freeze({x:-5.59,y:.12,z:-5.67}),cookSeconds:4.5});
export function miniatureMealRoute(from){
 const p=miniatureRoute(from,MINI_WILLOW_MEAL.lotId);if(!p)return null;
 return [...p,MINI_WILLOW_MEAL.approach];
}

// Carry a prepared plate from the prep shelf into the clear cottage center,
// then use the currently authored chair approach rather than a fixed seat.
// No new saved destination; the original meal transaction remains atomic.
export const MINI_MEAL_DINING_SECONDS=2.5;
export function miniatureMealDiningRoute(placement){
 const chair=miniatureChairObject(placement);if(!chair)return null;
 return [MINI_WILLOW_MEAL.approach,{x:-6,z:-4},chair.approach];
}

// Real garden-bed work station on the private miniature graph. The resident
// approaches from the west path, tends the bed, then walks back to the marker.
export const MINI_GARDEN_JOB=Object.freeze({id:'dollhouse.venue.garden.gardener-station',lotId:'dollhouse.venue.garden',approach:Object.freeze({x:4.25,z:4.0}),use:Object.freeze({x:4.25,y:.12,z:4.08}),finish:Object.freeze({x:3,z:5}),workSeconds:4.5});
export function miniatureGardenJobRoute(from){
 const p=miniatureRoute(from,MINI_GARDEN_JOB.lotId);if(!p)return null;
 return [...p,{x:3,z:4},MINI_GARDEN_JOB.approach];
}
export function miniatureGardenJobReturn(){
 return [MINI_GARDEN_JOB.approach,{x:3,z:4},MINI_GARDEN_JOB.finish];
}

// Dirty dishes are stacked on the left side of the existing basin; share
// its standing approach and water fixture, never add a floor obstruction.
export const MINI_WILLOW_DISHES=Object.freeze({id:'dollhouse.lot.home.dish-rack',lotId:MINI_WILLOW_SINK.lotId,approach:MINI_WILLOW_SINK.approach,use:MINI_WILLOW_SINK.use,washSeconds:4});
export const miniatureDishesRoute=miniatureSinkRoute;

// Willow's exterior east-side laundry, separated from the west easel sockets,
// cottage walls, main east-west path and the neighboring house. Return along
// the same authored pedestrian approach before the private transaction commits.
export const MINI_WILLOW_LAUNDRY=Object.freeze({id:'dollhouse.lot.home.laundry',lotId:'dollhouse.lot.home',approach:Object.freeze({x:-2.05,z:-2.18}),use:Object.freeze({x:-2.05,y:.12,z:-2.42}),finish:Object.freeze({x:-6,z:-4}),washSeconds:4.5});
const laundryBranch=()=>[{x:-2.05,z:1},MINI_WILLOW_LAUNDRY.approach];
export function miniatureLaundryRoute(from){
 const home=MINI_WILLOW_LAUNDRY.lotId, p=from===home?miniatureRoute(home,'dollhouse.venue.garden'):miniatureRoute(from,home);
 if(!p)return null;
 const west=p.findIndex(v=>v.id==='dollhouse.route.west');if(west<0)return null;
 // All arrivals turn at the central path, not through the cottage's east wall.
 return [...p.slice(0,west+1),...laundryBranch()];
}
export function miniatureLaundryReturn(){
 return [MINI_WILLOW_LAUNDRY.approach,{x:-2.05,z:1},nodes.get('dollhouse.route.west'),nodes.get('dollhouse.route.cottage-door'),MINI_WILLOW_LAUNDRY.finish];
}
