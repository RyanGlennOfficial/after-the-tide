/** Personal miniature simulation boundary; no main-park wallet, NPC or reward mutations. */
import {createOwnershipRef,isStableIdentityId} from './identity-contract.js';
import {defaultDollhouseBuild,defaultLamp,defaultEasel,readDollhouseBuild,placeDollhouseChair,undoDollhouseChair,placeDollhouseLamp,undoDollhouseLamp,toggleDollhouseLamp,MINI_LAMP_COST,MINI_EASEL_COST,placeDollhouseEasel,undoDollhouseEasel} from './dollhouse-build-state.js?v=3.16.54-mini-build3';
export const DOLLHOUSE_IDS=Object.freeze({world:'sim.dollhouse.ratlaw',table:'room.dollhouse-table',returnAnchor:'room.dollhouse-table.player-anchor',lot:'dollhouse.lot.home',park:'dollhouse.venue.garden'});
export const DOLLHOUSE_VERSION=19;
export const DOLLHOUSE_LOTS=Object.freeze([
 Object.freeze({id:DOLLHOUSE_IDS.lot,label:'Willow Cottage',x:-.83,z:-.42}),
 Object.freeze({id:'dollhouse.lot.studio',label:'Artist House',x:-.30,z:-.45}),
 Object.freeze({id:'dollhouse.lot.lake',label:'Lake Cabin',x:.56,z:-.44})
]);
export const DOLLHOUSE_ROOFS=Object.freeze(['Cedar','Moss','Rose']);
export const DOLLHOUSE_DECOR=Object.freeze(['None','Flower boxes','Reading bench']);
const lotIds=new Set(DOLLHOUSE_LOTS.map(x=>x.id));
const defaultLots=()=>DOLLHOUSE_LOTS.map((v,i)=>({id:v.id,roof:DOLLHOUSE_ROOFS[i],decor:'None'}));
const MAX_RESIDENTS=12,MAX_MINUTES=60*24*365*100,MAX_RELATIONSHIPS=MAX_RESIDENTS*(MAX_RESIDENTS-1)/2,MAX_MEMORIES=4;
export const DOLLHOUSE_SOCIAL_ACTIONS=Object.freeze(['chat','encourage','garden']);
const socialActions=new Set(DOLLHOUSE_SOCIAL_ACTIONS);
const memoryKinds=new Set([...socialActions,'home-visit']);
const invitationKinds=new Set(['garden','home-visit']);
const invitationStatuses=new Set(['pending','accepted','declined','cancelled','completed','expired']);
const openInvitation=v=>v.status==='pending'||v.status==='accepted';
const MAX_INVITATIONS=66,INVITATION_WINDOW=60,MAX_INVITATION_LOOKAHEAD=7*1440;
const invitationExpiry=minute=>Math.min(MAX_MINUTES,minute+INVITATION_WINDOW);
const invitedResponder=v=>v.proposedBy===v.from?v.to:v.from;
const relationshipId=(a,b)=>'dollhouse.relationship.'+[a,b].sort().map(v=>v.split('.').at(-1)).join('.');
const knownPlace=id=>lotIds.has(id)||id===DOLLHOUSE_IDS.park;
const MODES=new Set(['paused','calendar-step','independent-live','park-linked','story']);
export const DOLLHOUSE_POTTERY=Object.freeze(['Moss bowl','Rose vase','Lake cup']);
const POTTERY_COST=4,POTTERY_DURATION=60;
const potteryId=(id,style)=>id+'.pottery.'+DOLLHOUSE_POTTERY.indexOf(style);
const FLOWER_CARE_DURATION=30,FLOWER_CARE_INTERVAL=120,FLOWER_WILT_MINUTES=360;
const flowerId=lotId=>lotId+'.flower-boxes';
const newFlowerCare=(lotId,minute)=>({id:flowerId(lotId),lotId,lastWateredMinute:minute,task:null});
export function describeDollhouseFlowers(care,minute){
 if(!care)return 'None';
 if(care.task)return 'Watering';
 const age=minute-care.lastWateredMinute;
 return age>=FLOWER_WILT_MINUTES?'Wilted':age>=FLOWER_CARE_INTERVAL?'Ready for watering':'Fresh';
}
export const DOLLHOUSE_JOBS=Object.freeze([
 Object.freeze({id:'gardener',label:'Gardener'}),Object.freeze({id:'guide',label:'Park guide'})
]);
const jobIds=new Set(DOLLHOUSE_JOBS.map(v=>v.id)),SHIFT_DURATION=60;
const careerId=(residentId,job)=>residentId+'.career.'+job;
const dayOf=minute=>Math.floor(minute/1440);
const LAUNDRY_DURATION=30;
const newLaundry=residentId=>({residentId,washed:0,lastWashedDay:null});
const workHours=minute=>minute%1440>=480&&minute%1440+SHIFT_DURATION<=1020&&minute+SHIFT_DURATION<=MAX_MINUTES;
export const dollhouseCareerRank=shifts=>shifts>=8?'Lead':shifts>=3?'Experienced':'Apprentice';
export const dollhouseCareerPay=shifts=>shifts>=8?7:shifts>=3?6:5;
const PANTRY_CAP=9,GROCERY_PORTIONS=3,GROCERY_COST=4,MEAL_DURATION=30;
export const DOLLHOUSE_GROCERIES=Object.freeze({capacity:PANTRY_CAP,portions:GROCERY_PORTIONS,cost:GROCERY_COST});
const pantryId=lotId=>lotId+'.pantry';
const defaultPantries=()=>DOLLHOUSE_LOTS.map(v=>({id:pantryId(v.id),lotId:v.id,portions:0,meals:0,lastServedMinute:null,task:null}));
const LEGACY_NEEDS=['energy','hunger','social','fun'];
const HYGIENE_NEEDS=[...LEGACY_NEEDS,'hygiene'];
const NEEDS=[...HYGIENE_NEEDS,'bladder'];
export const DOLLHOUSE_PAINTING_SKILL=Object.freeze({maxXP:100,gain:10,xpPerLevel:10});
export const DOLLHOUSE_READING_SKILL=Object.freeze({maxXP:100,gain:10,xpPerLevel:10});
const skillSpecs=Object.freeze({painting:DOLLHOUSE_PAINTING_SKILL,reading:DOLLHOUSE_READING_SKILL});
const zeroSkills=id=>({residentId:id,painting:0,reading:0});
export function describeDollhouseSkill(state,residentId,kind){
 const spec=Object.hasOwn(skillSpecs,kind)?skillSpecs[kind]:null,r=state?.skills?.find(v=>v.residentId===residentId);
 if(!spec||!r||!bounded(r[kind],0,spec.maxXP))return null;
 return {xp:r[kind],level:Math.floor(r[kind]/spec.xpPerLevel),maxXP:spec.maxXP};
}
export const describeDollhousePaintingSkill=(state,id)=>describeDollhouseSkill(state,id,'painting');
export const describeDollhouseReadingSkill=(state,id)=>describeDollhouseSkill(state,id,'reading');
const ACTIONS=new Set(['rest','eat','visit','work','socialize','wash','toilet']);
const bounded=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const short=v=>typeof v==='string'&&v.trim().length>0&&v.length<=80;
function ownerRef(id){return createOwnershipRef(id,'personal')}
export function createDollhouse(ownerId){
 const owner=ownerRef(ownerId);
 return {version:DOLLHOUSE_VERSION,worldId:DOLLHOUSE_IDS.world,owner,minute:480,mode:'paused',worldAutonomy:false,nextId:1,nextInvitationId:1,credits:50,lots:defaultLots(),residents:[],skills:[],relationships:[],invitations:[],pottery:[],flowerCare:[],careers:[],pantries:defaultPantries(),cleaning:DOLLHOUSE_LOTS.map(v=>({lotId:v.id,washed:0})),laundry:[],build:defaultDollhouseBuild()};
}
export function readDollhouse(raw,ownerId){
 let src;try{src=typeof raw==='string'?JSON.parse(raw):raw}catch{return null}
 if(!src||![1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,DOLLHOUSE_VERSION].includes(src.version)||src.worldId!==DOLLHOUSE_IDS.world||src.owner?.id!==ownerId||src.owner?.scope!=='personal'||!isStableIdentityId(ownerId)||!MODES.has(src.mode)||!bounded(src.minute,0,MAX_MINUTES)||!bounded(src.credits,0,1000000)||!bounded(src.nextId,1,1000000)||!Array.isArray(src.residents)||src.residents.length>MAX_RESIDENTS)return null;
 const legacy=src.version===1,legacySocial=src.version<3,legacyInvitations=src.version<4,legacySchedule=src.version<5;
 const lots=legacy?defaultLots():src.lots;
 if(!Array.isArray(lots)||lots.length!==DOLLHOUSE_LOTS.length||lots.some((v,i)=>v?.id!==DOLLHOUSE_LOTS[i].id||!DOLLHOUSE_ROOFS.includes(v.roof)||!DOLLHOUSE_DECOR.includes(v.decor)))return null;
 const ids=new Set(),residents=[];
 for(const r of src.residents){
  if(!r||typeof r.id!=='string'||!/^dollhouse\.resident\.[1-9][0-9]*$/.test(r.id)||Number(r.id.split('.').at(-1))>=src.nextId||ids.has(r.id)||![r.name,r.appearance,r.outfit,r.stage,r.goal].every(short)||!Array.isArray(r.traits)||r.traits.length>3||!r.traits.every(short)||typeof r.autonomy!=='boolean'||(!legacySocial&&typeof r.socialOpen!=='boolean')||(!lotIds.has(r.location)&&r.location!==DOLLHOUSE_IDS.park)||(!legacy&&!lotIds.has(r.homeId))||!(src.version<10?LEGACY_NEEDS:src.version<11?HYGIENE_NEEDS:NEEDS).every(n=>bounded(r.needs?.[n],0,100)))return null;
  ids.add(r.id);residents.push({id:r.id,name:r.name,appearance:r.appearance,outfit:r.outfit,stage:r.stage,goal:r.goal,traits:[...r.traits],autonomy:r.autonomy,socialOpen:legacySocial?true:r.socialOpen,homeId:legacy?DOLLHOUSE_IDS.lot:r.homeId,location:r.location,needs:Object.fromEntries(NEEDS.map(n=>[n,(n==='hygiene'&&src.version<10||n==='bladder'&&src.version<11)?80:r.needs[n]]))});
 }
 // Stable owner-private skill records, one per extant resident. Previous
 // saves gain zero practice XP without changing their existing needs or history.
 const rawSkills=src.version<16?residents.map(r=>zeroSkills(r.id)):src.skills,skillIds=new Set(),skills=[];
 if(!Array.isArray(rawSkills)||rawSkills.length!==residents.length)return null;
 for(const r of rawSkills){if(!r||!ids.has(r.residentId)||skillIds.has(r.residentId)||!bounded(r.painting,0,DOLLHOUSE_PAINTING_SKILL.maxXP)||src.version>=17&&!bounded(r.reading,0,DOLLHOUSE_READING_SKILL.maxXP))return null;skillIds.add(r.residentId);skills.push({residentId:r.residentId,painting:r.painting,reading:src.version<17?0:r.reading})}
 skills.sort((a,b)=>residents.findIndex(r=>r.id===a.residentId)-residents.findIndex(r=>r.id===b.residentId));
 // Every current relationship belongs to exactly two extant miniature residents.
 const relationships=[],pairIds=new Set(),savedRelations=legacySocial?[]:src.relationships;
 if(!Array.isArray(savedRelations)||savedRelations.length>MAX_RELATIONSHIPS)return null;
 for(const rel of savedRelations){
  if(!rel||!ids.has(rel.first)||!ids.has(rel.second)||rel.first>=rel.second||rel.id!==relationshipId(rel.first,rel.second)||pairIds.has(rel.id)||!['familiarity','affinity','trust'].every(k=>bounded(rel[k],0,100))||!bounded(rel.encounters,1,1000000)||!bounded(rel.lastMinute,0,src.minute)||!Array.isArray(rel.memories)||rel.memories.length!==Math.min(MAX_MEMORIES,rel.encounters))return null;
  let previous=-1;const memories=[];
  for(const memory of rel.memories){
   if(!memory||!memoryKinds.has(memory.kind)||![rel.first,rel.second].includes(memory.initiator)||!knownPlace(memory.location)||memory.kind==='garden'&&memory.location!==DOLLHOUSE_IDS.park||memory.kind==='home-visit'&&!lotIds.has(memory.location)||!bounded(memory.minute,0,rel.lastMinute)||memory.minute<previous)return null;
   previous=memory.minute;memories.push({kind:memory.kind,initiator:memory.initiator,location:memory.location,minute:memory.minute});
  }
  if(memories.at(-1).minute!==rel.lastMinute)return null;
  pairIds.add(rel.id);relationships.push({id:rel.id,first:rel.first,second:rel.second,familiarity:rel.familiarity,affinity:rel.affinity,trust:rel.trust,encounters:rel.encounters,lastMinute:rel.lastMinute,memories});
 }
 const nextInvitationId=legacyInvitations?1:src.nextInvitationId,rawInvitations=legacyInvitations?[]:src.invitations;
 const invitations=[],invIds=new Set(),openPairs=new Set();
 if(!bounded(nextInvitationId,1,1000000)||!Array.isArray(rawInvitations)||rawInvitations.length>MAX_INVITATIONS)return null;
 for(const invitation of rawInvitations){
  if(!invitation||typeof invitation.id!=='string'||!/^dollhouse\.invitation\.[1-9][0-9]*$/.test(invitation.id)||Number(invitation.id.split('.').at(-1))>=nextInvitationId||invIds.has(invitation.id)||!ids.has(invitation.from)||!ids.has(invitation.to)||invitation.from===invitation.to||!invitationKinds.has(invitation.kind)||!invitationStatuses.has(invitation.status)||!knownPlace(invitation.destination)||invitation.kind==='garden'&&invitation.destination!==DOLLHOUSE_IDS.park||invitation.kind==='home-visit'&&!lotIds.has(invitation.destination)||!bounded(invitation.createdMinute,0,src.minute)||!bounded(invitation.updatedMinute,invitation.createdMinute,src.minute)||legacySchedule&&invitation.status==='pending'&&invitation.createdMinute!==invitation.updatedMinute)return null;
  // Existing unscheduled plans remain available on migration; never complete or
  // expire older saves on load because the player did not agree to a time.
  const scheduledMinute=legacySchedule?(openInvitation(invitation)?src.minute:invitation.updatedMinute):invitation.scheduledMinute;
  const expiresMinute=legacySchedule?invitationExpiry(scheduledMinute):invitation.expiresMinute;
  const proposedBy=legacySchedule?invitation.from:invitation.proposedBy,revision=legacySchedule?0:invitation.revision;
  if(!bounded(scheduledMinute,invitation.createdMinute,MAX_MINUTES)||expiresMinute!==invitationExpiry(scheduledMinute)||![invitation.from,invitation.to].includes(proposedBy)||!bounded(revision,0,1000)||revision===0&&proposedBy!==invitation.from||invitation.status==='pending'&&revision===0&&invitation.createdMinute!==invitation.updatedMinute||openInvitation(invitation)&&(src.minute>expiresMinute||scheduledMinute>src.minute+MAX_INVITATION_LOOKAHEAD)||invitation.status==='completed'&&!bounded(invitation.updatedMinute,scheduledMinute,expiresMinute)||invitation.status==='expired'&&(legacySchedule||invitation.updatedMinute<=expiresMinute))return null;
  const pair=relationshipId(invitation.from,invitation.to);
  if(openInvitation(invitation)){if(openPairs.has(pair))return null;openPairs.add(pair)}
  invIds.add(invitation.id);invitations.push({id:invitation.id,from:invitation.from,to:invitation.to,kind:invitation.kind,destination:invitation.destination,status:invitation.status,createdMinute:invitation.createdMinute,updatedMinute:invitation.updatedMinute,scheduledMinute,expiresMinute,proposedBy,revision});
 }
 // Crafted keepsakes have resident ownership, fixed designs and disjoint private scope.
 const pottery=[],potteryIds=new Set(),activeResidents=new Set(),displayLots=new Set();
 const ceramics=src.version<6?[]:src.pottery;
 if(!Array.isArray(ceramics)||ceramics.length>MAX_RESIDENTS*DOLLHOUSE_POTTERY.length)return null;
 for(const item of ceramics){
  const resident=residents.find(r=>r.id===item?.residentId);
  if(!resident||!DOLLHOUSE_POTTERY.includes(item.style)||item.id!==potteryId(item.residentId,item.style)||potteryIds.has(item.id)||!lotIds.has(item.lotId)||!bounded(item.startedMinute,0,src.minute)||item.readyMinute!==item.startedMinute+POTTERY_DURATION||item.readyMinute>MAX_MINUTES||!['making','kept'].includes(item.status)||typeof item.displayed!=='boolean')return null;
  if(item.status==='making'){
   if(item.displayed||activeResidents.has(item.residentId)||resident.homeId!==item.lotId||resident.location!==item.lotId||src.minute>=item.readyMinute)return null;
   activeResidents.add(item.residentId);
  }else if(src.minute<item.readyMinute)return null;
  if(item.displayed){if(resident.homeId!==item.lotId||displayLots.has(item.lotId))return null;displayLots.add(item.lotId)}
  potteryIds.add(item.id);pottery.push({id:item.id,residentId:item.residentId,style:item.style,lotId:item.lotId,startedMinute:item.startedMinute,readyMinute:item.readyMinute,status:item.status,displayed:item.displayed});
 }
 // Exactly one functional flower box per installed furnishing; clock-only decay.
 const flowerLots=lots.filter(v=>v.decor==='Flower boxes'),flowerCare=[],flowerIds=new Set();
 const savedFlowers=src.version<7?flowerLots.map(v=>newFlowerCare(v.id,src.minute)):src.flowerCare;
 if(!Array.isArray(savedFlowers)||savedFlowers.length!==flowerLots.length)return null;
 for(const care of savedFlowers){
  if(!care||!flowerLots.some(v=>v.id===care.lotId)||care.id!==flowerId(care.lotId)||flowerIds.has(care.id)||!bounded(care.lastWateredMinute,0,src.minute))return null;
  let task=null;
  if(care.task!==null){
   const t=care.task,r=residents.find(r=>r.id===t?.residentId);
   if(!r||activeResidents.has(r.id)||r.location!==care.lotId||r.homeId!==care.lotId||!bounded(t.startedMinute,care.lastWateredMinute+FLOWER_CARE_INTERVAL,src.minute)||t.readyMinute!==t.startedMinute+FLOWER_CARE_DURATION||t.readyMinute>MAX_MINUTES||src.minute>=t.readyMinute)return null;
   activeResidents.add(r.id);task={residentId:r.id,startedMinute:t.startedMinute,readyMinute:t.readyMinute};
  }
  flowerIds.add(care.id);flowerCare.push({id:care.id,lotId:care.lotId,lastWateredMinute:care.lastWateredMinute,task});
 }
 const careers=[],careerIds=new Set(),activeJobs=new Set(),completedDays=new Set(),savedCareers=src.version<8?[]:src.careers;
 if(!Array.isArray(savedCareers)||savedCareers.length>MAX_RESIDENTS*jobIds.size)return null;
 for(const record of savedCareers){
  const r=residents.find(v=>v.id===record?.residentId);
  if(!r||!jobIds.has(record.job)||record.id!==careerId(r.id,record.job)||careerIds.has(record.id)||!bounded(record.shifts,0,Math.floor(MAX_MINUTES/1440)+1)||!(record.shifts===0?record.lastCompletedMinute===null:bounded(record.lastCompletedMinute,SHIFT_DURATION,src.minute)&&record.shifts<=dayOf(record.lastCompletedMinute)+1&&workHours(record.lastCompletedMinute-SHIFT_DURATION)))return null;
  if(record.lastCompletedMinute!==null){
   const key=r.id+':'+dayOf(record.lastCompletedMinute);
   if(completedDays.has(key))return null;completedDays.add(key);
  }
  let shift=null;
  if(record.shift!==null){
   const q=record.shift;
   if(!q||activeResidents.has(r.id)||activeJobs.has(record.job)||r.location!==DOLLHOUSE_IDS.park||!bounded(q.startedMinute,0,src.minute)||!workHours(q.startedMinute)||q.readyMinute!==q.startedMinute+SHIFT_DURATION||src.minute>=q.readyMinute||q.pay!==dollhouseCareerPay(record.shifts))return null;
   activeResidents.add(r.id);activeJobs.add(record.job);shift={startedMinute:q.startedMinute,readyMinute:q.readyMinute,pay:q.pay};
  }
  careerIds.add(record.id);careers.push({id:record.id,residentId:r.id,job:record.job,shifts:record.shifts,lastCompletedMinute:record.lastCompletedMinute,shift});
 }
 if(careers.some(v=>v.shift&&completedDays.has(v.residentId+':'+dayOf(v.shift.startedMinute))))return null;
 const pantries=[],savedPantries=src.version<9?defaultPantries():src.pantries;
 if(!Array.isArray(savedPantries)||savedPantries.length!==DOLLHOUSE_LOTS.length)return null;
 for(const [i,pantry] of savedPantries.entries()){
  const lotId=DOLLHOUSE_LOTS[i].id;
  if(!pantry||pantry.id!==pantryId(lotId)||pantry.lotId!==lotId||!bounded(pantry.portions,0,PANTRY_CAP)||!bounded(pantry.meals,0,Math.floor(MAX_MINUTES/MEAL_DURATION))||!(pantry.meals===0?pantry.lastServedMinute===null:bounded(pantry.lastServedMinute,MEAL_DURATION,src.minute)&&pantry.meals<=Math.floor(pantry.lastServedMinute/MEAL_DURATION)))return null;
  let task=null;
  if(pantry.task!==null){
   const q=pantry.task,r=residents.find(v=>v.id===q?.residentId);
   if(!r||activeResidents.has(r.id)||r.homeId!==lotId||r.location!==lotId||pantry.portions<1||!bounded(q.startedMinute,pantry.lastServedMinute??0,src.minute)||q.readyMinute!==q.startedMinute+MEAL_DURATION||q.readyMinute>MAX_MINUTES||src.minute>=q.readyMinute)return null;
   activeResidents.add(r.id);task={residentId:r.id,startedMinute:q.startedMinute,readyMinute:q.readyMinute};
  }
  pantries.push({id:pantry.id,lotId,portions:pantry.portions,meals:pantry.meals,lastServedMinute:pantry.lastServedMinute,task});
 }
 // A migrated household starts with its historical dishes already clean.
 const rawCleaning=src.version<18?pantries.map(p=>({lotId:p.lotId,washed:p.meals})):src.cleaning;
 if(!Array.isArray(rawCleaning)||rawCleaning.length!==pantries.length)return null;
 const cleaning=[];
 for(const [i,c] of rawCleaning.entries()){const p=pantries[i];if(!c||c.lotId!==p.lotId||!bounded(c.washed,0,p.meals))return null;cleaning.push({lotId:c.lotId,washed:c.washed})}
 // A private resident laundry record is never projected to the shared park.
 const rawLaundry=src.version<19?residents.map(r=>newLaundry(r.id)):src.laundry;
 const laundry=[],laundryIds=new Set();
 if(!Array.isArray(rawLaundry)||rawLaundry.length!==residents.length)return null;
 for(const l of rawLaundry){
  if(!l||!ids.has(l.residentId)||laundryIds.has(l.residentId)||!bounded(l.washed,0,dayOf(src.minute)+1)||l.washed===0&&l.lastWashedDay!==null||l.washed>0&&(!bounded(l.lastWashedDay,0,dayOf(src.minute))||l.washed>l.lastWashedDay+1))return null;
  laundryIds.add(l.residentId);laundry.push({residentId:l.residentId,washed:l.washed,lastWashedDay:l.lastWashedDay});
 }
 laundry.sort((a,b)=>residents.findIndex(r=>r.id===a.residentId)-residents.findIndex(r=>r.id===b.residentId));
 const worldAutonomy=src.version<15?false:src.worldAutonomy;if(typeof worldAutonomy!=='boolean')return null;
 const build=src.version<12?defaultDollhouseBuild():readDollhouseBuild(src.version===12?{...src.build,lamp:defaultLamp(),easel:defaultEasel()}:src.version===13?{...src.build,easel:defaultEasel()}:src.build);if(!build)return null;
 return {version:DOLLHOUSE_VERSION,worldId:DOLLHOUSE_IDS.world,owner:ownerRef(ownerId),minute:src.minute,mode:src.mode,worldAutonomy,nextId:src.nextId,nextInvitationId,credits:src.credits,lots:lots.map(v=>({...v})),residents,skills,relationships,invitations,pottery,flowerCare,careers,pantries,cleaning,laundry,build};
}
function assertState(state){const valid=readDollhouse(state,state?.owner?.id);if(!valid)throw new TypeError('Invalid or unsupported dollhouse state');return valid}
export function createResident(state,profile){
 const s=assertState(state);
 if(s.residents.length>=MAX_RESIDENTS||s.nextId>=1000000)return null;
 const r={id:'dollhouse.resident.'+s.nextId++,name:profile?.name,appearance:profile?.appearance,outfit:profile?.outfit,stage:profile?.stage,goal:profile?.goal,traits:profile?.traits||[],autonomy:true,socialOpen:true,homeId:DOLLHOUSE_IDS.lot,location:DOLLHOUSE_IDS.lot,needs:{energy:80,hunger:80,social:80,fun:80,hygiene:80,bladder:80}};
 s.residents.push(r);s.skills.push(zeroSkills(r.id));s.laundry.push(newLaundry(r.id));return readDollhouse(s,s.owner.id);
}
export function moveResident(state,id,lotId){
 const s=assertState(state),r=s.residents.find(r=>r.id===id);
 if(!r||!lotIds.has(lotId))return null;
 interruptPottery(s,r.id);interruptFlowerCare(s,r.id);interruptCareer(s,r.id);interruptMeal(s,r.id);for(const item of s.pottery)if(item.residentId===r.id)item.displayed=false;
 r.homeId=lotId;r.location=lotId;return s;
}
export function furnishDollhouseLot(state,lotId,{roof,decor}={}){
 const s=assertState(state),lot=s.lots.find(v=>v.id===lotId);
 if(!lot||roof!==undefined&&!DOLLHOUSE_ROOFS.includes(roof)||decor!==undefined&&!DOLLHOUSE_DECOR.includes(decor))return null;
 // A curated exterior slot, never overlays route/entry anchors. Reusing an
 // existing choice or removing a furnishing is free; new furnishings cost 5.
 const cost=decor!==undefined&&decor!=='None'&&decor!==lot.decor?5:0;
 if(s.credits<cost)return null;s.credits-=cost;
 if(roof!==undefined)lot.roof=roof;if(decor!==undefined&&decor!==lot.decor){
  s.flowerCare=s.flowerCare.filter(c=>c.lotId!==lotId);
  if(decor==='Flower boxes')s.flowerCare.push(newFlowerCare(lotId,s.minute));
  lot.decor=decor;
 }return s;
}
export function setDollhouseMode(state,mode){const s=assertState(state);if(!MODES.has(mode))return null;s.mode=mode;return s}
export function setDollhouseWorldAutonomy(state,enabled){const s=assertState(state);if(typeof enabled!=='boolean')return null;s.worldAutonomy=enabled;return s}
export function setResidentAutonomy(state,id,autonomy){const s=assertState(state),r=s.residents.find(r=>r.id===id);if(!r||typeof autonomy!=='boolean')return null;r.autonomy=autonomy;return s}
/** A reversible, resident-specific boundary on ordinary social encounters. */
export function setResidentSocialOpen(state,id,open){const s=assertState(state),r=s.residents.find(r=>r.id===id);if(!r||typeof open!=='boolean')return null;r.socialOpen=open;return s}
export function describeDollhouseRelationship(rel){
 if(!rel)return 'Not yet acquainted';
 if(rel.affinity>=65&&rel.trust>=35)return 'Close friends';
 if(rel.affinity>=30&&rel.trust>=15)return 'Friends';
 return 'Acquaintances';
}
function recordSocialEncounter(s,r,other,kind,{automatic=false,invited=false}={}){
 if(!r||!other||r===other||!r.socialOpen||!other.socialOpen||r.location!==other.location||!(socialActions.has(kind)||invited&&kind==='home-visit')||kind==='garden'&&r.location!==DOLLHOUSE_IDS.park||kind==='home-visit'&&!lotIds.has(r.location))return false;
 const id=relationshipId(r.id,other.id),existing=s.relationships.find(v=>v.id===id);
 if(automatic&&existing?.lastMinute===s.minute)return false;
 const [first,second]=[r.id,other.id].sort(),rel=existing||{id,first,second,familiarity:0,affinity:0,trust:0,encounters:0,lastMinute:s.minute,memories:[]};
 const gain=kind==='chat'?{affinity:7,trust:4}:kind==='encourage'?{affinity:6,trust:7}:kind==='home-visit'?{affinity:10,trust:8}:{affinity:10,trust:5};
 const bound=value=>Math.min(100,value);
 rel.familiarity=bound(rel.familiarity+10);rel.affinity=bound(rel.affinity+gain.affinity);rel.trust=bound(rel.trust+gain.trust);
 rel.encounters=Math.min(1000000,rel.encounters+1);rel.lastMinute=s.minute;rel.memories.push({kind,initiator:r.id,location:r.location,minute:s.minute});rel.memories=rel.memories.slice(-MAX_MEMORIES);
 // Keep the most recent pair last so same-minute physical poses reflect the latest encounter.
 if(existing)s.relationships.splice(s.relationships.indexOf(existing),1);s.relationships.push(rel);
 updateNeeds(r,{social:20,fun:kind==='garden'?10:0});updateNeeds(other,{social:15,fun:kind==='garden'?10:0});
 return true;
}
export function directSocialEncounter(state,id,otherId,kind){
 const s=assertState(state),r=s.residents.find(v=>v.id===id),other=s.residents.find(v=>v.id===otherId);
 if(!recordSocialEncounter(s,r,other,kind))return null;
 return s;
}
/** Plan a private social event without moving either resident or earning anything. */
export function inviteResident(state,fromId,toId,kind,scheduledMinute=state.minute){
 const s=assertState(state),from=s.residents.find(r=>r.id===fromId),to=s.residents.find(r=>r.id===toId);
 if(!bounded(scheduledMinute,s.minute,Math.min(MAX_MINUTES,s.minute+MAX_INVITATION_LOOKAHEAD))||!from||!to||from===to||!from.socialOpen||!to.socialOpen||!invitationKinds.has(kind)||s.nextInvitationId>=1000000||s.invitations.some(v=>openInvitation(v)&&relationshipId(v.from,v.to)===relationshipId(fromId,toId)))return null;
 if(s.invitations.length>=MAX_INVITATIONS){
  // Preserve every outstanding plan. Discard only the oldest resolved history if necessary.
  const index=s.invitations.findIndex(v=>!openInvitation(v));if(index<0)return null;s.invitations.splice(index,1);
 }
 s.invitations.push({id:'dollhouse.invitation.'+s.nextInvitationId++,from:fromId,to:toId,kind,destination:kind==='garden'?DOLLHOUSE_IDS.park:from.homeId,status:'pending',createdMinute:s.minute,updatedMinute:s.minute,scheduledMinute,expiresMinute:invitationExpiry(scheduledMinute),proposedBy:fromId,revision:0});return s;
}
function invitationReady(s,v){
 const from=s.residents.find(r=>r.id===v.from),to=s.residents.find(r=>r.id===v.to);
 return !!(from?.socialOpen&&to?.socialOpen&&(v.kind==='garden'||from.homeId===v.destination));
}
function invitationConflicts(s,v){
 // An accepted plan reserves the participants' visit window, not shared park seats.
 // Legacy accepted plans are preserved, but newly accepted plans cannot overlap.
 return s.invitations.some(q=>q.id!==v.id&&q.status==='accepted'&&[q.from,q.to].some(id=>id===v.from||id===v.to)&&v.scheduledMinute<=q.expiresMinute&&q.scheduledMinute<=v.expiresMinute&&s.minute<=q.expiresMinute);
}
function invitationMayBeAccepted(s,v){return v.status==='pending'&&s.minute<=v.expiresMinute&&invitationReady(s,v)&&!invitationConflicts(s,v)}
export function canAcceptInvitation(state,id,residentId){
 const s=assertState(state),v=s.invitations.find(x=>x.id===id);
 return !!(v&&invitedResponder(v)===residentId&&invitationMayBeAccepted(s,v));
}
export function respondToInvitation(state,id,responderId,decision,expectedRevision=0){
 const s=assertState(state),v=s.invitations.find(x=>x.id===id);
 if(!v||v.revision!==expectedRevision||v.status!=='pending'||invitedResponder(v)!==responderId||!['accept','decline'].includes(decision)||s.minute>v.expiresMinute||decision==='accept'&&!invitationMayBeAccepted(s,v))return null;
 v.status=decision==='accept'?'accepted':'declined';v.updatedMinute=s.minute;return s;
}
/** A change of time withdraws prior consent; the other participant must answer
 * the new proposal. No movement, reward, or contact with real people occurs. */
