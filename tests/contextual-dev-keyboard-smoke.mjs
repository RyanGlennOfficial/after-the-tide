import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const source=html.slice(html.indexOf('function devCaptureEvent('),html.indexOf('function calendarTotal()'));
let timer=0,target=false,panel=false,opened=0,keys=[];
const doc={hidden:true};const context=vm.createContext({devReplayingKeys:false,devSequence:'',devSequenceEvents:[],devBufferedCodes:new Set(),devSequenceTimer:0,devActivationTimer:0,started:true,arrivalSequence:null,dollhouseWorld:null,devTextEntryFocused:()=>false,$:id=>id==='panel'?{hidden:!panel}:doc,interactionTarget:()=>target,devOpenConsole:()=>opened++,setTimeout:()=>++timer,clearTimeout:()=>{},KeyboardEvent:class{constructor(type,opts){Object.assign(this,opts,{type})}},window:{dispatchEvent:e=>keys.push(e.key)}});vm.runInContext(source,context);
function event(key,type='keydown',repeat=false){let e={key,code:'Key'+key.toUpperCase(),type,repeat,preventDefault(){this.prevented=true},stopImmediatePropagation(){this.stopped=true}};context.devCaptureEvent(e);return e}
// Movement D is never captured, including an auto-repeat or a second tap.
assert.equal(event('d').stopped,undefined);assert.equal(context.devSequence,'D');assert.equal(event('d','keydown',true).stopped,undefined);assert.equal(context.devSequence,'');assert.equal(event('d').stopped,undefined);assert.equal(event('d').stopped,undefined);assert.equal(event('d','keyup').stopped,undefined);
// Normal interaction E has priority when physically actionable or closing a panel.
target=true;assert.equal(event('e').stopped,undefined);assert.equal(context.devSequence,'');assert.equal(context.devSequenceEvents.length,0);target=false;panel=true;event('d');assert.equal(event('e').stopped,undefined);assert.equal(context.devSequence,'');panel=false;
// Neutral exploration preserves the actual secret sequence and normal prefix replay.
event('d');assert.equal(event('e').stopped,true);context.devFlushSequence();assert.deepEqual(keys,['e']);keys=[];for(const k of 'devmenu.')event(k);assert.equal(opened,1);assert.equal(context.devSequence,'');assert.deepEqual(keys,[]);
console.log('PASS contextual E bypasses capture, repeated D remains normal, neutral DEVMENU and replay intact');
