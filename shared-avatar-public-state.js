// Only these visual/social fields can enter a shared avatar replica or roster.
// Never retain or echo an arbitrary peer object: it may carry private save fields.
const EQUIP_SLOTS=['head','neck','body','chest','back','hand'];
const NPC_ID=/^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
export function projectSharedAvatarPacket(user, district, style) {
  if (!user || typeof user.id!=='string' || !user.id || user.id.length>128 || !district ||
      !Number.isInteger(district.zone) || typeof district.regionId!=='string' ||
      !Number.isFinite(user.x) || !Number.isFinite(user.z) || !style) return null;
  const equipped=Object.fromEntries(EQUIP_SLOTS.filter(slot=>typeof style.equipped?.[slot]==='string').map(slot=>[slot,style.equipped[slot].slice(0,24)]));
  return {id:user.id,name:typeof user.name==='string'?user.name.slice(0,24)||'Guest':'Guest',zone:district.zone,regionId:district.regionId,
    x:user.x,z:user.z,yaw:Number.isFinite(user.yaw)?user.yaw:0,talkingTo:typeof user.talkingTo==='string'&&NPC_ID.test(user.talkingTo)?user.talkingTo:null,
    skin:style.skin,hair:style.hair,cut:style.cut,shirt:style.shirt,trousers:style.trousers,
    equipped,pose:style.seated===true?0:style.pose,seated:style.seated===true};
}

// A two-person guest room has exactly one remote peer: its host. Reject an
// ambiguous duplicate host row and ignore third-party IDs and guest-self rows.
export function readSharedRosterHost(rows, hostId) {
  if (!Array.isArray(rows) || typeof hostId!=='string' || !hostId) return null;
  const matches=rows.filter(row=>row?.id===hostId);
  return matches.length===1?matches[0]:null;
}
