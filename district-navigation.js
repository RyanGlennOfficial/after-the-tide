// Runtime promenade geometry derives from the ordered authored district list.
// No coordinates, counts, or compatibility aliases are invented for future districts.
const THEMES=Object.freeze({zoo:0,aviary:1,water:2,cave:3,night:4});
const INDOOR=[0,.14,.72,.82,0];
export function promenadeLocation(zones,Z){
  if(!Number.isFinite(Z))return null;
  for(let i=0;i<zones.length;i++){
    const v=zones[i],next=zones[i+1];
    if(Z>=v.a&&Z<=v.b)return {i,y:v.y};
    if(next&&Z>v.b&&Z<next.a){
      const t=(Z-v.b)/(next.a-v.b);
      return {i:t<.5?i:i+1,y:v.y+(next.y-v.y)*t};
    }
  }
  return null;
}
export function promenadeConnectorCenter(zones,Z){
  for(let i=0;i<zones.length-1;i++){
    const a=zones[i],b=zones[i+1];
    if(Z>a.b&&Z<b.a){
      const t=(Z-a.b)/(b.a-a.b);
      return (a.w-5.5)*(1-t)+(b.w-5.5)*t;
    }
  }
  return null;
}
export function districtAcousticIndex(region){
  return Object.hasOwn(THEMES,region?.theme)?THEMES[region.theme]:THEMES.zoo;
}
export function districtIndoorFraction(region){
  return INDOOR[districtAcousticIndex(region)];
}
export function promenadeIndoorFraction(zones,Z,index){
  for(let i=0;i<zones.length-1;i++){
    const a=zones[i],b=zones[i+1];
    if(Z>a.b&&Z<b.a){
      const t=(Z-a.b)/(b.a-a.b),inside=districtIndoorFraction(a);
      return inside+(districtIndoorFraction(b)-inside)*t;
    }
  }
  return districtIndoorFraction(zones[index]);
}

// The Observatory has a distinctive authored side-connector arrival approach.
// Its legacy geometry belongs to that district, not the last entry in the map.
// Other districts use their own authored geometry; do not invent a matching spur.
export function districtArrivalSpurPoints(region,side){
  if(region?.id!=='celestial-observatory'||(side!==-1&&side!==1))return [];
  return [[side*(region.w-5.5),region.a+.6],[side*18,region.a+6],[side*11,region.a+12],[0,region.a+17]];
}
