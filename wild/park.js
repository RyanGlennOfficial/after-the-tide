import {T,V,PI,tau,cos,sin,abs,hypot,clamp,smooth,group,box,beam,cyl,ell,mesh,mat,ink,cream,bronze,green,plaque,shadow,batch} from './core.js'
import {ungulate,visitor} from './wildlife.js'
export const sites=[
 ['welcome','Welcome Center',0,37,'Check in with Clara'],
 ['board','Park bulletin',5,34,'Read development notes'],
 ['exit','South entrance',0,48,'Leave the park'],
 ['dock','Willow Pier',0,15,'Pilot a swan boat'],
 ['press','Penny press',-10,23,'Turn the press'],
 ['browse','Giraffe terrace',-34.7,5,'Offer a browse branch'],
 ['hide','Etosha overlook',-34.7,-6,'Visit the waterhole'],
 ['inn','Lantern Inn',-25,-20,'Rest at the inn'],
 ['dome','Meridian Observatory',0,-29,'Use the telescope'],
 ['stage','Juniper Stage',25,-20,'Hear a live set'],
 ['wheel','Skywheel',37,0,'Ride the Skywheel'],
 ['bench','Willow garden',16,20,'Take a seat']
].map(([id,name,x,z,action])=>({id,name,x,z,action}))
export const animalSources=[['W-003','Giraffes','Zoos Victoria','hNexlUkTTuc'],['W-009','Etosha waterhole','NamibiaCam','AeMUdOPFcXI']]
export function park(scene,{timber,masonry}){
 const fixed=group(scene),wall=mat(0xf0dfc1),metal=mat(0x224647,{metalness:.36}),light=mat(0xffeab7,{emissive:0xffbd5a,emissiveIntensity:.7})
 const barriers=[],trees=[],herd=[],guests=[]
 function obstacle(x,z,w,d){barriers.push({x,z,w:w/2+.32,d:d/2+.32})}
 function post(p,x,z,h=3.6){
  box(p,masonry,x,.42,z,.61,.84,.61)
  box(p,timber,x,h/2,z,.32,h,.32)
  for(let y of [.86,h-.32])box(p,metal,x,y,z,.385,.114,.385)
 }
 function lamp(p,x,z){
  cyl(p,metal,x,1.31,z,.058,2.62);cyl(p,bronze,x,.31,z,.12,.62)
  for(let y of [2.35,2.89])cyl(p,ink,x,y,z,.256,.067)
  cyl(p,light,x,2.61,z,.16,.52)
  mesh(p,new T.ConeGeometry(.32,.25,8),metal,x,3.043,z)
  for(let a=0;a<4;a++)cyl(p,ink,x+.16*cos(a*PI/2),2.62,z+.16*sin(a*PI/2),.017,.55)
 }
 function roof(p,width,depth,y){
  for(let s of [-1,1]){
   let a=box(p,metal,s*width/4,y+width*.09,0,width*.55,.19,depth)
   a.rotation.z=-s*.36
   for(let j=0;j<=depth*2;j++){
    let z=j*.5-depth/2
    beam(p,0x466360,[0,y+width*.187+.11,z],[s*width*.503,y+.09,z],.027)
   }
   for(let z of [-depth*.5,depth*.5]){
    beam(p,timber,[0,y+width*.182,z],[s*width*.524,y-.02,z],.145)
    beam(p,timber,[0,y-.07,z],[s*width*.478,y-.07,z],.126)
    beam(p,timber,[0,y+.02,z],[s*width*.23,y+.078*width,z],.087)
    for(let j=0;j<8;j++){
     let x=(j+.5)*width/16
     ell(p,light,x*s,y-.24,z,.053,.081,.053)
    }
   }
  }
  beam(p,bronze,[0,y+width*.19,-depth/2],[0,y+width*.19,depth/2],.122)
 }
 function fence(x,z,u,v,n){
  for(let j=0;j<=n;j++){
   let X=x+(u-x)*j/n,Z=z+(v-z)*j/n
   cyl(fixed,timber,X,.62,Z,.104,1.24);cyl(fixed,bronze,X,1.233,Z,.114,.05)
  }
  for(let h of [.32,.65,.98])beam(fixed,h===.98?timber:metal,[x,h,z],[u,h,v],h===.98?.071:.022)
 }
 let lodge=group(fixed,0,0,37)
 roof(lodge,15,12,4.35)
 for(let s of [-1,1]){
  for(let z of [-4.9,0,4.9]){
   post(lodge,6*s,z,4.45)
   beam(lodge,timber,[6*s,3.05,z],[4.49*s,4.34,z],.144)
  }
  box(lodge,masonry,6*s,.461,0,.34,.92,10)
  obstacle(6*s,37,.66,10)
  fence(6*s,32,32*s,32,13)
  for(let j=0;j<7;j++)lamp(fixed,s*(6+j*4),31.86)
  for(let j=0;j<4;j++)box(lodge,timber,s*(3.7+j*.56),2.2,4.89,.27,4.4,.24)
  box(lodge,masonry,s*4.84,.46,4.9,2.2,.92,.65)
  obstacle(s*4.85,41.9,2.55,.65)
 }
 plaque(lodge,0,4.08,6.22,0,'Ratlaw','Animal sanctuary',6,1.36)
 plaque(lodge,0,3.54,-4.9,0,'Willow Lake','The Wildlands   /   North',4.8,1)
 box(lodge,timber,-1,.49,.3,3.8,.98,.76)
 box(lodge,ink,-1,1.02,.3,4,.098,.83)
 plaque(lodge,-1,.56,.73,0,'Welcome Center','Admission',2.87,.62)
 obstacle(-1,37.3,4,.87)
 plaque(lodge,4.8,1.53,-3.6,-.98,'Park notes','Visitor bulletin',2.3,.87)
 post(lodge,4.8,-3.6,1.24);obstacle(4.8,33.4,1,.8)
 const gate=group(scene,0,0,32)
 for(let s of [-1,1]){box(gate,timber,s*3,1,0,6,.15,.17);for(let j=0;j<9;j++)box(gate,timber,s*(j+.5)*.66,.56,0,.08,1.12,.10)}
 plaque(gate,0,1.15,0,0,'Check in first','Clara  /  information desk',2.9,.7)
 // The pier and its accessible approach.
 box(fixed,timber,0,.018,18.5,5,.15,9.4)
 for(let i=0;i<31;i++)box(fixed,timber,0,.103,14.01+i*.30,5.03,.058,.288)
 for(let s of [-1,1]){
  fence(s*2.39,14,s*2.39,21,5);lamp(fixed,s*2.34,14.4)
  obstacle(s*2.4,17.5,.15,7)
 }
 for(let j=0;j<28;j++){
  let a=j*tau/28,x=35.2*cos(a),z=27*sin(a)
  if(abs(z)>3&&abs(x)>5&&x> -33&&!(z< -12&&abs(x)>18)){lamp(fixed,x,z);obstacle(x,z,.24,.24)}
 }
 for(let z of [-14,14])fence(-61,z,-35.85,z,12)
 fence(-35.85,-14,-35.85,14,17);fence(-61,-14,-61,14,11)
 for(let z of [-6,5]){
  plaque(fixed,-35.54,1.03,z+(z<0?-2.36:2.36),PI/2,z<0?'Etosha waterhole':'Giraffe terrace',z<0?'09    /    zebra':'03    /    giraffe',2.42,.64)
  for(let s of [-1,1])post(fixed,-35.7,z+s*2.4,1.47)
 }
 for(let j=0;j<4;j++){
  const animal=ungulate(scene,j>1,[1,.8,1,.91][j],['Acacia','Fern','Reed','Ash'][j],j*2.2)
  herd.push(animal)
 }
 // Lantern Inn, a cut-stone lodge with dormer windows and a sheltered entrance.
 const inn=group(fixed,-28,0,-25,.55)
 box(inn,masonry,0,2.76,0,11,5.53,7)
 roof(inn,13,9,5.68)
 for(let j=-2;j<=2;j++)for(let k=0;k<2;k++){
  let x=j*2.16,y=1.55+k*2.6
  box(inn,timber,x,y,3.55,1.6,2.03,.18)
  box(inn,light,x,y,3.66,1.26,1.75,.06)
  box(inn,ink,x,y,3.71,.074,1.77,.07);box(inn,ink,x,y,3.71,1.26,.081,.07)
 }
 box(inn,green,0,1.19,3.8,1.66,2.38,.24)
 plaque(inn,0,3.18,4.07,0,'Lantern Inn','Rooms   •   open all night',4.82,.98)
 for(let s of [-1,1])post(inn,s*2.5,4.2,3.27)
 box(inn,timber,0,3.33,4.4,6,.217,1.9)
 obstacle(-28,-25,10,7)
 // North ridge, stationary dome with an independent equatorial tube.
 const dome=group(fixed,0,0,-35)
 cyl(dome,masonry,0,2.15,0,6.37,4.3)
 cyl(dome,bronze,0,4.32,0,6.5,.31)
 mesh(dome,new T.SphereGeometry(6.32,44,24,0,tau,0,PI/2),metal,0,4.41,0)
 for(let j=0;j<16;j++){
  const rib=group(dome,0,4.38,0,j*tau/16)
  mesh(rib,new T.TorusGeometry(6.34,.056,6,20,PI/2),bronze,0,0,0)
  box(rib,light,6.34,-1.3,0,.09,1.17,.66)
 }
 box(dome,green,0,1.42,6.25,3.2,2.84,.35)
 plaque(dome,0,3.58,6.6,0,'Meridian','Celestial observatory',5.2,1.04)
 const swivel=group(scene,0,1.66,-27.6),scope=group(swivel)
 cyl(fixed,metal,0,.858,-27.6,.25,1.716)
 beam(scope,bronze,[0,0,-.55],[0,0,1.4],.177,.31)
 beam(scope,ink,[0,0,1.4],[0,0,1.532],.35)
 beam(scope,ink,[0,0,-.51],[0,0,-.9],.076)
 scope.rotation.x=-.48;swivel.rotation.y=PI
 obstacle(0,-34.5,11.3,11.3);obstacle(0,-27.6,.45,.45)
 const stage=group(fixed,28,0,-24,-.62)
 roof(stage,11,6,4)
 box(stage,timber,0,.261,0,10,.523,6)
 box(stage,timber,0,2.15,-2.84,9.74,3.68,.16)
 for(let s of [-1,1]){post(stage,4.54*s,2.5,4);box(stage,ink,4*s,1.25,1.68,.71,1.46,.66)}
 plaque(stage,0,3.7,2.96,0,'Juniper Stage','Willow Lake   /   Live music',5.73,1.14)
 obstacle(28,-24,10,6)
 const spots=[]
 for(let side of [-1,1]){
  const spot=new T.PointLight(0xffbb74,34,9,1.8)
  spot.position.set(side*2.4,3.46,2.56);stage.add(spot);spots.push(spot)
  cyl(stage,bronze,side*2.4,3.74,2.56,.19,.32);ell(stage,light,side*2.4,3.56,2.56,.156,.077,.156)
 }
 for(let j=0;j<21;j++){
  let x=j*.43-4.3
  for(let side of [-1,1])ell(stage,light,x,3.65-.54*cos(x*.34),side*2.19,.055,.08,.055)
 }
 const pianist=visitor(scene,0x994331,0xb87556,false);pianist.root.position.set(27.4,.54,-22.95)
 pianist.root.rotation.y=-.62
 box(stage,ink,0,1.02,2.07,2.6,.98,.61);box(stage,cream,0,1.51,1.77,2.37,.061,.22)
 for(let j=0;j<28;j++)if(j%7!==2&&j%7!==6)box(stage,ink,-1.12+.083*j,1.56,1.79,.044,.072,.151)
 const wheel=group(scene,40,11.36,0,-PI/2),wheelFrame=group(wheel),cabins=[]
 for(let s of [-1,1]){
  for(let k of [-1,1])beam(wheel,metal,[k*5.7,-11.36,s*2.47],[0,0,s*1.27],.25)
  mesh(wheelFrame,new T.TorusGeometry(9.45,.118,10,96),cream,0,0,s*.72)
  mesh(wheelFrame,new T.TorusGeometry(8.61,.06,8,96),bronze,0,0,s*.72)
 }
 for(let j=0;j<16;j++){
  let a=tau*j/16,x=sin(a)*9.45,y=-cos(a)*9.45
  for(let s of [-1,1]){
   beam(wheelFrame,cream,[0,0,.71*s],[x,y,.71*s],.037)
   ell(wheelFrame,light,x,y,.76*s,.11,.11,.11)
  }
  const c=group(wheelFrame,x,y,1.64)
  beam(wheelFrame,metal,[x,y,.72],[x,y,2.45],.071)
  box(c,j%2?green:0xbb503c,0,-1.34,0,1.67,.64,1.39)
  box(c,cream,0,.058,0,1.88,.154,1.57)
  for(let s of [-1,1])for(let k of [-1,1])cyl(c,bronze,s*.76,-.59,k*.63,.033,1.19)
  batch(c);cabins.push(c)
 }
 beam(wheelFrame,bronze,[0,0,-1.45],[0,0,1.45],.75)
 // Batch the frame separately from its counter-rotating gondolas.
 for(let c of cabins)c.removeFromParent()
 batch(wheelFrame);wheelFrame.add(...cabins)
 obstacle(40,0,5.4,13)
 const bench=group(fixed,16,0,20,-2.52)
 for(let i=0;i<5;i++)box(bench,timber,0,.51,i*.127-.25,2.71,.08,.111)
 for(let j=0;j<3;j++)box(bench,timber,0,.71+j*.156,-.32,2.71,.133,.093)
 for(let s of [-1,1])box(bench,metal,s*1.11,.246,0,.133,.51,.52)
 obstacle(16,20,2.2,1.16)
 const press=group(fixed,-10,0,23,2.65)
 box(press,green,0,.663,0,.94,1.31,.7);cyl(press,bronze,0,1.354,0,.62,.137)
 mesh(press,new T.TorusGeometry(.258,.031,10,28),bronze,0,.875,.407)
 plaque(press,0,1.64,0,0,'Pressed pennies','Willow Lake',1.69,.5);obstacle(-10,23,1,.9)
 const swan=group(scene)
 ell(swan,cream,0,.22,0,1.16,.57,1.63)
 ell(swan,green,0,.54,-.2,.929,.31,1.017)
 let line=new T.CatmullRomCurve3([V(0,.41,1.27),V(0,.98,1.39),V(0,1.66,1.24),V(0,1.94,1.51)])
 mesh(swan,new T.TubeGeometry(line,26,.144,10),cream,0,0,0)
 ell(swan,cream,0,1.9,1.62,.216,.213,.298)
 ell(swan,0xf58d38,0,1.85,1.924,.128,.085,.196)
 for(let s of [-1,1]){ell(swan,ink,s*.161,1.95,1.74,.046,.046,.046);ell(swan,cream,s*.87,.53,0,.324,.44,1.27)}
 batch(swan)
 const host=visitor(scene,0x3d6554,0xb27047);host.root.position.set(-.72,.001,36.5)
 for(let i=0;i<7;i++){
  let actor=visitor(scene,[0xc5694a,0x507d97,0xedc57d,0x9486ac][i%4],[0xbf8053,0x80442b,0xe5ad81][i%3],i%2===1)
  actor.name=['Rowan','Wren','Beatrice','Hugo','Fern','Marina','Felix'][i];guests.push(actor)
 }
 batch(fixed)
 return {gate,barriers,herd,host,guests,scope,swivel,swan,wheelFrame,cabins,update(t,feed,play,admitted,angle){
  for(const lamp of spots)lamp.intensity=play?43:17
  gate.visible=!admitted
  host.update(t,0,0,sin(t*.6)>.85)
  pianist.update(t,0,0)
  for(let {arm,s} of pianist.limbs)arm.rotation.x=-1.25+(play?.153*sin(t*8+s):0)
  for(let [i,g] of guests.entries()){
   let a=i*tau/7+t*.026,stop=Math.max(0,cos(a*3))**10
   let u=a-.16*sin(a*3),dir=Math.atan2(-32*sin(u),24*cos(u))
   g.root.position.set(32*cos(u),0,24*sin(u));g.root.rotation.y=dir
   g.update(t,t*3+i,1-stop*.48)
  }
  wheelFrame.rotation.z=angle
  for(let c of cabins)c.rotation.z=-angle
  for(let [i,a] of herd.entries()){
   let b=a.zebra,k=t*.109+i*2.4,step=sin(k),f=i===0?feed:0
   let x=[-40,-44,-41,-46][i]+1.29*cos(k),z=[6,9,-6,-9][i]+2.06*step
   a.root.position.set(x+(-38.23-x)*f,0,z+(5-z)*f)
   let rot=Math.atan2(-1.29*step,2.06*cos(k))
   a.root.rotation.y=PI/2+Math.atan2(sin(rot-PI/2),cos(rot-PI/2))*(1-f)
   a.update(t,.46*(1-f),b?smooth(.43,.96,sin(k*2.1)):.05+.56*f)
  }
 }}
}
