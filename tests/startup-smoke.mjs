// Node-only, dependency-free source and startup-state smoke checks. Run: node tests/startup-smoke.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.trimEnd().endsWith('</script></body></html>'),'No content may follow the complete HTML document');
const boot=html.match(/<script id="ratlaw-boot">([\s\S]*?)<\/script>/)?.[1];
const moduleCode=html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
assert.ok(boot&&moduleCode,'Both scripts exist');
const parsed=spawnSync(process.execPath,['--input-type=module','--check'],{input:moduleCode,encoding:'utf8'});
assert.equal(parsed.status,0,parsed.stderr);
function fixture(){
 const elems={enter:{disabled:true},error:{textContent:''},bootRetry:{hidden:true}};
 const handlers={},timers=[];let reloads=0;
 const window={addEventListener:(name,fn)=>handlers[name]=fn,setTimeout:fn=>timers.push(fn),location:{reload:()=>reloads++}};
 vm.runInNewContext(boot,{window,document:{getElementById:id=>elems[id]}});
 return {elems,handlers,timers,boot:window.RatlawBoot,reloads:()=>reloads};
}
const f=fixture();
assert.equal(f.elems.enter.disabled,true);
f.handlers.error({target:{tagName:'SCRIPT',type:'text/javascript'}});
assert.equal(f.boot.status().state,'loading');
f.boot.phase('building park');f.timers[0]();
assert.match(f.elems.error.textContent,/building park/);
assert.equal(f.elems.enter.disabled,true);
f.boot.ready();assert.equal(f.elems.enter.disabled,false);
assert.equal(f.elems.error.textContent,'');
assert.equal(f.elems.bootRetry.hidden,true);
f.handlers.error({message:'non-startup error'});assert.equal(f.boot.status().state,'ready');
f.boot.fail(new Error('WebGL lost'));assert.equal(f.elems.enter.disabled,true);
assert.equal(f.elems.bootRetry.hidden,false);assert.match(f.elems.error.textContent,/WebGL lost/);
f.elems.bootRetry.onclick();assert.equal(f.reloads(),1);
const failed=fixture();failed.handlers.error({target:{tagName:'SCRIPT',type:'module'}});
assert.equal(failed.boot.status().state,'failed');
assert.match(failed.elems.error.textContent,/Graphics modules/);
assert.ok(moduleCode.indexOf('renderer.render(scene,camera);window.RatlawBoot.ready()')>=0,'Readiness follows the actual render call');
console.log('Syntax and startup state checks passed; this is not a real-browser/WebGL or two-client test.');
