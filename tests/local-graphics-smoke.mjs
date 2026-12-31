import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url);
const html=readFileSync(new URL('index.html',root),'utf8');
const map=JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]).imports;
assert.equal(map.three,'./wild/three.module.min.js?v=0.170.0');
assert.equal(map['three/addons/'],'./vendor/three-0.170.0/');
assert.ok(!Object.values(map).some(x=>/^https?:/.test(x)));
for(const file of ['wild/three.module.min.js','wild/LICENSE','vendor/three-0.170.0/renderers/CSS3DRenderer.js','vendor/three-0.170.0/objects/Reflector.js','vendor/three-0.170.0/LICENSE'])assert.ok(existsSync(fileURLToPath(new URL(file,root))),file);
const vendor=new URL('vendor/three-0.170.0/',root);
for(const addon of ['renderers/CSS3DRenderer.js','objects/Reflector.js']){
 const src=readFileSync(new URL(addon,vendor),'utf8');
 assert.match(src,/from 'three'/);
 assert.doesNotMatch(src,/from ['"]https?:/);
}
assert.match(readFileSync(new URL('wild/LICENSE',root),'utf8'),/MIT License/);
assert.match(readFileSync(new URL('LICENSE',vendor),'utf8'),/MIT License/);
console.log('PASS exact pinned graphics dependency map and original notices, no external graphics CDN');
