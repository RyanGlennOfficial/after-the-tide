const NPC_ID = /^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const STABLE_ID = /^[a-z0-9][a-z0-9._:-]{0,200}$/;
const STATES = new Set(['offered', 'accepted', 'declined', 'cancelled', 'expired', 'missed', 'completed']);
const ACTIVE = new Set(['offered', 'accepted']);
const HISTORY_LIMIT = 48;

function minute(value) { return Number.isSafeInteger(value) && value >= 0; }
function copy(row) { return row ? {...row} : null; }

/** Check the complete window, not only whichever schedule item won priority. */
export function scheduleAllowsInvitation(occurrences, fromMinute, endMinute) {
  if (!Array.isArray(occurrences) || !minute(fromMinute) || !minute(endMinute) || endMinute <= fromMinute) return false;
  const ready = item => item && ['ready', 'fallback-ready'].includes(item.status);
  const flexible = occurrences.some(item => ready(item) && item.entry?.commitment === 'flexible' &&
    item.startMinute <= fromMinute && item.endMinute >= endMinute);
  const conflicting = occurrences.some(item => ready(item) && item.entry?.commitment === 'hard' &&
    item.startMinute < endMinute && fromMinute < item.endMinute);
  return flexible && !conflicting;
}

/** Reserve both participants or release the first reservation if the second fails. */
export function reserveInvitationPair(options) {
  return reserveInvitationGroup({...options, partnerTravelMinutes: undefined});
}

/** All-or-nothing booking for one NPC, one player and optionally a partner. */
export function reserveInvitationGroup({manager, invitation, nowMinute, npcTravelMinutes, playerTravelMinutes,
    partnerTravelMinutes, capacity, isOpenAt} = {}) {
  const travellers = [
    ['npc', invitation?.actorId, npcTravelMinutes],
    ['player', 'player.meetup.slot.' + invitation?.id, playerTravelMinutes]
  ];
  if (partnerTravelMinutes !== undefined) travellers.push(['partner', 'player.meetup.partner.' + invitation?.id, partnerTravelMinutes]);
  if (!manager || typeof manager.reserve !== 'function' || typeof manager.release !== 'function' ||
      !invitation || !minute(nowMinute) || !minute(invitation.startMinute) || !minute(invitation.endMinute) ||
      !Number.isInteger(capacity) || capacity < travellers.length || typeof isOpenAt !== 'function' ||
      travellers.some(([, , travel]) => !Number.isFinite(travel) || travel < 0 || nowMinute + travel > invitation.startMinute)) {
    return {ok: false, reason: 'unreachable'};
  }
  const common = {
    planningWindowId: 'phone.meet.' + invitation.id,
    venueId: invitation.venueId, capacity, nowMinute,
    travelSpeed: 1, simulatedMinutesPerRealSecond: 1,
    activityDurationMinutes: invitation.endMinute - invitation.startMinute,
    maxWaitMinutes: 0, isOpenAt
  };
  const held = {};
  function rollback(reason) {
    for (const id of Object.values(held)) manager.release(id, 'invitation-claim-failed');
    return {ok: false, reason};
  }
  for (const [role, actorId, travelDistance] of travellers) {
    let result;
    try {
      result = manager.reserve({...common, actorId, travelDistance,
        arrivalBufferMinutes: invitation.startMinute - nowMinute - travelDistance});
    } catch { return rollback('reservation-error'); }
    if (result.status !== 'reserved') return rollback(role + '-' + result.status);
    held[role + 'ReservationId'] = result.reservation.id;
  }
  return {ok: true, ...held};
}

