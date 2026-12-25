/** Stable, descriptive art-direction profiles. The visitor layer may use a
 * different aesthetic intensity from its protected habitats. Never infer a
 * new region's style from its numerical position, theme or neighbor. */
const CLASSIC=Object.freeze({
 wildlands:Object.freeze({habitatTier:0,visitorTier:1,lighting:'natural',materialTheme:'warm-natural',architectureKit:'garden',effects:Object.freeze([]),restSurface:'classic'}),
 'great-aviary':Object.freeze({habitatTier:0,visitorTier:1,lighting:'canopy',materialTheme:'warm-natural',architectureKit:'garden',effects:Object.freeze([]),restSurface:'classic'}),
 'world-ocean':Object.freeze({habitatTier:0,visitorTier:2,lighting:'aquatic',materialTheme:'aqua-glazed',architectureKit:'aquatic',effects:Object.freeze([]),restSurface:'aero-aquatic'}),
 'hidden-kingdom':Object.freeze({habitatTier:0,visitorTier:1,lighting:'lantern',materialTheme:'warm-natural',architectureKit:'lantern',effects:Object.freeze([]),restSurface:'classic'}),
 'celestial-observatory':Object.freeze({habitatTier:0,visitorTier:2,lighting:'celestial',materialTheme:'aqua-glazed',architectureKit:'observatory',effects:Object.freeze([]),restSurface:'classic'})
});
const tiers=v=>Number.isInteger(v)&&v>=0&&v<=4;
const key=v=>typeof v==='string'&&/^[a-z][a-z0-9-]{0,63}$/.test(v);
export function aeroRegionStyle(region){
 if(Object.hasOwn(CLASSIC,region?.id))return CLASSIC[region.id];
 const p=region?.appearance?.aero;
 if(!p)return null;
 if(!tiers(p.habitatTier)||!tiers(p.visitorTier)||!key(p.lighting)||!key(p.materialTheme)||!key(p.architectureKit)||!Array.isArray(p.effects)||!p.effects.every(key)||new Set(p.effects).size!==p.effects.length||!['classic','aero-aquatic'].includes(p.restSurface)||p.restSurface==='aero-aquatic'&&p.visitorTier<2)throw new Error('Invalid authored Aero style: '+region.id);
 return Object.freeze({habitatTier:p.habitatTier,visitorTier:p.visitorTier,lighting:p.lighting,materialTheme:p.materialTheme,architectureKit:p.architectureKit,effects:Object.freeze([...p.effects]),restSurface:p.restSurface});
}
export function usesAeroAquaticRest(region,rest){
 return rest?.kind==='court'&&rest.style==='aquatic'&&aeroRegionStyle(region)?.restSurface==='aero-aquatic';
}
