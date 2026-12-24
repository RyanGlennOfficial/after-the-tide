// Remote avatar packets may carry a stable authored region ID in addition to
// the legacy numeric district. Resolve the stable ID against *local* geography;
// never clamp an unknown district to the last Classic district.
export function resolveRemotePlayerDistrict(user, districts) {
  if (!user || !Array.isArray(districts) || !Number.isInteger(user.zone) ||
      user.zone < 0 || user.zone > 4096 || !Number.isFinite(user.x) || !Number.isFinite(user.z)) return null;
  const explicit = user.regionId !== undefined;
  if (explicit && (typeof user.regionId !== 'string' || !user.regionId)) return null;
  const zone = explicit ? districts.findIndex(district => district?.id === user.regionId) : user.zone;
  const district = districts[zone];
  if (!district?.id || !Number.isFinite(district.w) || !Number.isFinite(district.a) ||
      !Number.isFinite(district.b)) return null;
  // Keep the legacy visual tolerance for paths, slopes and forecourts.
  // Movement/collision validation still belongs to the host.
  if (Math.abs(user.x) > district.w + 25 || user.z < district.a - 30 || user.z > district.b + 30) return null;
  // Tolerance is only for geometry without an authored district containing
  // this point (connector, forecourt or side trail). A claim must not use it
  // to masquerade as an avatar inside a different real district. In a shared
  // boundary or overlapping authored footprint, a claim that lies within
  // its own footprint remains valid rather than relying on array ordering.
  const contains = candidate => candidate && Number.isFinite(candidate.w) &&
    Number.isFinite(candidate.a) && Number.isFinite(candidate.b) &&
    Math.abs(user.x) <= candidate.w && user.z >= candidate.a && user.z <= candidate.b;
  if (!contains(district) && districts.some((candidate, index) => index !== zone && contains(candidate))) return null;
  return Object.freeze({zone, regionId: district.id});
}
