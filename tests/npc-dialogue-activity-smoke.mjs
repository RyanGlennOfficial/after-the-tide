import assert from 'node:assert/strict';
import {describeNpcActivity} from '../npc-dialogue-activity.js';

assert.equal(describeNpcActivity({activityState:'working',task:'drink',role:'Visitor',venueName:'Fountain Court'}),'taking a drink break');
assert.equal(describeNpcActivity({activityState:'working',task:'camera',role:'Visitor'}),'taking photos');
assert.equal(describeNpcActivity({activityId:'leisure.garden-rest',activityState:'working',task:'rest',role:'Visitor',venueName:'Garden rest bench'}),'taking a quiet rest');
assert.equal(describeNpcActivity({activityState:'working',task:'unknown',role:'Musician',venueName:'Lantern Stage'}),'working at Lantern Stage');
assert.equal(describeNpcActivity({activityState:'working',task:'unknown',role:'Visitor'}),'working through my routine');
assert.equal(describeNpcActivity({activityState:'travel',role:'Visitor',hasRoute:true}),'making my way between park activities','travel wording does not disclose a possibly secret or undiscovered destination');
assert.equal(describeNpcActivity({activityState:'waiting-slot',role:'Visitor'}),'taking a short pause');
assert.equal(describeNpcActivity({activityState:'idle',role:'Park guide'}),'helping visitors find their way');
assert.equal(describeNpcActivity({activityState:'idle',role:'Visitor',serviceName:'North Gate'}),'helping visitors at North Gate');
assert.equal(describeNpcActivity({activityState:'idle',role:'Visitor',presentation:true}),'sharing animal facts');
assert.equal(describeNpcActivity({activityState:'idle',role:'Keeper',handler:true}),'caring for an animal');

console.log('npc-dialogue-activity-smoke: work, travel, service, presentation, and role descriptions are safe and context-aware');
