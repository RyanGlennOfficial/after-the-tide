/** Original lightweight soap-film shader; no textures, refraction, or camera-feed use.
 * A view-angle gradient suggests reflected sky and an iridescent thin-film rim.
 * A bounded half-vector lobe moves the lens glint with the viewer and world sun.
 * Reduced motion freezes film hue; low-cost rendering uses a static stock material. */
export function createAeroBubbleMaterial(THREE,{lowCost=false}={}){
 const material=lowCost?new THREE.MeshStandardMaterial({color:0xb5e9ef,roughness:.3,metalness:.02,transparent:true,opacity:.36,depthWrite:false}):new THREE.ShaderMaterial({
  transparent:true,depthWrite:false,side:THREE.FrontSide,
  uniforms:{filmPhase:{value:0},sunWorld:{value:new THREE.Vector3(-.42,.72,-.6).normalize()},sunStrength:{value:.75},sunColor:{value:new THREE.Color(0xffe4b9)}},
  vertexShader:`varying vec3 vNorm; varying vec3 vEye;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.0);vNorm=normalize(normalMatrix*normal);vEye=-p.xyz;gl_Position=projectionMatrix*p;}`,
  fragmentShader:`uniform float filmPhase; uniform vec3 sunWorld; uniform float sunStrength; uniform vec3 sunColor; varying vec3 vNorm; varying vec3 vEye;
   void main(){vec3 n=normalize(vNorm); vec3 eye=normalize(vEye); float face=clamp(dot(n,eye),0.,1.);float rim=pow(1.-face,1.7);
    vec3 sunView=normalize((viewMatrix*vec4(sunWorld,0.)).xyz);
    float exposure=clamp(sunStrength,0.,1.);float sunFacing=max(0.,dot(n,sunView));
    vec3 halfSum=sunView+eye;vec3 halfDir=halfSum*inversesqrt(max(dot(halfSum,halfSum),.0001));
    float reflected=max(0.,dot(n,halfDir))*step(.001,dot(halfSum,halfSum));
    float band=6.2831*(face*1.6+n.y*.15+filmPhase*.08+.10*sunFacing*exposure);
    vec3 spectral=.61+.29*cos(vec3(band,band-2.094,band+2.094));
    vec3 base=mix(vec3(.38,.74,.94),vec3(.88,.98,1.),smoothstep(-.5,.8,n.y));
    vec3 color=mix(base,spectral,(.55+.17*exposure)*rim+.12);
    color=mix(color,sunColor,.16*exposure*sunFacing*rim);
    float glint=pow(reflected,48.)*(.10+.90*exposure)*smoothstep(0.,.22,sunFacing);
    float sheen=pow(reflected,9.)*exposure*.10*smoothstep(0.,.22,sunFacing);
    color=mix(color,sunColor,sheen);
    color=mix(color,mix(vec3(1.),sunColor,.20),glint*.85);float alpha=clamp(.045+.62*rim+.48*glint,0.,.86);
    gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 material.name=lowCost?'Aero soap film (static low-cost)':'Aero soap film (Fresnel colour)';
 let phase=0;
 return {material,get phase(){return phase},setLighting(direction,color,intensity){if(lowCost||!direction||!color||!Number.isFinite(intensity)||!Number.isFinite(direction.x)||!Number.isFinite(direction.y)||!Number.isFinite(direction.z)||direction.lengthSq()<1e-8)return;material.uniforms.sunWorld.value.copy(direction).normalize();material.uniforms.sunColor.value.copy(color);material.uniforms.sunStrength.value=Math.max(0,Math.min(1,intensity/2.5));},advance(dt,{reducedMotion=false}={}){if(lowCost||reducedMotion||!Number.isFinite(dt)||dt<=0)return;phase=(phase+Math.min(dt,.25))%12.5;material.uniforms.filmPhase.value=phase},reset(){phase=0;if(!lowCost)material.uniforms.filmPhase.value=0}};
}
