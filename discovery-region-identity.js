// Discovery history keeps the original district aliases as historical facts. Their
// values must never be interpreted through the currently ordered geometry array.
const CLASSIC_REGION_IDS=Object.freeze(['wildlands','great-aviary','world-ocean','hidden-kingdom','celestial-observatory']);
const safeRegionId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9._:-]*$/.test(id);

/** Saved records before region IDs used Classic district numbers 0 through 4. */
export function discoveryRegionId(record){
  if(!record||typeof record!=='object')return null;
  if(Object.hasOwn(record,'regionId'))return safeRegionId(record.regionId)?record.regionId:null;
  if(!Object.hasOwn(record,'zone')||!Number.isInteger(record.zone))return null;
  return CLASSIC_REGION_IDS[record.zone]??null;
}

/** A new record stores actual discovered region identity and a frozen Classic alias,
 * when one exists. Never assign a future district a Classic numeric alias. */
export function discoveryRecordInRegion(record,regionId){
  if(!record||typeof record!=='object'||Array.isArray(record)||!safeRegionId(regionId))throw new TypeError('Discovery record requires an authored region ID');
  const {zone:runtimeZone,...fields}=record;
  const result={...fields,regionId};
  const alias=CLASSIC_REGION_IDS.indexOf(regionId);
  if(alias>=0)result.zone=alias;
  return result;
}

export function regionalDiscoveryCount(discoveries,regionId){
  if(!safeRegionId(regionId))return 0;
  return Object.values(discoveries||{}).filter(record=>discoveryRegionId(record)===regionId).length;
}

/** The persisted numeric baseline is a count, not a district index; no migration needed. */
export function secretQuestReady(discoveries,regionId,baseline){
  return Number.isInteger(baseline)&&baseline>=0&&regionalDiscoveryCount(discoveries,regionId)>baseline;
}
