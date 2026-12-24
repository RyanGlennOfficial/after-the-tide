/** Bounded physical chair placement contract. These authored cells are tested
 * floor sockets, not free placement. Entrances, paths and other objects remain
 * excluded. Existing furnishing moves are free and undoable once. */
export const MINI_CHAIR_ITEM='dollhouse.lot.home.reading-chair';
export const MINI_CHAIR_CELLS=Object.freeze([
 Object.freeze({id:'dollhouse.lot.home.chair-desk',x:-4.3,z:-4.7,approachX:-5.15,approachZ:-4.7}),
 Object.freeze({id:'dollhouse.lot.home.chair-window',x:-3.9,z:-3.25,approachX:-5.15,approachZ:-3.25})
]);
export function defaultDollhouseBuild(){return {itemId:MINI_CHAIR_ITEM,placement:{cellId:MINI_CHAIR_CELLS[0].id,rotation:0},previous:null}}
export function validateChairPlacement(p){
 if(!p||!MINI_CHAIR_CELLS.some(c=>c.id===p.cellId)||!Number.isInteger(p.rotation)||p.rotation<0||p.rotation>3)return null;
 return {cellId:p.cellId,rotation:p.rotation};
}
export function chairPlacementTransform(p){
 const valid=validateChairPlacement(p);if(!valid)return null;
 const cell=MINI_CHAIR_CELLS.find(c=>c.id===valid.cellId);
 return {...valid,x:cell.x,z:cell.z,yaw:valid.rotation*Math.PI/2,approach:{x:cell.approachX,z:cell.approachZ}};
}
const equal=(a,b)=>a?.cellId===b?.cellId&&a?.rotation===b?.rotation;
export function readDollhouseBuild(raw){
 if(!raw||raw.itemId!==MINI_CHAIR_ITEM)return null;
 const placement=validateChairPlacement(raw.placement),previous=raw.previous===null?null:validateChairPlacement(raw.previous);
 if(!placement||raw.previous!==null&&!previous||previous&&equal(placement,previous))return null;
 return {itemId:MINI_CHAIR_ITEM,placement,previous};
}
export function placeDollhouseChair(build,placement){
 const prior=readDollhouseBuild(build),next=validateChairPlacement(placement);
 if(!prior||!next||equal(prior.placement,next))return null;
 return {itemId:MINI_CHAIR_ITEM,placement:next,previous:prior.placement};
}
export function undoDollhouseChair(build){
 const prior=readDollhouseBuild(build);if(!prior?.previous)return null;
 return {itemId:MINI_CHAIR_ITEM,placement:prior.previous,previous:null};
}
