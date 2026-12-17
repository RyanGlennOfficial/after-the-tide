import {T,group,mesh,ell,loft,beam,canvas,mat,ink,cream,PI,tau,cos,sin,rnd,clamp,shadow,batch} from './core.js'

// A perturbed cellular coat for giraffes, flowing forked stripes for zebras.
function coat(zebra,cols,rows){
 const map=canvas(768,768,(q,w)=>{
  const cells=[]
  for(let i=-1;i<=cols;i++)for(let j=-1;j<=rows;j++){
   cells.push([(i+.16+rnd()*.68)*w/cols,(j+.16+rnd()*.68)*w/rows,rnd()])
  }
  const out=q.createImageData(w,w)
  for(let y=0;y<w;y++)for(let x=0;x<w;x++){
   let u=x+3*sin(y*.07+x*.03)+1.4*sin(x*.21+y*.17),v=y+3*sin(x*.057)+sin(y*.34+x*.21),color
   if(zebra){
    let phase=v/w*tau*rows+sin(u*.029)*1.75+3*cos(u*.008+v*.007)+sin(u*.004+v*.04)
    color=sin(phase)+.36*sin(phase*1.5+u*.025)>.02?[45,36,36]:[239,228,202]
   }else{
    let a=Infinity,b=a,s=0
    for(let j=0;j<cells.length;j++){
     let c=cells[j],d=(u-c[0])**2+(v-c[1])**2
     if(d<a){b=a;a=d;s=c[2]}else if(d<b)b=d
    }
    let t=clamp((Math.sqrt(b)-Math.sqrt(a)-5)/6)
    color=[249-(121-49*s)*t,215-(155-38*s)*t,151-(132-18*s)*t]
   }
   const noise=(rnd()-.5)*25, k=(y*w+x)*4
   for(let c=0;c<3;c++)out.data[k+c]=color[c]+noise
   out.data[k+3]=255
  }
  q.putImageData(out,0,0)
 })
 return mat(0xffffff,{map,roughness:.97})
}
const coats=[[coat(false,9,7),coat(false,5,8),coat(false,4,7)],[coat(true,8,12),coat(true,5,7),coat(true,6,5)]]
export function ungulate(parent,zebra,scale,name,offset){
 const root=group(parent),body=group(root),[hide,mark,stock]=coats[+zebra]
 const dark=zebra?0x292329:0x59321c, muzzle=zebra?0x493f3d:0xb87a49, fur=zebra?0xf0eadd:0xe4aa64
 root.scale.setScalar(scale)
 const h=zebra?1:1.97,back=zebra?.53:.8
 shadow(root,0,.026,0,1.8,3.25)
 const trunk=group(body,0,h,0);trunk.scale.set(zebra?.86:1,zebra?.79:1,zebra?.9:1)
 loft(trunk,hide,[[0,-1.21,.01,.01],[.03,-1.12,.28,.37],[.07,-.85,.417,.5],[.05,-.47,.443,.515],[.06,0,.47,.569],[.111,.48,.47,.604],[.16,.79,.425,.627],[.2,1.05,.31,.49],[.2,1.21,0,0]],42,32)
 const neck=group(body,0,h+back*.45,.74)
 const length=zebra?.71:2.31
 const rig=group(neck);rig.scale.set(zebra?.86:1,length/2.31,zebra?.86:1)
 loft(rig,mark,[[-.29,0,.27,.32],[.11,.05,.36,.48],[.45,.14,.29,.382],[1.15,.41,.202,.276],[1.88,.656,.154,.226],[2.23,.772,.15,.187],[2.37,.81,.125,.13]])
 for(let i=0;i<38;i++){
  let t=i/38,y=.19+t*2.11,z=.37*y-(.455-.29*t)
  ell(rig,dark,0,y,z,.052,.111,zebra?.158:.085).rotation.x=-.38
 }
 const head=group(neck,0,length,.809)
 head.rotation.x=.15
 if(zebra)head.scale.setScalar(.91)
 loft(head,fur,[[.02,-.204,0,0],[.042,-.132,.137,.192],[.043,.04,.198,.21],[.02,.195,.18,.176],[-.02,.374,.13,.129],[-.059,.54,.116,.099],[-.055,.602,0,0]])
 ell(head,muzzle,0,-.063,.52,.143,.116,.15)
 ell(head,ink,0,-.116,.559,.137,.019,.112)
 ell(head,muzzle,0,-.15,.488,.127,.061,.151)
 const ears=[],legs=[]
 for(const s of [-1,1]){
  ell(head,dark,s*.174,.093,.137,.035,.059,.062)
  ell(head,0x160f09,s*.194,.095,.155,.032,.038,.043)
  ell(head,cream,s*.218,.109,.17,.009,.009,.011)
  ell(head,ink,s*.094,-.025,.617,.029,.025,.044)
  let ear=group(head,s*.135,.132,-.059);ears.push(ear)
  ell(ear,fur,s*.1,.11,-.016,.078,.171,.05).rotation.z=-s*.69
  ell(ear,0xbe7e67,s*.105,.112,.022,.046,.125,.024).rotation.z=-s*.69
  if(!zebra){
   beam(head,fur,[s*.076,.17,-.012],[s*.097,.375,-.025],.043,.03)
   ell(head,dark,s*.097,.38,-.026,.049,.053,.042)
   for(let j=0;j<6;j++)ell(head,dark,s*(.172-j*.009),.045-(j%3)*.051,.06+.047*j,.016,.027,.038)
  }
  for(let front of [-1,1]){
   const hip=group(body,s*.224,h+.095,front*(zebra?.64:.743)),l=(h+.095)*.5
   const knee=group(hip,0,-l,0),heel=group(knee,0,-l+.13,.016)
   legs.push({hip,knee,heel,s,front,l})
   loft(hip,stock,[[.31,0,0,0],[.14,0,.177,.24],[-.15,0,.167,.208],[-l*.63,front*.076,.085,.109],[-l,-.005,.069,.078],[-l-.045,0,.04,.054]],20,14)
   loft(knee,zebra?stock:0xe5bc82,[[.05,0,.047,.052],[-.02,0,.078,.081],[-l*.4,-.01,.047,.055],[-l+.18,-.019,.053,.062],[-l+.1,.014,.072,.074]],15,12)
   ell(heel,ink,0,-.053,.038,.085,.077,.13)
  }
 }
 const tail=group(body,0,h+.217,zebra?-1.025:-1.141)
 const tl=zebra?.75:1.13
 beam(tail,zebra?ink:fur,[0,0,0],[0,-tl*.8,-.17],.041,.024)
 ell(tail,ink,0,-tl*.87,-.18,.064,.234,.065)
 batch(head);batch(rig)
 return {root,name,zebra,head,neck,legs,update(t,speed,browse){
  const phase=t*(zebra?2.4:1.85)+offset
  trunk.position.y=h+.015*sin(t*1.83+offset)
  neck.rotation.x=(zebra?.08:.06)+.05*sin(t*.59+offset)+browse*(zebra?1.49:1.36)
  neck.rotation.y=.19*sin(t*.44+offset)*(1-browse)
  head.rotation.y=.19*sin(t*.7+offset);head.rotation.x=.17+.075*cos(t*.71+offset)-browse*.45
  tail.rotation.z=.31*sin(t*2.3+offset)
  ears.forEach((e,i)=>e.rotation.x=-.23+.51*Math.pow(Math.max(0,cos(t*3.4+i+offset)),16))
  for(let {hip,knee,heel,front,s,l} of legs){
   let a=phase+(s===1?PI:0)+(front===1?1.25:0),lift=Math.max(0,sin(a))
   hip.rotation.x=speed*(.23*cos(a)-front*.23*lift)
   knee.rotation.x=front*speed*lift*.55
   hip.position.y=h+.095-l*(2-cos(hip.rotation.x)-cos(hip.rotation.x+knee.rotation.x))+.11*lift*speed
   heel.rotation.x=-hip.rotation.x-knee.rotation.x
  }
 }}
}

