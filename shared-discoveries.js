// Shared-world discoveries are public authored park amenities only. Personal
// Dollhouse, vehicle, fishing, economy and inventory IDs never belong here.
const SHARED_KINDS=new Set(['secretRoom','secret','letter']);
export const SHARED_DISCOVERY_LIMIT=100;
const validId=id=>typeof id==='string'&&id.length>0&&id.length<100;
export function isSharedDiscoveryId(id, amenities) {
  return validId(id)&&Array.isArray(amenities)&&amenities.some(o=>o?.id===id&&SHARED_KINDS.has(o.kind));
}
export function readSharedDiscoveries(rows, amenities) {
  // Absent/malformed or oversized data does not replace the last valid view.
  // A well-formed empty array intentionally clears the view.
  if (!Array.isArray(rows)||rows.length>SHARED_DISCOVERY_LIMIT||!Array.isArray(amenities)) return null;
  const allowed=new Set(amenities.filter(o=>SHARED_KINDS.has(o?.kind)&&validId(o.id)).map(o=>o.id));
  return Object.freeze([...new Set(rows.filter(id=>validId(id)&&allowed.has(id)))]);
}
