import assert from 'node:assert/strict';
import {miniatureCameraFrustum,miniatureCameraPreset,miniaturePanDelta} from '../dollhouse-camera.js';
assert.deepEqual(miniatureCameraFrustum(1280,800,1),{left:-14.4,right:14.4,top:9,bottom:-9});
const overview=miniatureCameraFrustum(390,844,1),focus=miniatureCameraFrustum(390,844,.62);
assert.ok(Math.abs((overview.right-overview.left)/(overview.top-overview.bottom)-390/844)<1e-10);assert.equal(overview.right-overview.left,24);assert.ok(Math.abs(focus.right-focus.left-14.88)<1e-10);assert.deepEqual(miniatureCameraPreset('overview'),{x:0,z:0,zoom:1});assert.deepEqual(miniatureCameraPreset('cottage'),{x:-5,z:-3,zoom:.62});assert.equal(miniatureCameraPreset('invalid'),null);
const delta=miniaturePanDelta(39,84.4,{width:390,height:844},overview);assert.ok(Math.abs(delta.x+2.4)<1e-9);assert.ok(delta.z<0);assert.equal(miniaturePanDelta(1,1,{width:0,height:844},overview),null);console.log('PASS desktop overview unchanged, portrait overview exact aspect, closer reversible cottage focus and projection-derived drag pan');
