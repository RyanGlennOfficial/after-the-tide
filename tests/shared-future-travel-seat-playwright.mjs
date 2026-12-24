// Real independent-client physical travel/seat presentation with explicit test-only local
// WebSocket transport. This tests remote avatar projection and room state, not
// public PeerJS/WebRTC or production map replacement.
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
  const futureId='future-shared-travel-garden';let seat;
  function place(xx,zz,heading=0){if(!valid(xx,zz))throw Error('Invalid initial fixture start');x=pxLast=footX=xx;z=pzLast=footZ=zz;yaw=bodyYaw=heading;pitch=0;zone=position(z,x).i;skyState(zone);cameraUpdate()}
  window.travelTest={
    install(){
      const i=zones.length,v={id:futureId,a:874,b:944,w:31,y:15,theme:'garden',name:'Shared travel fixture',budget:1};
      zones.push(v);worldGraph.registerRegion({id:v.id,name:v.name,eraId:'ratlaw.present',levelId:'park.surface',legacyZoneIndex:i,bounds:{minX:-v.w,maxX:v.w,minZ:v.a,maxZ:v.b},metadata:{theme:v.theme,elevation:v.y}});
      const p=new THREE.Group();scene.add(p);groups.push(p);courtPlans[i]=[{center:910,name:'Shared travel court'}];
      rectangle(p,mats.grass,0,v.y,909,62,70);rectangle(p,mats.path,0,v.y+.025,909,10,70);rampPathBetween(p,[0,854],[0,v.a],10);
      worldGraph.registerLink({id:'fixture.prom.'+futureId,from:'celestial-observatory',to:futureId,kind:'ramp-path',accessibility:'unverified',points:[[0,854,25],[0,v.a,15]]});
      bench(p,0,v.y,886,Math.PI);seat=benches.at(-1);seat.name='Shared garden bench';
      if(!admission)admission={name:'Shared travel tester',issued:new Date().toISOString(),legacy:false,complimentary:true};
      arrivalSequence=null;closePanel();keys.clear();third=0;
      const xx=[0,-1,1,-2,2,-3,3,-4,4].find(xx=>{for(let zz=851.8;zz<882;zz+=.2)if(!valid(xx,zz))return false;return true});
      if(xx===undefined)throw Error('No continuous actual connector path');place(xx,851.8);if(!saveLife())throw Error('Initial private save failed');
      return {route:worldGraph.shortestRoute('celestial-observatory',futureId),region:zones[zone].id};
    },
    room(){multiplayerPanel()},
    // Only turn and release the held real movement key near the desired point.
    // No teleport or synthetic district packet after initial fixture placement.
    faceToward(xx,zz,range){yaw=Math.atan2(xx-x,zz-z);pitch=0;cameraUpdate();const stop=()=>{if(Math.hypot(xx-x,zz-z)<=range)window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}));else requestAnimationFrame(stop)};requestAnimationFrame(stop)},
    faceBench(){const p=pointOf(seat);yaw=Math.atan2(p.x-x,p.z-z);cameraUpdate();pitch=Math.atan2(p.y+.62-camera.position.y,Math.hypot(p.x-camera.position.x,p.z-camera.position.z));cameraUpdate();camera.updateMatrixWorld();return {target:interactionTarget()===seat,pitch,yaw,eyeY:camera.position.y,targetY:p.y+.62,distance:Math.hypot(p.x-x,p.z-z)}},
    state(){return {role:netRole,room:netRoomCode,id:netSelfId,revision:netWorldRevision,local:{x,z,zone,id:zones[zone].id,seated:seated===seat,valid:valid(x,z),target:interactionTarget()?.kind},
      peers:[...netConnections.values()].map(c=>({peer:c.peer,open:c.open,fixture:c.testTransport})),remotes:[...remotePlayers.values()].map(r=>({id:r.id,regionId:r.state.regionId,target:{...r.target},seated:r.style.seated,bodyY:r.body.position.y,tagY:r.tag.position.y,visible:r.g.visible})),
      privateState:{wallet,bag:structuredClone(bag),equipped:structuredClone(equipped),completed:structuredClone(completed),claims:structuredClone(rewardClaims),owner:playerOwnership.id,restFact:questFacts['rest:region:'+futureId]||null}}},
    saveCheck(){if(!saveLife())throw Error('Personal save failed');const r=decodeSaveRecord(localStorage.getItem('after-the-tide-life-v1'));if(!r.ok)throw Error('Save decode failed');return {owner:r.owner.id,wallet:r.data.wallet,bag:r.data.bag,equipped:r.data.equipped,completed:r.data.completed,claims:r.data.rewardClaims,restFact:r.data.questFacts?.['rest:region:'+futureId]||null}},
    input(){return {started,panelHidden:$('panel').hidden,arrival:!!arrivalSequence,held:keys.has('w'),simulationTime,pointerLocked:!!document.pointerLockElement}},
    sendActual(){networkTick(Math.max(performance.now(),netClock+121))}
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
  await page.waitForFunction(()=>window.RatlawBoot?.status().state==='ready'&&window.travelTest,{},{timeout:150000,polling:200});
  console.log(name+' arrival',await page.evaluate(()=>({ready:document.readyState,boot:window.RatlawBoot?.status()})));
  await page.locator('#enter').evaluate(el=>{if(el.disabled||el.offsetParent===null)throw Error('Enter not visible');el.click()});await page.keyboard.press('Escape');
  await page.locator('#intro').waitFor({state:'hidden',timeout:40000});
  const installed=await page.evaluate(()=>travelTest.install());assert.ok(installed.route);assert.equal(installed.region,'celestial-observatory');console.log('PASS '+name+' independent real game boot');return {context,page};
}
const state=page=>page.evaluate(()=>travelTest.state());
const click=async(page,name)=>{const btn=page.getByRole('button',{name,exact:true});await btn.waitFor({state:'visible',timeout:90000});await btn.evaluate(el=>{if(el.disabled)throw Error('control disabled');el.click()});};
const room=page=>page.evaluate(()=>travelTest.room());
const waitFor=(page,fn,arg=null,timeout=45000)=>page.waitForFunction(fn,arg,{timeout,polling:200});
const walk=async(page,xx,zz,range=1.1)=>{
  await page.keyboard.press('Escape');await page.locator('#panel').waitFor({state:'hidden',timeout:30000});
  // Same settled pointer-lock handoff as the accepted physical Garden walk.
  await page.evaluate(async()=>{const frame=()=>new Promise(ok=>requestAnimationFrame(()=>ok()));await frame();document.exitPointerLock?.();await frame();await frame()});
  await waitFor(page,()=>!document.pointerLockElement);
  await page.evaluate(({xx,zz,range})=>travelTest.faceToward(xx,zz,range),{xx,zz,range});
  const from=(await state(page)).local,before=await page.evaluate(()=>travelTest.input());assert.ok(before.started&&before.panelHidden&&!before.arrival);
  await page.keyboard.down('w');
  try{
    await waitFor(page,()=>travelTest.input().held,null,10000);
    await waitFor(page,t=>travelTest.input().simulationTime>t,before.simulationTime,10000);
    await waitFor(page,p=>Math.hypot(travelTest.state().local.x-p.x,travelTest.state().local.z-p.z)>.08,{x:from.x,z:from.z},15000);
    console.log('PASS actual W held and produced movement during real simulation frames');
    await waitFor(page,p=>Math.hypot(travelTest.state().local.x-p.xx,travelTest.state().local.z-p.zz)<=p.range,{xx,zz,range},120000)
  }finally{console.log('Input/result',await page.evaluate(()=>({input:travelTest.input(),local:travelTest.state().local})));await page.keyboard.up('w')}
  return (await state(page)).local;
};
const projected=(s,id)=>s.remotes.find(r=>r.id===id);
const actual=page=>page.evaluate(()=>travelTest.sendActual());
try{
  const host=(await client('host')).page,guest=(await client('guest')).page;
  const persisted=p=>p.evaluate(()=>travelTest.saveCheck());
  const oldHost=await persisted(host),oldGuest=await persisted(guest);assert.notEqual(oldHost.owner,oldGuest.owner);assert.equal(oldHost.restFact,null);assert.equal(oldGuest.restFact,null);
  await room(host);await click(host,'Host a room');await waitFor(host,()=>!!travelTest.state().room,null,90000);const code=(await state(host)).room;
  await room(guest);await guest.locator('#netJoinCode').fill(code);await click(guest,'Join');
  await waitFor(host,()=>travelTest.state().peers.length===1&&travelTest.state().peers[0].open&&travelTest.state().remotes.length===1,null,90000);
  await waitFor(guest,()=>travelTest.state().peers.length===1&&travelTest.state().peers[0].open&&travelTest.state().revision>0&&travelTest.state().remotes.length===1,null,90000);
  const hId=(await state(host)).id,gId=(await state(guest)).id;assert.notEqual(hId,gId);assert.equal((await state(host)).peers[0].fixture,'loopback-websocket');
  console.log('PASS independent actual browser game room at Classic Observatory');
  let gStart=(await state(guest)).local;
  let g=await walk(guest,gStart.x,879);assert.equal(g.id,'future-shared-travel-garden');assert.equal(g.zone,5);assert.ok(g.valid);await actual(guest);
  await waitFor(host,id=>travelTest.state().remotes.some(r=>r.id===id&&r.regionId==='future-shared-travel-garden'&&r.target.zone===5),gId);
  let h=await state(host);assert.equal(h.local.id,'celestial-observatory');assert.equal(projected(h,gId).seated,false);assert.ok(Math.abs(projected(h,gId).target.z-g.z)<2);
  const hStart=h.local;h=await walk(host,hStart.x,879);assert.equal(h.id,'future-shared-travel-garden');await actual(host);
  await waitFor(guest,id=>travelTest.state().remotes.some(r=>r.id===id&&r.regionId==='future-shared-travel-garden'),hId);
  console.log('PASS both real held-W walks cross authored Classic-to-future connector; remote region follows actual player packets');
  g=await walk(guest,0,885,.3);assert.ok(Math.hypot(g.x,g.z-886)<1.35,'physical approach must enter actual bench interaction distance');assert.equal(g.id,'future-shared-travel-garden');const aim=await guest.evaluate(()=>travelTest.faceBench());console.log('Fixture camera-only aim setup (no position or interaction injected)',aim);assert.ok(aim.target);await guest.keyboard.press('e');
  await waitFor(guest,()=>travelTest.state().local.seated);await actual(guest);
  await waitFor(host,id=>travelTest.state().remotes.some(r=>r.id===id&&r.seated&&r.bodyY===-.36&&r.tagY===2.09),gId);
  let seated=projected(await state(host),gId);assert.equal((await state(host)).local.seated,false,'remote seat does not sit the observing player');assert.equal(seated.regionId,'future-shared-travel-garden');assert.deepEqual([seated.target.x,seated.target.z],[0,886]);
  const seatedGuest=await persisted(guest);assert.ok(seatedGuest.restFact>0);assert.deepEqual({...seatedGuest,restFact:null},oldGuest);assert.deepEqual(await persisted(host),oldHost);
  console.log('PASS actual E seat interaction projects validated remote seated pose in future district; only local rest fact persists');
  await guest.keyboard.press('e');await waitFor(guest,()=>!travelTest.state().local.seated);await actual(guest);
  await waitFor(host,id=>travelTest.state().remotes.some(r=>r.id===id&&!r.seated&&r.bodyY===0&&r.tagY===2.45),gId);
  g=await walk(guest,gStart.x,879);assert.equal(g.id,'future-shared-travel-garden');g=await walk(guest,gStart.x,851.8,1);assert.equal(g.id,'celestial-observatory');await actual(guest);
  await waitFor(host,id=>travelTest.state().remotes.some(r=>r.id===id&&r.regionId==='celestial-observatory'&&r.target.zone===4),gId);
  assert.equal((await state(host)).local.id,'future-shared-travel-garden');
  await room(guest);await click(guest,'Leave shared visit');await waitFor(host,()=>travelTest.state().peers.length===0&&travelTest.state().remotes.length===0);
  assert.equal((await state(guest)).local.id,'celestial-observatory');assert.equal((await state(guest)).role,'');assert.deepEqual(await persisted(guest),seatedGuest);assert.deepEqual(await persisted(host),oldHost);
  console.log('PASS real stand and held-W return across same connector, remote position follows, independent solo saves preserved');assert.deepEqual(errors,[]);
}catch(e){console.error('Shared travel failure',e,errors);for(const browser of browsers)for(const ctx of browser.contexts())for(const page of ctx.pages())console.error('State',await state(page).catch(e=>e.message));throw e}
finally{await Promise.all(browsers.map(browser=>browser.close()));for(const c of wsServer.clients)c.terminate();await new Promise(ok=>wsServer.close(ok));server.closeAllConnections();await new Promise(ok=>server.close(ok))}
console.log('PASS all real shared future travel/seat assertions, local resources closed');process.exit(0);
