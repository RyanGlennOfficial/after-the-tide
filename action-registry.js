const ACTION_ID = /^[a-z][a-z0-9._:-]*$/;
const STATE_OWNERSHIP = new Set(['personal', 'shared', 'cooperative', 'contextual']);

/**
 * DOM- and renderer-independent semantic action registry.
 * Adapters dispatch the same stable ID with an explicit source; handlers keep
 * gameplay rules outside of the input/UI adapter.
 */
export function createActionRegistry() {
  const actions = new Map();

  function register({id, stateOwnership = 'contextual', execute} = {}) {
    if (typeof id !== 'string' || !ACTION_ID.test(id)) throw new TypeError('Action ID must be stable lowercase text');
    if (!STATE_OWNERSHIP.has(stateOwnership)) throw new TypeError(`Unsupported state ownership: ${stateOwnership}`);
    if (typeof execute !== 'function') throw new TypeError(`Action ${id} needs an execute handler`);
    if (actions.has(id)) throw new Error(`Action already registered: ${id}`);
    const definition = Object.freeze({id, stateOwnership, execute});
    actions.set(id, definition);
    return () => actions.delete(id);
  }

  function dispatch(id, payload = null, context = {}) {
    const definition = actions.get(id);
    if (!definition) return {ok: false, code: 'unknown-action', actionId: id};
    const source = typeof context.source === 'string' && context.source.trim() ? context.source.trim() : 'unspecified';
    const actionContext = Object.freeze({
      ...context,
      source,
      actionId: id,
      stateOwnership: definition.stateOwnership
    });
    return {ok: true, actionId: id, result: definition.execute(payload, actionContext)};
  }

  function validate() {
    const issues = [];
    for (const [id, definition] of actions) {
      if (!ACTION_ID.test(id)) issues.push({code: 'invalid-action-id', id});
      if (!STATE_OWNERSHIP.has(definition.stateOwnership)) issues.push({code: 'invalid-state-ownership', id});
    }
    return {valid: issues.length === 0, issues, actionCount: actions.size};
  }

  return Object.freeze({
    register,
    dispatch,
    get: id => {
      const definition = actions.get(id);
      return definition ? Object.freeze({id: definition.id, stateOwnership: definition.stateOwnership}) : null;
    },
    list: () => [...actions.values()].map(({id, stateOwnership}) => Object.freeze({id, stateOwnership})),
    validate
  });
}
