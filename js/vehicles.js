import * as THREE from 'three';
import { districtAt } from './world.js';

const COLORS = [0xc0c8d0, 0x14161a, 0x8a1420, 0x1a3a6a, 0xe8e4da, 0x3a5a3a, 0xb07820, 0x5a5f66, 0xe06818, 0x274a4a];

const KINDS = {
  sedan: { name: 'Corales S4', L: 4.6, W: 1.9, H: 1.35, cabin: 0.5, maxSpeed: 38, accel: 9, brake: 22, steer: 0.62, grip: 5.5, seat: 0.65 },
  sports: { name: 'Falcata GT', L: 4.4, W: 1.95, H: 1.1, cabin: 0.42, maxSpeed: 52, accel: 14, brake: 26, steer: 0.72, grip: 6.5, seat: 0.5 },
  super: { name: 'Aurelion S1', L: 4.5, W: 2.05, H: 1.0, cabin: 0.36, maxSpeed: 62, accel: 18, brake: 30, steer: 0.75, grip: 7.2, seat: 0.45 },
  suv: { name: 'Vista Cruiser', L: 5.0, W: 2.1, H: 1.8, cabin: 0.62, maxSpeed: 36, accel: 8, brake: 20, steer: 0.55, grip: 5.0, seat: 0.9 },
  truck: { name: 'Haulmax 900', L: 9.2, W: 2.5, H: 3.0, cabin: 0.9, maxSpeed: 26, accel: 4.5, brake: 14, steer: 0.4, grip: 4.5, seat: 1.4 },
  bike: { name: 'Vipera 750', L: 2.2, W: 0.8, H: 1.1, cabin: 0, maxSpeed: 56, accel: 16, brake: 24, steer: 0.95, grip: 7.5, seat: 0.75 },
  boat: { name: 'Marlin 21', L: 6.4, W: 2.4, H: 1.6, maxSpeed: 30, accel: 7, brake: 8, steer: 0.5, grip: 1.2, seat: 1.0 },
  heli: { name: 'SkyCrane H4', L: 11, W: 3, H: 3.4, maxSpeed: 46, accel: 10, brake: 6, steer: 1.1, grip: 2, seat: 1.4 },
};

function taperTop(geo, factor, yFrac) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y > 0) { pos.setX(i, pos.getX(i) * factor); pos.setZ(i, pos.getZ(i) * factor); }
  }
  geo.computeVertexNormals();
  return geo;
}

let glassMat, tireMat, rimMat, trimMat;
function sharedMats() {
  if (glassMat) return;
  glassMat = new THREE.MeshStandardMaterial({ color: 0x0d141c, roughness: 0.05, metalness: 0.95, envMapIntensity: 2.0 });
  tireMat = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.95 });
  rimMat = new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.25, metalness: 0.9, envMapIntensity: 1.5 });
  trimMat = new THREE.MeshStandardMaterial({ color: 0x1c1f24, roughness: 0.5, metalness: 0.6 });
}

