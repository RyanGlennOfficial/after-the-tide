// Actual private-room ownership with independently launched real clients and local
// WebSocket transport. This tests remote avatar projection and room state, not
// native PeerJS/WebRTC or production map replacement.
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
  let rosterProbe=null,rosterCount=0,worldProbe=null,receivedProbe=null,holdWorld=false,privateAutoQueue=null;
  let observedTicks=0,observedSeconds=0;
  function observeActualMiniatureTicks(){
    if(!dollhouseWorld||!lanternRoomReturn||netPeer||netRole)throw Error('Expected actual private miniature world');
    const view=dollhouseWorld,original=view.tick;view.tick=(dt)=>{
      observedTicks++;observedSeconds+=dt;
      const value=original(dt),q=view.snapshot().queue;
      if(q.active?.automatic===true&&!privateAutoQueue)privateAutoQueue=structuredClone(q);
      return value;
    };
  }
  const originalPublish=netWorldPublish;netWorldPublish=()=>{if(!holdWorld)return originalPublish()};
  const originalReceive=netReceive;
  netReceive=(conn,msg)=>{if(msg?.type==='roster'){rosterProbe=structuredClone(msg.users);rosterCount++}if(msg?.type==='world')worldProbe=Object.keys(msg);if(msg?.user?.privacyFixtureProbe||msg?.privacyFixtureProbe)receivedProbe=msg.user?.privacyFixtureProbe||msg.privacyFixtureProbe;return originalReceive(conn,msg)};
  function saveFields(){if(!saveLife())throw Error('Test save refused');const record=decodeSaveRecord(localStorage.getItem('after-the-tide-life-v1'));if(!record.ok)throw Error('Test save unreadable');const s=record.data;return {owner:record.owner.id,roomDecor:s.roomDecor,dollhouse:s.dollhouse,playerCar:s.playerCar,wallet:s.wallet,bag:s.bag,claims:s.rewardClaims}}
  window.privacyTest={
    install(){if(!admission)admission={name:'Isolated room tester',issued:new Date().toISOString(),legacy:false,complimentary:true};arrivalSequence=null;closePanel();return saveFields()},
    openDesk(){if(lanternRoomReturn)throw Error('Must be outside first');jump(lanternRoom.i);const d=lanternRoom.desk,q=[[d.x,d.z],[d.x,d.z-1],[d.x,d.z+1],[d.x-1,d.z],[d.x+1,d.z]].find(p=>valid(...p));if(!q)throw Error('No existing valid desk approach');[x,z]=q;zone=d.zone;cameraUpdate();hotelPanel();return [...q]},
    atDecor(){const a=lanternRoom.graph.getAnchor(ROOM_DECOR_CONTROL.id);[x,z]=[a.position.x,a.position.z];yaw=Math.PI;cameraUpdate();return guestRoomTarget()?.kind},
    atTable(){const a=lanternRoom.graph.getAnchor(DOLLHOUSE_IDS.returnAnchor);[x,z]=[a.position.x,a.position.z];yaw=Math.PI;cameraUpdate();return guestRoomTarget()?.kind},
    observeActualMiniatureTicks,
    miniatureState(){const view=dollhouseWorld?.snapshot();return {active:!!view,worldAutonomy:dollhouseState?.worldAutonomy,queue:view?.queue||null,viewAutonomy:view?.autonomyEnabled,selected:view?.selected,actors:view?.actors,mode:dollhouseState?.mode,minute:dollhouseState?.minute,residents:dollhouseState?.residents,visibility:document.visibilityState,panelHidden:document.getElementById('panel').hidden,observedTicks,observedSeconds,captured:!!privateAutoQueue}},
    capturePrivateQueue(){if(!lanternRoomReturn||!dollhouseWorld||netRole||netPeer)throw Error('Automatic test queue must be private');const q=privateAutoQueue;if(q?.active?.automatic!==true)throw Error('No actual auto action observed by original frame tick');return {automatic:q.active.automatic,kind:q.active.kind,residentId:q.active.residentId}},
    seedPrivateEasel(wall){if(!lanternRoomReturn||netPeer||netRole)throw Error('Private fixture setup only in solo room');const cellId=wall==='west'?'dollhouse.lot.home.easel-yard':'dollhouse.lot.home.easel-porch',rotation=wall==='west'?1:2;const next=setDollhouseEaselPlacement(dollhouseState,{cellId,rotation});if(!next||!commitDollhouse(next))throw Error('Private fixture easel purchase/save failed');const residentId=next.residents[0]?.id;if(!residentId)throw Error('Private easel setup missing resident');if(wall==='east'){const trained=paintAtDollhouseEasel(next,residentId,next.residents[0].location);if(!trained||!commitDollhouse(trained))throw Error('Private fixture painting practice/save failed');}return {cellId,rotation,credits:next.credits,paintingXP:dollhouseState.skills.find(row=>row.residentId===residentId)?.painting}},
    atDoor(){x=lanternRoom.cx;z=lanternRoom.cz+2.6;yaw=0;cameraUpdate();return guestRoomTarget()?.kind},
    gardenApproach(){if(!lanternCirculationActive)throw Error('Open the solo foyer first');x=lanternCirculation.cx+2.65;z=lanternCirculation.cz-2.8;yaw=Math.PI;pitch=0;cameraUpdate();if(!lanternCirculationPoint(x,z))throw Error('Invalid actual landing approach');return guestRoomTarget()?.kind},
    gardenExit(){yaw=0;pitch=0;cameraUpdate();return guestRoomTarget()?.kind},
    exteriorReturn(){return leaveLanternGuestRoom(true)},
    room(){multiplayerPanel()},saveFields,
    state(){return {role:netRole,room:netRoomCode,id:netSelfId,revision:netWorldRevision,privateRoom:!!lanternRoomReturn,garden:lanternGardenActive,miniature:!!dollhouseWorld,position:{x,z,zone},carOwner:playerCarState?.owner?.id,
      peers:[...netConnections.values()].map(c=>({peer:c.peer,open:c.open,fixture:c.testTransport})),roster:[...netUsers.values()].map(u=>structuredClone(u)),remotes:[...remotePlayers.values()].map(r=>({id:r.id,state:structuredClone(r.state),target:{...r.target},visible:r.g.visible})),wireRoster:rosterProbe,rosterCount,worldKeys:worldProbe,receivedProbe,sharedDiscoveries:[...netWorldShared]}},
    denyPrivateWhileShared(){return {foyer:enterLanternCirculation(),room:enterLanternGuestRoom(),garden:enterLanternGardenRoom(),miniature:enterDollhouseWorld()}},
    injectExtras(){const own=netOwnState(),fields=saveFields();const privateEasel=fields.dollhouse?.build?.easel;netSend(restPartner(),{type:'state',user:{...own,privacyFixtureProbe:'extra-fields',...fields,easel:privateEasel,furniture:fields.dollhouse?.build,actions:[{kind:'paint',residentId:fields.dollhouse?.residents?.[0]?.id}],worldAutonomy:fields.dollhouse?.worldAutonomy,residentAutonomy:fields.dollhouse?.residents?.[0]?.autonomy,automatic:privateAutoQueue?.active?.automatic,actionQueue:privateAutoQueue,autonomousState:{queue:privateAutoQueue,enabled:fields.dollhouse?.worldAutonomy},skills:fields.dollhouse?.skills,paintingSkill:fields.dollhouse?.skills?.[0]?.painting,economy:{credits:fields.dollhouse?.credits},fishing:{fixtureSession:'private-fishing'},vehicle:{fixtureKey:'private-vehicle'}}})},
    sendRosterProbe(){if(netRole!=='host')throw Error('Host only');const own=netOwnState();netBroadcast({type:'roster',privacyFixtureProbe:'phantom-roster',users:[own,{...own,id:'fixture-phantom',seated:true},...netUsers.values()]})},
    sendPublicRoster(){netRoster()},
    discoveryProbe(kind){if(netRole!=='host')throw Error('Host only');holdWorld=true;const known=amenities.filter(o=>['secretRoom','secret','letter'].includes(o.kind)).map(o=>o.id);if(known.length<2)throw Error('Public discovery fixtures missing');const msg=netWorldSnapshot();msg.privacyFixtureProbe=kind;if(kind==='discovery-baseline')msg.discoveries=[known[0]];else if(kind==='discovery-malformed')msg.discoveries={privateEasel:'dollhouse.lot.home.easel-yard'};else msg.discoveries=[known[1],'dollhouse.lot.home.easel-yard','player.private','fishing.session.private','vehicle.private'];netBroadcast(msg);return {revision:msg.revision,known}},
    resumeWorld(){holdWorld=false},
    rejectPrivateDiscovery(){const before=[...netWorldShared];netWorldDiscover('dollhouse.lot.home.easel-yard');return {before,after:[...netWorldShared]}}

  };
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
  await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.privacyTest,{},{timeout:150000,polling:200});
  console.log(name+' arrival',await page.evaluate(()=>({ready:document.readyState,boot:window.RatlawBoot?.status()})));
  await page.locator('#enter').evaluate(el=>{if(el.disabled||el.offsetParent===null)throw Error('Enter not visible');el.click()});await page.keyboard.press('Escape');
  await page.locator('#intro').waitFor({state:'hidden',timeout:40000});
  await page.evaluate(()=>privacyTest.install());console.log('PASS '+name+' independent real game boot');return {context,page};
}
const state=page=>page.evaluate(()=>privacyTest.state());
const click=async(page,name)=>{const btn=page.getByRole('button',{name,exact:true});await btn.waitFor({state:'visible',timeout:90000});await btn.evaluate(el=>{if(el.disabled)throw Error('control disabled');el.click()});};
const room=page=>page.evaluate(()=>privacyTest.room());
const waitFor=(page,fn,arg=null,timeout=45000)=>page.waitForFunction(fn,arg,{timeout,polling:200});
const privateKeys=['owner','roomDecor','dollhouse','playerCar','wallet','bag','claims','privacyFixtureProbe','easel','furniture','actions','economy','fishing','vehicle','worldAutonomy','residentAutonomy','automatic','actionQueue','autonomousState','skills','paintingSkill'];
const publicOnly=row=>assert.ok(privateKeys.every(k=>!Object.hasOwn(row,k)),'private keys must never reach replica/roster');
const readSave=page=>page.evaluate(()=>privacyTest.saveFields());
const ui=async(page,locator)=>{await locator.waitFor({state:'visible',timeout:90000});await locator.evaluate(el=>{if(el.disabled||el.offsetParent===null)throw Error('Private UI unavailable');el.click()})};
async function makePrivate(page,name,wall){
  const outside=await page.evaluate(()=>privacyTest.openDesk());await click(page,'Visit your private guest room');
  assert.equal((await state(page)).privateRoom,true);
  assert.equal(await page.evaluate(()=>privacyTest.atDecor()),'roomDecor');await page.keyboard.press('e');await click(page,'Display framed sign on the '+wall+' wall');
  await page.keyboard.press('Escape');assert.equal(await page.evaluate(()=>privacyTest.atTable()),'dollhouse');await page.keyboard.press('e');await click(page,'Household controls');
  await page.getByPlaceholder('Name',{exact:true}).fill(name);await click(page,'Create resident');
  if(wall==='east'){
    // Actual private UI preference and a normal physics queue: advance the
    // existing solo miniature clock, enable free will, capture the automatic
    // action from the live view, then dispose that view before joining a room.
    await click(page,'Enable calendar-step clock');for(let i=0;i<6;i++)await click(page,'Advance one hour');
    await page.keyboard.press('Escape');await page.getByRole('heading',{name:'Dollhouse · Miniature Ratlaw'}).waitFor({state:'hidden',timeout:45000});
    await page.keyboard.press('n');await page.evaluate(()=>privacyTest.observeActualMiniatureTicks());
    const before=await page.evaluate(()=>privacyTest.miniatureState());console.log('Actual private autonomy before enable',before);
    assert.equal(before.active,true);assert.equal(before.panelHidden,true);assert.equal(before.worldAutonomy,false);assert.equal(before.viewAutonomy,false);assert.equal(before.mode,'calendar-step');assert.equal(before.residents[0].needs.hunger,32);assert.equal(before.residents[0].autonomy,true);assert.equal(before.selected,before.residents[0].id);
    const enable=page.getByRole('button',{name:'Enable free will',exact:true});await enable.waitFor({state:'visible',timeout:90000});await enable.click({force:true});
    const after=await page.evaluate(()=>privacyTest.miniatureState());console.log('Actual private autonomy after enable',after);assert.equal(after.worldAutonomy,true);assert.equal(after.viewAutonomy,true);
    try{await waitFor(page,()=>privacyTest.miniatureState().captured,null,60000)}catch(error){console.error('Actual private autonomy timeout diagnostics',await page.evaluate(()=>privacyTest.miniatureState()));throw error;}
    const captured=await page.evaluate(()=>privacyTest.capturePrivateQueue());assert.equal(captured.automatic,true);assert.ok(captured.residentId);
    console.log('PASS actual private free-will control and automatic physical queue captured only in fixture-local memory');
    await page.keyboard.press('Escape');await waitFor(page,()=>!privacyTest.miniatureState().active);
    assert.equal((await page.evaluate(()=>privacyTest.miniatureState())).queue,null);
  }else await click(page,'Back to guest room');
  const easel=await page.evaluate(w=>privacyTest.seedPrivateEasel(w),wall);console.log('Fixture-only actual solo state-service easel purchase/setup and guest painting XP practice (no park reward injected)',easel);
  let saved=await readSave(page);assert.equal(saved.dollhouse.version,18);assert.equal(saved.dollhouse.worldAutonomy,wall==='east');assert.equal(Object.hasOwn(saved.dollhouse,'actionQueue'),false);assert.deepEqual(saved.dollhouse.build.easel.placement,{cellId:easel.cellId,rotation:easel.rotation});assert.equal(saved.dollhouse.credits,easel.credits);assert.equal(easel.paintingXP,wall==='east'?10:0);assert.deepEqual(saved.dollhouse.skills,[{residentId:saved.dollhouse.residents[0].id,painting:easel.paintingXP}]);assert.equal(saved.dollhouse.residents[0].name,name);assert.equal(saved.roomDecor.placement,'room.lantern-inn.wall-'+wall);assert.equal(saved.playerCar.owner.id,saved.owner);
  await room(page);await click(page,'Host a room');let s=await state(page);assert.equal(s.role,'');assert.equal(s.peers.length,0);assert.equal(s.privateRoom,true);
  await page.keyboard.press('Escape');assert.equal(await page.evaluate(()=>privacyTest.atDoor()),'guestRoomExit');await page.keyboard.press('e');
  s=await state(page);assert.equal(s.privateRoom,false);assert.deepEqual([s.position.x,s.position.z],outside);return saved;
}
try{
  // Prepare the guest's normal private miniature animation before launching
  // the host browser, avoiding two competing software WebGL renderers while
  // the private action runs. The shared step still uses two independent clients.
  const guest=(await client('guest')).page,guestSave=await makePrivate(guest,'Bea','east');
  const host=(await client('host')).page,hostSave=await makePrivate(host,'Ari','west');
  assert.notEqual(hostSave.owner,guestSave.owner);assert.notEqual(hostSave.playerCar.id,guestSave.playerCar.id);assert.notDeepEqual(hostSave.roomDecor,guestSave.roomDecor);assert.notDeepEqual(hostSave.dollhouse.build.easel.placement,guestSave.dollhouse.build.easel.placement);assert.equal(hostSave.dollhouse.worldAutonomy,false);assert.equal(guestSave.dollhouse.worldAutonomy,true);assert.equal(hostSave.dollhouse.skills[0].painting,0);assert.equal(guestSave.dollhouse.skills[0].painting,10);
  console.log('PASS distinct actual solo room decor, miniature residents and own-car records; hosting denied while private room active');
  // Garden door setup is an explicit test-only position at the existing safe
  // upper landing; the real foyer and E enter/exit handlers still run.
  await host.evaluate(()=>privacyTest.openDesk());await click(host,'Enter the Inn foyer');assert.equal(await host.evaluate(()=>privacyTest.gardenApproach()),'hotelGardenRoom');await host.keyboard.press('e');assert.equal((await state(host)).garden,true);
  await room(host);await click(host,'Host a room');assert.equal((await state(host)).role,'');assert.equal((await state(host)).peers.length,0);assert.equal((await state(host)).garden,true);
  await host.keyboard.press('Escape');assert.equal(await host.evaluate(()=>privacyTest.gardenExit()),'guestRoomExit');await host.keyboard.press('e');assert.equal((await state(host)).garden,false);assert.ok(await host.evaluate(()=>privacyTest.exteriorReturn()));assert.equal((await state(host)).privateRoom,false);
  console.log('PASS actual Garden Room private activation denies hosting, then actual door exits to landing and safe exterior return');
  await room(host);await click(host,'Host a room');await waitFor(host,()=>!!privacyTest.state().room,null,90000);const code=(await state(host)).room;
  await room(guest);await guest.locator('#netJoinCode').fill(code);await click(guest,'Join');
  await waitFor(host,()=>privacyTest.state().peers.length===1&&privacyTest.state().peers[0].open&&privacyTest.state().remotes.length===1,null,90000);
  await waitFor(guest,()=>privacyTest.state().peers.length===1&&privacyTest.state().peers[0].open&&privacyTest.state().revision>0&&privacyTest.state().remotes.length===1,null,90000);
  const hId=(await state(host)).id,gId=(await state(guest)).id;
  for(const page of [host,guest]){const s=await state(page);assert.equal(s.privateRoom,false);assert.equal(s.garden,false);assert.equal(s.miniature,false);s.remotes.forEach(r=>publicOnly(r.state));s.roster.forEach(publicOnly);assert.ok(s.peers.every(p=>p.fixture==='loopback-websocket'));assert.deepEqual(await page.evaluate(()=>privacyTest.denyPrivateWhileShared()),{foyer:false,room:false,garden:false,miniature:false});}
  console.log('PASS local shared game denies personal foyer/room/Garden/miniature entry and exposes only public avatar state');
  await guest.evaluate(()=>privacyTest.injectExtras());await waitFor(host,()=>privacyTest.state().receivedProbe==='extra-fields');
  let hs=await state(host);assert.equal(hs.roster.length,1);assert.equal(hs.remotes.length,1);publicOnly(hs.roster[0]);publicOnly(hs.remotes[0].state);assert.equal(hs.remotes[0].id,gId);
  const rosterBefore=(await state(guest)).rosterCount;await host.evaluate(()=>privacyTest.sendPublicRoster());await waitFor(guest,p=>privacyTest.state().rosterCount>p.count&&privacyTest.state().wireRoster?.some(u=>u.id===p.id),{id:gId,count:rosterBefore});
  let gs=await state(guest);gs.wireRoster.forEach(publicOnly);assert.ok(privateKeys.every(k=>!gs.worldKeys.includes(k)));
  await host.evaluate(()=>privacyTest.sendRosterProbe());await waitFor(guest,()=>privacyTest.state().receivedProbe==='phantom-roster');gs=await state(guest);assert.equal(gs.remotes.length,1);assert.equal(gs.remotes[0].id,hId);
  assert.deepEqual(await readSave(host),hostSave);assert.deepEqual(await readSave(guest),guestSave);
  console.log('PASS deliberately injected synthetic private payload including captured automatic queue and nonzero painting XP is stripped, actual outgoing roster contains no private fields, third avatar suppressed, both distinct autonomy saves unchanged');
  const ownDiscovery=await host.evaluate(()=>privacyTest.rejectPrivateDiscovery());assert.deepEqual(ownDiscovery.after,ownDiscovery.before);
  const baseline=await host.evaluate(()=>privacyTest.discoveryProbe('discovery-baseline'));
  await waitFor(guest,()=>privacyTest.state().receivedProbe==='discovery-baseline');gs=await state(guest);assert.equal(gs.revision,baseline.revision);assert.deepEqual(gs.sharedDiscoveries,[baseline.known[0]]);
  const malformed=await host.evaluate(()=>privacyTest.discoveryProbe('discovery-malformed'));
  await waitFor(guest,()=>privacyTest.state().receivedProbe==='discovery-malformed');gs=await state(guest);assert.equal(gs.revision,malformed.revision);assert.deepEqual(gs.sharedDiscoveries,[baseline.known[0]]);
  const recovery=await host.evaluate(()=>privacyTest.discoveryProbe('discovery-recovery'));
  await waitFor(guest,()=>privacyTest.state().receivedProbe==='discovery-recovery');gs=await state(guest);assert.equal(gs.revision,recovery.revision);assert.deepEqual(gs.sharedDiscoveries,[recovery.known[1]]);
  assert.deepEqual(await readSave(host),hostSave);assert.deepEqual(await readSave(guest),guestSave);
  await host.evaluate(()=>privacyTest.resumeWorld());
  console.log('PASS malformed world discovery payload preserves last public view, valid later snapshot converges and private easel/vehicle/fishing IDs are excluded from shared state');
  await room(guest);await click(guest,'Leave shared visit');await waitFor(host,()=>privacyTest.state().peers.length===0&&privacyTest.state().remotes.length===0);
  await room(host);await click(host,'Leave shared visit');await waitFor(host,()=>privacyTest.state().role==='');
  assert.deepEqual(await readSave(host),hostSave);assert.deepEqual(await readSave(guest),guestSave);assert.deepEqual(errors,[]);
  console.log('PASS disconnect/solo leaves no remote avatars and preserves both personal room/Dollhouse/car records');
}catch(e){console.error('Private room protocol regression failure',e,errors);throw e}
finally{await Promise.all(browsers.map(browser=>browser.close()));for(const c of wsServer.clients)c.terminate();await new Promise(ok=>wsServer.close(ok));server.closeAllConnections();await new Promise(ok=>server.close(ok))}
console.log('PASS all actual local room privacy assertions, local resources closed');process.exit(0);
