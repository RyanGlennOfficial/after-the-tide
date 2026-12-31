// Original fixed retro information phone, independent from the player's existing contacts/calls.
export const SIGNAL_PHONE_ID='aero.wildlands.signal-phone';
export const SIGNAL_PHONE_PAGES=Object.freeze(['clock','district','conditions','about']);
export function newSignalPhone(){return {powered:false,page:0}}
export function pressSignalPhone(state,button){
 if(!state||typeof state.powered!=='boolean'||!Number.isInteger(state.page)||state.page<0||state.page>=SIGNAL_PHONE_PAGES.length)return null;
 if(button==='power')return {powered:!state.powered,page:0};
 if(button==='next'&&state.powered)return {powered:true,page:(state.page+1)%SIGNAL_PHONE_PAGES.length};
 return null
}
export function signalPhoneScreen(state,info={}){
 if(!state?.powered)return {title:'AQUA SIGNAL',main:'STANDBY',detail:'Press power',page:'off'};
 const page=SIGNAL_PHONE_PAGES[state.page]||'clock';
 if(page==='clock')return {title:'PARK CLOCK',main:String(info.time||'--:--'),detail:String(info.day||'Park local time'),page};
 if(page==='district')return {title:'DISTRICT',main:String(info.district||'Wildlands'),detail:'Information only · use the map',page};
 if(page==='conditions')return {title:'CONDITIONS',main:String(info.weather||'Unknown'),detail:'In-park simulated weather',page};
 return {title:'AQUA SIGNAL',main:'Museum demo',detail:'Your own phone: X',page}
}
