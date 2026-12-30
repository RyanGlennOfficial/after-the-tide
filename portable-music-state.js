// Ratlaw's four existing original sanctuary themes. IDs stay stable even
// if display titles or the physical jukebox implementation change.
export const POCKET_TRACK_IDS=Object.freeze(['willow-waltz','little-bird-morning','tidepool-dream','lantern-garden']);
export const pocketTrackIndex=id=>POCKET_TRACK_IDS.indexOf(id);
const validId=id=>POCKET_TRACK_IDS.includes(id);
// The shell and wrist strap replace the same owned player's appearance;
// they never create a second device, transaction, or soundtrack.
export const POCKET_SHELLS=Object.freeze(['aqua','lime','chrome','pink']);
export const POCKET_WEAR=Object.freeze(['hand','wrist']);
export const POCKET_SHELL_COLORS=Object.freeze({aqua:{body:0x35b9d4,glass:0x94fff1,ink:'#318eaa'},lime:{body:0x8fc748,glass:0xdfff9b,ink:'#78a940'},chrome:{body:0xb6cad0,glass:0xc8f4f7,ink:'#9baeb7'},pink:{body:0xd978ae,glass:0xffcce9,ink:'#c05c9c'}});
const validShell=v=>POCKET_SHELLS.includes(v),validWear=v=>POCKET_WEAR.includes(v);
export function newPocketProfile(owner){
 if(typeof owner!=='string'||!owner.length)throw new TypeError('Pocket music needs an owner');
 return {schema:1,owner,playlist:[...POCKET_TRACK_IDS],selected:POCKET_TRACK_IDS[0],shuffle:false,volume:1,shell:'aqua',wear:'hand'};
}
export function readPocketProfile(raw,owner){
 if(!raw||raw.schema!==1||raw.owner!==owner||!Array.isArray(raw.playlist)||raw.playlist.length<1||raw.playlist.length>POCKET_TRACK_IDS.length||!raw.playlist.every(validId)||new Set(raw.playlist).size!==raw.playlist.length||!raw.playlist.includes(raw.selected)||typeof raw.shuffle!=='boolean'||!Number.isFinite(raw.volume)||raw.volume<0||raw.volume>1||raw.shell!==undefined&&!validShell(raw.shell)||raw.wear!==undefined&&!validWear(raw.wear))return null;
 return {schema:1,owner,playlist:[...raw.playlist],selected:raw.selected,shuffle:raw.shuffle,volume:raw.volume,shell:raw.shell??'aqua',wear:raw.wear??'hand'};
}
export function revisePocketProfile(profile,action,id){
 const next=readPocketProfile(profile,profile?.owner);if(!next)return null;
 const i=next.playlist.indexOf(id);
 switch(action){
  case 'select':if(i<0)return null;next.selected=id;break;
  case 'add':if(!validId(id)||i>=0)return null;next.playlist.push(id);break;
  case 'remove':if(i<0||next.playlist.length===1)return null;next.playlist.splice(i,1);if(next.selected===id)next.selected=next.playlist[Math.min(i,next.playlist.length-1)];break;
  case 'earlier':case 'later':{const j=i+(action==='earlier'?-1:1);if(i<0||j<0||j>=next.playlist.length)return null;[next.playlist[i],next.playlist[j]]=[next.playlist[j],next.playlist[i]];break}
  case 'shell':if(!validShell(id))return null;next.shell=id;break;
  case 'wear':if(!validWear(id))return null;next.wear=id;break;
  case 'shuffle':next.shuffle=!next.shuffle;break;
  case 'volume':if(!Number.isFinite(id)||id<0||id>1)return null;next.volume=id;break;
  default:return null;
 }
 return next;
}
export function nextPocketTrack(profile,current,direction=1,random=Math.random){
 const tracks=profile?.playlist;if(!Array.isArray(tracks)||!tracks.length)return null;
 const i=tracks.indexOf(current);if(i<0)return tracks[0];
 if(profile.shuffle&&direction>0&&tracks.length>1){const others=tracks.filter(id=>id!==current),n=Number(random());return others[Math.min(others.length-1,Math.max(0,Math.floor((Number.isFinite(n)?n:0)*others.length)))]}
 return tracks[(i+(direction<0?-1:1)+tracks.length)%tracks.length];
}
