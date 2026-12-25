/** Original lightweight soap-film shader; no textures, refraction, or camera-feed use.
 * A view-angle gradient suggests reflected sky and an iridescent thin-film rim.
 * Reduced motion freezes film hue; low-cost rendering uses a static stock material. */
export function createAeroBubbleMaterial(THREE,{lowCost=false}={}){
 const material=lowCost?new THREE.MeshStandardMaterial({color:0xb5e9ef,roughness:.3,metalness:.02,transparent:true,opacity:.36,depthWrite:false}):new THREE.ShaderMaterial({
  transparent:true,depthWrite:false,side:THREE.FrontSide,
  uniforms:{filmPhase:{value:0}},
  vertexShader:`varying vec3 vNorm; varying vec3 vEye;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.0);vNorm=normalize(normalMatrix*normal);vEye=-p.xyz;gl_Position=projectionMatrix*p;}`,
  fragmentShader:`uniform float filmPhase; varying vec3 vNorm; varying vec3 vEye;
   void main(){vec3 n=normalize(vNorm); vec3 eye=normalize(vEye); float face=clamp(dot(n,eye),0.,1.);float rim=pow(1.-face,1.7);
    float band=6.2831*(face*1.6+n.y*.15+filmPhase*.08);
    vec3 spectral=.61+.29*cos(vec3(band,band-2.094,band+2.094));
    vec3 base=mix(vec3(.38,.74,.94),vec3(.88,.98,1.),smoothstep(-.5,.8,n.y));
    vec3 color=mix(base,spectral,.72*rim+.12);float glint=pow(max(0.,dot(n,normalize(vec3(-.42,.72,.6)))),32.);
    color=mix(color,vec3(1.),glint*.85);float alpha=clamp(.045+.62*rim+.48*glint,0.,.86);
    gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 material.name=lowCost?'Aero soap film (static low-cost)':'Aero soap film (Fresnel colour)';
 let phase=0;
 return {material,get phase(){return phase},advance(dt,{reducedMotion=false}={}){if(lowCost||reducedMotion||!Number.isFinite(dt)||dt<=0)return;phase=(phase+Math.min(dt,.25))%12.5;material.uniforms.filmPhase.value=phase},reset(){phase=0;if(!lowCost)material.uniforms.filmPhase.value=0}};
}
