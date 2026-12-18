import { districts, regions, routes, gates, localPlaces, lake, islands, coastline, segmentPoint, inLake } from './geography.js?v=3.16.16';

const secret = state => state === 'secret';

function polygonContains(points, x, z) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, zi] = points[i], [xj, zj] = points[j];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

function parentPoint(id) {
  const p = regions.find(item => item.id === id) || districts.find(item => item.id === id);
  return p ? [p.x, p.z] : null;
}

function buildCompleteNetwork() {
  const links = routes.map(route => ({ ...route, expansion: route.state !== 'open' }));
  for (const region of regions) {
    const from = parentPoint(region.parentId);
    if (!from || region.id === region.parentId) continue;
    const state = region.state === 'secret' ? 'secret' : region.id === 'ws001-central-lake' ? 'open' : 'planned';
    links.push({ id: 'socket-' + region.id, name: region.name, points: [from, [region.x, region.z]], state, kind: 'expansion', width: 4.1, expansion: true });
  }
  for (const place of localPlaces) {
    const from = parentPoint(place.parentId);
    if (!from) continue;
    const state = place.state === 'secret' ? 'secret' : place.state === 'open' ? 'open' : 'planned';
    links.push({ id: 'socket-' + place.id, name: place.name, points: [from, [place.x, place.z]], state, kind: 'local-stop', width: 3.2, expansion: state !== 'open' });
  }
  return links;
}

