import * as T from './three.module.min.js'
export {T}
export const V=(...v)=>new T.Vector3(...v), PI=Math.PI, tau=PI*2, {cos,sin,abs,hypot,min,max}=Math
export const clamp=(v,a=0,b=1)=>max(a,min(b,v)),smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
let seed=9041
export const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
export function canvas(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4
 return m
}
const palette=new Map()
export function mat(c,options){
 if(c?.isMaterial)return c
 if(!options&&palette.has(c))return palette.get(c)
 const m=new T.MeshStandardMaterial({color:c,roughness:.83,...options})
 if(!options)palette.set(c,m)
 return m
}
export function put(parent,o,x=0,y=0,z=0,angle=0){o.position.set(x,y,z);o.rotation.y=angle;parent.add(o);return o}
export function group(parent,...args){return put(parent,new T.Group(),...args)}
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,16,12),rod=new T.CylinderGeometry(1,1,1,12)
export function mesh(p,geo,m,x,y,z,w=1,h=1,d=1,r=0){
 const o=put(p,new T.Mesh(geo,mat(m)),x,y,z,r)
 o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true
 return o
}
export const box=(p,m,...args)=>mesh(p,cube,m,...args)
export const ell=(p,m,...args)=>mesh(p,ball,m,...args)
export const cyl=(p,m,x,y,z,r,h)=>mesh(p,rod,m,x,y,z,r,h,r)
export function beam(p,m,a,b,r,other=r){
 const v=V(...a),d=V(...b).sub(v),l=d.length()
 v.addScaledVector(d,.5)
 const o=mesh(p,r===other?rod:new T.CylinderGeometry(other/r,1,1,10),m,v.x,v.y,v.z,r,l,r)
 o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())
 return o
}
// Interpolate full anatomical cross sections along a centerline in the YZ plane.
// Each station is [height, forward, half width, depth].
export function loft(p,m,stations,steps=30,sides=22){
 const c=new T.CatmullRomCurve3(stations.map(([y,z])=>V(0,y,z)))
 const r=new T.CatmullRomCurve3(stations.map(([y,z,w,d],i)=>V(i,w,d)) ,false,'catmullrom')
 const pts=[],uv=[],idx=[]
 for(let j=0;j<=steps;j++){
  let t=j/steps,pos=c.getPoint(t),dir=c.getTangent(t),size=r.getPoint(t)
  for(let k=0;k<=sides;k++){
   let a=tau*k/sides, h=max(.001,size.z)*cos(a)
   pts.push(max(.001,size.y)*sin(a),pos.y+dir.z*h,pos.z-dir.y*h)
   uv.push(k/sides,t)
   if(j&&k){let n=j*(sides+1)+k;idx.push(n-sides-2,n-1,n,n-sides-2,n,n-sides-1)}
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
 return mesh(p,geo,m,0,0,0)
}
export function batch(root){
 // Only explicitly static groups enter this pass. Dynamic rigs retain their own transforms.
 root.updateWorldMatrix(true,true)
 const back=root.matrixWorld.clone().invert(), sets=new Map()
 root.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material.transparent)return
  const id=o.material.uuid+o.geometry.uuid+o.castShadow
  if(!sets.has(id))sets.set(id,[])
  sets.get(id).push(o)
 })
 for(let arr of sets.values()){
  if(arr.length<3)continue
  let a=arr[0],inst=new T.InstancedMesh(a.geometry,a.material,arr.length)
  inst.castShadow=a.castShadow;inst.receiveShadow=a.receiveShadow
  arr.forEach((o,i)=>{inst.setMatrixAt(i,new T.Matrix4().multiplyMatrices(back,o.matrixWorld));o.removeFromParent()})
  root.add(inst)
 }
}
export function plaque(parent,x,y,z,angle,title,sub,width=3.4,height=.84){
 const g=group(parent,x,y,z,angle)
 box(g,0x402818,0,0,0,width+.09,height+.08,.095)
 const tex=canvas(1024,256,q=>{
  q.fillStyle='#103431';q.fillRect(0,0,1024,256)
  q.strokeStyle='#dcba72';q.lineWidth=4;q.strokeRect(9,9,1006,238)
  q.textAlign='center';q.font='bold 33px sans-serif';q.fillStyle='#f9c983'
  q.fillText(sub.toUpperCase().split('').join(' '),512,75,926)
  q.fillStyle='#fff4ce';q.font='98px Georgia';q.fillText(title,512,190,943)
 })
 const face=mesh(g,new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:tex}),0,0,.051)
 face.castShadow=false
 return g
}
export const ink=0x241b19,cream=0xffebc3,bronze=0xa56b42,green=0x174543
export const shadowTex=canvas(64,64,q=>{
 const grad=q.createRadialGradient(32,32,1,32,32,32)
 grad.addColorStop(0,'#0a100ccc');grad.addColorStop(1,'#0a100c00');q.fillStyle=grad;q.fillRect(0,0,64,64)
})
const shadowMat=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.7})
export function shadow(p,x,y,z,w,d){
 const o=mesh(p,new T.PlaneGeometry(w,d),shadowMat,x,y,z)
 o.rotation.x=-PI/2;o.castShadow=false;o.raycast=()=>{}
}
