// Attraction appearance and naming belong to the authored district, not its
// current position in the promenade. This is a placement profile, not geometry.
const CLASSIC = Object.freeze({
  wildlands: Object.freeze({kind:'court',name:'Willow Garden',style:'planted',seed:12}),
  'great-aviary': Object.freeze({kind:'court',name:'Canopy Rest Terrace',style:'planted',seed:13}),
  'world-ocean': Object.freeze({kind:'court',name:'Ocean Rest Court',style:'aquatic'}),
  'hidden-kingdom': Object.freeze({kind:'court',name:'Lantern Alcove',style:'lantern'}),
  'celestial-observatory': Object.freeze({kind:'terrace',name:'Hilltop arrival terrace',offset:8})
});
export function districtRestGeography(region){
  if(Object.hasOwn(CLASSIC,region?.id))return CLASSIC[region.id];
  const p=region?.geography?.restCourt;
  if(!p)return null;
  if(typeof p.name!=='string'||!p.name.trim()||p.name.length>100)throw Error('Invalid authored rest court name: '+region.id);
  if(p.kind==='terrace'){
    if(!Number.isFinite(p.offset)||p.offset<0||p.offset>region.b-region.a)throw Error('Invalid authored terrace offset: '+region.id);
    return Object.freeze({kind:p.kind,name:p.name,offset:p.offset});
  }
  if(p.kind!=='court'||!['planted','aquatic','lantern'].includes(p.style)||(p.style==='planted'&&(!Number.isSafeInteger(p.seed)||p.seed<0)))throw Error('Invalid authored rest court profile: '+region.id);
  return Object.freeze({kind:p.kind,name:p.name,style:p.style,...(p.style==='planted'?{seed:p.seed}:{})});
}
export function districtRestCourts(region,courts){
  return (Array.isArray(courts)?courts:[]).filter(c=>Number.isFinite(c?.center)&&c.center>=region.a&&c.center<=region.b&&Number.isFinite(c.step)&&c.step>0);
}
