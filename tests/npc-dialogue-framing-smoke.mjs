import assert from 'node:assert/strict';
import {frameNpcDialogueLine} from '../npc-dialogue-framing.js';

const original = 'I love watching the elephants together.  ';
const common = {actorId:'npc.wildlands.visitor.maya',lineIndex:0,daypart:'morning',activityState:'working',placeName:'Elephant overlook',activityName:'watching a habitat',authoredLine:original};

const cheerful = frameNpcDialogueLine({...common,personality:'cheerful'});
assert.match(cheerful,/lovely morning/);
assert.match(cheerful,/watching a habitat/);
assert.match(cheerful,/Elephant overlook/);
assert.ok(cheerful.endsWith(original),'the authored NPC line and its exact whitespace remain unchanged');

const curious = frameNpcDialogueLine({...common,personality:'curious',activityState:'travel',daypart:'evening',placeName:'The Great Aviary',activityName:'making my way toward the Lantern Stage'});
assert.match(curious,/making my way toward the Lantern Stage/);
assert.match(curious,/this evening/);
assert.match(curious,/The Great Aviary/);

const reserved = frameNpcDialogueLine({...common,personality:'reserved',lineIndex:1,daypart:'night',activityState:'waiting',placeName:'The World Ocean',activityName:'taking a short pause'});
assert.match(reserved,/peaceful place to pause/);
assert.match(reserved,/this night/);

const thoughtful = frameNpcDialogueLine({...common,personality:'thoughtful',lineIndex:1,activityName:'helping visitors'});
assert.match(thoughtful,/gives me time to take it all in/);
assert.equal(frameNpcDialogueLine({...common,personality:'thoughtful',lineIndex:1,activityName:'helping visitors'}),thoughtful,'framing is deterministic for the same actor and context');

for (const patch of [
  {actorId:'NPC.MAYA'}, {lineIndex:-1}, {daypart:'dawn'}, {personality:'angry'},
  {activityState:'teleporting'}, {placeName:''}, {activityName:''}, {authoredLine:''}
]) assert.throws(()=>frameNpcDialogueLine({...common,personality:'curious',...patch}),/NPC dialogue|context|non-empty|stable actor|bounded string/);

console.log('npc-dialogue-framing-smoke: roster-wide fallback frames preserve authored voice and adapt to personality, activity, time, and place');
