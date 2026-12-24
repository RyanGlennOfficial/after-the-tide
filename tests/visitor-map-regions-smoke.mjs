import assert from 'node:assert/strict';
import {buildVisitorMapRegions,mapExhibitPresentation,mapProjection,pickVisitorMapEntry,brochureMapPlacement,mapFocusScrollTop,createMapLabelPlacer} from '../visitor-map-regions.js';
const classic=[
{id:'wildlands',name:'The Wildlands',a:0,b:196,w:52,y:0},
{id:'great-aviary',name:'The Great Aviary',a:220,b:344,w:49,y:0},
{id:'world-ocean',name:'The World Ocean',a:374,b:552,w:56,y:-8},
{id:'hidden-kingdom',name:'The Hidden Kingdom',a:584,b:712,w:46,y:-16},
{id:'celestial-observatory',name:'The Celestial Observatory',a:792,b:851.7,w:27,y:25}
];
const c=buildVisitorMapRegions(classic,[[{name:'Savanna Court',center:72}]]);
assert.deepEqual(c.map(x=>x.fill),['#c8d3a8','#b9ceb4','#b9d4d4','#cabfae','#bac4d4']);
assert.deepEqual(c.map(x=>x.marker.z),[8,228,382,592,800]);
assert.deepEqual(c.map(x=>x.marker.legacyId),['zone-0','zone-1','zone-2','zone-3','zone-4']);
assert.deepEqual(c.map(x=>x.levelLabel),['GROUND LEVEL','GROUND LEVEL','LOWER GALLERY','LOWER CAVERNS','HILLTOP LEVEL']);
assert.deepEqual(c.map(x=>x.connectorTo),['great-aviary','world-ocean','hidden-kingdom','celestial-observatory',null]);
assert.deepEqual(mapProjection(c),{w:1000,h:1930,sx:5.25,sz:1.87,ox:500,oy:94+870*1.87,minX:-78,maxX:78,minZ:-48,maxZ:870});
assert.deepEqual(mapExhibitPresentation('celestial-observatory'),{fill:'#67778d',skyDisplay:true});
assert.deepEqual(mapExhibitPresentation('future-garden'),{fill:'#799465',skyDisplay:false});
const future={id:'future-garden',name:'Future Garden',bounds:{minX:5,maxX:35,minZ:900,maxZ:1000},y:20};
const far={id:'future-river',name:'Future River',bounds:{minX:-13,maxX:25,minZ:2400,maxZ:2800},mapPresentation:{levelLabel:'RIVER LEVEL',destination:{x:12,z:2450}}};
const added=buildVisitorMapRegions([classic[0],future,...classic.slice(1),far]);
assert.equal(added.length,7);
const garden=added.find(r=>r.id===future.id),river=added.find(r=>r.id===far.id),sky=added.find(r=>r.id==='celestial-observatory');
assert.equal(garden.marker.id,'region:future-garden');
assert.equal(garden.marker.markable,false);assert.equal(garden.quickTravel,false);
assert.deepEqual(garden.courts,[]);assert.equal(garden.mainPath,false);assert.equal(garden.sidePaths,false);assert.equal(garden.connectorTo,null);assert.equal(garden.levelLabel,'');
assert.equal(river.marker.markable,true);assert.equal(river.quickTravel,false);assert.equal(river.levelLabel,'RIVER LEVEL');
assert.deepEqual([river.marker.x,river.marker.z],[12,2450]);
assert.equal(sky.marker.id,c[4].marker.id);assert.equal(sky.marker.legacyId,'zone-4');assert.equal(sky.zone,5);
assert.equal(added[0].connectorTo,null);
const f=mapProjection(added);assert.ok(f.h<=4096);assert.ok(f.oy-f.maxZ*f.sz>=0);assert.ok(f.oy-f.minZ*f.sz<=f.h);
const bad=buildVisitorMapRegions([...classic,{id:'broken',name:'Bad geometry',a:0,b:1,w:Infinity},future,future,{...far,id:'bad-destination',mapPresentation:{destination:{x:9999,z:2450}}}]);
assert.equal(bad.length,7);assert.equal(bad.at(-1).marker.markable,false);
console.log('PASS exact Classic visitor-map colors/markers/extent and stable-ID insertion; future map-only region, explicit point, bounded projection and invalid input');

const entries=added.map(r=>r.marker);
assert.equal(pickVisitorMapEntry(entries,added,0,228,f).id,'region:great-aviary','Classic click unchanged');
assert.equal(pickVisitorMapEntry(entries,added,15,902,f).id,'region:future-garden','map-only click must not silently mark a distant Classic district');
assert.equal(pickVisitorMapEntry(entries,added,15,902,f).markable,false);
const futureAmenity={id:'future-stamp',name:'Future Stamp',regionId:'future-garden',x:15,z:903};
assert.equal(pickVisitorMapEntry([...entries,futureAmenity],added,15,902,f).id,'future-stamp','own authored attractions remain selectable');
assert.equal(pickVisitorMapEntry(entries,added,12,2450,f).id,'region:future-river','explicit future destination selectable');
assert.equal(pickVisitorMapEntry([],added,15,902,f).id,'region:future-garden','fail-closed if no entries yet');
assert.equal(pickVisitorMapEntry(entries,added,NaN,902,f),null);
console.log('PASS map-only click refuses unrelated distant destination and preserves nearby own attraction and Classic selection');

assert.deepEqual(brochureMapPlacement(1000,1930),{width:308,height:595,x:143,y:80});
for(const [w,h] of [[1000,4096],[1000,2400],[1600,800]]){const b=brochureMapPlacement(w,h);assert.ok(b.width<=308&&b.height<=595);assert.ok(Math.abs(b.width/b.height-w/h)<1e-9);assert.ok(Math.abs(b.x+b.width/2-297)<1e-9);assert.ok(Math.abs(b.y+b.height/2-377.5)<1e-9)}
assert.throws(()=>brochureMapPlacement(0,1930),TypeError);
console.log('PASS Classic brochure placement preserved, expanded/tall/wide image fitted to portrait box without distortion');

const large={oy:1700,sz:1.8,h:1930};assert.ok(mapFocusScrollTop({centerZ:100},large,1200,400)>mapFocusScrollTop({centerZ:800},large,1200,400));assert.equal(mapFocusScrollTop({centerZ:8000},large,1200,400),0);assert.equal(mapFocusScrollTop({centerZ:-8000},large,1200,400),800);assert.equal(mapFocusScrollTop({centerZ:100},large,300,400),0);
const label=createMapLabelPlacer();assert.equal(label(100,100,80,18),true);assert.equal(label(115,108,50,18),false);assert.equal(label(250,100,50,18),true);assert.equal(label(100,150,80,18),true);assert.equal(label(NaN,0,10,10),false);
console.log('PASS authored district focus scroll clamp and interactive label collision suppression');
