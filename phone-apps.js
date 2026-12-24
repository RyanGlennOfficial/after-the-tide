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

// Resolve directional focus for the launcher only. The row/column count follows
// its rendered grid, while other game modals keep their established linear keys.
export function phoneGridFocusIndex(index,count,columns,key){
  if(!Number.isInteger(count)||count<1||!Number.isInteger(columns)||columns<1)return -1;
  if(!Number.isInteger(index)||index<0||index>=count)return ['arrowup','arrowleft','w','a','end'].includes(key)?count-1:0;
  const row=Math.floor(index/columns),col=index%columns;
  switch(key){
    case 'arrowleft':case 'a':return col>0?index-1:index;
    case 'arrowright':case 'd':return col<columns-1&&index+1<count?index+1:index;
    case 'arrowup':case 'w':return row>0?index-columns:index;
    case 'arrowdown':case 's':return (row+1)*columns<count?Math.min(count-1,index+columns):index;
    case 'home':return 0;
    case 'end':return count-1;
    default:return index;
  }
}
