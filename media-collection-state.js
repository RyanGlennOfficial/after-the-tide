import {POCKET_TRACK_IDS} from './portable-music-state.js?v=3.16.57-b97';
// Original fictional media editions. Their liner notes unlock on a compatible
// device; the existing four sanctuary tunes remain freely available as before.
export const MEDIA_EDITIONS=Object.freeze({
 willowDisc:Object.freeze({name:'Willow Glass MiniDisc',format:'minidisc',track:'willow-waltz',color:0x64d6c3,ink:'#4fb9b0',price:4,liner:'Edition 01 · Willow Glass. Watch the shadows of the willow leaves travel across the old garden path. The slow, small instrumental was designed for an unhurried walk through the sanctuary.'}), reefDisc:Object.freeze({name:'Reef Prism MiniDisc',format:'minidisc',track:'tidepool-dream',color:0x73bfe7,ink:'#55abc8',price:4,liner:'Edition 02 · Reef Prism. Look for the little reflections on the glass after the light moves. A quiet instrumental companion to the water garden, pressed in a translucent blue shell.'}), aviaryCD:Object.freeze({name:'Morning Aviary CD',format:'cd',track:'little-bird-morning',color:0xf3cd6b,ink:'#d8a649',price:5,liner:'Edition 03 · Morning Aviary. A pale gold disc remembers the earliest birdsong before the paths fill with visitors. The tiny printed feather marks an original sanctuary listening edition.'}), lanternCD:Object.freeze({name:'Lantern Archive CD',format:'cd',track:'lantern-garden',color:0xd897c4,ink:'#bb76ad',price:5,liner:'Edition 04 · Lantern Archive. The rose-colored disc is a keepsake for the lamps that turn on at the end of the day. Read the slow instrumental as a companion to the last warm light in the garden.'})
});
export const MEDIA_IDS=Object.freeze(Object.keys(MEDIA_EDITIONS));
export function newMediaCollection(owner){if(typeof owner!=='string'||!owner.length)throw new TypeError('Media collection needs an owner');return{schema:1,owner,unlocked:[],pocketDisc:null,lastCD:null,display:[null,null,null,null]}}
export function readMediaCollection(raw,owner){if(!raw||raw.schema!==1||raw.owner!==owner||!Array.isArray(raw.unlocked)||raw.unlocked.length>MEDIA_IDS.length||new Set(raw.unlocked).size!==raw.unlocked.length||!raw.unlocked.every(id=>MEDIA_IDS.includes(id))||raw.pocketDisc!==null&&(!raw.unlocked.includes(raw.pocketDisc)||MEDIA_EDITIONS[raw.pocketDisc]?.format!=='minidisc')||raw.lastCD!==null&&(!raw.unlocked.includes(raw.lastCD)||MEDIA_EDITIONS[raw.lastCD]?.format!=='cd'))return null;const display=raw.display===undefined?[null,null,null,null]:raw.display;if(!Array.isArray(display)||display.length!==4||display.some(id=>id!==null&&!MEDIA_IDS.includes(id))||new Set(display.filter(Boolean)).size!==display.filter(Boolean).length||display.includes(raw.pocketDisc)&&raw.pocketDisc!==null||display.includes(raw.lastCD)&&raw.lastCD!==null)return null;return{schema:1,owner,unlocked:[...raw.unlocked],pocketDisc:raw.pocketDisc,lastCD:raw.lastCD,display:[...display]}}
export function insertEdition(profile,id,inventory,device){const next=readMediaCollection(profile,profile?.owner),edition=MEDIA_EDITIONS[id];if(!next||!edition||next.display.includes(id)||!Number.isSafeInteger(inventory?.[id])||inventory[id]<1||!POCKET_TRACK_IDS.includes(edition.track))return null;if(device==='pocket'&&edition.format==='minidisc'&&inventory.aquaPlayer===1)next.pocketDisc=id;else if(device==='jukebox'&&edition.format==='cd')next.lastCD=id;else return null;if(!next.unlocked.includes(id))next.unlocked.push(id);return next}

// Shelf objects are the four owner-private authored slots above the guest-room floor.
export const MEDIA_DISPLAY_SLOTS=Object.freeze([-3.25,-2.55,-1.85,-1.15].map((x,i)=>Object.freeze({id:i,x,z:3.76,y:1.54,reach:1.35})));
export function placeMediaEdition(profile,owner,inventory,slot,id,{privateRoom=false,solo=false}={}){
 const next=readMediaCollection(profile,owner);
 if(!next||!privateRoom||!solo||!Number.isInteger(slot)||!MEDIA_DISPLAY_SLOTS[slot])return null;
 if(id===null){if(next.display[slot]===null)return null;next.display[slot]=null;return next}
 if(!MEDIA_IDS.includes(id)||inventory?.[id]!==1||next.display[slot]!==null||next.display.includes(id))return null;
 next.display[slot]=id;
 if(next.pocketDisc===id)next.pocketDisc=null;if(next.lastCD===id)next.lastCD=null;
 return next
}
