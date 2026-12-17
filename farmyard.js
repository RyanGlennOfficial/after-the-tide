// Classic Little Farmyard. Preserve the existing actor root, recognition ID and care state.
let round
export function farmRig({T,group,mesh,material,beam,fur,wool,cream,black},root,species,name){
 round??=new T.SphereGeometry(1,16,12)
 const sphere=(p,m,...args)=>mesh(round,m,p,...args)
 const rabbit=species==='Rabbit',goat=species==='Goat',sheep=species==='Sheep'
 const dark=material(0x392823),pink=material(0xc88476),horn=material(0xc3a375),glint=material(0xfff8ea,.25)
 const coat=name==='Hazel'?material(0x9d6748):name==='Marshmallow'?material(0x54443b):fur
 const face=sheep&&name==='Clover'?cream:coat
 const body=group(root,0,0,0),height=rabbit?.38:.72
 // Cross sections along the spine [forward, center height, half-width, half-height].
 function form(parent,mat,rows){
  const points=[],index=[],uv=[],sides=18
  for(let i=0;i<rows.length;i++){
   const [z,y,w,h]=rows[i]
   for(let j=0;j<=sides;j++){
    const a=j*2*Math.PI/sides,n=points.length/3
    points.push(w*Math.sin(a),y+h*Math.cos(a),z);uv.push(j/sides,i/(rows.length-1))
    if(i&&j)index.push(n-sides-2,n-1,n,n-sides-2,n,n-sides-1)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(index);geo.computeVertexNormals()
  return mesh(geo,mat,parent,0,0,0)
 }
 const mass=form(body,sheep?wool:coat,[[-.67,0,.01,.01],[-.61,.02,.2,.23],[-.46,.02,.31,.32],[-.24,0,.345,.34],[.09,-.02,.32,.32],[.33,.01,.287,.30],[.51,.045,.23,.23],[.59,.08,.025,.025]])
 mass.position.y=height;mass.scale.set(goat?.86:1,sheep?1.12:1,rabbit?.77:1)
 const neck=group(body,0,height+.04,rabbit?.22:.34)
 const neckFur=sphere(neck,face,0,rabbit?.09:.15,.13,.2,rabbit?.21:.335,.2)
 neckFur.rotation.x=.56
 const head=group(neck,0,rabbit?.22:.39,rabbit?.19:.254)
 const skull=form(head,face,[[-.225,.05,.01,.01],[-.17,.05,.15,.18],[-.08,.06,.207,.215],[.045,.065,.21,.216],[.16,.044,.174,.165],[.28,-.021,.135,.106],[.36,-.04,.095,.088],[.39,-.046,.01,.01]])
 if(rabbit)skull.scale.set(1.07,1.04,.79)
 const lip=group(head,0,-.105,rabbit?.241:.302)
 sphere(lip,goat?coat:cream,0,0,0,.104,.047,.083)
 const nose=sphere(head,rabbit?pink:dark,0,rabbit?.007:-.024,rabbit?.337:.366,rabbit?.047:.107,rabbit?.036:.065,.052)
 const eyes=[],ears=[],limbs=[]
 for(const side of [-1,1]){
  const eye=group(head,side*(rabbit?.189:.174),.108,rabbit?.085:.104)
  eye.rotation.y=side*.93
  sphere(eye,dark,0,0,0,.049,.042,.026)
  sphere(eye,goat?horn:black,0,.001,.012,.042,.034,.022)
  sphere(eye,black,0,0,.028,.031,goat?.009:.027,.009)
  sphere(eye,glint,-.013,.012,.037,.008,.008,.005)
  eyes.push(eye)
  const ear=group(head,side*.139,.205,-.071)
  ears.push({ear,side})
  const length=rabbit?.25:.138
  sphere(ear,face,0,length,0,.083,length+.021,.057)
  sphere(ear,pink,0,length,.044,.051,length*.81,.019)
  if(rabbit){
   sphere(head,cream,side*.066,-.035,.237,.10,.083,.087)
   for(let i=0;i<3;i++)beam(head,cream,[side*.082,-.033,.29],[side*(.32+i*.019),-.09+i*.046,.331],.003)
  }else{
   sphere(head,black,side*.057,-.026,.409,.019,.012,.01)
   if(goat){
    const curve=new T.CatmullRomCurve3([[.087,.21,0],[.106,.37,-.021],[.121,.48,-.114],[.132,.54,-.216]].map(([x,y,z])=>new T.Vector3(x*side,y,z)))
    const tube=new T.TubeGeometry(curve,12,1,9,false),p=tube.attributes.position
    for(let j=0;j<=12;j++){
     const center=curve.getPointAt(j/12)
     for(let k=0;k<=9;k++){
      const id=j*10+k,v=new T.Vector3().fromBufferAttribute(p,id).lerp(center,1-(.061-.0047*j))
      p.setXYZ(id,v.x,v.y,v.z)
     }
    }
    tube.computeVertexNormals();mesh(tube,horn,head,0,0,0)
    sphere(head,cream,side*.147,.167,.126,.039,.018,.043)
   }
  }
  for(const front of [-1,1]){
   const hind=rabbit&&front===-1,y=rabbit?.32:.55
   const hip=group(body,side*(rabbit?.17:.172),y,front*(rabbit?.255:.374))
   const knee=group(hip,0,-y*.5,0),paw=group(knee,0,-y*.5+.06,0)
   sphere(hip,face,0,-.042,0,hind?.157:.091,hind?.257:.216,hind?.201:.123)
   sphere(knee,face,0,-y*.19,0,.054,y*.32,.061)
   sphere(paw,rabbit?face:dark,0,0,hind?.103:.032,.069,.061,hind?.194:.097)
   limbs.push({hip,knee,paw,side,front,y})
  }
 }
 if(goat){
  sphere(head,cream,0,.102,.196,.04,.132,.042).rotation.x=-.59
  sphere(lip,coat,0,-.081,-.037,.052,.126,.049).rotation.x=.18
 }
 if(sheep){
  for(let j=0;j<46;j++){
   const a=j*2.4,u=(j+.5)/23-1,r=Math.sqrt(1-u*u)
   sphere(body,wool,.303*r*Math.cos(a),height+.326*r*Math.sin(a),.572*u,.123,.125,.146)
  }
  for(let j=-2;j<=2;j++)sphere(head,wool,.074*j,.261-.013*j*j,.02,.083,.086,.117)
 }
 const tail=group(body,0,height+.091,rabbit?-.46:-.57)
 sphere(tail,rabbit?cream:coat,0,goat?.081:sheep?-.092:0,-.086,.095,rabbit?.109:.152,.117)
 return {head,tail,legs:limbs.map(l=>l.hip),update(a,t,dt,walking,x,z){
  const sec=t*.001,beat=sec+a.seed,pet=t<a.petUntil,eating=a.lastFeed>0&&t-a.lastFeed<2550
  const grazing=!walking&&!pet&&!eating&&Math.sin(beat*1.09)>.36
  const w=1-Math.exp(-dt*7)
  a.phase+=dt*(rabbit?8.9:4.4)
  const hop=rabbit&&walking?Math.max(0,Math.sin(a.phase)):0
  body.position.y=hop*.157+(walking&&!rabbit?.014*Math.sin(a.phase*2):0)
  mass.scale.y=(sheep?1.12:1)+.012*Math.sin(beat*2.24)
  if(pet||eating){
   const turn=Math.atan2(x-root.position.x,z-root.position.z)-root.rotation.y
   root.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*w
  }
  const tilt=eating?.57:pet?-.24:grazing?(rabbit?.86:1.12):walking?.14:.018
  neck.rotation.x+=(tilt-neck.rotation.x)*w
  head.rotation.x=.046*Math.sin(beat*2.3)+(eating?.072*Math.sin(sec*12):0)
  head.rotation.y=pet||eating?0:.16*Math.sin(beat*1.56)
  lip.rotation.x=(eating||grazing)?.31*Math.sin(sec*15):0
  nose.scale.y=(rabbit?.036:.065)*(1+.13*Math.sin(beat*14))
  tail.rotation.y=Math.sin(beat*(pet?16:4))*(pet?.65:.14)
  for(const eye of eyes)eye.scale.y=1-.93*Math.pow(Math.max(0,Math.cos(beat*1.68)),180)
  for(const {ear,side} of ears){
   ear.rotation.z=-side*(rabbit?(name==='Pip'?.2:.45):sheep?1.78:1.29)
   ear.rotation.x=-.27+.51*Math.pow(Math.max(0,Math.cos(beat*2.1+side)),19)
  }
  for(const {hip,knee,paw,side,front,y} of limbs){
   const phase=a.phase+(side<0?Math.PI:0)+(front>0?1.7:0)
   const lift=walking?Math.max(0,Math.cos(phase)):0
   hip.rotation.x=rabbit?front*hop*.6:walking?.39*Math.sin(phase):0
   knee.rotation.x=rabbit?-hip.rotation.x*.67:front*lift*.38
   paw.rotation.x=-hip.rotation.x-knee.rotation.x
   hip.position.y=y-(1-Math.cos(hip.rotation.x))*y*.5-(1-Math.cos(paw.rotation.x))*(y*.5-.06)+.073*lift
  }
  a.behavior=eating?'nibbling':pet?'leaning in':walking?(rabbit?'hopping':'trotting'):grazing?'grazing':'resting'
 }}
}

export function portraitSet(animals,photos){
 return animals.map(a=>{
  let best=null
  for(const photo of photos){
   if(photo.portrait||photo.liveFrame||!photo.image)continue
   const target=photo.subjects?.find(s=>s.kind==='animal'&&s.id==='farm-'+a.name&&s.score>=45)
   if(target&&(!best||target.score>best.score))best={score:target.score,photo,behavior:target.behavior}
  }
  return {animal:a,best}
 })
}