export function rescheduleInvitation(state,id,residentId,scheduledMinute,expectedRevision=0){
 const s=assertState(state),v=s.invitations.find(x=>x.id===id);
 if(!v||v.revision!==expectedRevision||!openInvitation(v)||![v.from,v.to].includes(residentId)||!invitationReady(s,v)||!bounded(scheduledMinute,s.minute,Math.min(MAX_MINUTES,s.minute+MAX_INVITATION_LOOKAHEAD))||scheduledMinute===v.scheduledMinute||v.revision>=1000)return null;
 v.scheduledMinute=scheduledMinute;v.expiresMinute=invitationExpiry(scheduledMinute);v.proposedBy=residentId;v.revision++;v.status='pending';v.updatedMinute=s.minute;return s;
}
export function cancelInvitation(state,id,residentId,expectedRevision=0){
 const s=assertState(state),v=s.invitations.find(x=>x.id===id);
 if(!v||v.revision!==expectedRevision||!openInvitation(v)||![v.from,v.to].includes(residentId))return null;
 v.status='cancelled';v.updatedMinute=s.minute;return s;
}
function invitationMayBegin(s,v){return v.status==='accepted'&&s.minute>=v.scheduledMinute&&s.minute<=v.expiresMinute&&invitationReady(s,v)}
export function canBeginInvitation(state,id){
 const s=assertState(state),v=s.invitations.find(x=>x.id===id);
 return !!(v&&invitationMayBegin(s,v));
}
/** Both residents knowingly agreed to the exact place; transition together once.
 * The tabletop updates their visible location. No autonomous acceptance or forced travel. */
