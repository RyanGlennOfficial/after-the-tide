import assert from 'node:assert/strict';
import {aeroRegionStyle,usesAeroAquaticRest} from '../aero-region-style.js';
import {districtRestGeography} from '../district-rest-geography.js';
const ids=['wildlands','great-aviary','world-ocean','hidden-kingdom','celestial-observatory'];
assert.deepEqual(ids.map(id=>aeroRegionStyle({id}).visitorTier),[1,1,2,1,2]);
for(const id of ids){
 const region={id},profile=aeroRegionStyle(region);
 assert.equal(profile.habitatTier,0);
 assert.equal(usesAeroAquaticRest(region,districtRestGeography(region)),id==='world-ocean');
 assert.equal(aeroRegionStyle({id,appearance:{aero:{visitorTier:4}}}),profile);
 assert.ok(Object.isFrozen(profile)&&Object.isFrozen(profile.effects));
}
const unknown={id:'future'};
assert.equal(aeroRegionStyle(unknown),null);
const aquatic={kind:'court',style:'aquatic'};
assert.equal(usesAeroAquaticRest(unknown,aquatic),false);
const p={habitatTier:0,visitorTier:2,lighting:'aquatic',materialTheme:'aqua-glazed',architectureKit:'aquatic',effects:[],restSurface:'aero-aquatic'};
const authored={...unknown,appearance:{aero:p}};
assert.deepEqual(aeroRegionStyle(authored),p);
assert.equal(usesAeroAquaticRest(authored,aquatic),true);
assert.equal(usesAeroAquaticRest(authored,{kind:'court',style:'planted'}),false);
for(const variant of [{visitorTier:1},{habitatTier:-1},{effects:['bubble','bubble']},{lighting:'bad key'}])assert.throws(()=>aeroRegionStyle({...unknown,appearance:{aero:{...p,...variant}}}),/Invalid authored Aero style/);
console.log('PASS stable Aero profile and protected habitat tiers; unknown region no implicit style; explicit aquatic visitor rest material gate');
