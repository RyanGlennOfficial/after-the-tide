import * as THREE from './wild/three.module.min.js?v=3.16.16';
import { districts, regions, localPlaces, gates } from './geography.js?v=3.16.16';
import { createMasterWorld } from './master-world.js?v=3.16.16';

const $ = id => document.getElementById(id);
const canvas = $('world');
const loadScreen = $('loadScreen');
const toast = $('toast');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa9c7c6);
scene.fog = new THREE.Fog(0x99b8b4, 180, 660);
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, .12, 1150);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const master = createMasterWorld(THREE, scene);
const worldCounts = { districts:districts.length, regions:regions.length, localStops:localPlaces.length };
$('districtCount').textContent = worldCounts.districts;
$('regionCount').textContent = worldCounts.regions;
$('stopCount').textContent = worldCounts.localStops;
$('mapCounts').textContent = worldCounts.districts + ' districts · ' + worldCounts.regions + ' regions · ' + worldCounts.localStops + ' local stops';
$('devCounts').textContent = worldCounts.districts + ' districts · ' + worldCounts.regions + ' regions · ' + worldCounts.localStops + ' local stops. The map and walking framework come from the new geography registry.';
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(760, 32, 22),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { zenith: { value: new THREE.Color(0x4f7a81) }, horizon: { value: new THREE.Color(0xf1c898) } },
    vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'varying vec3 v;uniform vec3 zenith;uniform vec3 horizon;void main(){float h=smoothstep(-.15,.68,normalize(v).y);gl_FragColor=vec4(mix(horizon,zenith,h),1.0);}'
  })
);
scene.add(sky);
scene.add(new THREE.HemisphereLight(0xf7e7cd, 0x536957, 2.0));
const sun = new THREE.DirectionalLight(0xffd8a5, 2.4);
sun.position.set(-180, 275, -95);
sun.castShadow = true;
sun.shadow.mapSize.set(1536, 1536);
sun.shadow.camera.left = -360;
sun.shadow.camera.right = 360;
sun.shadow.camera.top = 460;
sun.shadow.camera.bottom = -300;
sun.shadow.bias = -.00022;
scene.add(sun);
scene.add(sun.target);
const fill = new THREE.DirectionalLight(0xb5d4d0, .7);
fill.position.set(260, 120, 280);
scene.add(fill);

function makeMaterial(hex, roughness = .82) {
  return new THREE.MeshStandardMaterial({ color: hex, roughness });
}
const avatar = new THREE.Group();
avatar.name = 'new-world-player-avatar';
const jacket = makeMaterial(0x9b654d);
const trousers = makeMaterial(0x344c45);
const skin = makeMaterial(0xd7ae88);
const hair = makeMaterial(0x49352d);
const boot = makeMaterial(0x312c27);
function avatarPart(geometry, material, x, y, z, sx = 1, sy = 1, sz = 1) {
  const item = new THREE.Mesh(geometry, material);
  item.position.set(x, y, z);
  item.scale.set(sx, sy, sz);
  item.castShadow = true;
  item.receiveShadow = true;
  avatar.add(item);
  return item;
}
avatarPart(new THREE.CylinderGeometry(.3, .36, .78, 9), jacket, 0, 1.12, 0);
avatarPart(new THREE.SphereGeometry(.24, 12, 10), skin, 0, 1.72, 0);
avatarPart(new THREE.SphereGeometry(.255, 10, 8), hair, 0, 1.85, -.015, 1.02, .64, 1);
avatarPart(new THREE.CylinderGeometry(.14, .18, .64, 8), trousers, -.13, .45, 0);
avatarPart(new THREE.CylinderGeometry(.14, .18, .64, 8), trousers, .13, .45, 0);
avatarPart(new THREE.BoxGeometry(.24, .12, .36), boot, -.13, .1, .05);
avatarPart(new THREE.BoxGeometry(.24, .12, .36), boot, .13, .1, .05);
avatarPart(new THREE.CylinderGeometry(.105, .13, .59, 8), jacket, -.37, 1.12, 0);
avatarPart(new THREE.CylinderGeometry(.105, .13, .59, 8), jacket, .37, 1.12, 0);
const avatarShadow = new THREE.Mesh(new THREE.CircleGeometry(.72, 18), new THREE.MeshBasicMaterial({ color: 0x17251d, transparent: true, opacity: .32, depthWrite: false }));
avatarShadow.rotation.x = -Math.PI / 2;
avatarShadow.position.y = .045;
avatar.add(avatarShadow);
scene.add(avatar);