export function buildVehicleMesh(kind, colorHex) {
  sharedMats();
  const K = KINDS[kind];
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.22, metalness: 0.8, envMapIntensity: 1.6 });
  const wheels = [], steerWheels = [];
  const addW = (x, y, z, r, w, steer) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 18), tireMat);
    tire.rotation.z = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.58, r * 0.58, w + 0.02, 12), rimMat);
    rim.rotation.z = Math.PI / 2;
    wg.add(tire, rim);
    wg.position.set(x, y, z);
    g.add(wg);
    wheels.push(tire, rim);
    if (steer) steerWheels.push(wg);
    return wg;
  };
  const headMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, emissive: 0xfff2cc, emissiveIntensity: 0 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff2211, emissiveIntensity: 0.4 });
  let rotor = null, tailRotor = null;

  if (kind === 'boat') {
    const hull = new THREE.Mesh(taperTop(new THREE.BoxGeometry(K.W, 1.0, K.L, 3, 1, 6), 0.55), bodyMat);
    hull.position.y = 0.5;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(K.W * 0.8, 0.15, K.L * 0.7), trimMat);
    deck.position.set(0, 1.0, -0.4);
    const ws = new THREE.Mesh(new THREE.BoxGeometry(K.W * 0.7, 0.7, 0.08), glassMat);
    ws.position.set(0, 1.5, 0.9); ws.rotation.x = -0.35;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(K.W * 0.5, 0.5, 0.9), trimMat);
    seat.position.set(0, 1.3, -0.6);
    g.add(hull, deck, ws, seat);
  } else if (kind === 'heli') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.6, 16, 12), bodyMat);
    body.scale.set(1, 0.95, 2.0);
    const glass = new THREE.Mesh(new THREE.SphereGeometry(1.45, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), glassMat);
    glass.scale.set(0.95, 0.9, 1.7); glass.position.set(0, 0.35, 1.1);
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.4, 5.5, 8), bodyMat);
    boom.rotation.x = Math.PI / 2; boom.position.set(0, 0.3, -4.2);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 1.2), bodyMat);
    fin.position.set(0, 1.0, -6.4);
    rotor = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 8.6), trimMat);
      bl.rotation.y = (i / 4) * Math.PI * 2;
      rotor.add(bl);
    }
    rotor.position.set(0, 2.1, 0);
    tailRotor = new THREE.Group();
    for (let i = 0; i < 2; i++) {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.8, 0.18), trimMat);
      bl.rotation.z = i * Math.PI / 2;
      tailRotor.add(bl);
    }
    tailRotor.position.set(0.3, 1.0, -6.5);
    for (const s of [-1, 1]) {
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.2, 6), trimMat);
      skid.rotation.x = Math.PI / 2; skid.position.set(s * 1.2, -1.55, 0);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.1, 6), trimMat);
      leg.position.set(s * 1.2, -1.05, 0);
      g.add(skid, leg);
    }
    g.add(body, glass, boom, fin, rotor, tailRotor);
  } else if (kind === 'bike') {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 1.7), bodyMat);
    frame.position.y = 0.7;
    const tank = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), bodyMat);
    tank.scale.set(0.8, 0.7, 1.5); tank.position.set(0, 0.95, 0.25);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.7), trimMat);
    seat.position.set(0, 0.95, -0.45);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 6), trimMat);
    bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.15, 0.72);
    const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.0, 6), rimMat);
    ex.rotation.x = Math.PI / 2; ex.position.set(0.18, 0.45, -0.5);
    g.add(frame, tank, seat, bar, ex);
    addW(0, 0.34, 0.82, 0.34, 0.14, true);
    addW(0, 0.34, -0.78, 0.34, 0.14, false);
  } else {
    const body = new THREE.Mesh(taperTop(new THREE.BoxGeometry(K.W, K.H * 0.55, K.L, 3, 1, 8), 0.94), bodyMat);
    body.position.y = K.H * 0.34;
    body.castShadow = true;
    g.add(body);
    if (K.cabin > 0) {
      const cab = new THREE.Mesh(taperTop(new THREE.BoxGeometry(K.W * 0.86, K.H * K.cabin, K.L * 0.5, 2, 1, 4), 0.78), glassMat);
      cab.position.set(0, K.H * 0.6 + K.H * K.cabin * 0.3, kind === 'truck' ? 1.8 : -0.15);
      g.add(cab);
    }
    if (kind === 'truck') {
      const trailer = new THREE.Mesh(new THREE.BoxGeometry(K.W, 2.7, K.L * 0.66), new THREE.MeshStandardMaterial({ color: 0xdcdcd4, roughness: 0.5, metalness: 0.3 }));
      trailer.position.set(0, 1.9, -2.6);
      trailer.castShadow = true;
      g.add(trailer);
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(K.W * 0.9, 0.5, K.L * 0.6), trimMat);
      skirt.position.set(0, 0.55, -2.6);
      g.add(skirt);
      for (const zz of [-5.6, -4.4, 2.4, 3.4]) { addW(-K.W / 2 + 0.2, 0.5, zz, 0.5, 0.35, false); addW(K.W / 2 - 0.2, 0.5, zz, 0.5, 0.35, false); }
    } else {
      const r = kind === 'suv' ? 0.42 : 0.36;
      const wx = K.W / 2 - 0.12, wz = K.L / 2 - 0.85;
      addW(-wx, r, wz, r, 0.26, true); addW(wx, r, wz, r, 0.26, true);
      addW(-wx, r, -wz, r, 0.26, false); addW(wx, r, -wz, r, 0.26, false);
    }
    for (const s of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.06), headMat);
      hl.position.set(s * K.W * 0.3, K.H * 0.42, K.L / 2 + 0.01);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.13, 0.06), tailMat);
      tl.position.set(s * K.W * 0.3, K.H * 0.45, -K.L / 2 - 0.01);
      g.add(hl, tl);
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.06), trimMat);
      mir.position.set(s * (K.W / 2 + 0.08), K.H * 0.62, K.L * 0.12);
      g.add(mir);
    }
    const bumpF = new THREE.Mesh(new THREE.BoxGeometry(K.W * 0.98, 0.22, 0.18), trimMat);
    bumpF.position.set(0, 0.32, K.L / 2 + 0.04);
    const bumpR = bumpF.clone(); bumpR.position.z = -K.L / 2 - 0.04;
    g.add(bumpF, bumpR);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  return { group: g, wheels, steerWheels, headMat, tailMat, rotor, tailRotor, bodyMat };
}

