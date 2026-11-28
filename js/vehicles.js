import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { districtAt } from './world.js';

const COLORS = [0xc0c8d0, 0x14161a, 0x8a1420, 0x1a3a6a, 0xe8e4da, 0x3a5a3a, 0xb07820, 0x5a5f66, 0xd8dbe0, 0x274a4a, 0x7a1e2a, 0x2a2d33];

const KINDS = {
  sedan: { name: 'Corales S4', L: 4.6, W: 1.9, maxSpeed: 38, accel: 9, brake: 22, steer: 0.62, grip: 5.5, seat: 0.65, wheelR: 0.34 },
  sports: { name: 'Falcata GT', L: 4.4, W: 1.95, maxSpeed: 52, accel: 14, brake: 26, steer: 0.72, grip: 6.5, seat: 0.5, wheelR: 0.34 },
  super: { name: 'Aurelion S1', L: 4.5, W: 2.05, maxSpeed: 62, accel: 18, brake: 30, steer: 0.75, grip: 7.2, seat: 0.45, wheelR: 0.35 },
  suv: { name: 'Vista Cruiser', L: 5.0, W: 2.1, maxSpeed: 36, accel: 8, brake: 20, steer: 0.55, grip: 5.0, seat: 0.9, wheelR: 0.42 },
  truck: { name: 'Haulmax 900', L: 9.2, W: 2.5, maxSpeed: 26, accel: 4.5, brake: 14, steer: 0.4, grip: 4.5, seat: 1.6, wheelR: 0.5 },
  bike: { name: 'Vipera 750', L: 2.2, W: 0.8, maxSpeed: 56, accel: 16, brake: 24, steer: 0.95, grip: 7.5, seat: 0.75, wheelR: 0.34 },
  boat: { name: 'Marlin 21', L: 6.4, W: 2.4, maxSpeed: 30, accel: 7, brake: 8, steer: 0.5, grip: 1.2, seat: 1.0, wheelR: 0.3 },
  heli: { name: 'SkyCrane H4', L: 11, W: 3, maxSpeed: 46, accel: 10, brake: 6, steer: 1.1, grip: 2, seat: 1.4, wheelR: 0.3 },
};

let glassMat, glassDarkMat, tireMat, rimMat, trimMat, chromeMat, carbonMat, indLMat, indRMat, ledWhiteMat, wellMat, dashMat, seatMats;
let VTEX = null;
export function setVehicleTextures(T) { VTEX = T; }

function sharedMats() {
  if (glassMat) return;
  const T = VTEX || {};
  glassMat = new THREE.MeshPhysicalMaterial({ color: 0x9fb4c4, metalness: 0, roughness: 0.04, transparent: true, opacity: 0.55, envMapIntensity: 2.2, clearcoat: 1, clearcoatRoughness: 0.03 });
  glassDarkMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1016, metalness: 0.1, roughness: 0.06, transparent: true, opacity: 0.82, envMapIntensity: 2.4 });
  tireMat = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.96, map: T.tireTread || null, normalMap: T.tireTreadN || null, normalScale: new THREE.Vector2(1.4, 1.4) });
  rimMat = new THREE.MeshStandardMaterial({ color: 0xc8ccd2, roughness: 0.18, metalness: 1.0, envMapIntensity: 1.8 });
  trimMat = new THREE.MeshStandardMaterial({ color: 0x1a1d21, roughness: 0.55, metalness: 0.4 });
  chromeMat = new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.12, metalness: 1.0, envMapIntensity: 2.0 });
  carbonMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: T.carbon, roughness: 0.3, metalness: 0.6, envMapIntensity: 1.4 });
  indLMat = new THREE.MeshStandardMaterial({ color: 0x3a2600, emissive: 0xffa500, emissiveIntensity: 0 });
  indRMat = new THREE.MeshStandardMaterial({ color: 0x3a2600, emissive: 0xffa500, emissiveIntensity: 0 });
  ledWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xf8f4e8, emissiveIntensity: 0.25 });
  wellMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 1 });
  dashMat = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.7 });
  seatMats = [new THREE.MeshStandardMaterial({ color: 0x22262c, roughness: 0.8 }), new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 0.85 })];
}

function cr(p, t) {
  const n = p.length - 1;
  const f = Math.min(Math.max(t, 0), 1) * n;
  const i = Math.min(Math.floor(f), n - 1);
  const u = f - i;
  const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(n, i + 2)];
  return 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u);
}

