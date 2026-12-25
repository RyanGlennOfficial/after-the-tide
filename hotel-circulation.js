// Small local circulation prototype inside the existing Inn footprint. Geometry,
// movement bounds and stable anchors share this definition; no public map changes.
export const HOTEL_CIRCULATION=Object.freeze({
  id:'interior.lantern-inn.circulation',groundLevel:'level.lantern-inn.foyer',upperLevel:'level.lantern-inn.landing',
  entranceId:'anchor.lantern-inn.foyer-exit',upperDoorId:'anchor.lantern-inn.upper-room-door',upperReturnId:'anchor.lantern-inn.upper-return',gardenDoorId:'anchor.lantern-inn.garden-door',gardenReturnId:'anchor.lantern-inn.garden-return',celestialDoorId:'anchor.lantern-inn.celestial-door',celestialReturnId:'anchor.lantern-inn.celestial-return',clockDoorId:'anchor.lantern-inn.clock-door',clockReturnId:'anchor.lantern-inn.clock-return',
  halfWidth:4.5,halfDepth:4,walkHalfWidth:4.08,walkHalfDepth:3.6,stairHalfWidth:1.25,stairWalkHalfWidth:1.02,stairStart:1,stairEnd:-2.05,rise:2.35,steps:11,
  entrance:Object.freeze([0,3.15]),upperDoor:Object.freeze([0,-3.48]),upperReturn:Object.freeze([0,-2.8]),gardenDoor:Object.freeze([2.65,-3.48]),gardenReturn:Object.freeze([2.65,-2.8]),celestialDoor:Object.freeze([-2.65,-3.48]),celestialReturn:Object.freeze([-2.65,-2.8]),clockDoor:Object.freeze([2.65,3.48]),clockReturn:Object.freeze([2.65,2.8])
});
export function hotelCirculationPoint(x,z){
  const c=HOTEL_CIRCULATION;if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>=c.walkHalfWidth||Math.abs(z)>=c.walkHalfDepth)return null;
  if(z>=c.stairStart){if(z<c.stairStart+.43&&Math.abs(x)>=c.stairWalkHalfWidth)return null;return {level:c.groundLevel,height:0,kind:'foyer'};}
  if(z<=c.stairEnd){if(z>c.stairEnd-.40&&Math.abs(x)>=c.stairWalkHalfWidth)return null;return {level:c.upperLevel,height:c.rise,kind:'landing'};}
  if(Math.abs(x)>=c.stairWalkHalfWidth)return null;
  return {level:null,height:c.rise*(c.stairStart-z)/(c.stairStart-c.stairEnd),kind:'stair'};
}

export const HOTEL_GARDEN_ROOM=Object.freeze({id:'interior.lantern-inn.garden-showroom',exitId:'anchor.lantern-inn.garden-showroom-exit',exit:Object.freeze([0,2.75]),lampAnchorId:'anchor.lantern-inn.garden-reading-light',lampApproach:Object.freeze([3.35,.2]),lampSwitch:Object.freeze([4.3,.2]),deskAnchorId:'anchor.lantern-inn.garden-guest-guide',deskApproach:Object.freeze([-2.18,1.6]),deskTarget:Object.freeze([-3.15,1.6]),halfWidth:4.5,halfDepth:4,walkHalfWidth:4.08,walkHalfDepth:3.6,obstacles:Object.freeze([Object.freeze({x:-2.5,z:-2,hx:1.25,hz:1.5}),Object.freeze({x:2.8,z:-1.8,hx:.88,hz:1.4}),Object.freeze({x:-3.2,z:1.6,hx:.83,hz:.82})])});
export function hotelGardenRoomWalkable(x,z){const r=HOTEL_GARDEN_ROOM;return Number.isFinite(x)&&Number.isFinite(z)&&Math.abs(x)<r.walkHalfWidth&&Math.abs(z)<r.walkHalfDepth&&!r.obstacles.some(o=>Math.abs(x-o.x)<o.hx&&Math.abs(z-o.z)<o.hz);}

// A separately authored third room in the same local Inn footprint. Its
// furniture/interaction IDs remain independent of the personal room.
export const HOTEL_CELESTIAL_ROOM=Object.freeze({id:'interior.lantern-inn.celestial-showroom',exitId:'anchor.lantern-inn.celestial-showroom-exit',exit:Object.freeze([0,2.75]),chartAnchorId:'anchor.lantern-inn.celestial-chart',chartApproach:Object.freeze([0,-2.58]),chartTarget:Object.freeze([0,-3.65]),halfWidth:4.5,halfDepth:4,walkHalfWidth:4.08,walkHalfDepth:3.6,obstacles:Object.freeze([Object.freeze({x:-2.65,z:.1,hx:1.15,hz:1.65}),Object.freeze({x:2.73,z:-1.6,hx:1.02,hz:1.28})])});
export function hotelCelestialRoomWalkable(x,z){const r=HOTEL_CELESTIAL_ROOM;return Number.isFinite(x)&&Number.isFinite(z)&&Math.abs(x)<r.walkHalfWidth&&Math.abs(z)<r.walkHalfDepth&&!r.obstacles.some(o=>Math.abs(x-o.x)<o.hx&&Math.abs(z-o.z)<o.hz);}

// HT-R401: physically visit the ground-floor Clock Room. The three replica
// clocks are visit-local exhibits, not the park's simulation time or save state.
export const HOTEL_CLOCK_ROOM=Object.freeze({id:'interior.lantern-inn.clock-showroom',exitId:'anchor.lantern-inn.clock-showroom-exit',exit:Object.freeze([0,2.75]),halfWidth:4.5,halfDepth:4,walkHalfWidth:4.08,walkHalfDepth:3.6,solution:3,clocks:Object.freeze([-2.4,0,2.4].map((x,i)=>Object.freeze({id:'anchor.lantern-inn.clock-replica-'+(i+1),approach:Object.freeze([x,-2.58]),target:Object.freeze([x,-3.65]),initial:[1,2,4][i]}))),obstacles:Object.freeze([Object.freeze({x:-3.25,z:.2,hx:.7,hz:1.2}),Object.freeze({x:3.25,z:.2,hx:.7,hz:1.2})])});
export function hotelClockRoomWalkable(x,z){const r=HOTEL_CLOCK_ROOM;return Number.isFinite(x)&&Number.isFinite(z)&&Math.abs(x)<r.walkHalfWidth&&Math.abs(z)<r.walkHalfDepth&&!r.obstacles.some(o=>Math.abs(x-o.x)<o.hx&&Math.abs(z-o.z)<o.hz);}
export function nextReplicaHour(hour){return Number.isInteger(hour)&&hour>=1&&hour<=12?hour%12+1:1;}
