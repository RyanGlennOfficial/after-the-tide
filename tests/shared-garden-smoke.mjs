import assert from 'node:assert/strict';
import {createSharedGardenVisit, gardenMessage} from '../shared-garden.js';

const actorId='npc.wildlands.sam';
const id='garden.guest.1';
const venueId='venue.routine.wildlands.garden-rest.1';
const details={type:'garden',action:'offer',id,actorId,venueId,expiresAtMinute:615,startMinute:625,endMinute:631};
const privateFields={affinity:6,contact:{blocked:false},messages:['private'],x:1,z:2,playerId:'personal.id',body:'private'};
assert.deepEqual(gardenMessage('host',{...details,...privateFields}), details);
assert.deepEqual(gardenMessage('guest',{...details,...privateFields,action:'request'}),{type:'garden',action:'request',id,actorId});
assert.deepEqual(gardenMessage('guest',{...details,action:'accept'}),{type:'garden',action:'accept',id});
for(const action of ['offer','booked','started','completed','missed','expired'])assert.equal(gardenMessage('guest',{...details,action}),null);
for(const invalid of [{venueId:'bad'}, {actorId:'player.1'}, {id:'garden.host.0'}, {startMinute:614}, {endMinute:NaN}, {expiresAtMinute:-1}])
  assert.equal(gardenMessage('host',{...details,...invalid}),null);

function pair(){
  const data={now:600,available:true,capacity:true,bookings:0,hostEvents:[],guestEvents:[],toHost:[],toGuest:[]};
  const make=role=>createSharedGardenVisit({
    role, now:()=>data.now, eligible:()=>!data[role+'Blocked'],
    plan:()=>{assert.equal(role,'host');return data.available?{venue:{id:venueId},start:625,end:631,...privateFields}:null},
    claim:()=>{assert.equal(role,'host');data.bookings++;return data.capacity},
    send:packet=>{assert.ok(packet);data[role==='host'?'toGuest':'toHost'].push(packet)},
    changed:(row,old,outcome)=>data[role+'Events'].push(outcome||row.phase)
  });
  const host=make('host'),guest=make('guest');
  function flush(){
    while(data.toHost.length||data.toGuest.length){
      while(data.toHost.length)host.receive(data.toHost.shift());
      while(data.toGuest.length)guest.receive(data.toGuest.shift());
    }
  }
  return {host,guest,data,flush};
}

{
  const {host,guest,data,flush}=pair();
  assert.ok(guest.propose(actorId));
  assert.equal(guest.current().phase,'requesting');
  const request=data.toHost[0];
  host.receive(data.toHost.shift());
  assert.deepEqual(data.toGuest[0],details);
  flush();
  assert.equal(guest.current().agreed,false,'requesting a time does not consent to the proposed plan');
  guest.receive({...details,action:'booked'});
  assert.equal(guest.current().phase,'offered','an unsolicited booking cannot enroll a player');
  assert.ok(host.accept(id));
  host.receive({type:'garden',action:'accept',id:'garden.guest.2'});
  host.receive({type:'garden',action:'completed',id});
  assert.equal(data.bookings,0);
  assert.ok(guest.accept(id));flush();
  host.receive({type:'garden',action:'accept',id});
  assert.equal(data.bookings,1);
  assert.equal(guest.current().phase,'booked');
  assert.equal(guest.start(),false);
  assert.equal(guest.finish('completed'),false);
  assert.equal(host.start(),false);
  guest.receive({type:'garden',action:'started',id});
  assert.equal(guest.current().phase,'booked','an early host start cannot activate a reservation');
  data.now=625;
  assert.ok(host.start());
  data.now=626;flush();
  assert.equal(guest.current().phase,'active','delayed start still accepted within the agreed visit window');
  data.now=631;
  assert.ok(host.finish('completed'));flush();
  guest.receive({type:'garden',action:'completed',id});
  host.receive(request);flush();
  for(const client of [host,guest])assert.equal(client.current(),null);
  for(const list of [data.hostEvents,data.guestEvents])assert.equal(list.filter(s=>s==='completed').length,1);
}
for(const reason of ['declined','expired','blocked','schedule','capacity','cancelled','disconnected']){
  const {host,guest,data,flush}=pair();
  host.propose(actorId);
  const offer=data.toGuest[0];flush();
  const key=host.current().id;
  guest.accept(key);flush();
  assert.equal(data.bookings,0);
  if(reason==='declined')host.cancel(key);
  if(reason==='expired'){data.now=615;host.tick()}
  if(reason==='blocked'){data.guestBlocked=true;guest.tick()}
  if(reason==='schedule'){data.available=false;host.accept(key)}
  if(reason==='capacity'){data.capacity=false;host.accept(key)}
  if(reason==='cancelled'||reason==='disconnected'){
    host.accept(key);flush();
    if(reason==='cancelled')guest.cancel(key);
    else {host.disconnect();guest.disconnect();assert.equal(guest.propose(actorId),false)}
  }
  flush();
  guest.receive(offer);flush();
  assert.equal(guest.current(),null,reason);
  assert.equal(host.current(),null,reason);
  assert.equal(data.bookings,['capacity','cancelled','disconnected'].includes(reason)?1:0);
  assert.ok(!data.guestEvents.includes('completed'));
}
{
  const {host,guest,flush,data}=pair();
  guest.propose(actorId);host.propose(actorId);flush();
  assert.equal(host.current(),null);
  assert.equal(guest.current(),null);
  assert.equal(data.bookings,0,'competing requests cannot silently combine votes');
  guest.propose(actorId);flush();
  assert.equal(guest.current().phase,'offered','a fresh proposal still works after a collision');
}
{
  const {host,guest,flush,data}=pair();
  host.propose(actorId);flush();
  guest.accept(guest.current().id);
  data.now=615;guest.tick();
  assert.equal(guest.current().phase,'offered');
  data.now=616;guest.tick();
  assert.equal(guest.current(),null,'a delayed host cannot leave a guest waiting indefinitely');
  flush();
  assert.equal(host.current(),null);
  assert.equal(data.bookings,0);
}
{
  const {host,guest,data,flush}=pair();host.propose(actorId);flush();
  const key=host.current().id;host.accept(key);guest.accept(key);flush();
  data.now=631;guest.receive({type:'garden',action:'started',id:key});
  assert.equal(guest.current().phase,'booked','a start at or after end cannot create active attendance');
  guest.receive({type:'garden',action:'completed',id:key});
  assert.equal(guest.current().phase,'booked','late malformed start cannot earn a completion');
  data.now=633;guest.tick();flush();assert.equal(guest.current(),null);assert.equal(host.current(),null);
  assert.ok(!data.guestEvents.includes('completed'));
}
console.log('Shared invitations require independent votes, release on interruption and expose only room fields.');
