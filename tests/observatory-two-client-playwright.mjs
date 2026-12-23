// MG-142 independent browser clients: genuine local PeerJS by default, or
// explicit test-only loopback WebSocket fallback for application-layer gameplay.
// Neither mode uses public signaling, external relays or live external feeds.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve,dirname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import http from 'node:http';
import {randomUUID} from 'node:crypto';
const require=createRequire(import.meta.url),{chromium}=require('playwright'),
  express=require('express'),{ExpressPeerServer}=require('peer'),{WebSocketServer}=require('ws');
const transport=process.env.RATLAW_TEST_TRANSPORT==='ws'?'ws':'peerjs';
const root=fileURLToPath(new URL('../',import.meta.url)),three=dirname(dirname(require.resolve('three')))+sep;
const cdn='https://cdn.jsdelivr.net/npm/three@0.170.0/';
const fixture=()=>{
  renderVisit=()=>camera.updateMatrixWorld(); // after actual boot frame; CPU bounded in two clients
  const originalEnsure=netEnsureScript;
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
  netEnsureScript=async()=>{if(window.RatlawTestTransport==='ws')return TestPeer;const PeerCtor=await originalEnsure();return function LocalPeer(){return new PeerCtor({host:location.hostname,port:Number(location.port),path:'/peerjs/',secure:false,config:{iceServers:[]}})}};
  const originalSend=netSend; let lastWorld=null;
  netSend=(conn,msg)=>{if(msg?.type==='world'&&conn?.open)lastWorld=structuredClone(msg);return originalSend(conn,msg)};
  window.obsTwo={
    open(){if(!admission)admission={name:'Test Visitor',issued:new Date().toISOString(),legacy:false,complimentary:true};jump(4);eyepiecePanel();},
    prepare(){routineTick=()=>{};
      for(const o of people.filter(o=>o.zone===4&&o.role==='Visitor')){
        if(o.npcConversation||o.npcSharedOuting||o.phoneInvitation||o.seated||o.returnLegs||scheduledEventForActor(o)||(o.job&&questStates[o.job.id]&&!completed[o.job.id]))continue;
        if(o.routine){if(o.routine.reservationId)activityReservations.release(o.routine.reservationId,'fixture-idle');o.routine.reservationId='';o.routine.state='waiting';o.routine.target=null;o.routine.until=0;}
        if(!o.route?.length&&o.patrolRoute?.length){const from=[o.g.position.x,o.g.position.z],to=o.patrolRoute[0],route=routeTo(4,from,to);if(route.length){o.route=route;o.routeIndex=0}}
      }
    },
    state(){return {role:netRole,id:netSelfId,code:netRoomCode,status:netStatus,connection:netConnectionState,
      connections:[...netConnections.values()].map(c=>({peer:c.peer,open:c.open,rtc:c.peerConnection?.connectionState,ice:c.peerConnection?.iceConnectionState,fixture:c.testTransport||null})),
      remote:[...remotePlayers.keys()],worldRevision:netWorldRevision,observatoryRevision:netObservatoryRevision,
      shift:observatoryHostSaveRecord(),resuming:!!observatoryHostShift?.resuming,stats:{...observatoryHostStats},
      staged:people.filter(o=>o.observatoryHostGuest).map(o=>o.identityId),
      replicas:people.filter(o=>o.networkObservatoryGuest).map(o=>({id:o.identityId,state:o.networkObservatoryGuest.state,controlled:o.networkControlled,x:o.networkTarget?.x,z:o.networkTarget?.z})),
      lastWorld:lastWorld?.observatoryGuests||null,worldKeys:lastWorld?Object.keys(lastWorld):[],
      centered:scopeCentered()?.id,slewing:!!slew,toast:$('toast').textContent};},
    room(){multiplayerPanel()},
    aim(){const o=skyTargets.find(o=>o.id===observatoryHostShift.targetIds[observatoryHostShift.index]);aimScope(o.az,o.el)}
  };
};
const app=express(),server=http.createServer(app);
if(transport==='peerjs')app.use('/peerjs',ExpressPeerServer(server,{path:'/',allow_discovery:false}));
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
  await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.obsTwo,{},{timeout:150000,polling:200});
  console.log(name+' arrival',await page.evaluate(()=>({url:location.href,ready:document.readyState,intro:!!document.getElementById('intro'),button:!!document.getElementById('enter'),hidden:document.getElementById('intro')?.hidden,boot:window.RatlawBoot?.status()})));await page.locator('#enter').click({timeout:90000});await page.keyboard.press('Escape');
  await page.locator('#intro').waitFor({state:'hidden',timeout:40000});
  console.log('PASS '+name+' independent real game boot');return {context,page};
}
const state=page=>page.evaluate(()=>obsTwo.state());
const click=(page,name)=>page.getByRole('button',{name,exact:true}).click({timeout:60000});
const open=page=>page.evaluate(()=>{obsTwo.open();obsTwo.prepare()});
const waitFor=(page,fn,arg=null,timeout=45000)=>page.waitForFunction(fn,arg,{timeout,polling:200});
try{
  const host=(await client('host')).page;
  const guest=(await client('guest')).page;
  await open(guest);await click(guest,'Start a three-visitor host session');
  assert.equal((await state(guest)).staged.length,3);
  await guest.evaluate(()=>obsTwo.aim());
  await waitFor(guest,()=>!obsTwo.state().slewing&&obsTwo.state().centered===obsTwo.state().shift.targetIds[0],null,90000);
  await click(guest,'Introduce centered object');
  const privateBefore=(await state(guest)).shift,statsBefore=(await state(guest)).stats;
  assert.equal(privateBefore.index,1);
  await host.evaluate(()=>obsTwo.room());await click(host,'Host a room');
  await waitFor(host,()=>!!obsTwo.state().code,null,20000);
  const code=(await state(host)).code;console.log('Local peer room ready');
  await guest.evaluate(()=>obsTwo.room());await guest.locator('#netJoinCode').fill(code);await click(guest,'Join');
  await waitFor(host,()=>obsTwo.state().connections.length===1&&obsTwo.state().connections[0].open,null,45000);
  await waitFor(guest,()=>obsTwo.state().connections.length===1&&obsTwo.state().connections[0].open&&obsTwo.state().worldRevision>0,null,45000);
  let h=await state(host),g=await state(guest);
  assert.notEqual(h.id,g.id);assert.equal(h.connections[0].peer,g.id);assert.equal(g.connections[0].peer,h.id);
  if(transport==='peerjs'){assert.equal(h.connections[0].rtc,'connected');assert.equal(g.connections[0].rtc,'connected')}else{assert.equal(h.connections[0].fixture,'loopback-websocket');assert.equal(g.connections[0].fixture,'loopback-websocket')}
  assert.deepEqual(g.shift,privateBefore);assert.deepEqual(g.stats,statsBefore);assert.equal(g.staged.length,0);
  console.log('PASS '+(transport==='peerjs'?'actual PeerJS room / WebRTC data channel':'independent loopback WebSocket fixture (not PeerJS/WebRTC)')+'; guest shift suspended');
  await open(host);await click(host,'Start a three-visitor host session');
  await waitFor(guest,()=>obsTwo.state().replicas.length===3);
  h=await state(host);g=await state(guest);
  assert.equal(h.staged.length,3);assert.deepEqual(g.replicas.map(o=>o.id).sort(),h.staged.slice().sort());
  assert.ok(g.replicas.every(o=>o.controlled&&Number.isFinite(o.x)&&Number.isFinite(o.z)));
  assert.deepEqual(g.shift,privateBefore);assert.deepEqual(g.stats,statsBefore);
  assert.ok(h.lastWorld.visitors.every(o=>Object.keys(o).sort().join(',')==='actorId,state,x,yaw,z,zone'));
  assert.ok(!h.worldKeys.some(k=>/journal|reward|shift|targetIds/i.test(k)));
  console.log('PASS actual room packet carries only three visual NPC records; guest private progress and stats unchanged');
  await guest.evaluate(()=>obsTwo.open());assert.match(await guest.locator('#panel').innerText(),/host manages visitor shifts/i);
  assert.equal(await guest.getByRole('button',{name:'Introduce centered object',exact:true}).count(),0);
  await click(guest,'Return to observatory');assert.deepEqual((await state(guest)).shift,privateBefore);
  await click(host,'End host session');
  await waitFor(guest,()=>obsTwo.state().replicas.length===0);
  assert.deepEqual((await state(guest)).shift,privateBefore);
  console.log('PASS host cancellation publishes clear to independent guest; guest cannot cancel host or own suspended shift');
  await open(host);await click(host,'Start a three-visitor host session');await waitFor(guest,()=>obsTwo.state().replicas.length===3);
  await host.evaluate(()=>obsTwo.room());await click(host,'Leave shared visit');
  await waitFor(guest,()=>!obsTwo.state().role&&obsTwo.state().replicas.length===0,null,45000);
  g=await state(guest);assert.deepEqual(g.shift,privateBefore);assert.deepEqual(g.stats,statsBefore);
  await open(guest);g=await state(guest);assert.deepEqual(g.shift,privateBefore);assert.equal(g.staged.length,3);
  console.log('PASS real host departure clears guest replicas and restores personal shift on solo return');
  assert.deepEqual(errors,[]);
} catch(e){console.error('Two-client test failure',e);for(const browser of browsers)for(const ctx of browser.contexts())for(const page of ctx.pages())console.error('State',await state(page).catch(e=>e.message));throw e}
finally {await Promise.all(browsers.map(browser=>browser.close()));for(const c of wsServer.clients)c.terminate();await new Promise(ok=>wsServer.close(ok));server.closeAllConnections();await new Promise(ok=>server.close(ok));}
console.log('PASS all two-client gameplay assertions; local test resources closed');
// PeerServer may retain a prune timer after its HTTP server closes. The test
// is a standalone process; exit only after all assertions and cleanup succeed.
process.exit(0);