export function beginInvitation(state,id,residentId,expectedRevision=0){
 const s=assertState(state),v=s.invitations.find(x=>x.id===id);
 if(!v||v.revision!==expectedRevision||![v.from,v.to].includes(residentId)||!invitationMayBegin(s,v))return null;
 const from=s.residents.find(r=>r.id===v.from),to=s.residents.find(r=>r.id===v.to);
 if(from.location!==v.destination){interruptPottery(s,from.id);interruptFlowerCare(s,from.id);interruptCareer(s,from.id);interruptMeal(s,from.id)}if(to.location!==v.destination){interruptPottery(s,to.id);interruptFlowerCare(s,to.id);interruptCareer(s,to.id);interruptMeal(s,to.id)}
 from.location=v.destination;to.location=v.destination;
 if(!recordSocialEncounter(s,from,to,v.kind,{invited:true}))return null;
 v.status='completed';v.updatedMinute=s.minute;return s;
}
/** A bounded resident-owned craft. The material cost is miniature-only; no sale,
 * reward claim, transfer, on-load advancement or park wallet bridge exists. */
export function startDollhousePottery(state,residentId,style){
 const s=assertState(state),r=s.residents.find(x=>x.id===residentId);
 if(!r||!DOLLHOUSE_POTTERY.includes(style)||s.credits<POTTERY_COST||r.needs.energy<35||r.needs.hunger<35||s.minute+POTTERY_DURATION>MAX_MINUTES||s.pottery.some(i=>i.residentId===residentId&&(i.status==='making'||i.style===style)))return null;
 interruptFlowerCare(s,r.id);interruptCareer(s,r.id);interruptMeal(s,r.id);s.credits-=POTTERY_COST;r.location=r.homeId;
 s.pottery.push({id:potteryId(residentId,style),residentId,style,lotId:r.homeId,startedMinute:s.minute,readyMinute:s.minute+POTTERY_DURATION,status:'making',displayed:false});return s;
}
function interruptPottery(s,id){
 const index=s.pottery.findIndex(i=>i.residentId===id&&i.status==='making');
 if(index<0)return false;
 s.pottery.splice(index,1);s.credits=Math.min(1000000,s.credits+POTTERY_COST);return true;
}
export function cancelDollhousePottery(state,residentId,itemId){
 const s=assertState(state);
 if(!s.pottery.some(i=>i.id===itemId&&i.residentId===residentId&&i.status==='making'))return null;
 interruptPottery(s,residentId);return s;
}
export function displayDollhousePottery(state,residentId,itemId,displayed){
 const s=assertState(state),r=s.residents.find(x=>x.id===residentId),item=s.pottery.find(i=>i.id===itemId&&i.residentId===residentId&&i.status==='kept');
 if(!r||!item||typeof displayed!=='boolean')return null;
 if(displayed){for(const i of s.pottery)if(i.displayed&&i.lotId===r.homeId)i.displayed=false;item.lotId=r.homeId;}
 item.displayed=displayed;return s;
}
/** A resident may tend their own household's installed flower boxes. No park
 * reward, money, penalty for neglect or offscreen work. One person at a time. */
