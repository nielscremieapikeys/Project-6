import * as THREE from 'three';
import { buildHumanoid, animateWalk, animateIdle, animateSwim, animateSit } from './characters.js';
import { groundHeight, isWater, SPAWN } from './world.js';

export class Player {
  constructor(scene, camera) {
    this.scene = scene; this.camera = camera;
    this.h = buildHumanoid(1);
    this.mesh = this.h.group;
    scene.add(this.mesh);
    this.pos = new THREE.Vector3(SPAWN.x, 0, SPAWN.z);
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.camYaw = 0; this.camPitch = -0.15;
    this.mode = 'foot';
    this.vehicle = null;
    this.onGround = true;
    this.swimming = false;
    this.animT = 0;
    this.speedNorm = 0;
    this.firstPerson = false;
    this.camDist = 4.6;
    this.money = 500;
    this.moving = false;
  }

  giveInput() { return this.input; }

  update(dt, input, world, traffic, fx) {
    this.input = input;
    if (this.mode === 'foot' || this.mode === 'swim') this.updateFoot(dt, input, world);
    else this.updateInVehicle(dt, input, world, traffic, fx);
    this.updateCamera(dt, world, input);
  }

  updateFoot(dt, input, world) {
    const run = input.run;
    const speed = this.swimming ? 3.2 : run ? 6.4 : 2.6;
    let mx = 0, mz = 0;
    if (input.fwd) mz += 1;
    if (input.back) mz -= 1;
    if (input.left) mx -= 1;
    if (input.right) mx += 1;
    const len = Math.hypot(mx, mz);
    this.moving = len > 0;
    if (len > 0) {
      mx /= len; mz /= len;
      const moveAngle = this.camYaw + Math.atan2(mx, mz);
      this.yaw = moveAngle;
      this.pos.x += Math.sin(moveAngle) * speed * dt;
      this.pos.z += Math.cos(moveAngle) * speed * dt;
      this.speedNorm = THREE.MathUtils.lerp(this.speedNorm, run ? 1.4 : 0.85, dt * 6);
    } else {
      this.speedNorm = THREE.MathUtils.lerp(this.speedNorm, 0, dt * 8);
    }

    const inWater = isWater(this.pos.x, this.pos.z);
    const gh = groundHeight(this.pos.x, this.pos.z);
    if (inWater && gh < -1.1) {
      if (!this.swimming) { this.swimming = true; this.mode = 'swim'; }
      this.pos.y = THREE.MathUtils.lerp(this.pos.y, 0.25, dt * 4);
      this.vel.set(0, 0, 0);
    } else {
      if (this.swimming) { this.swimming = false; this.mode = 'foot'; }
      this.vel.y -= 18 * dt;
      this.pos.y += this.vel.y * dt;
      if (this.pos.y <= gh) {
        this.pos.y = gh;
        this.vel.y = 0;
        this.onGround = true;
      } else this.onGround = false;
      if (input.jump && this.onGround) {
        this.vel.y = 7.2;
        this.onGround = false;
      }
    }

    const r = 0.4;
    for (const c of world.collidersAt(this.pos.x, this.pos.z)) {
      if (c.h < 1.2 || this.pos.y > c.h) continue;
      if (this.pos.x > c.x1 - r && this.pos.x < c.x2 + r && this.pos.z > c.z1 - r && this.pos.z < c.z2 + r) {
        const dl = this.pos.x - (c.x1 - r), dr = (c.x2 + r) - this.pos.x;
        const dn = this.pos.z - (c.z1 - r), df = (c.z2 + r) - this.pos.z;
        const m = Math.min(dl, dr, dn, df);
        if (m === dl) this.pos.x = c.x1 - r;
        else if (m === dr) this.pos.x = c.x2 + r;
        else if (m === dn) this.pos.z = c.z1 - r;
        else this.pos.z = c.z2 + r;
      }
    }

    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = this.yaw;
    this.animT += dt;
    if (this.swimming) animateSwim(this.h, this.animT);
    else if (this.moving) animateWalk(this.h, this.animT, Math.min(1.4, this.speedNorm));
    else animateIdle(this.h, this.animT);
    if (this.swimming) this.mesh.rotation.x = THREE.MathUtils.lerp(this.mesh.rotation.x, 1.2, dt * 5);
    else this.mesh.rotation.x = THREE.MathUtils.lerp(this.mesh.rotation.x, 0, dt * 8);
  }

  enterVehicle(v) {
    this.vehicle = v;
    v.isPlayer = true;
    if (v.doorOpenT !== undefined) v.doorOpenT = 1.4;
    this.mode = v.kind === 'boat' ? 'boat' : v.kind === 'heli' ? 'heli' : 'vehicle';
    this.mesh.visible = false;
    v.setLights(this.mode === 'heli' ? true : this.headlightsNeeded);
    if (v.ai) v.ai = null;
  }

  exitVehicle(world) {
    const v = this.vehicle;
    if (!v) return;
    v.isPlayer = false;
    if (v.doorOpenT !== undefined) v.doorOpenT = 1.4;
    if (v.kind !== 'heli' && v.kind !== 'boat') {
      if (Math.abs(v.speed) > 14) { v.speed *= 0.3; }
    }
    const side = new THREE.Vector3(Math.cos(v.heading), 0, -Math.sin(v.heading)).multiplyScalar(-2.2);
    this.pos.set(v.pos.x + side.x, Math.max(groundHeight(this.pos.x, this.pos.z), v.pos.y), v.pos.z + side.z);
    this.vel.set(0, 0, 0);
    this.vehicle = null;
    this.mode = 'foot';
    this.mesh.visible = true;
    if (isWater(this.pos.x, this.pos.z) && groundHeight(this.pos.x, this.pos.z) < -1.1) {
      this.swimming = true; this.mode = 'swim';
    }
  }

