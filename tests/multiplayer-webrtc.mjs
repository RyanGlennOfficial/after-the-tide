// Opt-in integration test. See MULTIPLAYER_TESTING.md for dependencies and scope.
import assert from 'node:assert/strict'
import {createSocket} from 'node:dgram'
import http from 'node:http'
import {randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {dirname, resolve, sep} from 'node:path'
import {fileURLToPath} from 'node:url'

const require = createRequire(import.meta.url)
const {chromium} = require('playwright')
const {PeerServer} = require('peer')
const root = fileURLToPath(new URL('../', import.meta.url))
const three = dirname(dirname(require.resolve('three'))) + sep
const cdn = 'https://cdn.jsdelivr.net/npm/three@0.170.0/'
const errors = []
const browsers = []
const pages = []
const loopbackGarden = process.argv.includes('--garden-loopback')
let signaling,socket,ice,wsServer,gardenApp
if(loopbackGarden){
  // Explicitly local, test-only application transport. No RTC signaling,
  // native ICE, external media, or internet connectivity is implied.
  const express=require('express');gardenApp=express();signaling=http.createServer(gardenApp)
  await new Promise((ok,fail)=>{signaling.once('error',fail);signaling.listen(0,'127.0.0.1',ok)})
  const {WebSocketServer}=require('ws'),rooms=new Map()
  wsServer=new WebSocketServer({host:'127.0.0.1',port:0})
  await new Promise((ok,fail)=>{wsServer.once('error',fail);wsServer.once('listening',ok)})
  const send=(ws,msg)=>{if(ws?.readyState===1)ws.send(JSON.stringify(msg))}
  wsServer.on('connection',ws=>{
    console.log('PASS local fixture WebSocket connected to server')
    const id=randomUUID(),partners=new Set();rooms.set(id,{ws,partners});send(ws,{type:'id',id})
    ws.on('message',bytes=>{
      let m;try{m=JSON.parse(bytes.toString())}catch{return}
      const other=rooms.get(m.to);if(!other||m.to===id)return
      if(m.type==='join'&&!partners.size&&!other.partners.size){partners.add(m.to);other.partners.add(id);send(other.ws,{type:'incoming',from:id});send(other.ws,{type:'open',from:id});send(ws,{type:'open',from:m.to})}
      if(m.type==='data'&&partners.has(m.to))send(other.ws,{type:'data',from:id,data:m.data})
      if(m.type==='leave'&&partners.delete(m.to)){other.partners.delete(id);send(other.ws,{type:'closed',from:id})}
    })
    ws.on('close',()=>{for(const peer of partners){const other=rooms.get(peer);other?.partners.delete(id);send(other?.ws,{type:'closed',from:id})}rooms.delete(id)})
  })
}else{
  signaling=await new Promise(resolveServer=>PeerServer({host:'127.0.0.1',port:0,path:'/'},resolveServer))
  const stun=require('stun');socket=createSocket('udp4')
  const discovery=stun.createServer({type:'udp4',socket})
  discovery.on(stun.constants.STUN_EVENT_BINDING_REQUEST,(request,sender)=>{const response=stun.createMessage(stun.constants.STUN_BINDING_RESPONSE,request.transactionId);response.addXorAddress(sender.address,sender.port);discovery.send(response,sender.port,sender.address)})
  await new Promise(resolve=>socket.bind(0,'127.0.0.1',resolve))
  ice=JSON.stringify({iceServers:[{urls:'stun:127.0.0.1:'+socket.address().port}]})
}
const port=signaling.address().port,origin='http://127.0.0.1:'+port+'/'
const installGardenLoopbackPeer=()=>{
  class Emitter{constructor(){this.listeners=new Map()}on(e,f){const a=this.listeners.get(e)||[];a.push(f);this.listeners.set(e,a)}emit(e,v){for(const f of [...(this.listeners.get(e)||[])])f(v)}}
  class Connection extends Emitter{constructor(owner,peer){super();this.owner=owner;this.peer=peer;this.open=false;this.testTransport='loopback-websocket'}
    send(data){if(this.open)this.owner.post({type:'data',to:this.peer,data})}
    close(){if(this.owner.connections.get(this.peer)!==this)return;this.owner.connections.delete(this.peer);this.owner.post({type:'leave',to:this.peer});this.open=false;this.emit('close')}}
  window.Peer=class extends Emitter{constructor(){super();this.connections=new Map();this.ws=new WebSocket('ws://'+location.hostname+':'+window.RatlawGardenTestPort+'/test-room');
      this.ws.onmessage=({data})=>{const m=JSON.parse(data);if(m.type==='id'){this.emit('open',m.id);return}if(m.type==='incoming'){const c=new Connection(this,m.from);this.connections.set(m.from,c);this.emit('connection',c);return}const c=this.connections.get(m.from);if(!c)return;if(m.type==='open'){c.open=true;c.emit('open')}else if(m.type==='data'){c.emit('data',m.data)}else if(m.type==='closed'){this.connections.delete(m.from);c.open=false;c.emit('close')}};
      this.ws.onerror=()=>this.emit('error',{type:'fixture-websocket'});this.ws.onclose=()=>{for(const c of this.connections.values()){c.open=false;c.emit('close')}this.connections.clear()}}
    post(m){if(this.ws.readyState===WebSocket.OPEN)this.ws.send(JSON.stringify(m))}
    connect(peer){const c=new Connection(this,peer);this.connections.set(peer,c);this.post({type:'join',to:peer});return c}
    destroy(){for(const c of [...this.connections.values()])c.close();this.ws.close()}}
}

// Injected by the test route only. Production never exposes these bindings.
const fixtures = () => {
  // Keep the real first frame. Skip subsequent GPU draws for software-rendered CI.
  const renderFullVisit = renderVisit
  renderVisit = () => camera.updateMatrixWorld()
  let keeperTargetId=''
  const chooseKeeper = () => {
    if(keeperTargetId) return parkEvents.find(a=>a.id===keeperTargetId)
    const candidates=parkEvents.filter(a=>a.kind==='exhibitTalk').sort((a,b)=>a.minute-b.minute)
    const selected=candidates.find(a=>a.minute>parkCalendar.minute+15)||candidates[0]
    keeperTargetId=selected?.id||''
    return selected
  }
  const worldTrace=[]
  const meetupTrace=[]
  const gardenTrace=[]
  let earlyGardenProbe=false
  const originalReceive=netReceive
  netReceive=(conn,msg)=>{if(msg?.type==='garden'&&msg.fixtureEarlyStart)earlyGardenProbe=true;return originalReceive(conn,msg)}
  const originalGardenChanged=gardenChanged
  gardenChanged=(row,previous,outcome)=>{
    gardenTrace.push({at:Math.round(performance.now()),minute:calendarTotal(),phase:row?.phase||outcome,peerAge:performance.now()-gardenRoom?.seenAt})
    originalGardenChanged(row,previous,outcome)
  }
  const originalMeetPlan=phoneMeetPlan
  phoneMeetPlan=(actorId,invitation,partner)=>{
    const result=originalMeetPlan(actorId,invitation,partner)
    const actor=people.find(o=>o.identityId===actorId)
    meetupTrace.push({kind:'plan',ok:!!result,minute:Math.floor(routineAbsoluteMinute()),fixed:!!invitation,
      state:actor?.routine?.state,reservationId:actor?.routine?.reservationId,route:actor?.route?.length,
      conversation:!!actor?.npcConversation,outing:!!actor?.npcSharedOuting,window:actor&&npcOutingWindow(actor)})
    return result
  }
  const originalMeetClaim=phoneMeetClaim
  phoneMeetClaim=(invitation,plan)=>{
    const before=activityReservations.snapshot({activeOnly:true}).reservations.filter(row=>row.actorId===invitation.actorId||row.actorId==='player.meetup.slot.'+invitation.id)
    const result=originalMeetClaim(invitation,plan)
    meetupTrace.push({kind:'claim',...result,before})
    return result
  }
  const receiveWorld=netWorldApply
  netWorldApply=msg=>{
    const before=netWorldRevision
    const result=receiveWorld(msg)
    if(netRole==='guest'&&msg?.type==='world'&&netWorldRevision>before){
      worldTrace.push({revision:msg.revision,absoluteMinute:msg.day*1440+msg.minute,events:(msg.events||[]).map(({id,state,elapsed})=>({id,state,elapsed}))})
      if(worldTrace.length>256)worldTrace.splice(0,worldTrace.length-256)
    }
    return result
  }
  window.visit = {
    disconnect: () => netPeer.disconnect(),
    phoneVisual() {
      renderFullVisit()
      return {firstPerson:!!phoneRig?.visible,worldPhone:!!worldPhone?.visible,avatar:!!avatar?.g.visible,modal:modalKind}
    },
    phoneViewState:()=>({avatar:!!avatar?.g.visible,modal:modalKind}),
    meetupTrace:()=>meetupTrace,
    advancePhoneClock() {
      for(let i=0;i<100;i++)advanceParkCalendar(.25)
      updatePhoneStatus()
    },
    atDesk(kind,cash) {
      const desk = amenities.find(a=>a.kind===kind)
      if(kind==='admission')wallet=cash+5
      if(zone!==desk.zone)jump(desk.zone)
      const point = desk.interactRoot.localToWorld(new THREE.Vector3(0,0,2.4))
      const counter = desk.interactRoot.localToWorld(new THREE.Vector3(0,0,0))
      x=pxLast=footX=point.x
      z=pzLast=footZ=point.z
      third=0
      yaw=bodyYaw=Math.atan2(counter.x-x,counter.z-z)
      pitch=0
      cameraUpdate()
      camera.updateMatrixWorld()
      const target=interactionTarget()
      return {walkable:valid(x,z),target:target?.service?.kind||target?.kind}
    },
    nearMidnight() {
      // Advance the last quarter-hour in bounded active steps, then send the actual snapshot.
      for(let i=0;i<800&&parkCalendar.minute<1439.95;i++)advanceParkCalendar(.1)
      const snapshot=netWorldSnapshot()
      netBroadcast(snapshot)
      return {day:snapshot.day,minute:snapshot.minute,revision:snapshot.revision}
    },
    atStage() {
      const stage=parkEvents.find(e=>e.id==='lantern-trio')
      jump(stage.zone)
      x=pxLast=footX=stage.x
      z=pzLast=footZ=stage.z-2
      third=0
      yaw=bodyYaw=pitch=0
      camMode=-1
      cameraUpdate()
      camera.updateMatrixWorld()
      return {walkable:valid(x,z),target:interactionTarget()?.kind}
    },
    atAquarium() {
      const e=diverShows[0]
      jump(e.zone)
      x=pxLast=footX=e.x
      z=pzLast=footZ=e.z
      return valid(x,z)
    },
    atKeeper() {
      const e=chooseKeeper()
      if(!e)throw Error('No keeper presentation exists')
      jump(e.zone)
      x=pxLast=footX=e.x
      z=pzLast=footZ=e.z-2
      yaw=bodyYaw=Math.atan2(e.x-x,e.z-z)
      pitch=0
      camMode=-1
      cameraUpdate()
      camera.updateMatrixWorld()
      return {walkable:valid(x,z),target:interactionTarget()?.kind,event:e.id,minute:e.minute}
    },
    keeper() {
      const e=chooseKeeper()
      return {id:e.id,state:e.state,elapsed:e.elapsed,minute:e.minute,x:e.x,z:e.z,here:zone===e.zone&&Math.hypot(x-e.x,z-e.z)<12,attended:!!journey.events[e.id],district:zone}
    },
    diver() {
      const e=diverShows[0]
      return {visible:e.g.visible,elapsed:e.elapsed,state:e.state,attended:!!journey.events[e.id],district:zone}
    },
    advanceToShow(kind='jazz') {
      const stage=kind==='diver'?diverShows[0]:kind==='keeper'?chooseKeeper():parkEvents.find(e=>e.id==='lantern-trio')
      for(let i=0;i<10000&&parkCalendar.minute<stage.minute;i++)advanceParkCalendar(.1)
    },
    finishShow(kind) {
      const event=kind==='diver'?diverShows[0]:kind==='keeper'?chooseKeeper():parkEvents.find(e=>e.id==='lantern-trio')
      if(netRole!=='host'||event.state!=='show')throw Error('No active show to finish')
      for(let i=0;i<7400&&event.elapsed<event.duration-.4;i++)eventTick(.025)
      netWorldPublish()
    },
    bookings() {
      const manager=netRole==='guest'?activityReservationReplica:activityReservations
      return manager.snapshot({activeOnly:true})
    },
    npc(actorId) {
      const actor=worldRoutines.find(a=>a.identityId===actorId)
      return actor?.routine ? {
        id:actor.identityId,
        state:actor.routine.state,
        reservationId:actor.routine.reservationId||'',
        reservationStartMinute:actor.routine.reservationStartMinute||0,
        venueId:actor.routine.target?.venueId||'',
        networkControlled:!!actor.networkControlled
      } : null
    },
    rescheduleBooking(kind='time') {
      if(netRole!=='host')throw Error('Only the host may reschedule bookings')
      const before=activityReservations.snapshot({activeOnly:true}).reservations[0]
      if(!before)throw Error('No active reservation exists')
      const duration=before.endMinute-before.startMinute
      const startMinute=before.endMinute+5
      const actor=worldRoutines.find(o=>o.identityId===before.actorId)
      if(!actor?.routine)throw Error('Reserved actor is unavailable')
      let target=actor.routine.target
      if(!target?.venueId)throw Error('Reserved actor has no activity target')
      let route=[]
      let capacity=before.capacity
      if(kind==='venue'){
        const targets=activityTargetsForActor(actor)
        const reroute=targets.map((candidate,index)=>({candidate,index,route:routeTo(actor.zone,[actor.g.position.x,actor.g.position.z],candidate.pt)}))
          .find(entry=>entry.candidate.venueId!==before.venueId&&entry.route.length)
        if(!reroute)throw Error('No alternate venue is reachable')
        target=reroute.candidate
        route=reroute.route
        capacity=venueRegistry.getVenue(target.venueId)?.capacity||0
        if(!capacity)throw Error('Alternate venue is unavailable')
      }
      const changed=activityReservations.reschedule(before.id,{venueId:target.venueId,capacity,startMinute,endMinute:startMinute+duration})
      if(!changed.ok)throw Error('Could not reschedule booking: '+changed.reason)
      if(kind==='venue'){
        actor.routine.target=target
        actor.routine.task=target.activityId==='leisure.refreshment'?'drink':'camera'
        actor.routine.index=activityTargetsForActor(actor).findIndex(candidate=>candidate.venueId===target.venueId)
        actor.routine.state='travel'
        actor.routine.until=0
        actor.route=route
        actor.routeIndex=0
        actor.pause=0
        actor.wait=0
        actor.routinePose=''
        if(actor.routineProp)actor.routineProp.visible=false
      }
      actor.routine.reservationStartMinute=changed.reservation.startMinute
      const after=activityReservations.snapshot({activeOnly:true})
      netWorldPublish()
      return {before,after:changed.reservation,revision:after.revision,actor:{state:actor.routine.state,venueId:actor.routine.target?.venueId||'',reservationStartMinute:actor.routine.reservationStartMinute||0}}
    },
    expireBookings() {
      if(netRole!=='host')throw Error('Only the host may expire bookings')
      const before=activityReservations.snapshot({activeOnly:true})
      const expired=activityReservations.expire(calendarTotal()+10000)
      const after=activityReservations.snapshot({activeOnly:true})
      netWorldPublish()
      return {before,expired,after}
    },
    publishBookings() {
      if(netRole!=='host')throw Error('Only the host may publish bookings')
      const snapshot=activityReservations.snapshot({activeOnly:true})
      netWorldPublish()
      return snapshot
    },
    clearWorldTrace:()=>{worldTrace.length=0},
    worldTrace:()=>worldTrace.map(row=>({...row,events:row.events.map(event=>({...event}))})),
    runDrift(days=14) {
      if(netRole!=='host')throw Error('Only the host may advance the shared clock')
      // Match the production 0.25-second frame cap: 100 frames are five game
      // minutes at the current calendar contract. Do not fake a long frame.
      const start=Math.floor(calendarTotal()*10)/10,checkpoints=[],stepMinutes=5,framesPerStep=100,steps=days*1440/stepMinutes
      for(let step=1;step<=steps;step++){
        for(let frame=0;frame<framesPerStep;frame++)advanceParkCalendar(.25)
        eventTick(25)
        if(step%(360/stepMinutes)===0){
          const snapshot=netWorldSnapshot()
          netBroadcast(snapshot)
          checkpoints.push({revision:snapshot.revision,day:snapshot.day,minute:snapshot.minute,absoluteMinute:snapshot.day*1440+snapshot.minute,events:snapshot.events})
        }
      }
      return {start,end:Math.floor(calendarTotal()*10)/10,checkpoints}
    },
    journal:()=>journalPages().find(p=>p[0]==='Presentations')[1],
    stage() {
      const e=parkEvents.find(e=>e.id==='lantern-trio')
      const atStage=u=>u.zone===e.zone && Math.hypot(u.x-e.x,u.z-e.z)<12
      return {state:e.state,elapsed:e.elapsed,phase:e.stagePhase,day:e.calendarDay,here:atStage({zone,x,z}),
        partnerHere:[...netUsers.values()].some(atStage),attended:!!journey.events[e.id]}
    },
    meetContact() {
      const actor=people.find(o=>o.identityId&&o.role==='Visitor'&&!o.job&&Array.isArray(o.lines)&&o.lines.length&&!o.service&&!o.handler&&!o.presentation)
      if(!actor)throw Error('No ordinary visitor NPC is available for contact testing')
      cameraUpdate()
      camera.updateMatrixWorld()
      talkPanel(actor)
      return {id:actor.identityId,name:actor.name,role:actor.role}
    },
    prepareMeetup(actorId,shared=false) {
      const actor=people.find(o=>o.identityId===actorId)
      if(!actor?.routine||!actor.activityProfile)throw Error('Test contact has no registered leisure routine')
      if(actor.npcConversation)finishNpcConversation(actor.npcConversation,simulationTime,'test-interrupted')
      if(actor.npcSharedOuting)finishNpcSharedOuting(actor.npcSharedOuting,simulationTime,'test-interrupted')
      admission=admission||{legacy:true,name:'Browser test',issued:null}
      setCalendarTotal(Math.max(600,Math.ceil(calendarTotal())),true)
      if(actor.routine.reservationId)activityReservations.release(actor.routine.reservationId,'test-reset')
      for(const row of activityReservations.snapshot({activeOnly:true}).reservations)if(row.actorId===actorId)activityReservations.release(row.id,'test-reset')
      if(zone!==actor.zone)jump(actor.zone)
      actor.routine.state='waiting';actor.routine.reservationId='';actor.routine.retry=simulationTime+60000
      actor.route=[];actor.pause=simulationTime+60000;actor.wait=simulationTime+60000
      const targets=activityTargetsForActor(actor).filter(target=>target.activityId==='leisure.garden-rest')
      for(const target of targets)for(const [dx,dz] of [[0,-5],[0,5],[-5,0],[5,0]]){
        const xx=target.pt[0]+dx,zz=target.pt[1]+dz
        if(!valid(xx,zz)||routeTo(zone,[xx,zz],target.pt).length!==1)continue
        x=pxLast=footX=xx;z=pzLast=footZ=zz
        const plan=phoneMeetPlan(actorId,null,shared?{x,z,zone}:null)
        if(plan&&plan.venue.id===target.venueId){
          yaw=Math.atan2(-dx,-dz)
          return {venueId:plan.venue.id,name:plan.venue.name,x,z,zone,yaw,origin:[actor.g.position.x,actor.g.position.z]}
        }
      }
      throw Error('No reachable real garden venue was available: '+JSON.stringify({trace:meetupTrace,actorId,
        active:activityReservations.snapshot({activeOnly:true}).reservations.filter(row=>row.actorId===actorId),
        targetCount:targets.length,position:{x:actor.g.position.x,z:actor.g.position.z},zone,admission:!!admission}))
    },
    standWithHost(point) {
      if(zone!==point.zone)jump(point.zone)
      x=pxLast=footX=point.x;z=pzLast=footZ=point.z;yaw=point.yaw
    },
    offlineGarden() {
      // The isolated browser cannot load external live feeds. Avoid spawning
      // failing third-party iframes while waiting for the full walking route.
      closeFeed();openFeed=()=>{}
    },
    walkGarden() {
      if(netRole!=='host')throw Error('Only the host advances NPC movement')
      // Advance the real movement, clock and reservation checks in 25 ms
      // steps. Yield between batches so the guest keeps exchanging state.
      for(let i=0;i<160&&phoneMeetRuntime?.actor.routine.state==='travel';i++){
        simulationTime+=25
        advanceParkCalendar(.025)
        gardenTick()
        lifeTick(simulationTime,.025)
      }
      netWorldPublish()
      return phoneMeetRuntime?.actor.routine.state
    },
    faceGarden() {
      const [xx,zz]=destination.pt
      // Point toward opposite sides of the bench to keep the two avatars apart.
      yaw=Math.atan2(xx-x,zz-z)+(netRole==='host'?.17:-.17);pitch=-.12
      // Release on the arrival frame even when the Playwright process is slow
      // to receive an update from the browser. Movement still uses real input.
      const stop=()=>{
        if(!gardenRoom?.visit.current()||Math.hypot(xx-x,zz-z)<1.7){
          window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))
        }else requestAnimationFrame(stop)
      }
      requestAnimationFrame(stop)
    },
    earlyGardenStart(){const row=gardenRoom?.visit.current();if(!row||netRole!=='host'||row.phase!=='booked'||Math.floor(routineAbsoluteMinute())>=row.startMinute)throw Error('Expected booked future garden window');netSend(gardenRoom.conn,{type:'garden',action:'started',id:row.id,fixtureEarlyStart:true})},
    gardenState(actorId) {
      const row=gardenRoom?.visit.current(),actor=people.find(o=>o.identityId===(actorId||row?.actorId))
      const manager=netRole==='host'?activityReservations:activityReservationReplica
      const seats=manager.snapshot({activeOnly:true}).reservations.filter(r=>r.planningWindowId.startsWith('phone.meet.garden.'))
      const other=netRole==='host'?gardenPartner():null
      return {row,seats,gardenTrace,earlyGardenProbe,task:actor?.routine?.task,actorState:actor?.routine?.state,
        target:phoneMeetRuntime?.npcPoint,waypoints:actor?.route?.length,index:actor?.routeIndex,
        actorPos:actor&&[actor.g.position.x,actor.g.position.z],
        credit:actor?relationships[actor.identityId]?.affinity||0:0,
        contact:!!phoneContacts.get(actorId),route:destination?.invitationId,
        distance:destination&&Math.hypot(x-destination.pt[0],z-destination.pt[1]),
        together:!!other&&other.zone===zone&&Math.hypot(x-other.x,z-other.z)<.5,
        hud:document.querySelector('#destinationHUD').innerText}
    },
    gardenTime(key) {
      const row=gardenRoom.visit.current()
      if(netRole!=='host'||!row)throw Error('No shared host booking')
      setCalendarTotal(row[key]);gardenTick()
    },
    pauseForFrame(paused) {
      devSimulationClock.setRate(paused?0:1)
    },
    partnerFresh:()=>!!gardenPartner(1000),
    renderGarden() {
      const row=gardenRoom.visit.current()
      const actor=people.find(o=>o.identityId===row.actorId)
      yaw=Math.atan2(actor.g.position.x-x,actor.g.position.z-z)
      pitch=-.18
      cameraUpdate();camera.updateMatrixWorld();renderFullVisit()
    },
    completeMeetup() {
      const invitation=phoneInvitations.active(),run=phoneMeetRuntime
      if(!invitation||!run)throw Error('No accepted meet-up is active')
      run.actor.g.position.x=run.npcPoint[0];run.actor.g.position.z=run.npcPoint[1]
      x=pxLast=footX=run.target.pt[0];z=pzLast=footZ=run.target.pt[1]
      setCalendarTotal(invitation.startMinute-1);phoneMeetTick()
      setCalendarTotal(invitation.startMinute);phoneMeetTick()
      if(phoneMeetRuntime?.phase!=='active')throw Error('Both visitors did not start the meet-up')
      setCalendarTotal(invitation.endMinute);phoneMeetTick()
      return {status:phoneInvitations.forActor(invitation.actorId)?.status,activeBookings:activityReservations.snapshot({activeOnly:true}).reservations.filter(row=>row.planningWindowId==='phone.meet.'+invitation.id).length}
    },
    read() {
      const connection = netConnections.values().next().value
      return {
        role:netRole, status:netStatus, code:netRoomCode, state:netConnectionState.state,
        transport:connection?.peerConnection?.connectionState, channel:connection?.dataChannel?.readyState,fixtureTransport:connection?.testTransport||null,connectionOpen:!!connection?.open,
        visitors:remotePlayers.size, revision:netWorldRevision, ready:!!restPartner(), seats:netConnections.size, pending:netPending.size,
        arrival:!!arrivalSequence, started, minute:calendarTotal(), cash:wallet,
        vote:restVote && {id:restVote.id, total:restVote.total}, modal:modalKind,
        garden:gardenRoom?.visit.current(),lastPlan:meetupTrace.at(-1),
        save:JSON.parse(localStorage.getItem('after-the-tide-life-v1'))
      }
    }
  }
}

