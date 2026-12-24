// Personal lessons never use the shared clock, the NPC roster or another player's pass.
export const firstStops=['farm','stamp','elephants']
export function restoreWelcome(saved){
 const v=saved?.welcome
 return {
  oriented:!!saved&&(!!saved.admission||saved.admission===undefined||v?.oriented===true),
  first:firstStops.includes(v?.first)?v.first:null,
  hints:v?.hints!==false
 }
}
export function firstWalk(pets,plate,completed){
 return [
  {stop:'farm',label:'Greet a farm resident',done:pets>0,tip:'Approach slowly. Press E and choose a gentle pet. You don’t need feed.'},
  {stop:'farm',label:'Make a farm portrait',done:!!plate,tip:'Raise the camera with K. Center a resident, zoom with + or − and press Space. Aim for 45 points. Tab sharing is optional.'},
  {stop:'stamp',label:'Collect a Wildlands stamp',done:Object.keys(completed).some(k=>k.startsWith('stamp-0-')&&completed[k]),tip:'Look for a small wooden stamp stand. Press E beside it to collect the stamp.'}
 ]
}
// A close-up of the entry district. Projection follows the actual coordinates of the stops.
export function drawWelcome(canvas,stops,selected){
 const q=canvas.getContext('2d'),w=canvas.width=920,h=canvas.height=460
 const extent=Math.max(54,...stops.map(o=>o.z+9)),span=Math.max(46,...stops.map(o=>Math.abs(o.x)+12))
 const X=x=>w*.5-x*410/span,Y=z=>h-54-(z+8)*365/(extent+8)
 q.fillStyle='#e9dfbf';q.fillRect(0,0,w,h)
 q.fillStyle='#c3ceae';q.fillRect(0,0,w,Y(0))
 q.strokeStyle='#f9f1da';q.lineWidth=28;q.lineCap='round'
 const line=(x1,z1,x2,z2)=>{q.beginPath();q.moveTo(X(x1),Y(z1));q.lineTo(X(x2),Y(z2));q.stroke()}
 line(0,-8,0,extent)
 for(const s of stops)line(0,s.z,s.x,s.z)
 q.fillStyle='#476d50'
 for(let j=0;j<47;j++){
  const x=j%2?26+14*Math.cos(j*3.41):-27+12*Math.sin(j*3.42),z=5+(j*31%Math.floor(extent-9))
  if(stops.some(s=>Math.hypot(s.x-x,(s.z-z)*.6)<14)||x<0&&z<50)continue
  q.beginPath();q.arc(X(x),Y(z),6+j%8,0,Math.PI*2);q.fill()
 }
 q.strokeStyle='#9c7946';q.lineWidth=6;line(-6,-2,6,-2)
 q.fillStyle='#b79965';q.fillRect(X(-37),Y(42.5),X(-13)-X(-37),Y(23.5)-Y(42.5))
 q.fillStyle='#35544a';q.font='bold 19px system-ui';q.fillText('N  ↑',26,35)
 q.textAlign='center';q.fillText('WELCOME CENTER',X(0),h-12)
 q.fillStyle='#1d537e';q.beginPath();q.arc(X(3.5),Y(-7.3),10,0,Math.PI*2);q.fill()
 const pins=[]
 for(const [i,s] of stops.entries()){
  const x=X(s.x),y=Y(s.z)
  q.fillStyle=selected===s.key?'#953f25':'#183e35';q.beginPath();q.arc(x,y,24,0,Math.PI*2);q.fill()
  q.fillStyle='#fff5d5';q.font='bold 25px system-ui';q.fillText(String(i+1),x,y+9)
  q.font='bold 24px Georgia';q.fillStyle='#183e35'
  const labelX=Math.max(124,Math.min(w-124,x+(s.key==='stamp'?-57:s.key==='elephants'?45:0)))
  q.fillText(s.title,labelX,y-34)
  pins.push({x,y,labelX,key:s.key})
 }
 return pins
}

// The crosshair's target-specific E prompt wins when a physical interaction is
// reachable. Preserve the directional admission hint if another target is aimed at.
export function welcomeEntryHint(targetKind){
 if(targetKind==='admission')return '';
 if(targetKind)return 'Welcome Center   ·   Walk toward Clara’s window';
 return 'Welcome Center   ·   WASD to walk   ·   E at Clara’s window';
}
