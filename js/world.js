import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Water } from 'three/addons/objects/Water.js';

export const BLOCK = 200;
export const ROAD_W = 18;
export const AVE_W = 26;
export const CHUNK = 400;
export const SPAWN = { x: 14, z: 40 };
export const MARINA_SPOTS = [
  { x: 2015, z: -160, type: 'boat' }, { x: 2015, z: -60, type: 'boat' },
  { x: 2015, z: 120, type: 'boat' }, { x: 2015, z: 220, type: 'boat' },
];

const X_LINES = []; for (let k = -13; k <= 7; k++) X_LINES.push(k * BLOCK);
const Z_LINES = []; for (let m = -13; m <= 8; m++) Z_LINES.push(m * BLOCK);
export const ROAD_DOMAIN = { xMin: -2600, xMax: 1400, zMin: -2600, zMax: 1600 };

export function districtAt(x, z) {
  if (x > 2000) return 'ocean';
  if (x > 1600) return 'beach';
  if (x >= 600 && z >= -2600 && z <= -1400) return 'airport';
  if (z < -1200) return 'industrial';
  if (z > 1800) return 'swamp';
  if (z > 1200) return 'park';
  if (x >= -1200 && x <= 200 && z >= -800 && z <= 800) return 'downtown';
  if (x >= 200 && x <= 1600) return 'midtown';
  return 'suburbs';
}
const ZONE_NAMES = {
  downtown: 'Palma Downtown', midtown: 'Miramar Midtown', beach: 'Costa Beach',
  suburbs: 'Palmera Suburbs', industrial: 'Industriehaven', airport: 'Aeropuerto Verde',
  park: 'Parque del Sol', swamp: 'Ciénaga Verde', ocean: 'Golf van Corales',
};

export function groundHeight(x, z) {
  let h = 0;
  if (x > 1600) h = 1.2 - (x - 1600) * 0.006;
  if (x > 2000) h = -1.2 - (x - 2000) * 0.02;
  const dx = x + 400, dz = z - 2400;
  const d = Math.sqrt(dx * dx + dz * dz);
  if (d < 380) h -= Math.max(0, 1 - d / 380) * 3.2;
  if (z > 1800) h += Math.sin(x * 0.008) * Math.cos(z * 0.006) * 1.2;
  return h;
}
export function isWater(x, z) {
  if (x > 2000 && districtAt(x, z) === 'ocean') return true;
  const dx = x + 400, dz = z - 2400;
  return (dx * dx + dz * dz) < 360 * 360;
}

function addBoxUV(g, sx, sy, sz, s) {
  const uv = g.attributes.uv, n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)), nz = Math.abs(n.getZ(i));
    let u, v;
    if (nx > 0.5) { u = sz / s; v = sy / s; }
    else if (ny > 0.5) { u = sx / s; v = sz / s; }
    else { u = sx / s; v = sy / s; }
    uv.setXY(i, uv.getX(i) * u, uv.getY(i) * v);
  }
  return g;
}
function T(g, x, y, z, ry = 0) {
  g.applyMatrix4(new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z));
  return g;
}

export class World {
  constructor(scene, T) {
    this.scene = scene; this.T = T;
    this.chunks = new Map();
    this.pending = [];
    this.night = 0; this.wet = 0;
    this.time = 0;
    this.lampPositions = [];
    this.tlPhase = 0;
    this.buildMaterials();
    this.buildGround();
    this.buildWater();
  }