/** A personal, bounded invitation ledger. World commitments are claimed separately. */
export function createNpcInvitationBook({contacts} = {}) {
  if (!contacts || typeof contacts.get !== 'function') throw new TypeError('A contact book is required');
  let records = [], sequence = 0;
  const active = () => records.find(row => ACTIVE.has(row.status)) || null;
  const find = id => records.find(row => row.id === id) || null;
  const store = row => {
    records = [...records.filter(item => item.id !== row.id), Object.freeze(row)].slice(-HISTORY_LIMIT);
    return copy(row);
  };
  function offer({actorId, venueId, createdAtMinute, expiresAtMinute, startMinute, endMinute} = {}) {
    const contact = contacts.get(actorId);
    if (!contact) return {ok: false, reason: 'no-contact'};
    if (contact.blocked) return {ok: false, reason: 'blocked'};
    if (active()) return {ok: false, reason: 'active-invitation'};
    if (!NPC_ID.test(actorId) || typeof venueId !== 'string' || !STABLE_ID.test(venueId) ||
        ![createdAtMinute, expiresAtMinute, startMinute, endMinute].every(minute) ||
        !(createdAtMinute < expiresAtMinute && expiresAtMinute <= startMinute && startMinute < endMinute)) {
      throw new TypeError('Invalid invitation offer');
    }
    const row = {id: 'invitation.' + (++sequence), actorId, venueId, createdAtMinute, expiresAtMinute,
      startMinute, endMinute, status: 'offered', finishedAtMinute: null, reason: null};
    return {ok: true, invitation: store(row)};
  }
  function accept(id, atMinute, claim) {
    if (!minute(atMinute) || typeof claim !== 'function') throw new TypeError('Acceptance requires a minute and a reservation claim');
    const row = find(id);
    if (!row || row.status !== 'offered') return {ok: false, reason: 'not-offered'};
    if (!contacts.get(row.actorId) || contacts.get(row.actorId).blocked) return {ok: false, reason: 'blocked'};
    if (atMinute >= row.expiresAtMinute) {
      store({...row, status: 'expired', finishedAtMinute: atMinute, reason: 'offer-expired'});
      return {ok: false, reason: 'expired'};
    }
    const result = claim(copy(row));
    if (!result?.ok) return {ok: false, reason: result?.reason || 'unavailable'};
    return {ok: true, invitation: store({...row, status: 'accepted'}), commitment: result};
  }
  function finish(id, status, atMinute, reason = null) {
    if (!minute(atMinute) || !['declined', 'cancelled', 'expired', 'missed', 'completed'].includes(status) ||
        (reason !== null && (typeof reason !== 'string' || !STABLE_ID.test(reason)))) throw new TypeError('Invalid invitation outcome');
    const row = find(id);
    if (!row || !ACTIVE.has(row.status)) return false;
    if (status === 'declined' && row.status !== 'offered' || status === 'completed' && row.status !== 'accepted') return false;
    store({...row, status, finishedAtMinute: Math.max(row.createdAtMinute, atMinute), reason});
    return true;
  }
  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.invitations)) return false;
    const next = [], ids = new Set(); let highest = 0, hasActive = false;
    for (const row of snapshot.invitations.slice(-HISTORY_LIMIT)) {
      if (!row || typeof row.id !== 'string' || !/^invitation\.[1-9][0-9]{0,12}$/.test(row.id) ||
          ids.has(row.id) || typeof row.actorId !== 'string' || !NPC_ID.test(row.actorId) || !contacts.get(row.actorId) ||
          typeof row.venueId !== 'string' || !STABLE_ID.test(row.venueId) || !STATES.has(row.status) ||
          ![row.createdAtMinute, row.expiresAtMinute, row.startMinute, row.endMinute].every(minute) ||
          !(row.createdAtMinute < row.expiresAtMinute && row.expiresAtMinute <= row.startMinute && row.startMinute < row.endMinute) ||
          (ACTIVE.has(row.status) ? row.finishedAtMinute !== null : !minute(row.finishedAtMinute) || row.finishedAtMinute < row.createdAtMinute) ||
          !(row.reason === null || typeof row.reason === 'string' && STABLE_ID.test(row.reason))) continue;
      if (ACTIVE.has(row.status) && hasActive) continue;
      let value = {id: row.id, actorId: row.actorId, venueId: row.venueId, createdAtMinute: row.createdAtMinute,
        expiresAtMinute: row.expiresAtMinute, startMinute: row.startMinute, endMinute: row.endMinute,
        status: row.status, finishedAtMinute: row.finishedAtMinute, reason: row.reason};
      if (ACTIVE.has(value.status) && contacts.get(value.actorId).blocked) {
        value = {...value, status: 'cancelled', finishedAtMinute: value.createdAtMinute, reason: 'blocked'};
      } else if (ACTIVE.has(value.status)) hasActive = true;
      next.push(Object.freeze(value)); ids.add(value.id);
      highest = Math.max(highest, Number(value.id.slice('invitation.'.length)));
    }
    records = next; sequence = Math.max(sequence, highest);
    return true;
  }
  return Object.freeze({
    offer, accept, finish, restore,
    active: () => copy(active()),
    forActor: actorId => copy([...records].reverse().find(row => row.actorId === actorId)),
    snapshot: () => ({schema: 1, invitations: records.map(copy)})
  });
}