// Use the identical real loopback HTTP/static + separate socket pattern as
// the previously accepted shared-player-district browser fixture. No route
// fulfillment of local HTML/modules, no fake RTC fields, no public traffic.
if(loopbackGarden){
  gardenApp.get('/',(_req,res)=>res.type('html').send(readFileSync(root+'index.html','utf8').replace('</script></body>',()=>
    '\nwindow.RatlawGardenTestPort='+wsServer.address().port+';('+installGardenLoopbackPeer.toString()+')();netEnsureScript=async()=>window.Peer;('+fixtures.toString()+')()\n</script></body>')))
  gardenApp.use(require('express').static(root))
}

async function client(name) {
  const browser = await chromium.launch({
    executablePath:process.env.RATLAW_CHROMIUM || undefined,
    args:loopbackGarden?['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding','--allow-loopback-in-peer-connection']
  })
  browsers.push(browser)
  const page = await browser.newPage({viewport:{width:1024,height:720}, deviceScaleFactor:0.5})
  pages.push(page)
  page.setDefaultTimeout(60000)
  page.on('pageerror', e => { errors.push(name+' '+e.stack); console.error(name,e.message) })
  page.on('crash',()=>console.error(name+' browser crashed'))
  await page.route('**/*', async route => {
    const url = route.request().url()
    if(loopbackGarden&&url.startsWith(origin))return route.continue()
    if (url.startsWith(origin+'peerjs/')) return route.continue()
    const base = url.startsWith(cdn) ? cdn : origin
    if (!url.startsWith(base)) return route.abort()
    const directory = base === cdn ? three : root
    const path = resolve(directory,url.slice(base.length).split('?')[0] || 'index.html')
    if (!path.startsWith(directory)) return route.abort()
    const headers = {'Access-Control-Allow-Origin':'*'}
    if (path === root+'peerjs.min.js') {
      // Keep the bundled PeerJS and native WebRTC. All signaling and STUN are local.
      const setup = 'window.Peer=class extends window.Peer{constructor(){super({host:"127.0.0.1",port:'+port+',path:"/",secure:false,config:{...'+ice+',iceTransportPolicy:window.requireRelay?"relay":"all"}})}}'
      return route.fulfill({contentType:'application/javascript',body:readFileSync(path,'utf8')+'\n'+setup})
    }
    if (path === root+'index.html') {
      const html = readFileSync(path,'utf8').replace('</script></body>',() => '\n('+fixtures.toString()+')()\n</script></body>')
      return route.fulfill({contentType:'text/html',body:html})
    }
    return route.fulfill({path,headers})
  })
  return page
}
const wait = (page, condition, arg) => page.waitForFunction(condition,arg,{polling:100})
const read = page => page.evaluate(() => visit.read())
const activate = async (button,options={}) => {
  if(!loopbackGarden)return button.click(options)
  await button.waitFor({state:'visible',timeout:90000})
  await button.evaluate(el=>{if(el.disabled||el.offsetParent===null)throw Error('Test control unavailable');el.click()})
}
const click = (page,name)=>activate(page.getByRole('button',{name,exact:typeof name==='string'}))
async function close(page) {
  await page.keyboard.press('Escape')
  await page.locator('#panel').waitFor({state:'hidden'})
}

