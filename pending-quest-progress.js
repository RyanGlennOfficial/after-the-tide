// Unplaced quest records belong to the local save, not the runtime NPC or HUD.
const stableId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9._:-]*$/.test(id);
const record=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const isCompleted=(completed,id)=>!!(completed&&Object.hasOwn(completed,id)&&completed[id]);

/** Copy only valid quest records. Keep their original fields for a future map to hydrate. */
export function pendingQuestRecords(saved,completed){
 return Object.fromEntries(Object.entries(record(saved)?saved:{}).filter(([id,q])=>stableId(id)&&record(q)&&!isCompleted(completed,id)));
}

/** Called only for an authored, available runtime quest. Consume upon hydration so
 * later abandonment or completion cannot resurrect the old saved request. */
export function takePendingQuest(pending,id,completed){
 if(!stableId(id)||!Object.hasOwn(pending,id))return null;
 const q=pending[id];delete pending[id];
 return record(q)&&!isCompleted(completed,id)?q:null;
}

/** Retain unmatched records across a temporary rollback, but active state wins.
 * No reward, actor, relationship, or UI state is created by this merge. */
export function mergeQuestProgress(pending,active,completed){
 return {...pendingQuestRecords(pending,completed),...pendingQuestRecords(active,completed)};
}
