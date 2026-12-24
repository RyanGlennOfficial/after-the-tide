// Actual independent browser clients, local WebSocket transport, stable venue ID
// with different authored sixth-region geometry. Host reservation/actions staged
// through actual reservation manager, snapshot, room and replica pipeline; no
// public WebRTC or real production map replacement claim.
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
const root=process.env.RATLAW_QA_SOURCE?resolve(process.env.RATLAW_QA_SOURCE)+sep:fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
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
  const regionId='future-shared-rest-garden',venueId='venue.routine.'+regionId+'.garden-rest.0';
  let actor, sent=null;
  window.sharedVenueTest={
    install(which){
      const i=zones.length,a=which==='host'?874:894;
      const v={id:regionId,a,b:a+70,w:31,y:15,theme:'garden',name:'Shared Rest Garden',budget:1,population:{routines:true,schedule:false}};
      zones.push(v);
      worldGraph.registerRegion({id:v.id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:v.y}});
      const p=new THREE.Group();scene.add(p);groups.push(p);courtPlans[i]=[{center:a+36,name:'Fixture garden court'}];
      rectangle(p,mats.grass,0,v.y,a+35,62,70);rectangle(p,mats.path,0,v.y+.025,a+35,10,70);
      if(!admission)admission={name:'Shared venue tester',issued:new Date().toISOString(),legacy:false,complimentary:true};
      arrivalSequence=null;started=true;closePanel();keys.clear();
      actor=person(p,i,0,a+35,'Mira','Visitor',1851,[[0,a+35],[0,a+39]],['I enjoy the garden.']);
      buildLivingWorld([i]);
      if(!actor.activityProfile||!actor.routine)throw Error('Routine actor was not enrolled');
      const target=activityTargets.getTarget(venueId);if(!target)throw Error('Missing authored garden target');
      actor.g.position.set(target.point[0],v.y,target.point[1]);
      actor.route=[];actor.pause=Infinity;
      // Keep automatic local replanning from replacing this deterministic scenario.
      routineNext=Infinity;
      x=0;z=a+36;zone=i;cameraUpdate();
      return this.state();
    },
    room(){multiplayerPanel()},
    hostWork(){
      const target=activityTargets.getTarget(venueId),venue=venueRegistry.getVenue(venueId);
      const now=Math.floor(routineAbsoluteMinute());
      const booking=activityReservations.reserve({actorId:actor.identityId,planningWindowId:'qa.shared-anchor',venueId,capacity:venue.capacity,nowMinute:now,arrivalBufferMinutes:0,activityDurationMinutes:60});
      if(booking.status!=='reserved')throw Error('Fixture reservation failed: '+booking.status);
      const id=booking.reservation.id;
      if(!activityReservations.arrive(id,now).ok||!activityReservations.start(id,now).ok)throw Error('Fixture reservation did not start');
      let [ax,az]=target.point;
      let r=actor.routine;r.state='working';r.task='rest';r.target={pt:[ax+.5,az+.25],face:target.face,task:'rest',activityId:target.activityId,venueId};
      r.reservationId=id;r.reservationStartMinute=booking.reservation.startMinute;r.plannedWindowId='qa.shared-anchor';
      actor.g.position.set(ax+.75,zones[actor.zone].y,az+.5);actor.g.rotation.y=.35;
      actor.route=[];actor.pause=Infinity;actor.routinePose='rest';
      // Captured packet is produced by the real host snapshot builder and sent
      // over the existing room connection exactly as an ordinary world packet.
      const packet=netWorldSnapshot();sent=packet.npcActivities.actors.find(a=>a.actorId===actor.identityId);netBroadcast(packet);
      return this.state();
    },
    state(){
      const t=activityTargets.getTarget(venueId),r=actor?.routine;
      return {role:netRole,room:netRoomCode,id:netSelfId,revision:netWorldRevision,peers:[...netConnections.values()].map(c=>({peer:c.peer,open:c.open,fixture:c.testTransport})),
        actorId:actor?.identityId,zone:actor?.zone,region:actor?.homeRegionId,anchor:t?.point,face:t?.face,target:r?.target,state:r?.state,pose:actor?.routinePose,
        network:actor?.networkTarget,point:actor?.g.position.toArray(),reservationId:r?.reservationId,booking:r?.reservationId?(netRole==='guest'?activityReservationReplica:activityReservations).get(r.reservationId):null,
        sent,wallet,claims:Object.keys(rewardClaims).sort(),walkable:t?valid(...t.point):false};
    },
    settle(){let t=performance.now();for(let j=0;j<15;j++){t+=100;networkTick(t)}return this.state()}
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
  await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.sharedVenueTest,{},{timeout:150000,polling:200});
  console.log(name+' arrival',await page.evaluate(()=>({ready:document.readyState,boot:window.RatlawBoot?.status()})));
  await page.locator('#enter').evaluate(el=>{if(el.disabled||el.offsetParent===null)throw Error('Enter not visible');el.click()});await page.keyboard.press('Escape');
  await page.locator('#intro').waitFor({state:'hidden',timeout:40000});
  await page.evaluate(n=>sharedVenueTest.install(n),name);console.log('PASS '+name+' independent real game boot');return {context,page};
}
const state=page=>page.evaluate(()=>sharedVenueTest.state());
const click=async(page,name)=>{const btn=page.getByRole('button',{name,exact:true});await btn.waitFor({state:'visible',timeout:90000});await btn.evaluate(el=>{if(el.disabled)throw Error('control disabled');el.click()});};
const room=page=>page.evaluate(()=>sharedVenueTest.room());
const waitFor=(page,fn,arg=null,timeout=45000)=>page.waitForFunction(fn,arg,{timeout,polling:200});
try{
  const host=(await client('host')).page,guest=(await client('guest')).page;
  const hPrivate=await state(host),gPrivate=await state(guest);
  assert.equal(hPrivate.actorId,gPrivate.actorId);assert.equal(hPrivate.region,'future-shared-rest-garden');
  assert.equal(hPrivate.walkable,true);assert.equal(gPrivate.walkable,true);
  assert.notDeepEqual(hPrivate.anchor,gPrivate.anchor);
  await room(host);await click(host,'Host a room');await waitFor(host,()=>!!sharedVenueTest.state().room,null,90000);
  const code=(await state(host)).room;
  await room(guest);await guest.locator('#netJoinCode').fill(code);await click(guest,'Join');
  await waitFor(host,()=>sharedVenueTest.state().peers.length===1&&sharedVenueTest.state().peers[0].open,null,90000);
  await waitFor(guest,()=>sharedVenueTest.state().peers.length===1&&sharedVenueTest.state().peers[0].open&&sharedVenueTest.state().revision>0,null,90000);
  const h=await host.evaluate(()=>sharedVenueTest.hostWork()),row=h.sent;
  assert.equal(h.peers[0].fixture,'loopback-websocket');assert.equal(row.reservationId,h.reservationId);
  assert.deepEqual([row.anchorX,row.anchorZ],h.anchor);assert.equal(row.regionId,h.region);assert.equal(h.booking.state,'active');assert.equal(row.state,'working');
  await waitFor(guest,id=>{const s=sharedVenueTest.state();return s.reservationId===id&&s.booking?.state==='active'&&s.state==='working'},h.reservationId,90000);
  const g=await guest.evaluate(()=>sharedVenueTest.settle());
  const dx=g.anchor[0]-h.anchor[0],dz=g.anchor[1]-h.anchor[1],close=(a,b)=>Math.abs(a-b)<.08;
  assert.deepEqual(g.booking,h.booking);
  assert.equal(g.target.venueId,row.venueId);assert.equal(g.pose,'rest');assert.equal(g.reservationId,h.reservationId);
  assert.ok(close(g.target.pt[0],row.targetX+dx)&&close(g.target.pt[1],row.targetZ+dz));
  assert.deepEqual(g.target.face,g.face);
  assert.ok(close(g.network.x,row.x+dx)&&close(g.network.z,row.z+dz));
  assert.ok(close(g.point[0],g.network.x)&&close(g.point[2],g.network.z));assert.equal(g.point[1],15);
  assert.equal(g.wallet,gPrivate.wallet);assert.deepEqual(g.claims,gPrivate.claims);
  assert.equal(h.wallet,hPrivate.wallet);assert.deepEqual(h.claims,hPrivate.claims);
  console.log('PASS actual loopback room host packet carries authored anchor, reservation survives moved local geometry, target and actor offsets/pose relocate and settle, private progress unchanged',JSON.stringify({host:h.anchor,guest:g.anchor,hostPose:[row.x,row.z],guestPose:g.point,reservation:h.reservationId}));
  assert.deepEqual(errors,[]);
}catch(e){console.error('Venue relocation network regression failure',e,errors);for(const browser of browsers)for(const ctx of browser.contexts())for(const page of ctx.pages())console.error('State',await state(page).catch(e=>e.message));throw e}
finally{await Promise.all(browsers.map(browser=>browser.close()));for(const c of wsServer.clients)c.terminate();await new Promise(ok=>wsServer.close(ok));server.closeAllConnections();await new Promise(ok=>server.close(ok))}
process.exit(0);