async function harness(host, guest) {
  await Promise.all([host,guest].map(p => p.goto(origin+'multiplayer-room-harness.html')))
  await host.click('#hostBtn')
  await wait(host, () => document.querySelector('#roomCode').value)
  await guest.fill('#roomCode',await host.inputValue('#roomCode'))
  await guest.click('#joinBtn')
  const summaries=[]
  for (const p of [host,guest]) {
    await wait(p, () => document.querySelector('#state').textContent==='handshake-ok')
    await p.click('#pingBtn')
    await wait(p, () => document.querySelector('#log').textContent.includes('pong'))
    const report=await p.evaluate(()=>({text:document.querySelector('#summary').textContent,data:window.ratlawPublicNetworkReport()}))
    assert.match(report.text,/Result: pass/)
    assert.match(report.text,/Network context: not measured by browser/)
    assert.equal(report.data.result,'pass')
    assert.equal(Object.hasOwn(report.data,'roomCode'),false)
    assert.equal(Object.hasOwn(report.data,'peerId'),false)
    summaries.push(report.text)
    assert.equal(await p.evaluate(() => localStorage.getItem('after-the-tide-life-v1')),null)
  }
  console.log('PASS harness handshake, ping/pong and sanitized reports in both directions')
  await host.fill('#reportA',summaries[0])
  await host.fill('#reportB',summaries[1])
  await host.click('#compareReportsBtn')
  await wait(host,()=>document.querySelector('#comparison').textContent.includes('both sanitized reports passed'))
  assert.match(await host.innerText('#comparison'),/separate networks and NAT\/TURN still require the physical-device test/)
  console.log('PASS harness compares two sanitized reports without claiming public-network success')
  await guest.click('#leaveBtn')
  await wait(host, () => document.querySelector('#state').textContent==='offline')
  await host.click('#hostBtn')
  await wait(host, () => document.querySelector('#state').textContent==='ready')
  await host.click('#leaveBtn')
  console.log('PASS harness clean restart')
}