  updateInVehicle(dt, input, world, traffic, fx) {
    const v = this.vehicle;
    if (!v) { this.mode = 'foot'; return; }
    if (v.kind === 'heli') {
      const lift = input.jump ? 9 : (input.run ? -9 : 0);
      v.vy = v.vy === undefined ? 0 : v.vy;
      v.vy = THREE.MathUtils.lerp(v.vy, lift, dt * 2);
      v.pos.y = Math.max(groundHeight(v.pos.x, v.pos.z) + 1.4, v.pos.y + v.vy * dt);
      const acc = 14;
      if (input.fwd) { v.vel.x += Math.sin(v.heading) * acc * dt; v.vel.y += Math.cos(v.heading) * acc * dt; }
      if (input.back) { v.vel.x -= Math.sin(v.heading) * acc * 0.6 * dt; v.vel.y -= Math.cos(v.heading) * acc * 0.6 * dt; }
      if (input.left) v.heading += 1.2 * dt;
      if (input.right) v.heading -= 1.2 * dt;
      v.vel.multiplyScalar(1 - Math.min(1, dt * 0.7));
      const sp = Math.hypot(v.vel.x, v.vel.y);
      const maxS = 46;
      if (sp > maxS) { v.vel.x *= maxS / sp; v.vel.y *= maxS / sp; }
      v.pos.x += v.vel.x * dt; v.pos.z += v.vel.y * dt;
      v.speed = sp;
      v.mesh.rotation.x = THREE.MathUtils.lerp(v.mesh.rotation.x, input.fwd ? -0.18 : input.back ? 0.12 : 0, dt * 3);
      v.mesh.rotation.z = THREE.MathUtils.lerp(v.mesh.rotation.z, (input.left ? 0.15 : input.right ? -0.15 : 0), dt * 3);
      v.sync(dt, 0, false);
      return;
    }
    v.driveInput(dt, input, world);
    const gh = groundHeight(v.pos.x, v.pos.z);
    const water = v.kind === 'boat' ? isWater(v.pos.x, v.pos.z) : false;
    v.sync(dt, gh, water);
    this.pos.set(v.pos.x, v.pos.y + 0.4, v.pos.z);
    this.yaw = v.heading;
  }

  updateCamera(dt, world, input) {
    if (input.lookX !== undefined) {
      this.camYaw -= input.lookX * 0.0024;
      this.camPitch -= input.lookY * 0.0022;
      this.camPitch = THREE.MathUtils.clamp(this.camPitch, -1.25, 1.1);
    }
    const target = new THREE.Vector3();
    let dist;
    if (this.vehicle) {
      const v = this.vehicle;
      target.set(v.pos.x, v.pos.y + 1.6, v.pos.z);
      const back = v.kind === 'heli' ? 13 : v.kind === 'truck' ? 10.5 : 7.5;
      dist = back;
      if (!this.fpOverride && Math.abs(v.speed) > 1) {
        this.camYaw = this.camYaw + shortestAngle(this.camYaw, v.heading) * Math.min(1, dt * 2.2);
      }
    } else {
      target.set(this.pos.x, this.pos.y + 1.55, this.pos.z);
      dist = this.firstPerson ? 0.001 : 4.6;
    }
    if (this.firstPerson) {
      const eye = this.vehicle ? new THREE.Vector3(this.vehicle.pos.x, this.vehicle.pos.y + 1.5, this.vehicle.pos.z) : target;
      this.camera.position.copy(eye);
      this.camera.rotation.set(0, 0, 0);
      this.camera.rotateY(Math.PI - this.camYaw);
      this.camera.rotateX(this.camPitch);
      return;
    }
    const dir = new THREE.Vector3(
      Math.sin(this.camYaw) * Math.cos(this.camPitch),
      Math.sin(this.camPitch) + 0.12,
      Math.cos(this.camYaw) * Math.cos(this.camPitch)
    ).normalize();
    let d = dist;
    const steps = 6;
    for (let i = 1; i <= steps; i++) {
      const p = target.clone().addScaledVector(dir, -dist * i / steps);
      let blocked = false;
      for (const c of world.collidersAt(p.x, p.z)) {
        if (p.y < c.h && p.x > c.x1 && p.x < c.x2 && p.z > c.z1 && p.z < c.z2) { blocked = true; break; }
      }
      if (blocked) { d = Math.max(0.8, dist * (i - 1) / steps); break; }
    }
    const camPos = target.clone().addScaledVector(dir, -d);
    if (!this.vehicle) camPos.y = Math.max(camPos.y, groundHeight(camPos.x, camPos.z) + 0.4);
    this.camera.position.lerp(camPos, Math.min(1, dt * 12));
    this.camera.lookAt(target);
  }

  setHeadlights(needed) {
    this.headlightsNeeded = needed;
    if (this.vehicle) this.vehicle.setLights(this.mode === 'heli' ? true : needed);
  }
}

function shortestAngle(a, b) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
