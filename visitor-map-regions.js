// Visitor-map presentation only: no movement, geometry generation, routes or saves.
// Classic map-specific artwork is explicitly keyed by region identity so insertion/reordering
// cannot turn a new region into a Classic district or imply that it has facilities.
const CLASSIC_MAP_REGIONS = Object.freeze({
  wildlands: Object.freeze({legacyId:'zone-0',fill:'#c8d3a8',sidePaths:true,connectorTo:'great-aviary',bridge:true}),
  'great-aviary':Object.freeze({legacyId:'zone-1',fill:'#b9ceb4',sidePaths:true,connectorTo:'world-ocean'}),
  'world-ocean':Object.freeze({legacyId:'zone-2',fill:'#b9d4d4',sidePaths:true,connectorTo:'hidden-kingdom',exhibitFill:'#528994'}),
  'hidden-kingdom':Object.freeze({legacyId:'zone-3',fill:'#cabfae',sidePaths:true,connectorTo:'celestial-observatory',exhibitFill:'#867361'}),
  'celestial-observatory':Object.freeze({legacyId:'zone-4',fill:'#bac4d4',exhibitFill:'#67778d',skyDisplay:true})
});
const LEGACY_EXTENT=Object.freeze({minX:-78,maxX:78,minZ:-48,maxZ:870});
function finite(v){return Number.isFinite(v)}
function pointIn(bounds,p){return p&&finite(p.x)&&finite(p.z)&&p.x>=bounds.minX&&p.x<=bounds.maxX&&p.z>=bounds.minZ&&p.z<=bounds.maxZ}
function regionBounds(region){
  if(!region||typeof region.id!=='string'||!region.id||typeof region.name!=='string'||!region.name.trim())return null;
  const b=region.bounds||{minX:-region.w,maxX:region.w,minZ:region.a,maxZ:region.b};
  return [b.minX,b.maxX,b.minZ,b.maxZ].every(finite)&&b.maxX>b.minX&&b.maxZ>b.minZ?
    {minX:b.minX,maxX:b.maxX,minZ:b.minZ,maxZ:b.maxZ}:null;
}
function levelLabel(y){return y>=15?'HILLTOP LEVEL':y<=-12?'LOWER CAVERNS':y<0?'LOWER GALLERY':'GROUND LEVEL'}
export function buildVisitorMapRegions(regions,courtsByIndex=[]){
  const result=[],ids=new Set();
  for(const [zone,region] of regions.entries()){
    const bounds=regionBounds(region);
    if(!bounds||ids.has(region.id))continue;
    ids.add(region.id);
    const classic=CLASSIC_MAP_REGIONS[region.id];
    const mapSpec=region.mapPresentation||{};
    const centerX=(bounds.minX+bounds.maxX)/2,centerZ=(bounds.minZ+bounds.maxZ)/2;
    // Known Classic entry markers keep their exact positions. Future destinations are
    // displayed but not actionable until a point is authored and inside that region.
    const preferred=classic?{x:0,z:bounds.minZ+8}:mapSpec.destination;
    const markable=!!pointIn(bounds,preferred);
    const height=finite(region.y)?region.y:0;
    const courts=(Array.isArray(courtsByIndex[zone])?courtsByIndex[zone]:[]).filter(c=>c&&typeof c.name==='string'&&finite(c.center)&&c.center>=bounds.minZ&&c.center<=bounds.maxZ);
    result.push({id:region.id,name:region.name,zone,bounds,centerX,centerZ,fill:classic?.fill||'#dfd8c5',
      levelLabel:typeof mapSpec.levelLabel==='string'&&mapSpec.levelLabel.trim()?mapSpec.levelLabel:classic?levelLabel(height):'',
      mainPath:!!classic,sidePaths:!!classic?.sidePaths,connectorTo:classic?.connectorTo&&classic.connectorTo===regions[zone+1]?.id?classic.connectorTo:null,bridge:!!classic?.bridge,courts,
      quickTravel:!!classic,marker:{id:'region:'+region.id,legacyId:classic?.legacyId||null,regionId:region.id,name:region.name,zone,kind:'region',markable,x:markable?preferred.x:centerX,z:markable?preferred.z:centerZ}});
  }
  return result;
}
export function mapExhibitPresentation(regionId){
  const style=CLASSIC_MAP_REGIONS[regionId];
  return {fill:style?.exhibitFill||'#799465',skyDisplay:!!style?.skyDisplay};
}
export function mapProjection(regions,objects=[]){
  let {minX,maxX,minZ,maxZ}=LEGACY_EXTENT;
  for(const {bounds:b} of regions){minX=Math.min(minX,b.minX);maxX=Math.max(maxX,b.maxX);minZ=Math.min(minZ,b.minZ);maxZ=Math.max(maxZ,b.maxZ)}
  for(const o of objects)if(finite(o?.x)&&finite(o?.z)){minX=Math.min(minX,o.x-12);maxX=Math.max(maxX,o.x+12);minZ=Math.min(minZ,o.z-12);maxZ=Math.max(maxZ,o.z+12)}
  // Keep the exact Classic scale; bound the texture height even for longer authored maps.
  const sx=Math.min(5.25,850/(maxX-minX)),sz=Math.min(1.87,(4096-182)/(maxZ-minZ)),w=1000,ox=w/2-(minX+maxX)/2*sx,oy=94+maxZ*sz,h=Math.max(1930,Math.ceil(oy-minZ*sz+88));
  return {w,h,sx,sz,ox,oy,minX,maxX,minZ,maxZ};
}

