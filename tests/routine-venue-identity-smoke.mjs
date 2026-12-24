import assert from 'node:assert/strict';
import {routineWildlifeVenueId,classicWildlifeVenueIds} from '../routine-venue-identity.js';
assert.equal(Object.keys(classicWildlifeVenueIds).length,69);
assert.equal(new Set(Object.values(classicWildlifeVenueIds)).size,69);
assert.equal(routineWildlifeVenueId({wildlifeId:'W-057'}),'venue.routine.hidden-kingdom.wildlife.reptile-house.-1650.59483');
assert.equal(routineWildlifeVenueId({wildlifeId:'W-059'}),'venue.routine.hidden-kingdom.wildlife.rattlesnake-research-den.-1650.65850');
assert.equal(routineWildlifeVenueId({wildlifeId:'W-001',regionId:'new-zone',x:10,z:20,videoId:'new-feed'}),routineWildlifeVenueId({wildlifeId:'W-001',regionId:'wildlands',x:-16.5,z:83.16,videoId:'old-feed'}));
assert.equal(routineWildlifeVenueId({authoredId:'sky.maunakea-western'}),'venue.routine.celestial-observatory.wildlife.q3uhcgswdw8');
assert.equal(routineWildlifeVenueId({wildlifeId:'W-099',x:2,z:3}),'venue.routine.wildlife.w-099');
assert.throws(()=>routineWildlifeVenueId({x:1,z:2,name:'missing'}),/stable authored/);
console.log('stable authored routine IDs: Classic aliases preserved, relocated and newly authored content remain independent of layout and feeds');

// An exhibit moving across districts changes its neighbours and the old every-Nth
// sampling order. Existing registered viewpoints must survive both changes.
const {routineWildlifeExhibits}=await import('../routine-venue-identity.js');
const exhibits=['W-001','W-002','W-003','W-004','W-005','W-006','W-007','W-008','W-009','W-010','W-011','W-012','W-013','W-014','W-015','W-016','W-017','W-065'].map(id=>({wildlife:{id}}));
const active=es=>routineWildlifeExhibits(es).map(e=>e.wildlife.id);
assert.deepEqual(active(exhibits),['W-001','W-005','W-009','W-013']);
assert.deepEqual(active(exhibits.slice(1).reverse()).sort(),['W-005','W-009','W-013']);
assert.deepEqual(active([{wildlife:{id:'W-002'}},exhibits[0],...Array.from({length:6},(_,i)=>({wildlife:{id:'W-9'+i}}))]),['W-001','W-90','W-91','W-92','W-93']);
console.log('Classic active viewpoint membership is independent of exhibit layout; future additions do not displace historical identities');