export function startDollhouseFlowerCare(state,residentId,lotId){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId),care=s.flowerCare.find(v=>v.lotId===lotId);
 if(!r||!care||care.task||r.homeId!==lotId||r.needs.energy<35||r.needs.hunger<35||s.minute-care.lastWateredMinute<FLOWER_CARE_INTERVAL||s.minute+FLOWER_CARE_DURATION>MAX_MINUTES||s.pottery.some(v=>v.residentId===residentId&&v.status==='making'))return null;
 interruptCareer(s,residentId);interruptMeal(s,residentId);r.location=lotId;care.task={residentId,startedMinute:s.minute,readyMinute:s.minute+FLOWER_CARE_DURATION};return s;
}
function interruptFlowerCare(s,id){
 const care=s.flowerCare.find(v=>v.task?.residentId===id);
 if(!care)return false;care.task=null;return true;
}
export function cancelDollhouseFlowerCare(state,residentId,lotId){
 const s=assertState(state),care=s.flowerCare.find(v=>v.lotId===lotId&&v.task?.residentId===residentId);
 if(!care)return null;care.task=null;return s;
}
function eligibleCareer(s,r,job){
 return !!(r&&jobIds.has(job)&&workHours(s.minute)&&r.needs.energy>=40&&r.needs.hunger>=40&&!s.pottery.some(v=>v.residentId===r.id&&v.status==='making')&&!s.flowerCare.some(v=>v.task?.residentId===r.id)&&!s.pantries.some(v=>v.task?.residentId===r.id)&&!s.careers.some(v=>v.shift&&(v.residentId===r.id||v.job===job)||v.residentId===r.id&&v.lastCompletedMinute!==null&&dayOf(v.lastCompletedMinute)===dayOf(s.minute)));
}
export function canStartDollhouseCareer(state,residentId,job){
 const s=assertState(state);return eligibleCareer(s,s.residents.find(v=>v.id===residentId),job);
}
export function startDollhouseCareer(state,residentId,job){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 if(!eligibleCareer(s,r,job))return null;
 let record=s.careers.find(v=>v.id===careerId(residentId,job));
 if(!record){record={id:careerId(residentId,job),residentId,job,shifts:0,lastCompletedMinute:null,shift:null};s.careers.push(record)}
 r.location=DOLLHOUSE_IDS.park;record.shift={startedMinute:s.minute,readyMinute:s.minute+SHIFT_DURATION,pay:dollhouseCareerPay(record.shifts)};return s;
}
/** A physically completed Gardener shift uses the existing once-per-day,
 * capacity, needs, work-hours and promotion contract. The full private hour
 * and wages commit together only after the actual action is complete. */