// Keep Classic click-to-nearest behavior. In a displayed-only district do not
// silently select a distant actionable destination from some *other* district.
// Its own public attractions may still be selected; the non-actionable region
// marker itself is returned to the caller to provide the normal refusal notice.
export function pickVisitorMapEntry(entries,regions,x,z,projection){
  if(!finite(x)||!finite(z)||!finite(projection?.sx)||!finite(projection?.sz)||projection.sx<=0||projection.sz<=0)return null;
  const mapOnly=regions.find(r=>r.marker?.markable===false&&pointIn(r.bounds,{x,z}));
  const eligible=entries.filter(e=>finite(e.x)&&finite(e.z)&&(mapOnly?e.regionId===mapOnly.id:e.markable!==false));
  let closest=null,distance=Infinity;
  for(const e of eligible){const d=Math.hypot((e.x-x)*projection.sx,(e.z-z)*projection.sz);if(d<distance){closest=e;distance=d;}}
  return closest||mapOnly?.marker||null;
}

// The original portrait brochure has a 308×595pt image box at (143,80).
// Preserve the established Classic layout exactly; fit later map proportions
// inside the same box without stretching the authored geography.
export function brochureMapPlacement(width,height){
  if(!finite(width)||!finite(height)||width<=0||height<=0)throw new TypeError('Map brochure requires positive image dimensions');
  if(width===1000&&height===1930)return {width:308,height:595,x:143,y:80};
  const scale=Math.min(308/width,595/height),w=width*scale,h=height*scale;
  return {width:w,height:h,x:143+(308-w)/2,y:80+(595-h)/2};
}

export function mapFocusScrollTop(region,projection,canvasHeight,viewHeight){
 if(!region||!finite(region.centerZ)||!finite(projection?.oy)||!finite(projection?.sz)||!finite(projection?.h)||projection.h<=0||!finite(canvasHeight)||canvasHeight<=0||!finite(viewHeight)||viewHeight<=0)return 0;
 return Math.max(0,Math.min(Math.max(0,canvasHeight-viewHeight),(projection.oy-region.centerZ*projection.sz)*canvasHeight/projection.h-viewHeight/2));
}
// Only interactive high-detail text uses collision suppression; the printed and
// folded map retain their original artwork. Priority follows insertion order.
export function createMapLabelPlacer(){
 const used=[];
 return (x,y,width,height)=>{if(![x,y,width,height].every(finite)||width<=0||height<=0)return false;const r={l:x-width/2-3,r:x+width/2+3,t:y-height-3,b:y+4};if(used.some(a=>a.l<r.r&&r.l<a.r&&a.t<r.b&&r.t<a.b))return false;used.push(r);return true};
}
