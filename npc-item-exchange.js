const NPC_ID = /^npc\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const ITEM_ID = /^(?:item|keepsake)\.[a-z0-9][a-z0-9._:-]{0,122}$/;
const MAX_ACTORS = 512;
const MAX_ITEMS_PER_ACTOR = 12;
const MAX_QUANTITY = 4;
const MAX_HISTORY = 512;

const DEFAULT_CATALOG = Object.freeze({
  'keepsake.animal-postcard': Object.freeze({name: 'an animal postcard', topics: Object.freeze(['wildlife', 'photography'])}),
  'keepsake.park-sticker': Object.freeze({name: 'a sanctuary sticker', topics: Object.freeze(['wildlife', 'exploring'])}),
  'keepsake.music-pick': Object.freeze({name: 'a music pick', topics: Object.freeze(['music'])}),
  'keepsake.cafe-token': Object.freeze({name: 'a café token', topics: Object.freeze(['refreshments'])}),
  'keepsake.rose-ribbon': Object.freeze({name: 'a rose-garden ribbon', topics: Object.freeze(['photography', 'exploring'])})
});

function validNpc(id) { return typeof id === 'string' && NPC_ID.test(id); }
function validItem(id) { return typeof id === 'string' && ITEM_ID.test(id); }
function validMinute(value) { return Number.isFinite(value) && value >= 0; }
function bounded(value, min, max) { return Math.max(min, Math.min(max, Math.floor(value))); }

function normalizeItems(items, catalog) {
  const source = Array.isArray(items)
    ? Object.fromEntries(items.map(row => [row?.itemId, row?.quantity]))
    : items;
  if (!source || typeof source !== 'object' || Array.isArray(source)) throw new TypeError('NPC item inventory must be an object or list');
  const normalized = new Map();
  for (const [itemId, rawQuantity] of Object.entries(source)) {
    if (!validItem(itemId) || !catalog[itemId]) throw new TypeError('NPC item must be a registered public keepsake');
    if (!Number.isInteger(rawQuantity) || rawQuantity < 0 || rawQuantity > MAX_QUANTITY) throw new TypeError('NPC item quantity is out of range');
    if (rawQuantity) normalized.set(itemId, rawQuantity);
  }
  if (normalized.size > MAX_ITEMS_PER_ACTOR) throw new TypeError('NPC item inventory is too large');
  return normalized;
}

function publicRelationship(relationship) {
  return !!relationship && (relationship.important === true ||
    (Number.isFinite(relationship.familiarity) && relationship.familiarity >= 20 &&
      Number.isFinite(relationship.trust) && relationship.trust >= 4));
}

/**
 * Small, non-economic NPC keepsakes that can move once between trusted NPCs.
 * This is deliberately separate from the player's inventory and quest rewards.
 */