export function createMasterWorld(THREE, scene, { discoveries = {} } = {}) {
  const root = new THREE.Group();
  root.name = 'ratlaw-master-world-v1';
  scene.add(root);

  const landColors = {
    surface: 0x7b9864, canopy: 0x527a54, shore: 0x94aa7a, garden: 0x7f9b6b,
    midway: 0x9c8d72, coast: 0xc9b88e, range: 0x818b79, overlook: 0x87918a,
    terminal: 0x9b9e98, aquarium: 0x66868b, cavern: 0x766c60
  };
  const mat = (hex, options = {}) => new THREE.MeshStandardMaterial({ color: hex, roughness: .92, ...options });
  const materials = {
    path: mat(0xc9b99b), pathDev: mat(0xb9a982, { transparent: true, opacity: .24 }),
    bridge: mat(0x9c7750), water: mat(0x438a99, { roughness: .2, metalness: .12, transparent: true, opacity: .95, side: THREE.DoubleSide }),
    shore: mat(0xd0c092), stone: mat(0x887c67), wood: mat(0x604c38), brass: mat(0xd1ad6a, { metalness: .32, roughness: .55 }),
    white: mat(0xe6ddc8), dark: mat(0x263b38), glass: mat(0x8ab8b7, { roughness: .28, metalness: .12, transparent: true, opacity: .72 }),
    leafA: mat(0x4e734a), leafB: mat(0x75945b), leafC: mat(0x9ba76a), trunk: mat(0x584536), rock: mat(0x797c72)
  };
  const links = buildCompleteNetwork();
  const linkGroups = [];
  const gateGroups = [];
  const outline = [
    [-470,-88],[-410,-116],[-308,-108],[-198,-126],[-80,-120],[45,-112],[175,-92],[290,-62],[381,-12],
    [430,57],[450,150],[452,240],[432,325],[397,400],[346,455],[284,493],[222,541],[160,604],[92,674],
    [8,716],[-92,704],[-192,673],[-287,635],[-370,581],[-426,512],[-455,427],[-472,325],[-482,216],[-480,103],[-468,7]
  ];

  function terrainHeight(x, z) {
    const mountain = 19 * Math.exp(-(((x + 353) / 82) ** 2) - (((z - 343) / 155) ** 2));
    const northRidge = 8 * Math.exp(-(((z - 498) / 116) ** 2) - (((x + 4) / 190) ** 2));
    const folds = .35 * Math.sin(x * .037 + z * .021) + .22 * Math.cos(z * .044 - x * .019);
    const natural = Math.max(-.8, mountain + northRidge + folds - .3);
    let nearest = null;
    for (const link of links) if (!secret(link.state)) for (let i = 0; i < link.points.length - 1; i++) {
      const hit = segmentPoint(x,z,link.points[i],link.points[i+1]);
      if (!nearest || hit.d2 < nearest.d2) nearest = hit;
    }
    if (nearest && nearest.d2 < 144) {
      const blend = 1 - nearest.d2 / 144;
      return natural * (1 - blend) + (nearest.y - .32) * blend;
    }
    return natural;
  }

  function terrainColor(x, z, h) {
    let c;
    if (x < -260 && z > 215) c = new THREE.Color(0x777e6e).lerp(new THREE.Color(0xa5a28c), Math.min(.72, h / 27));
    else if (x > 210 && z > 110 && z < 410) c = new THREE.Color(0xc3b18a).lerp(new THREE.Color(0x82926e), Math.max(0, Math.min(.65, (z - 145) / 260)));
    else if (z > 420) c = new THREE.Color(0x718277).lerp(new THREE.Color(0xaaa994), Math.max(0, Math.min(.55, h / 19)));
    else c = new THREE.Color(0x77915f);
    const grain = .025 * Math.sin(x * .43 + z * .19) + .018 * Math.cos(z * .35 - x * .23);
    return [Math.max(0, Math.min(1, c.r + grain)), Math.max(0, Math.min(1, c.g + grain)), Math.max(0, Math.min(1, c.b + grain))];
  }

  function terrain() {
    const positions = [], colors = [], indices = [];
    const minX = -490, minZ = -130, step = 10, nx = 98, nz = 88;
    for (let iz = 0; iz <= nz; iz++) for (let ix = 0; ix <= nx; ix++) {
      const x = minX + ix * step, z = minZ + iz * step, y = terrainHeight(x, z);
      positions.push(x, y, z); colors.push(...terrainColor(x, z, y));
    }
    const id = (ix, iz) => iz * (nx + 1) + ix;
    for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx; ix++) {
      const x = minX + (ix + .5) * step, z = minZ + (iz + .5) * step;
      if (!polygonContains(outline, x, z) || inLake(x, z) || (x > 408 && z > 90 && z < 430)) continue;
      const a = id(ix, iz), b = id(ix + 1, iz), c = id(ix + 1, iz + 1), d = id(ix, iz + 1);
      indices.push(a, d, b, b, d, c);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices); geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .98, side: THREE.DoubleSide }));
    mesh.receiveShadow = true; mesh.name = 'new-contoured-park-land'; root.add(mesh);

    const waterShape = points => {
      const s = new THREE.Shape(); s.moveTo(points[0][0], points[0][1]);
      for (const p of points.slice(1)) s.lineTo(p[0], p[1]); s.closePath();
      return s;
    };
    const lakeMesh = new THREE.Mesh(new THREE.ShapeGeometry(waterShape(lake), 3), materials.water);
    lakeMesh.rotation.x = Math.PI / 2; lakeMesh.position.y = -.47; lakeMesh.name = 'central-freshwater-lake'; root.add(lakeMesh);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(210, 430), materials.water);
    sea.rotation.x = -Math.PI / 2; sea.position.set(512, -.62, 275); sea.name = 'eastern-ocean'; root.add(sea);
    const shoreLine = new THREE.BufferGeometry().setFromPoints(coastline.map(([x,z]) => new THREE.Vector3(x,.12,z)));
    const shoreline = new THREE.Line(shoreLine, new THREE.LineBasicMaterial({ color: 0xe2d3a8, transparent: true, opacity: .75 }));
    root.add(shoreline);
    for (const [x,z,r,name] of islands) {
      const island = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.13, .9, 24), materials.shore);
      island.position.set(x, -.04, z); root.add(island);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(r * .87, r * .9, .38, 24), mat(0x6f8b58));
      crown.position.set(x, .57, z); root.add(crown);
      const label = textSprite(THREE, name, 'ISLAND', .95); label.position.set(x, 4.1, z); root.add(label);
    }
  }

  function textSprite(T, title, sub, width = 1.5) {
    const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 160;
    const q = canvas.getContext('2d'); q.fillStyle = '#183630e8'; q.fillRect(5, 5, 502, 150);
    q.strokeStyle = '#d9bb7c'; q.lineWidth = 7; q.strokeRect(10, 10, 492, 140);
    q.fillStyle = '#fff0ce'; q.textAlign = 'center'; q.font = 'bold 34px Georgia'; q.fillText(title.toUpperCase(), 256, 72, 470);
    q.fillStyle = '#e9cf98'; q.font = '22px sans-serif'; q.fillText(sub.toUpperCase(), 256, 117, 460);
    const tex = new T.CanvasTexture(canvas); tex.colorSpace = T.SRGBColorSpace;
    const sprite = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    sprite.scale.set(width, width * .31, 1); return sprite;
  }

  function patch(d) {
    const color = landColors[d.level] || landColors.surface;
    const points = [];
    const radius = d.id === 'arrival-exchange' ? 35 : d.id === 'sanctuary-core' ? 62 : d.id === 'lake-country' ? 78 : d.level === 'range' ? 83 : d.level === 'coast' ? 70 : 52;
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI * 2 / 24, wobble = .88 + .11 * Math.sin(i * 2.17 + d.x) + .05 * Math.cos(i * 1.31 + d.z);
      points.push([d.x + Math.cos(a) * radius * wobble, d.z + Math.sin(a) * radius * wobble]);
    }
    const shape = new THREE.Shape(); shape.moveTo(points[0][0], points[0][1]); for (const p of points.slice(1)) shape.lineTo(p[0], p[1]); shape.closePath();
    const patchMat = mat(color, { transparent: true, opacity: .17, side: THREE.DoubleSide, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape, 2), patchMat); mesh.rotation.x = Math.PI / 2; mesh.position.y = .075; mesh.name = 'district-ground:' + d.id; root.add(mesh);
  }

  function ribbon(points, width, material, parent, yLift = .09) {
    const vertices = [], indices = [];
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i], b = points[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1;
      const nx = dz / len * width / 2, nz = -dx / len * width / 2, base = vertices.length / 3;
      const ay = (a[2] || 0) + yLift, by = (b[2] || 0) + yLift;
      vertices.push(a[0] + nx, ay, a[1] + nz, a[0] - nx, ay, a[1] - nz, b[0] + nx, by, b[1] + nz, b[0] - nx, by, b[1] - nz);
      indices.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3)); geo.setIndex(indices); geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material); mesh.material.side = THREE.DoubleSide; parent.add(mesh); return mesh;
  }

  function road(link) {
    const group = new THREE.Group(); group.name = 'route:' + link.id; root.add(group);
    const open = link.state === 'open';
    const width = link.width || (link.kind === 'expansion' ? 4 : 6);
    ribbon(link.points, open ? width : Math.min(width, 3.4), open || link.expansion ? materials.path : materials.pathDev, group, .16);
    group.userData = { state: link.state, expansion: !!link.expansion, secret: secret(link.state), link };
    linkGroups.push(group);
  }

  function marker(x, z, color, radius, h = .3) {
    const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, 0), mat(color, { metalness: .18, roughness: .6 }));
    gem.position.set(x, h, z); root.add(gem); return gem;
  }

  function signPost(x, z, title, state, height = 4.2) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, height, 8), materials.wood);
    post.position.set(x, height / 2, z); root.add(post);
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.18, .22), materials.dark);
    plaque.position.set(x, height + .2, z); root.add(plaque);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(3.94, 1.31, .12), materials.brass);
    trim.position.set(x, height + .2, z - .14); root.add(trim); trim.position.z = z + .13;
    const label = textSprite(THREE, title, state, 3.1); label.position.set(x, height + .22, z + .32); root.add(label);
  }

  function visitorExchange() {
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(25, 28, .28, 48), mat(0xb7ab91));
    plaza.position.set(0, .12, -22); plaza.name = 'visitor-exchange-plaza'; root.add(plaza);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(16, 18, .15, 40), mat(0x887b66)); inner.position.set(0, .32, -22); root.add(inner);
    const compass = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.4, .36, 12), materials.brass); compass.position.set(0, .55, -22); root.add(compass);
    const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), mat(0x78a9a3, { metalness: .25, roughness: .4 })); centerGem.position.set(0, 1.55, -22); root.add(centerGem);
    const building = new THREE.Group(); building.position.set(-16, 0, -12); root.add(building);
    const foundation = new THREE.Mesh(new THREE.BoxGeometry(19, .55, 11), materials.stone); foundation.position.y = .28; building.add(foundation);
    const hall = new THREE.Mesh(new THREE.BoxGeometry(16, 4.6, 8.5), mat(0xd1c5aa)); hall.position.set(0, 2.7, -.4); building.add(hall);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(11.6, 4.4, 4), mat(0x354a45)); roof.rotation.y = Math.PI / 4; roof.position.set(0, 7.1, -.35); building.add(roof);
    for (const side of [-1, 1]) for (const z of [-3.4, 2.5]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(.24, .3, 3.4, 10), materials.brass); col.position.set(side * 7.5, 2.35, z); building.add(col);
    }
    const title = textSprite(THREE, 'Visitor Exchange', 'Welcome · Map · Park Services', 8.6); title.position.set(-16, 8.3, -7); root.add(title);
    for (const side of [-1, 1]) {
      const bed = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.2, .45, 24), mat(0x5c734c)); bed.position.set(side * 20, .35, -20); root.add(bed);
      for (let j = 0; j < 5; j++) {
        const flower = new THREE.Mesh(new THREE.SphereGeometry(.28 + .04 * (j % 2), 8, 6), mat([0xd78b91,0xe0c277,0xb4a4c5,0xe8dac2][j % 4]));
        flower.position.set(side * 20 + Math.cos(j * 1.26) * 2.3, .84, -20 + Math.sin(j * 1.26) * 2.3); root.add(flower);
      }
    }
    const board = new THREE.Mesh(new THREE.BoxGeometry(9, 5.2, .28), materials.dark); board.position.set(13, 3.1, -19); root.add(board);
    const boardText = textSprite(THREE, 'Ratlaw', '13 districts · 56 regions · 107 local stops', 7.7); boardText.position.set(13, 3.2, -18.82); root.add(boardText);
    signPost(0, 47, 'Sanctuary Trailhead', 'WILDLIFE DISTRICT · AHEAD', 4.7);
  }

  function gates3d() {
    for (const gate of gates) {
      if (gate.state === 'open' || secret(gate.state) && !discoveries[gate.id]) continue;
      const [x,z,y = 0] = gate.start, [tx,tz] = gate.at, dx = tx - x, dz = tz - z, len = Math.hypot(dx,dz) || 1;
      const angle = Math.atan2(dx, dz), g = new THREE.Group(); g.name = 'gate:' + gate.id; root.add(g);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(Math.max(2.2,len), .28, .38), materials.wood); bar.position.set((x+tx)/2, y+1.35, (z+tz)/2); bar.rotation.y = angle; g.add(bar);
      for (const side of [-1,1]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,3.4,8), materials.brass);
        post.position.set(x - dz/len*side*1.55, y+1.7, z + dx/len*side*1.55); g.add(post);
      }
      const label = textSprite(THREE, gate.name, 'DISTRICT GATE', 4.2); label.position.set((x+tx)/2, y+4.25, (z+tz)/2); g.add(label);
      gateGroups.push({ gate, root: g });
    }
  }

  function vegetation() {
    const trunkGeo = new THREE.CylinderGeometry(.18, .28, 3.1, 7), crownGeo = new THREE.IcosahedronGeometry(1, 1);
    const trunk = new THREE.InstancedMesh(trunkGeo, materials.trunk, 240), crown = new THREE.InstancedMesh(crownGeo, materials.leafA, 240);
    const dummy = new THREE.Object3D(); let count = 0, seed = 1;
    const routeLines = links.filter(l => l.state === 'open').flatMap(l => l.points.slice(1).map((p,i) => [l.points[i],p]));
    const nearPath = (x,z) => routeLines.some(([a,b]) => segmentPoint(x,z,a,b).d2 < 10.5 ** 2);
    while (count < 240 && seed < 5000) {
      const x = -440 + ((seed * 73) % 880), z = -60 + ((seed * 127) % 760); seed++;
      if (!polygonContains(outline,x,z) || inLake(x,z) || (x > 392 && z > 100 && z < 420) || nearPath(x,z)) continue;
      const h = terrainHeight(x,z), sc = .75 + (seed % 7) * .075;
      dummy.position.set(x,h+1.55*sc,z); dummy.scale.set(sc,sc,sc); dummy.rotation.y = seed * .37; dummy.updateMatrix(); trunk.setMatrixAt(count,dummy.matrix);
      dummy.position.set(x,h+3.9*sc,z); dummy.scale.set(2.0*sc,2.35*sc,2.0*sc); dummy.updateMatrix(); crown.setMatrixAt(count,dummy.matrix); count++;
    }
    trunk.count = crown.count = count; trunk.castShadow = crown.castShadow = true; root.add(trunk,crown);
    for (let i = 0; i < 12; i++) {
      const x = -414 + (i % 4) * 29, z = 292 + Math.floor(i / 4) * 54, h = 19 + (i % 3) * 7;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(22 + (i % 4) * 5,h,7), materials.rock); peak.position.set(x,h/2 - 2,z); peak.rotation.y = i * .31; peak.castShadow = true; root.add(peak);
    }
  }

  terrain();
  for (const d of districts) patch(d);
  for (const link of links) road(link);
  for (const d of districts) {
    if (secret(d.state) && !discoveries[d.id]) continue;
    const active = d.state === 'open' || d.state === 'partial';
    marker(d.x,d.z,active ? 0xdab975 : 0x91a28d, d.id === 'arrival-exchange' ? 1.8 : 1.3, terrainHeight(d.x,d.z)+1.15);
    signPost(d.x,d.z,d.name,active ? (d.state === 'open' ? 'OPEN DISTRICT' : 'PARTIAL ACCESS') : 'GATED EXPANSION', 3.2);
  }
  for (const r of regions) {
    if (secret(r.state) && !discoveries[r.id]) continue;
    marker(r.x,r.z,r.state === 'open' ? 0x7bc28b : r.state === 'partial' ? 0xd8b46b : r.state === 'remote' ? 0x78a7c9 : 0x788c79,.62,terrainHeight(r.x,r.z)+.75);
  }
  for (const p of localPlaces) {
    if (secret(p.state) && !discoveries[p.id]) continue;
    marker(p.x,p.z,p.state === 'open' ? 0x8bc79b : p.state === 'partial' ? 0xcbb273 : 0x788b7b,.34,terrainHeight(p.x,p.z)+.46);
  }
  visitorExchange(); gates3d(); vegetation();

  function routeAt(x,z,dev = false) {
    let best = null;
    for (const link of links) {
      if (secret(link.state) || link.state !== 'open' && !dev) continue;
      for (let i = 0; i < link.points.length - 1; i++) {
        const hit = segmentPoint(x,z,link.points[i],link.points[i+1]);
        const limit = (link.width || (link.kind === 'expansion' ? 4 : 6)) / 2 + .85;
        if (hit.d2 > limit * limit) continue;
        if (!best || hit.d2 < best.d2) best = { i: 0, y: hit.y, route: link, d2: hit.d2 };
      }
    }
    return best;
  }

  function isWalkable(x,z,dev = false) {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return false;
    if (routeAt(x,z,dev)) return true;
    if (Math.hypot(x,z+22) <= 27) return true;
    if (Math.hypot(x,z-70) <= 20) return true;
    if (dev) return districts.some(d => !secret(d.state) && Math.hypot(x-d.x,z-d.z) <= 26);
    return false;
  }

  function districtAt(x,z) {
    let best = districts[0], distance = Infinity;
    for (const d of districts) { const dd = Math.hypot(x-d.x,z-d.z); if (dd < distance) { distance=dd; best=d; } }
    return best;
  }

  function setExpansionAccess(unlocked) {
    for (const group of linkGroups) {
      const { state, secret: isSecret, expansion } = group.userData;
      group.visible = !isSecret && (state === 'open' || !unlocked && expansion || unlocked && state !== 'open');
      for (const child of group.children) {
        const open = state === 'open' || unlocked && !isSecret;
        child.material = open ? materials.path : materials.pathDev;
      }
    }
    for (const item of gateGroups) item.root.visible = !(unlocked && item.gate.state !== 'secret');
  }

  setExpansionAccess(false);
  return { root, links, routeAt, isWalkable, districtAt, setExpansionAccess, get counts() { return { districts: districts.length, regions: regions.length, localStops: localPlaces.length, links: links.length, gates: gates.length }; } };
}

export { districts, regions, routes, gates, localPlaces };