async function phone(page) {
  await page.goto(origin,{waitUntil:'commit'})
  await page.locator('#enter').waitFor({state:'visible',timeout:180000})
  await page.waitForFunction(()=>!document.querySelector('#enter').disabled,null,{timeout:180000,polling:100})
  await activate(page.locator('#enter'),{timeout:10000})
  await wait(page,()=>visit.read().arrival)
  await page.keyboard.press('Escape')
  await wait(page,()=>visit.read().started && !visit.read().arrival)
  await page.keyboard.press('x')
  await page.locator('#panel.phoneMode').waitFor({state:'visible'})
  assert.match(await page.locator('#panel h2').innerText(),/Ratlaw phone/)
  const first = await page.evaluate(()=>visit.phoneVisual())
  assert.equal(first.modal,'phone')
  assert.equal(first.firstPerson,!first.avatar)
  assert.equal(first.worldPhone,true)
  const clockBefore=await page.locator('#phoneStatus').innerText()
  await page.evaluate(()=>visit.advancePhoneClock())
  assert.notEqual(await page.locator('#phoneStatus').innerText(),clockBefore,'phone time follows the park clock')
  if(process.env.RATLAW_PHONE_SCREENSHOT)await page.screenshot({path:process.env.RATLAW_PHONE_SCREENSHOT})
  await page.locator('.phoneApps').getByRole('button',{name:'Messages',exact:true}).click()
  assert.equal(await page.locator('#panel h2').innerText(),'Messages')
  assert.match(await page.locator('#panel').innerText(),/No messages yet/)
  await page.getByRole('button',{name:'Phone home',exact:true}).click()
  await page.locator('.phoneApps').getByRole('button',{name:'Contacts',exact:true}).click()
  assert.equal(await page.locator('#panel h2').innerText(),'Contacts')
  assert.match(await page.locator('#panel').innerText(),/No characters are added automatically/)
  await page.getByRole('button',{name:'Phone home',exact:true}).click()
  const contact=await page.evaluate(()=>visit.meetContact())
  assert.equal(await page.locator('#panel h2').innerText(),contact.name)
  await page.getByRole('button',{name:/Add .* to contacts/}).click()
  await page.keyboard.press('Escape')
  await page.locator('#panel').waitFor({state:'hidden'})
  await page.keyboard.press('x')
  await page.locator('#panel.phoneMode').waitFor({state:'visible'})
  await page.locator('.phoneApps').getByRole('button',{name:'Messages',exact:true}).click()
  await page.getByRole('button',{name:`${contact.name} · ${contact.role}`,exact:true}).click()
  assert.match(await page.locator('#panel').innerText(),/It was nice meeting you/)
  await page.getByRole('button',{name:'Send a check-in',exact:true}).click()
  assert.match(await page.locator('#panel').innerText(),/Waiting for .* to have time to reply/)
  assert.equal((await read(page)).save.data.phoneReplies.requests.find(row=>row.actorId===contact.id).status,'pending')
  assert.match(await page.locator('#panel').innerText(),/Hi! How is your day going/)
  const garden=await page.evaluate(id=>visit.prepareMeetup(id),contact.id)
  await page.getByRole('button',{name:'Ask about a garden meet-up',exact:true}).click()
  assert.match(await page.locator('#panel').innerText(),/Invitation ·/)
  assert.ok((await page.locator('#panel').innerText()).includes(garden.name))
  await page.getByRole('button',{name:'Accept invitation',exact:true}).click()
  const meetingPanel=await page.locator('#panel').innerText()
  assert.match(meetingPanel,/Meet-up arranged/,JSON.stringify(await page.evaluate(()=>visit.meetupTrace())))
  assert.equal((await read(page)).save.data.phoneInvitations.invitations.at(-1).status,'accepted')
  const meeting=await page.evaluate(()=>visit.completeMeetup())
  assert.equal(meeting.status,'completed')
  assert.equal(meeting.activeBookings,0)
  assert.match(await page.locator('#panel').innerText(),/Last meet-up · enjoyed together/)
  await page.getByRole('button',{name:'Phone home',exact:true}).click()
  await page.locator('.phoneApps').getByRole('button',{name:'Contacts',exact:true}).click()
  await page.getByRole('button',{name:`${contact.name} · ${contact.role}`,exact:true}).click()
  assert.match(await page.locator('#panel').innerText(),/Personal contact/)
  assert.match(await page.locator('#panel').innerText(),/replies arrive when this contact has time/)
  await page.getByRole('button',{name:'Mute this contact',exact:true}).click()
  assert.match(await page.locator('#panel').innerText(),/muted/)
  const contactSave=(await read(page)).save.data.phoneContacts.contacts.find(row=>row.actorId===contact.id)
  assert.equal(contactSave.muted,true)
  await page.getByRole('button',{name:'Phone home',exact:true}).click()
  const apps = [
    ['Map','Sanctuary visitor map'],
    ['Schedule','Weekly schedule'],
    ['Quests','Quest journal'],
    ['Bag','Your evening bag'],
    ['Photos','Your photo gallery'],
    ['Visit together','Visit together'],
    ['Visitor guide','Visitor guide'],
  ]
  for(const [label,heading] of apps){
    await page.locator('.phoneApps').getByRole('button',{name:label,exact:true}).click()
    assert.equal(await page.locator('#panel h2').first().innerText(),heading)
    assert.equal(await page.locator('#panel').evaluate(el=>el.classList.contains('phoneMode')),false)
    if(label==='Schedule'){
      await page.locator('.programDays button').nth(5).click()
      const show=page.locator('.programRow').filter({hasText:'Saturday jazz'})
      await activate(show.getByRole('button',{name:'Remind me',exact:true}))
      assert.ok((await read(page)).save.data.showReminder,'the phone uses the real personal reminder')
    }
    await page.getByRole('button',{name:'Phone home',exact:true}).click()
    await page.locator('#panel.phoneMode').waitFor({state:'visible'})
  }
  await page.locator('.phoneApps').getByRole('button',{name:'Journal',exact:true}).click()
  assert.equal(await page.locator('#panel').evaluate(el=>el.classList.contains('journalMode')),true)
  await page.getByRole('button',{name:'Phone home',exact:true}).click()
  await page.keyboard.press('x')
  await page.locator('#panel').waitFor({state:'hidden'})
  const closed = await page.evaluate(()=>visit.phoneVisual())
  assert.equal(closed.firstPerson,false)
  assert.equal(closed.worldPhone,false)
  await page.keyboard.press('v')
  await wait(page,()=>visit.phoneViewState().avatar)
  await page.keyboard.press('x')
  await page.locator('#panel.phoneMode').waitFor({state:'visible'})
  const third=await page.evaluate(()=>visit.phoneVisual())
  assert.equal(third.avatar,true)
  assert.equal(third.firstPerson,false)
  assert.equal(third.worldPhone,true)
  await page.keyboard.press('x')
  await page.locator('#panel').waitFor({state:'hidden'})
  await page.keyboard.press('k')
  await page.locator('#photoHUD').waitFor({state:'visible'})
  const gridBefore=await page.locator('#photoFrame').evaluate(el=>el.classList.contains('grid'))
  await page.keyboard.press('x')
  assert.equal(await page.locator('#panel').isHidden(),true,'X remains the camera grid control while photographing')
  assert.equal(await page.locator('#photoFrame').evaluate(el=>el.classList.contains('grid')),!gridBefore)
  await page.keyboard.press('Escape')
  console.log('PASS phone, personal messages and garden meet-up; launcher, props and camera shortcut remain intact')
}

