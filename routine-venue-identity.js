// Immutable Classic venue identity aliases, captured from the actual baseline game.
// The district and coordinates within these legacy strings are historical names only.
// Never recompute them from a new map or remote media source.
const CLASSIC_WILDLIFE_VENUE_IDS = Object.freeze({
  "w-001": "venue.routine.wildlands.wildlife.0p_lbkqvbfs",
  "w-002": "venue.routine.wildlands.wildlife.baefc79imca",
  "w-003": "venue.routine.wildlands.wildlife.hnexlukttuc",
  "w-004": "venue.routine.wildlands.wildlife.5e4lsee4vew",
  "w-005": "venue.routine.wildlands.wildlife.5vvwqjygrti",
  "w-006": "venue.routine.wildlands.wildlife.hwbt2evcee8",
  "w-007": "venue.routine.wildlands.wildlife.bszeovs3qtm",
  "w-008": "venue.routine.wildlands.wildlife.5dhmxmud1ze",
  "w-009": "venue.routine.wildlands.wildlife.aemudopfcxi",
  "w-010": "venue.routine.wildlands.wildlife.gqp5nbcrbha",
  "w-011": "venue.routine.wildlands.wildlife.mquay4ouphu",
  "w-012": "venue.routine.wildlands.wildlife.672cuse69j0",
  "w-013": "venue.routine.wildlands.wildlife.yadka5ckfxk",
  "w-014": "venue.routine.wildlands.wildlife.ydydqzqpim8",
  "w-015": "venue.routine.wildlands.wildlife.a_wjwhisvvu",
  "w-016": "venue.routine.wildlands.wildlife.snhke968zaa",
  "w-017": "venue.routine.wildlands.wildlife.dkfwk3mdu74",
  "w-065": "venue.routine.wildlands.wildlife.wjxg5mhc3kg",
  "w-018": "venue.routine.great-aviary.wildlife.wtoxxhadngk",
  "w-019": "venue.routine.great-aviary.wildlife.mm_zvdduena",
  "w-020": "venue.routine.great-aviary.wildlife.c3kfiibtiva",
  "w-021": "venue.routine.great-aviary.wildlife.ivml3diwjuw",
  "w-022": "venue.routine.great-aviary.wildlife.1aphtrjjzb0",
  "w-023": "venue.routine.great-aviary.wildlife._gif6cyedg8",
  "w-024": "venue.routine.great-aviary.wildlife.x10vl6_47dw",
  "w-025": "venue.routine.great-aviary.wildlife.wtvdrtshk7y",
  "w-026": "venue.routine.great-aviary.wildlife.zgaf77sgw6q",
  "w-027": "venue.routine.great-aviary.wildlife.fmhc46exp90",
  "w-028": "venue.routine.great-aviary.wildlife.s46dda8mc4i",
  "w-029": "venue.routine.great-aviary.wildlife.s0oevktgur4",
  "w-030": "venue.routine.great-aviary.wildlife.7v_7mzwjzae",
  "w-066": "venue.routine.great-aviary.wildlife.afsaykq3vac",
  "w-031": "venue.routine.world-ocean.wildlife.eq_fobermza",
  "w-032": "venue.routine.world-ocean.wildlife.w3ljpfhystg",
  "w-033": "venue.routine.world-ocean.wildlife.abbr-ttd-ca",
  "w-034": "venue.routine.world-ocean.wildlife.tetg5kg3voq",
  "w-035": "venue.routine.world-ocean.wildlife.n_gpvsz4nhu",
  "w-036": "venue.routine.world-ocean.wildlife.iqh9o1fvz48",
  "w-037": "venue.routine.world-ocean.wildlife.99aulx3goro",
  "w-038": "venue.routine.world-ocean.wildlife.hhp4rjhjswi",
  "w-039": "venue.routine.world-ocean.wildlife.dhunz4dyb54",
  "w-040": "venue.routine.world-ocean.wildlife.06ewqscohdo",
  "w-041": "venue.routine.world-ocean.wildlife.kf-x20yq0_a",
  "w-042": "venue.routine.world-ocean.wildlife.7i8arjiem2k",
  "w-043": "venue.routine.world-ocean.wildlife.yonxvfe9c3g",
  "w-044": "venue.routine.world-ocean.wildlife.9mg9pofex2u",
  "w-045": "venue.routine.world-ocean.wildlife.nqomhpwmuxs",
  "w-046": "venue.routine.world-ocean.wildlife.fz6sl9yjze0",
  "w-047": "venue.routine.world-ocean.wildlife.uwij9qcyxoo",
  "w-048": "venue.routine.world-ocean.wildlife.niwrvhqihio",
  "w-049": "venue.routine.world-ocean.wildlife.klvmg-8silw",
  "w-050": "venue.routine.world-ocean.wildlife.t0xckl_ixgk",
  "w-051": "venue.routine.world-ocean.wildlife.df3jshjme2g",
  "w-052": "venue.routine.world-ocean.wildlife.p9gfih_9t6k",
  "w-053": "venue.routine.world-ocean.wildlife.obtgy6ax870",
  "w-054": "venue.routine.world-ocean.wildlife.1zciuk66hx4",
  "w-067": "venue.routine.world-ocean.wildlife.mwbid577yhq",
  "w-055": "venue.routine.hidden-kingdom.wildlife.exsoa7sqtzq",
  "w-056": "venue.routine.hidden-kingdom.wildlife.lhtzzf4t7xw",
  "w-057": "venue.routine.hidden-kingdom.wildlife.reptile-house.-1650.59483",
  "w-058": "venue.routine.hidden-kingdom.wildlife.xelu3xr35ay",
  "w-059": "venue.routine.hidden-kingdom.wildlife.rattlesnake-research-den.-1650.65850",
  "w-060": "venue.routine.hidden-kingdom.wildlife.zahk-cm0gqk",
  "w-061": "venue.routine.hidden-kingdom.wildlife.jrirspc_5ri",
  "w-062": "venue.routine.hidden-kingdom.wildlife.bnqlotgd3oy",
  "w-063": "venue.routine.hidden-kingdom.wildlife.q28q9_qzqyg",
  "w-064": "venue.routine.hidden-kingdom.wildlife.kdsd6z6pmy8",
  "w-068": "venue.routine.hidden-kingdom.wildlife.ciys0wduqes",
  "sky.maunakea-western": "venue.routine.celestial-observatory.wildlife.q3uhcgswdw8"
});
const STABLE_KEY = /^[a-z][a-z0-9._:-]{1,92}$/;
export function routineWildlifeVenueId({wildlifeId, authoredId}={}) {
  const key=String(authoredId||wildlifeId||'').toLowerCase();
  if(!STABLE_KEY.test(key)) throw new TypeError('Wildlife routine requires a stable authored content identity');
  return CLASSIC_WILDLIFE_VENUE_IDS[key] || 'venue.routine.wildlife.'+key;
}
export const classicWildlifeVenueIds=CLASSIC_WILDLIFE_VENUE_IDS;

// The 17 viewing points actually registered by Classic, not every exhibit alias.
// Authored content identity, rather than district ordering/count, preserves these
// venues when the physical layout changes. New authored content can add up to
// four routine stops per district without displacing any historical stop.
const CLASSIC_ACTIVE_WILDLIFE_KEYS = new Set([
  'w-001','w-005','w-009','w-013','w-018','w-021','w-024','w-027',
  'w-031','w-037','w-043','w-049','w-055','w-057','w-059','w-061',
  'sky.maunakea-western'
]);
export function routineWildlifeExhibits(exhibits) {
  let futureCount=0;
  return exhibits.filter(exhibit=>{
    const key=String(exhibit.routineIdentity||exhibit.wildlife?.id||'').toLowerCase();
    if(CLASSIC_ACTIVE_WILDLIFE_KEYS.has(key))return true;
    if(Object.hasOwn(CLASSIC_WILDLIFE_VENUE_IDS,key))return false;
    if(!STABLE_KEY.test(key)||futureCount>=4)return false;
    futureCount++;
    return true;
  });
}
