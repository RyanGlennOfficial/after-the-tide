import {T,V,PI,tau,sin,cos,rnd,abs,max,min,clamp,smooth,group,mesh,box,ell,cyl,mat,canvas,batch,shadow} from './core.js'
import {Reflector} from './Reflector.js'

export const lake=(x,z)=>Math.hypot(x/26,z/18)
export const loop=(x,z)=>Math.hypot(x/32,z/24)
export const path=(x,z)=>min(abs(loop(x,z)-1)*27,abs(x)+max(0,19-abs(z)),abs(z)+max(0,28-abs(x)),
 Math.hypot(abs(x)-25,z+20)*.6, abs(x-z-45)*.7+max(0,17+x,-z-24)) // paved courts and service spurs
export async function landscape(scene,renderer){
 const load=name=>new T.TextureLoader().loadAsync(new URL(name,import.meta.url).href)
 const [sky,atlas,flora]=await Promise.all(['range.webp','surface.webp','flora.webp'].map(load))
 const parts=[0,1,2,3].map(i=>{
  const img=atlas.image,w=img.width/2,h=img.height/2
  let t=canvas(512,512,q=>q.drawImage(img,w*(i%2)+5,h*(i>>1)+5,w-10,h-10,0,0,512,512))
  t.wrapS=t.wrapT=T.MirroredRepeatWrapping
  return t
 })
 atlas.dispose()
 const timber=mat(0xe4bc95,{map:parts[0],bumpMap:parts[0],bumpScale:.034})
 const masonry=mat(0xe3dbc8,{map:parts[3],bumpMap:parts[3],bumpScale:.098})
 const time={value:0},sunset={value:0},sunVector={value:V(0,1,0)}
 sky.colorSpace=T.SRGBColorSpace;sky.wrapS=T.MirroredRepeatWrapping
 const skybox=new T.Mesh(new T.SphereGeometry(210,48,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{panorama:{value:sky},night:sunset,solar:sunVector},
  vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);gl_Position.z=gl_Position.w*.999999;}`,
  fragmentShader:`uniform sampler2D panorama;uniform float night;uniform vec3 solar;varying vec3 ray;
   void main(){
    vec3 d=normalize(ray);float u=atan(d.x,-d.z)/3.14159265;
    float v=clamp(.047+d.y*1.12,.001,.999);
    float edge=abs(fract(u+.41)-.5);
    vec3 horizon=texture2D(panorama,vec2(u+.41,v)).rgb;
    horizon=mix(horizon,texture2D(panorama,vec2(.35+u*.18,v)).rgb,smoothstep(.345,.499,edge));
    horizon=mix(horizon,vec3(.18,.37,.66),smoothstep(.68,.98,d.y));
    float disc=max(dot(d,solar),0.);
    vec3 haze=vec3(1.,.65,.31)*(pow(disc,12.)*.34+pow(disc,340.)*.84+smoothstep(.99975,.99994,disc)*4.);
    vec2 grid=vec2(u*470.,d.y*610.);
    vec2 id=floor(grid);
    float stars=step(.984,fract(sin(dot(id,vec2(43.71,78.233)))*4317.31))*(1.-smoothstep(.0,.38,length(fract(grid)-.5)))*smoothstep(.145,.32,d.y);
    vec3 moonlight=mix(vec3(.026,.064,.133),vec3(.004,.009,.04),smoothstep(.06,.67,d.y));
    vec3 c=mix(horizon+haze,moonlight+stars*.79+horizon*.034,night);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 }))
 skybox.renderOrder=-1000;skybox.frustumCulled=false;skybox.raycast=()=>{}
 scene.add(skybox)
 const ground=new T.PlaneGeometry(204,194,408,388)
 ground.rotateX(-PI/2)
 const pos=ground.attributes.position, colors=[]
 for(let j=0;j<pos.count;j++){
  let x=pos.getX(j),z=pos.getZ(j),r=lake(x,z),outside=smooth(42,80,Math.hypot(x*.85,z*.83)),edge=(r-1)*22
  let wear=path(x,z), bank=1-smooth(0,2,edge)
  let y=-.95*bank+outside*(6+4*sin(x*.17)*cos(z*.11)+2*sin(x*.24+z*.38))
  let roughness=clamp((wear-2.3)*.3)*(abs(x)>37||abs(z)>35?.6:.18)
  if(x< -35&&x> -61&&abs(z)<20||abs(x)<44&&abs(z)<51)y-=outside*(6+4*sin(x*.17)*cos(z*.11)+2*sin(x*.24+z*.38))
  else y+=roughness*(.42+.32*sin(x*.7+z*.42)+rnd()*.14)
  pos.setY(j,y)
  let plaza=abs(x)<7&&z>30||abs(x)<9&&z< -23||Math.hypot(abs(x)-25,z+21)<6||x>31&&x<44&&abs(z)<6
  let savanna=x< -35&&abs(z)<19&&x> -62
  colors.push(plaza?1:savanna?.45+.28*sin(x*.7+z*.32):1-smooth(1.68,2.58,wear+rnd()*.4),bank, .7+.21*sin(x*.45+z*.28)*cos(z*.54)+rnd()*.13)
 }
 ground.setAttribute('tint',new T.Float32BufferAttribute(colors,3))
 ground.computeVertexNormals()
 const dirt=mat(0xffffff,{roughness:.98})
 dirt.onBeforeCompile=s=>{
  s.uniforms.soil={value:parts[1]};s.uniforms.turf={value:parts[2]}
  s.vertexShader='attribute vec3 tint;varying vec3 vT;varying vec2 park;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvT=tint;park=position.xz;')
  s.fragmentShader='uniform sampler2D soil,turf;varying vec3 vT;varying vec2 park;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   vec3 grass=texture2D(turf,park*.235).rgb;
   vec3 rock=texture2D(soil,park*.32).rgb;
   float t=smoothstep(.04,.92,vT.x+(rock.r-.35)*.45);
   diffuseColor.rgb=mix(grass*vec3(.68,.81,.84)*vT.z,rock*vec3(.91,1.07,1.24),t);
   diffuseColor.rgb=mix(diffuseColor.rgb,rock*.37,vT.y);
  `)
 }
 const terrain=mesh(scene,ground,dirt,0,0,0);terrain.castShadow=false
 const mirror=Reflector.ReflectorShader
 const shader={...mirror,uniforms:{...mirror.uniforms,clock:time,dusk:sunset},
 vertexShader:'varying vec2 shore;\n'+mirror.vertexShader.replace('vUv =','shore=position.xy; vUv ='),
 fragmentShader: 'varying vec2 shore;uniform float clock,dusk;\n'+mirror.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
  vec2 flow=shore;
  float w=sin(flow.x*2.2+flow.y*7.+clock*1.6)*sin(flow.y*5.2-clock*.82+sin(flow.x*3.));
  float wave=w+.23*cos(flow.x*12.-flow.y*23.+clock*3.4)+.5*sin(flow.y*3.+clock*1.17);
  vec2 uv=vUv.xy/vUv.w+vec2(.002*w,.007*wave);
  vec3 reflection=texture2D(tDiffuse,uv).rgb;
  vec3 baseWater=mix(vec3(.014,.21,.194),vec3(.016,.083,.093),smoothstep(.23,.92,length(shore/vec2(26.,18.))));
  float glint=pow(max(0.,wave*.604),12.);
  vec4 base=vec4(reflection*.59+baseWater*(1.-.92*dusk)+.58*glint,1.0);
 `).replace('blendOverlay( base.rgb, color )','base.rgb')}
 const water=new Reflector(new T.PlaneGeometry(54,38),{shader,textureWidth:640,textureHeight:384,multisample:0,clipBias:.002})
 water.position.y=-.37;water.rotation.x=-PI/2;scene.add(water)
 const cheap=new T.Mesh(new T.PlaneGeometry(54,38),mat(0x288887,{roughness:.25}))
 cheap.rotation.x=-PI/2;cheap.position.y=-.37;cheap.visible=false;scene.add(cheap)
 const leaves=group(scene)
 const planes=[[.018,.012,.418,.493],[.449,.01,.548,.482],[.005,.527,.489,.451],[.515,.524,.483,.451]]
 const winds=[]
 let fronds=planes.map(([x,y,w,h],idx)=>{
  let tex=canvas(656,620,(q,a,b)=>{
   const im=flora.image;q.drawImage(im,x*im.width,y*im.height,w*im.width,h*im.height,0,0,a,b)
  })
  const m=new T.MeshLambertMaterial({color:0xfaf8ef,map:tex,alphaTest:.48,side:T.DoubleSide})
  m.onBeforeCompile=s=>{
   s.uniforms.windTime=time
   s.vertexShader='uniform float windTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    #ifdef USE_INSTANCING
    transformed.x+=.013*uv.y*sin(windTime*1.34+uv.y*3.+instanceMatrix[3].x);
    #endif`)
   s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb*.84*ambientLightColor.r,.15);\n#include <opaque_fragment>')
  }
  winds.push(m)
  const geo=new T.PlaneGeometry(1,1,1,4).translate(0,.5,0)
  const normals=geo.attributes.normal
  for(let i=0;i<normals.count;i++)normals.setXYZ(i,0,.96,.26)
  return (x,y,z,h,w=h,turn=0)=>{
   const o=mesh(leaves,geo,m,x,y,z,w,h,1,turn);o.castShadow=idx<2&&Math.hypot(x,z)<57
  }
 })
 flora.dispose()
 const trunks=group(scene),rockGeo=new T.DodecahedronGeometry(1,0)
 function tree(x,z,h,k=0,y=-.24){
  let angle=rnd()*3
  let w=h*(k?.88:.61)
  for(let a of [0,1.047,2.094])fronds[k](x,y,z,h,w,angle+a)
  if(h>6&&Math.hypot(x,z)<51){
   cyl(trunks,0x60432d,x,h*.17,z,h*.021,h*.4)
   shadow(trunks,x,.016,z,w*.7,w*.7)
  }
 }
 function cluster(x,z,n=17){
  for(let i=0;i<n;i++){
   let xx=x+(rnd()-.5)*2.6,zz=z+(rnd()-.5)*2
   let k=rnd()>.65?3:2,h=.35+rnd()*.61
   for(let a of [0,1.55])fronds[k](xx,-.037,zz,h,h*1.1,rnd()*.9+a)
  }
 }
 for(let i=0;i<420;i++){
  let a=rnd()*tau,r=54+rnd()*36,x=r*cos(a)*1.2,z=r*sin(a)
  if(x< -36&&x> -61&&abs(z)<20)continue
  tree(x,z,7+rnd()*17,rnd()>.82?1:0,-.5)
 }
 for(let j=0;j<130;j++){
  let a=j*.756,x=(37+rnd()*7)*cos(a),z=(29+rnd()*8)*sin(a)
  if(x>19&&z< -17)continue
  if(abs(z)<5||abs(x)<9||x< -31&&abs(z)<20||z< -13&&abs(abs(x)-25)<8||x>27&&abs(z)<13)continue
  tree(x,z,6+rnd()*9,j%3?1:0);cluster(x,z,8)
 }
 for(let j=0;j<175;j++){
  let a=j*tau/175,x=28.3*cos(a),z=20.23*sin(a)
  if(abs(x)<4)continue
  let size=.15+rnd()*.54
  let o=mesh(trunks,rockGeo,[0x8c887a,0x847563,0x6c6356][j%3],x*.96,-.23,z*.966,size*1.6,size,size,j)
  o.rotation.x=j
  if(j%3===0)cluster(x,z,5)
  if(j%29===4&&abs(x)>7)tree(x,z,6.4,1)
 }
 for(let s of [-1,1]){
  for(let j=0;j<8;j++){tree(s*(9+rnd()*3),30+j*3,6+rnd()*8,j%2);cluster(s*6.8,31+j*2.8)}
  for(let j=0;j<11;j++)cluster(s*(3.6+j*2.25),26.7-j*.56,7)
 }
 for(let [x,z] of [[-54,13],[-56,-3],[-48,-16],[-39,-14],[-58,-11],[-50,17],[-39,16]])tree(x,z,8+rnd()*6,1)
 // Meadow clumps with independently tapering blades. Regions are generated deterministically.
 let grass=[],shade=[]
 for(let i=0;i<11500;i++){
  let x=rnd()*108-60,z=rnd()*84-36
  if(path(x,z)<2.28||lake(x,z)<1.08||abs(x)<8||abs(z+21)<5&&abs(abs(x)-25)<7)continue
  let h=.12+rnd()*.38, c=x< -35?[.48,.4,.13]:[.22,.37,.058]
  for(let j=0;j<5;j++){
   let a=rnd()*tau,w=.027,dx=w*cos(a),dz=w*sin(a),u=x+rnd()*.29,v=z+rnd()*.32
   grass.push(u-dx,-.05,v-dz,u+dx,-.05,v+dz,u+dz*6,h*rnd()+.1,v-dx*6)
   shade.push(...c.map(k=>k*.25),...c.map(k=>k*.25),...c)
  }
 }
 const turf=new T.BufferGeometry()
 turf.setAttribute('position',new T.Float32BufferAttribute(grass,3));turf.setAttribute('color',new T.Float32BufferAttribute(shade,3))
 turf.computeVertexNormals()
 const blades=mesh(scene,turf,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),0,0,0)
 blades.castShadow=false
 batch(leaves);batch(trunks)
 const sun=new T.DirectionalLight(0xffe1ae,2.75),hemi=new T.HemisphereLight(0xfff6ee,0x948778,1.46)
 scene.add(sun,hemi,sun.target,new T.AmbientLight(0xffe9c1,.32))
 scene.fog=new T.FogExp2(0xe6cdaf,.0095)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-39,right:39,top:39,bottom:-39,near:1,far:175})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00019;sun.shadow.normalBias=.034
 const tint=new T.Color()
 return {timber,masonry,tree,cluster,parts,quality(high){
  water.visible=high;cheap.visible=!high
  renderer.shadowMap.enabled=high;sun.castShadow=high;renderer.setPixelRatio(min(devicePixelRatio,high?1.5:.9))
 },tick(t,minute,eye){
  let daylight=sin((minute-360)*PI/720),n=1-smooth(-.22,.24,daylight)
  time.value=t;sunset.value=n
  water.material.uniforms.clock.value=t;water.material.uniforms.dusk.value=n
  sunVector.value.set(-cos((minute-360)*PI/720),max(.22,daylight*.76),.53).normalize()
  sun.target.position.copy(eye).multiplyScalar(.81).round()
  sun.position.copy(sun.target.position).addScaledVector(sunVector.value,86)
  sun.intensity=2.63-n*2.21;hemi.intensity=1.27-.99*n
  sun.color.set(0xffe2b1).lerp(tint.set(0x9cbaff),n)
  hemi.color.set(0xfff9fb).lerp(tint.set(0x5b78bc),n)
  scene.fog.color.set(0xf2d6b8).lerp(tint.set(0x15203b),n)
  return n
 }}
}
