// Three original transparent person symbols for Ratlaw's physical museum exhibit.
// A choice is local to the exhibit, not the player's identity or a purchase.
export const AVATAR_SYMBOL_ID='aero.museum.avatar-signals';
export const AVATAR_SYMBOLS=Object.freeze([
 Object.freeze({id:'welcome',label:'Welcome',color:0x78e2de,accent:0xd9fff2,pose:.95}),
 Object.freeze({id:'explore',label:'Explore',color:0xa5cfff,accent:0xe7f4ff,pose:1.85}),
 Object.freeze({id:'care',label:'Care',color:0xa6ecc0,accent:0xe9ffcb,pose:1.25})
]);
export function createAvatarSymbols(THREE){
 const root=new THREE.Group();root.name=AVATAR_SYMBOL_ID;
 const bodyGeo=new THREE.SphereGeometry(1,14,10),baseGeo=new THREE.CylinderGeometry(.18,.20,.07,20),face=new THREE.MeshStandardMaterial({color:0x164755,roughness:.42});
 const figures=[];let choice=null;
 function shape(p,material,x,y,z,sx,sy,sz){const m=new THREE.Mesh(bodyGeo,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);p.add(m);return m}
 for(const [i,s] of AVATAR_SYMBOLS.entries()){
  const group=new THREE.Group();group.position.set((i-1)*.57,0,0);group.name=s.label+' original glass figure';root.add(group);
  const glass=new THREE.MeshStandardMaterial({color:s.color,roughness:.23,metalness:.06,transparent:true,opacity:.65,depthWrite:false});const enamel=new THREE.MeshStandardMaterial({color:s.accent,roughness:.32});const baseMat=new THREE.MeshStandardMaterial({color:0x477c85,roughness:.31,emissive:0x000000});
  const base=new THREE.Mesh(baseGeo,baseMat);base.position.y=.04;group.add(base);
  shape(group,glass,0,.245,0,.13,.16,.085);shape(group,glass,0,.48,0,.155,.17,.106);
  for(const side of [-1,1]){shape(group,face,side*.049,.498,.093,.014,.023,.009);shape(group,enamel,side*.06,.101,.015,.047,.057,.045)}
  shape(group,face,0,.447,.10,.032,.009,.009);
  shape(group,glass,-.135,.25,0,.042,.085,.044);const arm=new THREE.Group();arm.position.set(.10,.31,0);group.add(arm);shape(arm,glass,.035,-.047,.012,.038,.091,.041);shape(arm,enamel,.059,-.105,.016,.042,.039,.036);
  const emblem=shape(group,enamel,0,.25,.076,.042,.041,.018);emblem.name=s.id+' chest symbol';
  figures.push({id:s.id,arm,baseMat,glass,group,s});
 }
 const set=id=>{if(!AVATAR_SYMBOLS.some(s=>s.id===id))return false;choice=id;for(const f of figures){const on=f.id===choice;f.arm.rotation.z=on?f.s.pose:0;f.baseMat.emissive.set(on?f.s.color:0x000000);f.baseMat.emissiveIntensity=on?.53:0;f.glass.opacity=on?.84:.65;}return true};
 return {root,figures,get choice(){return choice},select:set};
}
