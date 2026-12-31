// Local, bounded world-space museum window. No wallet, save or networking state.
export const HOLO_WINDOW_ID='aero.wildlands.holo-window';
export const HOLO_LIMIT=Object.freeze({x:.55,minY:-.24,maxY:.38});
export function newHoloWindow(){return {x:0,y:0,grabbed:false}}
const finite=n=>typeof n==='number'&&Number.isFinite(n);
export function holoAction(s,action,dx=0,dy=0){
 if(!s||!finite(s.x)||!finite(s.y)||typeof s.grabbed!=='boolean')return null;
 if(action==='reset')return newHoloWindow();
 if(action==='grab')return {...s,grabbed:true};
 if(action==='release')return {...s,grabbed:false};
 if(action!=='move'||!s.grabbed||!finite(dx)||!finite(dy))return null;
 const limit=HOLO_LIMIT;
 return {...s,x:Math.min(limit.x,Math.max(-limit.x,s.x+dx)),y:Math.min(limit.maxY,Math.max(limit.minY,s.y+dy))};
}
