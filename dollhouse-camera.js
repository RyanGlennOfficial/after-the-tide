// Camera presentation only: authored miniature geometry and all simulation IDs
// remain unchanged. Fit the full neighborhood at zoom 1; explicit closer
// cottage framing and drag-pan are views of the same world, not new locations.
const finite=Number.isFinite;
export function miniatureCameraFrustum(width,height,zoom=1){
 const aspect=Math.max(.2,finite(width)&&width>0&&finite(height)&&height>0?width/height:1),safeZoom=finite(zoom)?Math.max(.55,Math.min(1.5,zoom)):1;
 const span=Math.max(9,12/aspect)*safeZoom;return {left:-span*aspect,right:span*aspect,top:span,bottom:-span};
}
export function miniatureCameraPreset(id){
 if(id==='overview')return {x:0,z:0,zoom:1};
 if(id==='cottage')return {x:-5,z:-3,zoom:.62};
 return null;
}
export function miniaturePanDelta(dx,dy,rect,frustum){
 if(![dx,dy,rect?.width,rect?.height,frustum?.left,frustum?.right,frustum?.top,frustum?.bottom].every(finite)||rect.width<=0||rect.height<=0)return null;
 return {x:-dx*(frustum.right-frustum.left)/rect.width,z:-dy*(frustum.top-frustum.bottom)/rect.height*Math.SQRT2};
}
