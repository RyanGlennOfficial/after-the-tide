import assert from 'node:assert/strict';
import {districtPopulationProfile,socialQuestIdentity,groundskeeperIdentity,districtSocialCourts} from '../district-population.js';
const regions=['wildlands','great-aviary','world-ocean','hidden-kingdom','celestial-observatory'].map((id,i)=>({id,a:i*100,b:i*100+90}));
const names=[['Rowan','Beatrice','Hugo','Wren'],['Lark','Sylvia','Owen','Fern'],['Marina','Felix','Pearl','Kai'],['Hazel','Silas','Opal','Rory'],['Vega','Clara','Atlas','Celeste']];
for(const [i,region] of regions.entries()){
 const p=districtPopulationProfile(region);
 for(let j=0;j<4;j++)assert.deepEqual(socialQuestIdentity(region,p,{type:'photo'},j),{id:'social-'+i+'-'+j,name:names[i][j],seed:101+i*9+j});
 assert.equal(groundskeeperIdentity(p).seed,800+i);
}
const future={id:'sixth-garden',a:900,b:1000,population:{routines:true,schedule:true,groundskeeper:{name:'Sage',seed:1850},socialQuests:[{type:'photo',id:'garden-photo',name:'Rose',seed:1851},{type:'read',id:'garden-display',name:'Ivy',seed:1852}]}};
const p=districtPopulationProfile(future);
assert.equal(districtPopulationProfile({id:'empty-region'}),null);
assert.deepEqual(districtSocialCourts(future,p,undefined),[{center:950}]);
assert.deepEqual(groundskeeperIdentity(p),{name:'Sage',seed:1850});
assert.equal(socialQuestIdentity(future,p,{type:'photo'},99).id,'social-sixth-garden-garden-photo');
assert.equal(socialQuestIdentity({...future,a:1100,b:1200},p,{type:'photo'},1).id,'social-sixth-garden-garden-photo');
assert.equal(socialQuestIdentity(future,p,{type:'quiz'},3),null);
assert.ok(!p.duck&&!p.wish&&!p.secret&&!p.astro);
assert.throws(()=>districtPopulationProfile({...future,population:{socialQuests:[{type:'photo',id:'nope',name:'Rose',seed:1},{type:'read',id:'nope',name:'Ivy',seed:2}]}}));
console.log('PASS stable Classic identities and explicit future district population profile');