async function menu(page,button) {
  await page.evaluate(selector => {
    document.exitPointerLock?.()
    const control=document.querySelector(selector)
    if(!control)throw new Error('Missing menu control: '+selector)
    control.click()
  },button)
}
async function room(page) {
  // A disconnected room can leave its panel open over the responsive Menu
  // control. Invoke the real button handler so this test follows the same
  // panel path without depending on that layout state.
  await menu(page,'#multiplayer')
  await wait(page, () => !document.querySelector('#panel').hidden && document.querySelector('#netStatus'))
}
async function enter(page,name,cash) {
  await page.goto(origin,{waitUntil:'commit'})
  await page.locator('#enter').waitFor({state:'visible',timeout:180000})
  await page.waitForFunction(()=>!document.querySelector('#enter').disabled,null,{timeout:180000,polling:100})
  await activate(page.locator('#enter'),{timeout:10000})
  await wait(page, () => visit.read().arrival)
  await page.keyboard.press('Escape')
  await wait(page, () => visit.read().started && !visit.read().arrival)
  assert.deepEqual(await page.evaluate(cash => visit.atDesk('admission',cash),cash),{walkable:true,target:'admission'})
  await page.keyboard.press('e')
  await activate(page.locator('.welcomeChoices button').first())
  await page.fill('.visitorName',name)
  await click(page,/Purchase day pass/)
  await click(page,'Continue without a marker')
  await menu(page,'#program')
  await activate(page.locator('.programDays button').nth(name==='Harper'?5:6))
  const show = page.locator('.programRow').filter({hasText:name==='Harper'?'Saturday jazz':'Sunday gospel-style brunch'})
  await activate(show.getByRole('button',{name:'Remind me',exact:true}))
  await close(page)
  await room(page)
}
async function join(host,guest,code) {
  await guest.fill('#netJoinCode',code)
  await click(guest,'Join')
  for (const p of [host,guest]) {
    await wait(p, local => {
      const s = visit.read()
      return s.ready && s.visitors===1 && s.revision>0 && (local?s.fixtureTransport==='loopback-websocket'&&s.connectionOpen:s.transport==='connected'&&s.channel==='open')
    },loopbackGarden)
  }
  assert.match(await host.innerText('#netStatus'),/2\/2 visitors/)
  assert.match(await guest.innerText('#netStatus'),/Connected to host/)
}
async function checkFull(guest,code) {
  const result = await guest.evaluate(code => new Promise(resolve => {
    const extra = new window.Peer()
    const timer = setTimeout(()=>finish('timeout'),10000)
    function finish(outcome) {
      clearTimeout(timer)
      resolve(outcome)
      extra.destroy()
    }
    extra.on('error',e=>finish(e.type))
    extra.on('open',()=>{
      const conn=extra.connect(code,{reliable:true})
      conn.on('data',msg=>finish(msg.type))
      conn.on('close',()=>finish('closed'))
    })
  }),code)
  assert.equal(result,'full')
}
async function garden(host,guest) {
  if(loopbackGarden){await enter(host,'Harper',37);console.log('PASS host real entry and day pass');await enter(guest,'Kai',21);console.log('PASS guest real entry and day pass')}
  else await Promise.all([enter(host,'Harper',37),enter(guest,'Kai',21)])
  await Promise.all([host,guest].map(p=>p.evaluate(()=>visit.offlineGarden())))
  await click(host,'Host a room')
  await wait(host,()=>visit.read().code)
  const code=(await read(host)).code
  await join(host,guest,code)
  if(loopbackGarden)console.log('PASS separate local WebSocket fixture room and real application guests connected; not native WebRTC')
  async function addVisitor(p) {
    const actor=await p.evaluate(()=>visit.meetContact())
    await click(p,/Add .* to contacts/)
    await close(p)
    await p.keyboard.press('x')
    await activate(p.locator('.phoneApps').getByRole('button',{name:'Messages',exact:true}))
    await click(p,actor.name+' · '+actor.role)
    return actor
  }
  const contact=await addVisitor(guest)
  const state=p=>p.evaluate(id=>visit.gardenState(id),contact.id)
  const setup=async()=>{
    const source=await host.evaluate(id=>visit.prepareMeetup(id,true),contact.id)
    await guest.evaluate(point=>visit.standWithHost(point),source)
    await wait(host,()=>visit.gardenState().together)
    return source
  }
  const phase=async value=>Promise.all([host,guest].map(p=>wait(p,
    phase=>(visit.gardenState().row?.phase||null)===phase, value)))
  const source=await setup()
  const originalHost=(await read(host)).save.data
  const originalGuest=(await read(guest)).save.data
  const before=(await state(guest)).credit
  assert.equal((await state(host)).contact,false)
  await click(guest,'Propose a shared garden break')
  await phase('offered')
  assert.ok((await host.innerText('#gardenPlan')).includes(source.name))
  assert.doesNotMatch(await host.innerText('#panel'),/It was nice meeting you/)
  await click(guest,'Accept shared break')
  await wait(host,()=>visit.gardenState().row?.partnerAgreed)
  assert.equal((await state(host)).seats.length,0)
  await click(host,'Decline shared break')
  await phase(null)
  assert.equal((await state(guest)).route,undefined)
  console.log('PASS guest proposal, one-sided acceptance and host decline leave the garden free')
  await click(guest,'Propose a shared garden break')
  await phase('offered')
  if(process.env.RATLAW_GARDEN_SCREENSHOT)await host.screenshot({path:process.env.RATLAW_GARDEN_SCREENSHOT+'-offer.png'})
  await click(host,'Accept shared break')
  assert.equal((await state(host)).seats.length,0)
  await click(guest,'Accept shared break')
  await phase('booked')
  const booked=await state(host),copy=await state(guest)
  assert.equal(booked.seats.length,3)
  assert.deepEqual(copy.seats,booked.seats)
  assert.equal(copy.route,booked.row.id)
  assert.equal(booked.route,booked.row.id)
  assert.equal(copy.task,'rest')
  if(loopbackGarden){
    await host.evaluate(()=>visit.earlyGardenStart())
    await wait(guest,()=>visit.gardenState().earlyGardenProbe)
    const rejected=await state(guest);assert.equal(rejected.row.phase,'booked');assert.deepEqual(rejected.seats,booked.seats)
    assert.equal(rejected.credit,before);assert.equal((await state(host)).row.phase,'booked')
    console.log('PASS premature application-layer started message cannot activate booked visit or award private credit')
  }
  await Promise.all([close(host),close(guest)])
  // Walk both players to the bench with ordinary movement before the NPC
  // arrives. Neither the NPC route nor its position is edited after booking.
  await Promise.all([host,guest].map(async p=>{
    // Closing the panel can restore pointer lock. Its change handler clears
    // held keys, so settle that transition before pressing W.
    await p.evaluate(async()=>{
      const frame=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve()))
      await frame()
      document.exitPointerLock?.()
      await frame()
    })
    await wait(p,()=>!document.pointerLockElement)
    await p.evaluate(()=>visit.faceGarden())
    await p.keyboard.down('w')
    try {await p.waitForFunction(()=>{
      const s=visit.gardenState()
      if(!s.row)throw Error('Invitation interrupted during the player walk')
      return Number.isFinite(s.distance)&&s.distance<1.7
    },null,{polling:25,timeout:30000})}
    finally {await p.keyboard.up('w')}
    await wait(p,()=>visit.gardenState().hud.includes('Meet at'))
  }))
  await wait(host,()=>visit.gardenState().seats.filter(s=>s.state==='arrived').length>=2)
  console.log('PASS both players walked to the bench and saw the meeting time')
  console.log('Waiting for NPC walk from',source.origin,'to',booked.target,'via',booked.waypoints,'waypoints')
  if(process.argv.includes('--realtime')){
    await host.waitForFunction(()=>!visit.gardenState().row||visit.gardenState().actorState==='waiting-slot',null,{polling:250,timeout:300000})
  }else{
    for(let i=0;i<48;i++){
      if(await host.evaluate(()=>visit.walkGarden())!=='travel')break
      await host.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>resolve())))
    }
  }
  const reached=await state(host)
  assert.equal(reached.actorState,'waiting-slot',JSON.stringify(reached))
  assert.ok(Math.hypot(reached.actorPos[0]-source.origin[0],reached.actorPos[1]-source.origin[1])>1)
  console.log('PASS NPC arrived under its own movement from the starting point')
  await wait(host,()=>{
    const s=visit.gardenState()
    return s.seats.length===3&&s.seats.every(seat=>seat.state==='arrived')
  })
  await host.evaluate(()=>visit.gardenTime('startMinute'))
  await phase('active')
  await wait(guest,()=>visit.gardenState().hud.includes('Stay together until'))
  assert.equal((await state(guest)).actorState,'working')
  // Test freshness and advance in the same browser task. A round trip to
  // Playwright between those operations can exceed the position timeout.
  const finishWhilePresent=()=>wait(host,()=>{
    if(!visit.partnerFresh())return false
    visit.gardenTime('endMinute')
    return true
  })
  if(process.env.RATLAW_GARDEN_SCREENSHOT){
    // A synchronous software GPU draw can take longer than the attendance
    // timeout. Freeze only the test clocks for this optional still frame.
    const pause=paused=>Promise.all([host,guest].map(p=>p.evaluate(flag=>visit.pauseForFrame(flag),paused)))
    await pause(true)
    try {
      await guest.evaluate(()=>visit.renderGarden())
      await guest.screenshot({path:process.env.RATLAW_GARDEN_SCREENSHOT+'-arrived.png'})
      await finishWhilePresent()
    }finally{await pause(false)}
  }else await finishWhilePresent()
  await phase(null)
  for(const p of [host,guest]){
    const result=await state(p)
    assert.equal(result.seats.length,0)
    assert.equal(result.route,undefined)
  }
  assert.equal((await state(guest)).credit,before+1)
  assert.equal((await state(host)).contact,false)
  for(const [p,original] of [[host,originalHost],[guest,originalGuest]]){
    const saved=(await read(p)).save.data
    for(const key of ['phoneContacts','phoneMessages','phoneInvitations','phoneReplies'])assert.deepEqual(saved[key],original[key])
  }
  assert.equal((await read(guest)).save.data.relationships[contact.id].affinity,before+1)
  console.log('PASS three replicated seats, NPC walking, both players walking, shared break and private save credit')
  await room(guest)
  assert.equal((await addVisitor(host)).id,contact.id)
  await setup()
  await click(host,'Propose a shared garden break')
  await phase('offered')
  await click(host,'Accept shared break')
  await click(guest,'Accept shared break')
  await phase('booked')
  await click(guest,'Leave shared visit')
  await wait(host,()=>!visit.read().ready)
  assert.equal((await state(host)).seats.length,0)
  assert.equal((await state(host)).route,undefined)
  assert.equal((await state(guest)).route,undefined)
  await room(host);await room(guest)
  await join(host,guest,code)
  await phase(null)
  assert.equal((await state(guest)).seats.length,0)
  assert.equal((await state(guest)).credit,before+1)
  console.log('PASS host proposal, disconnect cleanup and reconnect without inherited consent')
}