export class Vehicle {
  constructor(kind, x, z, heading = 0, colorHex = null) {
    this.kind = kind;
    this.K = KINDS[kind];
    this.color = colorHex ?? COLORS[(Math.random() * COLORS.length) | 0];
    const built = buildVehicleMesh(kind, this.color);
    this.mesh = built.group;
    this.wheels = built.wheels;
    this.steerWheels = built.steerWheels;
    this.headMat = built.headMat;
    this.tailMat = built.tailMat;
    this.rotor = built.rotor;
    this.tailRotor = built.tailRotor;
    this.bodyMat = built.bodyMat;
    this.pos = new THREE.Vector3(x, 0, z);
    this.heading = heading;
    this.speed = 0;
    this.vel = new THREE.Vector2(0, 0);
    this.steerAngle = 0;
    this.wheelSpin = 0;
    this.isPlayer = false;
    this.ai = null;
    this.lightsOn = false;
    this.damage = 0;
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = heading;
  }

  get forward() { return new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading)); }

  driveInput(dt, input, world) {
    const K = this.K;
    if (input.fwd) this.speed += K.accel * dt;
    if (input.back) this.speed -= (this.speed > 0.5 ? K.brake : K.accel * 0.55) * dt;
    if (!input.fwd && !input.back) this.speed -= Math.sign(this.speed) * Math.min(Math.abs(this.speed), (2.2 + Math.abs(this.speed) * 0.06) * dt);
    this.speed = THREE.MathUtils.clamp(this.speed, -K.maxSpeed * 0.35, K.maxSpeed);
    const steerTarget = (input.left ? 1 : 0) - (input.right ? 1 : 0);
    const maxSteer = K.steer / (1 + Math.abs(this.speed) * 0.045);
    this.steerAngle = THREE.MathUtils.lerp(this.steerAngle, steerTarget * maxSteer, Math.min(1, dt * 8));
    this.heading += this.steerAngle * this.speed * dt * 0.32;
    const grip = input.handbrake ? K.grip * 0.22 : K.grip;
    const fwd = this.forward;
    const targetVX = fwd.x * this.speed, targetVZ = fwd.z * this.speed;
    this.vel.x = THREE.MathUtils.lerp(this.vel.x, targetVX, Math.min(1, grip * dt));
    this.vel.y = THREE.MathUtils.lerp(this.vel.y, targetVZ, Math.min(1, grip * dt));
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.y * dt;
    this.collide(world);
  }

  collide(world) {
    const r = this.kind === 'truck' ? 3.4 : this.kind === 'boat' || this.kind === 'heli' ? 0 : 2.0;
    if (r === 0) return;
    for (const c of world.collidersAt(this.pos.x, this.pos.z)) {
      if (this.pos.x > c.x1 - r && this.pos.x < c.x2 + r && this.pos.z > c.z1 - r && this.pos.z < c.z2 + r) {
        const dl = this.pos.x - (c.x1 - r), dr = (c.x2 + r) - this.pos.x;
        const dt2 = this.pos.z - (c.z1 - r), db = (c.z2 + r) - this.pos.z;
        const m = Math.min(dl, dr, dt2, db);
        if (m === dl) this.pos.x = c.x1 - r;
        else if (m === dr) this.pos.x = c.x2 + r;
        else if (m === dt2) this.pos.z = c.z1 - r;
        else this.pos.z = c.z2 + r;
        if (Math.abs(this.speed) > 6) this.damage = Math.min(100, this.damage + Math.abs(this.speed) * 0.5);
        this.speed *= -0.25;
        this.vel.multiplyScalar(-0.25);
        return true;
      }
    }
    return false;
  }

  sync(dt, groundH, waterAt) {
    let y;
    if (this.kind === 'boat') {
      y = waterAt ? Math.sin(this.pos.x * 0.05 + performance.now() * 0.0012) * 0.18 : groundH;
      if (!waterAt) this.speed *= 0.85;
    } else if (this.kind === 'heli') {
      y = this.pos.y;
    } else {
      y = groundH;
    }
    this.pos.y = this.kind === 'heli' ? this.pos.y : y;
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = this.heading;
    const wheelR = this.wheels.length ? 0.36 : 1;
    this.wheelSpin += (this.speed / (wheelR || 0.36)) * dt;
    for (const w of this.wheels) w.rotation.x = this.wheelSpin;
    for (const sw of this.steerWheels) sw.rotation.y = this.steerAngle * 0.9;
    if (this.kind === 'truck') for (const w of this.wheels) w.rotation.x = this.wheelSpin;
    if (this.rotor) {
      this.rotor.rotation.y += dt * (this.lightsOn ? 30 : 0.5);
      this.tailRotor.rotation.x += dt * (this.lightsOn ? 40 : 0.5);
    }
  }

  setLights(on) {
    this.lightsOn = on;
    this.headMat.emissiveIntensity = on ? 2.2 : 0;
  }
}

