import assert from 'node:assert/strict';
import {classicHiddenLetter} from '../hidden-letter-identity.js';
import {discoveryRecordInRegion,regionalDiscoveryCount} from '../discovery-region-identity.js';
import {applyRewardClaim} from '../reward-transaction.js';
import {encodeSaveRecord,decodeSaveRecord} from '../save-contract.js';
import {createOwnershipRef} from '../identity-contract.js';
const regions=['wildlands','great-aviary','world-ocean','hidden-kingdom','celestial-observatory'];
const titles=['A note from a visitor','A keeper’s pocket note','A postcard never mailed','A folded garden letter','A message beneath the stars'];
const expected=regions.map((r,i)=>{let l=classicHiddenLetter(r);assert.equal(l.id,'letter-'+i);assert.equal(l.title,titles[i]);assert.ok(l.text.length>80);return l});
assert.equal(classicHiddenLetter('future-district'),null);assert.deepEqual([...regions].reverse().map(r=>classicHiddenLetter(r).id),['letter-4','letter-3','letter-2','letter-1','letter-0']);
const owner=createOwnershipRef('player.letter-test','personal');let wallet=35,bag={},claims={},records={};
for(let i=0;i<regions.length;i++){let l=expected[i],reward=applyRewardClaim({wallet,bag,claims,owner,claimId:'discovery.'+l.id+'.reward',currency:0,items:{guide:1}});assert.equal(reward.applied,true);({wallet,bag,claims}=reward);records[l.id]=discoveryRecordInRegion({name:l.title,zone:4-i,kind:'letter',reward:'guide'},regions[i]);}
assert.equal(wallet,35);assert.equal(bag.guide,5);let decoded=decodeSaveRecord(encodeSaveRecord({wallet,bag,rewardClaims:claims,worldDiscoveries:records},{owner}));assert.equal(decoded.ok,true);
for(let r of regions){let l=classicHiddenLetter(r);assert.equal(regionalDiscoveryCount(decoded.data.worldDiscoveries,r),1);let replay=applyRewardClaim({wallet:decoded.data.wallet,bag:decoded.data.bag,claims:decoded.data.rewardClaims,owner,claimId:'discovery.'+l.id+'.reward',currency:0,items:{guide:1}});assert.equal(replay.reason,'already-claimed')}
assert.equal(decoded.data.bag.guide,5);
console.log('PASS five authored hidden-letter aliases and original titles, relocated/reordered district attribution, exact personal guide reward ledger and no duplicate payout.');