function loft(ctrl, L, radial, T, texWorldLen) {
  const M = 88;
  const pos = [], uv = [], idx = [];
  const zs = ctrl.map(c => c[0] * L);
  const zMin = Math.min(...zs), zMax = Math.max(...zs);
  const zSpan = zMax - zMin;
  for (let s = 0; s <= M; s++) {
    const t = s / M;
    const halfW = cr(ctrl.map(c => c[1]), t);
    const top = cr(ctrl.map(c => c[2]), t);
    const bot = cr(ctrl.map(c => c[3]), t);
    const nExp = Math.max(1.6, cr(ctrl.map(c => c[4]), t));
    const z = cr(zs, t);
    const yMid = (top + bot) / 2, halfH = (top - bot) / 2;
    for (let r = 0; r <= radial; r++) {
      const a = (r / radial) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a);
      const px = halfW * Math.sign(ca) * Math.pow(Math.abs(ca), 2 / nExp);
      const py = yMid + halfH * Math.sign(sa) * Math.pow(Math.abs(sa), 2 / nExp);
      pos.push(px, py, z);
      uv.push(r / radial, (z - zMin) / zSpan * zSpan / texWorldLen);
    }
  }
  const ring = radial + 1;
  for (let s = 0; s < M; s++) {
    for (let r = 0; r < radial; r++) {
      const a = s * ring + r, b = a + 1, c2 = a + ring, d = c2 + 1;
      idx.push(a, c2, b, b, c2, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function box(w, h, d, mat, x, y, z, ry = 0, rx = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.y = ry; m.rotation.x = rx;
  return m;
}
function cyl(rt, rb, h, seg, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  return m;
}

function mergeStaticInto(parent) {
  const buckets = new Map();
  for (const child of [...parent.children]) {
    if (!child.isMesh || child.isSprite) continue;
    const mat = child.material;
    if (!mat || Array.isArray(mat)) continue;
    child.updateMatrix();
    const geom = child.geometry.clone().applyMatrix4(child.matrix);
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push({ geom, mesh: child });
  }
  for (const [mat, items] of buckets) {
    if (items.length < 2) { items.forEach(i => i.geom.dispose()); continue; }
    const mergedGeom = mergeGeometries(items.map(i => i.geom), false);
    items.forEach(i => i.geom.dispose());
    if (!mergedGeom) continue;
    items.forEach(i => { parent.remove(i.mesh); i.mesh.geometry.dispose(); });
    const mesh = new THREE.Mesh(mergedGeom, mat);
    mesh.castShadow = true;
    parent.add(mesh);
  }
}

function buildWheel(T, r, w, steer, colorSeed) {
  const steerG = new THREE.Group();
  const spinG = new THREE.Group();
  const tire = cyl(r, r, w, 38, tireMat, 0, 0, 0, 0, 0, Math.PI / 2);
  const sidewall = cyl(r * 0.99, r * 0.99, w * 0.92, 38, new THREE.MeshStandardMaterial({ color: 0x101010, roughness: 0.98 }), 0, 0, 0, 0, 0, Math.PI / 2);
  spinG.add(tire, sidewall);
  const rimR = r * 0.62;
  const dish = cyl(rimR, rimR * 0.9, w * 0.55, 32, rimMat, 0, 0, 0, 0, 0, Math.PI / 2);
  spinG.add(dish);
  const spokes = 5 + ((colorSeed | 0) % 3) * 2;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    const sp = new THREE.Mesh(new THREE.BoxGeometry(w * 0.28, rimR * 1.0, rimR * 0.2), rimMat);
    sp.rotation.x = Math.PI / 2 - a;
    sp.position.set(0, Math.sin(a) * rimR * 0.5, Math.cos(a) * rimR * 0.5);
    spinG.add(sp);
  }
  const cap = cyl(rimR * 0.22, rimR * 0.22, w * 0.62, 10, chromeMat, 0, 0, 0, 0, 0, Math.PI / 2);
  spinG.add(cap);
  const disc = cyl(r * 0.52, r * 0.52, w * 0.18, 32, new THREE.MeshStandardMaterial({ color: 0x6a6d72, roughness: 0.35, metalness: 0.9 }), 0, 0, 0, 0, 0, Math.PI / 2);
  const caliper = box(w * 0.16, r * 0.5, r * 0.34, new THREE.MeshStandardMaterial({ color: 0xb02818, roughness: 0.4, metalness: 0.5 }), 0, r * 0.42, 0);
  steerG.add(spinG, disc, caliper);
  mergeStaticInto(spinG);
  return { steerG, spinG };
}

const PROFILES = {
  sedan: {
    body: [[-0.50, 0.40, 0.72, 0.34, 3.0], [-0.43, 0.475, 0.88, 0.27, 3.4], [-0.28, 0.5, 0.97, 0.24, 3.6], [0.0, 0.5, 1.0, 0.23, 3.6], [0.2, 0.5, 0.99, 0.23, 3.6], [0.36, 0.49, 0.95, 0.25, 3.5], [0.50, 0.43, 0.80, 0.34, 3.0]],
    cabin: [[-0.10, 0.45, 1.03, 0.97, 3.4], [-0.02, 0.47, 1.36, 0.97, 3.1], [0.10, 0.465, 1.42, 0.97, 3.0], [0.22, 0.45, 1.36, 0.97, 3.0], [0.32, 0.41, 1.04, 0.96, 3.4]],
    belt: 1.0, axleF: 0.31, axleR: -0.31, trackW: 0.86,
  },
  sports: {
    body: [[-0.50, 0.42, 0.62, 0.30, 3.2], [-0.40, 0.49, 0.74, 0.24, 3.6], [-0.15, 0.5, 0.80, 0.22, 3.8], [0.1, 0.5, 0.80, 0.22, 3.8], [0.32, 0.485, 0.76, 0.24, 3.7], [0.50, 0.42, 0.66, 0.30, 3.2]],
    cabin: [[-0.12, 0.44, 0.82, 0.78, 3.2], [-0.04, 0.46, 1.10, 0.78, 3.0], [0.1, 0.44, 1.13, 0.78, 3.0], [0.24, 0.40, 0.85, 0.77, 3.2]],
    belt: 0.8, axleF: 0.32, axleR: -0.32, trackW: 0.88,
  },
  super: {
    body: [[-0.50, 0.44, 0.55, 0.28, 3.4], [-0.38, 0.505, 0.66, 0.20, 3.8], [-0.10, 0.51, 0.70, 0.18, 4.0], [0.15, 0.51, 0.70, 0.18, 4.0], [0.35, 0.50, 0.66, 0.20, 3.9], [0.50, 0.44, 0.58, 0.26, 3.4]],
    cabin: [[-0.14, 0.45, 0.72, 0.68, 3.0], [-0.06, 0.47, 1.02, 0.68, 2.8], [0.08, 0.45, 1.05, 0.68, 2.8], [0.20, 0.41, 0.74, 0.67, 3.0]],
    belt: 0.7, axleF: 0.33, axleR: -0.33, trackW: 0.9,
  },
  suv: {
    body: [[-0.50, 0.44, 1.05, 0.42, 3.6], [-0.42, 0.49, 1.18, 0.34, 3.8], [-0.10, 0.5, 1.24, 0.32, 3.9], [0.15, 0.5, 1.23, 0.32, 3.9], [0.38, 0.49, 1.18, 0.34, 3.8], [0.50, 0.44, 1.02, 0.42, 3.6]],
    cabin: [[-0.34, 0.47, 1.26, 1.20, 3.4], [-0.20, 0.48, 1.78, 1.20, 3.2], [0.10, 0.48, 1.82, 1.20, 3.1], [0.30, 0.47, 1.74, 1.20, 3.2], [0.42, 0.44, 1.28, 1.18, 3.5]],
    belt: 1.22, axleF: 0.32, axleR: -0.32, trackW: 0.88,
  },
};

function buildInterior(g, K, prof, seatMat) {
  const cabZ0 = prof.cabin[0][0] * K.L, cabZ1 = prof.cabin[prof.cabin.length - 1][0] * K.L;
  const cz = (cabZ0 + cabZ1) / 2;
  g.add(box(K.W * 0.82, 0.05, cabZ1 - cabZ0 - 0.2, wellMat, 0, prof.belt - 0.14, cz));
  const dashZ = cabZ0 + 0.42;
  g.add(box(K.W * 0.84, 0.34, 0.5, dashMat, 0, prof.belt + 0.08, dashZ));
  const dashTop = box(K.W * 0.84, 0.05, 0.54, seatMat, 0, prof.belt + 0.26, dashZ - 0.02);
  dashTop.rotation.x = -0.12;
  g.add(dashTop);
  for (const s of [-1, 1]) {
    const vent = box(0.11, 0.05, 0.02, trimMat, s * K.W * 0.26, prof.belt + 0.2, dashZ - 0.26);
    vent.rotation.x = -0.3;
    g.add(vent);
  }
  const screen = box(0.36, 0.18, 0.025, new THREE.MeshStandardMaterial({ color: 0x0a0f14, emissive: 0x3a78b8, emissiveIntensity: 1.4, roughness: 0.2 }), -K.W * 0.13, prof.belt + 0.22, dashZ - 0.2);
  screen.rotation.x = -0.2;
  g.add(screen);
  const cluster = box(0.3, 0.13, 0.02, new THREE.MeshStandardMaterial({ color: 0x0a0d12, emissive: 0x66b0ff, emissiveIntensity: 1.1, roughness: 0.25 }), K.W * 0.26, prof.belt + 0.2, dashZ - 0.24);
  cluster.rotation.x = -0.22;
  g.add(cluster);
  const wheelG = new THREE.Group();
  wheelG.position.set(-K.W * 0.28, prof.belt + 0.14, dashZ - 0.34);
  wheelG.rotation.x = 1.12;
  wheelG.rotation.z = 0.25;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.024, 10, 28), dashMat);
  wheelG.add(rim);
  for (let s = 0; s < 3; s++) {
    const g2 = new THREE.Group();
    g2.rotation.z = s * Math.PI * 2 / 3;
    const sp2 = box(0.028, 0.15, 0.02, dashMat, 0, 0.072, 0);
    g2.add(sp2);
    wheelG.add(g2);
  }
  wheelG.add(cyl(0.045, 0.05, 0.05, 12, trimMat, 0, 0, 0, Math.PI / 2));
  g.add(wheelG);
  const mirror = box(0.2, 0.09, 0.02, dashMat, 0, prof.belt + 0.52, (cabZ0 + cabZ1) / 2 + (cabZ0 - cabZ1) * 0.12);
  g.add(mirror);
  const shifter = box(0.03, 0.1, 0.03, trimMat, 0, prof.belt + 0.02, cz + 0.32);
  g.add(shifter);
  g.add(cyl(0.035, 0.045, 0.03, 10, chromeMat, 0, prof.belt - 0.02, cz + 0.32));
  for (const s of [-1, 1]) {
    const sx = s * K.W * 0.27;
    g.add(box(0.42, 0.14, 0.5, seatMat, sx, prof.belt - 0.08, cz + 0.25));
    const back = box(0.42, 0.52, 0.13, seatMat, sx, prof.belt + 0.2, cz + 0.52);
    back.rotation.x = 0.15;
    g.add(back);
    const headrest = box(0.24, 0.14, 0.1, seatMat, sx, prof.belt + 0.5, cz + 0.56);
    g.add(headrest);
    const bolster = box(0.08, 0.3, 0.4, seatMat, sx + s * 0.2, prof.belt + 0.02, cz + 0.4);
    g.add(bolster);
    const card = box(0.04, 0.34, 1.1, dashMat, s * (K.W / 2 - 0.09), prof.belt + 0.08, cz + 0.1);
    g.add(card);
    const armrest = box(0.1, 0.04, 0.22, trimMat, s * (K.W / 2 - 0.13), prof.belt - 0.04, cz + 0.2);
    g.add(armrest);
  }
  g.add(box(0.22, 0.24, 0.7, dashMat, 0, prof.belt - 0.02, cz + 0.2));
}

