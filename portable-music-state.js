// Ratlaw's four existing original sanctuary themes. IDs stay stable even
// if display titles or the physical jukebox implementation change.
export const POCKET_TRACK_IDS=Object.freeze(['willow-waltz','little-bird-morning','tidepool-dream','lantern-garden']);
export const pocketTrackIndex=id=>POCKET_TRACK_IDS.indexOf(id);
const validId=id=>POCKET_TRACK_IDS.includes(id);
export function newPocketProfile(owner){
 if(typeof owner!=='string'||!owner.length)throw new TypeError('Pocket music needs an owner');
 return {schema:1,owner,playlist:[...POCKET_TRACK_IDS],selected:POCKET_TRACK_IDS[0],shuffle:false,volume:1};
}
export function readPocketProfile(raw,owner){
 if(!raw||raw.schema!==1||raw.owner!==owner||!Array.isArray(raw.playlist)||raw.playlist.length<1||raw.playlist.length>POCKET_TRACK_IDS.length||!raw.playlist.every(validId)||new Set(raw.playlist).size!==raw.playlist.length||!raw.playlist.includes(raw.selected)||typeof raw.shuffle!=='boolean'||!Number.isFinite(raw.volume)||raw.volume<0||raw.volume>1)return null;
 return {schema:1,owner,playlist:[...raw.playlist],selected:raw.selected,shuffle:raw.shuffle,volume:raw.volume};
}
export function revisePocketProfile(profile,action,id){
 const next=readPocketProfile(profile,profile?.owner);if(!next)return null;
 const i=next.playlist.indexOf(id);
 switch(action){
  case 'select':if(i<0)return null;next.selected=id;break;
  case 'add':if(!validId(id)||i>=0)return null;next.playlist.push(id);break;
  case 'remove':if(i<0||next.playlist.length===1)return null;next.playlist.splice(i,1);if(next.selected===id)next.selected=next.playlist[Math.min(i,next.playlist.length-1)];break;
  case 'earlier':case 'later':{const j=i+(action==='earlier'?-1:1);if(i<0||j<0||j>=next.playlist.length)return null;[next.playlist[i],next.playlist[j]]=[next.playlist[j],next.playlist[i]];break}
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
