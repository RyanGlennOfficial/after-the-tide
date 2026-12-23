import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(html.includes("import {createSpatialAnchorAdapter} from './spatial-anchor-adapter.js?v=3.16.23';"), 'the runtime loads the current spatial-anchor adapter');
assert.ok(html.includes("routineWildlifeVenueId({wildlifeId:e.wildlife?.id,authoredId:e.routineIdentity})"), 'wildlife targets resolve through immutable authored content IDs, independent of coordinates or remote feeds');
assert.ok(html.includes("spatialAnchors.registerVenueAnchor({venueId:id,regionId,kind:'activity-target'"), 'routine targets register through the shared anchor adapter');
assert.ok(html.includes("spatialAnchors.registerNpcHome({actorId:o.identityId"), 'NPC home presence registers through the shared anchor adapter');
assert.ok(html.includes("anchorId:stageAnchor.id"), 'the Lantern Stage venue retains its stable anchor link');
console.log('spatial-anchor-runtime-smoke: 5 checks passed');