export function buildVehicleMesh(kind, colorHex, T = null) {
  sharedMats();
  T = T || VTEX || {};
  const K = KINDS[kind];
  const g = new THREE.Group();
  const bodyG = new THREE.Group();
  g.add(bodyG);
  const paint = new THREE.MeshPhysicalMaterial({
    color: colorHex, metalness: 0.82, roughness: 0.34,
    clearcoat: 1.0, clearcoatRoughness: 0.06,
    map: T.carBody, normalMap: T.carFlakes, normalScale: new THREE.Vector2(0.12, 0.12),
    envMapIntensity: 1.9,
  });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e8, emissive: 0xfff2cc, emissiveIntensity: 0 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x30060a, emissive: 0xff1a1a, emissiveIntensity: 0.25 });
  const indLMatV = indLMat.clone(), indRMatV = indRMat.clone();
  const wheels = [], steerWheels = [];
  let rotor = null, tailRotor = null;
  let doorL = null, doorR = null;
  let glows = null;
  let features = null;
  const radial = 96;

  const addWheel = (x, z, steer) => {
    const { steerG, spinG } = buildWheel(T, K.wheelR, kind === 'bike' ? 0.16 : 0.28, steer, colorHex);
    steerG.position.set(x, K.wheelR, z);
    g.add(steerG);
    wheels.push(spinG);
    if (steer) steerWheels.push(steerG);
    const flare = new THREE.Mesh(new THREE.TorusGeometry(K.wheelR + 0.06, 0.045, 8, 16, Math.PI * 0.9), paint);
    flare.rotation.y = Math.PI / 2;
    flare.rotation.z = Math.PI - Math.PI * 0.45;
    flare.position.set(x, K.wheelR + 0.02, z);
    bodyG.add(flare);
    const well = new THREE.Mesh(new THREE.CylinderGeometry(K.wheelR + 0.09, K.wheelR + 0.09, 0.3, 12, 1, true, 0, Math.PI), wellMat);
    well.rotation.set(0, 0, Math.PI / 2);
    well.rotation.x = Math.PI / 2;
    well.position.set(x, K.wheelR + 0.05, z);
    bodyG.add(well);
    return steerG;
  };

  if (kind === 'boat') {
    const hull = new THREE.Mesh(loft([[-3.2, 0.42, 0.95, 0.05, 2.6], [-2.0, 0.46, 0.85, -0.28, 2.4], [0, 0.44, 0.72, -0.34, 2.2], [1.6, 0.36, 0.62, -0.15, 2.0], [2.6, 0.24, 0.60, 0.05, 1.9], [3.2, 0.04, 0.72, 0.32, 1.8]], 6.4, radial, T, 6), paint);
    bodyG.add(hull);
    const deck = box(1.6, 0.08, 3.4, VTEX && VTEX.wood ? new THREE.MeshStandardMaterial({ map: VTEX.wood, roughness: 0.7 }) : trimMat, 0, 0.78, -0.6);
    bodyG.add(deck);
    const ws = box(1.3, 0.55, 0.06, glassMat, 0, 1.25, 0.7, 0, -0.4);
    bodyG.add(ws);
    bodyG.add(box(1.1, 0.5, 0.5, dashMat, 0, 1.0, 0.55));
    for (const s of [-1, 1]) {
      bodyG.add(box(0.55, 0.16, 0.55, seatMats[0], s * 0.5, 0.95, -1.1));
      bodyG.add(box(0.55, 0.5, 0.14, seatMats[0], s * 0.5, 1.2, -1.4));
    }
    bodyG.add(box(0.4, 0.5, 0.35, trimMat, 0, 0.85, -3.05));
    const prop = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const bl = box(0.05, 0.4, 0.02, chromeMat, 0, 0, 0);
      bl.rotation.z = (i / 3) * Math.PI * 2;
      bl.position.set(Math.sin((i / 3) * Math.PI * 2) * 0.18, Math.cos((i / 3) * Math.PI * 2) * 0.18, 0);
      prop.add(bl);
    }
    prop.position.set(0, 0.15, -3.35);
    bodyG.add(prop);
    rotor = prop;
  } else if (kind === 'heli') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 18), paint);
    body.scale.set(1, 0.95, 2.0);
    const glassN = new THREE.Mesh(new THREE.SphereGeometry(1.47, 24, 16, 0, Math.PI * 2, 0, Math.PI / 1.9), glassMat);
    glassN.scale.set(0.95, 0.9, 1.7); glassN.position.set(0, 0.35, 1.05);
    const boom = cyl(0.22, 0.42, 5.5, 12, paint, 0, 0.3, -4.2, Math.PI / 2);
    const fin = box(0.12, 1.5, 1.3, paint, 0, 1.05, -6.4);
    const stab = box(2.2, 0.08, 0.7, paint, 0, 0.45, -6.1);
    const exhaustL = cyl(0.12, 0.14, 0.5, 8, chromeMat, -0.55, 0.75, -1.6, Math.PI / 2);
    const exhaustR = exhaustL.clone(); exhaustR.position.x = 0.55;
    rotor = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const bl = box(0.34, 0.06, 8.6, trimMat, 0, 0, 0);
      bl.rotation.y = (i / 4) * Math.PI * 2;
      bl.position.set(Math.sin((i / 4) * Math.PI * 2) * 4.2, 0, Math.cos((i / 4) * Math.PI * 2) * 4.2);
      bl.rotation.y = (i / 4) * Math.PI * 2;
      rotor.add(bl);
    }
    const hub = cyl(0.3, 0.35, 0.4, 10, trimMat, 0, 0, 0);
    rotor.add(hub);
    rotor.position.set(0, 2.15, 0);
    tailRotor = new THREE.Group();
    for (let i = 0; i < 2; i++) {
      const bl = box(0.06, 1.9, 0.2, trimMat, 0, 0, 0);
      bl.rotation.z = i * Math.PI / 2;
      tailRotor.add(bl);
    }
    tailRotor.position.set(0.32, 1.05, -6.5);
    bodyG.add(body, glassN, boom, fin, stab, exhaustL, exhaustR, rotor, tailRotor);
    for (const s of [-1, 1]) {
      const skid = cyl(0.08, 0.08, 4.4, 8, trimMat, s * 1.25, -1.58, 0, Math.PI / 2);
      const strutF = cyl(0.07, 0.07, 1.15, 8, trimMat, s * 1.25, -1.1, 0.7, 0.25);
      const strutR = cyl(0.07, 0.07, 1.15, 8, trimMat, s * 1.25, -1.1, -0.7, -0.25);
      bodyG.add(skid, strutF, strutR);
    }
    const landing = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), ledWhiteMat);
    landing.position.set(0, -1.4, 1.8);
    bodyG.add(landing);
  } else if (kind === 'bike') {
    const tank = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), paint);
    tank.scale.set(0.75, 0.62, 1.6); tank.position.set(0, 0.98, 0.28);
    const tail = new THREE.Mesh(loft([[-0.6, 0.16, 0.98, 0.9, 2.4], [0.1, 0.14, 1.0, 0.92, 2.4], [0.45, 0.1, 0.95, 0.94, 2.2]], 1.2, 20, T, 1.2), paint);
    tail.position.set(0, 0, 0);
    bodyG.add(tank, tail);
    bodyG.add(box(0.3, 0.12, 0.55, seatMats[0], 0, 0.96, -0.35));
    const bar = cyl(0.025, 0.025, 0.62, 8, chromeMat, 0, 1.16, 0.72, 0, 0, Math.PI / 2);
    bodyG.add(bar);
    for (const s of [-1, 1]) bodyG.add(cyl(0.02, 0.02, 0.16, 6, trimMat, s * 0.3, 1.16, 0.72, 0, 0, 0));
    const forkR = 0.62;
    for (const s of [-1, 1]) bodyG.add(cyl(0.035, 0.035, 0.75, 8, chromeMat, s * 0.09, 0.62, 0.62, -0.35));
    bodyG.add(cyl(0.09, 0.11, 0.55, 10, carbonMat, 0, 0.55, -0.15, 0, 0, 0));
    const exhaust = cyl(0.05, 0.07, 0.95, 10, chromeMat, 0.14, 0.42, -0.45, Math.PI / 2);
    bodyG.add(exhaust);
    const head = box(0.22, 0.16, 0.1, headMat, 0, 1.02, 0.86);
    bodyG.add(head);
    const tl = box(0.16, 0.08, 0.05, tailMat, 0, 0.98, -0.72);
    bodyG.add(tl);
    for (const z of [0.82, -0.78]) {
      const { steerG, spinG } = buildWheel(T, 0.34, 0.14, z > 0, colorHex);
      steerG.position.set(0, 0.34, z);
      g.add(steerG);
      wheels.push(spinG);
      if (z > 0) steerWheels.push(steerG);
    }
  } else if (kind === 'truck') {
    const cab = new THREE.Mesh(loft([[1.55, 0.36, 1.9, 0.55, 3.2], [1.3, 0.47, 2.55, 0.45, 3.6], [0.9, 0.48, 3.0, 0.45, 3.8], [0.0, 0.48, 3.05, 0.45, 3.9], [-1.55, 0.48, 2.9, 0.5, 3.9]], 3.1, radial, T, 3.1), paint);
    cab.position.z = 2.0;
    bodyG.add(cab);
    const wind = box(K.W * 0.88, 0.9, 0.05, glassMat, 0, 2.3, 2.85, 0, -0.28);
    bodyG.add(wind);
    const grille = box(K.W * 0.6, 0.65, 0.1, trimMat, 0, 1.15, 3.58);
    bodyG.add(grille);
    bodyG.add(box(K.W * 0.5, 0.06, 0.04, chromeMat, 0, 1.32, 3.64));
    const trailer = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.75, 5.9), new THREE.MeshStandardMaterial({ color: 0xd8d8d0, map: VTEX ? VTEX.container : null, normalMap: VTEX ? VTEX.containerN : null, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.5, metalness: 0.35 }));
    trailer.position.set(0, 2.05, -2.55);
    bodyG.add(trailer);
    bodyG.add(box(2.4, 0.5, 5.7, wellMat, 0, 0.6, -2.55));
    for (const s of [-1, 1]) {
      bodyG.add(box(0.3, 0.14, 0.1, headMat, s * K.W * 0.32, 1.05, 3.62));
      bodyG.add(box(0.34, 0.5, 0.1, trimMat, s * K.W * 0.42, 2.2, 3.05, 0, -0.2));
      bodyG.add(box(0.5, 0.5, 0.06, glassMat, s * K.W * 0.47, 2.3, 2.6));
      bodyG.add(box(0.4, 0.12, 0.08, tailMat, s * K.W * 0.36, 1.0, -5.48));
      bodyG.add(box(0.5, 0.55, 0.02, wellMat, s * 0.6, 0.62, -5.52));
    }
    bodyG.add(box(1.4, 0.08, 0.06, chromeMat, 0, 1.55, 3.62));
    for (const [x, z] of [[-1.05, 2.9], [1.05, 2.9], [-1.05, -3.4], [1.05, -3.4], [-1.05, -4.5], [1.05, -4.5]]) {
      const { steerG, spinG } = buildWheel(T, 0.5, 0.36, z > 0, colorHex);
      steerG.position.set(x, 0.5, z);
      g.add(steerG);
      wheels.push(spinG);
      if (z > 0) steerWheels.push(steerG);
    }
  } else {
    const prof = PROFILES[kind];
    const body = new THREE.Mesh(loft(prof.body, K.L, radial, T, K.L), paint);
    bodyG.add(body);
    const cabin = new THREE.Mesh(loft(prof.cabin, K.L, radial, T, K.L), glassDarkMat);
    bodyG.add(cabin);
    const roofCtrl = prof.cabin.filter(c => c[2] > prof.belt + 0.18);
    if (roofCtrl.length >= 2) {
      const roof = new THREE.Mesh(loft(roofCtrl.map(c => [c[0], c[1] * 0.97, c[2] + 0.025, c[2] - 0.045, c[4]]), K.L, 20, T, K.L), paint);
      bodyG.add(roof);
    }
    const pillarMat = paint;
    const c0 = prof.cabin[0], c1 = prof.cabin[prof.cabin.length - 1];
    for (const s of [-1, 1]) {
      const aP = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.55, 6), pillarMat);
      aP.position.set(s * prof.cabin[0][1] * K.W * 0.86, prof.belt + 0.18, c0[0] * K.L + 0.12);
      aP.rotation.x = -0.55;
      bodyG.add(aP);
      const cP = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.5, 6), pillarMat);
      cP.position.set(s * c1[1] * K.W * 0.84, prof.belt + 0.2, c1[0] * K.L - 0.05);
      cP.rotation.x = 0.5;
      bodyG.add(cP);
      const bP = box(0.05, 0.42, 0.06, pillarMat, s * prof.cabin[1][1] * K.W * 0.9, (prof.belt + prof.cabin[2][2]) / 2 + 0.05, prof.cabin[2][0] * K.L);
      bodyG.add(bP);
    }
    const axF = prof.axleF * K.L, axR = prof.axleR * K.L;
    const trackW = prof.trackW * K.W / 2;
    addWheel(-trackW, axF, true); addWheel(trackW, axF, true);
    addWheel(-trackW, axR, false); addWheel(trackW, axR, false);
    buildInterior(bodyG, K, prof, seatMats[(colorHex | 0) % 2]);
    for (const s of [-1, 1]) {
      const hl = box(0.4, 0.16, 0.1, headMat, s * K.W * 0.3, prof.belt - 0.28, K.L / 2 - 0.02);
      const led = box(0.34, 0.03, 0.02, ledWhiteMat, s * K.W * 0.3, prof.belt - 0.19, K.L / 2 + 0.03);
      const indF = box(0.09, 0.05, 0.03, s < 0 ? indLMatV : indRMatV, s * K.W * 0.42, prof.belt - 0.28, K.L / 2 - 0.04);
      const tl = box(0.42, 0.14, 0.08, tailMat, s * K.W * 0.28, prof.belt - 0.22, -K.L / 2 - 0.02);
      const indR2 = box(0.09, 0.05, 0.03, s < 0 ? indLMatV : indRMatV, s * K.W * 0.42, prof.belt - 0.22, -K.L / 2 - 0.03);
      bodyG.add(hl, led, indF, tl, indR2);
      const mirArm = box(0.06, 0.03, 0.05, trimMat, s * (K.W / 2 + 0.05), prof.belt + 0.1, prof.cabin[0][0] * K.L + 0.15);
      const mirHead = box(0.06, 0.14, 0.2, trimMat, s * (K.W / 2 + 0.12), prof.belt + 0.12, prof.cabin[0][0] * K.L + 0.15);
      bodyG.add(mirArm, mirHead);
      const handle = box(0.16, 0.035, 0.035, chromeMat, s * (K.W / 2 - 0.01), prof.belt - 0.12, 0.1);
      bodyG.add(handle);
      const wiper = box(0.02, 0.02, 0.5, trimMat, s * K.W * 0.22, prof.belt + 0.06, prof.cabin[0][0] * K.L + 0.28, s * 0.35, 1.25);
      bodyG.add(wiper);
    }
    const grille = box(K.W * 0.44, prof.belt * 0.3, 0.08, trimMat, 0, prof.belt - 0.42, K.L / 2 - 0.01);
    const intake = box(K.W * 0.7, 0.16, 0.08, wellMat, 0, 0.3, K.L / 2 - 0.02);
    bodyG.add(grille, intake);
    for (const s of [-1, 1]) {
      const ex = cyl(0.045, 0.05, 0.22, 10, chromeMat, s * K.W * 0.3, 0.32, -K.L / 2 - 0.06, Math.PI / 2);
      bodyG.add(ex);
    }
    const plate = box(0.5, 0.14, 0.03, new THREE.MeshStandardMaterial({ color: 0xe8e8e0, roughness: 0.4 }), 0, 0.55, -K.L / 2 - 0.05);
    bodyG.add(plate);
    bodyG.add(box(K.W * 0.8, 0.3, K.L * 0.8, wellMat, 0, 0.28, 0));
    const splitter = kind === 'super' || kind === 'sports' ? box(K.W * 0.95, 0.05, 0.3, carbonMat, 0, 0.18, K.L / 2 - 0.1) : null;
    if (splitter) bodyG.add(splitter);
    if (kind === 'super' || kind === 'sports') {
      const wing = box(K.W * 0.8, 0.04, 0.28, carbonMat, 0, prof.belt + 0.18, -K.L / 2 + 0.15);
      const wingL = box(0.04, 0.16, 0.2, carbonMat, -K.W * 0.32, prof.belt + 0.1, -K.L / 2 + 0.15);
      const wingR = wingL.clone(); wingR.position.x = K.W * 0.32;
      bodyG.add(wing, wingL, wingR);
      for (let i = -2; i <= 2; i++) bodyG.add(box(0.035, 0.17, 0.24, carbonMat, i * K.W * 0.15, 0.25, -K.L / 2 - 0.01));
    }
    features = { exhaust: true, splitter: !!splitter, wing: kind === 'super' || kind === 'sports', diffuser: kind === 'super' || kind === 'sports' };
    const doorH = Math.max(0.45, prof.belt - 0.62);
    const doorLen = K.L * 0.34;
    for (const s of [-1, 1]) {
      const hinge = new THREE.Group();
      hinge.position.set(s * (K.W / 2 - 0.05), 0.58, K.L * 0.16);
      const panel = box(0.05, doorH, doorLen, paint, s * 0.015, doorH / 2, -doorLen / 2);
      const hdl = box(0.02, 0.03, 0.13, chromeMat, s * 0.035, doorH * 0.78, -doorLen * 0.42);
      hinge.add(panel, hdl);
      bodyG.add(hinge);
      if (s < 0) doorL = hinge; else doorR = hinge;
    }
    for (const s of [-1, 1]) {
      bodyG.add(box(0.06, 0.09, K.L * 0.4, trimMat, s * (K.W / 2 - 0.03), 0.24, -K.L * 0.05));
    }
    const antenna = cyl(0.008, 0.012, 0.42, 5, trimMat, K.W * 0.3, prof.belt + 0.12, -K.L * 0.32);
    antenna.rotation.x = -0.25;
    bodyG.add(antenna);
    bodyG.add(box(0.09, 0.02, 0.02, chromeMat, 0, prof.belt - 0.42, K.L / 2 + 0.02));
    bodyG.add(box(0.26, 0.035, 0.03, new THREE.MeshStandardMaterial({ color: 0x30060a, emissive: 0xff1a1a, emissiveIntensity: 0.25 }), 0, prof.belt + 0.58, -K.L * 0.12));
    const headGlowMat = new THREE.SpriteMaterial({ map: T.glowWarm, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
    const tailGlowMat = new THREE.SpriteMaterial({ map: T.glowRed, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.12 });
    for (const s of [-1, 1]) {
      const hs = new THREE.Sprite(headGlowMat);
      hs.position.set(s * K.W * 0.3, prof.belt - 0.28, K.L / 2 + 0.16);
      hs.scale.set(0.85, 0.85, 1);
      bodyG.add(hs);
      const ts = new THREE.Sprite(tailGlowMat);
      ts.position.set(s * K.W * 0.28, prof.belt - 0.22, -K.L / 2 - 0.18);
      ts.scale.set(0.7, 0.7, 1);
      bodyG.add(ts);
    }
    glows = { headGlowMat, tailGlowMat };
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  mergeStaticInto(bodyG);
  mergeStaticInto(g);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return { group: g, bodyG, wheels, steerWheels, headMat, tailMat, rotor, tailRotor, bodyMat: paint, doorL, doorR, indLMat: indLMatV, indRMat: indRMatV, glows, features };
}

export class Vehicle {
  constructor(kind, x, z, heading = 0, colorHex = null, T = null) {
    this.kind = kind;
    this.K = KINDS[kind];
    this.color = colorHex ?? COLORS[(Math.random() * COLORS.length) | 0];
    const built = buildVehicleMesh(kind, this.color, T);
    this.mesh = built.group;
    this.bodyG = built.bodyG;
    this.wheels = built.wheels;
    this.steerWheels = built.steerWheels;
    this.headMat = built.headMat;
    this.tailMat = built.tailMat;
    this.rotor = built.rotor;
    this.tailRotor = built.tailRotor;
    this.bodyMat = built.bodyMat;
    this.doorL = built.doorL;
    this.doorR = built.doorR;
    this.indLMat = built.indLMat || indLMat;
    this.indRMat = built.indRMat || indRMat;
    this.glows = built.glows;
    this.features = built.features || null;
    this.pos = new THREE.Vector3(x, 0, z);
    this.heading = heading;
    this.speed = 0;
    this.vel = new THREE.Vector2(0, 0);
    this.steerAngle = 0;
    this.steerInput = 0;
    this.wheelSpin = 0;
    this.isPlayer = false;
    this.ai = null;
    this.lightsOn = false;
    this.damage = 0;
    this.braking = false;
    this.doorOpenT = 0;
    this._pitch = 0; this._roll = 0; this._prevSpeed = 0;
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = heading;
  }

  get forward() { return new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading)); }

  driveInput(dt, input, world) {
    const K = this.K;
    this.braking = input.back && this.speed > 0.5;
    if (input.fwd) this.speed += K.accel * dt;
    if (input.back) this.speed -= (this.speed > 0.5 ? K.brake : K.accel * 0.55) * dt;
    if (!input.fwd && !input.back) this.speed -= Math.sign(this.speed) * Math.min(Math.abs(this.speed), (2.2 + Math.abs(this.speed) * 0.06) * dt);
    this.speed = THREE.MathUtils.clamp(this.speed, -K.maxSpeed * 0.35, K.maxSpeed);
    const steerTarget = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    this.steerInput = steerTarget;
    const maxSteer = K.steer / (1 + Math.abs(this.speed) * 0.045);
    this.steerAngle = THREE.MathUtils.lerp(this.steerAngle, steerTarget * maxSteer, Math.min(1, dt * 8));
    this.heading += this.steerAngle * this.speed * dt * 0.32;
    const grip = input.handbrake ? K.grip * 0.22 : K.grip;
    const fwd = this.forward;
    this.vel.x = THREE.MathUtils.lerp(this.vel.x, fwd.x * this.speed, Math.min(1, grip * dt));
    this.vel.y = THREE.MathUtils.lerp(this.vel.y, fwd.z * this.speed, Math.min(1, grip * dt));
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.y * dt;
    this.collide(world);
  }

  collide(world) {
    const r = this.kind === 'truck' ? 3.4 : this.kind === 'boat' || this.kind === 'heli' ? 0 : 2.0;
    if (r === 0) return false;
    for (const c of world.collidersAt(this.pos.x, this.pos.z)) {
      if (this.pos.x > c.x1 - r && this.pos.x < c.x2 + r && this.pos.z > c.z1 - r && this.pos.z < c.z2 + r) {
        const dl = this.pos.x - (c.x1 - r), dr = (c.x2 + r) - this.pos.x;
        const dn = this.pos.z - (c.z1 - r), df = (c.z2 + r) - this.pos.z;
        const m = Math.min(dl, dr, dn, df);
        if (m === dl) this.pos.x = c.x1 - r;
        else if (m === dr) this.pos.x = c.x2 + r;
        else if (m === dn) this.pos.z = c.z1 - r;
        else this.pos.z = c.z2 + r;
        if (Math.abs(this.speed) > 6) this.damage = Math.min(100, this.damage + Math.abs(this.speed) * 0.5);
        this.speed *= -0.25;
        this.vel.multiplyScalar(-0.25);
        return true;
      }
    }
    return false;
  }

  sync(dt, groundH, waterAt, elapsed = performance.now() * 0.001) {
    if (this.kind === 'boat') {
      this.pos.y = waterAt ? Math.sin(this.pos.x * 0.05 + elapsed * 1.2) * 0.18 : groundH;
      if (!waterAt) this.speed *= 0.85;
    }
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = this.heading;
    const wr = this.K.wheelR || 0.34;
    this.wheelSpin += (this.speed / wr) * dt;
    for (const w of this.wheels) w.rotation.x = this.wheelSpin;
    for (const sw of this.steerWheels) sw.rotation.y = this.steerAngle * 0.9;
    if (this.kind !== 'boat' && this.kind !== 'heli') {
      const accel = (this.speed - this._prevSpeed) / Math.max(dt, 0.001);
      this._prevSpeed = this.speed;
      const pitchT = THREE.MathUtils.clamp(-accel * 0.004, -0.05, 0.05);
      this._pitch = THREE.MathUtils.lerp(this._pitch, pitchT, Math.min(1, dt * 5));
      const rollT = THREE.MathUtils.clamp(this.steerAngle * this.speed * 0.004, -0.05, 0.05);
      this._roll = THREE.MathUtils.lerp(this._roll, rollT, Math.min(1, dt * 5));
      this.bodyG.rotation.x = this._pitch;
      this.bodyG.rotation.z = this._roll;
      this.bodyG.position.y = Math.sin(elapsed * 7 + this.pos.x) * 0.008 * Math.min(1, Math.abs(this.speed) * 0.1);
    }
    if (this.rotor) {
      this.rotor.rotation.y += dt * (this.lightsOn ? 30 : 0.5);
      if (this.tailRotor) this.tailRotor.rotation.x += dt * (this.lightsOn ? 40 : 0.5);
    }
    const blink = (elapsed * 2.5) % 1 < 0.5;
    this.indLMat.emissiveIntensity = this.steerInput < 0 && blink ? 3 : 0;
    this.indRMat.emissiveIntensity = this.steerInput > 0 && blink ? 3 : 0;
    this.tailMat.emissiveIntensity = this.braking ? 3.2 : (this.lightsOn ? 0.9 : 0.25);
    if (this.glows) {
      this.glows.headGlowMat.opacity = this.lightsOn ? 0.85 : 0;
      this.glows.tailGlowMat.opacity = this.braking ? 0.95 : (this.lightsOn ? 0.5 : 0.1);
    }
    if (this.doorL || this.doorR) {
      if (this.doorOpenT > 0) this.doorOpenT = Math.max(0, this.doorOpenT - dt * 1.1);
      const a = Math.min(1, this.doorOpenT) * 0.85;
      if (this.doorL) this.doorL.rotation.y = a;
      if (this.doorR) this.doorR.rotation.y = -a;
    }
  }

  setLights(on) {
    this.lightsOn = on;
    this.headMat.emissiveIntensity = on ? 2.4 : 0;
  }

  setWet(w) {
    const p = this.bodyMat;
    p.roughness = 0.34 - w * 0.15;
    p.clearcoatRoughness = 0.06 - w * 0.035;
    p.envMapIntensity = 1.9 + w * 0.7;
  }
}

