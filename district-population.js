// Authored identities for legacy and future district population. Region array indices are
// for current runtime geometry only; save-facing identifiers are frozen by stable region ID.
const LEGACY=Object.freeze({
  wildlands:{legacyIndex:0,names:['Rowan','Beatrice','Hugo','Wren'],groundskeeper:'Morgan',duck:'Captain Quack',read:true,stamp:true,quiz:true,baselineVisitor:true},
  'great-aviary':{legacyIndex:1,names:['Lark','Sylvia','Owen','Fern'],groundskeeper:'Ellis',duck:'Professor Quack',rest:true,stamp:true,quiz:true},
  'world-ocean':{legacyIndex:2,names:['Marina','Felix','Pearl','Kai'],groundskeeper:'Sam',duck:'Scuba Quack',read:true,stamp:true,quiz:true},
  'hidden-kingdom':{legacyIndex:3,names:['Hazel','Silas','Opal','Rory'],groundskeeper:'Casey',duck:'Count Quackula',read:true,secret:true,quiz:true},
  'celestial-observatory':{legacyIndex:4,names:['Vega','Clara','Atlas','Celeste'],groundskeeper:'Avery',duck:'Cosmic Quack',wish:true,stamp:true,astro:true,alternateCourts:true}
});
const supportedNewSocialTypes=new Set(['photo','read','stamp','quiz']);
const safeKey=value=>typeof value==='string'&&/^[a-z0-9][a-z0-9-]{0,63}$/.test(value);
const safeSeed=value=>Number.isSafeInteger(value)&&value>=0;
const safeName=value=>typeof value==='string'&&value.trim().length>0&&value.length<=80;
export function districtPopulationProfile(region){
  const classic=LEGACY[region?.id];
  if(classic)return {photo:true,routines:true,schedule:true,...classic};
  // A new region is not assumed to have a shop, fountain, observatory, or authored NPCs.
  // Each facility/capability must be explicitly opted in; a blank future region is safe.
  const p=region?.population;
  if(!safeKey(region?.id)||!p||typeof p!=='object')return null;
  const slots={};
  for(const slot of Array.isArray(p.socialQuests)?p.socialQuests:[]){
    if(!slot||!supportedNewSocialTypes.has(slot.type)||!safeKey(slot.id)||!safeName(slot.name)||!safeSeed(slot.seed)||slots[slot.type]||Object.values(slots).some(s=>s.id===slot.id||s.seed===slot.seed))throw new Error('Invalid authored district social quest: '+region.id);
    slots[slot.type]={id:slot.id,name:slot.name,seed:slot.seed};
  }
  const keeper=p.groundskeeper;
  if(keeper&&(!safeName(keeper.name)||!safeSeed(keeper.seed)||Object.values(slots).some(s=>s.seed===keeper.seed)))throw new Error('Invalid authored district groundskeeper: '+region.id);
  return {routines:p.routines===true,schedule:p.schedule===true,slots,groundskeeper:keeper?.name??null,groundskeeperSeed:keeper?.seed??null,photo:!!slots.photo,read:!!slots.read,stamp:!!slots.stamp,quiz:!!slots.quiz};
}
export function socialQuestIdentity(region,profile,job,index){
  if(Number.isInteger(profile.legacyIndex)){
    const i=profile.legacyIndex;
    if(!safeName(profile.names[index]))throw new Error('Unknown Classic social quest slot: '+region.id+' '+index);
    return {id:'social-'+i+'-'+index,name:profile.names[index],seed:101+i*9+index};
  }
  const slot=profile.slots?.[job.type];
  if(!slot)return null;
  return {id:'social-'+region.id+'-'+slot.id,name:slot.name,seed:slot.seed};
}
export function groundskeeperIdentity(profile){
  if(!profile.groundskeeper)return null;
  return {name:profile.groundskeeper,seed:Number.isInteger(profile.legacyIndex)?800+profile.legacyIndex:profile.groundskeeperSeed};
}
export function districtSocialCourts(region,profile,authoredCourts){
  if(profile.alternateCourts)return [{center:region.a+22},{center:region.a+43}];
  const courts=(Array.isArray(authoredCourts)?authoredCourts:[]).filter(c=>Number.isFinite(c?.center)&&c.center>=region.a&&c.center<=region.b);
  return courts.length?courts:[{center:(region.a+region.b)/2}];
}