const arrival = districts.find(d => d.id === 'arrival-exchange');
const player = { x: 0, z: -30, y: 0, yaw: 0 };
let started = false;
let devActive = false;
let gatesOpen = false;
let waypoint = null;
let pointerDown = false;
let lastPointer = null;
let cameraPitch = .17;
let toastTimer = 0;
let lastFrame = performance.now();
const pressed = new Set();

function surfaceY(x, z, dev = gatesOpen) {
  const hit = master.routeAt(x, z, dev);
  return hit ? hit.y : 0;
}
function updatePlayerTransform() {
  player.y = surfaceY(player.x, player.z);
  avatar.position.set(player.x, player.y, player.z);
  avatar.rotation.y = player.yaw;
}
function cameraFollow() {
  const behind = 7.4;
  const desired = new THREE.Vector3(
    player.x - Math.sin(player.yaw) * behind,
    player.y + 4.1 + cameraPitch * 8,
    player.z - Math.cos(player.yaw) * behind
  );
  camera.position.lerp(desired, .14);
  const look = new THREE.Vector3(
    player.x + Math.sin(player.yaw) * 3.1,
    player.y + 1.3 - cameraPitch * 2,
    player.z + Math.cos(player.yaw) * 4.2
  );
  camera.lookAt(look);
  sky.position.copy(camera.position);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2700);
}
function updateHud() {
  const d = master.districtAt(player.x, player.z);
  $('districtName').textContent = d.name;
  $('positionReadout').textContent = 'X ' + Math.round(player.x) + '  ·  Z ' + Math.round(player.z);
  if (waypoint) {
    const dist = Math.round(Math.hypot(waypoint.x - player.x, waypoint.z - player.z));
    const dir = Math.atan2(waypoint.x - player.x, waypoint.z - player.z) - player.yaw;
    const arrow = ['↑','↗','→','↘','↓','↙','←','↖'][Math.round(((dir / (Math.PI * 2) + 1) % 1) * 8) % 8];
    $('waypointReadout').textContent = arrow + '  ' + waypoint.name + '  ·  ' + dist + ' m';
    $('waypointHud').hidden = false;
  } else $('waypointHud').hidden = true;
}
function nearestGate(x, z) {
  let best = null, d = Infinity;
  for (const gate of gates) {
    if (gate.state === 'open' || gate.state === 'secret') continue;
    const dist = Math.hypot(x - gate.start[0], z - gate.start[1]);
    if (dist < d) { d = dist; best = gate; }
  }
  return d < 12 ? best : null;
}
function movement(dt) {
  if (!started || $('mapDialog').open || $('devDialog').open) return;
  const forward = (pressed.has('w') || pressed.has('arrowup') ? 1 : 0) - (pressed.has('s') || pressed.has('arrowdown') ? 1 : 0);
  const side = (pressed.has('d') ? 1 : 0) - (pressed.has('a') ? 1 : 0);
  const turn = (pressed.has('arrowright') ? 1 : 0) - (pressed.has('arrowleft') ? 1 : 0);
  player.yaw -= turn * dt * 1.9;
  if (!forward && !side) { avatar.rotation.y = player.yaw; return; }
  const mag = Math.hypot(forward, side) || 1;
  const f = forward / mag, s = side / mag;
  const dx = Math.sin(player.yaw) * f + Math.cos(player.yaw) * s;
  const dz = Math.cos(player.yaw) * f - Math.sin(player.yaw) * s;
  const speed = pressed.has('shift') ? 10.5 : 6.2;
  const nx = player.x + dx * speed * dt, nz = player.z + dz * speed * dt;
  if (master.isWalkable(nx, nz, gatesOpen)) {
    player.x = nx;
    player.z = nz;
    updatePlayerTransform();
  } else if (!movement.lastBlocked || performance.now() - movement.lastBlocked > 1600) {
    const gate = nearestGate(nx, nz);
    showToast(gate && !gatesOpen ? gate.name + ' is closed. Open DEVMENU. and unlock expansion gates to explore it.' : 'That trail has not opened yet.');
    movement.lastBlocked = performance.now();
  }
}
function frame(now) {
  const dt = Math.min(.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  movement(dt);
  cameraFollow();
  if (waypoint) waypoint.ring.rotation.z += dt * .7;
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
const regionChildren = new Map();
const placeChildren = new Map();
function indexByParent(rows, target) {
  for (const row of rows) {
    const key = row.parentId || '';
    if (!target.has(key)) target.set(key, []);
    target.get(key).push(row);
  }
  for (const list of target.values()) list.sort((a,b) => String(a.name).localeCompare(String(b.name)));
}
indexByParent(regions, regionChildren);
indexByParent(localPlaces, placeChildren);
const targetById = new Map();
for (const item of [...districts, ...regions, ...localPlaces]) targetById.set(item.id, item);
const svgNs = 'http://www.w3.org/2000/svg';
function mapXY(x, z) { return [x, -z]; }
function svgElement(name, attrs = {}) {
  const node = document.createElementNS(svgNs, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}
function drawMap() {
  const svg = $('worldMap');
  svg.replaceChildren();
  svg.setAttribute('viewBox', '-510 -755 1020 915');
  const water = svgElement('path', { d:'M214 -132 L255 -126 L301 -132 L340 -153 L370 -186 L392 -226 L402 -275 L401 -322 L384 -365 L352 -398 L308 -411 L263 -406 L229 -385 L215 -366 Z', fill:'#416d70', stroke:'#91a5a0', 'stroke-width':'2' });
  svg.append(water);
  const lakeLine = svgElement('path', { d:'M51 -202 L83 -214 L107 -239 L118 -277 L112 -310 L86 -338 L46 -353 L0 -360 L-52 -350 L-86 -334 L-110 -309 L-119 -272 L-108 -236 L-78 -211 L-46 -202 Z', fill:'#4b898e', stroke:'#a7c1b5', 'stroke-width':'2' });
  svg.append(lakeLine);
  for (const link of master.links) {
    if (link.state === 'secret') continue;
    const d = link.points.map((p,i) => (i ? 'L ' : 'M ') + p[0] + ' ' + (-p[1])).join(' ');
    svg.append(svgElement('path', {
      d, fill:'none', stroke:link.state === 'open' ? '#a5c38e' : '#c8b583',
      'stroke-width':link.state === 'open' ? String(link.width || 5) : '2.2',
      'stroke-linecap':'round', 'stroke-linejoin':'round',
      'stroke-dasharray':link.state === 'open' ? 'none' : '5 5',
      opacity:link.state === 'open' ? '.76' : '.48'
    }));
  }
  for (const place of localPlaces) {
    if (place.state === 'secret') continue;
    const xy = mapXY(place.x, place.z);
    svg.append(svgElement('circle', { cx:xy[0], cy:xy[1], r:'2.1', fill:place.state === 'open' ? '#b4d5ad' : '#9db6aa', opacity:'.78' }));
  }
  for (const region of regions) {
    if (region.state === 'secret') continue;
    const xy = mapXY(region.x, region.z);
    svg.append(svgElement('circle', { cx:xy[0], cy:xy[1], r:'4.1', fill:region.state === 'open' ? '#e5d191' : '#bec5a0', stroke:'#263c32', 'stroke-width':'1.5' }));
    const t = svgElement('text', { x:xy[0] + 5, y:xy[1] - 4, fill:'#dce3ce', 'font-size':'8', 'font-family':'system-ui', 'paint-order':'stroke', stroke:'#182821', 'stroke-width':'2.5' });
    t.textContent = region.name;
    svg.append(t);
  }
  for (const district of districts) {
    const xy = mapXY(district.x, district.z);
    const dot = svgElement('circle', { cx:xy[0], cy:xy[1], r:'7', fill:district.id === 'arrival-exchange' ? '#f1d89b' : '#d1bc85', stroke:'#183028', 'stroke-width':'2' });
    svg.append(dot);
    const labelX = district.id === 'celestial-observatory' ? xy[0] + 17 : xy[0] + 9;
    const labelY = district.id === 'celestial-observatory' ? xy[1] + 14 : xy[1] + 3;
    const label = svgElement('text', { x:labelX, y:labelY, fill:'#fff0d2', 'font-size':'10', 'font-weight':'700', 'font-family':'system-ui', 'paint-order':'stroke', stroke:'#182821', 'stroke-width':'3' });
    label.textContent = district.name;
    svg.append(label);
  }
  if (waypoint) {
    const p = mapXY(waypoint.x, waypoint.z);
    svg.append(svgElement('circle', { cx:p[0], cy:p[1], r:'10', fill:'none', stroke:'#76e0d2', 'stroke-width':'2' }));
    svg.append(svgElement('circle', { cx:p[0], cy:p[1], r:'3', fill:'#76e0d2' }));
  }
  const current = mapXY(player.x, player.z);
  svg.append(svgElement('circle', { cx:current[0], cy:current[1], r:'5', fill:'#ffffff', stroke:'#263d33', 'stroke-width':'2' }));
}
function stateText(item) {
  if (item.state === 'secret') return 'undiscovered';
  if (item.state === 'open') return 'open';
  if (gatesOpen && item.state !== 'remote' && item.state !== 'secret') return 'open in dev';
  if (item.state === 'partial') return 'partial';
  if (item.state === 'remote') return 'remote';
  if (item.state === 'closed') return 'closed';
  return 'planned';
}
function entryButton(item, kind) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'map-entry';
  b.dataset.targetId = item.id;
  b.dataset.kind = kind;
  b.dataset.state = item.state || 'planned';
  const name = item.state === 'secret' ? 'Undiscovered reserve' : (item.code ? item.code + ' · ' : '') + item.name;
  b.innerHTML = '<span class="entry-name">' + esc(name) + '</span><span class="entry-state">' + esc(stateText(item)) + '</span>';
  return b;
}
function renderAtlas() {
  const host = $('atlasList');
  const filter = $('mapSearch').value.trim().toLowerCase();
  host.replaceChildren();
  const usedRegions = new Set(), usedPlaces = new Set();
  let visibleDistricts = 0;
  function addPlaces(parentId, list) {
    for (const place of placeChildren.get(parentId) || []) {
      usedPlaces.add(place.id);
      const text = ((place.code || '') + ' ' + place.name).toLowerCase();
      if (!filter || text.includes(filter)) list.append(entryButton(place, 'local stop'));
    }
  }
  function addRegion(region, list) {
    usedRegions.add(region.id);
    const nested = [];
    const title = entryButton(region, 'region');
    if (!filter || (region.name + ' ' + region.id).toLowerCase().includes(filter)) nested.push(title);
    const places = placeChildren.get(region.id) || [];
    for (const place of places) {
      usedPlaces.add(place.id);
      if (!filter || (place.name + ' ' + (place.code || '') + ' ' + place.id).toLowerCase().includes(filter)) nested.push(entryButton(place, 'local stop'));
    }
    for (const child of regionChildren.get(region.id) || []) addRegion(child, nested);
    for (const node of nested) list.append(node);
  }
  for (const district of districts) {
    const children = [];
    const title = entryButton(district, 'district');
    if (!filter || (district.name + ' ' + district.id).toLowerCase().includes(filter)) children.push(title);
    addPlaces(district.id, children);
    for (const region of regionChildren.get(district.id) || []) addRegion(region, children);
    if (!children.length) continue;
    visibleDistricts++;
    const details = document.createElement('details');
    details.className = 'district-card';
    details.open = !!filter || district.id === 'arrival-exchange';
    const summary = document.createElement('summary');
    const openCount = children.length;
    summary.innerHTML = '<strong>' + esc(district.name) + '</strong><span class="entry-meta">' + openCount + ' mapped entries · ' + esc(stateText(district)) + '</span>';
    details.append(summary);
    const list = document.createElement('div');
    list.className = 'entry-list';
    list.append(...children);
    details.append(list);
    host.append(details);
  }
  const unassigned = [];
  for (const region of regions) if (!usedRegions.has(region.id) && (!filter || (region.name + ' ' + region.id).toLowerCase().includes(filter))) unassigned.push(entryButton(region, 'region'));
  for (const place of localPlaces) if (!usedPlaces.has(place.id) && (!filter || (place.name + ' ' + place.id).toLowerCase().includes(filter))) unassigned.push(entryButton(place, 'local stop'));
  if (unassigned.length) {
    const details = document.createElement('details');
    details.className = 'district-card';
    details.open = true;
    details.innerHTML = '<summary><strong>Other registered regions and stops</strong><span class="entry-meta">' + unassigned.length + ' mapped entries</span></summary>';
    const list = document.createElement('div');
    list.className = 'entry-list';
    list.append(...unassigned);
    details.append(list);
    host.append(details);
  }
  if (!visibleDistricts && !unassigned.length) host.innerHTML = '<p class="atlas-note">No match in the master geography.</p>';
}
function setWaypoint(item, kind) {
  if (item.state === 'secret') { showToast('This reserve remains undiscovered.'); return; }
  const hidden = false;
  const name = hidden ? 'Undiscovered reserve' : item.name;
  waypoint = { id:item.id, name, x:item.x, z:item.z, state:item.state, kind };
  if (waypoint && waypoint.root) scene.remove(waypoint.root);
  const root = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07,.12,12,8), new THREE.MeshBasicMaterial({ color:0x78d9cb, transparent:true, opacity:.66 }));
  pole.position.y = 6;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15,.13,8,24), new THREE.MeshBasicMaterial({ color:0x9af2dc, transparent:true, opacity:.9 }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = .32;
  root.add(pole, ring);
  root.position.set(item.x, surfaceY(item.x, item.z, gatesOpen), item.z);
  scene.add(root);
  waypoint.root = root;
  $('waypointHud').hidden = false;
  updateHud();
  if (item.state === 'secret') showToast('This reserve remains undiscovered.');
  else if (item.state === 'remote') showToast(name + ' is mapped as a remote destination.');
  else if (item.state !== 'open' && !gatesOpen) showToast(name + ' is mapped behind a gate. Open developer mode to walk the reserved routes.');
  else showToast('Waypoint set for ' + name + '.');
  if ($('mapDialog').open) $('mapDialog').close();
  drawMap();
}
function clickEntry(e) {
  const button = e.target.closest('[data-target-id]');
  if (!button) return;
  const item = targetById.get(button.dataset.targetId);
  if (item) setWaypoint(item, button.dataset.kind);
}
function openMap() {
  if ($('mapDialog').open) { $('mapDialog').close(); return; }
  renderAtlas();
  drawMap();
  $('mapDialog').showModal();
}
function openDevMode() {
  devActive = true;
  $('devBadge').hidden = false;
  $('gateCount').textContent = gates.filter(g => g.state !== 'open' && g.state !== 'secret').length + ' expansion gates closed';
  $('gateStatus').textContent = gatesOpen ? 'All non-secret expansion gates are open in this session.' : 'Gates are closed in normal play.';
  $('unlockButton').textContent = gatesOpen ? 'Relock expansion gates' : 'Unlock expansion gates';
  if (!$('devDialog').open) $('devDialog').showModal();
  showToast('Developer access is local to this session. Nothing has been saved.');
}
function setGateAccess(open) {
  if (!devActive) return;
  gatesOpen = !!open;
  master.setExpansionAccess(gatesOpen);
  const count = gates.filter(g => g.state !== 'open' && g.state !== 'secret').length;
  $('gateCount').textContent = gatesOpen ? count + ' expansion gates open' : count + ' expansion gates closed';
  $('gateStatus').textContent = gatesOpen ? 'All ' + count + ' non-secret expansion gates are open in this session.' : 'Gates are closed in normal play.';
  $('unlockButton').textContent = gatesOpen ? 'Relock expansion gates' : 'Unlock expansion gates';
  if (waypoint) {
    waypoint.root.position.y = surfaceY(waypoint.x, waypoint.z, gatesOpen);
    if (waypoint.state !== 'open' && waypoint.state !== 'secret') waypoint.name = waypoint.name.replace(' (dev)', '') + (gatesOpen ? ' (dev)' : '');
  }
  renderAtlas();
  drawMap();
  showToast(gatesOpen ? 'Expansion gates unlocked for this local dev session.' : 'Expansion gates closed for normal play.');
}
$('beginButton').addEventListener('click', () => {
  started = true;
  $('welcome').hidden = true;
  $('arrivalPrompt').hidden = false;
  $('footer').hidden = false;
  canvas.focus();
  showToast('You are at the Visitor Exchange. The sanctuary lies north along the promenade.');
});
$('mapButton').addEventListener('click', openMap);
$('welcomeMapButton').addEventListener('click', openMap);
$('mapSearch').addEventListener('input', renderAtlas);
$('atlasList').addEventListener('click', clickEntry);
$('unlockButton').addEventListener('click', () => setGateAccess(!gatesOpen));
$('devBadge').addEventListener('click', openDevMode);
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => $(button.dataset.close).close()));
$('mapDialog').addEventListener('close', () => { if (started) canvas.focus(); });
$('devDialog').addEventListener('close', () => { if (started) canvas.focus(); });