export class Traffic {
  constructor(scene, world, count, T) {
    this.scene = scene; this.world = world; this.T = T;
    this.maxCount = count;
    this.cars = [];
    this.parked = [];
    this.spawnTimer = 0;
    this.playerVehicles = [];
  }

  laneOffset(axis, dir) {
    const off = 4.6;
    if (axis === 'z') return dir > 0 ? -off : off;
    return dir > 0 ? off : -off;
  }

  spawnCar(pos) {
    const r = Math.random();
    const kind = r < 0.45 ? 'sedan' : r < 0.68 ? 'suv' : r < 0.85 ? 'sports' : r < 0.95 ? 'truck' : 'bike';
    const axis = Math.random() < 0.5 ? 'x' : 'z';
    const dir = Math.random() < 0.5 ? 1 : -1;
    const line = axis === 'z' ? Math.round(pos.x / 200) * 200 : Math.round(pos.z / 200) * 200;
    let x, z, heading;
    if (axis === 'z') {
      x = line + this.laneOffset('z', dir);
      z = pos.z;
      heading = dir > 0 ? 0 : Math.PI;
    } else {
      z = line + this.laneOffset('x', dir);
      x = pos.x;
      heading = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    }
    const v = new Vehicle(kind, x, z, heading, null, this.T);
    v.speed = 8 + Math.random() * 6;
    v.ai = { axis, dir, line, target: v.speed, turnCd: 0 };
    v.setLights(this.world.night > 0.4);
    v.setWet(this.world.wet || 0);
    this.scene.add(v.mesh);
    this.cars.push(v);
  }

