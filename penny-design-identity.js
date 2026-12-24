// Frozen authored collections: the historical ID, art index and machine aliases
// refer to content, not the current index or coordinates of the district.
const CLASSIC=Object.freeze({
 wildlands:{alias:0,names:['Elephant','Giraffe','Red panda','Lion','Farmyard rabbit','Oak leaf','Wildlands trail','Sanctuary gate']},
 'great-aviary':{alias:1,names:['Hummingbird','Macaw','Owl','Flamingo','Feather','Canopy arch','Birdsong','Flight']},
 'world-ocean':{alias:2,names:['Sea otter','Penguin','Shark','Jellyfish','Sea star','Coral','Kelp forest','Ocean window']},
 'hidden-kingdom':{alias:3,names:['Bat','Snake','Gecko','Frog','Fossil','Lantern','Cave arch','Night moth']},
 'celestial-observatory':{alias:4,names:['Moon','Saturn','Jupiter','Orion','Telescope','ISS','Star cluster','Under the stars']}
});
const EXPANSION=Object.freeze({
 'W-065':{id:'P41',name:'Prairie bison',index:40},
 'W-066':{id:'P42',name:'Red-tailed hawk',index:41},
 'W-067':{id:'P43',name:'Pacific octopus',index:42},
 'W-068':{id:'P44',name:'Honeybee',index:43}
});
export function classicPennyPress(regionId,slot,zone){
 const content=Object.hasOwn(CLASSIC,regionId)?CLASSIC[regionId]:null;
 if(!content||![0,1].includes(slot))return null;
 const id='penny-'+content.alias+'-'+slot;
 const designs=content.names.slice(slot*4,slot*4+4).map((name,j)=>{const index=content.alias*8+slot*4+j;return {id:'P'+String(index+1).padStart(2,'0'),name,zone,machine:id,index,price:j===3?2:1,rare:j===3}});
 return {id,designs};
}
export function expansionPennyDesign(wildlifeId,zone,machine){
 const spec=Object.hasOwn(EXPANSION,wildlifeId)?EXPANSION[wildlifeId]:null;
 return spec?{...spec,zone,machine,price:2,rare:true,expansion:true}:null;
}
