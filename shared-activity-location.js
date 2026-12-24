// Venue IDs and authored target anchors are stable; absolute map coordinates
// and numeric region indexes are an endpoint's local representation. Translate
// only bounded venue-relative offsets, and reject incompatible live poses.
const MAX_TARGET_OFFSET = 14;
const MAX_STILL_OFFSET = 5;
const MAX_REGION_MARGIN = 3;
function near(x,z,px,pz,limit) { return Math.hypot(x-px,z-pz) <= limit; }

export function resolveSharedActivityLocation(actor, { activityTargets, worldGraph } = {}) {
  const target = actor.venueId ? activityTargets.getTarget(actor.venueId) : null;
  if (actor.venueId && !target) return null;
  if (target && (target.activityId !== actor.activityId || (actor.state !== 'waiting' && target.task !== actor.task))) return null;
  const regionId = actor.regionId || target?.regionId || worldGraph.regions().find(r=>r.legacyZoneIndex===actor.zone)?.id;
  const region = worldGraph.getRegion(regionId);
  if (!region || !Number.isInteger(region.legacyZoneIndex) || (target && target.regionId !== regionId)) return null;
  const projected = {...actor, regionId, zone: region.legacyZoneIndex};
  if (target && actor.targetX !== null && actor.targetZ !== null) {
    const [lx,lz] = target.point;
    const ax = actor.anchorX ?? lx, az = actor.anchorZ ?? lz;
    if (!near(actor.targetX, actor.targetZ, ax, az, MAX_TARGET_OFFSET)) return null;
    const dx = lx-ax, dz = lz-az;
    projected.anchorX=lx; projected.anchorZ=lz;
    projected.targetX=actor.targetX+dx; projected.targetZ=actor.targetZ+dz;
    if ((dx!==0 || dz!==0) && actor.faceX !== null && actor.faceZ !== null) {
      // Some viewpoints face a distant animal, so use the local authored face
      // instead of trusting arbitrary remote facing coordinates after a move.
      if (target.face) [projected.faceX,projected.faceZ]=target.face;
      else { projected.faceX=null;projected.faceZ=null; }
    }
    if (actor.state==='working' || actor.state==='waiting-slot') {
      if (!near(actor.x,actor.z,actor.targetX,actor.targetZ,MAX_STILL_OFFSET)) return null;
      projected.x+=dx;projected.z+=dz;
    }
  }
  const {minX,maxX,minZ,maxZ}=region.bounds;
  const inside=(x,z)=>x>=minX-MAX_REGION_MARGIN&&x<=maxX+MAX_REGION_MARGIN&&z>=minZ-MAX_REGION_MARGIN&&z<=maxZ+MAX_REGION_MARGIN;
  if (!inside(projected.x,projected.z) || (target&&projected.targetX!==null&&!inside(projected.targetX,projected.targetZ))) return null;
  return Object.freeze(projected);
}
