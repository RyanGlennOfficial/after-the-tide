/** Test-only road/pose contract; deliberately NOT imported by the production game.
 * Rehearses the existing Classic vehicle footprint and local car ownership without
 * activating driving, changing the production map, or writing the player's save. */
import {readPlayerCar} from '../../player-car-state.js';
import {isStableIdentityId} from '../../identity-contract.js';
const FOOTPRINT=Object.freeze({halfWidth:.95,halfLength:2.05}); // existing Classic parking collider
const finite=(...v)=>v.every(Number.isFinite);
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const angle=v=>Math.atan2(Math.sin(v),Math.cos(v));
function poseOK(p){return p&&finite(p.x,p.z,p.yaw)}
function corners(p,w,l){const c=Math.cos(p.yaw),s=Math.sin(p.yaw);return [-1,1].flatMap(a=>[-1,1].map(b=>({x:p.x+a*w*c+b*l*s,z:p.z-a*w*s+b*l*c})))}
function overlap(a,b){const axes=[a.yaw,b.yaw].flatMap(r=>[[Math.cos(r),-Math.sin(r)],[Math.sin(r),Math.cos(r)]]),ac=corners(a,a.halfWidth,a.halfLength),bc=corners(b,b.halfWidth,b.halfLength);return axes.every(([x,z])=>{const p=ac.map(c=>c.x*x+c.z*z),q=bc.map(c=>c.x*x+c.z*z);return Math.max(...p)>=Math.min(...q)&&Math.max(...q)>=Math.min(...p)})}
export function createRehearsalRoad({id,regionId,frame,bounds,parking,obstacles=[]}){
 if(!isStableIdentityId(id)||!isStableIdentityId(regionId)||!frame||!finite(frame.x,frame.y,frame.z,frame.yaw)||!bounds||!finite(bounds.minX,bounds.maxX,bounds.minZ,bounds.maxZ)||bounds.minX>=bounds.maxX||bounds.minZ>=bounds.maxZ||!isStableIdentityId(parking?.id)||!poseOK(parking)||!Array.isArray(obstacles)||!obstacles.every(o=>isStableIdentityId(o.id)&&poseOK(o)&&finite(o.halfWidth,o.halfLength)&&o.halfWidth>0&&o.halfLength>0))throw TypeError('Invalid authored test road/parking/obstacle contract');
 const road={id,regionId,frame:{...frame},bounds:{...bounds},parking:{...parking},obstacles:obstacles.map(o=>({...o}))};if(!rehearsalPoseAllowed(road,parking))throw Error('Test parking anchor is blocked');return road;
}
export function rehearsalPoseAllowed(road,p){if(!road||!poseOK(p))return false;const b=road.bounds;if(!corners(p,FOOTPRINT.halfWidth,FOOTPRINT.halfLength).every(q=>q.x>=b.minX&&q.x<=b.maxX&&q.z>=b.minZ&&q.z<=b.maxZ))return false;return !road.obstacles.some(o=>overlap({...p,...FOOTPRINT},o))}
export function createVehicleRehearsal({car,ownerId,solo,road,prior=null}){
 if(!car||solo!==true||!readPlayerCar(car,ownerId)||!road||!rehearsalPoseAllowed(road,road.parking))return null;
 const recover=!(prior?.carId===car.id&&prior?.ownerId===ownerId&&prior?.routeId===road.id&&rehearsalPoseAllowed(road,prior.pose));const p=recover?road.parking:prior.pose;
 return {carId:car.id,ownerId,routeId:road.id,pose:{x:p.x,z:p.z,yaw:angle(p.yaw)},speed:0,blocked:false,recovered:!!prior&&recover};
}
export function vehicleWorldPose(road,state){if(state?.routeId!==road?.id||!rehearsalPoseAllowed(road,state.pose))return null;let p=state.pose,f=road.frame,c=Math.cos(f.yaw),s=Math.sin(f.yaw);return {x:f.x+p.x*c+p.z*s,y:f.y,z:f.z-p.x*s+p.z*c,yaw:angle(f.yaw+p.yaw),regionId:road.regionId}}
/** Steering and speed in metres/radians/sec, bounded swept substeps. Invalid
 * owner/route/input cannot advance; blocking never teleports or crosses an edge. */
export function stepVehicleRehearsal(road,state,input,seconds,{ownerId,solo}={}){
 if(!state||solo!==true||ownerId!==state.ownerId||state.routeId!==road?.id||!rehearsalPoseAllowed(road,state.pose)||!input||!finite(input.throttle,input.steer,seconds,state.speed)||seconds<0)return state;
 let pose={...state.pose},speed=clamp(state.speed,-1.5,4),blocked=false,remaining=Math.min(seconds,.25),target=clamp(input.throttle,-1,1)*(input.throttle<0?1.5:4),steer=clamp(input.steer,-1,1)*.5;
 if(input.brake===true)target=0;
 while(remaining>1e-8){const dt=Math.min(remaining,1/60),rate=input.brake===true?6:Math.abs(target)<Math.abs(speed)||Math.sign(target)!==Math.sign(speed)?4:3;speed+=clamp(target-speed,-rate*dt,rate*dt);let turn=(speed/2.5)*Math.tan(steer)*dt,yaw=angle(pose.yaw+turn),heading=pose.yaw+turn/2,next={x:pose.x+Math.sin(heading)*speed*dt,z:pose.z+Math.cos(heading)*speed*dt,yaw};if(!rehearsalPoseAllowed(road,next)){blocked=true;speed=0;break}pose=next;remaining-=dt}
 return {...state,pose,speed,blocked};
}
export function rehearsalParked(road,state){if(!road||state?.routeId!==road.id||!rehearsalPoseAllowed(road,state.pose)||!Number.isFinite(state.speed)||Math.abs(state.speed)>.08)return false;return Math.hypot(state.pose.x-road.parking.x,state.pose.z-road.parking.z)<.4&&Math.abs(angle(state.pose.yaw-road.parking.yaw))<.12}