export function canWorkDollhouseGarden(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 return !!(r&&r.location===expectedFrom&&eligibleCareer(s,r,'gardener'));
}
export function workDollhouseGarden(state,residentId,expectedFrom){
 const s=assertState(state);if(!canWorkDollhouseGarden(s,residentId,expectedFrom))return null;
 const id=careerId(residentId,'gardener'),prior=s.careers.find(v=>v.id===id)?.shifts||0,started=startDollhouseCareer(s,residentId,'gardener');
 const finished=stepDollhouse({...started,mode:'calendar-step',worldAutonomy:true},{minutes:SHIFT_DURATION,source:'player'});
 const record=finished?.careers.find(v=>v.id===id);if(!record||record.shift||record.shifts!==prior+1||record.lastCompletedMinute!==s.minute+SHIFT_DURATION)return null;
 finished.mode=s.mode;finished.worldAutonomy=s.worldAutonomy;return finished;
}
export function describeDollhouseGardener(state,residentId){
 const record=state?.careers?.find(r=>r.residentId===residentId&&r.job==='gardener');if(!record)return null;
 return {shifts:record.shifts,rank:dollhouseCareerRank(record.shifts),credits:state.credits};
}
function interruptCareer(s,id){
 const record=s.careers.find(v=>v.residentId===id&&v.shift);
 if(!record)return false;record.shift=null;return true;
}
export function cancelDollhouseCareer(state,residentId,job){
 const s=assertState(state),record=s.careers.find(v=>v.residentId===residentId&&v.job===job&&v.shift);
 if(!record)return null;record.shift=null;return s;
}
/** Optional household pantry. Basic food remains free; no foreclosure, penalty,
 * visitor wallet or real purchase. Only residents of the lot can prepare meals. */