async function game(host,guest) {
  await Promise.all([enter(host,'Harper',37),enter(guest,'Kai',21)])
  console.log('PASS Classic boot and parking lot arrival on both clients')
  await click(host,'Host a room')
  await wait(host, () => visit.read().code)
  const code = (await read(host)).code
  // Require a relay while deliberately providing only STUN. No data channel can open.
  await guest.evaluate(()=>{window.requireRelay=true})
  await guest.fill('#netJoinCode',code)
  await click(guest,'Join')
  await wait(host,()=>visit.read().pending)
  assert.equal((await read(host)).seats,0)
  assert.match(await host.innerText('#netStatus'),/1\/2 visitors/)
  await wait(guest,()=>!visit.read().role)
  await wait(host,()=>!visit.read().pending && visit.read().state==='ready')
  assert.equal((await read(host)).code,code)
  assert.equal((await read(host)).seats,0)
  assert.equal(await guest.inputValue('#netJoinCode'),code)
  console.log('PASS failed negotiation releases the seat and keeps the code ready to retry')
  await click(guest,'Join')
  await wait(host,()=>visit.read().pending===1)
  await click(guest,'Cancel join')
  assert.equal(await guest.inputValue('#netJoinCode'),code)
  await guest.evaluate(()=>{window.requireRelay=false})
  await join(host,guest,code)
  assert.equal((await read(host)).pending,0)
  console.log('PASS cancelled negotiation and immediate same-code retry')
  console.log('PASS in-game native data channel, two avatars and world snapshot')
  await checkFull(guest,code)
  assert.equal((await read(host)).visitors,1)
  console.log('PASS an additional peer is refused without displacing the guest')
  for (const [a,b,message] of [[host,guest,'Meet at the inn'],[guest,host,'On my way']]) {
    await a.fill('#netChatInput',message)
    await click(a,'Send')
    await wait(b, text => document.querySelector('#netLog').textContent.includes(text),message)
  }
  console.log('PASS two-way chat')
  await close(guest)
  await guest.keyboard.press('x')
  await guest.locator('#panel.phoneMode').waitFor({state:'visible'})
  assert.equal((await read(guest)).ready,true)
  await guest.locator('.phoneApps').getByRole('button',{name:'Visit together',exact:true}).click()
  assert.match(await guest.innerText('#netStatus'),/Connected to host/)
  await guest.getByRole('button',{name:'Phone home',exact:true}).click()
  await close(guest)
  await room(guest)
  assert.equal((await read(host)).visitors,1)
  console.log('PASS guest opens the phone during a shared visit without losing the room')
  const hostSave=(await read(host)).save, guestSave=(await read(guest)).save
  assert.notDeepEqual(hostSave.owner,guestSave.owner)
  assert.ok(hostSave.data.showReminder && guestSave.data.showReminder)
  assert.notEqual(hostSave.data.showReminder.start,guestSave.data.showReminder.start)
  const personal = async () => {
    for (const [p,original,name,cash] of [[host,hostSave,'Harper',37],[guest,guestSave,'Kai',21]]) {
      const {save, cash:balance} = await read(p)
      assert.deepEqual(save.owner,original.owner)
      assert.equal(balance,cash)
      assert.equal(save.data.wallet,cash)
      assert.equal(save.data.admission.name,name)
      assert.equal(save.data.showReminder.id,original.data.showReminder.id)
      assert.equal(save.data.showReminder.start,original.data.showReminder.start)
      assert.deepEqual(save.data.bag,original.data.bag)
      assert.deepEqual(save.data.rewardClaims,original.data.rewardClaims)
    }
  }
  await personal()
  assert.equal((await guest.evaluate(()=>visit.atKeeper())).walkable,true)
  await host.evaluate(()=>visit.atDesk('hotel'))
  assert.notEqual((await host.evaluate(()=>visit.keeper())).district,(await guest.evaluate(()=>visit.keeper())).district)
  await host.evaluate(()=>visit.advanceToShow('keeper'))
  await wait(guest,()=>visit.keeper().state==='show')
  await wait(guest,()=>visit.keeper().attended)
  assert.equal((await host.evaluate(()=>visit.keeper())).attended,false)
  await host.evaluate(()=>visit.finishShow('keeper'))
  await wait(guest,()=>visit.keeper().state==='ended')
  assert.equal((await guest.evaluate(()=>visit.keeper())).attended,true)
  console.log('PASS split-district keeper talk, host timing and personal attendance')
  await Promise.all([host,guest].map(close))
  const inn = async p => {
    assert.deepEqual(await p.evaluate(()=>visit.atDesk('hotel')),{walkable:true,target:'hotel'})
    await p.keyboard.press('e')
    await wait(p, () => visit.read().modal==='inn')
  }
  const propose = async (option=/^Rest 1 hour/) => {
    await inn(host)
    if (option==='diver') {
      await click(host,'Keeper talks and aquarium visits')
      option=/Aquarium window maintenance/
    }
    await click(host,option)
    if (option==='Choose a weekday and time') {
      const fields = host.locator('.wakeFields select')
      for (const [i,value] of ['4','23','3'].entries())await fields.nth(i).selectOption(value)
      await click(host,'Review wake-up time')
    }
    await click(host,'I agree · Ask my partner')
  }
  const vote = async () => {
    await wait(guest, () => !!visit.read().vote)
    const {vote} = await read(host)
    assert.deepEqual((await read(guest)).vote,vote)
    return vote.total
  }
  const settled = () => Promise.all([host,guest].map(p=>wait(p,()=>!visit.read().vote)))
  const before = (await read(host)).minute
  await inn(guest)
  assert.match(await guest.innerText('#panel'),/Your host chooses/)
  assert.equal(await guest.getByRole('button',{name:/^Rest 1 hour/}).count(),0)
  await close(guest)
  await room(guest)
  await propose()
  await wait(host,()=>document.querySelector('#toast').textContent.includes('partner is busy'))
  await settled()
  await close(guest)
  for (const [page,action] of [[guest,'Decline'],[host,'Cancel request']]) {
    await propose()
    await vote()
    await click(page,action)
    await settled()
  }
  assert.ok((await read(host)).minute < before+10)
  assert.ok((await read(guest)).minute < before+10)
  console.log('PASS physical front desk, host authority, busy, decline and cancel')
  const agree = async (option) => {
    await propose(option)
    const total = await vote()
    await click(guest,'I agree · Advance together')
    await settled()
    for (const p of [host,guest]) {
      const {minute,save} = await read(p)
      assert.ok(minute >= total && minute < total+2)
      const calendar = save.data.calendar
      assert.equal(Math.floor(calendar.day*1440+calendar.minute),total)
    }
    return total
  }
  const wake = await agree()
  assert.ok(wake >= Math.floor(before)+60 && wake < before+70)
  await personal()
  console.log('PASS consent to one hour, matching clocks and separate wallets, reminders and saves')
  await agree('diver')
  assert.ok(await guest.evaluate(()=>visit.atAquarium()))
  assert.notEqual((await host.evaluate(()=>visit.diver())).district,(await guest.evaluate(()=>visit.diver())).district)
  await host.evaluate(()=>visit.advanceToShow('diver'))
  await wait(guest,()=>visit.diver().visible && visit.diver().elapsed>0 && visit.diver().attended)
  assert.equal((await host.evaluate(()=>visit.diver())).attended,false)
  await wait(host,()=>visit.bookings().reservations.length>0)
  const bookings=await host.evaluate(()=>visit.bookings())
  await wait(guest, rev=>visit.bookings().revision>=rev,bookings.revision)
  const mirrored=await guest.evaluate(()=>visit.bookings())
  assert.ok(bookings.reservations.some(r=>mirrored.reservations.some(m=>m.id===r.id &&
    m.actorId===r.actorId && m.venueId===r.venueId && m.startMinute===r.startMinute && m.endMinute===r.endMinute)))
  const changed=await host.evaluate(()=>visit.rescheduleBooking())
  await wait(guest, revision=>visit.bookings().revision>=revision,changed.revision)
  const changedGuest=await guest.evaluate(()=>visit.bookings())
  const mirroredChange=changedGuest.reservations.find(r=>r.id===changed.after.id)
  assert.ok(mirroredChange)
  assert.equal(mirroredChange.venueId,changed.after.venueId)
  assert.equal(mirroredChange.startMinute,changed.after.startMinute)
  assert.equal(mirroredChange.endMinute,changed.after.endMinute)
  const changedActor=await guest.evaluate(id=>visit.npc(id),changed.after.actorId)
  assert.equal(changedActor.reservationStartMinute,changed.after.startMinute)
  const relocated=await host.evaluate(()=>visit.rescheduleBooking('venue'))
  assert.notEqual(relocated.after.venueId,changed.after.venueId)
  await wait(guest, revision=>visit.bookings().revision>=revision,relocated.revision)
  const relocatedGuest=await guest.evaluate(()=>visit.bookings()).then(snapshot=>snapshot.reservations.find(r=>r.id===relocated.after.id))
  assert.deepEqual({venueId:relocatedGuest.venueId,startMinute:relocatedGuest.startMinute,endMinute:relocatedGuest.endMinute},
    {venueId:relocated.after.venueId,startMinute:relocated.after.startMinute,endMinute:relocated.after.endMinute})
  const relocatedActor=await guest.evaluate(id=>visit.npc(id),relocated.after.actorId)
  assert.equal(relocatedActor.venueId,relocated.after.venueId)
  assert.equal(relocatedActor.reservationStartMinute,relocated.after.startMinute)
  await guest.evaluate(()=>visit.disconnect())
  await wait(host,()=>visit.read().state==='ready' && !visit.read().visitors)
  await wait(guest,()=>!visit.read().role)
  await Promise.all([host,guest].map(room))
  await join(host,guest,code)
  await Promise.all([host,guest].map(close))
  await wait(guest,revision=>visit.bookings().revision>=revision,relocated.revision)
  const recoveredChange=await guest.evaluate(()=>visit.bookings()).then(snapshot=>snapshot.reservations.find(r=>r.id===relocated.after.id))
  assert.deepEqual({venueId:recoveredChange.venueId,startMinute:recoveredChange.startMinute,endMinute:recoveredChange.endMinute},
    {venueId:relocated.after.venueId,startMinute:relocated.after.startMinute,endMinute:relocated.after.endMinute})
  const recoveredActor=await guest.evaluate(id=>visit.npc(id),relocated.after.actorId)
  assert.equal(recoveredActor.venueId,relocated.after.venueId)
  assert.equal(recoveredActor.reservationStartMinute,relocated.after.startMinute)
  console.log('PASS active aquarium booking time/venue reschedule and reconnect recovery')
  await host.evaluate(()=>visit.finishShow('diver'))
  await wait(guest,()=>visit.diver().state==='ended')
  const diverAfter=await guest.evaluate(()=>visit.diver())
  assert.equal(diverAfter.visible,false,'guest must hide the diver after the host finishes')
  assert.equal((await host.evaluate(()=>visit.diver())).visible,false)
  console.log('PASS separate districts, shared NPC booking, aquarium attendance and diver exit')
  const reservationBeforeRecovery=await host.evaluate(()=>visit.bookings())
  assert.ok(reservationBeforeRecovery.reservations.length>0)
  const actorId=reservationBeforeRecovery.reservations[0].actorId
  await guest.evaluate(()=>visit.disconnect())
  await wait(host,()=>visit.read().state==='ready' && !visit.read().visitors)
  await wait(guest,()=>!visit.read().role)
  await Promise.all([host,guest].map(room))
  await join(host,guest,code)
  await Promise.all([host,guest].map(close))
  const hostActor=await host.evaluate(id=>visit.npc(id),actorId)
  await wait(guest,([id,state])=> {
    const actor=visit.npc(id)
    return actor?.networkControlled && actor.state===state
  },[actorId,hostActor.state])
  const guestActor=await guest.evaluate(id=>visit.npc(id),actorId)
  assert.equal(guestActor.reservationId,hostActor.reservationId)
  console.log('PASS reconnect restores the active NPC reservation and actor state')
  await guest.evaluate(()=>visit.disconnect())
  await wait(host,()=>visit.read().state==='ready' && !visit.read().visitors)
  await wait(guest,()=>!visit.read().role)
  const expired=await host.evaluate(()=>visit.expireBookings())
  assert.ok(expired.expired>0)
  assert.equal(expired.after.reservations.length,0)
  await Promise.all([host,guest].map(room))
  await join(host,guest,code)
  await Promise.all([host,guest].map(close))
  const authoritative=await host.evaluate(()=>visit.publishBookings())
  await wait(guest, expected=> {
    const snapshot=visit.bookings()
    return snapshot.revision>=expected.revision && JSON.stringify(snapshot.reservations)===JSON.stringify(expected.reservations)
  },authoritative)
  const recoveredBookings=await guest.evaluate(()=>visit.bookings())
  assert.ok(expired.before.reservations.every(stale=>!recoveredBookings.reservations.some(current=>
    current.id===stale.id&&current.venueId===stale.venueId&&current.startMinute===stale.startMinute&&current.endMinute===stale.endMinute)))
  console.log('PASS reconnect clears expired host reservations and adopts current capacity')
  await propose()
  const interrupted = await vote()
  await guest.evaluate(()=>visit.disconnect())
  await wait(host,()=>visit.read().state==='ready' && !visit.read().visitors)
  await wait(guest,()=>!visit.read().role && !visit.read().visitors)
  await settled()
  assert.ok((await read(host)).minute < interrupted)
  assert.equal((await read(host)).code,code)
  await Promise.all([host,guest].map(room))
  await join(host,guest,code)
  await Promise.all([host,guest].map(close))
  assert.equal(await agree('Choose a weekday and time'),5*1440-15)
  const last = await host.evaluate(()=>visit.nearMidnight())
  assert.equal(last.day,4)
  assert.equal(last.minute,1439.9)
  await wait(guest,rev=>visit.read().revision>=rev && visit.read().minute>=5*1440,last.revision)
  assert.ok((await read(guest)).minute<5*1440+2)
  console.log('PASS Friday 11:45 pm rest and Saturday rollover')
  assert.equal(await agree(/^Wake 15 minutes early/),hostSave.data.showReminder.start-15)
  await personal()
  console.log('PASS same-code rejoin and Saturday reminder wake-up')
  assert.deepEqual(await guest.evaluate(()=>visit.atStage()),{walkable:true,target:'event'})
  await wait(host,()=>visit.stage().partnerHere && !visit.stage().here)
  await guest.keyboard.press('e')
  await guest.locator('#panel').waitFor({state:'visible'})
  const guestCouldStart=await guest.getByRole('button',{name:/Listen to the trio|Enable sound and listen/}).count()
  await close(guest)
  await host.evaluate(()=>visit.advanceToShow())
  await wait(guest,()=>visit.stage().state==='show' && visit.stage().attended)
  await guest.waitForFunction(()=>visit.stage().elapsed>0.2,null,{timeout:6000}).catch(async()=>{
    throw Error('Guest at Saturday show, host still at inn. Stage did not advance. '+JSON.stringify(await host.evaluate(()=>visit.stage())))
  })
  assert.equal(guestCouldStart,0,'guest cannot start a shared performance early')
  assert.equal((await host.evaluate(()=>visit.stage())).attended,false)
  assert.equal((await read(guest)).save.data.journey.events['lantern-trio'],true)
  assert.ok(!(await read(host)).save.data.journey.events['lantern-trio'])
  assert.equal((await read(guest)).save.data.showReminder.start,guestSave.data.showReminder.start)
  console.log('PASS guest-only Saturday stage visit, shared progress and personal attendance')
  const during=await host.evaluate(()=>visit.stage())
  await guest.evaluate(()=>visit.disconnect())
  await wait(host,()=>visit.read().state==='ready' && !visit.read().visitors)
  await wait(guest,()=>!visit.read().role)
  await Promise.all([host,guest].map(room))
  await join(host,guest,code)
  await Promise.all([host,guest].map(close))
  await wait(host,()=>visit.stage().partnerHere)
  await wait(guest,t=>visit.stage().state==='show' && visit.stage().elapsed>t,during.elapsed)
  assert.equal((await guest.evaluate(()=>visit.stage())).day,5)
  assert.equal((await guest.evaluate(()=>visit.stage())).phase,'playing')
  await host.evaluate(()=>visit.finishShow('jazz'))
  await wait(guest,()=>visit.stage().state==='ended')
  const ended=await guest.evaluate(()=>visit.stage())
  assert.notEqual(ended.phase,'playing','the guest must see the musicians leave when their set ends')
  assert.equal((await host.evaluate(()=>visit.stage())).attended,false)
  console.log('PASS reconnect during Saturday set, resumed playback and stage exit')
  assert.equal(await agree(/River Hymn Ensemble/),guestSave.data.showReminder.start-15)
  const journal=page=>page.evaluate(()=>visit.journal().join(' / '))
  assert.match(await journal(guest),/Saturday jazz/)
  assert.doesNotMatch(await journal(guest),/Sunday gospel/)
  await wait(host,()=>visit.stage().partnerHere)
  await host.evaluate(()=>visit.advanceToShow())
  await wait(guest,()=>visit.stage().day===6 && visit.stage().elapsed>0.2 && visit.stage().phase==='playing')
  await wait(guest,()=>visit.journal().some(title=>title.includes('Sunday gospel')))
  assert.match(await journal(guest),/Saturday jazz/)
  assert.doesNotMatch(await journal(host),/Saturday jazz|Sunday gospel|Aquarium window maintenance/)
  console.log('PASS Sunday stage reset and separate weekend attendance')
  await guest.evaluate(()=>visit.clearWorldTrace())
  const drift=await host.evaluate(()=>visit.runDrift(14))
  assert.ok(Math.abs(drift.end-(drift.start+14*1440))<1e-7)
  assert.equal(drift.checkpoints.length,56)
  for(let index=0;index<drift.checkpoints.length;index++){
    const checkpoint=drift.checkpoints[index]
    assert.ok(Math.abs(checkpoint.absoluteMinute-(drift.start+(index+1)*360))<1e-7)
    assert.ok(checkpoint.events.every(event=>['waiting','show','ended'].includes(event.state)&&Number.isFinite(event.elapsed)&&event.elapsed>=0))
  }
  for(let index=0;index<28;index++){
    const first=drift.checkpoints[index],repeat=drift.checkpoints[index+28]
    assert.ok(Math.abs((repeat.absoluteMinute-first.absoluteMinute)-7*1440)<1e-7)
    assert.deepEqual(repeat.events.map(({id,state})=>({id,state})),first.events.map(({id,state})=>({id,state})))
  }
  const finalDrift=drift.checkpoints.at(-1)
  await wait(guest,checkpoints=>{
    const rows=new Map(visit.worldTrace().map(row=>[row.revision,row]))
    return checkpoints.every(checkpoint=>{
      const row=rows.get(checkpoint.revision)
      return row&&row.absoluteMinute===checkpoint.absoluteMinute&&JSON.stringify(row.events)===JSON.stringify(checkpoint.events)
    })
  },drift.checkpoints)
  await wait(guest,checkpoint=>visit.read().revision>=checkpoint.revision&&visit.read().minute>=checkpoint.absoluteMinute,finalDrift)
  console.log('PASS fourteen-day shared clock and recurring-event drift trace')
  await room(host)
  await click(host,'Leave shared visit')
  await wait(guest,()=>!visit.read().role && !visit.read().visitors)
  await close(host)
  await inn(guest)
  await click(guest,/^Rest 1 hour/)
  await click(guest,'Confirm rest')
  assert.ok((await read(guest)).minute > (await read(host)).minute+55)
  console.log('PASS host departure and independent solo rest')
  await Promise.all([host,guest].map(async (p)=>{
    const before = await read(p)
    await p.reload({waitUntil:'commit'})
    await p.locator('#enter').waitFor({state:'visible',timeout:180000})
    await p.waitForFunction(()=>!document.querySelector('#enter').disabled,null,{timeout:180000,polling:100})
    await p.click('#enter',{timeout:10000})
    const after = await read(p)
    assert.equal(after.role,'')
    assert.equal(after.arrival,false)
    assert.equal(after.cash,before.cash)
    assert.deepEqual(after.save.owner,before.save.owner)
    assert.deepEqual(after.save.data.admission,before.save.data.admission)
    assert.deepEqual(after.save.data.showReminder,before.save.data.showReminder)
    if(p===guest) {
      assert.match(await journal(p),/Saturday jazz/)
      assert.match(await journal(p),/Sunday gospel/)
    }
    assert.ok(Math.abs(after.minute-before.minute)<3)
  }))
  console.log('PASS independent save reloads, admission, personal reminders and offline clocks')
}

let failed = false
try {
  if (process.argv.includes('--phone')) await phone(await client('phone'))
  else if (process.argv.includes('--garden')||loopbackGarden) await garden(...await Promise.all([client('host'),client('guest')]))
  else {
    const [host, guest] = await Promise.all([client('host'),client('guest')])
    if (!process.argv.includes('--game')) await harness(host,guest)
    if (!process.argv.includes('--harness')) await game(host,guest)
  }
  assert.deepEqual(errors,[])
} catch (e) {
  failed = true
  console.error(e.stack)
  for (const p of pages) console.error(await p.evaluate(() => {
    const state = window.visit?.read()
    if (state) delete state.save
    return [state, JSON.stringify(window.visit?.gardenState()), window.RatlawBoot?.status?.(), ['log','status','enter','error','panel','toast'].map(id=>document.getElementById(id)?.innerText?.slice(-550))]
  }).catch(String))
} finally {
  await Promise.allSettled(browsers.map(b=>b.close()))
  signaling.close()
  socket?.close()
  if(wsServer){for(const ws of wsServer.clients)ws.terminate();wsServer.close()}
  // PeerServer keeps its internal expiry intervals alive.
  process.exit(failed ? 1 : 0)
}
