// World-space surface detail and instanced planting. No simulation or save state.
import * as T from 'three'

const noise = `
float hash2(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float grain(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),
 mix(hash2(i+vec2(0,1)),hash2(i+vec2(1)),f.x),f.y);
}`

function surfaces(mats,time){
 const types={grass:'meadow',path:'stone',slate:'stone',water:'water',dirt:'meadow',soil:'meadow',asphalt:'stone',river:'water',lake:'water'}
 for(const [name,type] of Object.entries(types)){
  const m=mats[name]
  if(!m)continue
  m.customProgramCacheKey=()=>type
  m.onBeforeCompile=s=>{
   s.uniforms.seasonTime=time
   s.vertexShader='varying vec3 parkPos;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\nparkPos=(modelMatrix*vec4(transformed,1.)).xyz;')
   s.fragmentShader='varying vec3 parkPos;uniform float seasonTime;\n'+noise+'\n'+s.fragmentShader
   const code={
    meadow:`diffuseColor.rgb*=.68+.5*grain(parkPos.xz*.33)+.21*grain(parkPos.xz*12.);`,
    stone:`diffuseColor.rgb*=.78+.22*grain(parkPos.xz*.5)+.16*grain(parkPos.xz*30.);
     if(parkPos.z>374.&&parkPos.z<552.&&parkPos.y<0.){
      vec2 sea=parkPos.xz*1.3;
      float caustic=abs(grain(sea+seasonTime*.25)-grain(sea*1.4-seasonTime*.22));
      diffuseColor.rgb*=vec3(.14,.58,.74)+vec3(.09,.42,.46)*pow(1.-caustic,14.);
     }
     if(parkPos.z>584.&&parkPos.z<712.&&parkPos.y<0.)diffuseColor.rgb*=vec3(.59,.36,.32);`,
    water:`vec2 uvW=parkPos.xz*vec2(1.7,4.);
     float crest=grain(uvW+seasonTime*.44)+grain(uvW*1.6-seasonTime*.36);
     diffuseColor.rgb=mix(vec3(.009,.09,.12),vec3(.065,.49,.45),crest*.52);
     diffuseColor.rgb+=vec3(.85,.94,1.)*smoothstep(1.53,1.8,crest);`
   }
   s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+code[type])
  }
 }
}

