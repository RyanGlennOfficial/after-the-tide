// Dormant owner-local progress contract. No Classic save integration, production
// fishing sites, fees, rewards or real-animal inventory; caller must save each
// successful state transition atomically in the existing owner save envelope.
const ID=/^[a-z0-9][a-z0-9._:-]{0,127}$/;
const id=v=>typeof v==='string'&&ID.test(v);
const exactKeys=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
const near=(a,b,d=.55)=>point(a)&&point(b)&&Math.hypot(a[0]-b[0],a[1]-b[1])<=d;
const MAX_GEAR=64,MAX_LOG=4096;
const freeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.values(o).forEach(freeze);Object.freeze(o);}return o};
const clone=o=>JSON.parse(JSON.stringify(o));
const refFields=['sessionId','rodId','siteId','regionId','venueId','standAnchorId'];
const refOK=p=>exactKeys(p,refFields)&&refFields.every(k=>id(p[k]));
const refFrom=s=>Object.fromEntries(refFields.map(k=>[k,s[k]]));
const sequenceOf=(owner,sessionId)=>{const prefix=owner+'.fish.';if(typeof sessionId!=='string'||!sessionId.startsWith(prefix))return null;const raw=sessionId.slice(prefix.length),n=Number(raw);return Number.isSafeInteger(n)&&n>=1&&String(n)===raw?n:null};
function validate(s,owner){
 if(!exactKeys(s,['version','ownerId','rods','equippedRodId','nextSequence','pending','journal'])||s.version!==1||s.ownerId!==owner||!id(owner)||!Number.isSafeInteger(s.nextSequence)||s.nextSequence<1||!Array.isArray(s.rods)||s.rods.length>MAX_GEAR||s.rods.some(v=>!id(v))||new Set(s.rods).size!==s.rods.length||(s.equippedRodId!==null&&!s.rods.includes(s.equippedRodId))||!Array.isArray(s.journal)||s.journal.length>MAX_LOG)return false;
 const seen=new Set();for(const e of s.journal){if(!exactKeys(e,[...refFields,'speciesId','released'])||!refOK(refFrom(e))||!id(e.speciesId)||e.released!==true||!s.rods.includes(e.rodId)||seen.has(e.sessionId)||sequenceOf(owner,e.sessionId)===null||sequenceOf(owner,e.sessionId)>=s.nextSequence)return false;seen.add(e.sessionId);}
 if(s.pending!==null&&(!refOK(s.pending)||!s.rods.includes(s.pending.rodId)||s.equippedRodId!==s.pending.rodId||sequenceOf(owner,s.pending.sessionId)!==s.nextSequence-1||seen.has(s.pending.sessionId)))return false;
 return true;
}
export function createFishingProgress(ownerId){if(!id(ownerId))return null;return freeze({version:1,ownerId,rods:[],equippedRodId:null,nextSequence:1,pending:null,journal:[]})}
export function restoreFishingProgress(raw,ownerId){if(!validate(raw,ownerId))return null;const next=clone(raw);next.pending=null;return freeze(next)}
function ready(s,ctx){return validate(s,s?.ownerId)&&ctx?.ownerId===s.ownerId&&ctx.active===true}
function change(s,patch){return freeze({...clone(s),...patch})}
/** Trusted supplier resolver is author-provided, e.g. a future registered
 * tackle shop or quest staff anchor. This slice allows free gear grants only;
 * no wallet or pending charge. Presence and owner rechecked at grant time.
 */
export function acquireFishingRod(s,rodId,supplierAnchorId,ctx,resolveSupplier){
 if(!ready(s,ctx)||!id(rodId)||!id(supplierAnchorId)||typeof resolveSupplier!=='function'||s.pending||s.rods.length>=MAX_GEAR||s.rods.includes(rodId))return null;
 const a=resolveSupplier(supplierAnchorId);if(!a||a.id!==supplierAnchorId||a.regionId!==ctx.regionId||a.permission!=='fishing-gear-free-grant'||!Array.isArray(a.rodIds)||!a.rodIds.includes(rodId)||!near(ctx.position,a.position,1.2))return null;
 return change(s,{rods:[...s.rods,rodId]});
}
export function equipFishingRod(s,rodId,ctx){if(!ready(s,ctx)||s.pending||!s.rods.includes(rodId))return null;return change(s,{equippedRodId:rodId});}
/** Allocate a durable owner-scoped identity before the runtime starts casting.
 * Save allocation before rendering; interrupted/reloaded sessions never claim.
 */
export function beginFishingProgress(s,siteId,ctx,resolveSite){
 if(!ready(s,ctx)||s.pending||!s.equippedRodId||ctx.rodId!==s.equippedRodId||s.journal.length>=MAX_LOG||s.nextSequence>=Number.MAX_SAFE_INTEGER||typeof resolveSite!=='function')return null;
 const site=resolveSite(siteId);if(!site||site.id!==siteId||site.regionId!==ctx.regionId||!near(ctx.position,site.stand))return null;
 const pending={sessionId:s.ownerId+'.fish.'+s.nextSequence,rodId:s.equippedRodId,siteId,regionId:site.regionId,venueId:site.venueId,standAnchorId:site.standAnchorId};if(!refOK(pending))return null;
 return change(s,{pending,nextSequence:s.nextSequence+1});
}
export function cancelFishingProgress(s,ctx){if(!validate(s,s?.ownerId)||ctx?.ownerId!==s.ownerId||!s.pending)return null;return change(s,{pending:null});}
/** Caller supplies directly observed trusted local session snapshot, never
 * client-provided claimed result. Allowed species from authored recreational
 * site catalog, not inferred from wildlife or route. Exactly-once journal
 * insertion, no item or currency awarded. A save failure must not publish next.
 */
export function recordReleasedFishingCatch(s,result,speciesId,ctx,resolveSite,allowedSpecies){
 if(!ready(s,ctx)||!s.pending||!result||result.ownerId!==s.ownerId||result.phase!=='released'||result.completionId!==s.pending.sessionId||result.simulatedCatch!==false||!refFields.every(k=>result[k]===s.pending[k])||!id(speciesId)||typeof resolveSite!=='function'||typeof allowedSpecies!=='function'||s.journal.length>=MAX_LOG)return null;
 const site=resolveSite(s.pending.siteId),species=site&&allowedSpecies(site.id);if(!site||site.id!==s.pending.siteId||site.regionId!==ctx.regionId||site.regionId!==s.pending.regionId||site.venueId!==s.pending.venueId||site.standAnchorId!==s.pending.standAnchorId||ctx.rodId!==s.pending.rodId||!near(ctx.position,site.stand)||!sameStand(result.stand,site.stand)||!Array.isArray(species)||!species.includes(speciesId))return null;
 return change(s,{journal:[...s.journal,{...s.pending,speciesId,released:true}],pending:null});
}
const sameStand=(a,b)=>near(a,b,1e-6);
