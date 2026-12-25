/** Independent real 3D miniature scene, rendered using the existing renderer.
 * Canonical household state is supplied by the caller; this view never writes
 * the save itself and only commits a logical destination after route arrival. */
import {MINI_DESTINATIONS,miniatureDestination,miniatureRoute,MINI_WILLOW_BED,miniatureBedRoute,MINI_WILLOW_CHAIR,miniatureChairRoute,miniatureChairObject,MINI_WILLOW_SINK,miniatureSinkRoute,MINI_WILLOW_TOILET,miniatureToiletRoute,MINI_WILLOW_FRIDGE,miniatureFridgeRoute,miniatureEaselObject,miniatureEaselRoute,MINI_WILLOW_MEAL,miniatureMealRoute,MINI_MEAL_DINING_SECONDS,miniatureMealDiningRoute,MINI_GARDEN_JOB,miniatureGardenJobRoute,miniatureGardenJobReturn,MINI_WILLOW_DISHES,miniatureDishesRoute,MINI_WILLOW_LAUNDRY,miniatureLaundryRoute,miniatureLaundryReturn} from './dollhouse-world-layout.js?v=3.16.54-mini-world18';
import {MINI_CHAIR_CELLS,MINI_LAMP_CELLS,MINI_LAMP_COST,defaultDollhouseBuild,readDollhouseBuild,validateChairPlacement,chairPlacementTransform,validateLampPlacement,lampPlacementTransform,MINI_EASEL_ITEM,MINI_EASEL_COST,MINI_EASEL_CELLS,validateEaselPlacement,easelPlacementTransform} from './dollhouse-build-state.js?v=3.16.54-mini-build3';
import {createDollhouseActionQueue} from './dollhouse-action-queue.js?v=3.16.54-mini-queue2';
import {chooseMiniatureAutonomy,MINI_AUTONOMY_IDLE_SECONDS,MINI_AUTONOMY_CANCEL_SECONDS,MINI_AUTONOMY_RETRY_SECONDS} from './dollhouse-world-autonomy.js';
import {miniatureCameraFrustum,miniatureCameraPreset,miniaturePanDelta} from './dollhouse-camera.js';
import {createAeroMaterial} from './aero-materials.js?v=ratlaw-aero1';
export function createDollhouseWorldView(THREE,{onArrival,onStatus,canTravel,canRest,onRest,canRead,onRead,canWash,onWash,canToilet,onToilet,canEat,onEat,canPaint,onPaint,getPaintingSkill,getReadingSkill,canCook,onCook,canGardenWork,onGardenWork,getGardenerProgress,canDishes,onDishes,getDishes,canLaundry,onLaundry,getLaundry,onQueue,onBuild,onPlaceChair,onUndoChair,onPlaceLamp,onUndoLamp,onToggleLamp,onPlaceEasel,onUndoEasel,getAutonomyState,onChangeAutonomy,onAutonomy}){
 const scene=new THREE.Scene();scene.background=new THREE.Color(0xacc5b2);
 const camera=new THREE.OrthographicCamera(-12,12,9,-9,.1,100);
 const target=new THREE.Vector3(0,0,0);let zoom=1,selected=null,travel=null,activity=null,builder=null,buildRecord=defaultDollhouseBuild();
 let autonomyEnabled=false,idleSeconds=0,sessionSeconds=0;const suppression=new Map();
 const actors=new Map(),pickables=[],geometry=[],materials=[],textures=[];
 const queue=createDollhouseActionQueue({validResident:id=>actors.has(id),validAction:(kind,target)=>kind==='walk'&&!!miniatureDestination(target)||kind==='rest'&&target===MINI_WILLOW_BED.id||kind==='read'&&target===MINI_WILLOW_CHAIR.id||kind==='wash'&&target===MINI_WILLOW_SINK.id||kind==='toilet'&&target===MINI_WILLOW_TOILET.id||kind==='eat'&&target===MINI_WILLOW_FRIDGE.id||kind==='paint'&&target===MINI_EASEL_ITEM||kind==='cook'&&target===MINI_WILLOW_MEAL.id||kind==='garden-work'&&target===MINI_GARDEN_JOB.id||kind==='dishes'&&target===MINI_WILLOW_DISHES.id||kind==='laundry'&&target===MINI_WILLOW_LAUNDRY.id});
 function queueChanged(){onQueue?.({...queue.snapshot(),selected,residents:[...actors].map(([id,a])=>({id,name:a.name}))})}
 function finishAction(id){const item=queue.finish(id);if(item?.automatic)suppression.set(item.residentId,Math.max(suppression.get(item.residentId)||0,sessionSeconds+MINI_AUTONOMY_RETRY_SECONDS));idleSeconds=0;queueChanged()}
 const mat=color=>{const m=new THREE.MeshStandardMaterial({color,roughness:.84});materials.push(m);return m};
 const aero=kind=>{const m=createAeroMaterial(THREE,kind);materials.push(m);return m};
 const green=mat(0x769c68),wood=mat(0x946c4d),cream=mat(0xe7d8ad),path=mat(0xd4c29c),leaf=mat(0x497d54),water=aero('water'),roof=mat(0xa85f55),dark=mat(0x3d4f45),skin=mat(0xbc8d69);
 const glazedCeramic=aero('ceramic'),brushedMetal=aero('brushedMetal');
 const make=(g,m,parent,x,y,z)=>{geometry.push(g);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o};
 const box=(parent,m,x,y,z,w,h,d)=>make(new THREE.BoxGeometry(w,h,d),m,parent,x,y,z);
 const sphere=(parent,m,x,y,z,r)=>make(new THREE.SphereGeometry(r,12,8),m,parent,x,y,z);
 const cylinder=(parent,m,x,y,z,r,h)=>make(new THREE.CylinderGeometry(r,r,h,12),m,parent,x,y,z);
 const group=(parent,x,y,z)=>{const o=new THREE.Group();o.position.set(x,y,z);parent.add(o);return o};
 const ringMat=new THREE.MeshBasicMaterial({color:0xffe775,side:THREE.DoubleSide});materials.push(ringMat);
 const markerMat=new THREE.MeshBasicMaterial({color:0xe0c36f,side:THREE.DoubleSide});materials.push(markerMat);
 const label=(parent,txt,x,y,z)=>{
  const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#23463e';ctx.fillRect(0,0,512,128);ctx.strokeStyle='#e2c789';ctx.lineWidth=7;ctx.strokeRect(4,4,504,120);ctx.fillStyle='#fff5dc';ctx.font='bold 34px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,256,64);
  const tex=new THREE.CanvasTexture(c);textures.push(tex);const m=new THREE.MeshBasicMaterial({map:tex});materials.push(m);const mesh=make(new THREE.PlaneGeometry(3.7,.92),m,parent,x,y,z);mesh.rotation.x=-Math.PI/4;return mesh;
 };
 scene.add(new THREE.HemisphereLight(0xfff4d8,0x6f8c77,2.1));const sunlight=new THREE.DirectionalLight(0xffe6b3,2);sunlight.position.set(5,12,8);scene.add(sunlight);
 box(scene,green,0,-.18,0,23,.32,19);
 // Authored pedestrian corridor and visible paths to all canonical locations.
 box(scene,path,0,.005,1,13,.02,1.4);
 for(const x of [-6,0,6])box(scene,path,x,.008,-1.7,1.4,.02,5.4);
 box(scene,path,3,.008,3,1.4,.02,4);
 // Cutaway Willow Cottage: three walls and a doorway in the south wall.
 box(scene,cream,-6,.05,-4.4,5.5,.12,5.5);
 box(scene,cream,-8.7,1,-4.4,.2,2,5.5);box(scene,cream,-3.3,1,-4.4,.2,2,5.5);
 box(scene,cream,-6,1,-7.05,5.5,2,.2);
 box(scene,cream,-7.8,.65,-1.65,1.8,1.3,.18);box(scene,cream,-4.2,.65,-1.65,1.8,1.3,.18);
 const bedMeshes=[box(scene,wood,-7.8,.35,-5.4,1.25,.55,2.2),box(scene,cream,-7.8,.68,-5.4,1.15,.22,2.05),box(scene,water,-7.8,.83,-5.9,1.1,.15,.9)];
 const bedLabel=label(scene,'Bed · Rest',-7.8,1.16,-6.1);bedLabel.scale.set(.55,.55,.55);bedMeshes.push(bedLabel);
 for(const mesh of bedMeshes){mesh.userData.bed=MINI_WILLOW_BED.id;pickables.push(mesh);}
 const sleepGlow=sphere(scene,mat(0xffdf91),MINI_WILLOW_BED.sleep.x,1.35,MINI_WILLOW_BED.sleep.z,.10);sleepGlow.visible=false;
 box(scene,wood,-4.3,.68,-5.6,1.1,.1,1.1);
 for(const x of [-4.7,-3.9])for(const z of [-6,-5.2])box(scene,wood,x,.34,z,.13,.68,.13);
 // A real movable chair and a separate ghost preview; neither the preview nor
 // unvalidated coordinates can affect the canonical furniture record.
 const chairGroup=group(scene,0,0,0),ghostChair=group(scene,0,0,0);
 function makeChair(parent,frame,cushion){
  const pieces=[box(parent,frame,0,.43,0,.64,.12,.64),box(parent,cushion,0,.49,0,.60,.08,.60),box(parent,frame,0,.83,-.28,.64,.69,.12)];
  for(const x of [-.23,.23])for(const z of [-.23,.23])pieces.push(box(parent,frame,x,.20,z,.10,.40,.10));return pieces;
 }
 const chairMeshes=makeChair(chairGroup,wood,cream);
 const chairLabel=label(scene,'Chair · Read',0,1.22,0);chairLabel.scale.set(.53,.53,.53);chairMeshes.push(chairLabel);
 for(const mesh of chairMeshes){mesh.userData.chair=MINI_WILLOW_CHAIR.id;pickables.push(mesh);}
 const ghostMat=new THREE.MeshStandardMaterial({color:0x7ee6cc,transparent:true,opacity:.46,depthWrite:false});materials.push(ghostMat);makeChair(ghostChair,ghostMat,ghostMat);ghostChair.visible=false;
 const buildCellMat=new THREE.MeshBasicMaterial({color:0x69d6ab,transparent:true,opacity:.45,side:THREE.DoubleSide});materials.push(buildCellMat);
 const buildCells=MINI_CHAIR_CELLS.map(cell=>{const cellMesh=make(new THREE.CircleGeometry(.48,24),buildCellMat,scene,cell.x,.14,cell.z);cellMesh.rotation.x=-Math.PI/2;cellMesh.visible=false;cellMesh.userData.buildCell=cell.id;pickables.push(cellMesh);return cellMesh});
 // Optional room-owned table lamp. Ghost and actual model are disjoint;
 // both approved sockets lie on the existing tabletop, away from all routes.
 const lampGroup=group(scene,0,0,0),ghostLamp=group(scene,0,0,0),lampFrame=mat(0x926e48),lampShade=mat(0xe9d1a0);
 function makeLamp(parent,frame,shade){
  return [cylinder(parent,frame,0,.035,0,.11,.07),box(parent,frame,0,.19,0,.045,.31,.045),box(parent,frame,.065,.33,0,.16,.045,.045),cylinder(parent,shade,.13,.33,0,.115,.14)];
 }
 const lampMeshes=makeLamp(lampGroup,lampFrame,lampShade);for(const mesh of lampMeshes){mesh.userData.lamp=true;pickables.push(mesh)}
 makeLamp(ghostLamp,ghostMat,ghostMat);ghostLamp.visible=false;lampGroup.visible=false;
 const lampLight=new THREE.PointLight(0xffd4a1,0,2.5);lampLight.position.set(.13,.25,0);lampGroup.add(lampLight);
 const lampCells=MINI_LAMP_CELLS.map(cell=>{const m=make(new THREE.CircleGeometry(.15,24),buildCellMat,scene,cell.x,cell.y+.022,cell.z);m.rotation.x=-Math.PI/2;m.visible=false;m.userData.buildCell=cell.id;pickables.push(m);return m});
 // Optional yard easel: owned, preview and painting props are separate.
 const easelGroup=group(scene,0,0,0),ghostEasel=group(scene,0,0,0);
 function makeEasel(parent,frame,surface){
  const legs=[box(parent,frame,-.34,.61,.10,.12,1.22,.12),box(parent,frame,.34,.61,.10,.12,1.22,.12),box(parent,frame,0,.57,-.34,.12,1.15,.12)];
  return [...legs,box(parent,frame,0,.85,.12,.90,.10,.22),box(parent,surface,0,1.17,.13,.78,.67,.075)];
 }
 const easelMeshes=makeEasel(easelGroup,wood,cream);for(const mesh of easelMeshes){mesh.userData.easel=MINI_EASEL_ITEM;pickables.push(mesh)}
 makeEasel(ghostEasel,ghostMat,ghostMat);ghostEasel.visible=false;easelGroup.visible=false;
 const easelCells=MINI_EASEL_CELLS.map(cell=>{const m=make(new THREE.CircleGeometry(.52,24),buildCellMat,scene,cell.x,.14,cell.z);m.rotation.x=-Math.PI/2;m.visible=false;m.userData.buildCell=cell.id;pickables.push(m);return m});
 const easelLabel=label(easelGroup,'Easel · Paint',0,1.72,0);easelLabel.scale.set(.52,.52,.52);easelLabel.userData.easel=MINI_EASEL_ITEM;pickables.push(easelLabel);
 function setEaselModel(g,placement){const t=easelPlacementTransform(placement);if(!t)return;g.position.set(t.x,0,t.z);g.rotation.y=t.yaw}
 function setChairModel(g,placement){const t=chairPlacementTransform(placement);if(!t)return;g.position.set(t.x,0,t.z);g.rotation.y=t.yaw;}
 function setLampModel(g,placement){const t=lampPlacementTransform(placement);if(!t)return;g.position.set(t.x,t.y,t.z);g.rotation.y=t.yaw;}
 function refreshBuildModel(){
  setChairModel(chairGroup,buildRecord.placement);
  const t=chairPlacementTransform(buildRecord.placement);chairLabel.position.set(t.x,1.22,t.z-.28);
  lampGroup.visible=!!buildRecord.lamp.placement;if(lampGroup.visible)setLampModel(lampGroup,buildRecord.lamp.placement);
  lampLight.intensity=buildRecord.lamp.lit?2.5:0;lampShade.emissive.setHex(buildRecord.lamp.lit?0xffba6d:0x000000);lampShade.emissiveIntensity=buildRecord.lamp.lit?.7:0;
  easelGroup.visible=!!buildRecord.easel.placement;if(easelGroup.visible)setEaselModel(easelGroup,buildRecord.easel.placement);
  const visible=!!builder?.selected&&!!builder.preview,item=builder?.selected;
  ghostChair.visible=visible&&item==='chair';ghostLamp.visible=visible&&item==='lamp';ghostEasel.visible=visible&&item==='easel';
  for(const cell of buildCells)cell.visible=item==='chair';
  for(const cell of lampCells)cell.visible=item==='lamp';
  for(const cell of easelCells)cell.visible=item==='easel';
  if(ghostChair.visible)setChairModel(ghostChair,builder.preview);
  if(ghostLamp.visible)setLampModel(ghostLamp,builder.preview);
  if(ghostEasel.visible)setEaselModel(ghostEasel,builder.preview);
 }
 function buildItem(){return builder?.selected||'chair'}
 function placementRecord(){const item=buildItem();return item==='lamp'?buildRecord.lamp:item==='easel'?buildRecord.easel:buildRecord}
 function buildChanged(){
  refreshBuildModel();const {placement,previous}=placementRecord();
  onBuild?.({active:!!builder,selected:!!builder?.selected,item:buildItem(),preview:builder?.preview?{...builder.preview}:null,placement:placement?{...placement}:null,canUndo:!!previous,lampOwned:!!buildRecord.lamp.placement,lampCost:MINI_LAMP_COST,easelOwned:!!buildRecord.easel.placement,easelCost:MINI_EASEL_COST});
 }
 function toggleBuild(){
  if(builder){cancelBuild();return false}
  let q=queue.snapshot();if(q.active?.automatic){cancelAction(q.active.id,q.active.residentId);q=queue.snapshot()}if(q.active||q.pending.length){status('Finish or cancel resident actions before moving furniture.');return false}
  if([...actors.values()].some(a=>a.easelExit)){status('Send residents back to the cottage marker before rearranging the yard.');return false}
  builder={selected:null,preview:null};buildChanged();status('Build mode: choose the reading chair, table lamp or yard easel.');return true;
 }
 function selectBuildChair(){if(!builder)return false;builder.selected='chair';builder.preview={...buildRecord.placement};buildChanged();status('Choose a green floor cell, rotate the preview, then place.');return true}
 function selectBuildLamp(){
  if(!builder)return false;builder.selected='lamp';builder.preview={...(buildRecord.lamp.placement||{cellId:MINI_LAMP_CELLS[0].id,rotation:0})};buildChanged();status('Choose a green tabletop socket, rotate the preview, then confirm '+(buildRecord.lamp.placement?'placement.':'purchase for '+MINI_LAMP_COST+' miniature credits.'));return true;
 }
 function selectBuildEasel(){
  if(!builder)return false;builder.selected='easel';builder.preview={...(buildRecord.easel.placement||{cellId:MINI_EASEL_CELLS[0].id,rotation:0})};buildChanged();status('Choose a green yard socket, rotate the preview, then confirm '+(buildRecord.easel.placement?'placement.':'purchase for '+MINI_EASEL_COST+' miniature credits.'));return true;
 }
 function previewCell(id){
  if(!builder?.selected)return false;const input={cellId:id,rotation:builder.preview.rotation},item=buildItem(),p=item==='lamp'?validateLampPlacement(input):item==='easel'?validateEaselPlacement(input):validateChairPlacement(input);
  if(!p)return false;builder.preview=p;buildChanged();return true
 }
 function rotatePreview(){if(!builder?.preview)return false;builder.preview={...builder.preview,rotation:(builder.preview.rotation+1)%4};buildChanged();return true}
 function placePreview(){
  if(!builder?.preview)return false;const item=buildItem(),next=item==='lamp'?onPlaceLamp?.(builder.preview):item==='easel'?onPlaceEasel?.(builder.preview):onPlaceChair?.(builder.preview);
  if(!next){status('Placement unchanged, unavailable or could not be saved. Existing furniture and funds are safe.');return false}
  buildRecord=readDollhouseBuild(next);builder.preview={...placementRecord().placement};buildChanged();status(item==='lamp'?'Lamp placed. Exit build mode and click it to switch the light.':item==='easel'?'Easel placed. Select a resident and click it to paint.':'Chair placed. Undo or choose another valid cell.');return true;
 }
 function undoBuild(){
  if(!builder)return false;const item=buildItem(),next=item==='lamp'?onUndoLamp?.():item==='easel'?onUndoEasel?.():onUndoChair?.();if(!next){status('Nothing to undo or the change could not be saved.');return false}
  buildRecord=readDollhouseBuild(next);if(builder.selected)builder.preview={...placementRecord().placement};buildChanged();status('Previous placement restored.');return true;
 }
 function cancelBuild(){if(!builder)return false;builder=null;buildChanged();status('Build preview closed. Unsaved placement discarded.');return true}
 function toggleLamp(){
  if(builder||!buildRecord.lamp.placement)return false;
  const next=onToggleLamp?.();if(!next){status('Lamp change could not be saved.');return false}
  buildRecord=readDollhouseBuild(next);buildChanged();status(buildRecord.lamp.lit?'Table lamp switched on.':'Table lamp switched off.');return true;
 }
 // Real basin, faucet and transient water stream against the cottage back wall.
 const sinkMeshes=[box(scene,wood,-6,.38,-6.43,1.05,.72,.68),box(scene,glazedCeramic,-6,.78,-6.43,1.13,.14,.76),cylinder(scene,water,-6,.86,-6.43,.29,.035),cylinder(scene,brushedMetal,-6,1.0,-6.66,.045,.32),box(scene,brushedMetal,-6,1.14,-6.53,.09,.08,.29)];
 const sinkLabel=label(scene,'Basin · Wash',-6,1.5,-6.68);sinkLabel.scale.set(.53,.53,.53);sinkMeshes.push(sinkLabel);
 for(const mesh of sinkMeshes){mesh.userData.sink=MINI_WILLOW_SINK.id;pickables.push(mesh)}
 const washStream=cylinder(scene,mat(0x8cd4e8),-6,1.01,-6.40,.025,.23);washStream.visible=false;
 const droplets=[-.07,0,.07].map((x,i)=>{const d=sphere(scene,mat(0xb8eaf2),-6+x,.94,-6.34,.028);d.visible=false;return d});
 // Actual stack on the basin's left side; the small board remains clickable
 // when empty, explaining why the chore is unavailable.
 const dishRack=box(scene,wood,-6.56,.87,-6.43,.35,.07,.47);
 const dirtyPlates=Array.from({length:3},(_,i)=>cylinder(scene,cream,-6.56,.94+i*.055,-6.43,.17,.045));
 const dishLabel=label(scene,'Dishes · Scrub',-6.77,1.28,-6.43);dishLabel.scale.set(.32,.32,.32);
 for(const mesh of [dishRack,...dirtyPlates,dishLabel]){mesh.userData.dishes=MINI_WILLOW_DISHES.id;pickables.push(mesh)}
 const scrubPlate=cylinder(scene,cream,-6,.93,-6.25,.19,.05);scrubPlate.visible=false;
 function updateDishes(){const n=getDishes?.()?.dirty||0;dirtyPlates.forEach((m,i)=>m.visible=i<n)}
 function stopDishes(){scrubPlate.visible=false;scrubPlate.rotation.z=0;updateDishes()}
 // Galvanised washtub on timber stand, corrugated washboard and wicker basket.
 const tubMetal=aero('enamel'),wicker=mat(0xc59659),clothBlue=mat(0x78bcd4),clothRose=mat(0xe8a8ac);
 const tub=group(scene,-2.05,0,-3.24);
 const laundryMeshes=[box(tub,wood,0,.3,0,1.05,.12,.75),box(tub,wood,-.42,.16,0,.1,.32,.61),box(tub,wood,.42,.16,0,.1,.32,.61),cylinder(tub,tubMetal,0,.57,0,.49,.4),cylinder(tub,water,0,.78,0,.43,.035)];
 const board=group(tub,0,.92,-.24);board.rotation.x=-.38;
 laundryMeshes.push(box(board,wood,0,0,0,.47,.58,.09));
 for(let i=0;i<7;i++)laundryMeshes.push(box(board,tubMetal,0,-.21+i*.07,.062,.36,.028,.035));
 const basket=group(scene,-1.25,0,-3.24);
 laundryMeshes.push(cylinder(basket,wicker,0,.27,0,.31,.40),cylinder(basket,wood,0,.49,0,.33,.045));
 const laundryDirty=group(basket,0,.52,0),laundryClean=group(basket,0,.52,0);
 laundryMeshes.push(box(laundryDirty,clothBlue,-.1,.07,0,.22,.14,.31),box(laundryDirty,clothRose,.10,.04,.08,.19,.10,.22));
 laundryMeshes.push(box(laundryClean,clothBlue,0,.035,0,.43,.07,.28),box(laundryClean,clothRose,0,.115,0,.36,.085,.23));
 const laundryLabel=label(scene,'Laundry · Scrub',-2.05,1.42,-3.55);laundryLabel.scale.set(.52,.52,.52);laundryMeshes.push(laundryLabel);
 for(const m of laundryMeshes){m.userData.laundry=MINI_WILLOW_LAUNDRY.id;pickables.push(m)}
 const scrubCloth=box(tub,clothRose,0,.96,.06,.25,.055,.20);scrubCloth.visible=false;
 const laundryBubbles=[-.14,0,.14].map(x=>{const b=sphere(tub,cream,x,.82,.09,.035);b.visible=false;return b});
 function updateLaundry(){const r=getLaundry?.(selected);laundryDirty.visible=!r||r.dirty;laundryClean.visible=!!r&&!r.dirty}
 function stopLaundry(){scrubCloth.visible=false;scrubCloth.position.set(0,.96,.06);scrubCloth.rotation.set(0,0,0);for(const m of laundryBubbles)m.visible=false;updateLaundry()}
 function stopWater(){washStream.visible=false;for(const d of droplets)d.visible=false}
 // Compact porcelain fixture. A closed opaque screen and occupied indicator
 // represent private use; the resident is never rendered performing bodily acts.
 const porcelain=glazedCeramic,privacyWood=mat(0x7b8c82);
 const toiletMeshes=[cylinder(scene,porcelain,-7.9,.28,-2.75,.26,.52),cylinder(scene,porcelain,-7.9,.54,-2.75,.34,.15),cylinder(scene,water,-7.9,.625,-2.75,.21,.018),box(scene,porcelain,-7.9,.78,-3.05,.65,.65,.25)];
 const toiletLabel=label(scene,'Toilet · Private',-7.9,1.38,-3.10);toiletLabel.scale.set(.52,.52,.52);toiletMeshes.push(toiletLabel);
 const privacyScreen=group(scene,-7.9,0,-2.75);
 const frontPanel=box(privacyScreen,privacyWood,0,.9,.60,1.65,1.72,.09),sidePanel=box(privacyScreen,privacyWood,.77,.9,-.02,.09,1.72,1.25);
 const occupiedSign=label(privacyScreen,'Occupied · Private',0,1.8,.60);occupiedSign.scale.set(.44,.44,.44);
 const occupiedLamp=sphere(privacyScreen,mat(0xedc55d),.56,1.84,.63,.07);privacyScreen.visible=false;
 toiletMeshes.push(frontPanel,sidePanel,occupiedSign);for(const mesh of toiletMeshes){mesh.userData.toilet=MINI_WILLOW_TOILET.id;pickables.push(mesh)}
 function stopPrivacy(){privacyScreen.visible=false}



 // Free basic food from an actual compact fridge. Door hinges and snack pose
 // are temporary visual state; pantry stock and progress remain canonical.
 const fridgeBody=mat(0xd9e3de),fridgeTrim=mat(0x6d8886),fridgeInterior=mat(0xc1d6bf),snackColor=mat(0xdfb978);
 const fridgeMeshes=[box(scene,fridgeBody,-3.86,.74,-2.2,.58,1.36,.78),box(scene,fridgeInterior,-4.16,.90,-2.2,.045,.84,.65)];
 const fridgeDoor=group(scene,-4.21,.1,-2.56);
 fridgeMeshes.push(box(fridgeDoor,fridgeBody,0,.68,.36,.12,1.35,.72),box(fridgeDoor,fridgeTrim,-.09,.83,.64,.09,.24,.075));
 const fridgeLabel=label(scene,'Fridge · Eat',-3.86,1.62,-2.2);fridgeLabel.scale.set(.52,.52,.52);fridgeMeshes.push(fridgeLabel);
 for(const mesh of fridgeMeshes){mesh.userData.fridge=MINI_WILLOW_FRIDGE.id;pickables.push(mesh)}
 function stopFridge(){fridgeDoor.rotation.y=0}

 // Tabletop meal preparation: visible board/bowl, spoon and serving dish.
 // This shallow hinged side board stays clear of the existing lamp sockets.
 const mealTray=mat(0xa87b54),mealBowl=mat(0xd9e7da),mealFood=mat(0xd8a46c);
 const mealMeshes=[box(scene,mealTray,-5.03,.735,-5.67,.42,.10,.56),cylinder(scene,mealBowl,-5.03,.835,-5.76,.11,.12),cylinder(scene,mealFood,-5.03,.90,-5.76,.08,.035)];
 const mealLabel=label(scene,'Meal · Prepare',-5.16,1.38,-5.76);mealLabel.scale.set(.32,.32,.32);mealMeshes.push(mealLabel);
 for(const mesh of mealMeshes){mesh.userData.meal=MINI_WILLOW_MEAL.id;pickables.push(mesh)}
 const spoon=group(scene,-5.03,.93,-5.76);box(spoon,wood,0,.06,0,.035,.18,.035);sphere(spoon,wood,0,-.025,0,.05);spoon.visible=false;
 const servingPlate=group(scene,-5.03,.79,-5.52);cylinder(servingPlate,mealBowl,0,.025,0,.10,.05);box(servingPlate,mealFood,0,.07,0,.12,.08,.12);servingPlate.visible=false;
 function stopCook(){spoon.visible=false;servingPlate.visible=false}

 // Other existing residences have exterior landing/doorway anchors only in B1.
 for(const x of [0,6]){box(scene,cream,x,.7,-7,3.5,1.4,2.7);box(scene,roof,x,1.6,-7,3.9,.35,3.1);box(scene,wood,x,.55,-5.59,.75,1.1,.12)}
 // Garden: modest real-scale beds, bench, tree, pond and work desk.
 const gardenBed=[box(scene,wood,5,.25,5,2.1,.5,1.15)];for(const x of [4.4,5,5.6])gardenBed.push(sphere(scene,leaf,x,.65,5,.25));
 const gardenJobLabel=label(scene,'Garden · Work shift',5,1.46,5);gardenJobLabel.scale.set(.56,.56,.56);gardenBed.push(gardenJobLabel);
 for(const mesh of gardenBed){mesh.userData.gardenJob=MINI_GARDEN_JOB.id;pickables.push(mesh)}
 const gardenWater=[0,1,2].map(i=>{const m=sphere(scene,water,4.35,.9+i*.1,4.6,.035);m.visible=false;return m});
 function stopGardenWork(){for(const m of gardenWater)m.visible=false}

 box(scene,wood,.9,.45,5,1.65,.13,.6);box(scene,wood,.9,.75,4.72,1.65,.35,.12);
 box(scene,water,7,.05,6.5,3,.08,2.3);for(const x of [-3,8.5]){cylinder(scene,wood,x,.7,7,.18,1.4);sphere(scene,leaf,x,1.7,7,.9)}
 for(const [i,a] of MINI_DESTINATIONS.entries()){
  const marker=make(new THREE.RingGeometry(.48,.68,32),markerMat,scene,a.x,.13,a.z);marker.rotation.x=-Math.PI/2;marker.userData.destination=a.id;
  const hit=cylinder(scene,new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),a.x,.22,a.z,.75,.23);materials.push(hit.material);hit.userData.destination=a.id;pickables.push(hit);
  // Keep the cottage destination label by the doorway, not over its usable bed.
  const cottage=a.id===MINI_WILLOW_BED.lotId,text=label(scene,(i+1)+' · '+a.label,a.x,cottage?.9:1.5,cottage?-.65:a.z-.6);text.scale.setScalar(cottage?.72:.82);text.userData.destination=a.id;pickables.push(text);
 }
 const selection=make(new THREE.RingGeometry(.43,.55,32),ringMat,scene,0,.16,0);selection.rotation.x=-Math.PI/2;selection.visible=false;
 // Visible session-only practice progress above the working resident.
 const practiceBar=group(scene,0,0,0),progressBack=new THREE.MeshBasicMaterial({color:0x29463f,depthTest:false}),progressFill=new THREE.MeshBasicMaterial({color:0xf3d376,depthTest:false});
 materials.push(progressBack,progressFill);const progressBackMesh=box(practiceBar,progressBack,0,0,0,1.05,.15,.025),progressFillMesh=box(practiceBar,progressFill,0,0,.02,1,.10,.025);
 progressBackMesh.renderOrder=200;progressFillMesh.renderOrder=201;practiceBar.visible=false;
 let practiceRatio=0,practiceSkill=null;
 function showPractice(a,ratio,kind='painting'){practiceSkill=kind;practiceRatio=Math.max(0,Math.min(1,ratio));practiceBar.visible=true;practiceBar.position.set(a.g.position.x,1.96,a.g.position.z);practiceBar.quaternion.copy(camera.quaternion);progressFillMesh.scale.x=practiceRatio;progressFillMesh.position.x=(practiceRatio-1)*.5}
 function stopPractice(){practiceRatio=0;practiceSkill=null;practiceBar.visible=false}
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
 function resize(w,h){const f=miniatureCameraFrustum(w,h,zoom);Object.assign(camera,f);camera.updateProjectionMatrix();orient()}
 function focusView(id,w,h){const preset=miniatureCameraPreset(id);if(!preset)return false;target.set(preset.x,0,preset.z);zoom=preset.zoom;resize(w,h);return true}
 function panScreen(dx,dy,rect){const delta=miniaturePanDelta(dx,dy,rect,camera);if(!delta)return false;pan(delta.x,delta.z);return true}
 function orient(){camera.position.set(target.x,16,target.z+16);camera.lookAt(target);camera.updateMatrixWorld()}
 function status(text){onStatus?.(text)}
 function sync(state){
  autonomyEnabled=state.worldAutonomy===true;idleSeconds=0;onAutonomy?.(autonomyEnabled);
  travel=null;activity=null;queue.clear();builder=null;buildRecord=readDollhouseBuild(state.build)||defaultDollhouseBuild();buildChanged();sleepGlow.visible=false;stopWater();stopPrivacy();stopFridge();stopCook();stopPractice();stopGardenWork();stopDishes();stopLaundry();for(const [id,a] of actors)if(!state.residents.some(r=>r.id===id)){scene.remove(a.g);actors.delete(id)}
  const counts=new Map();
  for(const r of state.residents){let a=actors.get(r.id);if(!a){
   const g=group(scene,0,0,0),shirt=mat(0x456d98),hair=mat(0x573927);
   const torso=box(g,shirt,0,.72,0,.46,.6,.3),head=sphere(g,skin,0,1.18,0,.27);sphere(g,hair,0,1.34,-.035,.25);
   const legs=[],arms=[];for(const side of [-1,1]){legs.push(box(g,dark,side*.13,.21,0,.18,.42,.22));arms.push(box(g,skin,side*.32,.72,0,.15,.48,.18))}
   const book=group(g,0,.59,.29);box(book,cream,-.09,0,0,.18,.035,.23);box(book,cream,.09,0,0,.18,.035,.23);box(book,wood,0,0,0,.025,.045,.24);book.rotation.x=-.25;book.visible=false;
   const snack=group(g,.20,.99,.24);box(snack,snackColor,0,0,0,.16,.10,.12);snack.visible=false;
   const brush=group(g,.24,1.1,.32);box(brush,wood,0,0,0,.035,.035,.26);box(brush,mat(0x987a59),0,0,.15,.07,.06,.09);brush.visible=false;
   const heldMeal=group(g,0,.83,.34);cylinder(heldMeal,mealBowl,0,.02,0,.18,.055);box(heldMeal,mealFood,0,.08,0,.18,.10,.14);heldMeal.visible=false;
   const wateringCan=group(g,.18,.82,.34);cylinder(wateringCan,water,0,0,0,.14,.20);box(wateringCan,water,0,.03,.16,.055,.055,.24);box(wateringCan,dark,0,.15,-.02,.15,.10,.045);wateringCan.visible=false;
   const laundryBundle=group(g,0,.83,.34);box(laundryBundle,clothBlue,0,0,0,.43,.08,.27);box(laundryBundle,clothRose,0,.085,0,.38,.085,.22);laundryBundle.visible=false;
   const name=label(g,r.name,0,1.95,0);name.scale.set(.48,.48,.48);
   g.userData.resident=r.id;g.traverse(o=>{o.userData.resident=r.id;if(o.isMesh)pickables.push(o)});
   a={g,shirt,hair,name:r.name,nameMesh:name,legs,arms,book,snack,brush,heldMeal,wateringCan,laundryBundle,dining:false,location:r.location};actors.set(r.id,a);
  }
  const p=miniatureDestination(r.location),n=counts.get(r.location)||0;counts.set(r.location,n+1);
  a.location=r.location;a.easelExit=null;resetPose(a);a.g.position.set(p.x+(n?((n%3)-1)*.36:0),.12,p.z+(n?Math.ceil(n/3)*.33:0));
  a.shirt.color.setHex([0x456d98,0x508361,0xa54547,0xe5d7af][Math.max(0,['Blue shirt','Green sweater','Red jacket','Cream cardigan'].indexOf(r.outfit))]);a.hair.color.setHex([0x573927,0x282323,0xe3bf70,0x9a472c][Math.max(0,['Brown hair','Black hair','Blond hair','Red hair'].indexOf(r.appearance))]);
  }
  if(!actors.has(selected))selected=null;updateLaundry();highlight();queueChanged();if(!selected&&actors.size)status('Select a resident, then a numbered location to walk there.');
 }
 function highlight(){const a=actors.get(selected);selection.visible=!!a&&a.g.visible;if(a)selection.position.set(a.g.position.x,.16,a.g.position.z)}
 function select(id){if(!actors.has(id))return false;selected=id;updateLaundry();highlight();queueChanged();status(actors.get(id).name+' selected. Choose a destination or a visible Willow Cottage object.');return true}
 function cycle(){const ids=[...actors.keys()];if(ids.length)select(ids[(ids.indexOf(selected)+1)%ids.length]);else status('Create a resident with Household controls first.')}
 function objectFor(kind){return kind==='read'?miniatureChairObject(buildRecord.placement):kind==='wash'?MINI_WILLOW_SINK:kind==='toilet'?MINI_WILLOW_TOILET:kind==='eat'?MINI_WILLOW_FRIDGE:kind==='paint'?miniatureEaselObject(buildRecord.easel.placement):kind==='cook'?MINI_WILLOW_MEAL:kind==='garden-work'?MINI_GARDEN_JOB:kind==='dishes'?MINI_WILLOW_DISHES:kind==='laundry'?MINI_WILLOW_LAUNDRY:MINI_WILLOW_BED}
 function objectName(kind){return kind==='read'?'reading chair':kind==='wash'?'wash basin':kind==='toilet'?'toilet':kind==='eat'?'fridge':kind==='paint'?'easel':kind==='cook'?'meal prep table':kind==='garden-work'?'garden work station':kind==='dishes'?'dish rack':kind==='laundry'?'laundry station':'bed'}
 function canUse(kind,id,from){return kind==='read'?canRead?.(id,from):kind==='wash'?canWash?.(id,from):kind==='toilet'?canToilet?.(id,from):kind==='eat'?canEat?.(id,from):kind==='paint'?canPaint?.(id,from):kind==='cook'?canCook?.(id,from):kind==='garden-work'?canGardenWork?.(id,from):kind==='dishes'?canDishes?.(id,from):kind==='laundry'?canLaundry?.(id,from):canRest?.(id,from)}
 function useRoute(kind,from){return kind==='read'?miniatureChairRoute(from,buildRecord.placement):kind==='wash'?miniatureSinkRoute(from):kind==='toilet'?miniatureToiletRoute(from):kind==='eat'?miniatureFridgeRoute(from):kind==='paint'?miniatureEaselRoute(from,buildRecord.easel.placement):kind==='cook'?miniatureMealRoute(from):kind==='garden-work'?miniatureGardenJobRoute(from):kind==='dishes'?miniatureDishesRoute(from):kind==='laundry'?miniatureLaundryRoute(from):miniatureBedRoute(from)}
 function completeUse(kind,id,from){return kind==='read'?onRead?.(id,from):kind==='wash'?onWash?.(id,from):kind==='toilet'?onToilet?.(id,from):kind==='eat'?onEat?.(id,from):kind==='paint'?onPaint?.(id,from):kind==='cook'?onCook?.(id,from):kind==='garden-work'?onGardenWork?.(id,from):kind==='dishes'?onDishes?.(id,from):kind==='laundry'?onLaundry?.(id,from):onRest?.(id,from)}
 function routedWaypoints(a,route){const out=[...(a.easelExit||[]),...route].map(v=>({x:v.x,z:v.z}));a.easelExit=null;return out}
 function dispatchNext(){
  if(travel||activity)return;
  const item=queue.claim();if(!item)return;
  const a=actors.get(item.residentId);queueChanged();
  if(!a){finishAction(item.id);return}
  if(item.kind==='walk'){
   if(a.location===item.target&&!a.easelExit||a.location!==item.target&&canTravel&&!canTravel(item.residentId,a.location,item.target)){
    status(a.name+(a.location===item.target?' is already there.':' is busy or the route is unavailable.'));finishAction(item.id);return;
   }
   const route=miniatureRoute(a.location,item.target);if(!route){finishAction(item.id);return}
   travel={id:item.id,automatic:item.automatic===true,resident:item.residentId,from:a.location,to:item.target,waypoints:routedWaypoints(a,route),index:0};status(a.name+' is walking to '+miniatureDestination(item.target).label+'.');return;
  }
  const object=objectFor(item.kind);
  if(!object||!canUse(item.kind,item.residentId,a.location)){status(item.kind==='cook'?'Meal unavailable. Check hunger, energy and stocked pantry in Household controls.':item.kind==='garden-work'?'Garden shift unavailable. Check work hours, needs, job capacity and today’s completed shift.':item.kind==='dishes'?'No dirty dishes, or resident unavailable. Prepare a pantry meal first.':item.kind==='laundry'?'Laundry unavailable. One load per resident each miniature day; check energy and home.':a.name+' cannot use this '+objectName(item.kind)+' right now.');finishAction(item.id);return}
  const route=useRoute(item.kind,a.location);if(!route){finishAction(item.id);return}
  travel={id:item.id,automatic:item.automatic===true,resident:item.residentId,from:a.location,to:object.lotId,action:item.kind,waypoints:routedWaypoints(a,route),index:0};
  status(a.name+(item.automatic?' chose to use their ':' is walking to their ')+objectName(item.kind)+'. Tap it again to cancel.');
 }
 function enqueue(kind,target){
  if(builder){status('Finish build mode before starting resident actions.');return false}
  if(!actors.has(selected)){status('Select a resident first.');return false}
  const current=queue.snapshot().active;if(current?.automatic)cancelAction(current.id,current.residentId);
  idleSeconds=0;const item=queue.enqueue(selected,kind,target);
  if(!item){status('That action is already queued, unavailable, or the queue is full.');return false}
  queueChanged();if(!travel&&!activity)dispatchNext();else status('Queued for '+actors.get(selected).name+'.');
  return true;
 }
 function route(id){return enqueue('walk',id)}
 function cancelAction(id,residentId){
  const q=activity||travel;
  if(q?.id===id&&q.resident===residentId){
   const a=actors.get(q.resident);if(q.automatic)suppression.set(residentId,sessionSeconds+MINI_AUTONOMY_CANCEL_SECONDS);travel=null;activity=null;sleepGlow.visible=false;stopWater();stopPrivacy();stopFridge();stopCook();stopPractice();stopGardenWork();stopDishes();stopLaundry();restoreActor(a,q.from);finishAction(id);status('Action cancelled. No unfinished effects were saved.');return true;
  }
  const removed=queue.cancel(id,residentId);if(!removed)return false;queueChanged();status('Queued action removed.');return true;
 }
 function reorderAction(id,residentId,direction){const moved=queue.reorder(id,residentId,direction);if(moved)queueChanged();return moved}
 function resetPose(a){
  a.g.rotation.set(0,0,0);a.g.visible=true;a.nameMesh.visible=true;a.book.visible=false;a.snack.visible=false;a.snack.position.set(.20,.99,.24);a.brush.visible=false;a.heldMeal.visible=false;a.laundryBundle.visible=false;a.wateringCan.visible=false;a.wateringCan.rotation.set(0,0,0);a.dining=false;
  for(const [i,leg] of a.legs.entries()){leg.position.set(i? .13:-.13,.21,0);leg.rotation.set(0,0,0)}
  for(const [i,arm] of a.arms.entries()){arm.position.set(i?.32:-.32,.72,0);arm.rotation.set(0,0,0)}
 }
 function restoreActor(a,location){
  a.easelExit=null;const prior=miniatureDestination(location);a.g.position.set(prior.x,.12,prior.z);resetPose(a);highlight();
 }
 function objectAction(kind,target){
  const q=activity||travel;
  if(q?.resident===selected&&(q.kind===kind||q.action===kind))return cancelAction(q.id,q.resident);
  return enqueue(kind,target);
 }
 function bed(){return objectAction('rest',MINI_WILLOW_BED.id)}
 function chair(){return objectAction('read',MINI_WILLOW_CHAIR.id)}
 function sink(){return objectAction('wash',MINI_WILLOW_SINK.id)}
 function toilet(){return objectAction('toilet',MINI_WILLOW_TOILET.id)}
 function fridge(){return objectAction('eat',MINI_WILLOW_FRIDGE.id)}
 function easel(){return objectAction('paint',MINI_EASEL_ITEM)}
 function meal(){return objectAction('cook',MINI_WILLOW_MEAL.id)}
 function dishes(){return objectAction('dishes',MINI_WILLOW_DISHES.id)}
 function laundry(){return objectAction('laundry',MINI_WILLOW_LAUNDRY.id)}
 function gardenWork(){return objectAction('garden-work',MINI_GARDEN_JOB.id)}
 function beginActivity(q,a){
  const reading=q.action==='read',washing=q.action==='wash',toileting=q.action==='toilet',eating=q.action==='eat',painting=q.action==='paint',cooking=q.action==='cook',gardening=q.action==='garden-work',dishwashing=q.action==='dishes',laundering=q.action==='laundry',object=objectFor(q.action);
  if(!canUse(q.action,q.resident,q.from)){restoreActor(a,q.from);finishAction(q.id);status('The resident is no longer available for this action.');return}
  activity={id:q.id,automatic:q.automatic===true,kind:q.action,resident:q.resident,from:q.from,elapsed:0,duration:reading?object.readSeconds:washing?object.washSeconds:toileting?object.useSeconds:eating?object.eatSeconds:painting?object.paintSeconds:cooking?object.cookSeconds:gardening?object.workSeconds:dishwashing||laundering?object.washSeconds:object.restSeconds};
  if(reading){
   const pose=object.seat;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(0,pose.yaw||0,0);a.nameMesh.visible=false;
   for(const [i,leg] of a.legs.entries()){leg.position.set(i?.13:-.13,.06,.18);leg.rotation.x=Math.PI/2}
   for(const [i,arm] of a.arms.entries()){arm.position.set(i?.25:-.25,.57,.16);arm.rotation.x=-.85}
   a.book.visible=true;showPractice(a,0,'reading');
  }else if(washing||dishwashing){
   const pose=object.use;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(0,Math.PI,0);a.nameMesh.visible=false;
   for(const [i,arm] of a.arms.entries()){arm.position.set(i?.21:-.21,.77,.18);arm.rotation.x=-1.2}
   washStream.visible=true;for(const d of droplets)d.visible=true;if(dishwashing){scrubPlate.visible=true;showPractice(a,0,'dishes');}
  }else if(laundering){
   const pose=object.use;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(0,Math.PI,0);a.nameMesh.visible=false;
   for(const [i,arm] of a.arms.entries()){arm.position.set(i?.21:-.21,.77,.18);arm.rotation.x=-1.1}
   Object.assign(activity,{phase:'scrub',returnWaypoints:miniatureLaundryReturn().map(v=>({...v})),returnIndex:0});scrubCloth.visible=true;for(const b of laundryBubbles)b.visible=true;showPractice(a,0,'laundry');
  }else if(toileting){
   const pose=object.use;a.g.position.set(pose.x,pose.y,pose.z);a.g.visible=false;privacyScreen.visible=true;occupiedLamp.scale.setScalar(1);
  }else if(eating){
   const pose=object.use;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(0,Math.PI/2,0);a.nameMesh.visible=false;fridgeDoor.rotation.y=-Math.PI/2;
  }else if(painting){
   const pose=object.use;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(0,pose.yaw,0);a.nameMesh.visible=false;a.brush.visible=true;showPractice(a,0);
  }else if(cooking){
   const diningChair=miniatureChairObject(buildRecord.placement),carry=miniatureMealDiningRoute(buildRecord.placement);if(!diningChair||!carry){activity=null;restoreActor(a,q.from);finishAction(q.id);status('No reachable seat for this meal.');return}
   Object.assign(activity,{phase:'prepare',chair:diningChair,carryWaypoints:carry.map(v=>({x:v.x,z:v.z})),carryIndex:0});
   const pose=object.use;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(0,Math.PI/2,0);a.nameMesh.visible=false;spoon.visible=true;
   for(const arm of a.arms)arm.rotation.x=-1.1;
  }else if(gardening){
   const pose=object.use;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(0,0,0);a.nameMesh.visible=false;a.wateringCan.visible=true;
   Object.assign(activity,{phase:'tend',returnWaypoints:miniatureGardenJobReturn().map(v=>({...v})),returnIndex:0});showPractice(a,0,'garden-work');for(const m of gardenWater)m.visible=true;
  }else{const pose=object.sleep;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(-Math.PI/2,0,0);a.nameMesh.visible=false;sleepGlow.visible=true;}
  status(a.name+(reading?' is seated and reading to build skill. Tap the chair again to cancel.':washing?' is washing at the basin. Tap it again to cancel.':dishwashing?' is scrubbing a dish. Completion takes 15 miniature minutes.':laundering?' is washing clothes. They will carry the folded load home before saving.':toileting?' is using the private toilet. Tap the screen or cancel the action.':eating?' is getting a snack. Tap the fridge again to cancel.':painting?' is practicing painting to build skill. Tap the easel again to cancel.':cooking?' is preparing a stocked pantry meal to carry to the chair. On completion, miniature time advances 30 minutes.':gardening?' is tending the garden bed. Completing the shift advances one miniature hour.':' is resting. Tap the bed again to cancel.'));highlight();
 }
 function toggleAutonomy(){
  if(builder)return false;const next=!autonomyEnabled;if(!onChangeAutonomy?.(next)){status('Free will setting could not be saved.');return false}
  autonomyEnabled=next;idleSeconds=0;suppression.clear();
  if(!next){const q=queue.snapshot().active;if(q?.automatic)cancelAction(q.id,q.residentId)}
  onAutonomy?.(next);status(next?'Free will enabled. Idle residents may choose basic needs or reading.':'Free will paused. Your own queued actions stay in place.');return true;
 }
 function maybeAutonomy(elapsed){
  if(!autonomyEnabled||builder){idleSeconds=0;return}
  const q=queue.snapshot();if(q.active||q.pending.length){idleSeconds=0;return}
  idleSeconds+=elapsed;if(idleSeconds<MINI_AUTONOMY_IDLE_SECONDS)return;idleSeconds=0;
  const candidate=chooseMiniatureAutonomy(getAutonomyState?.(),{eligible:(kind,id,from)=>actors.has(id)&&!!canUse(kind,id,from),suppressed:id=>(suppression.get(id)||0)>sessionSeconds});
  if(candidate&&queue.enqueue(candidate.residentId,candidate.kind,candidate.target,true)){queueChanged();dispatchNext()}
 }
 /** A single cook token spans preparation, real carrying movement and seated
  * eating. No pantry or need mutation takes place until the final phase ends. */
 function tickMeal(q,a,elapsed){
  if(q.phase==='prepare'){
   spoon.rotation.x=.25+Math.sin(q.elapsed*7)*.35;spoon.rotation.z=Math.cos(q.elapsed*7)*.35;servingPlate.visible=q.elapsed>2;spoon.visible=q.elapsed<3.3;
   for(const [i,arm] of a.arms.entries())arm.rotation.x=-1.1+Math.sin(q.elapsed*7+i)*.15;
   if(q.elapsed<q.duration)return false;
   stopCook();q.phase='carry';q.elapsed=0;a.heldMeal.visible=true;a.heldMeal.position.set(0,.83,.36);
   for(const [i,arm] of a.arms.entries()){arm.position.set(i?.24:-.24,.75,.18);arm.rotation.x=-1.1}
   status(a.name+' is carrying the prepared meal to the chair. Tap the prep surface or cancel the action to stop.');return false;
  }
  if(q.phase==='carry'){
   const p=q.carryWaypoints[q.carryIndex],dx=p.x-a.g.position.x,dz=p.z-a.g.position.z,d=Math.hypot(dx,dz),step=elapsed*2.1;
   if(d<=step){a.g.position.x=p.x;a.g.position.z=p.z;q.carryIndex++}
   else if(d>0){a.g.position.x+=dx/d*step;a.g.position.z+=dz/d*step;a.g.rotation.y=Math.atan2(dx,dz)}
   highlight();if(q.carryIndex<q.carryWaypoints.length)return false;
   if(!canUse(q.kind,q.resident,q.from)){activity=null;stopCook();restoreActor(a,q.from);finishAction(q.id);status('The meal is no longer available. Nothing was consumed.');return false}
   q.phase='dine';q.elapsed=0;q.duration=MINI_MEAL_DINING_SECONDS;
   const pose=q.chair.seat;a.g.position.set(pose.x,pose.y,pose.z);a.g.rotation.set(0,pose.yaw||0,0);
   for(const [i,leg] of a.legs.entries()){leg.position.set(i?.13:-.13,.06,.18);leg.rotation.x=Math.PI/2}
   for(const [i,arm] of a.arms.entries()){arm.position.set(i?.25:-.25,.59,.16);arm.rotation.x=-.85}
   a.dining=true;a.heldMeal.position.set(0,.49,.33);
   status(a.name+' is seated eating the meal. Tap the prep surface or cancel the action to stop.');highlight();return false;
  }
  a.snack.visible=true;a.snack.position.set(.20,.87+Math.sin(q.elapsed*6)*.13,.25);
  a.arms[1].rotation.x=-.85+Math.sin(q.elapsed*6)*.28;
  return q.elapsed>=q.duration;
 }
 function tickGardenWork(q,a,elapsed){
  if(q.phase==='tend'){
   a.wateringCan.rotation.x=.45+Math.sin(q.elapsed*4)*.21;for(const [i,arm] of a.arms.entries())arm.rotation.x=-.75+Math.sin(q.elapsed*4+i)*.16;
   for(const [i,m] of gardenWater.entries())m.position.y=.96-((q.elapsed*1.6+i*.2)%1)*.35;
   showPractice(a,q.elapsed/q.duration,'garden-work');if(q.elapsed<q.duration)return false;
   stopGardenWork();stopPractice();a.wateringCan.visible=false;for(const arm of a.arms)arm.rotation.x=0;q.phase='return';q.elapsed=0;
   status(a.name+' is returning to the garden marker to finish the shift. No pay is saved yet.');return false;
  }
  const p=q.returnWaypoints[q.returnIndex],dx=p.x-a.g.position.x,dz=p.z-a.g.position.z,d=Math.hypot(dx,dz),step=elapsed*2.1;
  if(d<=step){a.g.position.x=p.x;a.g.position.z=p.z;q.returnIndex++}
  else if(d>0){a.g.position.x+=dx/d*step;a.g.position.z+=dz/d*step;a.g.rotation.y=Math.atan2(dx,dz)}
  highlight();return q.returnIndex>=q.returnWaypoints.length;
 }
 function tickLaundry(q,a,elapsed){
  if(q.phase==='scrub'){
   for(const [i,arm] of a.arms.entries())arm.rotation.x=-1.1+Math.sin(q.elapsed*8+i*Math.PI)*.23;
   scrubCloth.position.y=.96+Math.sin(q.elapsed*8)*.14;scrubCloth.rotation.x=Math.sin(q.elapsed*8)*.3;
   for(const [i,b] of laundryBubbles.entries())b.position.y=.82+((q.elapsed*1.8+i*.2)%1)*.14;
   showPractice(a,q.elapsed/q.duration,'laundry');if(q.elapsed<q.duration)return false;
   stopLaundry();stopPractice();a.laundryBundle.visible=true;for(const [i,arm] of a.arms.entries()){arm.position.set(i?.24:-.24,.75,.18);arm.rotation.x=-1.1}
   q.phase='return';q.elapsed=0;status(a.name+' is carrying the folded clothes home. Nothing is saved yet.');return false;
  }
  const p=q.returnWaypoints[q.returnIndex],dx=p.x-a.g.position.x,dz=p.z-a.g.position.z,d=Math.hypot(dx,dz),step=elapsed*3.4;
  if(d<=step){a.g.position.x=p.x;a.g.position.z=p.z;q.returnIndex++}
  else if(d>0){a.g.position.x+=dx/d*step;a.g.position.z+=dz/d*step;a.g.rotation.y=Math.atan2(dx,dz)}
  highlight();return q.returnIndex>=q.returnWaypoints.length;
 }
 function gardenResult(id){const record=getGardenerProgress?.(id);return record?' completed a garden shift · '+record.shifts+' completed, '+record.rank+'. Household funds '+record.credits+' miniature credits.':' completed a garden shift.'}
 function readingResult(id){const skill=getReadingSkill?.(id);return skill?' finished reading. Reading level '+skill.level+' ('+skill.xp+'/'+skill.maxXP+' XP).':' finished reading.'}
 function paintingResult(id){const skill=getPaintingSkill?.(id);return skill?' finished painting practice. Painting level '+skill.level+' ('+skill.xp+'/'+skill.maxXP+' XP).':' finished painting practice.'}
 function tick(dt){
  const elapsed=Math.max(0,Math.min(.1,dt));sessionSeconds+=elapsed;updateDishes();updateLaundry();
  if(activity){
   const q=activity,a=actors.get(q.resident),reading=q.kind==='read',washing=q.kind==='wash',toileting=q.kind==='toilet',eating=q.kind==='eat',painting=q.kind==='paint',cooking=q.kind==='cook',gardening=q.kind==='garden-work',dishwashing=q.kind==='dishes',laundering=q.kind==='laundry',object=objectFor(q.kind);q.elapsed+=elapsed;
   if(reading){a.book.rotation.z=Math.sin(q.elapsed*2.5)*.035;a.book.rotation.x=-.25+Math.sin(q.elapsed*3)*.04;showPractice(a,q.elapsed/q.duration,'reading');}
   else if(washing||dishwashing){for(const [i,d] of droplets.entries())d.position.y=1.04-((q.elapsed*2+i*.27)%1)*.20;for(const [i,arm] of a.arms.entries())arm.rotation.x=-1.15+Math.sin(q.elapsed*9+i*Math.PI)*.20;if(dishwashing){scrubPlate.rotation.z=Math.sin(q.elapsed*7)*.2;showPractice(a,q.elapsed/q.duration,'dishes');}}
   else if(toileting){occupiedLamp.scale.setScalar(.8+.2*Math.sin(q.elapsed*3));}
   else if(eating){fridgeDoor.rotation.y=-Math.PI/2*Math.max(0,1-Math.max(0,q.elapsed-.6)*2);a.snack.visible=q.elapsed>.55;a.arms[1].rotation.x=-.65-Math.sin(q.elapsed*5)*.35;a.snack.position.y=.95+Math.sin(q.elapsed*5)*.08;}
   else if(painting){a.arms[1].rotation.x=-1.05+Math.sin(q.elapsed*5)*.17;a.brush.position.y=1.12+Math.sin(q.elapsed*5)*.12;a.brush.rotation.z=Math.sin(q.elapsed*3)*.18;showPractice(a,q.elapsed/q.duration);}
   else if(cooking){if(!tickMeal(q,a,elapsed))return;}
   else if(gardening){if(!tickGardenWork(q,a,elapsed))return;}
   else if(laundering){if(!tickLaundry(q,a,elapsed))return;}
   else{sleepGlow.position.y=1.35+Math.sin(q.elapsed*3)*.1;sleepGlow.scale.setScalar(.7+.25*Math.sin(q.elapsed*4));}
   if(gardening||laundering||q.elapsed>=q.duration){
    activity=null;sleepGlow.visible=false;stopWater();stopPrivacy();stopFridge();stopCook();stopPractice();stopGardenWork();stopDishes();stopLaundry();
    if(completeUse(q.kind,q.resident,q.from)){a.location=object.lotId;const end=cooking?q.chair.approach:gardening||laundering?object.finish:object.approach;a.g.position.set(end.x,.12,end.z);resetPose(a);if(painting)a.easelExit=miniatureEaselRoute(object.lotId,buildRecord.easel.placement).slice().reverse();status(a.name+(reading?readingResult(q.resident):washing?' finished washing.':toileting?' finished using the private toilet.':dishwashing?' washed one dish. '+(getDishes?.()?.dirty||0)+' remaining.':laundering?' washed and put away one laundry load.':eating?' finished a snack.':painting?paintingResult(q.resident):cooking?' prepared and ate a pantry meal.':gardening?gardenResult(q.resident):' woke up refreshed.'));}
    else{restoreActor(a,q.from);status(gardening?'Shift could not be saved. No pay, needs, or miniature time changed.':cooking?'Meal could not be saved. Pantry, needs and miniature time are unchanged.':dishwashing?'Dishes could not be saved. Dirty dishes and miniature time are unchanged.':laundering?'Laundry could not be saved. Clothes and miniature time are unchanged.':painting||reading?'Practice could not be saved. No skill or need change was added.':'Activity could not be saved. No need change was added.');}
    updateDishes();updateLaundry();finishAction(q.id);highlight();
   }
   return;
  }
  if(!travel){dispatchNext();if(!travel&&!activity)maybeAutonomy(elapsed);return}const q=travel,a=actors.get(q.resident),p=q.waypoints[q.index],dx=p.x-a.g.position.x,dz=p.z-a.g.position.z,d=Math.hypot(dx,dz),step=elapsed*4.8;
  if(d<=step){
   a.g.position.x=p.x;a.g.position.z=p.z;q.index++;
   if(q.index===q.waypoints.length){
    travel=null;
    if(q.action==='rest'||q.action==='read'||q.action==='wash'||q.action==='toilet'||q.action==='eat'||q.action==='paint'||q.action==='cook'||q.action==='garden-work'||q.action==='dishes'||q.action==='laundry'){beginActivity(q,a);return}
    const result=q.from===q.to||onArrival(q.resident,q.from,q.to);
    if(result){a.location=q.to;status(a.name+' arrived at '+miniatureDestination(q.to).label+'.')}
    else{restoreActor(a,q.from);status('Could not complete travel. Resident returned to the prior location.')}
    finishAction(q.id);
   }
  }else if(d>0){a.g.position.x+=dx/d*step;a.g.position.z+=dz/d*step;a.g.rotation.y=Math.atan2(dx,dz)}
  highlight();
 }
 function click(x,y,rect){
  scene.updateMatrixWorld(true);camera.updateMatrixWorld();pointer.set((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);
  const hits=ray.intersectObjects(pickables.filter(o=>{if(!o.parent)return false;for(let p=o;p;p=p.parent)if(!p.visible)return false;return true}),false),q=activity||travel,kind=q?.kind||q?.action;
  if(builder){
   if(builder.selected){const cell=hits.find(h=>h.object.userData.buildCell);if(cell)return previewCell(cell.object.userData.buildCell)}
   if(hits.some(h=>h.object.userData.chair))return selectBuildChair();
   if(hits.some(h=>h.object.userData.lamp))return selectBuildLamp();
   if(hits.some(h=>h.object.userData.easel))return selectBuildEasel();
   status('Choose the reading chair, table lamp or a green placement cell.');return false;
  }
  if(q?.resident===selected&&kind==='rest'&&hits.some(h=>h.object.userData.bed))return bed();
  if(q?.resident===selected&&kind==='read'&&hits.some(h=>h.object.userData.chair))return chair();
  if(q?.resident===selected&&kind==='wash'&&hits.some(h=>h.object.userData.sink))return sink();
  if(q?.resident===selected&&kind==='toilet'&&hits.some(h=>h.object.userData.toilet))return toilet();
  if(q?.resident===selected&&kind==='eat'&&hits.some(h=>h.object.userData.fridge))return fridge();
  if(q?.resident===selected&&kind==='paint'&&hits.some(h=>h.object.userData.easel))return easel();
  if(q?.resident===selected&&kind==='cook'&&(hits.some(h=>h.object.userData.meal)||(q.phase==='dine'&&hits.some(h=>h.object.userData.chair))))return meal();
  if(q?.resident===selected&&kind==='laundry'&&hits.some(h=>h.object.userData.laundry))return laundry();
  if(q?.resident===selected&&kind==='dishes'&&hits.some(h=>h.object.userData.dishes))return dishes();
  if(q?.resident===selected&&kind==='garden-work'&&hits.some(h=>h.object.userData.gardenJob))return gardenWork();
  for(const h of hits){if(h.object.userData.laundry)return laundry();if(h.object.userData.dishes)return dishes();if(h.object.userData.gardenJob)return gardenWork();if(h.object.userData.meal)return meal();if(h.object.userData.easel)return easel();if(h.object.userData.fridge)return fridge();if(h.object.userData.bed)return bed();if(h.object.userData.chair)return chair();if(h.object.userData.sink)return sink();if(h.object.userData.toilet)return toilet();if(h.object.userData.lamp)return toggleLamp();if(h.object.userData.resident&&actors.has(h.object.userData.resident))return select(h.object.userData.resident);if(h.object.userData.destination)return route(h.object.userData.destination)}return false
 }
 function pan(dx,dz){target.x=Math.max(-8,Math.min(8,target.x+dx));target.z=Math.max(-6,Math.min(6,target.z+dz));orient()}
 function adjustZoom(delta,w,h){zoom=Math.max(.55,Math.min(1.5,zoom+delta));resize(w,h)}
 function dispose(){for(const g of geometry)g.dispose();for(const m of materials)m.dispose();for(const t of textures)t.dispose();scene.clear()}
 return {scene,camera,resize,sync,cycle,select,route,bed,chair,sink,toilet,fridge,easel,meal,gardenWork,dishes,laundry,toggleAutonomy,toggleBuild,selectBuildLamp,selectBuildEasel,toggleLamp,rotatePreview,placePreview,undoBuild,cancelBuild,isBuilding:()=>!!builder,cancelAction,reorderAction,click,tick,pan,panScreen,focusView,adjustZoom,dispose,snapshot:()=>({selected,autonomyEnabled,queue:queue.snapshot(),build:{active:!!builder,selected:!!builder?.selected,item:builder?.selected,preview:builder?.preview?{...builder.preview}:null,record:readDollhouseBuild(buildRecord),ghostVisible:ghostChair.visible||ghostLamp.visible||ghostEasel.visible,ghostEasel:{visible:ghostEasel.visible,x:ghostEasel.position.x,z:ghostEasel.position.z,yaw:ghostEasel.rotation.y},easel:{visible:easelGroup.visible,x:easelGroup.position.x,z:easelGroup.position.z,yaw:easelGroup.rotation.y},ghostLamp:{visible:ghostLamp.visible,x:ghostLamp.position.x,y:ghostLamp.position.y,z:ghostLamp.position.z,yaw:ghostLamp.rotation.y},lamp:{visible:lampGroup.visible,x:lampGroup.position.x,y:lampGroup.position.y,z:lampGroup.position.z,yaw:lampGroup.rotation.y,lit:buildRecord.lamp.lit,intensity:lampLight.intensity},ghost:{x:ghostChair.position.x,z:ghostChair.position.z,yaw:ghostChair.rotation.y},chair:{x:chairGroup.position.x,z:chairGroup.position.z,yaw:chairGroup.rotation.y}},travel:travel?{...travel}:null,rest:activity?.kind==='rest'?{...activity}:null,reading:activity?.kind==='read'?{...activity}:null,washing:activity?.kind==='wash'?{...activity}:null,waterVisible:washStream.visible,toileting:activity?.kind==='toilet'?{...activity}:null,privacyVisible:privacyScreen.visible,eating:activity?.kind==='eat'?{...activity}:null,fridgeDoorYaw:fridgeDoor.rotation.y,painting:activity?.kind==='paint'?{...activity}:null,practiceProgress:{visible:practiceBar.visible,ratio:practiceRatio,kind:practiceSkill},cooking:activity?.kind==='cook'?{...activity}:null,dishwashing:activity?.kind==='dishes'?{...activity}:null,dirtyDishesVisible:dirtyPlates.filter(m=>m.visible).length,scrubPlateVisible:scrubPlate.visible,laundry:activity?.kind==='laundry'?{...activity}:null,laundryDirtyVisible:laundryDirty.visible,laundryCleanVisible:laundryClean.visible,laundryScrubVisible:scrubCloth.visible,laundryBubblesVisible:laundryBubbles.some(m=>m.visible),gardenWorking:activity?.kind==='garden-work'?{...activity}:null,gardenWaterVisible:gardenWater.some(m=>m.visible),spoonVisible:spoon.visible,servingPlateVisible:servingPlate.visible,actors:[...actors.entries()].map(([id,a])=>({id,location:a.location,x:a.g.position.x,z:a.g.position.z,yaw:a.g.rotation.y,lying:a.g.rotation.x===-Math.PI/2,seated:a.book.visible||a.dining,dining:a.dining,mealPlateVisible:a.heldMeal.visible,snackVisible:a.snack.visible,brushVisible:a.brush.visible,wateringCanVisible:a.wateringCan.visible,laundryBundleVisible:a.laundryBundle.visible,visible:a.g.visible}))})};
}