function skyShader(sky,time){
 Object.assign(sky.uniforms,{seasonTime:time,solar:{value:new T.Vector3()},rain:{value:0},aurora:{value:0}})
 sky.fragmentShader=`varying vec3 v; uniform vec3 top,bottom,solar; uniform float seasonTime,rain,aurora;
 ${noise}
 void main(){
 vec3 d=normalize(v);
 float day=smoothstep(.035,.44,top.b);
 vec3 zenith=top*vec3(.56,.84,1.);
 vec3 c=mix(bottom,zenith,smoothstep(-.08,.6,d.y));
 vec2 p=d.xz/(max(d.y,.0)+.15)*1.85+seasonTime*.009;
 float n=grain(p)*.56+grain(p*2.1)*.26+grain(p*4.3)*.12+grain(p*9.)*.06;
 float cloud=smoothstep(.47,.72,n)*smoothstep(.01,.24,d.y);
 float glow=max(dot(d,solar),0.);
 c=mix(c,mix(bottom,vec3(1.),.63),cloud*day*.8);
 c+=day*vec3(1.,.69,.32)*(pow(glow,12.)*.29+pow(glow,180.)*.65+smoothstep(.9995,.9998,glow));
 c=mix(c,vec3(.24,.34,.41)*(.13+day),rain*.65);
 if(aurora>0.){
  float a=atan(d.x,d.z), t=seasonTime*.22;
  float band=d.y-.36-.085*sin(4.*a+t)-.048*cos(9.*a-t);
  float ribbon=smoothstep(-.04,.01,band)*exp(-max(0.,band)*9.);
  c+=vec3(.045,.85,.53)*ribbon*(.34+grain(vec2(66.*a,t))*.6)*aurora;
  c+=vec3(.36,.12,.64)*exp(-abs(band-.13)*12.)*aurora;
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
}

// Batches are divided into strips to keep offscreen trees out of the draw list.
function planting(scene,rng){
 const shape=new T.Object3D(), batches=new Map()
 const geometries=[new T.CylinderGeometry(.54,1,1,7),new T.ConeGeometry(1,1,9),new T.DodecahedronGeometry(1)]
 const mat=new T.MeshStandardMaterial({flatShading:true,roughness:.94})
 function put(k,x,y,z,w,h,d,color,tilt=0){
  const key=[k,Math.floor(z/48),Math.floor(x/48)].join('/')
  if(!batches.has(key))batches.set(key,{k,items:[]})
  shape.position.set(x,y,z)
  shape.rotation.set(0,x+z,tilt)
  shape.scale.set(w,h,d)
  shape.updateMatrix()
  batches.get(key).items.push([shape.matrix.clone(),new T.Color(color)])
 }
 function fir(x,z,h,i,y=0){
  put(0,x,y+h*.32,z,h*.024,h*.64,h*.024,0x594134)
  for(let j=0;j<5;j++){
   let w=h*(.235-j*.033)
   put(1,x,y+h*(.35+j*.126),z,w,h*(.44-j*.022),w,[0x163832,0x1b483c,0x255544,0x30624a,0x487657][j],.08*rng(i+j))
  }
 }
 for(let side of [-1,1]){
  for(let i=0;i<410;i++){
   let z=i*2.38-65, x=side*(83+rng(i+29)*25)
   if(z< -10)x=side*(27+rng(i+9)*18)
   fir(x,z,9+rng(i+22)*16,i,z>770?6:-3)
  }
  for(let i=0;i<28;i++)fir(side*(8+rng(114+i)*29),-2+rng(i)*2,5+rng(42+i)*9,i)
  for(let i=0;i<16;i++)fir(side*(i*2.7),-50-rng(i)*7,8+rng(i)*13,i)
  for(let i=0;i<170;i++){
   let x=side*(6.3+rng(i+12)*18), z=-3.25-rng(i+13)*1.5
   let h=.28+rng(i+14)*.65
   put(2,x,h*.46,z,.45,h,.45,[0x355f38,0x688643,0x43794a][i%3])
   for(let j=0;j<4;j++)put(2,x+.24*Math.cos(j),h*1.28,z+.25*Math.sin(j),.085,.095,.08,[0xffb037,0xff875e,0xffe5ae,0xe5869d][i%4])
  }
 }
 for(let {k,items} of batches.values()){
  const mesh=new T.InstancedMesh(geometries[k],mat,items.length)
  items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  mesh.raycast=()=>{}
  mesh.receiveShadow=mesh.castShadow=true
  scene.add(mesh)
 }
}

export function installHabitat({scene,camera,renderer,skyMat,starfield,sun,hemi,mats,rng,people,animals}){
 const time={value:0}
 surfaces(mats,time)
 skyShader(skyMat,time)
 planting(scene,rng)
 // Keep deep sky independent of the playable district draw distance.
 starfield.scale.setScalar(.24)
 const sprite=document.createElement('canvas')
 sprite.width=sprite.height=64
 const brush=sprite.getContext('2d'),glow=brush.createRadialGradient(32,32,0,32,32,32)
 glow.addColorStop(0,'#ffffff')
 glow.addColorStop(.32,'#ffffffe6')
 glow.addColorStop(.58,'#ffffff36')
 glow.addColorStop(1,'#ffffff00')
 brush.fillStyle=glow
 brush.fillRect(0,0,64,64)
 const softness=new T.CanvasTexture(sprite)
 starfield.material.map=softness
 starfield.material.size=.80
 starfield.material.depthWrite=false
 skyMat.vertexShader=skyMat.vertexShader.replace('vec4(position,1.);','vec4(position,1.);gl_Position.z=gl_Position.w*.99999;')
 camera.far=125
 camera.updateProjectionMatrix()
 hemi.color.set(0xfff6ed)
 hemi.groundColor.set(0x61777c)
 sun.color.set(0xffdeb4)
 renderer.toneMappingExposure=1.03
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.enabled=true
 sun.castShadow=true
 scene.add(sun.target)
 Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:240})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.set(1536,1536)
 sun.shadow.normalBias=.036
 sun.shadow.bias=-.00032
 scene.traverse(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||o.material.transparent)return
  o.receiveShadow=true
  if(o.scale.y>.29&&o.scale.x<24&&o.scale.z<24)o.castShadow=true
 })
 for(const a of [...people,...animals])a.g?.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=true})
 // Soft ground contact under moving figures, including on economy settings.
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=64
 const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(32,32,0,32,32,32)
 gradient.addColorStop(0,'#091917ab');gradient.addColorStop(1,'#09191700')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64)
 const contact=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false})
 const plane=new T.PlaneGeometry(1.45,1.08)
 plane.rotateX(-Math.PI/2)
 for(const a of [...people,...animals]){
  if(!a.g)continue
  const shade=new T.Mesh(plane,contact)
  shade.position.y=.078
  shade.raycast=()=>{}
  a.g.add(shade)
 }
 const sunDir=new T.Vector3(-.5,.65,-.6).normalize()
 const pts=[]
 for(let i=0;i<350;i++)pts.push(rng(i)*38-19,rng(i+414)*9-2,rng(i+820)*38-19)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const dust=new T.Points(geo,new T.PointsMaterial({map:softness,color:0xffe5a4,size:.06,transparent:true,opacity:.62,depthWrite:false,blending:T.AdditiveBlending}))
 scene.add(dust)
 const fogBase=new T.Color(),tint=new T.Color()
 let rich=true
 function quality(on){
  rich=on
  sun.castShadow=on
  renderer.shadowMap.enabled=on
  renderer.setPixelRatio(Math.min(devicePixelRatio,on?1.6:1))
  camera.far=on?125:94
  camera.updateProjectionMatrix()
 }
 return {quality,tick(t,minute,rain,zone,earned=false){
  time.value=t*.001
  // Grade interiors by camera position, including ride and follow cameras.
  const z=camera.position.z
  const envelope=(start,end)=>Math.max(0,Math.min(1,(z-start)/14,(end-z)/14))
  const sea=envelope(363,564),cave=envelope(570,727)
  hemi.color.set(0xfff6ed).lerp(tint.set(0x87dbff),sea*.86).lerp(tint.set(0xffbc96),cave*.77)
  hemi.groundColor.set(0x61777c).lerp(tint.set(0x1b6689),sea).lerp(tint.set(0x634069),cave)
  scene.fog.color.lerp(fogBase.set(0x154156),sea*.43).lerp(fogBase.set(0x402c46),cave*.4)

  let arc=minute/720*Math.PI-Math.PI/2
  sunDir.set(-85*Math.cos(arc),Math.max(12,95*Math.sin(arc)),-65).normalize()
  skyMat.uniforms.solar.value.copy(sunDir)
  skyMat.uniforms.rain.value=rain?1:0
  sun.target.position.copy(camera.position).round()
  sun.position.copy(sun.target.position).addScaledVector(sunDir,110)
  skyMat.uniforms.aurora.value=earned&&zone===4?T.MathUtils.clamp(Math.abs(minute-720)/60-6,0,1):0
  dust.visible=rich&&!rain&&zone!==4
  dust.position.copy(camera.position)
  dust.rotation.y=time.value*.014
  dust.position.y+=Math.sin(time.value*.55)*.48
  dust.material.color.set(zone===2?0x8ceaff:zone===3?0xc59aff:0xffdf8a)
 }}
}
