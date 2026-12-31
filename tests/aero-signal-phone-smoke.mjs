import assert from 'node:assert/strict';
import {newSignalPhone,pressSignalPhone,signalPhoneScreen,SIGNAL_PHONE_PAGES} from '../aero-signal-phone.js';
let s=newSignalPhone();assert.equal(signalPhoneScreen(s).page,'off');assert.equal(pressSignalPhone(s,'next'),null);assert.equal(pressSignalPhone(s,'call'),null);
s=pressSignalPhone(s,'power');assert.equal(s.powered,true);assert.equal(signalPhoneScreen(s,{time:'3:42 PM',day:'Thursday'}).main,'3:42 PM');
for(const page of SIGNAL_PHONE_PAGES.slice(1)){s=pressSignalPhone(s,'next');assert.equal(signalPhoneScreen(s,{district:'The Wildlands',weather:'Rain'}).page,page)}
s=pressSignalPhone(s,'next');assert.equal(s.page,0);s=pressSignalPhone(s,'power');assert.deepEqual(s,newSignalPhone());assert.equal(pressSignalPhone({powered:true,page:99},'next'),null);console.log('PASS original Signal phone power, read-only pages, wrap, invalid button and off reset');
