import assert from 'node:assert/strict';import {newHandheld,pressHandheld,handheldFrame} from '../aero-handheld.js';
let s=newHandheld();assert.equal(pressHandheld(s,'action'),null);assert.equal(pressHandheld(s,'right'),null);
s=pressHandheld(s,'power');assert.equal(s.screen,'menu');s=pressHandheld(s,'action');assert.equal(s.screen,'tide');
while(s.screen==='tide'){let f=handheldFrame(s);while(s.lane!==f.target)s=pressHandheld(s,s.lane<f.target?'right':'left');s=pressHandheld(s,'action')}
assert.equal(s.score,8);assert.equal(s.result,'Tide master');assert.equal(pressHandheld(s,'left'),null);s=pressHandheld(s,'action');assert.equal(s.step,0);assert.equal(s.score,0);
s=pressHandheld(s,'menu');assert.equal(s.screen,'menu');s=pressHandheld(s,'right');s=pressHandheld(s,'action');assert.equal(s.screen,'bubble');
for(let k of ['left','action','right','action','right','action'])s=pressHandheld(s,k);assert.equal(s.result,'Circuit lit!');assert.equal(s.moves,3);
s=pressHandheld(s,'action');for(let i=0;i<8;i++)s=pressHandheld(s,'action');assert.equal(s.result,'Circuit unfinished');
s=pressHandheld(s,'menu');assert.equal(s.selected,1);s=pressHandheld(s,'power');assert.deepEqual(s,newHandheld());assert.equal(handheldFrame(s).screen,'off');
assert.equal(pressHandheld({...s,screen:'tide',step:-1},'action'),null);
console.log('PASS Tide Pocket power/menu, both games, correct and failed outcomes, replay and reset');
