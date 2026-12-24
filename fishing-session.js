// FISH-02 foundation, deliberately dormant until an authorized physical site,
// owned equipment adapter and renderer / controls are integrated. No currency,
// real-world animal behavior, saved catch, or inventory changes occur here.
const ID=/^[a-z0-9][a-z0-9._:-]*$/;
const finitePoint=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
const samePoint=(a,b)=>finitePoint(a)&&finitePoint(b)&&Math.hypot(a[0]-b[0],a[1]-b[1])<1e-6;
const near=(a,b)=>finitePoint(a)&&finitePoint(b)&&Math.hypot(a[0]-b[0],a[1]-b[1])<=.55;
export const FISHING_TIMING=Object.freeze({maxStepMs:250,biteDelayMs:1800,biteWindowMs:1200,reelDeadlineMs:5000,reelHoldMs:1600});
/** One session bound to an owner, equipped item and explicitly permitted site.
 * readContext obtains current player pose and gear from a trusted runtime;
 * resolveSite obtains the live authorized zone on every mutation. Neither comes
 * from client packets or menu choices. This does not authorize rewards.
 */
export function createFishingSession({sessionId,ownerId,rodId,siteId,readContext,resolveSite}={}){
 if(![sessionId,ownerId,rodId,siteId].every(v=>typeof v==='string'&&ID.test(v))||typeof readContext!=='function'||typeof resolveSite!=='function')return null;
 const site=resolveSite(siteId),initial=readContext();
 if(!site||site.id!==siteId||!initial||initial.ownerId!==ownerId||initial.rodId!==rodId||initial.regionId!==site.regionId||initial.active!==true||!near(initial.position,site.stand))return null;
 const stand=[...site.stand],originId=site.standAnchorId,venueId=site.venueId,regionId=site.regionId,T=FISHING_TIMING;
 let phase='ready',elapsed=0,reelTime=0,target=null,reason=null;
 const terminal=()=>phase==='released'||phase==='cancelled'||phase==='missed';
 const snapshot=()=>Object.freeze({sessionId,ownerId,rodId,siteId,venueId,regionId,standAnchorId:originId,stand:Object.freeze([...stand]),phase,elapsedMs:elapsed,reelProgress:reelTime/T.reelHoldMs,rodVisible:!terminal(),floatVisible:!!target&&['waiting','bite','reeling'].includes(phase),floatPosition:target?Object.freeze(target.map((v,i)=>v+(stand[i]-v)*Math.min(1,reelTime/T.reelHoldMs))):null,simulatedCatch:phase==='caught',reason,completionId:phase==='released'?sessionId:null});
 const finish=(next,why=null)=>{phase=next;reason=why;return snapshot();};
 const verify=()=>{
  if(terminal())return null;
  const live=resolveSite(siteId),c=readContext();
  if(!live||live.id!==siteId||live.regionId!==regionId||live.venueId!==venueId||live.standAnchorId!==originId||!samePoint(live.stand,stand)||!c||c.active!==true||c.ownerId!==ownerId||c.rodId!==rodId||c.regionId!==regionId||!near(c.position,stand)||(target&&phase!=='caught'&&!live.castAllowed(c.position,target))){finish('cancelled','site-or-player-changed');return null;}
  return {live,c};
 };
 const cast=p=>{if(phase!=='ready')return snapshot();const v=verify();if(!v||!finitePoint(p)||!v.live.castAllowed(v.c.position,p))return snapshot();target=[...p];elapsed=0;phase='waiting';return snapshot();};
 const hook=()=>{if(phase!=='bite'||!verify())return snapshot();phase='reeling';elapsed=0;return snapshot();};
 const tick=(dt,reeling=false)=>{
  if(terminal()||!verify()||!Number.isFinite(dt)||dt<=0||dt>T.maxStepMs||typeof reeling!=='boolean')return snapshot();
  if(phase==='waiting'){elapsed+=dt;if(elapsed>=T.biteDelayMs){phase='bite';elapsed-=T.biteDelayMs;}}
  else if(phase==='bite'){elapsed+=dt;if(elapsed>=T.biteWindowMs)return finish('missed','bite-window-elapsed');}
  else if(phase==='reeling'){
   elapsed+=dt;if(elapsed>T.reelDeadlineMs)return finish('missed','reel-timeout');
   reelTime=Math.max(0,Math.min(T.reelHoldMs,reelTime+(reeling?dt:-dt*.35)));
   if(reelTime>=T.reelHoldMs){phase='caught';elapsed=0;}
  }
  return snapshot();
 };
 const release=()=>{if(phase!=='caught'||!verify())return snapshot();return finish('released');};
 const cancel=()=>terminal()?snapshot():finish('cancelled','player-cancelled');
 return Object.freeze({snapshot,cast,hook,tick,release,cancel});
}
