import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),css=readFileSync(new URL('../park.css',import.meta.url),'utf8');const mobile=css.slice(css.indexOf('/* The miniature is a real nested world'));
assert.match(mobile,/\.miniTools\{display:grid!important;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
assert.match(mobile,/min-width:44px;min-height:44px/);assert.match(mobile,/\.miniDock\{display:flex!important;flex-direction:column/);assert.match(mobile,/\.miniQueue\[data-selected="false"\]\{display:none\}/);assert.match(mobile,/\.miniInfo,#miniature-world-hud \.miniQueue\{position:static!important/);
assert.ok(html.includes("dock.style.display='contents'"));assert.ok(html.includes("hud.dataset.buildActive=b.active?'true':'false'"));assert.ok(html.includes("$('toast').classList.remove('show');$('toast').textContent='';toastUntil=0;"));assert.ok(html.includes("if(innerWidth<=600&&innerHeight>innerWidth)dollhouseWorld.focusView('cottage',innerWidth,innerHeight)"));
console.log('PASS miniature mobile compact controls, 44px target, stacked dock, no stale room toast, portrait initial zoom only');