  spawnParked(spawn) {
    const r = Math.random();
    const kind = r < 0.5 ? 'sedan' : r < 0.75 ? 'suv' : r < 0.92 ? 'sports' : 'super';
    const v = new Vehicle(kind, spawn.x, spawn.z, spawn.heading, null, this.T);
    v.setWet(this.world.wet || 0);
    this.scene.add(v.mesh);
    this.parked.push(v);
  }

  update(dt, playerPos, playerVeh, onCrash) {
    this.spawnTimer -= dt;
    if (this.cars.length < this.maxCount && this.spawnTimer <= 0) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 220 + Math.random() * 120;
      const px = playerPos.x + Math.cos(ang) * dist, pz = playerPos.z + Math.sin(ang) * dist;
      const dd = districtAt(px, pz);
      if (dd === 'downtown' || dd === 'midtown' || dd === 'suburbs' || dd === 'industrial') {
        this.spawnCar({ x: px, z: pz });
        this.spawnTimer = 0.35;
      } else this.spawnTimer = 0.2;
    }
    const parkedSpawns = this.world.parkedSpawnsNear(playerPos.x, playerPos.z, 320);
    if (this.parked.length < Math.min(parkedSpawns.length, 26)) {
      for (const s of parkedSpawns) {
        if (this.parked.length >= 26) break;
        if (this.parked.some(p => Math.hypot(p.pos.x - s.x, p.pos.z - s.z) < 4)) continue;
        this.spawnParked(s);
      }
    }
    for (let i = this.parked.length - 1; i >= 0; i--) {
      const p = this.parked[i];
      if (!p.isPlayer && Math.hypot(p.pos.x - playerPos.x, p.pos.z - playerPos.z) > 460) {
        this.scene.remove(p.mesh); this.parked.splice(i, 1);
      }
    }

