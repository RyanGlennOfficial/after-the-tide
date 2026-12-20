const ACTOR_ID = /^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const THREAD_ID = /^thread\.[a-z0-9][a-z0-9._:-]{0,160}$/;
const MESSAGE_ID = /^message\.[a-z0-9][a-z0-9._:-]{0,160}$/;
const CHANNELS = new Set(['text', 'telephone', 'pager', 'letter']);
const SENDERS = new Set(['npc', 'player']);
const DELIVERIES = new Set(['delivered', 'accepted']);
const MAX_THREADS = 256;
const MAX_MESSAGES_PER_THREAD = 64;
const MAX_TEXT = 280;

function stableId(value, pattern, label) {
  if (typeof value !== 'string' || !pattern.test(value)) throw new TypeError(label + ' must be a stable ID');
  return value;
}

function minute(value, label, {nullable = false} = {}) {
  if (nullable && value === null) return null;
  if (!Number.isSafeInteger(value) || value < 0) throw new TypeError(label + ' must be a nonnegative safe integer' + (nullable ? ' or null' : ''));
  return value;
}

function text(value, label, max = MAX_TEXT) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new TypeError(label + ' must be nonempty text of at most ' + max + ' characters');
  return value.trim();
}

function normalizeQuietHours(value = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('Quiet hours must be an object');
  const enabled = value.enabled === true;
  const startMinute = value.startMinute === undefined ? 1320 : value.startMinute;
  const endMinute = value.endMinute === undefined ? 480 : value.endMinute;
  if (!Number.isInteger(startMinute) || startMinute < 0 || startMinute > 1439) throw new TypeError('Quiet-hours start must be a minute of the day');
  if (!Number.isInteger(endMinute) || endMinute < 0 || endMinute > 1439) throw new TypeError('Quiet-hours end must be a minute of the day');
  return Object.freeze({enabled, startMinute, endMinute});
}

function inQuietHours(quietHours, absoluteMinute) {
  if (!quietHours.enabled) return false;
  const dayMinute = absoluteMinute % 1440;
  if (quietHours.startMinute === quietHours.endMinute) return true;
  if (quietHours.startMinute < quietHours.endMinute) return dayMinute >= quietHours.startMinute && dayMinute < quietHours.endMinute;
  return dayMinute >= quietHours.startMinute || dayMinute < quietHours.endMinute;
}

