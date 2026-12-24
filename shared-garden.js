// One ephemeral invitation per open two-person channel. No personal save data
// crosses the wire. Each side numbers its own proposals for this connection.
const ID = /^garden\.(host|guest)\.([1-9]\d{0,9})$/;
const ACTOR = /^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const VENUE = /^venue\.[a-z0-9][a-z0-9._:-]{0,194}$/;
const FROM_HOST = new Set(['offer','booked','started','completed','missed','expired','unavailable','declined','cancelled']);
const FROM_GUEST = new Set(['request','accept','declined','cancelled']);
const matches = (pattern, value) => typeof value === 'string' && pattern.test(value);
const minute = value => Number.isSafeInteger(value) && value >= 0;

// Both directions use this allowlist, including outbound messages built from
// a richer local plan. Coordinates, contacts and affinity stay out of this protocol.
export function gardenMessage(sender, value) {
  if (!value || value.type !== 'garden' || !matches(ID, value.id)) return null;
  const {action, id, actorId, venueId, expiresAtMinute, startMinute, endMinute} = value;
  if (!(sender === 'host' ? FROM_HOST : sender === 'guest' ? FROM_GUEST : null)?.has(action)) return null;
  const msg = {type:'garden', action, id};
  if (action === 'request' || action === 'offer') {
    if (!matches(ACTOR, actorId)) return null;
    msg.actorId = actorId;
  }
  if (action === 'request' && !id.startsWith('garden.guest.')) return null;
  if (action === 'offer') {
    if (!matches(VENUE, venueId) || ![expiresAtMinute, startMinute, endMinute].every(minute) ||
        startMinute <= expiresAtMinute || startMinute > expiresAtMinute + 105 || endMinute !== startMinute + 6) return null;
    Object.assign(msg, {venueId, expiresAtMinute, startMinute, endMinute});
  }
  return Object.freeze(msg);
}

export function createSharedGardenVisit({role, now, eligible, plan, claim, send, changed}) {
  const host = role === 'host';
  if (!host && role !== 'guest') throw new TypeError('Expected a connected player role');
  let state = null, sequence = 0, lastRemote = 0, closed = false;
  const emit = (action, row) => send(gardenMessage(role, {...row, type:'garden', action}));
  function update(next, outcome = null) {
    const previous = state;
    state = next && Object.freeze(next);
    changed(state, previous, outcome);
  }
  function end(outcome, notify = true) {
    if (!state) return false;
    const old = state;
    update(null, outcome);
    if (notify) emit(outcome, old);
    return true;
  }
  function available(row) {
    return eligible(row.actorId, row.id.startsWith('garden.' + role + '.'), row);
  }
  function offer(id, actorId) {
    const candidate = {id, actorId};
    const proposed = available(candidate) && plan(actorId, null);
    if (!proposed) return false;
    const message = gardenMessage('host', {type:'garden', action:'offer', id, actorId,
      venueId:proposed.venue.id, expiresAtMinute:now()+15, startMinute:proposed.start, endMinute:proposed.end});
    if (!message) return false;
    update({...message, phase:'offered', agreed:false, partnerAgreed:false});
    send(message);
    return true;
  }
  function propose(actorId) {
    if (closed || state || !matches(ACTOR, actorId)) return false;
    const id = 'garden.' + role + '.' + (++sequence);
    if (host) return offer(id, actorId);
    const request = {id, actorId, phase:'requesting', expiresAtMinute:now()+15};
    if (!available(request)) return false;
    update(request);
    emit('request', request);
    return true;
  }
  function bookIfReady() {
    if (!host || state?.phase !== 'offered' || !state.agreed || !state.partnerAgreed) return;
    if (now() >= state.expiresAtMinute) return end('expired');
    // The NPC may have begun a shift or the garden may have filled during voting.
    const current = available(state) && plan(state.actorId, state);
    if (!current || current.venue.id !== state.venueId || current.start !== state.startMinute ||
        current.end !== state.endMinute || !claim(state, current)) return end('unavailable');
    update({...state, phase:'booked'});
    emit('booked', state);
  }
  function accept(id) {
    if (state?.phase !== 'offered' || state.id !== id || state.agreed) return false;
    if (now() >= state.expiresAtMinute) return end(host ? 'expired' : 'cancelled');
    if (!available(state)) return end(host ? 'unavailable' : 'cancelled');
    update({...state, agreed:true});
    if (host) bookIfReady();
    else emit('accept', state);
    return true;
  }
  function cancel(id) {
    if (!state || state.id !== id) return false;
    return end(state.phase === 'offered' && !state.agreed ? 'declined' : 'cancelled');
  }
  function receive(raw) {
    if (closed) return;
    const message = gardenMessage(host ? 'guest' : 'host', raw);
    if (!message) return;
    const {id, action, actorId} = message;
    if (action === 'request' || action === 'offer') {
      const [,initiator, serial] = ID.exec(id);
      if (initiator !== role) {
        if (+serial <= lastRemote) return;
        lastRemote = +serial;
      } else if (state?.phase !== 'requesting' || state.id !== id || state.actorId !== actorId) return;
      if (host) {
        if (state || !offer(id, actorId)) emit('unavailable', message);
        return;
      }
      if (state && state.id !== id) { emit('cancelled', message); return; }
      if (message.expiresAtMinute <= now() || message.expiresAtMinute > now()+16 || !available(message)) {
        if (state) update(null, 'unavailable');
        emit('cancelled', message);
        return;
      }
      update({...message, phase:'offered', agreed:false});
      return;
    }
    if (!state || id !== state.id) return;
    if (action === 'declined' || action === 'cancelled') return end(action, host);
    if (host) {
      if (action === 'accept' && state.phase === 'offered' && !state.partnerAgreed) {
        update({...state, partnerAgreed:true});
        bookIfReady();
      }
      return;
    }
    if (['unavailable','expired','missed'].includes(action)) return end(action, false);
    if (action === 'booked' && state.phase === 'offered' && state.agreed) {
      if (!available(state)) return end('cancelled');
      update({...state, phase:'booked'});
    } else if (action === 'started' && state.phase === 'booked') {
      // Host publishes the matching clock before the phase notification.
      // Do not activate a booked visit on a premature or expired message.
      if (now() < state.startMinute || now() >= state.endMinute) return;
      if (!available(state)) return end('cancelled');
      update({...state, phase:'active'});
    } else if (action === 'completed' && state.phase === 'active' && now() >= state.endMinute) {
      end(available(state) ? 'completed' : 'cancelled', false);
    }
  }
  function tick() {
    if (!state) return;
    if (!available(state)) return end('cancelled');
    if (state.phase === 'requesting' || state.phase === 'offered') {
      // Allow a final guest vote to cross the host's booking notification.
      const grace = !host && state.agreed ? 1 : 0;
      if (now() >= state.expiresAtMinute + grace) end(host ? 'expired' : 'cancelled');
    } else if (!host && now() > state.endMinute + 1) end('cancelled');
  }
  return Object.freeze({
    propose, accept, cancel, receive, tick, current:() => state,
    start() {
      if (!host || state?.phase !== 'booked' || now() < state.startMinute || now() >= state.endMinute) return false;
      update({...state, phase:'active'});
      emit('started', state);
      return true;
    },
    finish(outcome) {
      if (!host || !state || !['booked','active'].includes(state.phase)) return false;
      if (outcome === 'completed' && state.phase === 'active' && now() >= state.endMinute) return end('completed');
      return end(outcome === 'missed' ? 'missed' : 'cancelled');
    },
    disconnect() { closed = true; end('cancelled', false); }
  });
}
