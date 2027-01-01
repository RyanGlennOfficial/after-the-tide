// Original shared device display presets. No gameplay or save state lives here.
export const DEVICE_DISPLAY_MODES=Object.freeze([
 Object.freeze({id:'standard',label:'Standard',background:'#12353e',border:'#93dfe3',text:'#e9fff7',match:'#c5ffbc',adjust:'#f5ead2',title:60,header:43,row:48,footer:40}),
 Object.freeze({id:'contrast',label:'High contrast',background:'#080c12',border:'#ffffff',text:'#ffffff',match:'#ffffff',adjust:'#ffffff',title:60,header:43,row:48,footer:40}),
 Object.freeze({id:'large',label:'Large text',background:'#080c12',border:'#ffffff',text:'#ffffff',match:'#ffffff',adjust:'#ffffff',title:72,header:49,row:61,footer:47})
]);
export function deviceDisplay(mode){return DEVICE_DISPLAY_MODES.find(m=>m.id===mode)||DEVICE_DISPLAY_MODES[0]}
export function nextDeviceDisplay(mode){const i=DEVICE_DISPLAY_MODES.findIndex(m=>m.id===mode);return DEVICE_DISPLAY_MODES[(i+1)%DEVICE_DISPLAY_MODES.length].id}
// Device presentation is a local browser preference, independent of visit saves.
export const DEVICE_DISPLAY_PREF_KEY='ratlaw-museum-display-v1';
export function readDeviceDisplayPreference(storage){try{return deviceDisplay(storage.getItem(DEVICE_DISPLAY_PREF_KEY)).id}catch{return 'standard'}}
export function writeDeviceDisplayPreference(storage,mode){if(!DEVICE_DISPLAY_MODES.some(m=>m.id===mode))return false;try{storage.setItem(DEVICE_DISPLAY_PREF_KEY,mode);return true}catch{return false}}
export function tankReadingText(channel,level,target,matched){return channel.toUpperCase()+'   '+level+' / '+target+'   '+(matched?'OK':'SET')}

// Smaller handset display: shared identity with sizes fitted to the original LCD.
export function signalDisplay(mode,powered){
 const selected=deviceDisplay(mode),large=selected.id==='large';
 if(selected.id==='standard')return {top:powered?'#d4f8ec':'#48665e',bottom:powered?'#72b9af':'#243e3f',border:'#265f63',text:powered?'#194742':'#bdd8cd',title:37,main:54,detail:29,footer:25};
 return {top:selected.background,bottom:selected.background,border:selected.border,text:selected.text,title:large?46:37,main:large?66:54,detail:large?36:29,footer:large?33:25};
}

// Handheld game LCD: keep the same game geometry, add explicit state labels in all skins.
export function handheldDisplay(mode,powered){
 const d=deviceDisplay(mode),large=d.id==='large';
 if(d.id==='standard')return {top:powered?'#d5f7e2':'#53706a',bottom:powered?'#87c3ab':'#294744',border:'#386b64',text:powered?'#173e39':'#d8e9e0',selection:'#246b61',selectedText:'#e4fff2',shape:'#24594e',on:'#e2ffca',off:'#588979',title:42,menu:38,state:30,footer:29,result:53,cell:24};
 return {top:d.background,bottom:d.background,border:d.border,text:d.text,selection:'#ffffff',selectedText:'#080c12',shape:'#ffffff',on:'#ffffff',off:'#080c12',title:large?52:42,menu:large?48:38,state:large?40:30,footer:large?36:29,result:large?62:53,cell:large?31:24};
}
export function handheldStateText(frame){
 if(frame.screen==='tide')return 'TARGET '+(frame.target+1)+' · NET '+(frame.lane+1);
 if(frame.screen==='bubble')return frame.cells.map(v=>v?'ON':'OFF');
 return frame.screen==='off'?'OFF':frame.screen==='menu'?'ON':'';
}

// Prism Relay keeps the true additive color swatch, while labels work without color perception.
export function prismDisplay(mode){
 const d=deviceDisplay(mode),large=d.id==='large';
 return {background:d.id==='standard'?'#112f35':d.background,border:d.id==='standard'?'#96c4c3':d.border,text:d.id==='standard'?'#e5f9f1':d.text,title:large?68:55,channel:large?42:35,detail:large?37:31};
}
export function prismChannelText(levels){return levels.map((on,i)=>['R','G','B'][i]+(on?' ON':' OFF')).join(' · ')}

// Wallpaper pocket return signage and utility HUD use the same device preference.
export function livingDesktopDisplay(mode){
 const d=deviceDisplay(mode),large=d.id==='large',standard=d.id==='standard';
 return {id:d.id,background:standard?'#e9fff7':d.background,text:standard?'#175867':d.text,border:standard?'#175867':d.border,font:large?62:48,signWidth:large?1.95:1.56,hudBackground:standard?'#14576de8':d.background,hudText:standard?'#eaffff':d.text,hudSize:large?19:15};
}