    for (let i = this.cars.length - 1; i >= 0; i--) {
      const v = this.cars[i];
      const dp = Math.hypot(v.pos.x - playerPos.x, v.pos.z - playerPos.z);
      if (dp > 480 && !v.isPlayer) {
        this.scene.remove(v.mesh); this.cars.splice(i, 1); continue;
      }
      if (v.isPlayer) continue;
      const ai = v.ai;
      ai.turnCd -= dt;
      let ahead = null, aheadDist = 1e9;
      const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
      const check = (o) => {
        const dx = o.pos.x - v.pos.x, dz = o.pos.z - v.pos.z;
        const d = Math.hypot(dx, dz);
        if (d < 16 && dx * fx + dz * fz > d * 0.75 && d < aheadDist) { ahead = o; aheadDist = d; }
      };
      for (const o of this.cars) if (o !== v) check(o);
      for (const o of this.parked) check(o);
      if (playerVeh && playerVeh !== v) check(playerVeh);
      const targetSpeed = ahead ? (aheadDist < 7 ? 0 : Math.max(0, (aheadDist - 6) * 2)) : ai.target;
      v.braking = targetSpeed < v.speed - 1;
      v.speed = THREE.MathUtils.lerp(v.speed, targetSpeed, Math.min(1, dt * (targetSpeed < v.speed ? 6 : 1.4)));

      const along = ai.axis === 'z' ? v.pos.z : v.pos.x;
      const nextLine = ai.dir > 0 ? Math.floor(along / 200) * 200 + 200 : Math.ceil(along / 200) * 200 - 200;
      if (ai.turnCd <= 0 && Math.abs(along - nextLine) < 1.2 + v.speed * dt) {
        if (Math.random() < 0.35) {
          const newAxis = ai.axis === 'z' ? 'x' : 'z';
          const newDir = Math.random() < 0.5 ? 1 : -1;
          const interLine = nextLine;
          if (newAxis === 'z') {
            v.pos.z = interLine;
            const newLine = Math.round(v.pos.x / 200) * 200;
            v.pos.x = newLine + this.laneOffset('z', newDir);
            v.heading = newDir > 0 ? 0 : Math.PI;
            ai.line = newLine;
          } else {
            v.pos.x = interLine;
            const newLine = Math.round(v.pos.z / 200) * 200;
            v.pos.z = newLine + this.laneOffset('x', newDir);
            v.heading = newDir > 0 ? Math.PI / 2 : -Math.PI / 2;
            ai.line = newLine;
          }
          ai.axis = newAxis; ai.dir = newDir; ai.turnCd = 2;
        } else ai.turnCd = 1;
      }
      const spd = v.speed * ai.dir;
      if (ai.axis === 'z') v.pos.z += spd * dt;
      else v.pos.x += spd * dt;
      if (ai.axis === 'z') {
        const laneX = ai.line + this.laneOffset('z', ai.dir);
        v.pos.x = THREE.MathUtils.lerp(v.pos.x, laneX, Math.min(1, dt * 2));
      } else {
        const laneZ = ai.line + this.laneOffset('x', ai.dir);
        v.pos.z = THREE.MathUtils.lerp(v.pos.z, laneZ, Math.min(1, dt * 2));
      }
      v.sync(dt, 0, false);
      v.headMat.emissiveIntensity = this.world.night > 0.4 ? 2.4 : 0;
      if (playerVeh && playerVeh.isPlayer && playerVeh.speed > 8) {
        const dx = v.pos.x - playerVeh.pos.x, dz = v.pos.z - playerVeh.pos.z;
        const d = Math.hypot(dx, dz);
        if (d < 4.4) {
          v.speed = Math.max(v.speed, playerVeh.speed * 0.8);
          v.pos.x += (dx / (d || 1)) * (4.4 - d);
          v.pos.z += (dz / (d || 1)) * (4.4 - d);
          if (onCrash && playerVeh.speed > 12) onCrash(playerVeh.speed * 0.6);
          playerVeh.speed *= 0.55;
        }
      }
    }
  }

  nearest(pos, maxDist = 3.8, includeBoats = true, includeHeli = true) {
    let best = null, bd = maxDist;
    for (const list of [this.parked, this.cars, this.playerVehicles]) {
      for (const v of list) {
        if (!includeBoats && v.kind === 'boat') continue;
        if (!includeHeli && v.kind === 'heli') continue;
        const d = Math.hypot(v.pos.x - pos.x, v.pos.z - pos.z);
        if (d < bd) { bd = d; best = v; }
      }
    }
    return best;
  }

  remove(v) {
    for (const list of [this.cars, this.parked, this.playerVehicles]) {
      const i = list.indexOf(v);
      if (i >= 0) { list.splice(i, 1); return; }
    }
  }
}
