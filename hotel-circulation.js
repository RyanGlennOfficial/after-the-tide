// Small local circulation prototype inside the existing Inn footprint. Geometry,
// movement bounds and stable anchors share this definition; no public map changes.
export const HOTEL_CIRCULATION=Object.freeze({
  id:'interior.lantern-inn.circulation',groundLevel:'level.lantern-inn.foyer',upperLevel:'level.lantern-inn.landing',
  entranceId:'anchor.lantern-inn.foyer-exit',upperDoorId:'anchor.lantern-inn.upper-room-door',upperReturnId:'anchor.lantern-inn.upper-return',
  halfWidth:4.5,halfDepth:4,walkHalfWidth:4.08,walkHalfDepth:3.6,stairHalfWidth:1.25,stairWalkHalfWidth:1.02,stairStart:1,stairEnd:-2.05,rise:2.35,steps:11,
  entrance:Object.freeze([0,3.15]),upperDoor:Object.freeze([0,-3.48]),upperReturn:Object.freeze([0,-2.8])
});
export function hotelCirculationPoint(x,z){
  const c=HOTEL_CIRCULATION;if(!Number.isFinite(x)||!Number.isFinite(z)||Math.abs(x)>=c.walkHalfWidth||Math.abs(z)>=c.walkHalfDepth)return null;
  if(z>=c.stairStart){if(z<c.stairStart+.43&&Math.abs(x)>=c.stairWalkHalfWidth)return null;return {level:c.groundLevel,height:0,kind:'foyer'};}
  if(z<=c.stairEnd){if(z>c.stairEnd-.40&&Math.abs(x)>=c.stairWalkHalfWidth)return null;return {level:c.upperLevel,height:c.rise,kind:'landing'};}
  if(Math.abs(x)>=c.stairWalkHalfWidth)return null;
  return {level:null,height:c.rise*(c.stairStart-z)/(c.stairStart-c.stairEnd),kind:'stair'};
}
