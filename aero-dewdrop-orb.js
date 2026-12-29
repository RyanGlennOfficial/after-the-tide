// Ocean Rest Court: a bounded original chrome-blue optical sculpture.
// The analytic reflected sky/ground is an authored stylized environment,
// not a live scene mirror or an aquarium habitat.
export const AERO_DEWDROP_ID='aero.ocean-rest.dewdrop-orb';
export function isAeroDewdropCourt(region,rest){
 return region?.id==='world-ocean'&&rest?.kind==='court'&&rest.name==='Ocean Rest Court'&&rest.style==='aquatic';
}
const dayFactor=minute=>{
 const t=((Number.isFinite(minute)?minute:720)%1440+1440)%1440;
 return Math.max(0,Math.min(1,(t-300)/180,(1200-t)/180));
};
export function createAeroDewdropOrb(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=AERO_DEWDROP_ID;root.userData={featureId:AERO_DEWDROP_ID,fictional:true};
 const surface=new THREE.ShaderMaterial({uniforms:{day:{value:1},glow:{value:0},prism:{value:0}},vertexShader:`
 varying vec3 nWorld; varying vec3 pWorld;
 void main(){vec4 world=modelMatrix*vec4(position,1.);pWorld=world.xyz;nWorld=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`
 uniform float day; uniform float glow; uniform float prism; varying vec3 nWorld; varying vec3 pWorld;
 void main(){
 vec3 n=normalize(nWorld),v=normalize(cameraPosition-pWorld),r=reflect(-v,n);
 float horizon=smoothstep(-.08,.10,r.y),zenith=clamp(r.y,0.,1.);
 vec3 sky=mix(vec3(.48,.78,.92),vec3(.018,.16,.42),pow(zenith,.6));
 float cloudA=exp(-pow((r.y-.28-.12*sin(r.x*2.6+r.z*2.1))*7.,2.));
 float cloudB=exp(-pow((r.y-.64-.07*sin(r.z*3.1-r.x*2.2))*10.,2.));
 float clouds=max(cloudA*.78,cloudB*.52)*smoothstep(-.88,.6,r.x+.5*r.z);
 sky=mix(sky,vec3(.94,.98,1.),clouds);
 vec3 land=mix(vec3(.006,.026,.075),vec3(.045,.31,.38),smoothstep(-.9,-.16,r.y));
 float shore=exp(-pow((r.y+.12+.025*sin(r.x*5.+r.z*2.))*22.,2.));
 land=mix(land,vec3(.18,.63,.55),shore*.55);
 vec3 daylight=mix(land,sky,horizon);
 vec3 night=mix(mix(vec3(.004,.009,.035),vec3(.014,.105,.15),smoothstep(-.85,-.10,r.y)),mix(vec3(.15,.31,.48),vec3(.012,.04,.14),pow(zenith,.72)),horizon);
 float moon=pow(max(0.,dot(r,normalize(vec3(-.45,.65,.6)))),64.);
 float sun=pow(max(0.,dot(r,normalize(vec3(-.45,.65,.6)))),34.);
 vec3 c=mix(night,daylight,day)+vec3(1.25,1.4,1.6)*(day*sun+(1.-day)*moon*.9);
 float fresnel=pow(1.-max(dot(v,n),0.),3.);
 c+=vec3(.08,.16,.22)*fresnel+glow*vec3(.008,.027,.05);
 // An authored optical film refracts the existing analytic sky, not the live scene.
 float band=.5+.5*sin(5.5*r.y+2.2*r.x);
 vec3 rainbow=mix(vec3(.40,.12,.48),vec3(.50,.72,.20),band);
 c=mix(c,c*.68+rainbow*(.26+.42*day),prism*(.30+.62*fresnel));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 surface.name='Dewdrop chrome | analytic reflection';
 const orb=new THREE.Mesh(new THREE.SphereGeometry(.66,lowCost?20:36,lowCost?12:24),surface);orb.name='chrome blue dewdrop';orb.position.y=1.69;root.add(orb);
 const trim=new THREE.MeshStandardMaterial({color:0xb8edf2,roughness:.27,metalness:.45});
 const rim=new THREE.Mesh(new THREE.TorusGeometry(.72,.022,7,lowCost?24:40),trim);rim.name='orb equator';rim.rotation.x=Math.PI/2;rim.position.y=1.69;root.add(rim);
 // Surface pearls remain attached to the spherical boundary.
 const dropMat=new THREE.MeshStandardMaterial({color:0xe0fcff,roughness:.09,metalness:.08,emissive:0x26778c,emissiveIntensity:.22});
 const count=lowCost?8:15,drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),dropMat,count);drops.name='surface dewdrops';root.add(drops);
 const pose=new THREE.Object3D(),axis=new THREE.Vector3(0,1,0),dir=new THREE.Vector3();
 for(let i=0;i<count;i++){const a=i*2.399963,b=.14+(i%5)*.22,lat=-.65+b;dir.set(Math.cos(a)*Math.cos(lat),Math.sin(lat),Math.sin(a)*Math.cos(lat));pose.position.copy(dir).multiplyScalar(.665).add(orb.position);pose.quaternion.setFromUnitVectors(axis,dir);const w=.025+(i%3)*.011;pose.scale.set(w,.023,w*1.1);pose.updateMatrix();drops.setMatrixAt(i,pose.matrix);}
 drops.computeBoundingBox();
 const stemMat=new THREE.MeshStandardMaterial({color:0xb8edf2,roughness:.27,metalness:.45,emissive:0x26778c,emissiveIntensity:.15});
 const stem=new THREE.Mesh(new THREE.CylinderGeometry(.075,.10,.70,10),stemMat);stem.name='Dewdrop prism selector';stem.position.set(1.38,.72,.42);root.add(stem);
 const marker=new THREE.Mesh(new THREE.SphereGeometry(.12,12,8),new THREE.MeshStandardMaterial({color:0x8fe8ef,emissive:0x2abbd6,emissiveIntensity:.24,roughness:.25}));marker.name='Dewdrop observation marker';marker.position.set(1.48,1.10,.42);root.add(marker);
 let active=false,elapsed=0,generation=0,prism=false;
 function palette(){surface.uniforms.prism.value=prism?1:0;stemMat.color.setHex(prism?0xe8b3e9:0xb8edf2);stemMat.emissive.setHex(prism?0xc04fa4:0x26778c);stemMat.emissiveIntensity=prism?.68:.15;dropMat.color.setHex(prism?0xffd9ec:0xe0fcff);dropMat.emissive.setHex(prism?0xc6539c:0x26778c);dropMat.emissiveIntensity=active?.8:prism?.47:.22;}
 function stop(){generation++;active=false;elapsed=0;surface.uniforms.glow.value=0;marker.material.emissiveIntensity=.24;palette();}
 const state={id:AERO_DEWDROP_ID,root,orb,rim,drops,marker,stem,dropMat,get prism(){return prism;},get active(){return active;},get day(){return surface.uniforms.day.value;},get glow(){return surface.uniforms.glow.value;},
  togglePrism(){if(active)return false;prism=!prism;palette();return true;},
  observe({schedule=null}={}){if(active)return false;active=true;elapsed=0;surface.uniforms.glow.value=1;marker.material.emissiveIntensity=.9;palette();const own=++generation;if(typeof schedule==='function')schedule(()=>{if(active&&own===generation)stop()},4500);return true;},
  tick(dt,{visible=true,minute=720,reducedMotion=false}={}){surface.uniforms.day.value=dayFactor(minute);if(!visible){if(active)stop();if(prism){prism=false;palette();}return;}if(!active||!Number.isFinite(dt)||dt<=0)return;elapsed+=Math.min(dt,1);if(elapsed>=3.5){stop();return;}surface.uniforms.glow.value=reducedMotion?1:.85+Math.sin(elapsed*2)*.15;},stop};
 root.dewdrop=state;return root;
}
