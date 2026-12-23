/** Personal miniature simulation boundary; no main-park wallet, NPC or reward mutations. */
import {createOwnershipRef,isStableIdentityId} from './identity-contract.js';
export const DOLLHOUSE_IDS=Object.freeze({world:'sim.dollhouse.ratlaw',table:'room.dollhouse-table',returnAnchor:'room.dollhouse-table.player-anchor',lot:'dollhouse.lot.home',park:'dollhouse.venue.garden'});
export const DOLLHOUSE_VERSION=2;
export const DOLLHOUSE_LOTS=Object.freeze([
 Object.freeze({id:DOLLHOUSE_IDS.lot,label:'Willow Cottage',x:-.83,z:-.42}),
 Object.freeze({id:'dollhouse.lot.studio',label:'Artist House',x:-.30,z:-.45}),
 Object.freeze({id:'dollhouse.lot.lake',label:'Lake Cabin',x:.56,z:-.44})
]);
export const DOLLHOUSE_ROOFS=Object.freeze(['Cedar','Moss','Rose']);
export const DOLLHOUSE_DECOR=Object.freeze(['None','Flower boxes','Reading bench']);
const lotIds=new Set(DOLLHOUSE_LOTS.map(x=>x.id));
const defaultLots=()=>DOLLHOUSE_LOTS.map((v,i)=>({id:v.id,roof:DOLLHOUSE_ROOFS[i],decor:'None'}));
const MAX_RESIDENTS=12,MAX_MINUTES=60*24*365*100;
const MODES=new Set(['paused','calendar-step','independent-live','park-linked','story']);
const NEEDS=['energy','hunger','social','fun'];
const ACTIONS=new Set(['rest','eat','visit','work','socialize']);
const bounded=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const short=v=>typeof v==='string'&&v.trim().length>0&&v.length<=80;
function ownerRef(id){return createOwnershipRef(id,'personal')}
export function createDollhouse(ownerId){
 const owner=ownerRef(ownerId);
 return {version:DOLLHOUSE_VERSION,worldId:DOLLHOUSE_IDS.world,owner,minute:480,mode:'paused',nextId:1,credits:50,lots:defaultLots(),residents:[]};
}
export function readDollhouse(raw,ownerId){
 let src;try{src=typeof raw==='string'?JSON.parse(raw):raw}catch{return null}
 if(!src||![1,DOLLHOUSE_VERSION].includes(src.version)||src.worldId!==DOLLHOUSE_IDS.world||src.owner?.id!==ownerId||src.owner?.scope!=='personal'||!isStableIdentityId(ownerId)||!MODES.has(src.mode)||!bounded(src.minute,0,MAX_MINUTES)||!bounded(src.credits,0,1000000)||!bounded(src.nextId,1,1000000)||!Array.isArray(src.residents)||src.residents.length>MAX_RESIDENTS)return null;
 const legacy=src.version===1;
 const lots=legacy?defaultLots():src.lots;
 if(!Array.isArray(lots)||lots.length!==DOLLHOUSE_LOTS.length||lots.some((v,i)=>v?.id!==DOLLHOUSE_LOTS[i].id||!DOLLHOUSE_ROOFS.includes(v.roof)||!DOLLHOUSE_DECOR.includes(v.decor)))return null;
 const ids=new Set(),residents=[];
 for(const r of src.residents){
  if(!r||typeof r.id!=='string'||!/^dollhouse\.resident\.[1-9][0-9]*$/.test(r.id)||Number(r.id.split('.').at(-1))>=src.nextId||ids.has(r.id)||![r.name,r.appearance,r.outfit,r.stage,r.goal].every(short)||!Array.isArray(r.traits)||r.traits.length>3||!r.traits.every(short)||typeof r.autonomy!=='boolean'||(!lotIds.has(r.location)&&r.location!==DOLLHOUSE_IDS.park)||(!legacy&&!lotIds.has(r.homeId))||!NEEDS.every(n=>bounded(r.needs?.[n],0,100)))return null;
  ids.add(r.id);residents.push({id:r.id,name:r.name,appearance:r.appearance,outfit:r.outfit,stage:r.stage,goal:r.goal,traits:[...r.traits],autonomy:r.autonomy,homeId:legacy?DOLLHOUSE_IDS.lot:r.homeId,location:r.location,needs:Object.fromEntries(NEEDS.map(n=>[n,r.needs[n]]))});
 }
 return {version:DOLLHOUSE_VERSION,worldId:DOLLHOUSE_IDS.world,owner:ownerRef(ownerId),minute:src.minute,mode:src.mode,nextId:src.nextId,credits:src.credits,lots:lots.map(v=>({...v})),residents};
}
function assertState(state){const valid=readDollhouse(state,state?.owner?.id);if(!valid)throw new TypeError('Invalid or unsupported dollhouse state');return valid}
export function createResident(state,profile){
 const s=assertState(state);
 if(s.residents.length>=MAX_RESIDENTS||s.nextId>=1000000)return null;
 const r={id:'dollhouse.resident.'+s.nextId++,name:profile?.name,appearance:profile?.appearance,outfit:profile?.outfit,stage:profile?.stage,goal:profile?.goal,traits:profile?.traits||[],autonomy:true,homeId:DOLLHOUSE_IDS.lot,location:DOLLHOUSE_IDS.lot,needs:{energy:80,hunger:80,social:80,fun:80}};
 s.residents.push(r);return readDollhouse(s,s.owner.id);
}
export function moveResident(state,id,lotId){
 const s=assertState(state),r=s.residents.find(r=>r.id===id);
 if(!r||!lotIds.has(lotId))return null;
 r.homeId=lotId;r.location=lotId;return s;
}
export function furnishDollhouseLot(state,lotId,{roof,decor}={}){
 const s=assertState(state),lot=s.lots.find(v=>v.id===lotId);
 if(!lot||roof!==undefined&&!DOLLHOUSE_ROOFS.includes(roof)||decor!==undefined&&!DOLLHOUSE_DECOR.includes(decor))return null;
 // A curated exterior slot, never overlays route/entry anchors. Reusing an
 // existing choice or removing a furnishing is free; new furnishings cost 5.
 const cost=decor!==undefined&&decor!=='None'&&decor!==lot.decor?5:0;
 if(s.credits<cost)return null;s.credits-=cost;
 if(roof!==undefined)lot.roof=roof;if(decor!==undefined)lot.decor=decor;return s;
}
export function setDollhouseMode(state,mode){const s=assertState(state);if(!MODES.has(mode))return null;s.mode=mode;return s}
export function setResidentAutonomy(state,id,autonomy){const s=assertState(state),r=s.residents.find(r=>r.id===id);if(!r||typeof autonomy!=='boolean')return null;r.autonomy=autonomy;return s}
function updateNeeds(r,changes){for(const n of NEEDS)r.needs[n]=Math.max(0,Math.min(100,r.needs[n]+(changes[n]||0)))}
function action(s,r,kind){
 if(kind==='rest'){r.location=r.homeId;updateNeeds(r,{energy:25})}
 else if(kind==='eat'){r.location=r.homeId;updateNeeds(r,{hunger:25})}
 else if(kind==='visit'){r.location=DOLLHOUSE_IDS.park;updateNeeds(r,{fun:20,energy:-5})}
 else if(kind==='work'){r.location=DOLLHOUSE_IDS.park;updateNeeds(r,{energy:-10,hunger:-5});s.credits=Math.min(1000000,s.credits+5)}
 else if(kind==='socialize'){if(!s.residents.some(other=>other.id!==r.id&&other.location===r.location))return false;updateNeeds(r,{social:20})}
 return true;
}
export function directResident(state,id,kind){const s=assertState(state),r=s.residents.find(r=>r.id===id);if(!r||!ACTIONS.has(kind)||!action(s,r,kind))return null;return s}
/** No offscreen catch-up: caller must explicitly request bounded clock steps. */
export function stepDollhouse(state,{minutes=60,source='player',open=false}={}){
 const s=assertState(state);
 if(!bounded(minutes,15,180)||minutes%15!==0||s.minute+minutes>MAX_MINUTES)return null;
 const allowed=s.mode==='calendar-step'&&source==='player'||s.mode==='independent-live'&&source==='live'&&open||s.mode==='park-linked'&&source==='park'&&open;
 if(!allowed)return s;
 for(let elapsed=0;elapsed<minutes;elapsed+=15){
  s.minute+=15;
  for(const r of s.residents){
   updateNeeds(r,{energy:-2,hunger:-2,social:-1,fun:-1});
   if(!r.autonomy)continue;
   if(r.needs.energy<30)action(s,r,'rest');
   else if(r.needs.hunger<30)action(s,r,'eat');
   else if(r.needs.fun<45)action(s,r,'visit');
   else if(r.needs.social<45)action(s,r,'socialize');
  }
 }
 return s;
}
