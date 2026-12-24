// One optional fictional companion, distinct from sanctuary residents and
// symbolic certificates. Private to a single owner-scoped normal save.
const ID='companion.wildlands.juniper',MODEL='farmyard.rabbit',REGION='wildlands',HOME='companion-home.wildlands.rescue';
import {isStableIdentityId} from './identity-contract.js';
const ownerOk=id=>isStableIdentityId(id)&&id.startsWith('player.');
const minuteOk=n=>Number.isSafeInteger(n)&&n>=0;
const modes=new Set(['home','follow']);
export function readCompanion(raw,owner){
 if(!raw||typeof raw!=='object'||!ownerOk(owner)||raw.schema!==1||raw.id!==ID||raw.ownerId!==owner||raw.modelId!==MODEL||raw.homeRegionId!==REGION||raw.homeId!==HOME||raw.name!=='Juniper'||!modes.has(raw.mode)||!minuteOk(raw.adoptedMinute)||!Number.isInteger(raw.bond)||raw.bond<0||raw.bond>100||!Number.isInteger(raw.careCount)||raw.careCount<0||raw.careCount>10000||(raw.lastCareMinute!==null&&(!minuteOk(raw.lastCareMinute)||raw.lastCareMinute<raw.adoptedMinute)))return null;
 const {schema,id,ownerId,modelId,homeRegionId,homeId,name,mode,adoptedMinute,bond,careCount,lastCareMinute}=raw;
 return Object.freeze({schema,id,ownerId,modelId,homeRegionId,homeId,name,mode,adoptedMinute,bond,careCount,lastCareMinute});
}
export function adoptCompanion({owner,minute,existing=null}={}){
 if(existing!==null||!ownerOk(owner)||!minuteOk(minute))return null;
 return readCompanion({schema:1,id:ID,ownerId:owner,modelId:MODEL,homeRegionId:REGION,homeId:HOME,name:'Juniper',mode:'home',adoptedMinute:minute,bond:0,careCount:0,lastCareMinute:null},owner);
}
export function updateCompanion(record,{owner,action,minute,nearby=false}={}){
 const s=readCompanion(record,owner);if(!s)return null;
 if(action==='follow'||action==='home')return readCompanion({...s,mode:action},owner);
 if(action!=='care'||!nearby||s.mode!=='follow'||!minuteOk(minute)||minute<s.adoptedMinute||(s.lastCareMinute!==null&&minute-s.lastCareMinute<5))return null;
 return readCompanion({...s,bond:Math.min(100,s.bond+1),careCount:Math.min(10000,s.careCount+1),lastCareMinute:minute},owner);
}
// Bounded physical movement toward a waypoint. Reject the complete segment if
// any small sample crosses an obstacle or leaves the authored public district.
export function companionStep(from,to,dt,isWalkable){
 if(!Array.isArray(from)||!Array.isArray(to)||from.length!==2||to.length!==2||[...from,...to,dt].some(v=>!Number.isFinite(v))||dt<=0||typeof isWalkable!=='function')return null;
 const dx=to[0]-from[0],dz=to[1]-from[1],d=Math.hypot(dx,dz);
 if(d<.08)return [...from];
 const step=Math.min(d,3.5*Math.min(.1,dt)),next=[from[0]+dx/d*step,from[1]+dz/d*step];
 const n=Math.max(1,Math.ceil(step/.10));for(let i=0;i<=n;i++)if(!isWalkable(from[0]+(next[0]-from[0])*i/n,from[1]+(next[1]-from[1])*i/n))return null;
 return next;
}
