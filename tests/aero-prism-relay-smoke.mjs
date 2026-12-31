import assert from 'node:assert/strict';
import {newPrismRelay,pressPrismRelay,prismRelayFrame} from '../aero-prism-relay.js';
for(let mask=0;mask<8;mask++){
 let state=newPrismRelay();for(let i=0;i<3;i++)if(mask&(1<<i))state=pressPrismRelay(state,['red','green','blue'][i]);
 assert.equal(state.mask,mask);
 const f=prismRelayFrame(state);assert.equal(f.label,['No light','Red','Green','Yellow','Blue','Magenta','Cyan','White'][mask]);
 assert.equal(f.color,'#'+[0,1,2].map(i=>mask&(1<<i)?'ff':'00').join(''));
 assert.deepEqual(pressPrismRelay(state,'reset'),newPrismRelay());
 for(let i=0;i<3;i++){const k=['red','green','blue'][i];assert.equal(pressPrismRelay(state,k).mask,mask^(1<<i));}
}
assert.equal(pressPrismRelay({mask:9},'red'),null);assert.equal(pressPrismRelay(newPrismRelay(),'invalid'),null);
console.log('PASS all eight additive mixtures, channel toggles and reset');
