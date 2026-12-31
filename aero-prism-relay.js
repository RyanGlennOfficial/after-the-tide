// Original museum teaching instrument: additive, not pigment, color mixing.
export const PRISM_RELAY_ID='aero.wildlands.prism-relay';
export const PRISM_CHANNELS=Object.freeze(['red','green','blue']);
const mixtures=Object.freeze(['No light','Red','Green','Yellow','Blue','Magenta','Cyan','White']);
export function newPrismRelay(){return {mask:0}}
export function pressPrismRelay(state,key){
 if(!Number.isInteger(state?.mask)||state.mask<0||state.mask>7)return null;
 if(key==='reset')return newPrismRelay();
 const bit=PRISM_CHANNELS.indexOf(key);
 return bit===-1?null:{mask:state.mask^(1<<bit)}
}
export function prismRelayFrame(state){
 const mask=state.mask,levels=PRISM_CHANNELS.map((_,i)=>Boolean(mask&(1<<i)));
 return {levels,label:mixtures[mask],color:'#'+levels.map(v=>v?'ff':'00').join(''),detail:mask===0?'Add one channel':mask===7?'All three lights make white':'Light adds, unlike paint'};
}
