import assert from 'node:assert/strict';
import {DEVICE_DISPLAY_MODES,deviceDisplay,nextDeviceDisplay,tankReadingText} from '../aero-device-display.js';
import {newTankJob,tankFrame,tankPress} from '../aero-tank-job.js';
assert.deepEqual(DEVICE_DISPLAY_MODES.map(s=>s.id),['standard','contrast','large']);
assert.equal(nextDeviceDisplay('standard'),'contrast');assert.equal(nextDeviceDisplay('contrast'),'large');assert.equal(nextDeviceDisplay('large'),'standard');
assert.equal(deviceDisplay('garbage').id,'standard');assert.equal(deviceDisplay('contrast').background,'#080c12');
assert.equal(deviceDisplay('contrast').match,deviceDisplay('contrast').adjust);
assert(deviceDisplay('large').row>deviceDisplay('standard').row);
assert.equal(tankReadingText('flow','LOW','HIGH',false),'FLOW   LOW / HIGH   SET');
assert.equal(tankReadingText('flow','HIGH','HIGH',true),'FLOW   HIGH / HIGH   OK');
const ctx={day:0,minute:540,claimed:false},s=tankPress(newTankJob(0),'start',ctx),before=tankFrame(s,ctx);
assert.equal(tankPress(s,'display',ctx),null);let mode='standard';for(let i=0;i<3;i++){mode=nextDeviceDisplay(mode);assert.deepEqual(tankFrame(s,ctx),before)}
console.log('PASS display skin cycle, genuinely larger type, text-only status semantics and calibration state isolation');

const {signalDisplay}=await import('../aero-device-display.js');
assert.equal(signalDisplay('contrast',true).text,'#ffffff');assert.equal(signalDisplay('large',false).top,'#080c12');assert.ok(signalDisplay('large',true).main>signalDisplay('contrast',true).main);assert.notEqual(signalDisplay('standard',true).top,signalDisplay('standard',false).top);

const {handheldDisplay,handheldStateText}=await import('../aero-device-display.js');
assert.equal(handheldDisplay('contrast',true).text,'#ffffff');assert.ok(handheldDisplay('large',true).state>handheldDisplay('standard',true).state);assert.equal(handheldStateText({screen:'tide',target:2,lane:0}),'TARGET 3 · NET 1');assert.deepEqual(handheldStateText({screen:'bubble',cells:[1,0,1,0,1]}),['ON','OFF','ON','OFF','ON']);