export function buyDollhouseGroceries(state,lotId){
 const s=assertState(state),pantry=s.pantries.find(v=>v.lotId===lotId);
 if(!pantry||!s.residents.some(r=>r.homeId===lotId)||s.credits<GROCERY_COST||pantry.portions+GROCERY_PORTIONS>PANTRY_CAP)return null;
 s.credits-=GROCERY_COST;pantry.portions+=GROCERY_PORTIONS;return s;
}
export function canStartDollhouseMeal(state,residentId,lotId){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId),p=s.pantries.find(v=>v.lotId===lotId);
 return !!(r&&p&&p.portions>0&&!p.task&&r.homeId===lotId&&r.needs.energy>=30&&r.needs.hunger<=85&&s.minute+MEAL_DURATION<=MAX_MINUTES&&!s.pottery.some(v=>v.residentId===r.id&&v.status==='making')&&!s.flowerCare.some(v=>v.task?.residentId===r.id)&&!s.careers.some(v=>v.residentId===r.id&&v.shift));
}
export function startDollhouseMeal(state,residentId,lotId){
 const s=assertState(state);if(!canStartDollhouseMeal(s,residentId,lotId))return null;
 const r=s.residents.find(v=>v.id===residentId),p=s.pantries.find(v=>v.lotId===lotId);
 r.location=lotId;p.task={residentId,startedMinute:s.minute,readyMinute:s.minute+MEAL_DURATION};return s;
}
/** World-first pantry meal. Commit the existing reservation + full 30-minute
 * preparation only once the physical action completes. Keep the selected clock
 * mode and free-will preference; no unrelated instant autonomous need jumps.
 * Normal private time decay and existing household tasks still progress. */
export function canPrepareDollhouseMealAtTable(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 return !!(r&&r.location===expectedFrom&&canStartDollhouseMeal(s,residentId,DOLLHOUSE_IDS.lot));
}
export function prepareDollhouseMealAtTable(state,residentId,expectedFrom){
 const s=assertState(state);if(!canPrepareDollhouseMealAtTable(s,residentId,expectedFrom))return null;
 const prior=s.pantries.find(v=>v.lotId===DOLLHOUSE_IDS.lot),started=startDollhouseMeal(s,residentId,DOLLHOUSE_IDS.lot);
 const finished=stepDollhouse({...started,mode:'calendar-step',worldAutonomy:true},{minutes:MEAL_DURATION,source:'player'});
 const p=finished?.pantries.find(v=>v.lotId===DOLLHOUSE_IDS.lot);
 if(!p||p.task||p.portions!==prior.portions-1||p.meals!==prior.meals+1)return null;
 finished.mode=s.mode;finished.worldAutonomy=s.worldAutonomy;return finished;
}
/** Dishes accrue only from completed pantry meals. The physical chore removes
 * one dish, no payment, no resource duplication and no basic-need reward. */
