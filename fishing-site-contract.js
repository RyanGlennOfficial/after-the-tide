// FISH-01: dormant, reusable permitted fishing-site contract. No production
// site has been authored. A water surface alone is never permission to fish.
const ID=/^[a-z0-9][a-z0-9._:-]*$/;
const rect = r => r && ['minX','maxX','minZ','maxZ'].every(k=>Number.isFinite(r[k]))&&r.minX<r.maxX&&r.minZ<r.maxZ;
const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
const inside=(p,b)=>p[0]>=b.minX&&p[0]<=b.maxX&&p[1]>=b.minZ&&p[1]<=b.maxZ;
const overlap=(a,b)=>a.minX<=b.maxX&&a.maxX>=b.minX&&a.minZ<=b.maxZ&&a.maxZ>=b.minZ;
// Inclusive slab intersection: even a narrow no-cast strip cannot be skipped
// between sampled movement points.
const crosses=(a,b,r)=>{let lo=0,hi=1;for(const [j,min,max] of [[0,r.minX,r.maxX],[1,r.minZ,r.maxZ]]){const d=b[j]-a[j];if(d===0){if(a[j]<min||a[j]>max)return false;continue;}let u=(min-a[j])/d,v=(max-a[j])/d;if(u>v)[u,v]=[v,u];lo=Math.max(lo,u);hi=Math.min(hi,v);if(lo>hi)return false;}return true;};
const samples=(a,b,fn)=>{const n=Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.15));if(n>10000)return false;for(let j=0;j<=n;j++)if(!fn([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]))return false;return true;};
const validRectIn=(b,r)=>rect(b)&&inside([b.minX,b.minZ],r)&&inside([b.maxX,b.maxZ],r);

/** Resolve stable authored anchors at their CURRENT locations, validating the
 * approach path against the runtime walkable callback. Local cast/water bounds
 * are relative to the stand anchor; moving/reordering a region preserves IDs.
 * Restricted water and navigation exclusions are world-space rectangles from
 * the current map. For safety, entire permitted water and cast line must avoid
 * them. These must be explicitly supplied, even if empty for a dedicated pool.
 */
export function resolveFishingSite(site,graph,{walkable,restrictedWater}={}){
 if(!site||site.permission!=='recreational-catch-release'||!['id','regionId','venueId','entryAnchorId','standAnchorId'].every(k=>typeof site[k]==='string'&&ID.test(site[k]))||site.entryAnchorId===site.standAnchorId||typeof walkable!=='function'||!Array.isArray(restrictedWater)||restrictedWater.some(b=>!rect(b)))return null;
 const region=graph?.getRegion?.(site.regionId),entry=graph?.getAnchor?.(site.entryAnchorId),stand=graph?.getAnchor?.(site.standAnchorId);
 if(!region||region.access!=='public'||!entry||!stand||entry.regionId!==region.id||stand.regionId!==region.id||entry.access!=='public'||stand.access!=='public'||stand.metadata?.fishingVenueId!==site.venueId||stand.metadata?.fishingPermission!==site.permission||entry.metadata?.fishingVenueId!==site.venueId||!rect(site.waterLocal))return null;
 const e=[entry.position.x,entry.position.z],s=[stand.position.x,stand.position.z],local=p=>[s[0]+p[0],s[1]+p[1]],b=site.waterLocal,water={minX:s[0]+b.minX,maxX:s[0]+b.maxX,minZ:s[1]+b.minZ,maxZ:s[1]+b.maxZ};
 if(!Array.isArray(site.routeLocal)||site.routeLocal.some(p=>!point(p))||!validRectIn(water,region.bounds)||inside(s,water)||restrictedWater.some(b=>overlap(water,b)))return null;
 const route=[e,...site.routeLocal.map(local),s];if(!route.every(p=>inside(p,region.bounds)&&!inside(p,water)&&!restrictedWater.some(b=>inside(p,b))&&walkable(...p)))return null;
 for(let i=1;i<route.length;i++)if([water,...restrictedWater].some(b=>crosses(route[i-1],route[i],b))||!samples(route[i-1],route[i],p=>inside(p,region.bounds)&&walkable(...p)))return null;
 const castAllowed=(origin,target)=>point(origin)&&point(target)&&Math.hypot(origin[0]-s[0],origin[1]-s[1])<=.55&&walkable(...origin)&&inside(target,water)&&!restrictedWater.some(b=>crosses(origin,target,b))&&inside(origin,region.bounds);
 return Object.freeze({id:site.id,regionId:site.regionId,venueId:site.venueId,entryAnchorId:entry.id,standAnchorId:stand.id,entry:Object.freeze(e),stand:Object.freeze(s),water:Object.freeze(water),route:Object.freeze(route.map(p=>Object.freeze(p))),castAllowed});
}
