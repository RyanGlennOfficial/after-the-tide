// Original shared device display presets. No gameplay or save state lives here.
export const DEVICE_DISPLAY_MODES=Object.freeze([
 Object.freeze({id:'standard',label:'Standard',background:'#12353e',border:'#93dfe3',text:'#e9fff7',match:'#c5ffbc',adjust:'#f5ead2',title:60,header:43,row:48,footer:40}),
 Object.freeze({id:'contrast',label:'High contrast',background:'#080c12',border:'#ffffff',text:'#ffffff',match:'#ffffff',adjust:'#ffffff',title:60,header:43,row:48,footer:40}),
 Object.freeze({id:'large',label:'Large text',background:'#080c12',border:'#ffffff',text:'#ffffff',match:'#ffffff',adjust:'#ffffff',title:72,header:49,row:61,footer:47})
]);
export function deviceDisplay(mode){return DEVICE_DISPLAY_MODES.find(m=>m.id===mode)||DEVICE_DISPLAY_MODES[0]}
export function nextDeviceDisplay(mode){const i=DEVICE_DISPLAY_MODES.findIndex(m=>m.id===mode);return DEVICE_DISPLAY_MODES[(i+1)%DEVICE_DISPLAY_MODES.length].id}
export function tankReadingText(channel,level,target,matched){return channel.toUpperCase()+'   '+level+' / '+target+'   '+(matched?'OK':'SET')}

// Smaller handset display: shared identity with sizes fitted to the original LCD.
export function signalDisplay(mode,powered){
 const selected=deviceDisplay(mode),large=selected.id==='large';
 if(selected.id==='standard')return {top:powered?'#d4f8ec':'#48665e',bottom:powered?'#72b9af':'#243e3f',border:'#265f63',text:powered?'#194742':'#bdd8cd',title:37,main:54,detail:29,footer:25};
 return {top:selected.background,bottom:selected.background,border:selected.border,text:selected.text,title:large?46:37,main:large?66:54,detail:large?36:29,footer:large?33:25};
}
