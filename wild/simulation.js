export const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
export function calendar(total){
 const day=Math.floor(total/1440),minute=total%1440,week=1+Math.floor(day/7)
 const format=m=>(Math.floor(m/60)%12||12)+':'+String(Math.floor(m%60)).padStart(2,'0')+(m<720?' am':' pm')
 return {minute,day,week,exact:format(minute),label:days[day%7]+'  ·  '+format(minute-minute%15),
 show:day%7===5&&minute>=1200&&minute<1260?1:day%7===6&&minute>=600&&minute<660?2:0}
}
export const advance=(time,dt)=>time+dt/5
export const rest=(time,hour)=>time+((hour*60-time%1440+1440)%1440||1440)
export function clear(x,z,ok,obstacles){
 if(z>51||z< -31||x>38||x< -35.45||Math.hypot(x/41,z/35)>1.05&&z<31.5)return false
 if(z>=31.5&&Math.abs(x)>5.31||!ok&&z<32.55)return false
 if(Math.hypot(x/26,z/18)<1.05&&!(z>=14.15&&Math.abs(x)<2))return false
 if(Math.hypot(x,z+35)<6.7)return false
 return !obstacles.some(b=>Math.abs(x-b.x)<b.w&&Math.abs(z-b.z)<b.d)
}
export function award(s,id,amount){
 if(s.stamps.includes(id))return false
 s.stamps.push(id);s.coins+=amount;return true
}
