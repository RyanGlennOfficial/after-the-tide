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
  return Object.freeze({zone, regionId: district.id});
}
