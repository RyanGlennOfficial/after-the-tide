// B2 actual independently launched browser clients with explicit test-only local
// WebSocket transport. This tests remote avatar projection and room state, not
// production map construction, public PeerJS/WebRTC, or movement controls.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import http from 'node:http';
import {randomUUID} from 'node:crypto';
const require=createRequire(import.meta.url),{chromium}=require('playwright'),
  express=require('express'),{WebSocketServer}=require('ws');
const transport='ws';
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
  renderVisit=()=>camera.updateMatrixWorld(); // after actual boot frame; CPU bounded in two clients
  // Explicit test-only fallback: real independent WebSocket connection with
  // peer-compatible event surface, not a claim of PeerJS or WebRTC transport.
  class Emitter{constructor(){this.listeners=new Map()}on(e,f){const a=this.listeners.get(e)||[];a.push(f);this.listeners.set(e,a)}emit(e,v){for(const f of [...(this.listeners.get(e)||[])])f(v)}}
  class TestConnection extends Emitter{constructor(owner,peer){super();this.owner=owner;this.peer=peer;this.open=false;this.testTransport='loopback-websocket'}
    send(data){if(this.open)this.owner.post({type:'data',to:this.peer,data})}
    close(){if(this.owner.connections.get(this.peer)!==this)return;this.owner.connections.delete(this.peer);this.owner.post({type:'leave',to:this.peer});this.open=false;this.emit('close')}}
  class TestPeer extends Emitter{constructor(){super();this.connections=new Map();this.ws=new WebSocket('ws://'+location.hostname+':'+window.RatlawTestPort+'/test-room');
    this.ws.onmessage=({data})=>{const m=JSON.parse(data);if(m.type==='id'){this.emit('open',m.id);return}if(m.type==='incoming'){const c=new TestConnection(this,m.from);this.connections.set(m.from,c);this.emit('connection',c);return}
      const c=this.connections.get(m.from);if(!c)return;if(m.type==='open'){c.open=true;c.emit('open')}else if(m.type==='data'){c.emit('data',m.data)}else if(m.type==='closed'){this.connections.delete(m.from);c.open=false;c.emit('close')}};
    this.ws.onerror=()=>this.emit('error',{type:'fixture-websocket'});this.ws.onclose=()=>{for(const c of this.connections.values()){c.open=false;c.emit('close')}this.connections.clear()}}
    post(m){if(this.ws.readyState===WebSocket.OPEN)this.ws.send(JSON.stringify(m))}
    connect(peer){const c=new TestConnection(this,peer);this.connections.set(peer,c);this.post({type:'join',to:peer});return c}
    destroy(){for(const c of [...this.connections.values()])c.close();this.ws.close()}}
  netEnsureScript=async()=>TestPeer;
  const originalOwn=netOwnState,originalReceive=netReceive,originalValid=valid,originalWorldPublish=netWorldPublish,originalApply=netApplyUser,originalDrop=netDropUser;
  const acceptedFixtureTags=new Map();
  netApplyUser=u=>{const safe=originalApply(u);if(safe&&u.fixtureToken)acceptedFixtureTags.set(safe.id,u.fixtureToken);return safe};
  netDropUser=id=>{acceptedFixtureTags.delete(id);return originalDrop(id)};
  let locationPacket=null,lastReceived=null,lastClockFixture=null,holdWorld=false;
  netWorldPublish=()=>{if(!holdWorld)return originalWorldPublish()};
  // A bounded test-only appended district. Not actual map construction: the
  // map lane supplies real navigation; here we test avatar network projection
  // against a known authored sixth region and its local bounds.
  window.sharedAvatarTest={
    install(){
      if(!zones.some(v=>v.id==='test-shared-garden')){
        const district={id:'test-shared-garden',name:'Test shared garden',a:880,b:930,w:24,y:15,theme:'zoo'};
        zones.push(district);
        const group=new THREE.Group();groups.push(group);scene.add(group);
        valid=(xx,zz)=>((zz>=district.a&&zz<=district.b&&Math.abs(xx)<=district.w)||originalValid(xx,zz));
      }
      if(!admission)admission={name:'Shared test visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};
    },
    room(){multiplayerPanel()},
    seedPrivate(label){
      wallet=label==='host'?73:41;
      bag={...bag,postcard:label==='host'?2:5};
      if(!saveLife())throw Error('Could not seed isolated personal save');
    },
    persistentPrivate(){
      if(!saveLife())throw Error('Could not persist personal progress');
      const record=decodeSaveRecord(localStorage.getItem('after-the-tide-life-v1'));
      if(!record.ok||!record.data)throw Error('Personal save did not decode');
      const d=record.data;
      return {owner:record.owner?.id,wallet:d.wallet,bag:d.bag,equipped:d.equipped,completed:d.completed,claims:d.rewardClaims};
    },
    localRegion(){return {id:zones[zone]?.id,zone,point:{x,z}}},
    soloPacket(){locationPacket=null;return netOwnState()},
    clockFixture(tag,overflow=false){holdWorld=true;const snapshot=netWorldSnapshot();if(overflow)snapshot.day=Number.MAX_SAFE_INTEGER;snapshot.fixtureClockTag=tag;netBroadcast(snapshot);return {revision:snapshot.revision,day:snapshot.day,minute:snapshot.minute}},
    resumeWorld(){holdWorld=false},
    mapPoint(xx,zz){return {walkable:valid(xx,zz),returnTrail:returnTrail(xx,zz)}},
    packet(p){locationPacket=p;networkTick(Math.max(performance.now(),netClock+121))},
    own(){
      return netOwnState();
    },
    state(){
      return {role:netRole,room:netRoomCode,id:netSelfId,revision:netWorldRevision,
        peers:[...netConnections.values()].map(c=>({peer:c.peer,open:c.open,fixture:c.testTransport||null})),
        remotes:[...remotePlayers.values()].map(r=>({id:r.id,target:{...r.target},regionId:r.state.regionId,position:{x:r.g.position.x,z:r.g.position.z,y:r.g.position.y},tag:acceptedFixtureTags.get(r.id)})),
        roster:[...netUsers.values()].map(u=>({id:u.id,x:u.x,z:u.z,zone:u.zone,regionId:u.regionId,tag:acceptedFixtureTags.get(u.id)})),
        received:lastReceived,clockFixture:lastClockFixture,clock:{day:parkCalendar.day,minute:parkCalendar.minute,journey:journey.minute}, wallet, claims:Object.keys(rewardClaims).sort(),
        privateProgress:{wallet,bag:structuredClone(bag),equipped:structuredClone(equipped),completed:structuredClone(completed),claims:structuredClone(rewardClaims)}};
    }
  };
  // Invoke the real outgoing packet builder with temporary test coordinates,
  // then restore the real player's local position before any actual frame.
  netOwnState=()=>{if(!locationPacket)return originalOwn();
    const prior=[x,z,zone];
    let state;
    try{x=locationPacket.x;z=locationPacket.z;zone=locationPacket.zone;state=originalOwn()}
    finally{[x,z,zone]=prior}
    if(locationPacket.legacy)delete state.regionId;
    else if(Object.hasOwn(locationPacket,'overrideRegionId'))state.regionId=locationPacket.overrideRegionId;
    state.fixtureToken=locationPacket.token;
    return state;
  };
  netReceive=(conn,msg)=>{if(msg?.type==='state'&&msg.user?.fixtureToken)lastReceived=msg.user.fixtureToken;if(msg?.type==='world'&&msg.fixtureClockTag)lastClockFixture=msg.fixtureClockTag;return originalReceive(conn,msg)};
};
const app=express(),server=http.createServer(app);
const wsServer=new WebSocketServer({host:'127.0.0.1',port:0}),rooms=new Map();
await new Promise((ok,fail)=>{wsServer.once('error',fail);wsServer.once('listening',ok)});
const send=(ws,m)=>{if(ws?.readyState===1)ws.send(JSON.stringify(m))};
wsServer.on('connection',socket=>{const id=randomUUID(),partners=new Set();rooms.set(id,{socket,partners});send(socket,{type:'id',id});
  socket.on('message',bytes=>{let m;try{m=JSON.parse(bytes.toString())}catch{return}const target=rooms.get(m.to);if(!target||m.to===id)return;
    if(m.type==='join'&&!partners.size&&!target.partners.size){partners.add(m.to);target.partners.add(id);send(target.socket,{type:'incoming',from:id});send(target.socket,{type:'open',from:id});send(socket,{type:'open',from:m.to});}
    if(m.type==='data'&&partners.has(m.to))send(target.socket,{type:'data',from:id,data:m.data});
    if(m.type==='leave'&&partners.delete(m.to)){target.partners.delete(id);send(target.socket,{type:'closed',from:id})}
  });
  socket.on('close',()=>{for(const peer of partners){const target=rooms.get(peer);target?.partners.delete(id);send(target?.socket,{type:'closed',from:id})}rooms.delete(id)})
});
app.get('/',(_req,res)=>res.type('html').send(readFileSync(root+'index.html','utf8').replace('</script></body>',()=> '\nwindow.RatlawTestTransport='+JSON.stringify(transport)+';window.RatlawTestPort='+wsServer.address().port+';('+fixture.toString()+')()\n</script></body>')));
app.use(express.static(root));
await new Promise((ok,fail)=>{server.once('error',fail);server.listen(0,'127.0.0.1',ok)});
const origin='http://127.0.0.1:'+server.address().port+'/';
const browsers=[];const browserOptions={executablePath:process.env.RATLAW_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']};
const errors=[];
async function client(name){
  const browser=await chromium.launch(browserOptions);browsers.push(browser);const context=await browser.newContext({viewport:{width:1024,height:720},deviceScaleFactor:.5});
  const page=await context.newPage();page.on('pageerror',e=>{errors.push(name+': '+e.message);console.error(name,e.message)});
  await page.route('**/*',async route=>{const url=route.request().url();
    if(url.startsWith(origin))return route.continue();
    if(!url.startsWith(cdn))return route.abort();
    const path=resolve(three,url.slice(cdn.length).split('?')[0]);if(!path.startsWith(three))return route.abort();
    return route.fulfill({path,headers:{'Access-Control-Allow-Origin':'*'}});
  });
  await page.goto(origin,{waitUntil:'commit',timeout:90000});
  await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.sharedAvatarTest,{},{timeout:150000,polling:200});
  console.log(name+' arrival',await page.evaluate(()=>({ready:document.readyState,boot:window.RatlawBoot?.status()})));
  await page.locator('#enter').evaluate(el=>{if(el.disabled||el.offsetParent===null)throw Error('Enter not visible');el.click()});await page.keyboard.press('Escape');
  await page.locator('#intro').waitFor({state:'hidden',timeout:40000});
  await page.evaluate(()=>sharedAvatarTest.install());console.log('PASS '+name+' independent real game boot');return {context,page};
}
const state=page=>page.evaluate(()=>sharedAvatarTest.state());
const click=async(page,name)=>{const btn=page.getByRole('button',{name,exact:true});await btn.waitFor({state:'visible',timeout:90000});await btn.evaluate(el=>{if(el.disabled)throw Error('control disabled');el.click()});};
const room=page=>page.evaluate(()=>sharedAvatarTest.room());
const waitFor=(page,fn,arg=null,timeout=45000)=>page.waitForFunction(fn,arg,{timeout,polling:200});
const packet=(page,p)=>page.evaluate(p=>sharedAvatarTest.packet(p),p);
const received=(page,tag)=>waitFor(page,t=>sharedAvatarTest.state().received===t,tag);
const select=(s,id)=>s.remotes.find(r=>r.id===id);
const projection=(s,id)=>{const r=select(s,id);return {id:r.id,target:r.target,regionId:r.regionId,tag:r.tag}};
const pairState=(h,g,hId,gId)=>({host:projection(h,gId),guest:projection(g,hId),roster:h.roster,hostPrivate:h.privateProgress,guestPrivate:g.privateProgress});
try{
  const host=(await client('host')).page,guest=(await client('guest')).page;
  await host.evaluate(()=>sharedAvatarTest.seedPrivate('host'));await guest.evaluate(()=>sharedAvatarTest.seedPrivate('guest'));
  const hPrivate=await state(host),gPrivate=await state(guest);
  const persist=page=>page.evaluate(()=>sharedAvatarTest.persistentPrivate());
  const localRegion=page=>page.evaluate(()=>sharedAvatarTest.localRegion());
  const hSave=await persist(host),gSave=await persist(guest);
  assert.ok(hSave.owner&&gSave.owner);assert.notEqual(hSave.owner,gSave.owner);assert.notEqual(hSave.wallet,gSave.wallet);assert.notEqual(hSave.bag.postcard,gSave.bag.postcard);
  await room(host);await click(host,'Host a room');await waitFor(host,()=>!!sharedAvatarTest.state().room,null,90000);
  const code=(await state(host)).room;
  await room(guest);await guest.locator('#netJoinCode').fill(code);await click(guest,'Join');
  await waitFor(host,()=>sharedAvatarTest.state().peers.length===1&&sharedAvatarTest.state().peers[0].open,null,90000);
  await waitFor(guest,()=>sharedAvatarTest.state().peers.length===1&&sharedAvatarTest.state().peers[0].open&&sharedAvatarTest.state().revision>0,null,90000);
  const hId=(await state(host)).id,gId=(await state(guest)).id;
  assert.notEqual(hId,gId);
  assert.equal((await state(host)).peers[0].fixture,'loopback-websocket');
  await waitFor(host,id=>sharedAvatarTest.state().remotes.some(r=>r.id===id),gId);
  await waitFor(guest,id=>sharedAvatarTest.state().remotes.some(r=>r.id===id),hId);
  console.log('PASS actual separate browser room / loopback WebSocket (not PeerJS/WebRTC)');
  await packet(guest,{x:2,z:900,zone:5,token:'guest-sixth'});
  await received(host,'guest-sixth');
  let h=await state(host),r=select(h,gId);
  assert.equal(r.regionId,'test-shared-garden');assert.equal(r.target.zone,5);
  assert.deepEqual([r.target.x,r.target.z],[2,900]);
  assert.equal(h.roster.find(u=>u.id===gId).regionId,'test-shared-garden');
  assert.equal((await guest.evaluate(()=>sharedAvatarTest.own())).regionId,'test-shared-garden');
  await packet(host,{x:3,z:910,zone:5,token:'host-sixth'});
  await received(guest,'host-sixth');let g=await state(guest);
  r=select(g,hId);assert.equal(r.regionId,'test-shared-garden');assert.equal(r.target.zone,5);assert.deepEqual([r.target.x,r.target.z],[3,910]);
  console.log('PASS actual bidirectional sixth-region avatar packets with stable region ID; neither endpoint clamps to Classic zone 4');
  // Establish an accepted host snapshot, then inject only the overflow day
  // via the same application world message. No production clock is modified.
  const baseline=await host.evaluate(()=>sharedAvatarTest.clockFixture('clock-baseline'));
  await waitFor(guest,t=>sharedAvatarTest.state().clockFixture===t,'clock-baseline');
  let clockBefore=await state(guest),hostBefore=await state(host);
  assert.equal(clockBefore.revision,baseline.revision);assert.equal(clockBefore.clock.day,baseline.day);assert.equal(clockBefore.clock.minute,baseline.minute);
  const poisoned=await host.evaluate(()=>sharedAvatarTest.clockFixture('clock-overflow',true));
  assert.equal(poisoned.day,Number.MAX_SAFE_INTEGER);
  await waitFor(guest,t=>sharedAvatarTest.state().clockFixture===t,'clock-overflow');
  let afterPoison=await state(guest);
  assert.equal(afterPoison.revision,clockBefore.revision);assert.deepEqual(afterPoison.clock,clockBefore.clock);
  assert.deepEqual(projection(afterPoison,hId),projection(clockBefore,hId));assert.deepEqual(afterPoison.privateProgress,clockBefore.privateProgress);
  assert.deepEqual((await state(host)).privateProgress,hostBefore.privateProgress);
  const recovery=await host.evaluate(()=>sharedAvatarTest.clockFixture('clock-valid-recovery'));
  await waitFor(guest,t=>sharedAvatarTest.state().clockFixture===t,'clock-valid-recovery');
  const recovered=await state(guest);assert.equal(recovered.revision,recovery.revision);assert.ok(recovered.revision>poisoned.revision);
  assert.equal(recovered.clock.day,recovery.day);assert.equal(recovered.clock.minute,recovery.minute);
  assert.deepEqual(recovered.privateProgress,clockBefore.privateProgress);
  await host.evaluate(()=>sharedAvatarTest.resumeWorld());
  console.log('PASS actual shared clock overflow rejection preserves guest revision and region replica, then valid host clock convergence resumes');
  await packet(guest,{x:2,z:900,zone:5,overrideRegionId:'unknown-region',token:'unknown-guest'});
  await received(host,'unknown-guest');
  h=await state(host);assert.equal(select(h,gId).tag,'guest-sixth');assert.equal(h.roster.find(u=>u.id===gId).tag,'guest-sixth');
  await packet(host,{x:3,z:910,zone:5,overrideRegionId:'wildlands',token:'wrong-host'});
  await received(guest,'wrong-host');
  g=await state(guest);assert.equal(select(g,hId).tag,'host-sixth');assert.equal(select(g,hId).regionId,'test-shared-garden');
  console.log('PASS unknown/mismatched region packets rejected; host roster and both avatar targets untouched');
  // These coordinates are geometrically inside a different known district,
  // but close enough to the claimed one to pass the old tolerance-only gate.
  // Both directions send genuine app state packets over the local socket.
  // Confirm the guest attack's location is actually walkable on the receiver,
  // so a collision rejection cannot accidentally make this assertion pass.
  const sixthPoint=await host.evaluate(()=>sharedAvatarTest.mapPoint(0,880));
  assert.equal(sixthPoint.walkable,true);
  let before=pairState(await state(host),await state(guest),hId,gId);
  await packet(guest,{x:0,z:880,zone:4,token:'contradictory-sixth-guest'});
  await received(host,'contradictory-sixth-guest');
  assert.deepEqual(pairState(await state(host),await state(guest),hId,gId),before,'contradictory stable region must not change either avatar target, host roster or either private state');
  await packet(host,{x:0,z:225,zone:0,legacy:true,token:'contradictory-aviary-host'});
  await received(guest,'contradictory-aviary-host');
  assert.deepEqual(pairState(await state(host),await state(guest),hId,gId),before,'contradictory legacy numeric region must not change either avatar target, host roster or either private state');
  console.log('PASS walkable contradictory region claims rejected in both directions; both targets, roster and personal progress unchanged');
  // Contrast with genuine connector/return-trail coordinates outside the
  // authored footprints. These remain legitimate, even in legacy packets.
  const trailPoint=await host.evaluate(()=>sharedAvatarTest.mapPoint(-68,205));
  assert.deepEqual(trailPoint,{walkable:true,returnTrail:true});
  await packet(guest,{x:-68,z:205,zone:0,token:'valid-return-trail-guest'});
  await received(host,'valid-return-trail-guest');
  h=await state(host);r=select(h,gId);
  assert.deepEqual([r.target.x,r.target.z,r.target.zone],[-68,205,0]);assert.equal(r.regionId,'wildlands');
  assert.equal(h.roster.find(u=>u.id===gId).tag,'valid-return-trail-guest');
  const connectorPoint=await guest.evaluate(()=>sharedAvatarTest.mapPoint(0,208));
  assert.equal(connectorPoint.walkable,true);
  await packet(host,{x:0,z:208,zone:1,legacy:true,token:'valid-connector-host'});
  await received(guest,'valid-connector-host');
  g=await state(guest);r=select(g,hId);
  assert.deepEqual([r.target.x,r.target.z,r.target.zone],[0,208,1]);assert.equal(r.regionId,'great-aviary');
  assert.deepEqual(h.privateProgress,before.hostPrivate);assert.deepEqual(g.privateProgress,before.guestPrivate);
  console.log('PASS real return-trail and legacy connector packets accepted, private progress unchanged');
  await packet(guest,{x:0,z:-18,zone:0,legacy:true,token:'classic-legacy'});
  await received(host,'classic-legacy');
  h=await state(host);assert.equal(select(h,gId).regionId,'wildlands');assert.equal(select(h,gId).target.zone,0);
  assert.equal(h.roster.find(u=>u.id===gId).regionId,'wildlands');
  assert.equal(h.wallet,hPrivate.wallet);assert.deepEqual(h.claims,hPrivate.claims);
  g=await state(guest);assert.equal(g.wallet,gPrivate.wallet);assert.deepEqual(g.claims,gPrivate.claims);
  console.log('PASS legacy Classic numeric-only packet maps exactly; no currency or reward side effects');
  // Re-establish a known sixth-region handoff before an actual abrupt local
  // socket loss. The app itself must recover without cross-copying saves.
  await packet(guest,{x:2,z:900,zone:5,token:'guest-before-disconnect'});await received(host,'guest-before-disconnect');
  await packet(host,{x:3,z:910,zone:5,token:'host-before-disconnect'});await received(guest,'host-before-disconnect');
  const beforeDisconnectHost=await state(host),beforeDisconnectGuest=await state(guest);
  const hRealRegion=await localRegion(host),gRealRegion=await localRegion(guest);
  assert.ok(hRealRegion.id&&gRealRegion.id);assert.notEqual(gRealRegion.id,'test-shared-garden','actual local map region is independent from test avatar packet');
  const disconnected=rooms.get(gId);assert.ok(disconnected?.socket);disconnected.socket.terminate();
  await waitFor(host,()=>sharedAvatarTest.state().role==='host'&&sharedAvatarTest.state().peers.length===0&&sharedAvatarTest.state().remotes.length===0);
  await waitFor(guest,()=>sharedAvatarTest.state().role===''&&sharedAvatarTest.state().peers.length===0&&sharedAvatarTest.state().remotes.length===0);
  h=await state(host);g=await state(guest);
  assert.equal(h.room,code);assert.equal(h.id,hId);assert.equal(h.roster.length,0);assert.equal(g.roster.length,0);assert.equal(g.revision,0);
  assert.deepEqual(h.privateProgress,beforeDisconnectHost.privateProgress);assert.deepEqual(g.privateProgress,beforeDisconnectGuest.privateProgress);
  assert.deepEqual(await persist(host),hSave);assert.deepEqual(await persist(guest),gSave);
  const solo=await guest.evaluate(()=>sharedAvatarTest.soloPacket());
  assert.equal(solo.regionId,gRealRegion.id);assert.equal((await localRegion(host)).id,hRealRegion.id);assert.equal((await localRegion(guest)).id,gRealRegion.id);
  console.log('PASS actual abrupt local socket disconnect: host room stays available, guest returns to solo with real local district and both distinct personal saves intact');
  await packet(guest,{x:4,z:905,zone:5,token:'guest-reconnect'});
  await room(guest);await guest.locator('#netJoinCode').fill(code);await click(guest,'Join');
  await waitFor(host,()=>sharedAvatarTest.state().peers.length===1&&sharedAvatarTest.state().peers[0].open,null,90000);
  await waitFor(guest,()=>sharedAvatarTest.state().peers.length===1&&sharedAvatarTest.state().peers[0].open&&sharedAvatarTest.state().revision>0,null,90000);
  const newGuestId=(await state(guest)).id;assert.notEqual(newGuestId,gId);assert.notEqual(newGuestId,hId);
  await packet(guest,{x:4,z:905,zone:5,token:'guest-reconnected-state'});await received(host,'guest-reconnected-state');
  await packet(host,{x:5,z:915,zone:5,token:'host-recovered-state'});await received(guest,'host-recovered-state');
  h=await state(host);g=await state(guest);
  assert.equal(h.id,hId);assert.equal(h.room,code);assert.ok(h.revision>beforeDisconnectHost.revision);assert.ok(g.revision>beforeDisconnectGuest.revision);
  assert.equal(h.remotes.length,1);assert.equal(g.remotes.length,1);assert.equal(h.roster.length,1);assert.ok(!select(h,gId));
  r=select(h,newGuestId);assert.equal(r.regionId,'test-shared-garden');assert.deepEqual([r.target.x,r.target.z,r.target.zone],[4,905,5]);
  r=select(g,hId);assert.equal(r.regionId,'test-shared-garden');assert.deepEqual([r.target.x,r.target.z,r.target.zone],[5,915,5]);
  assert.deepEqual(await persist(host),hSave);assert.deepEqual(await persist(guest),gSave);
  console.log('PASS reconnect to original host room creates a new guest identity, removes stale avatar and restores fresh host world/region targets; personal saves remain separate');
  await room(guest);await click(guest,'Leave shared visit');
  await waitFor(host,()=>sharedAvatarTest.state().peers.length===0&&sharedAvatarTest.state().remotes.length===0);
  h=await state(host);g=await state(guest);
  assert.equal(h.role,'host');assert.equal(h.roster.length,0);assert.equal(g.role,'');assert.equal(g.remotes.length,0);
  assert.deepEqual(await persist(host),hSave);assert.deepEqual(await persist(guest),gSave);
  assert.equal((await guest.evaluate(()=>sharedAvatarTest.soloPacket())).regionId,gRealRegion.id);
  await room(host);await click(host,'Leave shared visit');
  await waitFor(host,()=>sharedAvatarTest.state().role===''&&sharedAvatarTest.state().peers.length===0&&sharedAvatarTest.state().remotes.length===0);
  assert.equal((await host.evaluate(()=>sharedAvatarTest.soloPacket())).regionId,hRealRegion.id);
  assert.deepEqual(await persist(host),hSave);assert.deepEqual(await persist(guest),gSave);
  console.log('PASS graceful departure returns both clients to solo, clears all remote replicas and preserves separate persisted saves and real map regions');
  assert.deepEqual(errors,[]);
}catch(e){console.error('Avatar network regression failure',e,errors);for(const browser of browsers)for(const ctx of browser.contexts())for(const page of ctx.pages())console.error('State',await state(page).catch(e=>e.message));throw e}
finally{await Promise.all(browsers.map(browser=>browser.close()));for(const c of wsServer.clients)c.terminate();await new Promise(ok=>wsServer.close(ok));server.closeAllConnections();await new Promise(ok=>server.close(ok))}
console.log('PASS all six-region avatar loopback regression assertions; local resources closed');
process.exit(0);