  buildMaterials() {
    const T = this.T;
    const M = {};
    M.roadV = new THREE.MeshStandardMaterial({ map: T.roadLaneV, normalMap: T.roadLaneVN, roughness: 0.92, metalness: 0 });
    M.roadH = new THREE.MeshStandardMaterial({ map: T.roadLaneH, normalMap: T.roadLaneHN, roughness: 0.92, metalness: 0 });
    M.asphalt = new THREE.MeshStandardMaterial({ map: T.asphalt, normalMap: T.asphaltN, roughness: 0.94, metalness: 0 });
    M.crosswalk = new THREE.MeshStandardMaterial({ map: T.crosswalk, normalMap: T.crosswalkN, roughness: 0.9 });
    M.sidewalk = new THREE.MeshStandardMaterial({ map: T.sidewalk, normalMap: T.sidewalkN, roughness: 0.85 });
    M.towerA = new THREE.MeshStandardMaterial({ map: T.facadeTowerA, normalMap: T.facadeTowerAN, emissiveMap: T.facadeTowerA_lit, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.22, metalness: 0.6, envMapIntensity: 1.4 });
    M.towerB = new THREE.MeshStandardMaterial({ map: T.facadeTowerB, normalMap: T.facadeTowerBN, emissiveMap: T.facadeTowerB_lit, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.26, metalness: 0.55, envMapIntensity: 1.4 });
    M.office = new THREE.MeshStandardMaterial({ map: T.facadeOffice, normalMap: T.facadeOfficeN, roughness: 0.55, metalness: 0.25, envMapIntensity: 1.1 });
    M.shop = new THREE.MeshStandardMaterial({ map: T.facadeShop, roughness: 0.65 });
    M.house = new THREE.MeshStandardMaterial({ map: T.houseWall, normalMap: T.houseWallN, roughness: 0.8 });
    M.roofTiles = new THREE.MeshStandardMaterial({ map: T.roofTiles, normalMap: T.roofTilesN, roughness: 0.85 });
    M.roofFlat = new THREE.MeshStandardMaterial({ map: T.concrete, normalMap: T.concreteN, color: 0x9a9a9e, roughness: 0.95 });
    M.metal = new THREE.MeshStandardMaterial({ color: 0x9aa2a8, roughness: 0.35, metalness: 0.85, envMapIntensity: 1.3 });
    M.darkMetal = new THREE.MeshStandardMaterial({ color: 0x3a4046, roughness: 0.45, metalness: 0.75 });
    M.containerR = new THREE.MeshStandardMaterial({ color: 0xb03a30, map: T.container, normalMap: T.containerN, roughness: 0.55, metalness: 0.45 });
    M.containerB = new THREE.MeshStandardMaterial({ color: 0x2e5e9e, map: T.container, normalMap: T.containerN, roughness: 0.55, metalness: 0.45 });
    M.containerG = new THREE.MeshStandardMaterial({ color: 0x3a7a4a, map: T.container, normalMap: T.containerN, roughness: 0.55, metalness: 0.45 });
    M.trunk = new THREE.MeshStandardMaterial({ color: 0x7a5b3a, roughness: 0.92 });
    M.leaf = new THREE.MeshStandardMaterial({ map: T.palmLeaf, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.75 });
    M.treeLeaf = new THREE.MeshStandardMaterial({ color: 0x3e6b2e, roughness: 0.85 });
    M.grassTuft = new THREE.MeshStandardMaterial({ map: T.grassTuft, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.9 });
    M.lamp = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, emissive: 0xffddaa, emissiveIntensity: 0 });
    M.tlRed = new THREE.MeshStandardMaterial({ color: 0x220808, emissive: 0xff2020, emissiveIntensity: 2 });
    M.tlGreen = new THREE.MeshStandardMaterial({ color: 0x082208, emissive: 0x20ff40, emissiveIntensity: 0.15 });
    M.tlDark = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: 0.5, metalness: 0.6 });
    M.glassDark = new THREE.MeshStandardMaterial({ color: 0x18222e, roughness: 0.06, metalness: 0.9, envMapIntensity: 2.0 });
    M.wood = new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.85 });
    M.red = new THREE.MeshStandardMaterial({ color: 0xb03030, roughness: 0.6 });
    M.white = new THREE.MeshStandardMaterial({ color: 0xf0f0f0, roughness: 0.4 });
    M.billboards = T.billboards.map(t => new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.12, roughness: 0.5 }));
    M.neons = T.neons.map(t => new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.4, transparent: true, roughness: 0.4 }));
    M.lightCone = new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    M.puddle = new THREE.MeshStandardMaterial({ color: 0x0d1216, roughness: 0.04, metalness: 0.92, transparent: true, opacity: 0, envMapIntensity: 2.2 });
    this.M = M;
    this.windowMats = [M.towerA, M.towerB];
    this.roadMats = [M.roadV, M.roadH, M.asphalt];
    this.neonMats = M.neons;
    this.puddleMat = M.puddle;
    this.lightConeMat = M.lightCone;

    const windPatch = (mat, strength) => {
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = { value: 0 };
        shader.uniforms.uWind = { value: strength };
        shader.vertexShader = 'uniform float uTime;\nuniform float uWind;\n' + shader.vertexShader;
        shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',
          `#include <begin_vertex>
           #ifdef USE_INSTANCING
           vec4 wp2 = instanceMatrix * vec4(position,1.0);
           #else
           vec4 wp2 = vec4(position,1.0);
           #endif
           float sway = sin(uTime * 1.7 + wp2.x * 0.05 + wp2.z * 0.04) * uWind * max(uv.y, 0.35);
           transformed.x += sway;
           transformed.z += sway * 0.6;`);
        mat.userData.shader = shader;
      };
    };
    windPatch(M.leaf, 0.5);
    windPatch(M.treeLeaf, 0.16);
    windPatch(M.grassTuft, 0.22);
  }

  buildGround() {
    const size = 7000, seg = 220;
    const g = new THREE.PlaneGeometry(size, size, seg, seg);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cGrass = new THREE.Color(0.75, 0.85, 0.7), cSand = new THREE.Color(1.0, 0.93, 0.78),
      cSwamp = new THREE.Color(0.5, 0.58, 0.45), cSea = new THREE.Color(0.5, 0.55, 0.5);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, groundHeight(x, z));
      let c = cGrass;
      const d = districtAt(x, z);
      if (d === 'beach') c = cSand;
      else if (d === 'ocean') c = cSea;
      else if (d === 'swamp') c = cSwamp;
      else if (x > 1500) c = cSand.clone().lerp(cGrass, THREE.MathUtils.clamp((1600 - x) / 100, 0, 1));
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ map: this.T.grass, vertexColors: true, roughness: 0.95 });
    mat.map = this.T.grass.clone(); mat.map.repeat.set(500, 500); mat.map.needsUpdate = true;
    const mesh = new THREE.Mesh(g, mat);
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    this.groundMesh = mesh;
  }

  buildWater() {
    const water = new Water(new THREE.PlaneGeometry(3400, 7000), {
      textureWidth: 1024, textureHeight: 1024,
      waterNormals: this.T.waterNormals,
      sunDirection: new THREE.Vector3(0, 1, 0),
      sunColor: 0xffffff, waterColor: 0x0d4658,
      distortionScale: 4.2, fog: true,
    });
    water.rotation.x = -Math.PI / 2;
    water.position.set(2000 + 1700, 0.02, 0);
    water.material.uniforms.size.value = 6;
    this.scene.add(water);
    this.water = water;

    const lake = new THREE.Mesh(new THREE.CircleGeometry(370, 48),
      new THREE.MeshStandardMaterial({ color: 0x24422e, roughness: 0.15, metalness: 0.6, envMapIntensity: 1.4 }));
    lake.rotation.x = -Math.PI / 2;
    lake.position.set(-400, 0.06, 2400);
    this.scene.add(lake);
  }

  key(cx, cz) { return cx + ',' + cz; }

  update(dt, playerPos, camera, drawDist) {
    this.time += dt;
    const cx = Math.floor(playerPos.x / CHUNK), cz = Math.floor(playerPos.z / CHUNK);
    const R = Math.ceil(drawDist / CHUNK);
    let built = 0;
    for (let r = 0; r <= R && built < 2; r++) {
      for (let dx = -r; dx <= r && built < 2; dx++) {
        for (let dz = -r; dz <= r && built < 2; dz++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
          const k = this.key(cx + dx, cz + dz);
          if (!this.chunks.has(k) && !this.pending.includes(k)) {
            this.pending.push(k);
            built++;
          }
        }
      }
    }
    while (this.pending.length && built > 0) {
      const k = this.pending.shift();
      const [px, pz] = k.split(',').map(Number);
      this.chunks.set(k, this.buildChunk(px, pz));
      built--;
    }
    for (const [k, ch] of this.chunks) {
      const d = Math.hypot(ch.cx * CHUNK + 200 - playerPos.x, ch.cz * CHUNK + 200 - playerPos.z);
      ch.group.visible = d < drawDist + CHUNK;
      if (!ch.group.visible && d > drawDist + CHUNK * 3) {
        this.scene.remove(ch.group);
        ch.group.traverse(o => { if (o.geometry) o.geometry.dispose(); });
        this.chunks.delete(k);
      }
    }
    if (this.water) this.water.material.uniforms.time.value += dt * 0.6;
    for (const m of [this.M.leaf, this.M.treeLeaf, this.M.grassTuft]) {
      if (m.userData.shader) m.userData.shader.uniforms.uTime.value = this.time;
    }
    this.tlPhase += dt;
    const red = (this.tlPhase * 0.18) % 1 < 0.5;
    this.M.tlRed.emissiveIntensity = red ? 2.4 : 0.12;
    this.M.tlGreen.emissiveIntensity = red ? 0.12 : 2.4;
  }

  buildChunk(cx, cz) {
    const group = new THREE.Group();
    group.position.set(cx * CHUNK, 0, cz * CHUNK);
    const buckets = new Map();
    const colliders = [];
    const parked = [];
    const push = (mat, g) => {
      if (!buckets.has(mat)) buckets.set(mat, []);
      buckets.get(mat).push(g);
    };
    const col = (x, z, w, d, h) => colliders.push({ x1: x - w / 2, z1: z - d / 2, x2: x + w / 2, z2: z + d / 2, h });

    const x0 = cx * CHUNK, z0 = cz * CHUNK;
    for (let k = Math.floor(x0 / BLOCK); k * BLOCK + 100 < x0 + CHUNK; k++) {
      for (let m = Math.floor(z0 / BLOCK); m * BLOCK + 100 < z0 + CHUNK; m++) {
        this.buildBlock(k, m, x0, z0, push, col, parked);
      }
    }
    this.buildRoads(cx, cz, push, col);
    if (x0 + CHUNK > 1560 && x0 < 2050) this.buildBeach(cx, cz, push, col);
    if (z0 + CHUNK > 1800) this.buildSwamp(cx, cz, push);

    for (const [mat, geoms] of buckets) {
      if (!geoms.length) continue;
      const merged = mergeGeometries(geoms, false);
      if (!merged) continue;
      geoms.forEach(g => g.dispose());
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = mat !== this.M.roadV && mat !== this.M.roadH && mat !== this.M.asphalt
        && mat !== this.M.lightCone && mat !== this.M.puddle && mat !== this.M.grassTuft;
      mesh.receiveShadow = mat !== this.M.lightCone;
      group.add(mesh);
    }
    this.scene.add(group);
    return { group, colliders, parked, cx, cz };
  }

  buildRoads(cx, cz, push, col) {
    const M = this.M, x0 = cx * CHUNK, z0 = cz * CHUNK;
    for (const lx of X_LINES) {
      if (lx < x0 - AVE_W || lx > x0 + CHUNK + AVE_W) continue;
      if (lx > ROAD_DOMAIN.xMax) continue;
      for (let seg = 0; seg < 2; seg++) {
        const zA = z0 + seg * 200, zMid = zA + 100;
        if (zMid > ROAD_DOMAIN.zMax) continue;
        const d = districtAt(lx, zMid);
        if (d === 'airport' || d === 'swamp' || d === 'ocean' || d === 'beach' || (d === 'park' && false)) continue;
        const w = (lx % 800 === 0) ? AVE_W : ROAD_W;
        const g = new THREE.PlaneGeometry(w, 200);
        g.rotateX(-Math.PI / 2);
        const uv = g.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * 10);
        g.translate(lx - x0, 0.02, zA + 100 - z0);
        push(M.roadV, g);
      }
    }
    for (const lz of Z_LINES) {
      if (lz < z0 - AVE_W || lz > z0 + CHUNK + AVE_W) continue;
      if (lz > ROAD_DOMAIN.zMax) continue;
      for (let seg = 0; seg < 2; seg++) {
        const xA = x0 + seg * 200, xMid = xA + 100;
        if (xMid > ROAD_DOMAIN.xMax) continue;
        const d = districtAt(xMid, lz);
        if (d === 'airport' || d === 'swamp' || d === 'ocean' || d === 'beach') continue;
        const w = (lz % 800 === 0) ? AVE_W : ROAD_W;
        const g = new THREE.PlaneGeometry(200, w);
        g.rotateX(-Math.PI / 2);
        const uv = g.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 10);
        g.translate(xA + 100 - x0, 0.021, lz - z0);
        push(M.roadH, g);
      }
    }
    for (const lx of X_LINES) for (const lz of Z_LINES) {
      if (lx < x0 || lx > x0 + CHUNK || lz < z0 || lz > z0 + CHUNK) continue;
      const d = districtAt(lx + 50, lz + 50);
      if (d === 'airport' || d === 'swamp' || d === 'ocean' || d === 'beach') continue;
      const g = new THREE.PlaneGeometry(AVE_W + 4, AVE_W + 4);
      g.rotateX(-Math.PI / 2);
      g.translate(lx - x0, 0.023, lz - z0);
      push(M.asphalt, g);
      const wV = (lx % 800 === 0) ? AVE_W : ROAD_W;
      const wH = (lz % 800 === 0) ? AVE_W : ROAD_W;
      for (const s of [-1, 1]) {
        const cw = new THREE.PlaneGeometry(wV, 3.2);
        cw.rotateX(-Math.PI / 2);
        const cuv = cw.attributes.uv;
        for (let i = 0; i < cuv.count; i++) cuv.setX(i, cuv.getX(i) * (wV / 3.2));
        cw.translate(lx - x0, 0.032, lz + s * (wH / 2 + 2.4) - z0);
        push(M.crosswalk, cw);
        const ch = new THREE.PlaneGeometry(3.2, wH);
        ch.rotateX(-Math.PI / 2);
        const chuv = ch.attributes.uv;
        for (let i = 0; i < chuv.count; i++) chuv.setY(i, chuv.getY(i) * (wH / 3.2));
        ch.translate(lx + s * (wV / 2 + 2.4) - x0, 0.032, lz - z0);
        push(M.crosswalk, ch);
      }
      const pr = mulberry((lx * 7919) ^ (lz * 104729));
      if (pr() < 0.55) {
        for (let p = 0; p < 2 + (pr() * 2 | 0); p++) {
          const pgx = lx + (pr() - 0.5) * 22, pgz = lz + (pr() - 0.5) * 22;
          const puddle = new THREE.CircleGeometry(1.2 + pr() * 2.2, 14);
          puddle.rotateX(-Math.PI / 2);
          puddle.scale(1 + pr() * 0.8, 1, 0.55 + pr() * 0.5);
          puddle.translate(pgx - x0, 0.036, pgz - z0);
          push(M.puddle, puddle);
        }
      }
      const px = lx + wV / 2 + 2.0, pz = lz + wH / 2 + 2.0;
      const pole = new THREE.CylinderGeometry(0.11, 0.16, 6.6, 8);
      pole.translate(px - x0, 3.3, pz - z0);
      push(M.darkMetal, pole);
      const armLen = wV / 2 + 2.2;
      const arm = new THREE.BoxGeometry(armLen, 0.13, 0.13);
      arm.translate(px - armLen / 2 - x0, 6.3, pz - z0);
      push(M.darkMetal, arm);
      const hx = px - armLen + 0.2;
      const housing = new THREE.BoxGeometry(0.34, 1.05, 0.3);
      housing.translate(hx - x0, 5.75, pz - z0);
      push(M.tlDark, housing);
      const lr = new THREE.BoxGeometry(0.2, 0.24, 0.06);
      lr.translate(hx - x0, 6.05, pz - 0.18 - z0);
      push(M.tlRed, lr);
      const lg = new THREE.BoxGeometry(0.2, 0.24, 0.06);
      lg.translate(hx - x0, 5.5, pz - 0.18 - z0);
      push(M.tlGreen, lg);
      col(px, pz, 0.6, 0.6, 6.6);
    }
    for (const lx of X_LINES) for (const lz of Z_LINES) {
      if (lx + 100 < x0 || lx + 100 > x0 + CHUNK || lz + 100 < z0 || lz + 100 > z0 + CHUNK) continue;
      const d = districtAt(lx + 100, lz + 100);
      if (d === 'airport' || d === 'swamp' || d === 'ocean') continue;
      for (const side of [-1, 1]) {
        const sg = addBoxUV(new THREE.BoxGeometry(200, 0.18, 4.2), 200, 0.18, 4.2, 8);
        sg.translate(lx + 100 - x0, 0.09, lz + 100 + side * (12.5) - z0);
        push(M.sidewalk, sg);
      }
    }
  }

  buildBlock(k, m, x0, z0, push, col, parked) {
    const bx = k * BLOCK + 100, bz = m * BLOCK + 100;
    if (bx < x0 - 100 || bx >= x0 + CHUNK + 100 || bz < z0 - 100 || bz >= z0 + CHUNK + 100) return;
    const d = districtAt(bx, bz);
    const M = this.M;
    const R = mulberry(k * 73856093 ^ m * 19349663);

    if (d === 'ocean') return;
    if (d === 'beach') { this.beachBlock(bx, bz, x0, z0, push, col, R); return; }
    if (d === 'airport') { this.airportBlock(bx, bz, x0, z0, push, col, R); return; }
    if (d === 'swamp') { this.swampBlock(bx, bz, x0, z0, push, col, R); return; }
    if (d === 'park') { this.parkBlock(bx, bz, x0, z0, push, col, R); return; }

    const roadSideX = bx > ROAD_DOMAIN.xMax ? null : bx - 100 < ROAD_DOMAIN.xMin ? null : bx - 100;
    for (let i = 0; i < 2; i++) {
      const sx = bx - 88 + i * 176, sz = bz - 88;
      if (districtAt(sx, sz) !== d) continue;
      const pg = addBoxUV(new THREE.BoxGeometry(1.2, 7.6, 0.5), 1, 1, 1, 4);
      pg.translate(sx - x0, 3.8, sz - z0);
      push(M.darkMetal, pg);
      const ag = new THREE.BoxGeometry(2.4, 0.16, 0.5); ag.translate(sx + 0.9 - x0, 7.5, sz - z0);
      push(M.darkMetal, ag);
      const hg = new THREE.BoxGeometry(0.9, 0.22, 0.4); hg.translate(sx + 1.8 - x0, 7.4, sz - z0);
      push(M.lamp, hg);
      const cone = new THREE.CylinderGeometry(0.55, 3.4, 7.3, 12, 1, true);
      cone.translate(sx + 1.8 - x0, 3.7, sz - z0);
      push(M.lightCone, cone);
      if (this.lampPositions.length < 4000) this.lampPositions.push(new THREE.Vector3(sx + 1.8, 7.3, sz));
      if (roadSideX !== null) {
        const sx2 = sx, sz2 = bz + 88;
        const pg2 = addBoxUV(new THREE.BoxGeometry(1.2, 7.6, 0.5), 1, 1, 1, 4);
        pg2.translate(sx2 - x0, 3.8, sz2 - z0);
        push(M.darkMetal, pg2);
        const ag2 = new THREE.BoxGeometry(2.4, 0.16, 0.5); ag2.translate(sx2 - 0.9 - x0, 7.5, sz2 - z0);
        push(M.darkMetal, ag2);
        const hg2 = new THREE.BoxGeometry(0.9, 0.22, 0.4); hg2.translate(sx2 - 1.8 - x0, 7.4, sz2 - z0);
        push(M.lamp, hg2);
        const cone2 = new THREE.CylinderGeometry(0.55, 3.4, 7.3, 12, 1, true);
        cone2.translate(sx2 - 1.8 - x0, 3.7, sz2 - z0);
        push(M.lightCone, cone2);
        if (this.lampPositions.length < 4000) this.lampPositions.push(new THREE.Vector3(sx2 - 1.8, 7.3, sz2));
      }
    }

    if (d === 'downtown') {
      const n = 1 + (R() < 0.6 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const w = 34 + R() * 30, dep = 34 + R() * 30;
        const h = 60 + R() * R() * 160;
        const ox = n === 1 ? 0 : (i === 0 ? -42 : 44);
        const oz = (R() - 0.5) * 50;
        const x = bx + ox, z = bz + oz;
        const mat = R() < 0.5 ? M.towerA : M.towerB;
        const s = 10;
        const body = addBoxUV(new THREE.BoxGeometry(w, h, dep), w, h, dep, s);
        body.translate(x - x0, h / 2, z - z0);
        push(mat, body);
        const cap = new THREE.BoxGeometry(w * 0.7, 3, dep * 0.7); cap.translate(x - x0, h + 1.5, z - z0);
        push(M.roofFlat, cap);
        if (R() < 0.4) {
          const mast = new THREE.CylinderGeometry(0.6, 1, 18, 6); mast.translate(x - x0, h + 12, z - z0);
          push(M.metal, mast);
        }
        if (R() < 0.5) {
          const ac = new THREE.BoxGeometry(5, 2.2, 4); ac.translate(x + w * 0.2 - x0, h + 1.6, z - dep * 0.2 - z0);
          push(M.metal, ac);
        }
        col(x, z, w, dep, h);
        if (h > 24) {
          const shop = addBoxUV(new THREE.BoxGeometry(w + 0.5, 4.6, dep + 0.5), w, 4.6, dep, 6);
          shop.translate(x - x0, 2.3, z - z0);
          push(M.shop, shop);
          const awn = new THREE.BoxGeometry(w * 0.8, 0.18, 1.6);
          awn.translate(x - x0, 4.9, z + dep / 2 + 0.7 - z0);
          push(R() < 0.5 ? M.red : M.darkMetal, awn);
          if (R() < 0.6) {
            const side = R() < 0.5 ? 1 : -1;
            const nm = M.neons[(R() * M.neons.length) | 0];
            const np = new THREE.PlaneGeometry(Math.min(9, w * 0.45), 2.2);
            np.rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2);
            np.translate(x + side * (w / 2 + 0.62) - x0, 6.4, z + (R() - 0.5) * dep * 0.4 - z0);
            push(nm, np);
          }
        }
        if (h > 50) {
          const side = R() < 0.5 ? 1 : -1;
          const nB = Math.min(12, Math.floor((h - 24) / 4));
          for (let b = 0; b < nB; b++) {
            const by = 7 + b * 4;
            if (by > h - 4) break;
            const slab = new THREE.BoxGeometry(w * 0.5, 0.18, 1.3);
            slab.translate(x + side * (w / 2 + 0.6) - x0, by, z - z0);
            push(M.roofFlat, slab);
            const rail = new THREE.BoxGeometry(w * 0.5, 0.7, 0.05);
            rail.translate(x + side * (w / 2 + 1.2) - x0, by + 0.45, z - z0);
            push(M.darkMetal, rail);
          }
        }
        if (R() < 0.3) {
          const tank = new THREE.CylinderGeometry(1.6, 1.6, 2.6, 12);
          tank.translate(x + (R() - 0.5) * w * 0.4 - x0, h + 1.3, z + (R() - 0.5) * dep * 0.4 - z0);
          push(M.metal, tank);
        }
        if (i === 0 && bx > -400 && bx < 100 && bz > -400 && bz < 200 && R() < 0.7) {
          const bbMat = M.billboards[(R() * M.billboards.length) | 0];
          const pole = new THREE.BoxGeometry(0.8, 10, 0.8); pole.translate(x - x0, h + 8, z - z0);
          push(M.darkMetal, pole);
          const panel = new THREE.PlaneGeometry(14, 7); panel.rotateY(Math.PI / 2);
          panel.translate(x - 0.5 - x0, h + 14, z - z0);
          push(bbMat, panel);
        }
      }
      if (R() < 0.5) this.palm(bx + (R() - 0.5) * 130, bz + (R() - 0.5) * 130, x0, z0, push, R);
    } else if (d === 'midtown') {
      const rows = 2, cols = 2;
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        if (R() < 0.12) continue;
        const w = 26 + R() * 22, dep = 26 + R() * 22, h = 12 + R() * R() * 55;
        const x = bx - 48 + i * 96, z = bz - 48 + j * 96;
        const s = 8;
        const body = addBoxUV(new THREE.BoxGeometry(w, h, dep), w, h, dep, s);
        body.translate(x - x0, h / 2, z - z0);
        const mat = h > 30 ? (R() < 0.5 ? M.office : M.towerB) : M.shop;
        push(mat, body);
        const cap = new THREE.BoxGeometry(w + 1, 1.2, dep + 1); cap.translate(x - x0, h + 0.6, z - z0);
        push(M.roofFlat, cap);
        col(x, z, w, dep, h);
        if (h <= 30) {
          const awn = new THREE.BoxGeometry(w * 0.7, 0.16, 1.4);
          awn.translate(x - x0, 3.4, z + dep / 2 + 0.6 - z0);
          push(R() < 0.5 ? M.red : M.darkMetal, awn);
          if (R() < 0.45) {
            const nm = M.neons[(R() * M.neons.length) | 0];
            const np = new THREE.PlaneGeometry(Math.min(7, w * 0.5), 1.8);
            np.translate(x - x0, 5.6, z + dep / 2 + 0.65 - z0);
            push(nm, np);
          }
        } else if (R() < 0.4) {
          const side = R() < 0.5 ? 1 : -1;
          const nm = M.neons[(R() * M.neons.length) | 0];
          const np = new THREE.PlaneGeometry(Math.min(8, w * 0.45), 2);
          np.rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2);
          np.translate(x + side * (w / 2 + 0.6) - x0, 5.4, z - z0);
          push(nm, np);
        }
        if (R() < 0.35) {
          const bbMat = M.billboards[(R() * M.billboards.length) | 0];
          const pole = new THREE.BoxGeometry(0.7, 8, 0.7); pole.translate(x - x0, h + 5, z - z0);
          push(M.darkMetal, pole);
          const panel = new THREE.PlaneGeometry(12, 6); panel.rotateY(R() < 0.5 ? Math.PI / 2 : 0);
          panel.translate(x - (0) - x0, h + 11, z - z0);
          push(bbMat, panel);
        }
      }
      for (let i = 0; i < 3; i++) if (R() < 0.6) this.palm(bx + (R() - 0.5) * 150, bz + (R() - 0.5) * 150, x0, z0, push, R);
      if (R() < 0.75) parked.push({ x: bx - 88, z: bz + (R() - 0.5) * 120, heading: 0 });
      if (R() < 0.75) parked.push({ x: bx + 88, z: bz + (R() - 0.5) * 120, heading: Math.PI });
    } else if (d === 'suburbs') {
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        if (R() < 0.15) continue;
        const w = 14 + R() * 8, dep = 12 + R() * 6, h = 5 + R() * 3;
        const x = bx - 50 + i * 100, z = bz - 50 + j * 100;
        const body = addBoxUV(new THREE.BoxGeometry(w, h, dep), w, h, dep, 6);
        body.translate(x - x0, h / 2, z - z0);
        push(M.house, body);
        const roof = new THREE.CylinderGeometry(0.01, w * 0.62, 4, 4, 1);
        roof.rotateY(Math.PI / 4);
        roof.scale(1, 1, dep / w);
        roof.translate(x - x0, h + 2, z - z0);
        const uv = roof.attributes.uv;
        for (let u = 0; u < uv.count; u++) uv.setXY(u, uv.getX(u) * w / 8, uv.getY(u) * 2);
        push(M.roofTiles, roof);
        col(x, z, w, dep, h + 4);
        for (let t = 0; t < 2; t++) if (R() < 0.7) this.tree(x + (R() - 0.5) * 60, z + 30 + R() * 20, x0, z0, push, R);
      }
      this.grassTufts(bx, bz, x0, z0, push, R, 10);
      if (R() < 0.6) parked.push({ x: bx + 88, z: bz - 60 + R() * 120, heading: Math.PI });
    } else if (d === 'industrial') {
      const w = 70 + R() * 60, dep = 50 + R() * 40, h = 12 + R() * 8;
      const x = bx, z = bz - 30;
      const body = addBoxUV(new THREE.BoxGeometry(w, h, dep), w, h, dep, 14);
      body.translate(x - x0, h / 2, z - z0);
      push(M.metal, body);
      const cap = new THREE.BoxGeometry(w + 2, 1.5, dep + 2); cap.translate(x - x0, h + 0.7, z - z0);
      push(M.roofFlat, cap);
      col(x, z, w, dep, h);
      for (let c = 0; c < 6 + R() * 8; c++) {
        const ccx = bx - 70 + R() * 140, ccz = bz + 55 + R() * 25;
        const cc = new THREE.BoxGeometry(12, 2.9, 2.9);
        cc.translate(ccx - x0, 1.45 + (R() < 0.4 ? 2.9 : 0), ccz - z0);
        cc.rotateY(R() < 0.5 ? 0 : Math.PI / 2);
        push(R() < 0.34 ? M.containerR : R() < 0.67 ? M.containerB : M.containerG, cc);
        col(ccx, ccz, 13, 13, 6);
      }
      if (R() < 0.5) {
        const tank = new THREE.CylinderGeometry(9, 9, 14, 16); tank.translate(bx + 60 - x0, 7, bz - 60 - z0);
        push(M.white, tank);
        col(bx + 60, bz - 60, 18, 18, 14);
      }
      if (R() < 0.8) parked.push({ x: bx - 88, z: bz + 40, heading: 0 });
    }
  }

  palm(x, z, x0, z0, push, R) {
    const M = this.M;
    const h = 7 + R() * 6;
    const segs = 4;
    let px = x, lean = (R() - 0.5) * 0.8, leanZ = (R() - 0.5) * 0.8;
    for (let i = 0; i < segs; i++) {
      const s = new THREE.CylinderGeometry(0.24 - i * 0.02, 0.3 - i * 0.02, h / segs, 6);
      px += lean * (h / segs);
      s.translate(px - x0, (i + 0.5) * h / segs, z + leanZ * (i + 0.5) * (h / segs) - z0);
      push(M.trunk, s);
    }
    const topX = x + lean * h, topZ = z + leanZ * h;
    for (let f = 0; f < 9; f++) {
      const fr = new THREE.PlaneGeometry(4.2 + R() * 1.4, 1.4, 4, 1);
      fr.translate(2.3, 0, 0);
      fr.rotateZ(-0.35 - R() * 0.5);
      fr.rotateY((f / 9) * Math.PI * 2 + R() * 0.35);
      fr.rotateX(-0.25 - R() * 0.55);
      fr.translate(topX - x0, h - 0.15, topZ - z0);
      push(M.leaf, fr);
    }
    for (let c = 0; c < 3; c++) {
      const cn = new THREE.SphereGeometry(0.17, 8, 6);
      cn.translate(topX + (c - 1) * 0.24 - x0, h - 0.5, topZ + ((c * 7) % 3 - 1) * 0.2 - z0);
      push(M.trunk, cn);
    }
  }

  tree(x, z, x0, z0, push, R) {
    const M = this.M;
    const h = 4 + R() * 5;
    const tr = new THREE.CylinderGeometry(0.35, 0.55, h, 7); tr.translate(x - x0, h / 2, z - z0);
    push(M.trunk, tr);
    const r = 2.6 + R() * 2;
    for (let i = 0; i < 3; i++) {
      const s = new THREE.SphereGeometry(r * (1 - i * 0.2), 10, 8);
      s.translate(x - x0 + (R() - 0.5) * 2, h + i * r * 0.55, z - z0 + (R() - 0.5) * 2);
      push(M.treeLeaf, s);
    }
  }

  beachBlock(bx, bz, x0, z0, push, col, R) {
    const M = this.M;
    for (let i = 0; i < 6; i++) {
      const x = bx + (R() - 0.5) * 200;
      const z = bz + (R() - 0.5) * 200;
      if (x < 1620 || x > 1990) continue;
      if (R() < 0.6) this.palm(x, z, x0, z0, push, R);
      else {
        const um = new THREE.ConeGeometry(2.6, 1.4, 10); um.translate(x - x0, 3.2, z - z0);
        push(M.red, um);
        const pole = new THREE.CylinderGeometry(0.07, 0.07, 2.8, 6); pole.translate(x - x0, 1.4, z - z0);
        push(M.metal, pole);
      }
    }
  }

  airportBlock(bx, bz, x0, z0, push, col, R) {
    const M = this.M;
    if (bz > -2100 && bz < -1900) {
      const rw = addBoxUV(new THREE.BoxGeometry(200, 0.1, 64), 200, 1, 64, 20);
      rw.translate(bx - x0, 0.05, -2000 - z0);
      push(M.asphalt, rw);
      const line = new THREE.BoxGeometry(30, 0.02, 1.4); line.translate(bx - x0, 0.12, -2000 - z0);
      push(M.white, line);
    }
    if (bz > -1600 && bz < -1400 && bx > 900 && bx < 1200) {
      const term = addBoxUV(new THREE.BoxGeometry(240, 16, 60), 240, 16, 60, 10);
      term.translate(1050 - x0, 8, -1500 - z0);
      push(M.office, term);
      const glass = new THREE.BoxGeometry(236, 6, 58); glass.translate(1050 - x0, 12, -1500 - z0);
      push(M.glassDark, glass);
      col(1050, -1500, 240, 60, 16);
    }
    if (bx >= 500 && bx < 700 && bz > -1600 && bz < -1400) {
      const tw = new THREE.CylinderGeometry(5, 6, 34, 10); tw.translate(600 - x0, 17, -1500 - z0);
      push(M.white, tw);
      const cab = new THREE.CylinderGeometry(8, 6, 6, 10); cab.translate(600 - x0, 37, -1500 - z0);
      push(M.glassDark, cab);
      col(600, -1500, 12, 12, 40);
    }
    if (bz > -2300 && bz < -2100 && R() < 0.4) {
      this.planeModel(bx + (R() - 0.5) * 100, -2200, x0, z0, push, col, R);
    }
  }

  planeModel(x, z, x0, z0, push, col, R) {
    const M = this.M;
    const fus = new THREE.CylinderGeometry(2.4, 2.4, 30, 12);
    fus.rotateZ(Math.PI / 2);
    fus.translate(x - x0, 4.4, z - z0);
    push(M.white, fus);
    const nose = new THREE.SphereGeometry(2.4, 12, 8); nose.translate(x + 15 - x0, 4.4, z - z0);
    push(M.white, nose);
    const wing = new THREE.BoxGeometry(6, 0.5, 26); wing.translate(x - 2 - x0, 3.6, z - z0);
    push(M.white, wing);
    const tail = new THREE.BoxGeometry(3, 6, 0.6); tail.translate(x - 13 - x0, 7.5, z - z0);
    push(M.red, tail);
    for (const s of [-1, 1]) {
      const eng = new THREE.CylinderGeometry(1.2, 1.2, 3.4, 10);
      eng.rotateZ(Math.PI / 2);
      eng.translate(x + 2 - x0, 2.6, z + s * 8 - z0);
      push(M.metal, eng);
    }
    col(x, z, 34, 30, 8);
  }

  swampBlock(bx, bz, x0, z0, push, col, R) {
    const M = this.M;
    for (let i = 0; i < 8; i++) {
      const x = bx + (R() - 0.5) * 190, z = bz + (R() - 0.5) * 190;
      if (Math.hypot(x + 400, z - 2400) < 400) continue;
      const h = 8 + R() * 8;
      const tr = new THREE.CylinderGeometry(0.5, 1.3, h, 8); tr.translate(x - x0, h / 2, z - z0);
      push(M.trunk, tr);
      for (let c = 0; c < 3; c++) {
        const s = new THREE.ConeGeometry(3.4 - c * 0.8, 4, 8);
        s.translate(x - x0, h + 1 + c * 2.2, z - z0);
        push(M.treeLeaf, s);
      }
    }
  }

  parkBlock(bx, bz, x0, z0, push, col, R) {
    for (let i = 0; i < 10; i++) {
      const x = bx + (R() - 0.5) * 180, z = bz + (R() - 0.5) * 180;
      if (R() < 0.5) this.tree(x, z, x0, z0, push, R);
      else this.palm(x, z, x0, z0, push, R);
    }
    this.grassTufts(bx, bz, x0, z0, push, R, 30);
  }

  grassTufts(bx, bz, x0, z0, push, R, n) {
    for (let i = 0; i < n; i++) {
      const gx = bx + (R() - 0.5) * 180, gz = bz + (R() - 0.5) * 180;
      const gh = groundHeight(gx, gz);
      const s = 0.8 + R() * 0.7;
      for (let c = 0; c < 2; c++) {
        const tg = new THREE.PlaneGeometry(s, s * 0.7);
        tg.translate(0, s * 0.35, 0);
        tg.rotateY(R() * Math.PI + c * Math.PI / 2);
        tg.translate(gx - x0, gh, gz - z0);
        push(this.M.grassTuft, tg);
      }
    }
  }

  buildBeach(cx, cz, push, col) {
    const x0 = cx * CHUNK, z0 = cz * CHUNK;
    const M = this.M;
    if (z0 < 1600) {
      const bw = addBoxUV(new THREE.BoxGeometry(3, 0.3, Math.min(400, 1600 - z0)), 3, 0.3, 200, 4);
      bw.translate(1615 - x0, 0.4, Math.min(z0 + 200, 1600) - 100 - z0);
      push(M.wood, bw);
      for (let z = z0 + 20; z < Math.min(z0 + 400, 1600); z += 40) {
        const p = new THREE.CylinderGeometry(0.25, 0.25, 1.2, 6); p.translate(1615 - x0, 0.3, z - z0);
        push(M.wood, p);
      }
    }
  }

  buildSwamp(cx, cz, push) {
    const x0 = cx * CHUNK, z0 = cz * CHUNK;
    const board = addBoxUV(new THREE.BoxGeometry(3, 0.25, 400), 3, 0.25, 400, 4);
    board.translate(x0 + 200 - x0, 0.5, z0 + 200 - z0);
    push(this.M.wood, board);
  }

  collidersAt(x, z) {
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK);
    const out = [];
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      const ch = this.chunks.get(this.key(cx + dx, cz + dz));
      if (ch) out.push(...ch.colliders);
    }
    return out;
  }

  parkedSpawnsNear(x, z, r = 350) {
    const out = [];
    const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK);
    const R = Math.ceil(r / CHUNK);
    for (let dx = -R; dx <= R; dx++) for (let dz = -R; dz <= R; dz++) {
      const ch = this.chunks.get(this.key(cx + dx, cz + dz));
      if (ch) out.push(...ch.parked);
    }
    return out;
  }

  randomRoadPoint() {
    for (let tries = 0; tries < 40; tries++) {
      const vertical = Math.random() < 0.5;
      const line = vertical ? X_LINES[(Math.random() * X_LINES.length) | 0] : Z_LINES[(Math.random() * Z_LINES.length) | 0];
      const along = ROAD_DOMAIN.zMin + 100 + Math.random() * (ROAD_DOMAIN.zMax - ROAD_DOMAIN.zMin - 200);
      const x = vertical ? line : Math.max(ROAD_DOMAIN.xMin, Math.min(ROAD_DOMAIN.xMax, along));
      const z = vertical ? along : line;
      const d = districtAt(x, z);
      if (d !== 'airport' && d !== 'swamp' && d !== 'ocean' && d !== 'beach') return { x, z };
    }
    return { x: 0, z: 0 };
  }

  setNight(f) {
    this.night = f;
    for (const m of this.windowMats) m.emissiveIntensity = f * 1.15;
    this.M.lamp.emissiveIntensity = f * 2.4;
    for (const b of this.M.billboards) b.emissiveIntensity = 0.12 + f * 1.3;
    for (const n of this.neonMats) n.emissiveIntensity = 0.4 + f * 2.4;
    this.M.lightCone.opacity = f * 0.15;
  }
  setWet(w) {
    this.wet = w;
    for (const m of this.roadMats) {
      m.roughness = THREE.MathUtils.lerp(0.92, 0.32, w);
      m.metalness = THREE.MathUtils.lerp(0.0, 0.28, w);
      m.envMapIntensity = THREE.MathUtils.lerp(0.25, 1.5, w);
    }
    this.M.puddle.opacity = w * 0.85;
    this.M.puddle.envMapIntensity = 1.6 + w * 1.2;
    this.M.sidewalk.roughness = THREE.MathUtils.lerp(0.85, 0.45, w);
    this.M.asphalt.roughness = THREE.MathUtils.lerp(0.94, 0.35, w);
  }
  zoneName(x, z) { return ZONE_NAMES[districtAt(x, z)] || 'Palma City'; }
}

function mulberry(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
