import assert from 'node:assert/strict';
import {HOTEL_CIRCULATION as c,hotelCirculationPoint as point,HOTEL_GARDEN_ROOM as room,hotelGardenRoomWalkable as walkable,HOTEL_CELESTIAL_ROOM as celestial,hotelCelestialRoomWalkable as skyWalk} from '../hotel-circulation.js';
assert.equal(point(...c.entrance).level,c.groundLevel);
assert.equal(point(...c.upperDoor).level,c.upperLevel);
assert.equal(point(...c.upperReturn).height,c.rise);
assert.equal(point(0,c.stairStart).height,0);assert.equal(point(0,c.stairEnd).height,c.rise);
let last=0;for(let i=1;i<100;i++){let z=c.stairStart-(c.stairStart-c.stairEnd)*i/100,p=point(0,z);assert.equal(p.kind,'stair');assert.ok(p.height>last);last=p.height;assert.equal(point(c.stairWalkHalfWidth+.01,z),null);}
assert.equal(point(4.09,2),null);assert.equal(point(0,3.61),null);assert.equal(point(0,-3.61),null);assert.equal(point(2,c.stairStart+.15),null);assert.equal(point(2,c.stairEnd-.15),null);assert.equal(point(2,2).kind,'foyer');assert.equal(point(2,-3).kind,'landing');assert.equal(point(NaN,0),null);assert.notEqual(c.upperDoorId,c.entranceId);
console.log('PASS local Inn foyer/stair/upper landing bounds, continuous elevation, partition and rail clearances, stable distinct portal anchor identities');

assert.equal(point(...c.gardenDoor).level,c.upperLevel);assert.equal(point(...c.gardenReturn).level,c.upperLevel);assert.notEqual(c.gardenDoorId,c.upperDoorId);assert.notEqual(c.gardenReturnId,c.upperReturnId);assert.equal(walkable(...room.exit),true);assert.ok(room.obstacles.every(o=>!walkable(o.x,o.z)));assert.equal(walkable(4.1,0),false);assert.equal(walkable(0,-3.61),false);for(let z=-3.5;z<3.6;z+=.1)assert.equal(walkable(0,z),true);assert.equal(walkable(NaN,0),false);
console.log('PASS Garden Room stable independent doorway/return and walkable central aisle with furniture collision');

assert.equal(walkable(...room.lampApproach),true);assert.equal(walkable(...room.lampSwitch),false);assert.ok(Math.hypot(room.lampApproach[0]-room.lampSwitch[0],room.lampApproach[1]-room.lampSwitch[1])<1.2);for(let x=0;x<=room.lampApproach[0];x+=.1)assert.equal(walkable(x,room.lampApproach[1]),true);assert.notEqual(room.lampAnchorId,room.exitId);console.log('PASS reading light authored reachable side approach and safe return aisle');

assert.equal(walkable(...room.deskApproach),true);assert.equal(walkable(...room.deskTarget),false);assert.ok(Math.hypot(room.deskApproach[0]-room.deskTarget[0],room.deskApproach[1]-room.deskTarget[1])<1.2);for(let x=0;x>=room.deskApproach[0];x-=.1)assert.equal(walkable(x,room.deskApproach[1]),true);assert.notEqual(room.deskAnchorId,room.lampAnchorId);console.log('PASS reading desk containing collision and independent reachable guide anchor');

assert.equal(point(...c.celestialDoor).level,c.upperLevel);assert.equal(point(...c.celestialReturn).height,c.rise);assert.notEqual(c.celestialDoorId,c.gardenDoorId);assert.notEqual(c.celestialReturnId,c.upperReturnId);assert.equal(skyWalk(...celestial.exit),true);assert.equal(skyWalk(...celestial.chartApproach),true);assert.equal(skyWalk(...celestial.chartTarget),false);assert.ok(celestial.obstacles.every(o=>!skyWalk(o.x,o.z)));for(let z=-3.5;z<3.6;z+=.1)assert.equal(skyWalk(0,z),true);assert.equal(skyWalk(4.1,0),false);assert.equal(skyWalk(NaN,0),false);console.log('PASS Celestial Room dedicated upper doorway, separate stable chart anchor, clear central walk route and furniture/wall bounds');

const {HOTEL_CLOCK_ROOM:clock,hotelClockRoomWalkable:clockWalk,nextReplicaHour}=await import('../hotel-circulation.js');
assert.equal(point(...c.clockDoor).level,c.groundLevel);assert.equal(point(...c.clockReturn).height,0);
assert.ok(clock.clocks.every(o=>clockWalk(...o.approach)&&!clockWalk(...o.target)&&Math.hypot(o.approach[0]-o.target[0],o.approach[1]-o.target[1])<1.2));
assert.equal(new Set([clock.exitId,c.clockDoorId,c.clockReturnId,...clock.clocks.map(o=>o.id)]).size,6);
assert.ok(clock.obstacles.every(o=>!clockWalk(o.x,o.z)));for(let z=-3.5;z<3.6;z+=.1)assert.equal(clockWalk(0,z),true);
assert.equal(nextReplicaHour(12),1);assert.equal(nextReplicaHour(2),3);
console.log('PASS Clock Room independent ground doorway, reachable replica clock anchors, furniture collision and wraparound');
