// Pure visual envelope driven by an actually scheduled audible jukebox note.
// No soundtrack data or synthesis: the existing audio scheduler owns playback.
export function musicIconFrame(event,{now,zone,track,enabled=true,reducedMotion=false}={}){
 if(!event||!enabled||!Number.isFinite(now)||event.zone!==zone||event.track!==track||!Number.isFinite(event.at)||now<event.at||now-event.at>630||!(event.gain>0))return {visible:false,opacity:0,lift:0,scale:1};
 const p=(now-event.at)/630;
 return {visible:true,opacity:reducedMotion?.85:Math.min(.94,.58+.36*Math.sin(Math.PI*p)),lift:reducedMotion?0:.18*p,scale:reducedMotion?1:1+.10*Math.sin(Math.PI*p)};
}
export function createMusicIcons(THREE,canvas){
 const ctx=canvas.getContext('2d');canvas.width=256;canvas.height=160;ctx.clearRect(0,0,256,160);
 // A paired, original aqua/glass note silhouette with a warm reflective edge.
 const g=ctx.createLinearGradient(30,20,220,140);g.addColorStop(0,'#efffee');g.addColorStop(.42,'#b9fff3');g.addColorStop(1,'#48b2d7');
 ctx.fillStyle=g;ctx.strokeStyle='#216e89';ctx.lineWidth=5;ctx.lineJoin='round';
 function note(x,y,h){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-h);ctx.quadraticCurveTo(x+18,y-h+2,x+34,y-h+22);ctx.lineTo(x+31,y-h+30);ctx.quadraticCurveTo(x+15,y-h+17,x+7,y-h+18);ctx.lineTo(x+7,y+1);ctx.ellipse(x-9,y+5,20,12,-.34,0,Math.PI*2);ctx.fill();ctx.stroke()}
 note(83,116,83);note(173,89,61);ctx.fillStyle='#ffffdc';for(const [x,y] of [[26,44],[129,24],[227,82]]){ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x,y-9);ctx.lineTo(x+6,y);ctx.lineTo(x,y+9);ctx.closePath();ctx.fill()}
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:true,depthWrite:false,opacity:0}));sprite.name='Aero listening-note display';sprite.visible=false;return sprite;
}
