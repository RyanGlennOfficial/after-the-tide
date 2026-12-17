import {T,group,mesh,ell,cyl,mat,bronze,ink,PI,sin,cos,batch} from './core.js'

// A repeatable circuit. Only the first finish pays out, independent of the lap record.
export const circuit=[[-11,5],[-16,-6],[0,-11],[15,-5],[12,6],[0,11]]
export function lanterns(scene){
 const lights=circuit.map(([x,z],i)=>{
  const g=group(scene,x,-.37,z)
  const glow=mat(0xffca73,{emissive:0xff7524,emissiveIntensity:.33})
  cyl(g,ink,0,.02,0,.47,.168)
  cyl(g,bronze,0,.139,0,.28,.095)
  cyl(g,glow,0,.51,0,.197,.71)
  for(let k=0;k<6;k++)cyl(g,ink,.207*cos(k*PI/3),.51,.207*sin(k*PI/3),.018,.72)
  mesh(g,new T.ConeGeometry(.38,.27,6),bronze,0,.975,0)
  ell(g,ink,0,1.14,0,.047,.079,.047)
  const ring=mesh(g,new T.TorusGeometry(1.95,.021,6,72),glow,0,.035,0)
  ring.rotation.x=PI/2;ring.visible=false
  return {g,glow,ring}
 })
 const motes=new T.BufferGeometry(),pts=new Float32Array(3*210)
 motes.setAttribute('position',new T.BufferAttribute(pts,3))
 const fireflies=new T.Points(motes,new T.PointsMaterial({size:.065,color:0xffdc61,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 fireflies.frustumCulled=false;scene.add(fireflies)
 return (t,target,minute)=>{
  const dusk=minute>=1090||minute<350
  for(const [i,{g,glow,ring}] of lights.entries()){
   g.position.y=-.36+.038*sin(t*1.86+i);g.rotation.z=.034*sin(t*1.71+i)
   ring.visible=target===i
   glow.emissiveIntensity=ring.visible?3.4+1.2*sin(t*5):dusk?1.7:.18
  }
  fireflies.visible=dusk
  if(!dusk)return
  for(let j=0;j<pts.length;j+=3){
   const a=j*.765+t*.021
   pts[j]=(28+sin(j*2.2))*cos(a)+sin(t*.93+j)
   pts[j+1]=.67+.58*sin(j*8+t*.55)+.35*sin(t*1.22+j*.77)
   pts[j+2]=(20+cos(j))*sin(a)+cos(t+j)
  }
  motes.attributes.position.needsUpdate=true
 }
}
