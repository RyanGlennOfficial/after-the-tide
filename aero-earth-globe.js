// Original stylized terrestrial landmark: no downloaded maps, textures or assets.
// The graphic is illustrative, not a geographic navigation or teaching map.
export const AERO_EARTH_GLOBE_ID='aero.wildlands.entrance-earth-globe';
const outlines=[
 [[-168,66],[-145,71],[-116,72],[-98,82],[-65,66],[-58,50],[-72,43],[-80,25],[-97,18],[-108,26],[-116,31],[-126,48],[-149,58]],
 [[-81,13],[-64,11],[-49,2],[-35,-7],[-42,-23],[-55,-39],[-67,-55],[-73,-40],[-77,-18]],
 [[-53,81],[-23,75],[-22,65],[-43,59],[-58,70]],
 [[-10,36],[5,44],[29,42],[38,56],[64,68],[90,76],[130,73],[169,62],[178,48],[145,45],[134,33],[122,22],[107,9],[98,20],[81,8],[70,22],[58,27],[47,38],[35,32],[21,39],[6,36]],
 [[-17,32],[10,37],[32,31],[44,13],[51,10],[39,-4],[33,-23],[18,-35],[8,-31],[-1,-12],[-14,7]],
 [[112,-12],[127,-13],[145,-18],[154,-27],[146,-39],[130,-35],[116,-32]],
 [[47,-13],[50,-16],[48,-27],[44,-24]],
 [[130,33],[137,36],[142,44],[145,42],[141,33]],
 [[-180,-70],[-120,-65],[-60,-71],[0,-66],[60,-69],[120,-64],[180,-70],[180,-90],[-180,-90]]
];
function contains(x,y,polygon){let inside=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const [a,b]=polygon[i],[c,d]=polygon[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside}return inside}
export function createEarthGraphic(THREE,{lowCost=false}={}){
 const w=lowCost?256:512,h=w/2,data=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const lon=x/w*360-180,lat=y/h*180-90;
  const land=outlines.some(p=>contains(lon,lat,p)),ice=Math.abs(lat)>76||lat<-66&&land;
  const ripple=Math.sin(lon*.12+lat*.08)*Math.cos(lat*.13-lon*.05);
  const shade=Math.round(ripple*8);let c=ice?[222,245,240]:land?[51+shade,163+shade,93+shade]:[13+shade,106+shade,183+shade];
  const i=(y*w+x)*4;data.set([...c,255],i);
 }
 const t=new THREE.DataTexture(data,w,h,THREE.RGBAFormat);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;
}
export function createAeroEarthGlobe(THREE,{lowCost=false}={}){
 const root=new THREE.Group();root.name=AERO_EARTH_GLOBE_ID;root.userData={featureId:AERO_EARTH_GLOBE_ID,decorative:true,illustrative:true};
 const chrome=new THREE.MeshStandardMaterial({color:0xb1e4e5,metalness:.65,roughness:.25});
 const enamel=new THREE.MeshStandardMaterial({color:0x30a7bd,metalness:.35,roughness:.29,emissive:0x13586c,emissiveIntensity:.22});
 const axis=new THREE.Group();axis.rotation.z=-23.4*Math.PI/180;root.add(axis);
 const globe=new THREE.Mesh(new THREE.SphereGeometry(1.62,lowCost?24:48,lowCost?16:32),new THREE.MeshStandardMaterial({map:createEarthGraphic(THREE,{lowCost}),roughness:.36,metalness:.05,emissive:0x17486a,emissiveIntensity:.33}));
 globe.name='original illustrated Earth';axis.add(globe);
 // A thin, authored atmospheric limb follows the sphere without hiding the
 // geographic illustration. Back faces, depth testing and a bounded Fresnel
 // alpha keep the center and the existing chrome meridian readable.
 const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(1.70,lowCost?24:48,lowCost?16:32),
  new THREE.ShaderMaterial({
   uniforms:{rimColor:{value:new THREE.Color(0x72e6ff)}},
   vertexShader:'varying vec3 vNormal; varying vec3 vView; void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vNormal=normalize(normalMatrix*normal);vView=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
   fragmentShader:'uniform vec3 rimColor; varying vec3 vNormal; varying vec3 vView; void main(){float limb=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.2);gl_FragColor=vec4(rimColor,clamp(limb*0.72,0.0,0.72));}',
   side:THREE.BackSide,transparent:true,depthTest:true,depthWrite:false
  }));
 atmosphere.name='Earth atmospheric limb';axis.add(atmosphere);

 const meridian=new THREE.Mesh(new THREE.TorusGeometry(1.83,.065,10,64),chrome);meridian.name='Suspension meridian';axis.add(meridian);
 const lowerMount=new THREE.Mesh(new THREE.CylinderGeometry(.20,.32,.48,16),enamel);lowerMount.position.y=-2.07;root.add(lowerMount);
 const bracket=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,1.05,12),chrome);bracket.position.y=-2.74;root.add(bracket);
 const topCap=new THREE.Mesh(new THREE.SphereGeometry(.13,12,8),enamel);topCap.position.y=1.84;axis.add(topCap);
 let angle=.44,highDetail=!lowCost;globe.rotation.y=angle;
 // Keep the mounted object, material, transform and limb intact; release the
 // previous GPU resources on a deliberate quality change, not on each tick.
 function setHighDetail(high){
  high=!!high&&!lowCost;if(high===highDetail)return;
  const low=!high,oldGlobe=globe.geometry,oldLimb=atmosphere.geometry,oldMap=globe.material.map;
  globe.geometry=new THREE.SphereGeometry(1.62,high?48:24,high?32:16);
  atmosphere.geometry=new THREE.SphereGeometry(1.70,high?48:24,high?32:16);
  globe.material.map=createEarthGraphic(THREE,{lowCost:low});globe.material.needsUpdate=true;
  oldGlobe.dispose();oldLimb.dispose();oldMap.dispose();highDetail=high;
 }
 const state={id:AERO_EARTH_GLOBE_ID,root,axis,globe,atmosphere,get angle(){return angle},get highDetail(){return highDetail},setHighDetail,tick(dt,{visible=true,reducedMotion=false}={}){if(!visible||reducedMotion||!Number.isFinite(dt)||dt<=0)return;angle=(angle+Math.min(dt,.1)*.085)%(Math.PI*2);globe.rotation.y=angle}};
 root.earthGlobe=state;return root;
}