export function describeDollhouseDishes(state,lotId=DOLLHOUSE_IDS.lot){
 const p=state?.pantries?.find(v=>v.lotId===lotId),c=state?.cleaning?.find(v=>v.lotId===lotId);
 return p&&c?{dirty:p.meals-c.washed,washed:c.washed}:null;
}
export function canWashDollhouseDishes(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 return !!(r&&r.location===expectedFrom&&r.homeId===DOLLHOUSE_IDS.lot&&r.needs.energy>=20&&s.minute+15<=MAX_MINUTES&&describeDollhouseDishes(s).dirty>0&&!s.pottery.some(v=>v.residentId===r.id&&v.status==='making')&&!s.flowerCare.some(v=>v.task?.residentId===r.id)&&!s.careers.some(v=>v.residentId===r.id&&v.shift)&&!s.pantries.some(v=>v.task?.residentId===r.id));
}
export function washDollhouseDishes(state,residentId,expectedFrom){
 const s=assertState(state);if(!canWashDollhouseDishes(s,residentId,expectedFrom))return null;
 s.residents.find(v=>v.id===residentId).location=DOLLHOUSE_IDS.lot;
 const next=stepDollhouse({...s,mode:'calendar-step',worldAutonomy:true},{minutes:15,source:'player'});
 if(!next)return null;
 next.cleaning.find(v=>v.lotId===DOLLHOUSE_IDS.lot).washed++;
 next.mode=s.mode;next.worldAutonomy=s.worldAutonomy;return next;
}
/** One washing load per miniature resident per day. No credit or instant needs
 * award; a validated full physical action advances ordinary private time. */
export function describeDollhouseLaundry(state,residentId){
 const l=state?.laundry?.find(v=>v.residentId===residentId);
 return l?{dirty:l.lastWashedDay!==dayOf(state.minute),washed:l.washed,lastWashedDay:l.lastWashedDay}:null;
}
export function canWashDollhouseLaundry(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 return !!(r&&r.location===expectedFrom&&r.homeId===DOLLHOUSE_IDS.lot&&r.needs.energy>=20&&s.minute+LAUNDRY_DURATION<=MAX_MINUTES&&describeDollhouseLaundry(s,residentId)?.dirty&&!s.pottery.some(v=>v.residentId===r.id&&v.status==='making')&&!s.flowerCare.some(v=>v.task?.residentId===r.id)&&!s.careers.some(v=>v.residentId===r.id&&v.shift)&&!s.pantries.some(v=>v.task?.residentId===r.id));
}
export function washDollhouseLaundry(state,residentId,expectedFrom){
 const s=assertState(state);if(!canWashDollhouseLaundry(s,residentId,expectedFrom))return null;
 s.residents.find(v=>v.id===residentId).location=DOLLHOUSE_IDS.lot;
 const next=stepDollhouse({...s,mode:'calendar-step',worldAutonomy:true},{minutes:LAUNDRY_DURATION,source:'player'});
 if(!next)return null;
 const l=next.laundry.find(v=>v.residentId===residentId);
 l.washed++;l.lastWashedDay=dayOf(next.minute);
 next.mode=s.mode;next.worldAutonomy=s.worldAutonomy;return readDollhouse(next,s.owner.id);
}
function interruptMeal(s,id){
 const p=s.pantries.find(v=>v.task?.residentId===id);
 if(!p)return false;p.task=null;return true;
}
export function cancelDollhouseMeal(state,residentId,lotId){
 const s=assertState(state),p=s.pantries.find(v=>v.lotId===lotId&&v.task?.residentId===residentId);
 if(!p)return null;p.task=null;return s;
}
function updateNeeds(r,changes){for(const n of NEEDS)r.needs[n]=Math.max(0,Math.min(100,r.needs[n]+(changes[n]||0)))}
function action(s,r,kind,automatic=false){
 if(kind!=='socialize'){interruptPottery(s,r.id);interruptFlowerCare(s,r.id);interruptCareer(s,r.id);interruptMeal(s,r.id)}
 if(kind==='rest'){r.location=r.homeId;updateNeeds(r,{energy:25})}
 else if(kind==='eat'){r.location=r.homeId;updateNeeds(r,{hunger:25})}
 else if(kind==='wash'){r.location=r.homeId;updateNeeds(r,{hygiene:35})}
 else if(kind==='toilet'){r.location=r.homeId;updateNeeds(r,{bladder:45})}
 else if(kind==='visit'){r.location=DOLLHOUSE_IDS.park;updateNeeds(r,{fun:20,energy:-5})}
 else if(kind==='work'){if(s.careers.some(v=>v.residentId===r.id))return false;r.location=DOLLHOUSE_IDS.park;updateNeeds(r,{energy:-10,hunger:-5});s.credits=Math.min(1000000,s.credits+5)}
 else if(kind==='socialize'){
  // An automatic encounter is only with someone nearby who welcomes company.
  const others=s.residents.filter(other=>other.id!==r.id&&other.location===r.location&&other.socialOpen).sort((a,b)=>a.needs.social-b.needs.social||a.id.localeCompare(b.id));
  return others.some(other=>recordSocialEncounter(s,r,other,automatic&&r.location===DOLLHOUSE_IDS.park?'garden':'chat',{automatic}));
 }
 return true;
}
/** Commit only a completed physical route, never a preview or a reward.
 * In-progress household tasks cannot be abandoned by the navigation adapter. */
export function arriveDollhouseResident(state,residentId,from,to){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 if(!r||r.location!==from||!knownPlace(to)||from===to||s.pottery.some(v=>v.residentId===residentId&&v.status==='making')||s.flowerCare.some(v=>v.task?.residentId===residentId)||s.careers.some(v=>v.residentId===residentId&&v.shift)||s.pantries.some(v=>v.task?.residentId===residentId))return null;
 r.location=to;return s;
}
/** Physical Willow Cottage bed completion adapter. The visual runtime calls
 * this only after arrival and timed rest; no mutation is permitted in advance.
 * The guard also protects existing task reservations and other households. */
export function restAtDollhouseBed(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 if(!r||r.homeId!==DOLLHOUSE_IDS.lot||r.location!==expectedFrom||r.needs.energy>=100||s.pottery.some(v=>v.residentId===residentId&&v.status==='making')||s.flowerCare.some(v=>v.task?.residentId===residentId)||s.careers.some(v=>v.residentId===residentId&&v.shift)||s.pantries.some(v=>v.task?.residentId===residentId))return null;
 return directResident(s,residentId,'rest');
}
/** Physical reading chair completion. Uses existing bounded energy and fun
 * needs, private household scope and task reservations; no currency or time
 * effects. Reading practice gains bounded XP only after the actual sit/read. */
