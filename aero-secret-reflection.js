// Visit-local Lantern Alcove optical puzzle. A small cubemap is captured only
// on deliberate observation; the puzzle remains operable without WebGL capture.
export const AERO_REFLECTION_ID='aero.hidden-kingdom.secret-reflection';
export const REFLECTION_SYMBOLS=Object.freeze(['circle','triangle','square']);
export function isAeroReflectionCourt(region,rest){return region?.id==='hidden-kingdom'&&rest?.kind==='court'&&rest.name==='Lantern Alcove'&&rest.style==='lantern'}
export function createAeroSecretReflection(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=AERO_REFLECTION_ID;root.userData={featureId:AERO_REFLECTION_ID,fictional:true};
 const trim=new THREE.MeshStandardMaterial({color:0x98e4e9,metalness:.5,roughness:.32});
 const mirror=new THREE.MeshStandardMaterial({color:0x83c9df,metalness:.92,roughness:.13});
 const sphere=new THREE.Mesh(new THREE.SphereGeometry(.60,lowCost?18:32,lowCost?12:20),mirror);sphere.position.y=1.67;sphere.name='Secret reflection sphere';root.add(sphere);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.68,.033,8,32),trim);ring.position.y=1.67;ring.rotation.x=Math.PI/2;root.add(ring);
 const glowMat=new THREE.MeshStandardMaterial({color:0xf5dfa3,emissive:0xe8b849,emissiveIntensity:.85,roughness:.32});
 const shapes=[new THREE.TorusGeometry(.15,.025,8,28),new THREE.RingGeometry(.11,.17,3),new THREE.RingGeometry(.11,.17,4)];
 const clue=new THREE.Group();clue.name='Altered reflection clue';clue.position.set(0,1.67,0);root.add(clue);
 // A stationary contrasting geometric clue is layered over the mirror from the visitor's view.
 const clueDisk=new THREE.Mesh(new THREE.CircleGeometry(.24,32),new THREE.MeshBasicMaterial({color:0x152b48,side:THREE.DoubleSide}));clueDisk.position.z=.735;clue.add(clueDisk);
 const glyphMat=new THREE.MeshBasicMaterial({color:0xffecae,side:THREE.DoubleSide});
 const glyph=new THREE.Mesh(shapes[2],glyphMat);glyph.position.z=.743;glyph.rotation.z=Math.PI/4;clue.add(glyph);clue.visible=false;
 const markers=[],stems=[];
 for(const [x,z,n] of [[1.48,.42,'reflection observation marker'],[-1.48,.42,'reflection selector marker']]){
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.065,.09,.75,9),trim);stem.position.set(x,.70,z);root.add(stem);stems.push(stem);
  const marker=new THREE.Mesh(new THREE.SphereGeometry(.13,12,8),glowMat.clone());marker.name=n;marker.position.set(x,1.10,z);root.add(marker);markers.push(marker);
 }
 stems[0].name='Rose pattern replay stem';stems[0].material=trim.clone();stems[0].material.color.setHex(0xe499bc);stems[0].material.emissive.setHex(0x994268);
 const selectorGlyph=new THREE.Mesh(shapes[0],new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));selectorGlyph.position.set(-1.48,1.33,.42);root.add(selectorGlyph);
 const target=new THREE.WebGLCubeRenderTarget(lowCost?32:64,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
 const camera=new THREE.CubeCamera(.1,32,target);camera.position.copy(sphere.position);root.add(camera);
 let revealed=false,selected=0,goal=2,round=0,solved=false,captures=0;
 const update=()=>{clue.visible=revealed;glyph.geometry=shapes[goal];glyph.rotation.z=goal===2?Math.PI/4:0;selectorGlyph.geometry=shapes[selected];selectorGlyph.rotation.z=selected===2?Math.PI/4:0;markers[0].material.emissiveIntensity=revealed?1:.35;markers[1].material.emissiveIntensity=solved?1.4:.35;glyphMat.color.setHex(solved?0xacffce:0xffecae);stems[0].material.emissiveIntensity=solved?.8:.18};
 function reset(){revealed=false;selected=0;goal=2;round=0;solved=false;mirror.envMap=null;mirror.needsUpdate=true;update()}
 function capture(renderer,scene){if(!renderer||!scene)return false;const visible=sphere.visible,cv=clue.visible;try{sphere.visible=false;clue.visible=false;camera.update(renderer,scene);mirror.envMap=target.texture;mirror.needsUpdate=true;captures++;return true}catch{return false}finally{sphere.visible=visible;clue.visible=cv;}}
 function face(group,view){if(view){const p=new THREE.Vector3();group.getWorldPosition(p);group.lookAt(view.x,p.y,view.z)}}
 const state={id:AERO_REFLECTION_ID,root,sphere,markers,stems,clue,glyph,selectorGlyph,target,get revealed(){return revealed},get selected(){return selected},get goal(){return goal},get round(){return round},get solved(){return solved},get captures(){return captures},
  observe({renderer,scene,view}={}){if(!revealed){capture(renderer,scene);revealed=true;update()}face(clue,view);return solved?'The hidden reflection is restored. Press the rose stem to try another pattern.':`The reflection hides a ${REFLECTION_SYMBOLS[goal]}. Turn the other marker until it shows a ${REFLECTION_SYMBOLS[goal]}.`},
  turn(){if(!revealed)return 'Observe the mirror orb first.';if(solved)return `The ${REFLECTION_SYMBOLS[goal]} is aligned. The hidden reflection is restored.`;selected=(selected+1)%REFLECTION_SYMBOLS.length;solved=selected===goal;update();const symbol=REFLECTION_SYMBOLS[goal];return solved?`${symbol[0].toUpperCase()+symbol.slice(1)} aligned! The hidden reflection is restored. Press the rose stem for a new pattern.`:`The selector shows a ${REFLECTION_SYMBOLS[selected]}.`;},
  nextPattern(){if(!revealed)return 'Observe the mirror orb first.';if(!solved)return 'Align the current clue before changing the pattern.';round=(round+1)%REFLECTION_SYMBOLS.length;goal=(goal+1)%REFLECTION_SYMBOLS.length;selected=(goal+1)%REFLECTION_SYMBOLS.length;solved=false;update();return `New pattern: the reflection hides a ${REFLECTION_SYMBOLS[goal]}. Turn the selector to match.`;},
  tick({visible=true,view}={}){if(!visible){if(revealed||selected||solved)reset();return}face(clue,view);face(selectorGlyph,view)},reset};reset();root.secretReflection=state;return root;
}
