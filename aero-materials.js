/** Original Ratlaw Aero surface presets. No environment/texture network requests,
 * displacement, or changes to collision/geometry. Opaque surfaces deliberately
 * avoid transmission and extra framebuffer passes; clear acrylic is explicitly
 * opt-in for props whose contents must remain legible. */
const PRESETS=Object.freeze({
 water:Object.freeze({color:0x58b9ce,roughness:.26,metalness:.03}),
 ceramic:Object.freeze({color:0xf2fff9,roughness:.31,metalness:0}),
 enamel:Object.freeze({color:0x83c8c5,roughness:.40,metalness:.12}),
 brushedMetal:Object.freeze({color:0xc0d7d9,roughness:.44,metalness:.30}),
 acrylic:Object.freeze({color:0xa0e5e7,roughness:.28,metalness:0,transparent:true,opacity:.55,depthWrite:false})
});
export const AERO_SURFACES=Object.freeze(Object.keys(PRESETS));
export function createAeroMaterial(THREE,kind,{lowCost=false}={}){
 const p=PRESETS[kind];if(!Object.hasOwn(PRESETS,kind))throw new RangeError('Unknown Aero surface');
 if(kind==='acrylic'&&lowCost)return new THREE.MeshStandardMaterial({...p,roughness:.48,opacity:.67});
 return new THREE.MeshStandardMaterial({...p,roughness:lowCost?Math.max(.48,p.roughness):p.roughness});
}