export function readAtDollhouseChair(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId),skill=s.skills.find(v=>v.residentId===residentId);
 if(!r||r.homeId!==DOLLHOUSE_IDS.lot||r.location!==expectedFrom||!skill||r.needs.fun>=100&&skill.reading>=DOLLHOUSE_READING_SKILL.maxXP||s.pottery.some(v=>v.residentId===residentId&&v.status==='making')||s.flowerCare.some(v=>v.task?.residentId===residentId)||s.careers.some(v=>v.residentId===residentId&&v.shift)||s.pantries.some(v=>v.task?.residentId===residentId))return null;
 r.location=r.homeId;updateNeeds(r,{fun:18,energy:5});skill.reading=Math.min(DOLLHOUSE_READING_SKILL.maxXP,skill.reading+DOLLHOUSE_READING_SKILL.gain);return s;
}
/** Actual Willow basin completion, guarded by private household ownership,
 * current source and task reservations. Hygiene is restorative, never a penalty. */
export function washAtDollhouseSink(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 if(!r||r.homeId!==DOLLHOUSE_IDS.lot||r.location!==expectedFrom||r.needs.hygiene>=100||s.pottery.some(v=>v.residentId===residentId&&v.status==='making')||s.flowerCare.some(v=>v.task?.residentId===residentId)||s.careers.some(v=>v.residentId===residentId&&v.shift)||s.pantries.some(v=>v.task?.residentId===residentId))return null;
 return directResident(s,residentId,'wash');
}
/** Physical private toilet completion. The need is comfort (higher is better).
 * No accidents, punishments, bodily detail, park reward or public inventory. */
export function useDollhouseToilet(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 if(!r||r.homeId!==DOLLHOUSE_IDS.lot||r.location!==expectedFrom||r.needs.bladder>=100||s.pottery.some(v=>v.residentId===residentId&&v.status==='making')||s.flowerCare.some(v=>v.task?.residentId===residentId)||s.careers.some(v=>v.residentId===residentId&&v.shift)||s.pantries.some(v=>v.task?.residentId===residentId))return null;
 return directResident(s,residentId,'toilet');
}
/** Physical fridge basic snack: reuse the free basic food action, separate
 * from purchased pantry portions and timed meal preparation. */
export function eatAtDollhouseFridge(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId);
 if(!r||r.homeId!==DOLLHOUSE_IDS.lot||r.location!==expectedFrom||r.needs.hunger>=100||s.pottery.some(v=>v.residentId===residentId&&v.status==='making')||s.flowerCare.some(v=>v.task?.residentId===residentId)||s.careers.some(v=>v.residentId===residentId&&v.shift)||s.pantries.some(v=>v.task?.residentId===residentId))return null;
 return directResident(s,residentId,'eat');
}
/** Commit only a validated authored placement; the scene controller prevents
 * build edits while an object action is queued or being performed. */
export function setDollhouseChairPlacement(state,placement){
 const s=assertState(state),build=placeDollhouseChair(s.build,placement);if(!build)return null;s.build=build;return s;
}
export function undoDollhouseChairPlacement(state){
 const s=assertState(state),build=undoDollhouseChair(s.build);if(!build)return null;s.build=build;return s;
}
/** Purchase the unique room lamp once from miniature credits, or move an
 * already-owned lamp for free. The original chair record/undo is independent. */
export function setDollhouseLampPlacement(state,placement){
 const s=assertState(state),first=!s.build.lamp.placement,build=placeDollhouseLamp(s.build,placement);
 if(!build||first&&s.credits<MINI_LAMP_COST)return null;
 if(first)s.credits-=MINI_LAMP_COST;s.build=build;return s;
}
export function undoDollhouseLampPlacement(state){
 const s=assertState(state),build=undoDollhouseLamp(s.build);if(!build)return null;s.build=build;return s;
}
export function toggleDollhouseLampLight(state){
 const s=assertState(state),build=toggleDollhouseLamp(s.build);if(!build)return null;s.build=build;return s;
}
/** Owner-paid, noncommercial miniature painting practice; the easel is
 * purchased once. No art/media creation, park rewards or sale proceeds. */
export function setDollhouseEaselPlacement(state,placement){
 const s=assertState(state),first=!s.build.easel.placement,build=placeDollhouseEasel(s.build,placement);
 if(!build||first&&s.credits<MINI_EASEL_COST)return null;
 if(first)s.credits-=MINI_EASEL_COST;s.build=build;return s;
}
export function undoDollhouseEaselPlacement(state){
 const s=assertState(state),build=undoDollhouseEasel(s.build);if(!build)return null;s.build=build;return s;
}
export function paintAtDollhouseEasel(state,residentId,expectedFrom){
 const s=assertState(state),r=s.residents.find(v=>v.id===residentId),skill=s.skills.find(v=>v.residentId===residentId);
 if(!s.build.easel.placement||!r||r.homeId!==DOLLHOUSE_IDS.lot||r.location!==expectedFrom||!skill||r.needs.fun>=100&&skill.painting>=DOLLHOUSE_PAINTING_SKILL.maxXP||r.needs.energy<20||s.pottery.some(v=>v.residentId===residentId&&v.status==='making')||s.flowerCare.some(v=>v.task?.residentId===residentId)||s.careers.some(v=>v.residentId===residentId&&v.shift)||s.pantries.some(v=>v.task?.residentId===residentId))return null;
 r.location=r.homeId;updateNeeds(r,{fun:22,energy:-4});skill.painting=Math.min(DOLLHOUSE_PAINTING_SKILL.maxXP,skill.painting+DOLLHOUSE_PAINTING_SKILL.gain);return s;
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
  for(const v of s.invitations)if(openInvitation(v)&&s.minute>v.expiresMinute){v.status='expired';v.updatedMinute=s.minute}
  for(const r of s.residents){
   updateNeeds(r,{energy:-2,hunger:-2,social:-1,fun:-1,hygiene:-1,bladder:-2});
   const craft=s.pottery.find(i=>i.residentId===r.id&&i.status==='making');
   if(craft){
    if(r.needs.energy<30||r.needs.hunger<30){interruptPottery(s,r.id);}
    else if(s.minute>=craft.readyMinute){craft.status='kept';updateNeeds(r,{fun:20});}
    else {continue;}
   }
   const care=s.flowerCare.find(v=>v.task?.residentId===r.id);
   if(care){
    if(r.needs.energy<30||r.needs.hunger<30)interruptFlowerCare(s,r.id);
    else if(s.minute>=care.task.readyMinute){care.task=null;care.lastWateredMinute=s.minute;updateNeeds(r,{fun:8});}
    else continue;
   }
   const career=s.careers.find(v=>v.residentId===r.id&&v.shift);
   if(career){
    if(r.needs.energy<30||r.needs.hunger<30)interruptCareer(s,r.id);
    else if(s.minute>=career.shift.readyMinute){s.credits=Math.min(1000000,s.credits+career.shift.pay);career.shift=null;career.shifts++;career.lastCompletedMinute=s.minute;updateNeeds(r,{energy:-4,hunger:-2,fun:4});}
    else continue;
   }
   const pantry=s.pantries.find(v=>v.task?.residentId===r.id);
   if(pantry){
    if(r.needs.energy<22)interruptMeal(s,r.id);
    else if(s.minute>=pantry.task.readyMinute){pantry.portions--;pantry.meals++;pantry.lastServedMinute=s.minute;pantry.task=null;updateNeeds(r,{hunger:35,fun:8});}
    else continue;
   }
   if(!r.autonomy||s.worldAutonomy)continue;
   if(r.needs.energy<30)action(s,r,'rest');
   else if(r.needs.hunger<30)action(s,r,'eat');
   else if(r.needs.fun<45)action(s,r,'visit');
   else if(r.needs.social<45)action(s,r,'socialize',true);
  }
 }
 return s;
}
