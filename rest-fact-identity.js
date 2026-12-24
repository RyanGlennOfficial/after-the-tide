// Save-facing aliases reflect the original Classic district identities, never the
// current array order. New district IDs do not inherit a numeric alias.
const LEGACY=Object.freeze({wildlands:'rest:0','great-aviary':'rest:1','world-ocean':'rest:2','hidden-kingdom':'rest:3','celestial-observatory':'rest:4'});
const safeRegionId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9._:-]*$/.test(id);
const timestamp=value=>typeof value==='number'&&Number.isFinite(value)&&value>0?value:0;

export function restFactKey(regionId){
  if(!safeRegionId(regionId))throw new TypeError('Rest fact requires an authored region ID');
  return 'rest:region:'+regionId;
}

/** Old saves need no destructive migration; the alias is read only for its original region. */
export function latestRestFact(facts,regionId){
  const key=restFactKey(regionId),alias=Object.hasOwn(LEGACY,regionId)?LEGACY[regionId]:null;
  const current=facts&&Object.hasOwn(facts,key)?timestamp(facts[key]):0;
  const old=alias&&facts&&Object.hasOwn(facts,alias)?timestamp(facts[alias]):0;
  return Math.max(current,old);
}

/** Classic writes retain the old key too, preserving compatibility with earlier builds. */
export function recordRestFact(facts,regionId,at){
  if(!facts||typeof facts!=='object'||!timestamp(at))throw new TypeError('Rest fact requires a positive finite timestamp and fact store');
  const key=restFactKey(regionId),value=Math.max(at,latestRestFact(facts,regionId));
  facts[key]=value;
  if(Object.hasOwn(LEGACY,regionId))facts[LEGACY[regionId]]=value;
  return value;
}

export function restQuestReady(facts,regionId,acceptedAt){
  return typeof acceptedAt==='number'&&Number.isFinite(acceptedAt)&&latestRestFact(facts,regionId)>Math.max(0,acceptedAt);
}
