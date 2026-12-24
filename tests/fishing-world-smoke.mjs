import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../fishing-world.js',import.meta.url),'utf8'),html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(s.includes('createFishingSession'));assert.ok(s.includes('session?.tick(ms,reeling)'));assert.ok(s.includes('line.visible=float.visible'));assert.ok(s.includes('session?.cancel()'));assert.ok(!html.includes('fishing-world.js'));assert.ok(!html.includes('fixture.fishing'));console.log('PASS dormant visual/controller seam, no live Classic fixture import; actual renderer acceptance separate');
