import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
// Exercise exact production control/scheduling functions against instrumented
// audio boundary. This test does not substitute for real keyboard/touch QA.
const names=['portableTracks','portableMusicUsable','togglePortableMusic','portableMusicTick'];
const functions=names.map(n=>{const line=source.split('\n').find(l=>l.startsWith('function '+n+'('));assert.ok(line,n);return line}).join('\n');
const calls=[],notices=[];
const ctx={bag:{aquaPlayer:1},equipped:{hand:'aquaPlayer'},held:null,food:null,arrivalSequence:null,aeroTransitRide:null,aeroSwim:{movement:{active:false}},dollhouseWorldReturn:null,photoMode:false,boatRide:null,wheelRide:null,amenities:[{kind:'jukebox',tracks:[{name:'Fixture track',root:100,scale:[0,2]}]}],portableMusic:{playing:false,bar:0,next:0,track:0},muted:false,sound:{ac:{state:'running'}},volumePrefs:{music:.5},cueGain:.9,initSound(){},notice:s=>notices.push(s),tone(...args){calls.push({gain:ctx.cueGain,args})}};
runInNewContext(functions,ctx);
assert.equal(ctx.portableMusicUsable(),true);assert.equal(ctx.togglePortableMusic(),true);assert.equal(ctx.portableMusic.playing,true);
assert.equal(ctx.portableMusicTick(100),true);assert.equal(ctx.portableMusic.bar,1);assert.ok(calls.length>0);assert.ok(calls.every(c=>c.gain===.21));assert.equal(ctx.cueGain,.9);
const before=calls.length;assert.equal(ctx.portableMusicTick(200),true);assert.equal(calls.length,before);
ctx.muted=true;assert.equal(ctx.portableMusicTick(700),false);assert.equal(ctx.portableMusic.bar,1);assert.equal(calls.length,before);
ctx.muted=false;ctx.food={id:'fruit'};assert.equal(ctx.portableMusicTick(800),false);assert.equal(ctx.togglePortableMusic(),false);
ctx.food=null;ctx.aeroSwim.movement.active=true;assert.equal(ctx.portableMusicTick(900),false);ctx.aeroSwim.movement.active=false;
ctx.sound.ac.state='suspended';assert.equal(ctx.portableMusicTick(1000),false);ctx.sound.ac.state='running';
ctx.volumePrefs.music=0;assert.equal(ctx.portableMusicTick(1100),true);assert.equal(calls.at(-1).gain,0);assert.equal(ctx.cueGain,.9);
assert.equal(ctx.togglePortableMusic(),true);assert.equal(ctx.portableMusic.playing,false);assert.equal(ctx.portableMusicTick(1700),false);
ctx.togglePortableMusic();ctx.equipped.hand='other';assert.equal(ctx.portableMusicTick(1800),false);assert.equal(ctx.portableMusic.playing,false);
assert.equal(ctx.togglePortableMusic(),false);ctx.equipped.hand='aquaPlayer';ctx.bag.aquaPlayer=0;assert.equal(ctx.togglePortableMusic(),false);
console.log('PASS exact Pocket Player schedule guard, mute, music gain, temporary interruption, pause and ownership gating');