let devSequence = '';
let devSequenceTimer = 0;
function isEditable(target) { return !!target && (target.isContentEditable || ['INPUT','TEXTAREA','SELECT'].includes(target.tagName)); }
window.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();
  const editable = isEditable(e.target);
  const uiControl = !!(e.target && e.target.closest && e.target.closest('button,a'));
  if (!editable && !uiControl) {
    if (e.key === 'Escape') {
      if ($('mapDialog').open) $('mapDialog').close();
      else if ($('devDialog').open) $('devDialog').close();
    }
    if (key === 'm' && !$('devDialog').open) { e.preventDefault(); if ($('mapDialog').open) $('mapDialog').close(); else openMap(); }
    const letter = e.key.length === 1 ? e.key.toUpperCase() : '';
    if (e.key === '.' && devSequence === 'DEVMENU') {
      e.preventDefault();
      devSequence = '';
      openDevMode();
    } else if (letter) {
      devSequence = (devSequence + letter).slice(-7);
      clearTimeout(devSequenceTimer);
      devSequenceTimer = setTimeout(() => { devSequence = ''; }, 950);
    }
    if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(key) && started) e.preventDefault();
    pressed.add(key);
  }
});
window.addEventListener('keyup', e => pressed.delete(e.key.toLowerCase()));
window.addEventListener('blur', () => pressed.clear());
canvas.addEventListener('pointerdown', e => {
  if (!started || e.button !== 0) return;
  pointerDown = true;
  lastPointer = { x:e.clientX, y:e.clientY };
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointerup', () => { pointerDown = false; lastPointer = null; });
canvas.addEventListener('pointercancel', () => { pointerDown = false; lastPointer = null; });
canvas.addEventListener('pointermove', e => {
  if (!pointerDown || !lastPointer || !started) return;
  const dx = e.clientX - lastPointer.x, dy = e.clientY - lastPointer.y;
  lastPointer = { x:e.clientX, y:e.clientY };
  player.yaw -= dx * .005;
  cameraPitch = Math.max(-.12, Math.min(.44, cameraPitch + dy * .001));
});

function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
  renderer.setSize(innerWidth, innerHeight);
}
window.addEventListener('resize', resize);

for (const button of document.querySelectorAll('button')) button.addEventListener('keydown', e => { if (e.key === ' ') e.stopPropagation(); });
updatePlayerTransform();
avatar.visible = true;
camera.position.set(0, 4.6, -39);
camera.lookAt(0, 1.4, -24);
scene.add(new THREE.AmbientLight(0xffffff, .28));
$('hud').hidden = false;
$('welcome').hidden = false;
$('loadScreen').hidden = true;
updateHud();
drawMap();
requestAnimationFrame(frame);
