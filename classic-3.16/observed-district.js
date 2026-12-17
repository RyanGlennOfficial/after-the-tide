/** Districts that need full scene and NPC updates while the developer observer follows an actor. */
export function createObservedDistrictScope(playerDistrict, observedDistrict = null, districtCount = 5, neighborRadius = 1) {
  if (!Number.isInteger(districtCount) || districtCount < 1) throw new TypeError('District count must be a positive integer');
  if (!Number.isInteger(neighborRadius) || neighborRadius < 0) throw new TypeError('Neighbor radius must be a nonnegative integer');
  const valid = value => Number.isInteger(value) && value >= 0 && value < districtCount;
  const player = valid(playerDistrict) ? playerDistrict : null;
  const observed = valid(observedDistrict) ? observedDistrict : null;
  const centers = [...new Set([player, observed].filter(Number.isInteger))];
  const visibleDistricts = Array.from({ length: districtCount }, (_, index) => index)
    .filter(index => centers.some(center => Math.abs(index - center) <= neighborRadius));
  return Object.freeze({
    playerDistrict: player,
    observedDistrict: observed,
    simulationDistricts: Object.freeze(centers),
    visibleDistricts: Object.freeze(visibleDistricts)
  });
}
