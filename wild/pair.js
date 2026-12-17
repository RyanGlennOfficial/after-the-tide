// Opt-in room codes. Only coordinates, shared events and the park clock travel.
let peer,link,channel,room,own,other,last,notify,receive
export let hosting=false,connected=false
export function quit(){
 connected=false;hosting=false;other=null;own=null;channel?.close();channel=null
 const old=peer;peer=null;link=null;old?.destroy()
}
function accept(data){
 if(data&&typeof data==='object'&&JSON.stringify(data).length<750){last=performance.now();receive(data)}
}
export function send(data){
 if(!connected)return
 if(performance.now()-last>45000){quit();notify('Connection lost. Continuing solo.');return}
 if(channel)channel.postMessage({from:own,to:other,data})
 else if(link?.open)link.send(data)
}
export async function pair(local,code,status,handle){
 quit();notify=status;receive=handle;hosting=!code
 own=crypto.randomUUID();room=code||own.slice(0,8)
 const attempt=own;const ready=()=>{last=performance.now();connected=true;status('Connected · two visitors',true)}
 if(local){
  const c=channel=new BroadcastChannel('ratlaw4-'+room)
  c.onmessage=({data:m})=>{
   if(m.to&&m.to!==own)return
   if(m.hello&&hosting&&!other){
    other=m.from;c.postMessage({to:other,from:own,welcome:true});ready()
   }else if(m.welcome&&!hosting&&!other){other=m.from;ready()}
   else if(m.from===other)accept(m.data)
  }
  if(!hosting)c.postMessage({from:own,hello:true})
 }else{
  if(!window.Peer)await new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src=new URL('./peerjs.min.js',import.meta.url).href
   script.onload=resolve;script.onerror=reject;document.head.append(script)
  })
  if(own!==attempt)return
  const p=peer=new window.Peer(hosting?'ratlaw-willow-'+room:undefined)
  const bind=l=>{
   if(link||p!==peer){l.close();return}
   link=l;l.on('open',()=>{if(p===peer)ready()});l.on('data',m=>{if(p===peer)accept(m)})
   l.on('close',()=>{if(p===peer){quit();status('Partner left. Continuing solo.')}})
  }
  p.on('open',()=>{if(p===peer&&!hosting)bind(p.connect('ratlaw-willow-'+room,{reliable:true}))})
  p.on('connection',bind)
  p.on('error',()=>{if(p===peer){quit();status('Room unavailable. Please try a new code.')}})
 }
 if(!connected)status(hosting?'Share this room code  ·  '+room:'Connecting to '+room+'…')
}
