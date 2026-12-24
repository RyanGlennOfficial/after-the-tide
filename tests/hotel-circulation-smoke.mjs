import assert from 'node:assert/strict';
import {HOTEL_CIRCULATION as c,hotelCirculationPoint as point} from '../hotel-circulation.js';
assert.equal(point(...c.entrance).level,c.groundLevel);
assert.equal(point(...c.upperDoor).level,c.upperLevel);
assert.equal(point(...c.upperReturn).height,c.rise);
assert.equal(point(0,c.stairStart).height,0);assert.equal(point(0,c.stairEnd).height,c.rise);
let last=0;for(let i=1;i<100;i++){let z=c.stairStart-(c.stairStart-c.stairEnd)*i/100,p=point(0,z);assert.equal(p.kind,'stair');assert.ok(p.height>last);last=p.height;assert.equal(point(c.stairWalkHalfWidth+.01,z),null);}
assert.equal(point(4.09,2),null);assert.equal(point(0,3.61),null);assert.equal(point(0,-3.61),null);assert.equal(point(2,c.stairStart+.15),null);assert.equal(point(2,c.stairEnd-.15),null);assert.equal(point(2,2).kind,'foyer');assert.equal(point(2,-3).kind,'landing');assert.equal(point(NaN,0),null);assert.notEqual(c.upperDoorId,c.entranceId);
console.log('PASS local Inn foyer/stair/upper landing bounds, continuous elevation, partition and rail clearances, stable distinct portal anchor identities');
