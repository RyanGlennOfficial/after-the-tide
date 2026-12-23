import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {advance,calendar,rest,clear,award} from '../wild/simulation.js'
import {feeds} from '../wild/feeds.js'
const data=name=>read(new URL('../'+name,import.meta.url),'utf8')
const catalog=name=>JSON.parse(data('development/'+name+'.json'))
const [files,history]=catalog('baseline'),ledger=catalog('ledger'),regions=catalog('regions')
assert.equal(files.length,30)
assert.equal(history.length,568)
const notes=JSON.parse(gunzipSync(read(new URL('../development/notes.bin',import.meta.url))))
// The owner added a dollhouse specification to three preserved Classic docs in
// December 2026. Permit that explicit insertion without weakening baseline preservation.
const dollhouseSections = new Map([
 ['DEVELOPMENT_ROADMAP.md','## OWNER ADDITION — DOLLHOUSE LIFE SIMULATION (DH-00–DH-SAVE-03)'],
 ['DEVELOPMENT_TRACKER.md','## Owner addition — Dollhouse life simulation (December 22, 2026)'],
 ['PHONE_ROOMS_AND_VR.md','## Owner addition — Dollhouse table in the personal room (DH-00–DH-SAVE-03)']
])
files.forEach((f,i)=>{
 const baseline=notes[i].join('\n').trimEnd(); const current=data('classic-3.16/'+f).trimEnd();
 if(current===baseline){assert.ok(!dollhouseSections.has(f), `the owner dollhouse addition remains in ${f}`);return}
 const heading=dollhouseSections.get(f); assert.ok(heading,`unexpected baseline change: ${f}`)
 const lines=current.split('\n'); const base=baseline.split('\n'); const start=lines.indexOf(heading)
 assert.ok(start>=0&&lines.lastIndexOf(heading)===start,`unique approved addition in ${f}`)
 // Compare every original line in order. Only one contiguous insertion at the approved heading is allowed.
 let prefix=0;while(prefix<base.length&&base[prefix]===lines[prefix])prefix++;
 const count=lines.length-base.length;assert.ok(count>0&&prefix<=start&&start<prefix+count,`the addition is contiguous in ${f}`)
 assert.deepEqual(lines.slice(0,prefix).concat(lines.slice(prefix+count)),base,`preserve the complete archived baseline for ${f}`)
 assert.ok(lines.slice(prefix,prefix+count).join('\n').includes('DOLLHOUSE_LIFE_SIMULATION.md'),`retain the linked owner specification in ${f}`)
})
assert.equal(new Set(ledger.map(([id])=>id)).size,4617)
assert.equal(new Set(ledger.map(([,n])=>n)).size,4617)
for(const [,n] of ledger)assert.ok(notes[files.indexOf('GAME_DESIGN.md')][n-1].trim())
assert.equal(regions.length,56)
const graph=new Map(regions.map(([id,,,parent])=>[id,parent]))
for(let [id] of regions){
 const visited=new Set()
 while(id!=='welcome'){assert.ok(graph.has(id)&&!visited.has(id));visited.add(id);id=graph.get(id)}
}
assert.equal(advance(480,7200),1920)
assert.equal(calendar(1440*7).week,2)
assert.equal(calendar(5*1440+1200).show,1)
assert.equal(calendar(6*1440+600).show,2)
assert.equal(rest(1200,8),1920)
assert.equal(clear(0,32,false,[]),false)
assert.equal(clear(0,32,true,[]),true)
assert.equal(clear(5.5,34,true,[]),false)
assert.equal(clear(0,0,true,[]),false)
assert.equal(clear(0,15,true,[]),true)
const s={stamps:[],coins:0}
assert.ok(award(s,'Giraffe',3));assert.ok(!award(s,'Giraffe',3));assert.equal(s.coins,3)
assert.deepEqual(feeds.map(g=>g.length),[18,14,25,11,9])
assert.ok(feeds.flat().every(a=>a.id||a.url))
assert.ok(data('index.html').includes('after-the-tide-life-v1'))
console.log('Willow Lake contracts passed')
