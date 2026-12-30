// Original fictional wildlife models for explicitly authored bubble exhibits.
// Does not alter real habitat animals, collision, visitor state, or save data.
import {createAeroBubbleMaterial} from './aero-bubble-material.js?v=ratlaw-aero2';
export const AERO_WILDLIFE_BUBBLE_ID='aero.bubble.wildlife';
const SPECIES=Object.freeze(['fish','jelly','penguin']);
const TAU=2*Math.PI;
export function sampleWildlifeBubble(time,{species='fish',radius=.48,period=12,offset=0}={}){
 if(!SPECIES.includes(species)||!Number.isFinite(time)||!Number.isFinite(radius)||radius<.35||radius>.65||!Number.isFinite(period)||period<8||period>30||!Number.isFinite(offset))throw new Error('Invalid authored bubble wildlife lane');
 const phase=((time/period+offset)%1+1)%1*TAU;
 // Distinct authored motions without changing the existing bounded swept volume.
 const point=t=>{const p=species==='fish'?t+.14*Math.sin(t):species==='jelly'?t-.12*Math.sin(t*2):t;
   const y=species==='jelly'?.25*Math.sin(p*2):species==='penguin'?.21*Math.sin(p):.12*Math.sin(p*2);
   return [radius*1.85*Math.cos(p),radius*y,Math.sin(p)>=0?radius*.09*Math.sin(p):radius*1.68*Math.sin(p)]};
 const position=point(phase),after=point(phase+.002),distance=Math.hypot(...position),nextDistance=Math.hypot(...after);
 const inside=distance<radius*.7;
 const approach=inside?'Crossing':distance>radius*1.25?'Circling':nextDistance<distance?'Approaching':'Departing';
 return {position,heading:Math.atan2(-(after[2]-position[2]),after[0]-position[0]),inside,approach};
}
export function createAeroWildlifeBubble(THREE,{species='fish',compatibleSpecies=[species],radius=.48,period=12,offset=0,lowCost=false}={}){
 if(!SPECIES.includes(species)||!Array.isArray(compatibleSpecies)||!compatibleSpecies.includes(species))throw new Error('Wildlife is not compatible with authored bubble volume');
 sampleWildlifeBubble(0,{species,radius,period,offset});
 const root=new THREE.Group();root.name=AERO_WILDLIFE_BUBBLE_ID+'.'+species;root.userData={featureId:root.name,fictional:true,compatibleSpecies:[...compatibleSpecies],radius};
 const fineFilm=createAeroBubbleMaterial(THREE,{lowCost}),economyFilm=lowCost?fineFilm:createAeroBubbleMaterial(THREE,{lowCost:true});
 const fineGeometry=new THREE.SphereGeometry(radius,lowCost?12:24,lowCost?8:16),economyGeometry=lowCost?fineGeometry:new THREE.SphereGeometry(radius,12,8);
 let film=fineFilm,highDetail=!lowCost;
 const shell=new THREE.Mesh(fineGeometry,film.material);shell.name='authored transparent wildlife bubble';shell.renderOrder=3;root.add(shell);
 const actor=new THREE.Group();actor.name='fantasy '+species;root.add(actor);
 const mat=(color)=>new THREE.MeshStandardMaterial({color,roughness:.36,metalness:.04});
 const skin=mat(species==='fish'?0x1db7c7:species==='jelly'?0xd695dd:0x294862),white=mat(0xecfbf6),orange=mat(0xf2aa38),eye=mat(0x192b3e);
 const sphere=new THREE.SphereGeometry(1,lowCost?8:12,lowCost?6:8);
 function part(name,material,pos,scale){const m=new THREE.Mesh(sphere,material);m.name=name;m.position.set(...pos);m.scale.set(...scale);actor.add(m);return m}
 let limbs=[];
 if(species==='fish'){
  part('body',skin,[0,0,0],[.18,.095,.075]);limbs=[part('tail',skin,[-.18,0,0],[.09,.095,.025])];part('dorsal',white,[0,.09,0],[.075,.055,.021]);for(const side of [-1,1])part('eye',eye,[.10,.025,side*.062],[.018,.018,.018]);
 }else if(species==='jelly'){
  part('bell',skin,[0,.05,0],[.14,.10,.14]);part('underside',white,[0,-.02,0],[.10,.025,.10]);for(let i=0;i<(lowCost?3:5);i++){const a=i*TAU/(lowCost?3:5);limbs.push(part('tentacle '+i,skin,[Math.cos(a)*.073,-.13,Math.sin(a)*.073],[.019,.10,.019]));}
 }else{
  part('body',skin,[0,-.015,0],[.115,.19,.105]);part('belly',white,[.075,-.03,0],[.07,.135,.085]);part('head',skin,[.015,.16,0],[.09,.084,.083]);part('beak',orange,[.108,.16,0],[.056,.025,.036]);for(const side of [-1,1]){part('eye',eye,[.051,.18,side*.068],[.016,.016,.016]);limbs.push(part('flipper '+side,skin,[0,-.015,side*.105],[.055,.115,.026]));part('foot',orange,[.055,-.18,side*.053],[.06,.024,.042]);}
 }
 let time=0,state=sampleWildlifeBubble(0,{species,radius,period,offset});
 const pose=still=>{state=sampleWildlifeBubble(time,{species,radius,period,offset});actor.position.set(...state.position);actor.rotation.y=state.heading;
  actor.rotation.z=still?0:species==='penguin'?.14*Math.sin(time*2):species==='fish'?.09*Math.sin(time*5):0;
  const pulse=still||species!=='jelly'?0:.08*Math.sin(time*3);actor.scale.set(1+pulse,1-pulse,1+pulse);
  for(let i=0;i<limbs.length;i++)limbs[i].rotation.z=still?0:Math.sin(time*(species==='fish'?9:species==='jelly'?3:4)+i)*(species==='fish'?.33:.20);
 };
 pose(false);
 root.wildlifeBubble={id:root.name,shell,actor,get film(){return film},get highDetail(){return highDetail},setHighDetail(high){highDetail=!!high&&!lowCost;film=highDetail?fineFilm:economyFilm;shell.material=film.material;shell.geometry=highDetail?fineGeometry:economyGeometry;},get time(){return time},get inside(){return state.inside},get approach(){return state.approach},tick(dt,{visible=true,reducedMotion=false}={}){if(!visible||!Number.isFinite(dt)||dt<=0)return;if(!reducedMotion)time=(time+Math.min(dt,.25))%period;film.advance(dt,{reducedMotion});pose(reducedMotion)},reset(){time=0;fineFilm.reset();economyFilm.reset();pose(true)}};
 return root;
}
