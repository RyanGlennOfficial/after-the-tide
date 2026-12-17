let audio,bus,next=0,beat=0,melody=0
export function enable(){
 if(!window.AudioContext)return
 if(!audio){audio=new AudioContext();bus=audio.createGain();bus.connect(audio.destination)}
 audio.resume()
}
function note(n,start,len,g,type='triangle'){
 const osc=audio.createOscillator(),env=audio.createGain()
 osc.type=type;osc.frequency.value=440*2**((n-69)/12)
 osc.connect(env);env.connect(bus)
 env.gain.setValueAtTime(0,start);env.gain.linearRampToValueAtTime(g,start+.012)
 env.gain.exponentialRampToValueAtTime(.00001,start+len)
 osc.start(start);osc.stop(start+len+.01)
}
export function chime(){
 if(audio)[69,76,81].forEach((n,i)=>note(n,audio.currentTime+.09*i,.65,.055,'sine'))
}
const sets=[
 [[50,57,61,66],[47,54,57,62],[43,50,59,62],[45,52,57,61]],
 [[50,53,60,64],[43,53,59,64],[48,55,59,64],[45,55,58,61]],
 [[48,55,60,64],[41,53,57,60],[43,53,59,62],[48,55,60,67]]]
export function score(volume,set,distance){
 if(!audio)return
 let now=audio.currentTime
 bus.gain.setTargetAtTime(volume,now,.045)
 if(!volume)return
 if(set!==melody){melody=set;beat=0;next=now}
 next=Math.max(next,now)
 while(next<now+.15){
  if(set){
   let chord=sets[set-1][Math.floor(beat/8)%4],k=beat%8,g=Math.max(0,1-distance/30)*.104
   if(!(k%4))note(chord[0]-12,next,1.35,g*1.4,'sine')
   if([0,3,6].includes(k))chord.slice(1).forEach((n,i)=>note(n,next+.018*i,.9,g*.56))
   if(k!==5)note(chord[[3,2,1,2,3,2,1,2][k]]+12,next,.71,g*.74,'sine')
   next+=[.32,k%2?.18:.36,.235][set-1]
  }else{
   if(beat%4===0)note([50,45,47,43][beat/4%4],next,4,.032,'sine')
   note([69,74,78,76,73,69,64,69,66,74,73,69,67,71,74,81][beat%16],next,2.7,.021,'sine')
   if(beat%9===3)for(let i=0;i<3;i++)note(93+i*2,next+i*.12,.145,.014,'sine')
   next+=.74
  }
  beat++
 }
}
