import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createAeroSecretReflection,isAeroReflectionCourt,REFLECTION_SYMBOLS} from '../aero-secret-reflection.js';
const THREE=createRequire(import.meta.url)('three');
assert.ok(isAeroReflectionCourt({id:'hidden-kingdom'},{kind:'court',name:'Lantern Alcove',style:'lantern'}));
assert.ok(!isAeroReflectionCourt({id:'world-ocean'},{kind:'court',name:'Lantern Alcove',style:'lantern'}));
for(const lowCost of [true,false]){const root=createAeroSecretReflection(THREE,{lowCost}),p=root.secretReflection;assert.equal(p.target.width,lowCost?32:64);assert.equal(p.revealed,false);assert.equal(p.turn(),'Observe the mirror orb first.');assert.match(p.observe(),/square/);assert.ok(p.clue.visible);assert.equal(p.selected,0);assert.equal(p.captures,0);assert.match(p.turn(),/triangle/);assert.equal(p.solved,false);assert.match(p.turn(),/Square aligned/);assert.equal(p.solved,true);assert.equal(REFLECTION_SYMBOLS[p.selected],'square');assert.match(p.turn(),/aligned/);p.tick({visible:false});assert.ok(!p.revealed&&!p.solved&&!p.clue.visible);assert.equal(p.selected,0);p.observe();assert.ok(p.revealed)}console.log('PASS secret reflection ownership, bounded capture, clue, selector, safe reset and accessible fallback');
