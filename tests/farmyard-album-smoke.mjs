import assert from 'node:assert/strict'
import {portraitSet} from '../farmyard.js'
const herd=['Maple','Biscuit','Clover','Marshmallow','Pip','Hazel'].map(name=>({name}))
function pic(name,score,extra={}){
 return {image:'test',subjects:[{id:'farm-'+name,kind:'animal',score}],...extra}
}
const album=[pic('Maple',44),pic('Biscuit',99,{liveFrame:true}),pic('Pip',100,{portrait:true}),pic('Hazel',45),pic('Hazel',81)]
const result=portraitSet(herd,album)
assert.equal(result.filter(r=>r.best).length,1)
assert.equal(result.at(-1).best.score,81)
const complete=herd.map(({name})=>pic(name,45))
assert.ok(portraitSet(herd,complete).every(row=>row.best))
complete.shift()
assert.equal(portraitSet(herd,complete)[0].best,null)
console.log('Farmyard album passed')
