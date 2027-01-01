// Original AquaOS demonstration terminal. Visitor-local fictional aquarium;
// no remote cameras, economy, wildlife, saves, or network ownership.
import {createAeroMaterial} from './aero-materials.js';
import {deviceDisplay} from './aero-device-display.js?v=ratlaw-b120';
export const AERO_KIOSK_ID='aero.demo-garden.willow.aquaos';
export const AERO_KIOSK_SAVER_DELAY=6, AERO_KIOSK_SLEEP_DELAY=18;
export const AERO_WALLPAPERS=Object.freeze(['Willow Sky','Ocean Glass','Bubble Sky','Sunflower Field','Rosewater Bay','Forest Light']);
export function createAeroKiosk(THREE,{lowCost=false,canvasFactory=null,touch=false,deviceId=AERO_KIOSK_ID,locationLabel="Willow Garden",getWallpaperIndex=null,onWallpaperChange=null,getMosaic=null,onMosaicChange=null,getAquarium=null,onAquariumCare=null,getDisk=null,powerControl=false,shellVariant="aqua",livingPortal=false}={}){
 const root=new THREE.Group();root.name='AquaOS translucent terminal';
 const rose=shellVariant==='rosewater';
 root.userData={featureId:deviceId,fictionalAquarium:true,shellVariant:rose?'rosewater':'aqua'};
 const ceramic=createAeroMaterial(THREE,'ceramic',{lowCost});
 const acrylic=createAeroMaterial(THREE,'acrylic',{lowCost});
 const metal=createAeroMaterial(THREE,'brushedMetal',{lowCost});
 const dark=new THREE.MeshStandardMaterial({color:rose?0x51394e:0x18434d,roughness:.45});
 if(rose){acrylic.color.setHex(0xf6a9ce);ceramic.color.setHex(0xffe8ef);metal.color.setHex(0xdab2cb)}
 const add=(parent,geom,mat,x,y,z,name)=>{const m=new THREE.Mesh(geom,mat);m.position.set(x,y,z);m.name=name;parent.add(m);return m};
 const box=(parent,mat,x,y,z,w,h,d,name)=>add(parent,new THREE.BoxGeometry(w,h,d),mat,x,y,z,name);
 box(root,metal,0,.18,0,.35,.36,.26,'terminal stand');
 box(root,ceramic,0,.4,.045,.8,.10,.55,'terminal shelf');
 // Rosewater uses a rounded retro chassis with the same input/screen envelope.
 const roundedCase=()=>{const x=.435,y=.365,r=.095,shape=new THREE.Shape();shape.moveTo(-x+r,-y);shape.lineTo(x-r,-y);shape.quadraticCurveTo(x,-y,x,-y+r);shape.lineTo(x,y-r);shape.quadraticCurveTo(x,y,x-r,y);shape.lineTo(-x+r,y);shape.quadraticCurveTo(-x,y,-x,y-r);shape.lineTo(-x,-y+r);shape.quadraticCurveTo(-x,-y,-x+r,-y);const geo=new THREE.ExtrudeGeometry(shape,{depth:.34,bevelEnabled:false,curveSegments:lowCost?4:8});geo.translate(0,0,-.17);return geo};
 const shell=rose?add(root,roundedCase(),acrylic,0,.83,-.03,'translucent case'):box(root,acrylic,0,.83,-.03,.87,.73,.34,'translucent case');shell.renderOrder=2;
 if(rose){const gleam=new THREE.MeshBasicMaterial({color:0xffd5e8});for(const xx of [-.405,.405])box(root,gleam,xx,.866,.147,.018,.24,.012,'Rosewater illuminated side trim');}
 box(root,dark,0,.83,.155,.76,.61,.035,'screen bezel');
 const screen=add(root,new THREE.PlaneGeometry(.68,.48),new THREE.MeshBasicMaterial({color:0x113e59}),0,.84,.177,'screen');
 // Only the owner-private workstation has this physical switch. The public
 // demonstration terminal keeps its original footprint and behavior.
 const onColor=rose?0xffc4e4:0x88f7c9,offColor=rose?0x775569:0x58757d;
 const powerMat=powerControl?new THREE.MeshBasicMaterial({color:onColor}):null;
 const powerButton=powerControl?box(root,powerMat,.391,.655,.193,.063,.085,.046,'illuminated physical power switch'):null;
 // A fully in-world idle desktop, not a park overlay. All artwork is original
 // and rendered from geometric primitives; the aquarium remains an actual app.
 // Reuse the otherwise unassigned pink key of the public keyboard, rather than adding meshes or shifting the terminal footprint.
 const portalButton=livingPortal?new THREE.Object3D():null;
 if(portalButton){portalButton.name='Living Desktop pink physical key target';portalButton.position.set(-.007,.495,.188);root.add(portalButton)}
 const desktopMaterial=new THREE.MeshBasicMaterial({color:0x8bcbd9});
 const desktop=add(root,new THREE.PlaneGeometry(.68,.48),desktopMaterial,0,.84,.181,'AquaOS original desktop');
 const desktopCanvas=canvasFactory?.()??(typeof document!=='undefined'?document.createElement('canvas'):null);
 const savedWallpaper=()=>{const n=getWallpaperIndex?.();return Number.isInteger(n)&&n>=0&&n<AERO_WALLPAPERS.length?n:0};
 let desktopContext=null,desktopTexture=null,wallpaperIndex=savedWallpaper(),displayMode='standard',lastRibbon='';
 if(desktopCanvas){
  desktopCanvas.width=512;desktopCanvas.height=360;desktopContext=desktopCanvas.getContext('2d');
  if(desktopContext){desktopTexture=new THREE.CanvasTexture(desktopCanvas);desktopTexture.colorSpace=THREE.SRGBColorSpace;desktopMaterial.map=desktopTexture;desktopMaterial.color.setHex(0xffffff);desktopMaterial.needsUpdate=true;}
 }
 // Six original flat-vector scenes on the same screen canvas. No network
 // asset, frame loop, separate mesh or generated image is required.
 const renderDesktop=()=>{
  const dc=desktopContext,colors=[['#2ea9ec','#b7ecff','#e0fbca'],['#063f75','#2c9bad','#c4f9f2'],['#399de7','#d3f9ff','#f0fcf5'],['#4aaee9','#e0f8ff','#dff6ab'],['#c17ad1','#ffeab9','#fbc5ca'],['#224b62','#86cfa9','#e2f6aa']][wallpaperIndex];
  if(!dc){desktopMaterial.color.set(colors[1]);return}
  const sky=dc.createLinearGradient(0,0,0,360);sky.addColorStop(0,colors[0]);sky.addColorStop(.71,colors[1]);sky.addColorStop(1,colors[2]);dc.fillStyle=sky;dc.fillRect(0,0,512,360);
  const ellipse=(x,y,rx,ry,color)=>{dc.fillStyle=color;dc.beginPath();dc.ellipse(x,y,rx,ry,0,0,Math.PI*2);dc.fill()};
  const hills=(front,back)=>{dc.fillStyle=back;dc.beginPath();dc.moveTo(0,246);dc.bezierCurveTo(130,130,245,296,512,183);dc.lineTo(512,360);dc.lineTo(0,360);dc.fill();dc.fillStyle=front;dc.beginPath();dc.moveTo(0,313);dc.bezierCurveTo(120,219,338,350,512,264);dc.lineTo(512,360);dc.lineTo(0,360);dc.fill()};
  const glass=(x,y,r)=>{ellipse(x,y,r,r,'rgba(220,255,255,.22)');dc.strokeStyle='rgba(255,255,255,.86)';dc.lineWidth=3;dc.beginPath();dc.arc(x,y,r,0,Math.PI*2);dc.stroke();ellipse(x-r*.3,y-r*.35,r*.15,r*.15,'rgba(255,255,255,.72)')};
  if(wallpaperIndex===1){
   hills('#0b777c','#118f9e');
   for(const [x,y,c] of [[305,88,'#f6bb56'],[415,155,'#f49ac0'],[260,226,'#b1fff3']]){ellipse(x,y,27,13,c);dc.fillStyle=c;dc.beginPath();dc.moveTo(x-23,y);dc.lineTo(x-49,y-15);dc.lineTo(x-49,y+15);dc.closePath();dc.fill();ellipse(x+12,y-2,3,3,'#0c344a')}
   for(let i=0;i<7;i++){glass(272+(i*37)%208,55+(i*59)%243,9+(i%3)*4)}
  }else if(wallpaperIndex===2){
   for(const [x,y,r] of [[308,88,45],[423,147,69],[279,228,29],[474,55,25],[354,273,35],[477,277,18]])glass(x,y,r);
  }else if(wallpaperIndex===3){
   hills('#368960','#7fcd68');ellipse(439,69,32,32,'#fff2a3');
   for(const [x,y,r] of [[257,240,23],[357,179,33],[438,245,35],[310,285,25],[484,187,22]]){dc.fillStyle='#338b51';dc.fillRect(x-3,y,6,360-y);for(let a=0;a<12;a++){const z=a*Math.PI/6;ellipse(x+Math.cos(z)*r*.78,y+Math.sin(z)*r*.78,r*.34,r*.34,'#ffce45')}ellipse(x,y,r*.43,r*.43,'#8a5831')}
  }else if(wallpaperIndex===4){
   ellipse(410,109,48,48,'#ffe6b2');hills('#a678ba','#ce9bd4');
   dc.fillStyle='#b9dcef';dc.fillRect(0,240,512,86);dc.strokeStyle='rgba(255,255,255,.8)';dc.lineWidth=3;for(let i=0;i<6;i++){dc.beginPath();dc.moveTo(232+i*22,250+i*12);dc.lineTo(485-i*11,250+i*12);dc.stroke()}glass(326,145,38);glass(469,203,19);
  }else if(wallpaperIndex===5){
   hills('#1f705a','#58a674');ellipse(412,77,41,41,'#f1ffd0');
   for(const [x,y,r] of [[260,168,47],[354,210,54],[454,145,48],[480,242,55]]){dc.fillStyle='#426753';dc.fillRect(x-5,y,10,360-y);ellipse(x,y,r,r*.9,'#347d62');ellipse(x-r*.28,y-r*.3,r*.57,r*.52,'#70b98b')}
  }else{hills('#30a28c','#6fcf72');for(const [x,y,r] of [[374,124,48],[442,68,20],[278,180,24]])glass(x,y,r)}
  if(displayMode!=='standard'){
   const style=deviceDisplay(displayMode),large=style.id==='large';dc.fillStyle=style.background;dc.fillRect(0,0,512,360);dc.strokeStyle=style.border;dc.lineWidth=3;dc.strokeRect(3,3,506,354);
   dc.fillStyle=style.text;dc.font='bold '+(large?36:29)+'px sans-serif';dc.fillText('AquaOS',16,39);dc.textAlign='right';dc.font='bold '+(large?23:19)+'px sans-serif';dc.fillText(style.label,494,39,260);dc.textAlign='left';
   dc.strokeStyle=style.border;dc.beginPath();dc.moveTo(14,52);dc.lineTo(498,52);dc.stroke();dc.font='bold '+(large?25:21)+'px sans-serif';
   const entries=[['Aquarium','Screen'],['Wallpapers','Mouse'],['Pearl Pairs','Space'],['Reef Survey','Teal'],['Mosaic Studio','Gold'],['Tide Stacks','Purple'],...(getDisk?[['My Files','Pink']]:livingPortal?[['Living Desktop','Pink']]:[]),['Display mode','Black key']];
   for(let i=0;i<entries.length;i++){const x=17+(i%2)*247,y=82+Math.floor(i/2)*61;dc.fillStyle=style.text;dc.font='bold '+(large?24:20)+'px sans-serif';dc.fillText(entries[i][0],x,y,232);dc.font=(large?21:17)+'px sans-serif';dc.fillText(entries[i][1],x,y+25,232)}
   dc.strokeStyle=style.border;dc.beginPath();dc.moveTo(14,318);dc.lineTo(498,318);dc.stroke();dc.font='bold '+(large?23:18)+'px sans-serif';dc.fillText(AERO_WALLPAPERS[wallpaperIndex],16,346,238);dc.textAlign='right';dc.fillText(locationLabel,495,346,228);dc.textAlign='left';desktopTexture.needsUpdate=true;return;
  }
  dc.fillStyle='#103c52';dc.fillRect(0,0,512,36);dc.fillRect(0,326,512,34);
  dc.fillStyle='#e0fffc';dc.font='bold 23px sans-serif';dc.fillText('AquaOS',16,26);dc.font='bold 15px sans-serif';dc.textAlign='right';dc.fillText('Black key: text',498,25);dc.textAlign='left';
  dc.fillStyle='#ecffff';dc.fillRect(27,58,168,94);dc.fillStyle='#17617c';dc.fillRect(32,63,158,84);
  ellipse(108,103,25,12,'#f9c96c');dc.fillStyle='#f9c96c';dc.beginPath();dc.moveTo(80,103);dc.lineTo(64,91);dc.lineTo(64,115);dc.closePath();dc.fill();
  dc.fillStyle='#103c52';dc.font='bold 20px sans-serif';dc.fillText(onAquariumCare?'My Aquarium':'Aquarium',32,174);
  dc.fillStyle='rgba(8,50,64,.87)';dc.fillRect(26,203,170,83);dc.fillStyle='#edfffa';dc.font='bold 19px sans-serif';dc.fillText('Wallpapers',38,229);dc.font='16px sans-serif';dc.fillText('Aim at mouse',38,253);dc.fillText('Next theme',38,274);
  dc.fillStyle='rgba(8,50,64,.88)';dc.fillRect(217,191,276,91);dc.fillStyle='#edfffa';dc.font='bold 18px sans-serif';dc.fillText('Pearl Pairs / space bar',228,211);dc.font='bold 16px sans-serif';dc.fillText('Reef Survey / teal key',228,232);dc.fillText('Mosaic Studio / gold key',228,253);dc.fillText('Tide Stacks / purple key',228,274);if(getDisk){dc.fillStyle='#103c52';dc.fillRect(217,147,276,35);dc.fillStyle='#ffe3f6';dc.font='bold 16px sans-serif';dc.fillText('My Files / pink key',228,170)}else if(livingPortal){dc.fillStyle='#103c52';dc.fillRect(217,147,276,35);dc.fillStyle='#ffe3f6';dc.font='bold 16px sans-serif';dc.fillText('Living Desktop / pink key',228,170)}
  for(let i=0;i<6;i++){const x=234+i*42;dc.fillStyle=['#55b5ed','#2c9bad','#b8edff','#ffce45','#efadce','#58a674'][i];dc.fillRect(x,290,34,25);if(i===wallpaperIndex){dc.strokeStyle='#fff';dc.lineWidth=3;dc.strokeRect(x-2,288,38,29)}}
  dc.fillStyle='#e0fffc';dc.font='bold 18px sans-serif';dc.fillText(AERO_WALLPAPERS[wallpaperIndex],14,349);dc.textAlign='right';dc.fillText(locationLabel,500,349);dc.textAlign='left';
  desktopTexture.needsUpdate=true;
 };
 renderDesktop();
 const labelMaterial=new THREE.MeshBasicMaterial({color:0x89efda});
 const label=add(root,new THREE.PlaneGeometry(.68,.105),labelMaterial,0,.55,.179,'screen status ribbon');
 const canvas=canvasFactory?.()??(typeof document!=='undefined'?document.createElement('canvas'):null);
 let ctx=null,texture=null;
 if(canvas){canvas.width=512;canvas.height=80;ctx=canvas.getContext('2d');if(ctx){texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;labelMaterial.map=texture;labelMaterial.color.setHex(0xffffff);labelMaterial.needsUpdate=true;}}
 const renderLabel=(str)=>{lastRibbon=str;if(!ctx)return;const style=deviceDisplay(displayMode),std=style.id==='standard';ctx.fillStyle=std?'#062e36':style.background;ctx.fillRect(0,0,512,80);if(!std){ctx.strokeStyle=style.border;ctx.lineWidth=3;ctx.strokeRect(3,3,506,74)}ctx.font='bold '+(style.id==='large'?45:35)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=std?'#baffeb':style.text;ctx.fillText(str,256,40,496);texture.needsUpdate=true};
 const app=new THREE.Group();app.name='AquaOS aquarium simulation';root.add(app);app.visible=false;
 const plantMat=new THREE.MeshBasicMaterial({color:0x59cc89});
 for(let j=0;j<3;j++){const p=add(app,new THREE.PlaneGeometry(.047,.09+j*.01),plantMat,-.28+j*.045,.675,.184,'aquarium plant');p.rotation.z=(j-1)*.26}
 const fish=[];for(let i=0;i<(lowCost?2:3);i++){
  const f=new THREE.Group();f.name='simulated fish '+i;app.add(f);
  const mat=new THREE.MeshBasicMaterial({color:[0xf8c154,0xf5a9bc,0x8aeef2][i]});
  const body=add(f,new THREE.CircleGeometry(.055,12),mat,0,0,0,'fish silhouette');body.scale.x=1.45;
  const tail=add(f,new THREE.CircleGeometry(.038,3),mat,-.088,0,0,'tail');tail.rotation.z=Math.PI;
  fish.push(f);
 }
 const feed=new THREE.Group();feed.name='simulated feed';app.add(feed);feed.visible=false;
 for(let j=0;j<3;j++)add(feed,new THREE.CircleGeometry(.012,8),new THREE.MeshBasicMaterial({color:0xffd38a}),-.05+j*.05,.99,.195,'feed pellet');
 // Keep the entire workstation footprint within the existing rim envelope.
 const inputBase=box(root,metal,-.085,.469,.232,.49,.034,.15,'AquaOS keyboard deck');
 const keycaps=new THREE.InstancedMesh(new THREE.BoxGeometry(.041,.018,.025),ceramic,24);
 keycaps.name='AquaOS raised keyboard caps';const keyMatrix=new THREE.Matrix4();
 for(let i=0;i<24;i++){const row=Math.floor(i/8),col=i%8;keyMatrix.makeTranslation(-.267+col*.052+(row%2)*.012,.495,.188+row*.030);keycaps.setMatrixAt(i,keyMatrix)}keycaps.instanceMatrix.needsUpdate=true;for(let i=0;i<24;i++)keycaps.setColorAt(i,new THREE.Color(i===0?0x54dcae:i===2?0x20252b:i===7?0xffce65:i===3?0xb997ed:i===5&&(getDisk||livingPortal)?0xff9fcf:0xffffff));keycaps.instanceColor.needsUpdate=true;root.add(keycaps);
 const key=box(root,ceramic,-.085,.495,.286,.21,.032,.033,'physical AquaOS key');
 const mouse=add(root,new THREE.SphereGeometry(.065,lowCost?8:16,lowCost?6:12),acrylic,.293,.488,.243,'AquaOS translucent mouse');mouse.scale.set(.76,.58,1.12);
 // Original Bubble Drift uses the existing screen plane and a fixed six-slot
 // uniform pool, so both detail modes preserve the garden's exact mesh budget.
 const bubbleCount=lowCost?4:6;
 const bubblePositions=Array.from({length:6},()=>new THREE.Vector3(0,0,0));
 const palette=[0x80e6ff,0xe9a6fa,0xa9f9c6,0xffe995,0x9bd6ff,0xf7d9f8].map(c=>new THREE.Color(c));
 const screenBase=screen.material;
 const bubbleMat=new THREE.ShaderMaterial({uniforms:{bubbles:{value:bubblePositions},palette:{value:palette},background:{value:new THREE.Color(0x146176)}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`varying vec2 vUv;uniform vec3 bubbles[6];uniform vec3 palette[6];uniform vec3 background;
   void main(){vec2 xy=(vUv-.5)*vec2(.68,.48);vec3 color=background;
    for(int i=0;i<6;i++){
     vec3 b=bubbles[i];if(b.z<=0.0)continue;
     vec2 p=(xy-b.xy)/b.z;float d=length(p);
     if(d>=1.0)continue;
     float rim=smoothstep(.68,.91,d)*(1.0-smoothstep(.96,1.0,d));
     float glint=1.0-smoothstep(.08,.30,length((p-vec2(-.35,.43))*vec2(1.0,1.75)));
     float inner=(1.0-d)*.12+.12;float alpha=max(inner,rim*.86+glint*.8);
     vec3 tint=mix(palette[i],vec3(.98,1.0,1.0),clamp(rim*.28+glint,0.0,1.0));
     color=mix(color,tint,clamp(alpha,0.0,.96));
    }
    gl_FragColor=vec4(color,1.0);
    #include <colorspace_fragment>
   }`});
 const bubblePose=(t)=>{
  for(let i=0;i<bubbleCount;i++){
   const radius=.046+(i%3)*.014,phase=i*2.399963+t*(.18+(i%2)*.055);
   bubblePositions[i].set(Math.sin(phase)*(.268-radius),Math.cos(phase*1.31+i)*(.20-radius),radius);
  }
  bubbleMat.uniforms.background.value.setHSL(.49+.037*Math.sin(t*.26),.64,.20+.025*Math.cos(t*.23));
 };
 const control=touch?'Tap':'E';
 let mode='desktop',time=0,feedTime=0,pressTime=0,idleTime=0,idleArmed=false,saverKind=null,nextSaver='ocean',puzzle=null,puzzleRound=0,reef=null,reefRound=0,paint=null,tide=null,disk=null;const keyY=key.position.y;
 // Original eight-tile matching game. All interaction stays on this physical monitor.
 const puzzleSymbols=['SUN','WAVE','LEAF','PEARL'],puzzleColors=['#f5bf45','#4cc4ed','#9ce28b','#f5b8ed'];
 const renderPuzzle=()=>{
  const dc=desktopContext;if(!dc||!puzzle)return;
  const style=deviceDisplay(displayMode),large=style.id==='large';
  if(style.id!=='standard'){
   dc.fillStyle=style.background;dc.fillRect(0,0,512,360);dc.strokeStyle=style.border;dc.lineWidth=3;dc.strokeRect(4,4,504,352);
   dc.fillStyle=style.text;dc.font='bold '+(large?31:25)+'px sans-serif';dc.fillText('Pearl Pairs',15,36);dc.textAlign='right';dc.font='bold '+(large?24:19)+'px sans-serif';dc.fillText(puzzle.pairs+' / 4 pairs',497,35);dc.textAlign='left';
   dc.font='bold '+(large?21:17)+'px sans-serif';dc.fillText('Match identical symbols',17,66);
   dc.font=(large?19:15)+'px sans-serif';dc.fillText('Mouse: next • Screen: turn • Key: exit',17,91);
   for(let i=0;i<8;i++){
    const x=17+(i%4)*121,y=104+Math.floor(i/4)*108,matched=puzzle.matched.includes(i),opened=puzzle.open.includes(i),shown=matched||opened,selected=i===puzzle.cursor;
    dc.fillStyle=shown?'#ffffff':style.background;dc.fillRect(x,y,113,98);
    dc.strokeStyle=shown?'#080c12':style.border;dc.lineWidth=2;dc.strokeRect(x+3,y+3,107,92);
    if(selected){dc.strokeStyle='#ffd64d';dc.lineWidth=5;dc.strokeRect(x+1,y+1,111,96);dc.strokeStyle=shown?'#080c12':'#ffffff';dc.lineWidth=2;dc.strokeRect(x+7,y+7,99,84)}
    dc.textAlign='center';dc.fillStyle=shown?'#080c12':style.text;dc.font='bold '+(large?27:22)+'px sans-serif';dc.fillText(shown?puzzleSymbols[puzzle.deck[i]]:'?',x+56.5,y+46);
    dc.font='bold '+(large?17:14)+'px sans-serif';dc.fillText(matched?'MATCHED':opened?'OPEN':'Tile '+(i+1),x+56.5,y+75);
    dc.textAlign='left';
   }
   dc.fillStyle=style.text;dc.font='bold '+(large?20:16)+'px sans-serif';dc.fillText(puzzle.pairs===4?'Four pairs matched! Key: exit.':puzzle.open.length===2?'Not a match. Select another tile.':puzzle.open.length===1?'Find the matching symbol.':'Choose any hidden tile.',17,341);
   desktopTexture.needsUpdate=true;return;
  }
  dc.fillStyle='#103c52';dc.fillRect(0,0,512,360);dc.fillStyle='#d9f6f5';dc.fillRect(9,43,494,280);
  dc.fillStyle='#e0fffc';dc.font='bold 24px sans-serif';dc.fillText('Pearl Pairs',15,28);dc.font='16px sans-serif';dc.textAlign='right';dc.fillText(puzzle.pairs+' / 4 pairs',497,28);dc.textAlign='left';
  dc.fillStyle='#103c52';dc.font='bold 17px sans-serif';dc.fillText('Match identical symbols',23,65);dc.font='15px sans-serif';dc.fillText('Mouse: next tile   Screen: turn tile   Keyboard: exit',23,85);
  for(let i=0;i<8;i++){const x=24+(i%4)*119,y=103+Math.floor(i/4)*99,shown=puzzle.matched.includes(i)||puzzle.open.includes(i),v=puzzle.deck[i];dc.fillStyle=puzzle.matched.includes(i)?'#c9edba':shown?'#efffff':'#17617c';dc.fillRect(x,y,106,87);
   dc.strokeStyle=i===puzzle.cursor?'#f5b533':puzzle.matched.includes(i)?'#2d8551':'#6ba6ac';dc.lineWidth=i===puzzle.cursor?5:2;dc.strokeRect(x+2,y+2,102,83);
   dc.textAlign='center';dc.fillStyle=shown?'#103c52':'#eefeff';dc.font='bold 14px sans-serif';dc.fillText(shown?puzzleSymbols[v]:'Tile '+(i+1),x+53,y+68);dc.font='bold 28px sans-serif';
   if(shown){dc.fillStyle=puzzleColors[v];dc.beginPath();dc.ellipse(x+53,y+29,v===1?31:18,v===2?23:18,v===2?-.6:0,0,Math.PI*2);dc.fill();if(v===0){dc.fillStyle='#fff0ac';dc.beginPath();dc.ellipse(x+53,y+29,8,8,0,0,Math.PI*2);dc.fill()}}else dc.fillText('?',x+53,y+42);dc.textAlign='left';
  }
  dc.fillStyle='#e0fffc';dc.font='bold 16px sans-serif';dc.fillText(puzzle.pairs===4?'All four pairs matched! Keyboard: exit.':puzzle.open.length===2?'Not a match. Choose another tile.':puzzle.open.length===1?'Find the matching symbol.':'Choose any hidden tile.',17,349);
  desktopTexture.needsUpdate=true;
 };
 const startPuzzle=()=>{const base=[0,1,2,3,2,0,3,1],shift=puzzleRound++%8;puzzle={deck:base.map((_,i)=>base[(i+shift)%8]),cursor:0,open:[],matched:[],pairs:0,moves:0};mode='puzzle';idleArmed=false;idleTime=0;desktop.visible=true;app.visible=false;feed.visible=false;renderPuzzle();renderLabel('Pearl Pairs / mouse: next');return 'Pearl Pairs opened. Mouse selects; screen turns; keyboard exits.'};
 const puzzleNext=()=>{if(!puzzle||puzzle.pairs===4)return 'All pairs matched. Use keyboard to exit.';for(let n=0;n<8;n++){puzzle.cursor=(puzzle.cursor+1)%8;if(!puzzle.matched.includes(puzzle.cursor)&&!(puzzle.open.length===1&&puzzle.open[0]===puzzle.cursor))break}renderPuzzle();return 'Tile '+(puzzle.cursor+1)+' selected.'};
 const puzzleFlip=()=>{if(!puzzle||puzzle.pairs===4)return 'All pairs matched. Use keyboard to exit.';if(puzzle.open.length===2)puzzle.open=[];const i=puzzle.cursor;if(puzzle.matched.includes(i)||puzzle.open.includes(i)){renderPuzzle();return 'Choose another hidden tile.'}puzzle.open.push(i);if(puzzle.open.length===2){puzzle.moves++;const [a,b]=puzzle.open;if(puzzle.deck[a]===puzzle.deck[b]){puzzle.matched.push(a,b);puzzle.pairs++;puzzle.open=[];renderPuzzle();if(puzzle.pairs===4){renderLabel('Pearl Pairs / all matched!');return 'All four pairs matched in '+puzzle.moves+' attempts.'}return 'A matching pair!'}}renderPuzzle();return puzzle.open.length===2?'Not a match. Select another tile.':puzzleSymbols[puzzle.deck[i]]+' revealed.'};
 // Reef Survey: a small original marine survey logic puzzle. The hidden reefs
 // are abstract colored tiles, not real hazards. All state remains local to this visit.
 const reefNeighbors=i=>{const r=Math.floor(i/4),c=i%4,out=[];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++)if((dr||dc)&&r+dr>=0&&r+dr<4&&c+dc>=0&&c+dc<4)out.push((r+dr)*4+c+dc);return out};
 const reefCounts=i=>reefNeighbors(i).filter(j=>reef.rocks.includes(j)).length;
 const renderReef=()=>{const dc=desktopContext;if(!dc||!reef)return;
  const style=deviceDisplay(displayMode),large=style.id==='large';
  if(style.id!=='standard'){
   dc.fillStyle=style.background;dc.fillRect(0,0,512,360);dc.strokeStyle=style.border;dc.lineWidth=3;dc.strokeRect(4,4,504,352);
   dc.fillStyle=style.text;dc.font='bold '+(large?31:25)+'px sans-serif';dc.fillText('Reef Survey',15,35);dc.textAlign='right';dc.font='bold '+(large?23:19)+'px sans-serif';dc.fillText(reef.revealed.length+' / 13 clear',497,35);dc.textAlign='left';
   dc.font='bold '+(large?19:16)+'px sans-serif';dc.fillText('Numbers count nearby reefs',15,59);dc.font=(large?18:15)+'px sans-serif';dc.fillText('Mouse: next • Screen: survey • Space: mark',15,81);
   for(let i=0;i<16;i++){
    const x=18+(i%4)*121,y=94+Math.floor(i/4)*57,shown=reef.revealed.includes(i),mark=reef.flags.includes(i),rock=reef.state==='lost'&&reef.rocks.includes(i),selected=i===reef.cursor,visible=shown||mark||rock;
    dc.fillStyle=visible?'#ffffff':style.background;dc.fillRect(x,y,112,51);dc.strokeStyle=visible?'#080c12':style.border;dc.lineWidth=2;dc.strokeRect(x+3,y+3,106,45);
    if(selected){dc.strokeStyle='#ffd64d';dc.lineWidth=4;dc.strokeRect(x+1,y+1,110,49);dc.strokeStyle=visible?'#080c12':'#fff';dc.lineWidth=2;dc.strokeRect(x+6,y+6,100,39)}
    dc.textAlign='center';dc.fillStyle=visible?'#080c12':style.text;dc.font='bold '+(large?25:20)+'px sans-serif';dc.fillText(rock?'REEF':shown?String(reefCounts(i)):mark?'MARK':'?',x+56,y+23);
    dc.font='bold '+(large?16:13)+'px sans-serif';dc.fillText(rock?'HAZARD':shown?'CLEAR':mark?'FLAGGED':'Tile '+(i+1),x+56,y+42);dc.textAlign='left';
   }
   dc.fillStyle=style.text;dc.font='bold '+(large?18:15)+'px sans-serif';dc.fillText(reef.state==='won'?'All clear! Teal: exit.':reef.state==='lost'?'Reef reached. Teal: exit/replay.':'Mark suspected reefs. Teal: exit.',15,346);desktopTexture.needsUpdate=true;return;
  }
  dc.fillStyle='#083a51';dc.fillRect(0,0,512,360);dc.fillStyle='#e2fff8';dc.font='bold 23px sans-serif';dc.fillText('Reef Survey',14,27);dc.textAlign='right';dc.font='17px sans-serif';dc.fillText(reef.revealed.length+' / 13 clear',498,27);dc.textAlign='left';
  dc.fillStyle='#def6ec';dc.fillRect(10,42,492,283);dc.fillStyle='#103c52';dc.font='bold 16px sans-serif';dc.fillText('Survey clear water. Numbers count nearby reefs.',22,64);dc.font='15px sans-serif';dc.fillText('Mouse: next   Screen: survey   Space: mark   Teal: exit',22,84);
  for(let i=0;i<16;i++){const x=44+(i%4)*109,y=97+Math.floor(i/4)*55,shown=reef.revealed.includes(i),mark=reef.flags.includes(i),rock=reef.state==='lost'&&reef.rocks.includes(i);dc.fillStyle=rock?'#b06e56':shown?'#a8e5da':mark?'#f4cf78':'#186682';dc.fillRect(x,y,99,48);dc.strokeStyle=i===reef.cursor?'#ffdf54':'#7cb5b7';dc.lineWidth=i===reef.cursor?4:1;dc.strokeRect(x+2,y+2,95,44);dc.textAlign='center';dc.fillStyle=shown||mark?'#123a49':'#efffff';dc.font='bold 21px sans-serif';dc.fillText(rock?'REEF':shown?(reefCounts(i)||'·'):mark?'MARK':'?',x+49,y+31);dc.textAlign='left'}
  dc.fillStyle='#e2fff8';dc.font='bold 16px sans-serif';dc.fillText(reef.state==='won'?'All clear water surveyed! Teal key: exit.':reef.state==='lost'?'Reef reached. Teal key: exit and replay.':'Mark suspected reefs; clear 13 water tiles.',16,349);desktopTexture.needsUpdate=true};
 const startReef=()=>{const layouts=[[3,8,14],[1,10,12],[4,11,14],[2,9,15]];reef={rocks:layouts[reefRound++%layouts.length],cursor:0,revealed:[],flags:[],state:'playing'};mode='reef';idleArmed=false;idleTime=0;desktop.visible=true;app.visible=false;feed.visible=false;renderReef();renderLabel('Reef Survey / mouse: next');return 'Reef Survey opened. Mouse selects; screen surveys; space marks; teal key exits.'};
 const reefNext=()=>{if(!reef||reef.state!=='playing')return 'Survey finished. Teal key exits.';for(let n=0;n<16;n++){reef.cursor=(reef.cursor+1)%16;if(!reef.revealed.includes(reef.cursor))break}renderReef();return 'Water tile '+(reef.cursor+1)+' selected.'};
 const reefMark=()=>{if(!reef||reef.state!=='playing')return 'Survey finished. Teal key exits.';const i=reef.cursor;if(reef.revealed.includes(i))return 'Already surveyed.';const p=reef.flags.indexOf(i);if(p>=0)reef.flags.splice(p,1);else reef.flags.push(i);renderReef();return p>=0?'Mark removed.':'Reef marker placed.'};
 const reefReveal=()=>{if(!reef||reef.state!=='playing')return 'Survey finished. Teal key exits.';const i=reef.cursor;if(reef.flags.includes(i))return 'Remove the marker before surveying.';if(reef.revealed.includes(i))return 'Already surveyed.';if(reef.rocks.includes(i)){reef.state='lost';renderReef();renderLabel('Reef Survey / reef reached');return 'Reef reached. Teal key exits; try another survey.'}
  const queue=[i];while(queue.length){const k=queue.shift();if(reef.revealed.includes(k)||reef.rocks.includes(k)||reef.flags.includes(k))continue;reef.revealed.push(k);if(!reefCounts(k))queue.push(...reefNeighbors(k))}if(reef.revealed.length===13){reef.state='won';renderLabel('Reef Survey / all clear!')}renderReef();return reef.state==='won'?'All clear water surveyed!':'Clear water surveyed.'};
 // Mosaic Studio: original visitor-local pixel painting program. The six
 // colors, eraser and bounded undo use existing physical controls and canvas.
 const paintColors=['#47bbed','#35b896','#f7cc62','#f19fbc','#585ba4','#164a69','#f1f9f7'];
 const paintNames=['Sky','Mint','Sun','Rose','Plum','Deep','Erase'];
 const renderPaint=()=>{const dc=desktopContext;if(!dc||!paint)return;
  const style=deviceDisplay(displayMode),large=style.id==='large';
  if(style.id!=='standard'){
   dc.fillStyle=style.background;dc.fillRect(0,0,512,360);dc.strokeStyle=style.border;dc.lineWidth=3;dc.strokeRect(4,4,504,352);
   dc.fillStyle=style.text;dc.font='bold '+(large?30:24)+'px sans-serif';dc.fillText('Mosaic Studio',15,34);
   dc.font='bold '+(large?19:16)+'px sans-serif';dc.fillText(onMosaicChange?'Private picture / saved strokes':'Visitor picture / local strokes',15,58);
   dc.font=(large?18:15)+'px sans-serif';dc.fillText('Mouse: next • Screen: paint • Space: color',15,80);
   const marks=['SKY','MINT','SUN','ROSE','PLUM','DEEP','—'];
   for(let i=0;i<24;i++){
    const x=18+(i%6)*58,y=95+Math.floor(i/6)*53,ink=paint.cells[i],selected=i===paint.cursor;
    dc.fillStyle=paintColors[ink];dc.fillRect(x,y,54,49);dc.strokeStyle='#080c12';dc.lineWidth=2;dc.strokeRect(x+2,y+2,50,45);
    if(selected){dc.strokeStyle='#ffd64d';dc.lineWidth=4;dc.strokeRect(x+1,y+1,52,47);dc.strokeStyle='#080c12';dc.lineWidth=2;dc.strokeRect(x+5,y+5,44,39)}
    dc.fillStyle='#ffffff';dc.fillRect(x+6,y+16,42,19);dc.fillStyle='#080c12';dc.textAlign='center';dc.font='bold '+(large?13:11)+'px sans-serif';dc.fillText(marks[ink],x+27,y+30);dc.textAlign='left';
   }
   for(let i=0;i<paintColors.length;i++){
    const y=95+i*30;dc.fillStyle=paintColors[i];dc.fillRect(381,y+2,25,24);dc.strokeStyle=style.border;dc.lineWidth=2;dc.strokeRect(381,y+2,25,24);
    if(i===paint.color){dc.strokeStyle='#ffd64d';dc.lineWidth=3;dc.strokeRect(378,y,121,28)}
    dc.fillStyle=style.text;dc.font='bold '+(large?19:16)+'px sans-serif';dc.fillText((i===paint.color?'› ':'  ')+paintNames[i],412,y+21);
   }
   dc.fillStyle=style.text;dc.font='bold '+(large?19:16)+'px sans-serif';dc.fillText('Tile '+(paint.cursor+1)+': '+paintNames[paint.cells[paint.cursor]]+' • Brush: '+paintNames[paint.color],15,326);
   dc.font=(large?17:15)+'px sans-serif';dc.fillText('Teal: undo • Gold: exit',15,348);desktopTexture.needsUpdate=true;return;
  }
  dc.fillStyle='#103c52';dc.fillRect(0,0,512,360);dc.fillStyle='#e0fffc';dc.font='bold 23px sans-serif';dc.fillText('Mosaic Studio',15,28);
  dc.fillStyle='#e0f6f3';dc.fillRect(10,42,492,281);dc.fillStyle='#103c52';dc.font='bold 16px sans-serif';dc.fillText(onMosaicChange?'Private picture • brushes save automatically':'Make your own miniature picture.',22,64);dc.font='14px sans-serif';dc.fillText('Mouse: select  Screen: paint  Space: color  Teal: undo',22,84);
  for(let i=0;i<24;i++){const x=22+(i%6)*59,y=100+Math.floor(i/6)*51;dc.fillStyle=paintColors[paint.cells[i]];dc.fillRect(x,y,55,47);dc.strokeStyle=i===paint.cursor?'#d58c14':'#94bfc3';dc.lineWidth=i===paint.cursor?4:1;dc.strokeRect(x+2,y+2,51,43)}
  for(let i=0;i<paintColors.length;i++){const y=99+i*29;dc.fillStyle=paintColors[i];dc.fillRect(391,y,23,22);dc.strokeStyle=i===paint.color?'#d58c14':'#61898e';dc.lineWidth=i===paint.color?3:1;dc.strokeRect(391,y,23,22);dc.fillStyle='#103c52';dc.font='bold 14px sans-serif';dc.fillText(paintNames[i],422,y+16)}
  dc.fillStyle='#e0fffc';dc.font='bold 16px sans-serif';dc.fillText('Gold: exit   •   '+paintNames[paint.color]+' selected   •   Tile '+(paint.cursor+1),16,349);desktopTexture.needsUpdate=true};
 const startPaint=()=>{const stored=getMosaic?.();paint={cells:Array.isArray(stored)&&stored.length===24&&stored.every(n=>Number.isInteger(n)&&n>=0&&n<=6)?[...stored]:Array(24).fill(6),cursor:0,color:0,undo:[]};mode='paint';idleArmed=false;idleTime=0;desktop.visible=true;app.visible=false;feed.visible=false;renderPaint();renderLabel('Mosaic Studio / screen: paint');return 'Mosaic Studio opened. Mouse selects; screen paints; space changes color; teal undoes; gold exits.'};
 const paintNext=()=>{paint.cursor=(paint.cursor+1)%24;renderPaint();return 'Tile '+(paint.cursor+1)+' selected.'};
 const paintColor=()=>{paint.color=(paint.color+1)%paintColors.length;renderPaint();return paintNames[paint.color]+' selected.'};
 const paintApply=()=>{const i=paint.cursor,v=paint.cells[i];if(v===paint.color)return 'Tile already '+paintNames[v]+'.';const next=[...paint.cells];next[i]=paint.color;if(onMosaicChange&&!onMosaicChange(next))return 'Picture not saved. Previous tile kept.';paint.undo.push([i,v]);if(paint.undo.length>48)paint.undo.shift();paint.cells=next;renderPaint();return paint.color===6?'Tile erased.':'Tile painted '+paintNames[paint.color]+'.'};
 const paintUndo=()=>{const last=paint.undo.at(-1);if(!last)return 'Nothing to undo.';const next=[...paint.cells];next[last[0]]=last[1];if(onMosaicChange&&!onMosaicChange(next))return 'Picture not saved. Previous tile kept.';paint.undo.pop();paint.cells=next;paint.cursor=last[0];renderPaint();return 'Last brush stroke undone.'};
 // Tide Stacks: original single-player foundation puzzle. Cards may move only
 // from the top of three reserves onto their matching ascending tide piles.
 const tideSuits=['Sun','Leaf','Wave'],tideColors=['#f3c559','#89dfa0','#5ecce8'];
 const tideSuit=c=>Math.floor(c/3),tideRank=c=>c%3+1;
 const renderTide=()=>{const dc=desktopContext;if(!dc||!tide)return;
  const style=deviceDisplay(displayMode),large=style.id==='large';
  if(style.id!=='standard'){
   dc.fillStyle=style.background;dc.fillRect(0,0,512,360);dc.strokeStyle=style.border;dc.lineWidth=3;dc.strokeRect(4,4,504,352);
   dc.fillStyle=style.text;dc.font='bold '+(large?30:25)+'px sans-serif';dc.fillText('Tide Stacks',15,34);dc.textAlign='right';dc.font='bold '+(large?22:18)+'px sans-serif';dc.fillText(tide.foundation.reduce((a,b)=>a+b,0)+' / 9 placed',497,34);dc.textAlign='left';
   dc.font='bold '+(large?19:16)+'px sans-serif';dc.fillText('Match each tide from 1 to 3.',15,59);dc.font=(large?18:15)+'px sans-serif';dc.fillText('Mouse: next • Screen: place • Teal: undo',15,81);
   for(let i=0;i<3;i++){const x=16+i*163,top=tide.foundation[i];dc.fillStyle='#fff';dc.fillRect(x,94,154,72);dc.strokeStyle='#080c12';dc.lineWidth=2;dc.strokeRect(x+3,97,148,66);
    dc.fillStyle=tideColors[i];dc.fillRect(x+6,100,12,60);dc.textAlign='center';dc.fillStyle='#080c12';dc.font='bold '+(large?22:18)+'px sans-serif';dc.fillText(tideSuits[i]+' tide',x+80,120);dc.font='bold '+(large?27:23)+'px sans-serif';dc.fillText(top+' / 3',x+80,150);dc.textAlign='left'}
   for(let i=0;i<3;i++){const x=16+i*163,stack=tide.reserve[i],card=stack.at(-1),selected=i===tide.cursor,legal=card!==undefined&&tideRank(card)===tide.foundation[tideSuit(card)]+1;dc.fillStyle=style.background;dc.fillRect(x,177,154,131);dc.strokeStyle=style.border;dc.lineWidth=2;dc.strokeRect(x+3,180,148,125);
    if(selected){dc.strokeStyle='#ffd64d';dc.lineWidth=4;dc.strokeRect(x+1,178,152,129);dc.strokeStyle='#fff';dc.lineWidth=2;dc.strokeRect(x+6,183,142,119)}
    dc.textAlign='center';dc.fillStyle=style.text;dc.font='bold '+(large?17:15)+'px sans-serif';dc.fillText((selected?'› ':'')+'Reserve '+(i+1)+' · '+stack.length,x+77,202);
    dc.fillStyle='#fff';dc.fillRect(x+12,211,130,63);dc.fillStyle='#080c12';if(card!==undefined){dc.fillStyle=tideColors[tideSuit(card)];dc.fillRect(x+15,214,10,57);dc.fillStyle='#080c12';dc.font='bold '+(large?27:22)+'px sans-serif';dc.fillText(tideSuits[tideSuit(card)]+' '+tideRank(card),x+81,251)}else{dc.font='bold '+(large?24:20)+'px sans-serif';dc.fillText('Empty',x+77,251)}
    dc.fillStyle=style.text;dc.font='bold '+(large?18:16)+'px sans-serif';dc.fillText(card===undefined?'NO CARDS':legal?'READY':'LOWER FIRST',x+77,295);dc.textAlign='left'}
   dc.fillStyle=style.text;dc.font='bold '+(large?18:16)+'px sans-serif';dc.fillText(tide.won?'All nine stacked!':tide.message||'Choose an exposed card.',15,327,480);dc.font=(large?17:15)+'px sans-serif';dc.fillText('Purple: exit • Teal: undo',15,348);desktopTexture.needsUpdate=true;return;
  }
  dc.fillStyle='#103c52';dc.fillRect(0,0,512,360);dc.fillStyle='#e0fffc';dc.font='bold 23px sans-serif';dc.fillText('Tide Stacks',15,28);dc.textAlign='right';dc.font='bold 16px sans-serif';dc.fillText(tide.foundation.reduce((a,b)=>a+b,0)+' / 9 placed',495,28);dc.textAlign='left';
  dc.fillStyle='#e3f6f4';dc.fillRect(10,42,492,281);dc.fillStyle='#103c52';dc.font='bold 15px sans-serif';dc.fillText('Build each matching tide from 1 to 3.',22,63);dc.font='14px sans-serif';dc.fillText('Mouse: select stack   Screen: place   Teal: undo',22,83);
  for(let i=0;i<3;i++){const x=26+i*161,top=tide.foundation[i];dc.fillStyle=tideColors[i];dc.fillRect(x,98,142,65);dc.strokeStyle='#3f7b86';dc.lineWidth=2;dc.strokeRect(x+1,99,140,63);dc.textAlign='center';dc.fillStyle='#103c52';dc.font='bold 18px sans-serif';dc.fillText(tideSuits[i]+' tide',x+71,123);dc.font='bold 22px sans-serif';dc.fillText(top+' / 3',x+71,149);dc.textAlign='left'}
  for(let i=0;i<3;i++){const x=26+i*161,stack=tide.reserve[i],card=stack.at(-1),legal=card!==undefined&&tideRank(card)===tide.foundation[tideSuit(card)]+1;dc.fillStyle=i===tide.cursor?'#b4dce2':'#d5e9e9';dc.fillRect(x,179,142,127);dc.strokeStyle=i===tide.cursor?'#7952b6':'#85aaaa';dc.lineWidth=i===tide.cursor?4:1;dc.strokeRect(x+2,181,138,123);dc.textAlign='center';dc.fillStyle='#103c52';dc.font='bold 15px sans-serif';dc.fillText('Reserve '+(i+1)+'  ·  '+stack.length,x+71,199);if(card!==undefined){dc.fillStyle=tideColors[tideSuit(card)];dc.fillRect(x+12,208,118,67);dc.fillStyle='#103c52';dc.font='bold 24px sans-serif';dc.fillText(tideSuits[tideSuit(card)]+' '+tideRank(card),x+71,249);dc.font='bold 14px sans-serif';dc.fillText(legal?'Ready to place':'Build lower ranks first',x+71,295)}else{dc.font='bold 17px sans-serif';dc.fillText('Empty',x+71,249)}dc.textAlign='left'}
  dc.fillStyle='#e0fffc';dc.font='bold 16px sans-serif';dc.fillText(tide.won?'All nine cards stacked! Purple: exit.':'Purple: exit  •  '+(tide.message||'Choose an exposed card.'),16,349,480);desktopTexture.needsUpdate=true;
 };
 const startTide=()=>{tide={reserve:[[8,4,0],[5,6,1],[2,7,3]],foundation:[0,0,0],cursor:0,undo:[],won:false,message:''};mode='tide';idleArmed=false;idleTime=0;desktop.visible=true;app.visible=false;feed.visible=false;renderTide();renderLabel('Tide Stacks / screen: place');return 'Tide Stacks opened. Mouse selects; screen places; teal undoes; purple exits.'};
 const tideNext=()=>{if(tide.won)return 'All tides complete. Purple exits; teal undoes.';for(let n=0;n<3;n++){tide.cursor=(tide.cursor+1)%3;if(tide.reserve[tide.cursor].length)break}tide.message='';renderTide();return 'Reserve '+(tide.cursor+1)+' selected.'};
 const tidePlace=()=>{if(tide.won)return 'All tides complete.';const i=tide.cursor,card=tide.reserve[i].at(-1);if(card===undefined)return 'Choose a nonempty reserve.';const suit=tideSuit(card),rank=tideRank(card);if(rank!==tide.foundation[suit]+1){tide.message='Build the lower rank first.';renderTide();return tide.message}tide.reserve[i].pop();tide.foundation[suit]++;tide.undo.push([i,card]);tide.won=tide.foundation.every(n=>n===3);tide.message=tideSuits[suit]+' '+rank+' placed.';renderLabel(tide.won?'Tide Stacks / complete!':'Tide Stacks / screen: place');renderTide();return tide.won?'All nine cards stacked!':tide.message};
 const tideUndo=()=>{const last=tide.undo.pop();if(!last)return 'Nothing to undo.';const [i,card]=last;tide.foundation[tideSuit(card)]--;tide.reserve[i].push(card);tide.cursor=i;tide.won=false;tide.message='Last move undone.';renderLabel('Tide Stacks / screen: place');renderTide();return tide.message};
 const renderDisk=()=>{const dc=desktopContext;if(!dc||!disk)return;
  const style=deviceDisplay(displayMode),large=style.id==='large';
  if(style.id!=='standard'){
   dc.fillStyle=style.background;dc.fillRect(0,0,512,360);dc.strokeStyle=style.border;dc.lineWidth=3;dc.strokeRect(4,4,504,352);
   dc.fillStyle=style.text;dc.font='bold '+(large?30:25)+'px sans-serif';dc.fillText('My Files',15,35);dc.textAlign='right';dc.font='bold '+(large?19:16)+'px sans-serif';dc.fillText('Private disk',495,35);dc.textAlign='left';
   dc.font='bold '+(large?20:16)+'px sans-serif';dc.fillText(disk.files.length+'/3 saved • '+disk.usedBytes+'/'+disk.capacity+' bytes',15,63);
   dc.strokeStyle='#fff';dc.lineWidth=2;dc.strokeRect(15,72,482,11);dc.fillStyle='#fff';dc.fillRect(18,75,Math.max(0,476*disk.usedBytes/disk.capacity),5);
   if(disk.open){
    const f=disk.files[disk.cursor];dc.fillStyle=style.text;dc.font='bold '+(large?25:21)+'px sans-serif';dc.fillText(f.name,15,111,480);dc.font='bold '+(large?18:15)+'px sans-serif';dc.fillText(f.folder+' • '+f.bytes+' bytes • Read-only',15,136,480);
    if(f.name==='Mosaic.pic'){const marks=['SKY','MINT','SUN','ROSE','PLUM','DEEP','—'];for(let i=0;i<24;i++){const x=25+(i%6)*77,y=151+Math.floor(i/6)*44,ink=f.data[i];dc.fillStyle=paintColors[ink];dc.fillRect(x,y,72,40);dc.strokeStyle='#fff';dc.lineWidth=2;dc.strokeRect(x+1,y+1,70,38);dc.fillStyle='#fff';dc.fillRect(x+5,y+10,62,20);dc.fillStyle='#080c12';dc.textAlign='center';dc.font='bold '+(large?15:12)+'px sans-serif';dc.fillText(marks[ink],x+36,y+25);dc.textAlign='left'}}
    else if(f.name==='Aquarium.tank'){dc.fillStyle=style.text;dc.font='bold '+(large?30:24)+'px sans-serif';dc.fillText('Visits: '+f.data.visits,22,183);dc.fillText('Food: '+f.data.food+'/5',22,229);dc.fillText('Water: '+f.data.clarity+'/5',22,275)}
    else{dc.fillStyle=style.text;dc.font='bold '+(large?29:23)+'px sans-serif';dc.fillText(String(f.data),22,190,468)}
   }else if(!disk.files.length){dc.fillStyle=style.text;dc.font='bold '+(large?25:21)+'px sans-serif';dc.fillText('No saved app files yet.',15,136);dc.font=(large?20:16)+'px sans-serif';dc.fillText('Use the other apps to save your data.',15,171,480)}
   else for(const [i,f] of disk.files.entries()){const y=97+i*70,selected=i===disk.cursor;dc.fillStyle=style.background;dc.fillRect(15,y,482,66);dc.strokeStyle=selected?'#ffd64d':'#fff';dc.lineWidth=selected?4:2;dc.strokeRect(17,y+2,478,62);if(selected){dc.strokeStyle='#fff';dc.lineWidth=2;dc.strokeRect(22,y+7,468,52)}dc.fillStyle=style.text;dc.font='bold '+(large?25:20)+'px sans-serif';dc.fillText((selected?'› ':'')+f.name,30,y+29,452);dc.font=(large?19:16)+'px sans-serif';dc.fillText(f.folder+' • '+f.bytes+' bytes'+(selected?' • Selected':''),30,y+53,452)}
   dc.fillStyle=style.text;dc.font='bold '+(large?17:15)+'px sans-serif';dc.fillText(disk.open?'Screen: back • Pink: close':'Mouse: select • Screen: preview • Pink: close',15,348,480);desktopTexture.needsUpdate=true;return;
  }
  dc.fillStyle='#103c52';dc.fillRect(0,0,512,360);dc.fillStyle='#e6fff8';dc.font='bold 23px sans-serif';dc.fillText('My Files / Private disk',15,29);
  dc.fillStyle='#e1f5f2';dc.fillRect(10,42,492,282);dc.fillStyle='#103c52';dc.font='bold 16px sans-serif';dc.fillText(disk.files.length+'/3 saved files • '+disk.usedBytes+'/'+disk.capacity+' payload bytes',22,66);
  dc.fillStyle='#b2d9d7';dc.fillRect(22,78,468,10);dc.fillStyle='#58a99b';dc.fillRect(22,78,468*disk.usedBytes/disk.capacity,10);
  if(disk.open){
   const f=disk.files[disk.cursor];dc.fillStyle='#103c52';dc.font='bold 20px sans-serif';dc.fillText(f.folder+' / '+f.name,22,121);dc.font='15px sans-serif';dc.fillText(f.bytes+' bytes • Read-only preview',22,146);
   if(f.name==='Mosaic.pic'){for(let i=0;i<24;i++){dc.fillStyle=paintColors[f.data[i]];dc.fillRect(158+(i%6)*31,160+Math.floor(i/6)*31,29,29)}}
   else if(f.name==='Aquarium.tank'){dc.font='bold 20px sans-serif';dc.fillText('Visits: '+f.data.visits,22,185);dc.fillText('Food: '+f.data.food+'/5',22,221);dc.fillText('Water: '+f.data.clarity+'/5',22,257)}
   else {dc.font='bold 21px sans-serif';dc.fillText(f.data,22,192)}
  }else if(!disk.files.length){dc.font='bold 20px sans-serif';dc.fillText('No saved app files yet.',22,139);dc.font='15px sans-serif';dc.fillText('Use the other apps to save your own data.',22,170)}
  else {for(const [i,f] of disk.files.entries()){const yy=102+i*67;dc.fillStyle=i===disk.cursor?'#a2ded6':'#cfebea';dc.fillRect(20,yy,472,58);dc.fillStyle='#103c52';dc.font='bold 17px sans-serif';dc.fillText(f.folder+' / '+f.name,30,yy+24);dc.font='15px sans-serif';dc.fillText(f.bytes+' bytes',30,yy+44)}}
  dc.fillStyle='#e0fff8';dc.font='bold 16px sans-serif';dc.fillText(disk.open?'Screen: back • Pink key: close':'Mouse: select • Screen: preview • Pink: close',15,349);desktopTexture.needsUpdate=true;
 };
 const startDisk=()=>{const listing=getDisk?.();if(!listing)return 'Private disk unavailable.';disk={...listing,cursor:0,open:false};mode='disk';idleArmed=false;idleTime=0;desktop.visible=true;app.visible=false;feed.visible=false;renderDisk();renderLabel('My Files / private disk');return 'My Files opened. Mouse selects; screen previews; pink key exits.'};
 const diskNext=()=>{if(!disk.files.length)return 'No saved files yet.';if(disk.open)return 'Screen returns to the file list.';disk.cursor=(disk.cursor+1)%disk.files.length;renderDisk();return disk.files[disk.cursor].name+' selected.'};
 const diskOpen=()=>{if(!disk.files.length)return 'No saved files yet.';disk.open=!disk.open;renderDisk();return disk.open?'Previewing '+disk.files[disk.cursor].name+'.':'Returned to the file list.'};
 const depress=()=>{pressTime=.18;key.position.y=keyY-.012};
 const reset=({preserveNext=false}={})=>{const wasPuzzle=mode==='puzzle'||mode==='reef'||mode==='paint'||mode==='tide'||mode==='disk';if(!preserveNext){nextSaver='ocean';puzzleRound=0;reefRound=0;const initial=savedWallpaper();if(wallpaperIndex!==initial){wallpaperIndex=initial;renderDesktop()}}if(wasPuzzle)renderDesktop();puzzle=null;reef=null;paint=null;tide=null;disk=null;saverKind=null;screen.material=screenBase;mode='desktop';time=0;feedTime=0;pressTime=0;idleTime=0;idleArmed=false;key.position.y=keyY;desktop.visible=true;app.visible=false;feed.visible=false;screen.material.color.setHex(0x113e59);key.material=ceramic;if(powerMat)powerMat.color.setHex(onColor);renderLabel('AquaOS / '+control+': open aquarium')};
 const tankStatus=()=>getAquarium?.()||null;
 const renderTank=()=>{const a=tankStatus();if(!a)return;screen.material.color.setHSL(.52,.36+a.clarity*.085,.21+a.clarity*.037);renderLabel('Food '+a.food+'/5 • Water '+a.clarity+'/5 • Mouse: clean')};
 const pose=()=>{for(let i=0;i<fish.length;i++){const f=fish[i],tank=mode==='aquarium'||mode==='feeding'?tankStatus():null,a=time*(tank?(tank.food===0?.25:.55+tank.food*.085):.9)+i*2.1;if(mode==='feeding'){const u=Math.min(1,feedTime/.85);f.position.set(Math.sin(a)*.19*(1-u)+(.07*(i-1))*u,.84+Math.cos(a)*.09*(1-u)+(.06-i*.018)*u,.194);f.scale.x=1}else{f.position.set(Math.sin(a)*.22,.84+Math.cos(a)*.105,.194);f.scale.x=Math.cos(a)<0?-1:1}}for(const p of feed.children)p.position.y=.99-Math.min(feedTime*.06,.15)};
 reset();
 root.aquaOS={
  id:deviceId,shellVariant:rose?'rosewater':'aqua',get displayMode(){return displayMode},get ribbon(){return lastRibbon},setDisplay(modeId){const next=deviceDisplay(modeId).id;if(next===displayMode)return;displayMode=next;if(mode==='puzzle')renderPuzzle();else if(mode==='reef')renderReef();else if(mode==='paint')renderPaint();else if(mode==='tide')renderTide();else if(mode==='disk')renderDisk();else renderDesktop();renderLabel(lastRibbon)},app,screen,desktop,feed,key,inputBase,keycaps,mouse,powerButton,portalButton,get powered(){return mode!=='off'},bubbleCount,bubblePositions,get bubbleVisible(){return screen.material===bubbleMat},get wallpaper(){return AERO_WALLPAPERS[wallpaperIndex]},get saverKind(){return saverKind},get nextSaver(){return nextSaver},get mode(){return mode},get puzzle(){return puzzle?{cursor:puzzle.cursor,open:[...puzzle.open],matched:[...puzzle.matched],pairs:puzzle.pairs,moves:puzzle.moves}:null},get reef(){return reef?{cursor:reef.cursor,revealed:[...reef.revealed],flags:[...reef.flags],state:reef.state}:null},get paint(){return paint?{cursor:paint.cursor,color:paint.color,cells:[...paint.cells],undo:paint.undo.length}:null},get tide(){return tide?{reserve:tide.reserve.map(a=>[...a]),foundation:[...tide.foundation],cursor:tide.cursor,undo:tide.undo.length,won:tide.won}:null},get aquarium(){const a=tankStatus();return a?{...a}:null},get disk(){return disk?{files:disk.files.map(f=>({...f,data:Array.isArray(f.data)?[...f.data]:typeof f.data==='object'?{...f.data}:f.data})),usedBytes:disk.usedBytes,capacity:disk.capacity,cursor:disk.cursor,open:disk.open}:null},get time(){return time},get idleTime(){return idleTime},get idleArmed(){return idleArmed},
  togglePower(){if(!powerButton)return 'This terminal has no manual power switch.';if(mode==='off'){reset({preserveNext:true});return 'AquaOS powered on.'}reset({preserveNext:true});mode='off';desktop.visible=false;app.visible=false;feed.visible=false;screen.material.color.setHex(0x06141c);powerMat.color.setHex(offColor);renderLabel('Power off / press the switch');return 'AquaOS powered off. Saved files are kept.';},
  toggleDisk(){if(mode==='off')return 'AquaOS is off. Press the power switch.';if(!getDisk)return 'Private disk unavailable.';if(mode==='disk'){reset({preserveNext:true});idleArmed=true;return 'My Files closed.'}if(mode==='screensaver'||mode==='sleep'){reset({preserveNext:true});return 'AquaOS awake. Use pink again for My Files.'}if(mode!=='desktop')return 'Close the active program before opening My Files.';return startDisk()},
  toggleTide(){if(mode==='off')return 'AquaOS is off. Press the power switch.';if(mode==='tide'){reset({preserveNext:true});idleArmed=true;return 'Tide Stacks closed.'}if(mode==='screensaver'||mode==='sleep'){reset({preserveNext:true});return 'AquaOS awake. Use purple again for Tide Stacks.'}if(mode!=='desktop')return 'Close the active program before starting Tide Stacks.';return startTide()},
  togglePaint(){if(mode==='off')return 'AquaOS is off. Press the power switch.';if(mode==='paint'){reset({preserveNext:true});idleArmed=true;return 'Mosaic Studio closed.'}if(mode==='screensaver'||mode==='sleep'){reset({preserveNext:true});return 'AquaOS awake. Use gold again for Mosaic Studio.'}if(mode!=='desktop')return 'Close the active program before starting Mosaic Studio.';return startPaint()},
  toggleReef(){if(mode==='off')return 'AquaOS is off. Press the power switch.';if(mode==='tide')return tideUndo();if(mode==='paint')return paintUndo();if(mode==='reef'){reset({preserveNext:true});idleArmed=true;return 'Reef Survey closed.'}if(mode==='screensaver'||mode==='sleep'){reset({preserveNext:true});return 'AquaOS awake. Use the teal key again for Reef Survey.'}if(mode!=='desktop')return 'Close the active program before starting Reef Survey.';return startReef()},
  togglePuzzle(){if(mode==='off')return 'AquaOS is off. Press the power switch.';if(mode==='paint')return paintColor();if(mode==='reef')return reefMark();if(mode==='puzzle'){reset({preserveNext:true});idleArmed=true;return 'Pearl Pairs closed.'}if(mode==='screensaver'||mode==='sleep'){reset({preserveNext:true});return 'AquaOS awake. Use keyboard again for Pearl Pairs.'}if(mode!=='desktop')return 'Close the aquarium before starting Pearl Pairs.';return startPuzzle()},
  cycleWallpaper(){if(mode==='off')return 'AquaOS is off. Press the power switch.';if(onAquariumCare&&(mode==='aquarium'||mode==='feeding')){if(!onAquariumCare('clean'))return 'Tank not saved. Previous water kept.';renderTank();return 'Water refreshed. Clarity restored to 5/5.'}if(mode==='disk')return diskNext();if(mode==='tide')return tideNext();if(mode==='paint')return paintNext();if(mode==='reef')return reefNext();if(mode==='puzzle')return puzzleNext();if(mode==='screensaver'||mode==='sleep'){reset({preserveNext:true});return 'AquaOS awake. Use the mouse again to change wallpaper.'}if(mode!=='desktop')return 'Close the aquarium before changing wallpaper.';const next=(wallpaperIndex+1)%AERO_WALLPAPERS.length;if(onWallpaperChange&&!onWallpaperChange(next))return 'Wallpaper not saved. Previous theme kept.';wallpaperIndex=next;time=0;idleTime=0;idleArmed=true;renderDesktop();renderLabel(AERO_WALLPAPERS[wallpaperIndex]+' / '+control+': aquarium');return 'Wallpaper: '+AERO_WALLPAPERS[wallpaperIndex]+'.';},
  activate(){if(mode==='off')return 'AquaOS is off. Press the power switch.';depress();if(mode==='disk')return diskOpen();if(mode==='tide')return tidePlace();if(mode==='paint')return paintApply();if(mode==='reef')return reefReveal();if(mode==='puzzle')return puzzleFlip();if(mode==='screensaver'||mode==='sleep'){reset({preserveNext:true});depress();return 'AquaOS awake.'}if(mode==='desktop'){if(onAquariumCare&&!onAquariumCare('visit'))return 'Tank not saved. Previous state kept.';mode='aquarium';desktop.visible=false;app.visible=true;screen.material.color.setHex(0x17617c);if(onAquariumCare)renderTank();else renderLabel('Aquarium / '+control+': feed');pose();return onAquariumCare?'Private aquarium opened. Screen feeds; mouse cleans.':'Aquarium simulation opened.'}
   if(mode==='aquarium'){const before=tankStatus();if(onAquariumCare&&!onAquariumCare('feed'))return 'Tank not saved. Previous food kept.';mode='feeding';feedTime=0;feed.visible=!onAquariumCare||before?.food<5;key.material=metal;if(onAquariumCare)renderTank();else renderLabel('Feeding / '+control+': close');pose();return onAquariumCare&&before?.food===5?'Fish are already full. Screen closes; mouse cleans.':'Virtual fish fed. '+control+' closes the aquarium.'}
   reset({preserveNext:true});idleArmed=true;depress();return 'AquaOS closed.'},
  tick(dt,{visible=true,reducedMotion=false}={}){if(!visible){if(mode!=='desktop'||pressTime>0||idleArmed||nextSaver!=='ocean'||wallpaperIndex!==savedWallpaper())reset();return}if(!Number.isFinite(dt)||dt<=0)return;
   if(reducedMotion){pressTime=0;key.position.y=keyY;return}
   if(pressTime>0){pressTime=Math.max(0,pressTime-dt);key.position.y=keyY-.012*(pressTime/.18)}
   const step=Math.min(dt,.25);
   if(mode==='desktop'||mode==='screensaver'){
    if(!idleArmed)return;
    idleTime+=step;
    if(idleTime>=AERO_KIOSK_SLEEP_DELAY){
     mode='sleep';app.visible=false;screen.material=screenBase;desktop.visible=false;feed.visible=false;screen.material.color.setHex(0x071a24);
     renderLabel('Power saving / '+control+': wake');return;
    }
    if(mode==='desktop'&&idleTime>=AERO_KIOSK_SAVER_DELAY){
     mode='screensaver';time=0;desktop.visible=false;feed.visible=false;saverKind=nextSaver;nextSaver=saverKind==='ocean'?'bubble':'ocean';
     app.visible=saverKind==='ocean';screen.material=saverKind==='bubble'?bubbleMat:screenBase;
     if(saverKind==='ocean'){screen.material.color.setHex(0x146176);renderLabel('Ocean drift / '+control+': wake');pose()}
     else{renderLabel('Bubble drift / '+control+': wake');bubblePose(0)}
    }
    if(mode==='screensaver'){time+=step*.55;if(saverKind==='bubble')bubblePose(time);else pose();}
    return;
   }
   if(mode==='off'||mode==='sleep'||mode==='puzzle'||mode==='reef'||mode==='paint'||mode==='tide'||mode==='disk')return;
   time+=step;if(mode==='feeding')feedTime+=Math.min(dt,.25);pose();if(feedTime>2.5)feed.visible=false;
  },reset
 };
 return root;
}