export class Traffic {
  constructor(scene, world, count) {
    this.scene = scene; this.world = world;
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
    const v = new Vehicle(kind, x, z, heading);
    v.speed = 8 + Math.random() * 6;
    v.ai = { axis, dir, line, target: v.speed, turnCd: 0 };
    v.setLights(this.world.night > 0.4);
    this.scene.add(v.mesh);
    this.cars.push(v);
  }

  spawnParked(spawn) {
    const r = Math.random();
    const kind = r < 0.5 ? 'sedan' : r < 0.75 ? 'suv' : r < 0.92 ? 'sports' : 'super';
    const v = new Vehicle(kind, spawn.x, spawn.z, spawn.heading);
    this.scene.add(v.mesh);
    this.parked.push(v);
  }

  update(dt, playerPos, playerVeh, onCrash) {
    this.spawnTimer -= dt;
    const wantCars = this.maxCount;
    if (this.cars.length < wantCars && this.spawnTimer <= 0) {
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
      const spd = v.speed * ai.dir * (ai.axis === 'z' ? 1 : 1);
      if (ai.axis === 'z') v.pos.z += spd * dt;
      else v.pos.x += spd * dt;
      const line = ai.axis === 'z' ? ai.line : ai.line;
      if (ai.axis === 'z') {
        const laneX = ai.line + this.laneOffset('z', ai.dir);
        v.pos.x = THREE.MathUtils.lerp(v.pos.x, laneX, Math.min(1, dt * 2));
      } else {
        const laneZ = ai.line + this.laneOffset('x', ai.dir);
        v.pos.z = THREE.MathUtils.lerp(v.pos.z, laneZ, Math.min(1, dt * 2));
      }
      v.mesh.position.copy(v.pos);
      v.mesh.rotation.y = v.heading;
      for (const w of v.wheels) w.rotation.x += v.speed * dt * 2.8;
      v.headMat.emissiveIntensity = this.world.night > 0.4 ? 2.2 : 0;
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

function districtLegacy(x, z) {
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

