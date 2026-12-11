import {createOwnershipRef} from './identity-contract.js?v=3.15.10';

export const INVENTORY_FORMAT = 'ratlaw.inventory';
export const INVENTORY_SCHEMA = 1;
const ITEM_ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,39}$/;

function isSafeItemId(itemId) {
  return ITEM_ID.test(itemId) && !['__proto__', 'constructor', 'prototype'].includes(itemId);
}

function requireOwner(owner) {
  const ref = createOwnershipRef(owner?.id, owner?.scope);
  if (ref.scope !== 'personal') throw new TypeError('The current local inventory must have personal ownership');
  return ref;
}

function requireBag(bag) {
  if (bag === null || typeof bag !== 'object' || Array.isArray(bag)) throw new TypeError('Legacy inventory must be an object');
  for (const [itemId, quantity] of Object.entries(bag)) {
    if (!isSafeItemId(itemId)) {
      throw new TypeError(`Invalid legacy item ID: ${itemId}`);
    }
    if (!Number.isFinite(quantity) || quantity < 0) throw new TypeError(`Invalid quantity for item ${itemId}`);
  }
}

function stackIdentity(itemId) {
  return `stack.${Array.from(itemId).map(char => char.codePointAt(0).toString(16)).join('-')}`;
}

/** Build a deterministic owner-scoped stack snapshot from the live legacy bag. */
export function createInventorySnapshot(bag, owner) {
  const stableOwner = requireOwner(owner);
  requireBag(bag);
  const stacks = Object.keys(bag).sort().map(itemId => Object.freeze({
    id: stackIdentity(itemId),
    itemId,
    quantity: bag[itemId],
    ownerId: stableOwner.id
  }));
  return Object.freeze({format: INVENTORY_FORMAT, schemaVersion: INVENTORY_SCHEMA, owner: stableOwner, stacks: Object.freeze(stacks)});
}

function validateSnapshot(snapshot, owner) {
  const stableOwner = requireOwner(owner);
  if (!snapshot || snapshot.format !== INVENTORY_FORMAT || snapshot.schemaVersion !== INVENTORY_SCHEMA ||
      !snapshot.owner || snapshot.owner.id !== stableOwner.id || snapshot.owner.scope !== stableOwner.scope ||
      !Array.isArray(snapshot.stacks)) throw new TypeError('Invalid inventory snapshot or owner');
  const seenItems = new Set(), seenStacks = new Set();
  let previous = '';
  for (const stack of snapshot.stacks) {
    if (!stack || typeof stack.itemId !== 'string' || !isSafeItemId(stack.itemId) ||
        stack.id !== stackIdentity(stack.itemId) || stack.ownerId !== stableOwner.id ||
        !Number.isFinite(stack.quantity) || stack.quantity < 0 ||
        seenItems.has(stack.itemId) || seenStacks.has(stack.id) || stack.itemId < previous) {
      throw new TypeError('Invalid or duplicate owner-scoped inventory stack');
    }
    seenItems.add(stack.itemId);
    seenStacks.add(stack.id);
    previous = stack.itemId;
  }
  return stableOwner;
}

/** Recreate the exact legacy bag projection consumed by existing gameplay. */
export function inventoryToLegacyBag(snapshot, owner) {
  validateSnapshot(snapshot, owner);
  const bag = {};
  for (const stack of snapshot.stacks) bag[stack.itemId] = stack.quantity;
  return bag;
}

export function inventoryMatchesLegacyBag(snapshot, bag, owner) {
  try {
    requireBag(bag);
    const expected = createInventorySnapshot(bag, owner);
    if (!snapshot || snapshot.format !== expected.format || snapshot.schemaVersion !== expected.schemaVersion ||
        snapshot.owner?.id !== expected.owner.id || snapshot.owner?.scope !== expected.owner.scope ||
        !Array.isArray(snapshot.stacks) || snapshot.stacks.length !== expected.stacks.length) return false;
    return expected.stacks.every((stack, index) => {
      const actual = snapshot.stacks[index];
      return actual?.id === stack.id && actual?.itemId === stack.itemId &&
        actual?.quantity === stack.quantity && actual?.ownerId === stack.ownerId;
    });
  } catch {
    return false;
  }
}
