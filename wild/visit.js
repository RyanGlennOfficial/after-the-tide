import {T,V,PI,sin,cos,clamp} from './core.js'
import {landscape} from './land.js'
import {park,sites,animalSources} from './park.js'
const $=s=>document.getElementById(s),scene=new T.Scene(),camera=new T.PerspectiveCamera(56,innerWidth/innerHeight,.055,350)
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true})
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
resize();window.addEventListener('resize',resize);$('view').append(renderer.domElement)
const land=await landscape(scene,renderer)
import {circuit,lanterns} from './lanterns.js'
import {visitor} from './wildlife.js'
import {calendar,advance,rest,clear,award} from './simulation.js'
import {feeds} from './feeds.js'
import {score,chime,enable} from './music.js'
import * as net from './pair.js'
const world=park(scene,land),me=visitor(scene),friend=visitor(scene,0xd47d69,0xd39961,false)
const secondBoat=world.swan.clone();scene.add(secondBoat);secondBoat.visible=false
const beacons=lanterns(scene)
let lastKey=0,lap=-1,lapStart=0,dev=false,rate=1,buffer='',watch=-1
const canvas=renderer.domElement,panel=$('panel'),body=$('body'),keys=new Set(),classic=new URL('../classic-3.16/',import.meta.url)
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const previous=read('after-the-tide-life-v1'),legacy=previous?.data??previous,returning=!!(legacy&&(legacy.admission||legacy.admission===undefined&&legacy.bag))
let slot='ratlaw-willow-1',s,active=false,t=0,yaw=0,pitch=0,x=0,z=49,high=true,volume=.6,view=0,mode='',lens=false,zoom=1
let gait=0,jump=0,vy=0,moving=0,angle=0,feed=0,browse=0,song=0,songEnd=0,route='',lastSave=0,elapsed=0
let remote=null,lastMessage=0,timeout,cleanup,aim=PI,elevation=-.48,scopeYaw=PI,scopeTilt=-.48
const dist=o=>Math.hypot(x-o.x,z-o.z),site=id=>sites.find(o=>o.id===id)
const shared=()=>net.connected&&!net.hosting
function restore(){
 s={ok:slot==='ratlaw-willow-1'&&returning,coins:0,stamps:[],time:480,album:[],talk:[],...(read(slot)||{})}
 if(!Number.isFinite(s.time)||!Array.isArray(s.stamps)||!Array.isArray(s.album)||!Array.isArray(s.talk))throw Error('Invalid visit save')
 high=s.high??!matchMedia('(pointer:coarse)').matches;volume=s.volume??.6
 land.quality(high);resize()
}
restore()
function save(){
 if(dev)return true
 try{localStorage.setItem(slot,JSON.stringify({...s,high,volume}));return true}
 catch{toast('Storage unavailable. Download photos before leaving.');return false}
}
function toast(text){$('notice').textContent=text;clearTimeout(timeout);timeout=setTimeout(()=>$('notice').textContent='',4150)}
function stamp(id,n=0){
 if(award(s,id,n)){save();chime();toast(id+(n?'   +'+n+' tokens':''));return true}
}
function close(){drag=null;cleanup?.();cleanup=null;panel.close();body.replaceChildren();keys.clear();canvas.focus()}
function open(label,title,wide=false){
 cleanup?.();cleanup=null;keys.clear();document.exitPointerLock?.()
 $('section').textContent=label;$('headline').textContent=title;body.replaceChildren();panel.classList.toggle('wide',wide)
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;$('close').focus()
}
function el(tag,str){let a=document.createElement(tag);a.textContent=str;body.append(a);return a}
function p(str){return el('p',str)}
function button(str,fn,half=false){const a=el('button',str);a.onclick=fn;if(half)a.className='half';return a}
function link(str,url){const a=el('a',str);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
$('close').onclick=close;panel.oncancel=e=>{e.preventDefault();close()}
function settings(){
 open('Willow Lake   /   4.0','Visitor settings')
 p('WASD to walk, Shift to run, Space to jump. Drag to look, use arrow keys, or click the park to capture the mouse. Escape releases it.')
 p('E interacts. V changes view. M opens the map. J opens the journal. K raises the camera. H hides the display.')
 button(high?'Graphics  ·  Cinematic reflections & shadows':'Graphics  ·  Performance',()=>{high=!high;land.quality(high);resize();save();settings()})
 p('Music and effects')
 const v=el('input','');v.type='range';v.min=0;v.max=100;v.value=volume*100;v.ariaLabel='Volume';v.oninput=()=>{enable();volume=v.value/100;save()}
 if(active){
  button('Resume visit',close)
  button('Return to the entrance',()=>{leaveRide();x=0;z=49;yaw=pitch=0;close()})
  button('Save & leave park',depart)
 }
 link('Classic 3.16  ·  Original park and saves ↗',classic)
}
function depart(){
 save();close();net.quit();songEnd=feed=browse=jump=vy=t=0;active=false;dev=false;watch=-1;rate=1;leaveRide();cameraMode(false);$('opening').hidden=false;$('hud').hidden=true;$('hud').className=''
 slot='ratlaw-willow-1';restore();$('enter').textContent=s.ok?'Return to Ratlaw':'Enter the park'
}
function start(){
 buffer='';watch=-1
 enable();close();active=true;x=0;z=49;yaw=pitch=0;view=0
 $('opening').hidden=true;$('hud').hidden=false
 route=s.ok?next():'welcome';toast('Walk forward  •  W or ▲     /     Drag to look')
}
function together(){
 if(dev){toast('Leave the test session before pairing.');return}
 if(!net.connected)remote=null
 open('Private visit  /  Two players','Visit together')
 if(net.connected){p('You are sharing the park clock and animal visits. Each visitor keeps their own photographs and rewards.');button('Disconnect',()=>{net.quit();close()});return}
 p('Leave blank to host, or enter a friend’s eight-character code. Share it privately. The host sets the clock. Both visitors check in separately.')
 const input=el('input','');input.placeholder='Room code';input.maxLength=8;input.ariaLabel='Room code'
 const info=el('strong','');info.style.userSelect='text'
 async function join(local){
  let code=input.value.trim().toLowerCase()
  if(code&&!/^[a-f0-9]{8}$/.test(code)){info.textContent='Check the room code.';return}
  if(active&&local&&code){info.textContent='Join a local visit from the title screen.';return}
  enable();info.textContent='Opening room…'
  try{await net.pair(local,code,(msg,ready)=>{
   info.textContent=msg
   if(ready){
    cleanup=null
    if(local&&code){slot='ratlaw-willow-second';restore()}
    if(!active)start();else close()
   }
   if(active)toast(msg)
  },receive)}catch{info.textContent='Unable to connect. Try local play or a different network.'}
 }
 button('Online  ·  Host or join',()=>join(false));button('Same browser  ·  Two tabs',()=>join(true))
 p('Online play uses PeerJS signaling and a direct connection that can reveal network addresses to your partner. Only connect with someone you trust.')
 cleanup=()=>{if(!net.connected)net.quit()}
}
function receive(o){
 if(![o.x,o.y,o.z,o.a,o.t,o.time,o.browse,o.song,o.end].every(Number.isFinite)||Math.abs(o.x)>55||Math.abs(o.z)>52||o.time<0||o.time>1e8||o.t<0||o.t>1e8)return
 remote=o
 if(shared()){t=o.t;s.time=o.time;browse=clamp(o.browse,0,t+26);song=[1,2,3].includes(o.song)?o.song:0;songEnd=clamp(o.end,0,t+95)}
 else if(o.ask)browse=t+22
}
let ask=false
function sync(){
 secondBoat.visible=false
 friend.root.visible=!!(net.connected&&remote&&active)
 if(friend.root.visible){
  const q=remote
  if(q.boat){secondBoat.visible=true;secondBoat.position.set(q.x,-.38,q.z);secondBoat.rotation.y=q.a+PI}
  friend.root.position.set(q.x,clamp(q.y,0,23),q.z);friend.root.rotation.y=q.a+PI
  friend.update(t,t*7,q.move?1:0,false,!!q.sit)
 }
 if(net.connected&&elapsed-lastMessage>.08){
  lastMessage=elapsed
  net.send({x,y:me.root.position.y,z,a:yaw,t,time:s.time,browse,song,end:songEnd,ask,move:moving,sit:!!mode,boat:mode==='dock'});ask=false
 }
}
function map(check=false){
 open('Field guide   /   North ↑',check?'Find your first stop':'Willow Lake',true)
 const c=el('canvas','');c.width=920;c.height=540;c.style.aspectRatio='920/540'
 const g=c.getContext('2d'),X=x=>460+x*9,Y=z=>210+z*6
 g.fillStyle='#dcd6af';g.fillRect(0,0,920,540)
 function oval(x,z,w,d,color,stroke=0){
  g.beginPath();g.ellipse(X(x),Y(z),w*9,d*6,0,0,2*PI)
  if(stroke){g.strokeStyle=color;g.lineWidth=stroke;g.stroke()}else{g.fillStyle=color;g.fill()}
 }
 oval(0,0,32,24,'#fff2cf',23);oval(0,0,26,18,'#447878')
 g.fillStyle='#fff2cf';g.fillRect(449,Y(15),22,215)
 g.font='italic 25px Georgia';g.textAlign='center';g.fillText('Willow Lake',460,215)
 g.font='bold 17px system-ui'
 for(const o of sites){
  oval(o.x,o.z,.82,1.2,'#694336')
  g.textAlign=o.x< -30?'left':o.x>30?'right':'center'
  g.fillStyle='#122d29';g.fillText(o.name,X(o.x),Y(o.z)-14)
 }
 oval(x,z,1.27,1.9,'#fff');oval(x,z,.93,1.38,'#c83321')
 if(remote&&net.connected)oval(remote.x,remote.z,1,1.5,'#1d52ca')
 p(check?'You’re at the red dot. Walk around the right end of Clara’s desk and turn left beyond the gate. Press E at the giraffe rail.':'Red marks your position. Pick a stop to show its bearing. Follow the shore around the water.')
 const choose=o=>{if(check){s.ok=true;save();chime()}route=o.id;close();toast(check?'Welcome to Ratlaw  ·  The gate is open':'Tracking '+o.name)}
 if(check)button('Mark Giraffe terrace & finish check-in',()=>choose(site('browse')))
 else if(s.ok){
  c.onclick=e=>{const r=c.getBoundingClientRect(),d=o=>Math.hypot(X(o.x)-920*(e.clientX-r.left)/r.width,Y(o.z)-540*(e.clientY-r.top)/r.height);choose([...sites].sort((a,b)=>d(a)-d(b))[0])}
  sites.forEach(o=>button(o.name,()=>choose(o),true))
 }
}
const labels=['Wildlands','Great Aviary','World Ocean','Hidden Kingdom','Celestial Observatory']
function directory(k){
 open('Camera room  /  Source archive',labels[k]||'Choose a collection',true)
 if(k===undefined)labels.forEach((name,i)=>button(name+'  ·  '+feeds[i].length,()=>directory(i)))
 else{button('All collections',()=>directory());feeds[k].forEach((a,i)=>button(a.name,()=>source(k,i),true))}
}
function source(k,i){
 const a=feeds[k][i]
 open(labels[k]+'   /   '+a.place,a.name,true)
 p(a.org+'  ·  '+a.fact)
 if(a.id&&/^[\w-]{11}$/.test(a.id)){
  p('External camera. Availability, delays and replays depend on the broadcaster. If the player fails, try the source directly.')
  button('Load YouTube player',function(){
   this.remove();let f=el('iframe','');f.title=a.name;f.allowFullscreen=true;f.src='https://www.youtube-nocookie.com/embed/'+a.id;body.prepend(f)
  })
  link('Watch on YouTube ↗','https://youtu.be/'+a.id)
 }
 if(a.url?.startsWith('https://'))link('Visit original source ↗',a.url)
 button('Back to '+labels[k],()=>directory(k))
}
function journal(){
 const d=calendar(s.time)
 open('Week '+d.week+'  /  '+d.label+'  /  '+d.exact,'Field journal',true)
 el('strong',s.coins+' tokens   ·   '+s.stamps.length+' discoveries   ·   '+s.talk.length+' introductions')
 p(s.stamps.join('   •   ')||'Meet Clara and try your first wildlife assignment.')
 p('Clara’s field assignment  ·  Bring back portraits of a giraffe and a zebra. Center a head or shoulder in your lens from the west rail. Each species pays once.')
 if(s.stamps.includes('Field naturalist'))p('Clara’s note  ·  Sometimes the pier catches a signal after sunset.')
 button('Track next stop',()=>{route=next();close()},true);button('Camera room  ·  77 sources',()=>directory(),true)
 button('Visit together',together,true);button('Park map',()=>map(),true)
 p('Juniper Stage   /   Saturday 8 pm jazz   •   Sunday 10 am gospel brunch. Sleep at Lantern Inn to advance the clock.')
 if(s.best)p('Willow lantern regatta   /   Best solo time '+s.best+' seconds')
 p('Latest six photographs  ·  Select a picture to save a copy.')
 for(let a of s.album){if(!a.url?.startsWith('data:image/jpeg;base64,'))continue
 const l=el('a',a.title);l.href=a.url;l.download='Ratlaw-'+a.title+'.jpg';const im=document.createElement('img');im.src=a.url;im.alt=a.title;im.style.aspectRatio='auto';l.prepend(im)}
}
function next(){
 if(!s.ok)return 'welcome'
 for(const [stamp,id] of [['Giraffe','browse'],['Zebra','hide'],['Field naturalist','welcome'],['Copper willow','press'],['Under sail','dock'],['Above the lake','wheel'],['Front row','stage'],['Stargazer','dome']])if(!s.stamps.includes(stamp))return id
 return ''
}
function press(){
 open('Willow mint','Strike a souvenir')
 p('Press when the needle crosses the gold band in the center. Your first good impression earns a copper willow.')
 const bar=el('div',''),pin=document.createElement('div')
 bar.style.cssText='height:24px;background:linear-gradient(90deg,#425854 39%,#f4b54e 39% 61%,#425854 61%);overflow:hidden'
 pin.style.cssText='height:100%;width:5px;background:white;position:relative';bar.append(pin)
 let q=0,clock=setInterval(()=>{q=50+48*Math.sin(performance.now()*.003);pin.style.left=q+'%'},17)
 cleanup=()=>clearInterval(clock)
 const msg=p('');button('Strike',()=>{if(Math.abs(q-50)<=11){close();if(!stamp('Copper willow',2))toast('A clean strike. Your coin is already in the journal.');route=next()}else msg.textContent='Off center. Try again.'}).focus()
}
function interact(){
 if(watch>=0){watch=-1;return}
 if(lens){photo();return}
 if(mode){leaveRide();return}
 const o=near()
 if(!o)return
 switch(o.id){
 case 'welcome':
  open('Welcome Center  /  Clara',s.ok?'Welcome back':'Your first visit')
  if(!s.ok){p('“I’m Clara. Let’s get you oriented. Walk with WASD and drag to look. E lets you talk to people and use things. Open your map to mark our first habitat.”');button('Check in & open map',()=>map(true))}
  else if(['Giraffe','Zebra'].every(a=>s.stamps.includes(a))&&!s.stamps.includes('Field naturalist')){
   p('“Look at those two coats. Even the zebras have stripes as individual as fingerprints. You’ve earned your field badge. If you like a mystery, visit the end of the pier after dark.”')
   button('Collect badge & 10 tokens',()=>{close();stamp('Field naturalist',10);route=next()})
  }else{p('“The west bank is best for portraits. Get a giraffe and a zebra in your field journal, then come find me.”');button('Track field assignment',()=>{route=next();close()})}
  button('Browse the camera room',()=>directory());break
 case 'exit':open('South entrance','End your visit?');p('Your journal, check-in and park clock stay on this device.');button('Save & return to title',depart);break
 case 'board':open('Park bulletin   /   4.0 preview','A new shoreline');p('This first rebuilt loop opens the west wildlife rail, Willow Pier, Lantern Inn, Juniper Stage, Skywheel and Meridian telescope. The original park and its saves remain in Classic.');link('Classic 3.16 ↗',classic);link('Development plan ↗','https://github.com/RyanGlennOfficial/after-the-tide/blob/main/REBUILD.md');break
 case 'press':
  if(!s.stamps.includes('Copper willow'))press()
  else{
   open('Willow mint','Souvenir counter')
   p('Balance   ·   '+s.coins+' tokens')
   button('Try the press again',press)
   if(!s.stamps.includes('Brass field lens'))button('Brass field lens  ·  8 tokens  ·  6× zoom',()=>{
    if(s.coins<8){p('Bring Clara both wildlife portraits to earn more tokens.');return}
    s.coins-=8;stamp('Brass field lens');close()
   })
   else p('The brass field lens is fitted to your camera.')
  }break
 case 'browse':case 'hide':{
  const b=o.id==='browse'
  open('Wildlands   /   '+(b?'03':'09'),o.name)
  p(b?'“Acacia knows this feeding rail. Offer a branch and watch her lower her neck. Step back a few paces for a portrait.”':'“Reed and Ash graze in short bursts. Wait for a head to lift, then raise your camera.”')
  if(b)button('Offer acacia leaves',()=>{if(shared())ask=true;else browse=t+22;close();yaw=PI/2;pitch=.34;stamp('First feeding');toast('Step back with S. Press K to frame Acacia.')})
  button('Raise camera',()=>{close();yaw=PI/2;pitch=b?.29:.025;cameraMode(true)})
  button('Open '+animalSources[b?0:1][2]+' camera',()=>source(0,b?2:8));break
 }
 case 'inn':
  open('Lantern Inn   /   '+calendar(s.time).exact,'Choose a wake-up')
  if(net.connected){p('Rest is solo only in this preview. Both visitors must disconnect before changing days.');break}
  for(const [name,target] of [['Next morning · 8 am',rest(s.time,8)],['Next evening · 8 pm',rest(s.time,20)],['Saturday jazz · 8 pm',rest(s.time,20)],['Sunday brunch · 10 am',rest(s.time,10)]]){
   let wake=target
   if(name[0]==='S')while(calendar(wake).day%7!==(name.startsWith('Sat')?5:6))wake+=1440
   button(name+'   /   Week '+calendar(wake).week,()=>{s.time=wake;songEnd=0;save();close();toast(calendar(wake).label+'   ·   Rested')})
  }break
 case 'stage':
  open('Juniper Stage   /   Solo piano','The lakeside sessions')
  p('Saturday at 8 pm  ·  Jazz set\nSunday at 10 am  ·  Gospel brunch. Hear an original instrumental arrangement on demand.')
  if(shared())p('Your host can start the encore.')
  else ['Willow song','Midnight changes','Sunday morning'].forEach((a,i)=>button(a,()=>{song=i+1;songEnd=t+92;close();yaw=-.62;stamp('Front row');route=next()}))
  if(calendar(s.time).show)button('Stay for the set',()=>{close();stamp('Front row')});break
 case 'dome':
  open('Meridian  /  Nine cameras','Choose a sky')
  feeds[4].forEach((a,i)=>button(a.name,()=>{
   close();aim=PI+i*.51;elevation=-.22-i*.098;yaw=Math.atan2(x,z+27.6);pitch=.18
   stamp('Stargazer');route=next();toast('Aligning the telescope…')
   setTimeout(()=>{if(active&&!panel.open&&dist(o)<4)source(4,i)},1550)
  }));break
 case 'dock':
  open('Willow Pier','Swan boats')
  p('Steer with A and D, pedal with W and S. Press E to return to the pier.')
  button('Lantern regatta  ·  Six gates',()=>{
   close();mode='dock';x=0;z=12.48;yaw=.975;pitch=0;lap=0;lapStart=t;toast('Steer through each glowing ring. A and D to turn.')
  })
  button('Cast off',()=>{close();mode='dock';x=0;z=12.48;yaw=pitch=0;stamp('Under sail');route=next()})
  if(calendar(s.time).minute>=1140||calendar(s.time).minute<330)button('Listen beneath the boards',()=>{close();stamp('Nightglass · Signal 01');toast('Three knocks. A pause. Three more. A strip of silver film drifts past.')})
  break
 case 'wheel':mode='wheel';yaw=PI/2;pitch=-.37;angle=0;break
 case 'bench':mode='bench';yaw=.62;pitch=0;x=16;z=20;stamp('A moment together');break
 case 'guest':
  open('On the trail',o.name)
  p(['“Try the press just west of the pier. Catch the needle on the way back.”','“The best seat on the wheel faces the mountains.”','“I stayed until the last piano note faded.”','“Is the telescope looking at the past? In a way, I suppose it is.”','“Clara’s after a matched pair of portraits.”','“If you want the water to yourself, come before dawn.”','“I keep finding silver scraps down at the pier.”'][o.i])
  if(!s.talk.includes(o.name)){s.talk.push(o.name);save()}button('Say goodbye',close)
 }
}
function leaveRide(){
 lap=-1
 if(mode==='wheel'){x=36;z=0}
 if(mode==='bench'){x=15;z=18.95}
 if(mode==='dock'){x=0;z=15}
 mode='';pitch=0
}
function near(){
 if(mode)return site(mode)
 const o=sites.find(a=>dist(a)<(a.id==='welcome'?3.5:2.65))
 if(o)return o
 const i=world.guests.findIndex(a=>dist(a.root.position)<2)
 if(i>=0)return {id:'guest',name:world.guests[i].name,i,action:'Talk to '+world.guests[i].name}
}
function cameraMode(on){
 lens=on;zoom=1;$('hud').classList.remove('hide');$('hud').classList.toggle('focus',on);$('cameraHUD').hidden=!on
}
function subject(){
 if(watch>=0||!s.ok||x> -26||Math.abs(z)>14)return
 let best=.41,result
 for(const a of world.herd){
  let root=a.root.position
  if(dist(root)>17)continue
  for(const pos of [a.head.getWorldPosition(V()),root.clone().add(V(0,a.zebra?1.13:2.3,0))]){
   let v=pos.project(camera),r=Math.hypot(v.x,v.y)
   if(v.z<1&&v.z>0&&r<best){best=r;result=a.zebra?'Zebra':'Giraffe'}
  }
 }
 return result
}
function photo(){
 render();const who=subject()
 const c=document.createElement('canvas');c.width=840;c.height=Math.min(1250,Math.round(840/camera.aspect));c.getContext('2d').drawImage(canvas,0,0,c.width,c.height)
 const d=calendar(s.time),title=(who||'Willow Lake')+' · Week '+d.week+' · '+d.label
 s.album.unshift({url:c.toDataURL('image/jpeg',.86),title});s.album.length=Math.min(6,s.album.length)
 if(!who||!stamp(who,3))toast((who||'Landscape')+' saved to journal')
 save();route=next()
}
function hud(){
 const d=calendar(s.time),o=near(),target=site(route)
 $('date').textContent=d.label+(net.connected?'   •   Duo':'')
 $('place').textContent=o?.name||(z>31?'South entrance':x< -25?'The Wildlands':'Willow Lake')
 $('use').hidden=!o;$('use').textContent='E   ·   '+(mode?({bench:'Stand up',dock:'Return to pier',wheel:'End ride'})[mode]:o?.action||'')
 $('goal').textContent=mode?'':!s.ok?'Walk to Clara’s desk and press E to check in.':target?({browse:'Photograph a giraffe',hide:'Photograph a zebra',welcome:'Show Clara your portraits'})[route]||'Explore '+target.name:''
 let delta=target?Math.atan2(x-target.x,z-target.z)-yaw:0
 if(lap>=0){
  const [u,v]=circuit[lap];delta=Math.atan2(x-u,z-v)-yaw
  $('goal').textContent='Lantern '+(lap+1)+' of 6   /   '+(t-lapStart).toFixed(1)+' s'
  $('compass').textContent=['↑','↖','←','↙','↓','↘','→','↗'][(Math.round(delta*4/PI)%8+8)%8]+'   '+Math.ceil(Math.hypot(x-u,z-v))+' m'
  return
 }
 $('compass').textContent=mode||!target?'':['↑','↖','←','↙','↓','↘','→','↗'][(Math.round(delta*4/PI)%8+8)%8]+'   '+target.name+'   ·   '+Math.ceil(dist(target))+' m'
 if(lens)$('meter').textContent=zoom.toFixed(1)+'×   /   '+(subject()||'Landscape')
}
const key=k=>keys.has(k)?1:0
function step(dt){
 const forward=key('w')-key('s'),side=key('d')-key('a')
 yaw+=(key('arrowleft')-key('arrowright')-(mode==='dock'?side:0))*dt*1.8/zoom
 pitch=clamp(pitch+(key('arrowup')-key('arrowdown'))*dt*1.2/zoom,-1.25,1.32)
 moving=0
 if(mode==='wheel'){angle+=dt*.18;if(angle>=Math.PI*2){leaveRide();stamp('Above the lake');route=next()}}
 else if(mode==='dock'){
  x-=sin(yaw)*forward*dt*4;z-=cos(yaw)*forward*dt*4
  const r=Math.max(1,Math.hypot(x/23,z/14));x/=r;z/=r
  if(lap>=0){
   const [u,v]=circuit[lap]
   if(Math.hypot(x-u,z-v)<2.18){
    chime();lap++
    if(lap===circuit.length){
     const seconds=+(t-lapStart).toFixed(1)
     s.best=Math.min(s.best??Infinity,seconds);lap=-1;stamp('Lantern regatta',5);save();toast('Finish  ·  '+seconds+' s   /   Best  '+s.best+' s')
    }
   }
  }
  if(z>12.48&&Math.abs(x)<4)z=12.48
 }else if(!mode){
  let len=Math.hypot(forward,side),stride=dt*(lens?1.4:key('shift')?7.4:4.25)/Math.max(1,len)
  let u=x+(side*cos(yaw)-forward*sin(yaw))*stride,v=z-(side*sin(yaw)+forward*cos(yaw))*stride
  if(clear(u,z,s.ok,world.barriers))x=u
  if(clear(x,v,s.ok,world.barriers))z=v
  moving=+!!len;gait+=stride*len*2.06
 }
 vy-=dt*14;jump=Math.max(0,jump+vy*dt);if(!jump)vy=0
}
function render(){
 beacons(t,lap,active?s.time%1440:493)
 let show=t<songEnd?song:calendar(s.time).show?calendar(s.time).show+1:0
 world.update(active?t:1+.46*sin(elapsed*.32),active?feed:0,show,s.ok,active?angle:elapsed*.07)
 world.swivel.rotation.y=scopeYaw;world.scope.rotation.x=scopeTilt
 const boat=mode==='dock',seat=mode==='bench',ride=mode==='wheel'
 world.swan.position.set(boat?x:0,-.38+.025*sin(t*2),boat?z:12.48);world.swan.rotation.y=boat?yaw+PI:PI
 world.swan.rotation.z=.026*sin(t*1.7)
 camera.fov=lens?54/zoom:active?66:56;camera.updateProjectionMatrix()
 secondBoat.visible=me.root.visible=friend.root.visible=false
 if(!active){
  camera.position.set(-45+.2*sin(elapsed*.21),2.42,13.1)
  camera.lookAt(innerWidth<700?-38.24:-36.8,2.21,2.3)
 }else{
  const y=ride?world.cabins[0].getWorldPosition(V()).y-1.54:seat?0:boat?-.22:jump+(z>=14&&z<23.2&&Math.abs(x)<2.5?.14:0)
  if(ride){let q=world.cabins[0].getWorldPosition(V());x=q.x;z=q.z}
  me.root.position.set(x,y,z);me.root.rotation.y=seat?-2.52:yaw+PI;me.update(t,gait,moving,false,!!mode)
  camera.position.set(x,y+(ride?.97:boat||seat?1.33:1.68)+moving*.024*sin(2*gait),z)
  let rot=yaw,tilt=pitch
  if(!lens&&!ride&&(view||boat)){
   let dir=view===2?-1:1,back=boat?(z>9?2.4:5.5):3.25
   const safe=k=>clear(x+dir*sin(yaw)*k,z+dir*cos(yaw)*k,true,world.barriers)
   if(!boat&&!seat)for(let k=.18;k<back;k+=.18)if(!safe(k)){back=k-.18;break}
   if(back>.85){
    me.root.visible=true;camera.position.add(V(dir*sin(yaw)*back,back*.29,dir*cos(yaw)*back));if(dir<0)rot+=PI;tilt-=.37
   }
  }
  camera.rotation.set(tilt,rot,0,'YXZ')
  if(watch>=0){
   const actor=world.guests[watch].root,a=actor.rotation.y
   camera.position.set(actor.position.x-3*sin(a),2.07,actor.position.z-3*cos(a))
   camera.lookAt(actor.position.x,1.31,actor.position.z)
  }
  sync()
 }
 land.tick(t,active?s.time%1440:493,camera.position)
 score(document.hidden?0:volume,active?show:0,dist(site('stage')))
 renderer.render(scene,camera)
 if(active)hud()
 $('debug').hidden=!dev
 if(dev)$('debug').textContent='DEV MODE / TEST SESSION   ·   '+rate+'×   /   '+calendar(s.time).exact+'   /   F2 controls'+(watch>=0?'   /   '+world.guests[watch].name:'')
}
let last=performance.now()
function frame(){
 let now=performance.now(),dt=Math.min(.5,(now-last)/1000);last=now
 requestAnimationFrame(frame)
 if(document.hidden)return
 elapsed+=dt;scopeYaw+=(aim-scopeYaw)*(1-Math.exp(-dt*3));scopeTilt+=(elevation-scopeTilt)*(1-Math.exp(-dt*3))
 if(active&&(!panel.open||net.connected)){
  dt*=rate;t+=dt;s.time=advance(s.time,dt)
  feed+=clamp((t<browse?1:0)-feed,-dt*.42,dt*.42)
  if(!panel.open&&watch<0)for(let left=dt;left>0;left-=.025)step(Math.min(left,.025))
  if(mode!=='wheel')angle+=dt*.073
  if(elapsed-lastSave>10){save();lastSave=elapsed}
 }
 render()
}
$('enter').onclick=start;$('together').onclick=together;$('options').onclick=settings
$('map').onclick=()=>map();$('journal').onclick=journal;$('menu').onclick=settings;$('lens').onclick=()=>cameraMode(true);$('use').onclick=interact
function developer(){
 if(net.connected){toast('Test mode requires a solo visit.');return}
 if(!dev){save();dev=true;s=structuredClone(s)}
 open('DEV MODE / TEST SESSION   ·   4.0','Willow Lake',true)
 p('Memory only. F2 reopens this panel. Leaving the visit discards every test change. The test clock reads '+calendar(s.time).exact+'.')
 for(const n of [0,.25,.5,1,2,5,10])button(n+'× simulation',()=>{rate=n;close()},true)
 button('Next Saturday at 8 pm',()=>{s.time=rest(s.time,20);while(calendar(s.time).day%7!==5)s.time+=1440;close()})
 button('Stop following',()=>{watch=-1;close()})
 world.guests.forEach((g,i)=>button('Follow '+g.name,()=>{watch=i;close()},true))
 for(const o of sites)button(o.name,()=>{
  for(const [u,v] of [[0,1],[1,0],[-1,0],[0,-1],[0,2],[-2,0]]){
   if(!clear(o.x+u,o.z+v,true,world.barriers))continue
   leaveRide();watch=-1;s.ok=true;x=o.x+u;z=o.z+v;yaw=Math.atan2(u,v);pitch=0;close();return
  }
 },true)
 button('Discard test & return to title',depart)
}
const actions={f2:()=>{if(dev)developer()},e:interact,k:()=>cameraMode(!lens),v:()=>view=(view+1)%3,h:()=>$('hud').classList.toggle('hide'),m:()=>map(),j:journal,escape:()=>lens?cameraMode(false):settings(),' ':()=>{if(lens)photo();else if(!mode&&!jump)vy=5.2}}
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase()
 if(!active||e.metaKey||e.ctrlKey||e.altKey)return
 if(panel.open){if(['m','j'].includes(k)&&e.target.tagName!=='INPUT')close();return}
 if(k.length===1&&!e.repeat){
  if(performance.now()-lastKey>750)buffer='';lastKey=performance.now()
  buffer=(buffer+k).slice(-7)
  if(buffer==='devmenu'){developer();buffer='';return}
  if(buffer.endsWith('de')&&!keys.has('d')||buffer.endsWith('dev')||buffer.endsWith('devm')||buffer.endsWith('devme'))return
 }
 if(e.target.tagName==='BUTTON'&&k===' '&&!lens)return
 if(k in actions||k.startsWith('arrow'))e.preventDefault()
 if(!e.repeat&&Object.hasOwn(actions,k))actions[k]()
 keys.add(k)
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',()=>keys.clear())
addEventListener('pagehide',()=>{if(active)save()})
document.onvisibilitychange=()=>{last=performance.now();if(document.hidden){score(0,0,0);if(active)save()}}
canvas.tabIndex=-1
let drag
canvas.onpointerdown=e=>{if(document.pointerLockElement)return;drag=[e.clientX,e.clientY,0];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(!active||panel.open||(!drag&&!document.pointerLockElement))return
 let dx=e.movementX,dy=e.movementY
 if(drag){dx=e.clientX-drag[0];dy=e.clientY-drag[1];drag=[e.clientX,e.clientY,drag[2]+Math.abs(dx)+Math.abs(dy)]}
 yaw-=dx*.004/zoom;pitch=clamp(pitch-dy*.004/zoom,-1.25,1.32)
}
canvas.onpointerup=e=>{if(drag&&drag[2]<4&&e.pointerType==='mouse')canvas.requestPointerLock?.()?.catch(()=>{});drag=null}
canvas.onpointercancel=()=>drag=null
canvas.onwheel=e=>{if(lens)zoom=clamp(zoom-e.deltaY*.003,1,s.stamps.includes('Brass field lens')?6:4)}
for(const b of document.querySelectorAll('[data-key]')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)}
 b.onlostpointercapture=()=>keys.delete(b.dataset.key)
}
$('snap').onclick=photo;$('lower').onclick=()=>cameraMode(false);$('zoom').onclick=()=>zoom=zoom>=(s.stamps.includes('Brass field lens')?6:4)?1:zoom+1
frame()
$('enter').textContent=s.ok?'Return to Ratlaw':'Enter the park';$('enter').disabled=$('together').disabled=false
$('debug').onclick=developer
