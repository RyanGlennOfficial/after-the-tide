const APP_ID = /^[a-z][a-z0-9-]*$/;

// The launcher stores navigation metadata only. Existing game actions continue
// to own their own rules, data, saves and multiplayer behavior.
export function createPhoneAppRegistry(actions) {
  if (!actions || typeof actions.get !== 'function' || typeof actions.dispatch !== 'function') {
    throw new TypeError('A shared action registry is required');
  }
  const apps = new Map();

  function register({ id, label, mark, actionId } = {}) {
    if (typeof id !== 'string' || !APP_ID.test(id)) throw new TypeError('Invalid phone app ID');
    if (apps.has(id)) throw new Error(`Phone app already registered: ${id}`);
    if (typeof label !== 'string' || !label.trim() || typeof mark !== 'string' || !mark.trim()) {
      throw new TypeError('Phone apps need a label and mark');
    }
    if (typeof actionId !== 'string' || !actions.get(actionId)) throw new TypeError('Phone app action is unavailable');
    const app = Object.freeze({ id, label: label.trim().slice(0, 32), mark: mark.trim().slice(0, 3), actionId });
    apps.set(id, app);
    return () => apps.delete(id);
  }

  function open(id, context = {}) {
    const app = apps.get(id);
    if (!app) return { ok: false, code: 'unknown-app', appId: id };
    return actions.dispatch(app.actionId, null, { ...context, source: 'phone' });
  }

  return Object.freeze({ register, open, list: () => [...apps.values()] });
}