export function createNpcItemExchange({catalog = DEFAULT_CATALOG} = {}) {
  const inventories = new Map();
  const committed = new Set();
  const history = [];

  function requireNpc(actorId) {
    if (!validNpc(actorId)) throw new TypeError('NPC item exchange needs a stable NPC identity');
  }

  function register(actorId, items = {}) {
    requireNpc(actorId);
    if (inventories.has(actorId)) return false;
    inventories.set(actorId, normalizeItems(items, catalog));
    while (inventories.size > MAX_ACTORS) inventories.delete(inventories.keys().next().value);
    return true;
  }

  function ensure(actorId, items = {}) {
    return inventories.has(actorId) || register(actorId, items);
  }

  function list(actorId) {
    if (!validNpc(actorId)) return [];
    return [...(inventories.get(actorId)?.entries() || [])]
      .map(([itemId, quantity]) => Object.freeze({itemId, name: catalog[itemId].name, quantity}))
      .sort((a, b) => a.itemId.localeCompare(b.itemId));
  }

  function plan({fromId, toId, topic, minute, relationship = null, generosity = 50} = {}) {
    requireNpc(fromId); requireNpc(toId);
    if (fromId === toId || typeof topic !== 'string' || !validMinute(minute) || !publicRelationship(relationship)) return null;
    if (!Number.isFinite(generosity) || generosity < 45) return null;
    const source = inventories.get(fromId), target = inventories.get(toId);
    if (!source || !target) return null;
    const candidates = [...source.entries()]
      .filter(([itemId, quantity]) => quantity > 0 && !target.has(itemId) && catalog[itemId].topics.includes(topic))
      .sort(([a], [b]) => a.localeCompare(b));
    const [itemId] = candidates[0] || [];
    if (!itemId) return null;
    return Object.freeze({fromId, toId, itemId, itemName: catalog[itemId].name, topic, quantity: 1, plannedMinute: Math.floor(minute)});
  }

  function commit(plan, {minute, accepted = true} = {}) {
    if (!plan || !validNpc(plan.fromId) || !validNpc(plan.toId) || plan.fromId === plan.toId ||
        !validItem(plan.itemId) || !Number.isInteger(plan.quantity) || plan.quantity !== 1 || !validMinute(minute)) {
      return Object.freeze({ok: false, reason: 'invalid-plan'});
    }
    if (!accepted) return Object.freeze({ok: false, reason: 'declined'});
    const transactionId = `${plan.fromId}|${plan.toId}|${plan.itemId}|${plan.plannedMinute}`;
    if (committed.has(transactionId)) return Object.freeze({ok: true, duplicate: true, transactionId, itemId: plan.itemId});
    const source = inventories.get(plan.fromId), target = inventories.get(plan.toId), definition = catalog[plan.itemId];
    if (!source || !target || !definition || (source.get(plan.itemId) || 0) < 1 || target.has(plan.itemId)) {
      return Object.freeze({ok: false, reason: 'inventory-changed'});
    }
    source.set(plan.itemId, source.get(plan.itemId) - 1);
    if (!source.get(plan.itemId)) source.delete(plan.itemId);
    target.set(plan.itemId, 1);
    committed.add(transactionId);
    history.push(Object.freeze({transactionId, fromId: plan.fromId, toId: plan.toId, itemId: plan.itemId, minute: Math.floor(minute)}));
    while (history.length > MAX_HISTORY) history.shift();
    return Object.freeze({ok: true, duplicate: false, transactionId, itemId: plan.itemId});
  }

  function restore(snapshot) {
    if (!snapshot || snapshot.schema !== 1 || !Array.isArray(snapshot.inventories)) return false;
    const restored = new Map();
    for (const row of snapshot.inventories.slice(-MAX_ACTORS)) {
      if (!row || !validNpc(row.actorId)) continue;
      try { restored.set(row.actorId, normalizeItems(row.items, catalog)); } catch { /* skip corrupt actor */ }
    }
    inventories.clear();
    for (const [actorId, items] of restored) inventories.set(actorId, items);
    committed.clear();
    history.length = 0;
    for (const row of Array.isArray(snapshot.history) ? snapshot.history.slice(-MAX_HISTORY) : []) {
      if (!row || typeof row.transactionId !== 'string' || !validNpc(row.fromId) || !validNpc(row.toId) ||
          !validItem(row.itemId) || !validMinute(row.minute)) continue;
      committed.add(row.transactionId);
      history.push(Object.freeze({transactionId: row.transactionId, fromId: row.fromId, toId: row.toId, itemId: row.itemId, minute: Math.floor(row.minute)}));
    }
    return true;
  }

  return Object.freeze({register, ensure, list, plan, commit, restore,
    historyForActor: actorId => validNpc(actorId) ? history.filter(row => row.fromId === actorId || row.toId === actorId) : [],
    snapshot: () => ({schema: 1, inventories: [...inventories].map(([actorId, items]) => ({actorId, items: Object.fromEntries(items)})), history: [...history]})});
}