/** Personal fictional message state. It never contacts an external service or creates an NPC reply. */
export function createNpcMessageBook({
  contacts,
  maxThreads = MAX_THREADS,
  maxMessagesPerThread = MAX_MESSAGES_PER_THREAD,
  maxText = MAX_TEXT
} = {}) {
  if (!contacts || typeof contacts.get !== 'function') throw new TypeError('A contact book is required');
  if (!Number.isInteger(maxThreads) || maxThreads < 1 || maxThreads > MAX_THREADS) throw new TypeError('maxThreads must be an integer from 1 through ' + MAX_THREADS);
  if (!Number.isInteger(maxMessagesPerThread) || maxMessagesPerThread < 1 || maxMessagesPerThread > MAX_MESSAGES_PER_THREAD) throw new TypeError('maxMessagesPerThread must be an integer from 1 through ' + MAX_MESSAGES_PER_THREAD);
  if (!Number.isInteger(maxText) || maxText < 1 || maxText > MAX_TEXT) throw new TypeError('maxText must be an integer from 1 through ' + MAX_TEXT);

  const threads = new Map();
  let sequence = 0;
  let quietHours = normalizeQuietHours();

  function contact(actorId) {
    if (typeof actorId !== 'string' || !ACTOR_ID.test(actorId)) return null;
    return contacts.get(actorId) || null;
  }

  function threadId(actorId) {
    return 'thread.' + actorId.slice(4);
  }

  function notificationState(actorId, absoluteMinute) {
    const current = contact(actorId);
    if (!current) return 'no-contact';
    if (current.blocked) return 'blocked';
    if (!current.notifications) return 'notifications-off';
    if (current.muted) return 'muted';
    if (inQuietHours(quietHours, minute(absoluteMinute, 'Notification minute'))) return 'quiet-hours';
    return 'enabled';
  }

  function ensureThread(actorId, channel) {
    const current = contact(actorId);
    if (!current) return {ok: false, reason: 'no-contact'};
    const id = threadId(actorId);
    let thread = threads.get(id);
    if (!thread) {
      if (threads.size >= maxThreads) return {ok: false, reason: 'thread-limit'};
      thread = {id, actorId, displayName: current.displayName, role: current.role, channel: channel || current.preferredChannel, messages: []};
      threads.set(id, thread);
    }
    return {ok: true, thread};
  }

  function append({actorId, sender, body, absoluteMinute, channel} = {}) {
    const current = contact(actorId);
    if (!current) return {ok: false, reason: 'no-contact'};
    if (current.blocked) return {ok: false, reason: 'blocked'};
    if (!SENDERS.has(sender)) throw new TypeError('Message sender must be npc or player');
    const createdAtMinute = minute(absoluteMinute, 'Message creation minute');
    const messageBody = text(body, 'Message body', maxText);
    const messageChannel = channel === undefined ? current.preferredChannel : channel;
    if (!CHANNELS.has(messageChannel)) throw new TypeError('Unsupported message channel');
    const ready = ensureThread(actorId, messageChannel);
    if (!ready.ok) return ready;
    const message = Object.freeze({
      id: 'message.' + (++sequence),
      threadId: ready.thread.id,
      actorId,
      sender,
      body: messageBody,
      channel: messageChannel,
      createdAtMinute,
      delivery: sender === 'npc' ? 'delivered' : 'accepted',
      readAtMinute: sender === 'player' ? createdAtMinute : null
    });
    ready.thread.messages.push(message);
    if (ready.thread.messages.length > maxMessagesPerThread) ready.thread.messages.splice(0, ready.thread.messages.length - maxMessagesPerThread);
    ready.thread.channel = messageChannel;
    return {
      ok: true,
      message,
      notification: sender === 'npc' ? notificationState(actorId, createdAtMinute) : 'none',
      replyState: 'not-scheduled'
    };
  }

  function receiveNpc(args) {
    return append({...args, sender: 'npc'});
  }

  function sendPlayer(args) {
    return append({...args, sender: 'player'});
  }

  function viewThread(actorId) {
    const current = contact(actorId);
    if (!current) return null;
    const thread = threads.get(threadId(actorId));
    if (!thread) return null;
    return {
      id: thread.id,
      actorId: thread.actorId,
      displayName: current.displayName,
      role: current.role,
      channel: thread.channel,
      messages: thread.messages.map(message => ({...message})),
      unreadCount: thread.messages.filter(message => message.sender === 'npc' && message.readAtMinute === null).length,
      lastMessageMinute: thread.messages.at(-1)?.createdAtMinute ?? null
    };
  }

  function listThreads() {
    return [...threads.keys()]
      .map(id => viewThread(threads.get(id).actorId))
      .filter(Boolean)
      .sort((a, b) => (b.lastMessageMinute ?? -1) - (a.lastMessageMinute ?? -1) || a.displayName.localeCompare(b.displayName));
  }

  function markRead(actorId, messageId, absoluteMinute) {
    const current = contact(actorId);
    if (!current) return {ok: false, reason: 'no-contact'};
    stableId(messageId, MESSAGE_ID, 'Message ID');
    const thread = threads.get(threadId(actorId));
    const message = thread?.messages.find(item => item.id === messageId);
    if (!message) return {ok: false, reason: 'message-not-found'};
    if (message.readAtMinute !== null) return {ok: true, message: {...message}};
    const readAtMinute = minute(absoluteMinute, 'Message read minute');
    const next = Object.freeze({...message, readAtMinute: Math.max(message.createdAtMinute, readAtMinute)});
    const index = thread.messages.indexOf(message);
    thread.messages[index] = next;
    return {ok: true, message: {...next}};
  }

  function setQuietHours(patch = {}) {
    quietHours = normalizeQuietHours({...quietHours, ...patch});
    return {...quietHours};
  }

  function normalizeMessage(value, actorId, expectedThreadId) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('Message record is required');
    const id = stableId(value.id, MESSAGE_ID, 'Message ID');
    const threadIdValue = stableId(value.threadId, THREAD_ID, 'Thread ID');
    if (threadIdValue !== expectedThreadId || value.actorId !== actorId) throw new TypeError('Message thread ownership is invalid');
    const sender = value.sender;
    if (!SENDERS.has(sender)) throw new TypeError('Message sender is invalid');
    const channel = value.channel;
    if (!CHANNELS.has(channel)) throw new TypeError('Message channel is invalid');
    const delivery = value.delivery;
    if (!DELIVERIES.has(delivery)) throw new TypeError('Message delivery is invalid');
    const createdAtMinute = minute(value.createdAtMinute, 'Message creation minute');
    const readAtMinute = minute(value.readAtMinute, 'Message read minute', {nullable: true});
    return Object.freeze({
      id,
      threadId: threadIdValue,
      actorId,
      sender,
      body: text(value.body, 'Message body', maxText),
      channel,
      createdAtMinute,
      delivery,
      readAtMinute: readAtMinute === null ? null : Math.max(createdAtMinute, readAtMinute)
    });
  }

  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.threads)) return false;
    let restoredQuietHours;
    try { restoredQuietHours = normalizeQuietHours(snapshot.quietHours); } catch { restoredQuietHours = normalizeQuietHours(); }
    const restored = new Map();
    const ids = new Set();
    let highestSequence = 0;
    for (const row of snapshot.threads.slice(-maxThreads)) {
      try {
        const current = contact(row.actorId);
        if (!current) continue;
        const id = stableId(row.id, THREAD_ID, 'Thread ID');
        if (id !== threadId(row.actorId) || restored.has(id) || !Array.isArray(row.messages)) continue;
        const messages = [];
        for (const item of row.messages.slice(-maxMessagesPerThread)) {
          try {
            const message = normalizeMessage(item, row.actorId, id);
            if (ids.has(message.id)) continue;
            ids.add(message.id);
            messages.push(message);
            const numeric = Number(message.id.slice('message.'.length));
            if (Number.isSafeInteger(numeric)) highestSequence = Math.max(highestSequence, numeric);
          } catch { /* Ignore one malformed message while preserving the rest of the thread. */ }
        }
        if (!messages.length) continue;
        restored.set(id, {id, actorId: row.actorId, displayName: current.displayName, role: current.role, channel: messages.at(-1).channel, messages});
      } catch { /* Ignore one malformed thread while preserving valid personal history. */ }
    }
    threads.clear();
    for (const [id, thread] of restored) threads.set(id, thread);
    quietHours = restoredQuietHours;
    sequence = Math.max(sequence, highestSequence);
    return true;
  }

  return Object.freeze({
    receiveNpc,
    sendPlayer,
    get: viewThread,
    list: listThreads,
    markRead,
    notificationState,
    setQuietHours,
    restore,
    snapshot: () => ({schema: 1, quietHours: {...quietHours}, threads: listThreads()})
  });
}
