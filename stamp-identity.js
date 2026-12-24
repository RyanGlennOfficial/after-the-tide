// Immutable authored content identities. Historic save keys are permanent aliases;
// they do not describe the stamp's current district, order, or coordinates.
const COURTS=Object.freeze({
  wildlands:Object.freeze([
    Object.freeze({key:'arrival-plaza',name:'Arrival plaza',saveId:'stamp-0-0'}),
    Object.freeze({key:'savannah-overlook',name:'Savannah overlook',saveId:'stamp-0-1'}),
    Object.freeze({key:'forest-refuge',name:'Forest refuge',saveId:'stamp-0-2'})
  ]),
  'great-aviary':Object.freeze([
    Object.freeze({key:'conservatory-entrance',name:'Conservatory entrance',saveId:'stamp-1-0'}),
    Object.freeze({key:'canopy-garden',name:'Canopy garden',saveId:'stamp-1-1'}),
    Object.freeze({key:'quiet-bird-court',name:'Quiet bird court',saveId:'stamp-1-2'})
  ]),
  'world-ocean':Object.freeze([
    Object.freeze({key:'jellyfish-gallery',name:'Jellyfish gallery',saveId:'stamp-2-0'}),
    Object.freeze({key:'great-ocean-hall',name:'Great ocean hall',saveId:'stamp-2-1'}),
    Object.freeze({key:'reef-passage',name:'Reef passage',saveId:'stamp-2-2'}),
    Object.freeze({key:'coastal-life',name:'Coastal life',saveId:'stamp-2-3'})
  ]),
  'hidden-kingdom':Object.freeze([
    Object.freeze({key:'descent-research',name:'Descent & research',saveId:'stamp-3-0'}),
    Object.freeze({key:'reptile-gallery',name:'Reptile gallery',saveId:'stamp-3-1'}),
    Object.freeze({key:'bat-cavern',name:'Bat cavern',saveId:'stamp-3-2'})
  ]),
  'celestial-observatory':Object.freeze([
    Object.freeze({key:'observatory-night-sky',name:'Night overlook',saveId:'stamp-4-0'})
  ])
});
const legacy=new Map(Object.values(COURTS).flat().map(stamp=>[stamp.key,stamp]));
const classicQuestTarget=Object.freeze({
  wildlands:'forest-refuge',
  'great-aviary':'quiet-bird-court',
  'world-ocean':'coastal-life',
  'celestial-observatory':'observatory-night-sky'
});
const SAFE_KEY=/^[a-z][a-z0-9-]{0,99}$/;

export function classicCourtStamps(regionId){
  return Object.hasOwn(COURTS,regionId)?COURTS[regionId]:null;
}

/** A new stamp must have a globally author-assigned key, even if placed elsewhere later. */
export function stampSaveId(stampKey){
  if(typeof stampKey!=='string'||!SAFE_KEY.test(stampKey))throw new TypeError('Stamp requires an authored stable key');
  return legacy.get(stampKey)?.saveId??'stamp-'+stampKey;
}

/** Existing guest requests retain their authored target if the content relocates. */
export function stampQuestTarget(region,zoneIndex,amenities){
  if(Object.hasOwn(classicQuestTarget,region.id)){
    const id=stampSaveId(classicQuestTarget[region.id]);
    const target=amenities.find(a=>a.kind==='stamp'&&a.id===id);
    if(!target)throw new Error('Required Classic stamp quest target has not been placed: '+id);
    return target;
  }
  const slot=region.population?.socialQuests?.find(s=>s.type==='stamp');
  if(slot?.targetStampId!==undefined){
    const id=stampSaveId(slot.targetStampId);
    const target=amenities.find(a=>a.kind==='stamp'&&a.id===id);
    if(!target)throw new Error('Required authored stamp quest target has not been placed: '+id);
    return target;
  }
  // A single local stamp is unambiguous (also supports the test-only sixth district).
  // Multiple stamps require an explicit target rather than relying on array order.
  const local=amenities.filter(a=>a.kind==='stamp'&&a.zone===zoneIndex);
  if(local.length>1)throw new Error('Ambiguous stamp quest target; author targetStampId for '+region.id);
  return local[0]??null;
}

/** Journal attribution follows actual current placement; duplicate identities are rejected. */
export function stampProgress(amenities,completed){
  const byZone=new Map(),seen=new Set();
  let count=0;
  for(const a of amenities){
    if(a.kind!=='stamp')continue;
    if(typeof a.id!=='string'||!a.id.startsWith('stamp-')||seen.has(a.id))throw new Error('Invalid or duplicate placed stamp identity: '+a.id);
    seen.add(a.id);
    const collected=Object.hasOwn(completed,a.id)&&!!completed[a.id];
    if(collected){count++;byZone.set(a.zone,(byZone.get(a.zone)||0)+1);}
  }
  return {count,total:seen.size,byZone,unplacedCollected:Object.keys(completed).filter(k=>k.startsWith('stamp-')&&completed[k]&&!seen.has(k)).length};
}
