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
files.forEach((f,i)=>assert.equal(notes[i].join('\n').trimEnd(),data('classic-3.16/'+f).trimEnd()))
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
assert.equal(data('index.html'),data('wild/index.html').replaceAll('="./visit','="./wild/visit').replace('="../classic','="./classic'))
console.log('Willow Lake contracts passed')
