import assert from 'node:assert/strict';
import {createWorldGraph} from '../world-graph.js';
import {resolveFishingSite} from '../fishing-site-contract.js';
const site={id:'fixture.fishing',regionId:'fixture.recreation',venueId:'fixture.pool',entryAnchorId:'anchor.fixture.entry',standAnchorId:'anchor.fixture.stand',permission:'recreational-catch-release',waterLocal:{minX:-2,maxX:2,minZ:1,maxZ:5},routeLocal:[[-3,-1],[0,-1]]};
function fixture(dx=0,dz=0,permission=site.permission){const g=createWorldGraph();g.registerRegion({id:site.regionId,name:'Dedicated test pool',bounds:{minX:dx-9,maxX:dx+9,minZ:dz-9,maxZ:dz+9}});g.registerAnchor({id:site.entryAnchorId,regionId:site.regionId,position:{x:dx-4,z:dz-2},metadata:{fishingVenueId:site.venueId}});g.registerAnchor({id:site.standAnchorId,regionId:site.regionId,position:{x:dx,z:dz},metadata:{fishingVenueId:site.venueId,fishingPermission:permission}});return g}
const options={walkable:()=>true,restrictedWater:[]},a=resolveFishingSite(site,fixture(),options);assert.ok(a);assert.equal(a.id,site.id);assert.deepEqual(a.route,[[-4,-2],[-3,-1],[0,-1],[0,0]]);assert.equal(a.castAllowed([0,0],[0,4]),true);assert.equal(a.castAllowed([.6,0],[0,4]),false);assert.equal(a.castAllowed([0,0],[2.1,4]),false);assert.equal(a.castAllowed([0,0],[0,0]),false);assert.equal(a.castAllowed([NaN,0],[0,4]),false);
const moved=resolveFishingSite(site,fixture(100,200),options);assert.ok(moved);assert.equal(moved.standAnchorId,a.standAnchorId);assert.deepEqual(moved.stand,[100,200]);assert.ok(moved.castAllowed([100,200],[100,204]));assert.equal(moved.castAllowed([0,0],[0,4]),false);
assert.equal(resolveFishingSite(site,fixture(),{walkable:()=>true}),null);assert.equal(resolveFishingSite({...site,permission:'wildlife-viewing'},fixture(),options),null);assert.equal(resolveFishingSite(site,fixture(0,0,'boat-ride'),options),null);
assert.equal(resolveFishingSite(site,fixture(),{...options,restrictedWater:[{minX:1,maxX:3,minZ:3,maxZ:6}]}),null);
assert.equal(resolveFishingSite(site,fixture(),{...options,restrictedWater:[{minX:-1,maxX:1,minZ:-.5,maxZ:0}]}),null);
const barrier={minX:-.5,maxX:.5,minZ:.31,maxZ:.32},b=resolveFishingSite(site,fixture(),{...options,restrictedWater:[barrier]});assert.ok(b);assert.equal(b.castAllowed([0,0],[0,4]),false);
assert.equal(resolveFishingSite(site,fixture(),{...options,walkable:(x,z)=>!(x>-2&&x<-1&&z<-.8&&z>-1.2)}),null);
assert.equal(resolveFishingSite({...site,waterLocal:{minX:-2,maxX:2,minZ:-1,maxZ:5}},fixture(),options),null);
console.log('PASS dedicated recreational testbed permission, stable relocated stand/entry, sampled walking route, protected/boat water rejection, cast origin/reach/target/exclusion; no Classic fishing activation');