export function visitor(p,shirt=0x41746c,skin=0xbd835d,hat=true){
 const root=group(p),torso=group(root,0,.91,0),head=group(torso,0,.74,.013)
 const hair=0x372422,jean=0x294052,limbs=[]
 shadow(root,0,.034,0,1.14,.83)
 loft(torso,shirt,[[0,0,.164,.108],[.11,.005,.174,.118],[.28,0,.161,.116],[.465,0,.206,.138],[.547,0,.173,.102],[.587,0,.069,.074]],20,18)
 ell(torso,skin,0,.592,.014,.064,.112,.071)
 loft(head,skin,[[-.137,.047,.013,.02],[-.117,.04,.066,.074],[-.042,.015,.103,.113],[.042,0,.108,.123],[.116,0,.081,.09],[.137,0,.02,.02]],18,16)
 ell(head,hair,0,.058,-.025,.119,.113,.13)
 ell(head,skin,0,-.029,.126,.018,.025,.022)
 ell(head,0x873f37,0,-.075,.119,.034,.006,.006)
 if(hat){ell(head,0x9f542e,0,.096,0,.136,.101,.151);ell(head,0x9f542e,0,.061,.057,.144,.018,.189)}
 ell(torso,0x734732,0,.315,-.15,.176,.214,.098)
 for(let s of [-1,1]){
  ell(head,skin,s*.108,-.016,.005,.02,.032,.022)
  ell(head,ink,s*.044,.001,.122,.012,.011,.008)
  ell(head,hair,s*.045,.026,.117,.026,.005,.008).rotation.z=-.12*s
  ell(torso,0x593824,s*.137,.397,.015,.023,.187,.117)
  const thigh=group(root,s*.09,.932,0),calf=group(thigh,0,-.435,0),arm=group(torso,s*.204,.482,0)
  beam(thigh,jean,[0,.055,0],[0,-.46,0],.099,.071)
  beam(calf,jean,[0,.02,0],[0,-.4,-.012],.074,.057)
  ell(calf,0x4d3023,0,-.425,.035,.076,.069,.133)
  ell(calf,cream,0,-.464,.033,.078,.023,.14)
  ell(arm,shirt,s*.018,-.067,0,.08,.147,.083)
  beam(arm,skin,[s*.024,-.14,0],[s*.04,-.345,0],.054,.045)
  beam(arm,skin,[s*.04,-.34,0],[s*.05,-.56,.065],.047,.034)
  ell(arm,skin,s*.05,-.602,.072,.04,.077,.048)
  limbs.push({thigh,calf,arm,s})
 }
 batch(head)
 return {root,torso,limbs,update(t,gait,walk,wave=false,sit=false){
  torso.position.y=.91+.038*walk*Math.abs(sin(gait))+.007*sin(2.2*t)
  torso.rotation.y=.125*cos(gait)*walk
  head.rotation.y=.1*sin(t*1.7)
  for(const {thigh,calf,arm,s} of limbs){
   thigh.rotation.x=sit?-1.45:s*.48*sin(gait)*walk
   calf.rotation.x=sit?1.42:Math.max(0,s*cos(gait))*.78*walk
   arm.rotation.x=wave&&s===1?-2.54:sit?-.53:-thigh.rotation.x*.85-.088
   arm.rotation.z=wave&&s===1?.52+.17*sin(t*8):s*.075
  }
 }}
}
