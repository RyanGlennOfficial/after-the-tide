// Remote seat posture is visual-only. A true flag needs a real local bench at
// the claimed point in the resolved district. Missing legacy flags stand.
export function readRemoteSeatState(user, seatPoints) {
  if (user?.seated !== true || !Number.isInteger(user.zone) || !Number.isFinite(user.x) || !Number.isFinite(user.z) || !Array.isArray(seatPoints)) return false;
  return seatPoints.some(seat=>seat?.zone===user.zone&&Number.isFinite(seat.x)&&Number.isFinite(seat.z)&&Math.hypot(user.x-seat.x,user.z-seat.z)<=.35);
}
