// Screenbreak is a distinct contained, visit-local virtual aquarium. It reuses
// the established, tested 3D swim movement, collision and exact return pose.
import {createSwimPocket} from './aero-swim-pocket.js';
export const SCREENBREAK_ID='aero.moonlight.screenbreak';
export function screenbreakReady(station){return !!station && station.active===true}
export function createScreenbreakPocket(THREE){
 const pocket=createSwimPocket(THREE),root=new THREE.Group();root.name='Screenbreak fantasy aquarium';pocket.scene.add(root);
 const frame=new THREE.MeshStandardMaterial({color:0xc5f4eb,roughness:.22,metalness:.45}),glass=new THREE.MeshStandardMaterial({color:0x1a8199,roughness:.18,metalness:.35}),lit=new THREE.MeshBasicMaterial({color:0x9affeb}),dark=new THREE.MeshBasicMaterial({color:0x12465f});
 const add=(name,geo,mat,x,y,z)=>{let o=new THREE.Mesh(geo,mat);o.name=name;o.position.set(x,y,z);root.add(o);return o};
 const box=(name,w,h,d,x,y,z,mat)=>add(name,new THREE.BoxGeometry(w,h,d),mat,x,y,z);
 // Beyond the tested movement boundary: an oversized original screen bezel
 // and stylized pixels create a distinct destination without new invisible walls.
 box('Pearl monitor frame',6.5,3.85,.26,0,2.50,4.68,frame);
 box('Backlit virtual screen',5.96,3.32,.12,0,2.50,4.48,glass);
 for(let row=0;row<9;row++)box('Screen raster line',5.65,.018,.018,0,1.04+row*.36,4.38,lit);
 for(let i=0;i<6;i++){let xx=-2.62+i*1.05;for(let j=0;j<2;j++)box('Pixel shoreline',.83,.24,.07,xx,1.14+j*.28,4.32,j?glass:lit)}
 for(const x of [-3.47,3.47])for(let k=0;k<6;k++)box('Luminous pixel rib',.044,.13,.54,x,1.95+(k%3)*.32,-3.6+k*1.44,lit);
 box('Monitor upper display banner',4.8,.43,.08,0,4.09,4.34,dark);
 if(typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=1024;c.height=105;const ctx=c.getContext('2d');
  if(ctx){ctx.fillStyle='#12465f';ctx.fillRect(0,0,1024,105);ctx.fillStyle='#baffef';ctx.font='bold 49px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('SCREENBREAK · AQUA WORLD',512,52);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;add('Readable original display title',new THREE.PlaneGeometry(4.72,.41),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}),0,4.09,4.28).rotation.y=Math.PI}
 }
 return Object.assign(pocket,{id:SCREENBREAK_ID,screenbreakRoot:root});
}
