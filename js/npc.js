import * as THREE from 'three';
import { buildHumanoid, animateWalk, animateIdle } from './characters.js';
import { districtAt, groundHeight } from './world.js';

const DENSITY = { downtown: 1.0, midtown: 0.9, beach: 0.7, suburbs: 0.35, industrial: 0.2, park: 0.4, airport: 0.1, swamp: 0.02, ocean: 0 };

export class Pedestrians {
  constructor(scene, world) {
    this.scene = scene; this.world = world;
    this.peds = [];
    this.maxPeds = 24;
    this.spawnTimer = 0;
  }

  spawnSidewalkPos(px, pz) {
    for (let tries = 0; tries < 12; tries++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 100;
      const x = px + Math.cos(ang) * dist, z = pz + Math.sin(ang) * dist;
      const d = districtAt(x, z);
      if (!(d in DENSITY) || DENSITY[d] <= 0.05) continue;
      const lx = Math.round(x / 200) * 200, lz = Math.round(z / 200) * 200;
      const onVert = Math.abs(x - lx) < Math.abs(z - lz);
      let sx, sz;
      const side = Math.random() < 0.5 ? 1 : -1;
      if (onVert) { sx = lx + side * 14.8; sz = z; }
      else { sz = lz + side * 14.8; sx = x; }
      if (districtAt(sx, sz) === 'ocean' || districtAt(sx, sz) === 'swamp') continue;
      return { x: sx, z: sz, onVert, side };
    }
    return null;
  }

  spawn(px, pz) {
    const s = this.spawnSidewalkPos(px, pz);
    if (!s) return;
    const h = buildHumanoid(0.96 + Math.random() * 0.1);
    const ped = {
      h, mesh: h.group,
      pos: new THREE.Vector3(s.x, 0, s.z),
      dir: s.onVert ? (Math.random() < 0.5 ? 1 : -1) : 0,
      axisVert: s.onVert,
      speed: 1.2 + Math.random() * 0.9,
      state: 'walk',
      stateT: 0,
      animT: Math.random() * 10,
      yaw: 0,
      panicking: false,
    };
    if (!ped.axisVert) ped.dir = Math.random() < 0.5 ? 1 : -1;
    ped.laneCoord = ped.axisVert ? s.x : s.z;
    ped.mesh.position.copy(ped.pos);
    this.scene.add(ped.mesh);
    this.peds.push(ped);
  }

  update(dt, playerPos, playerVeh, night, quality) {
    this.spawnTimer -= dt;
    const densityMul = DENSITY[districtAt(playerPos.x, playerPos.z)] ?? 0.5;
    const nightMul = 1 - night * 0.6;
    const want = Math.round(Math.min(this.maxPeds, (4 + densityMul * 20) * nightMul * (quality === 'low' ? 0.5 : 1)));
    if (this.peds.length < want && this.spawnTimer <= 0) {
      this.spawn(playerPos.x, playerPos.z);
      this.spawnTimer = 0.3;
    }
    const carSpeed = playerVeh ? Math.abs(playerVeh.speed) : 0;

    for (let i = this.peds.length - 1; i >= 0; i--) {
      const p = this.peds[i];
      const dp = Math.hypot(p.pos.x - playerPos.x, p.pos.z - playerPos.z);
      if (dp > 190) {
        this.scene.remove(p.mesh);
        p.mesh.traverse(o => { if (o.geometry) o.geometry.dispose(); });
        this.peds.splice(i, 1);
        continue;
      }
      p.animT += dt;
      p.stateT -= dt;

      if (playerVeh && carSpeed > 6 && dp < 9) {
        p.panicking = true;
        p.state = 'flee';
        p.stateT = 2.2;
        const away = Math.atan2(p.pos.x - playerVeh.pos.x, p.pos.z - playerVeh.pos.z);
        p.fleeAngle = away;
      }
      if (dp < 1.6 && !playerVeh) {
        p.state = 'flee';
        p.stateT = 1.4;
        p.fleeAngle = Math.atan2(p.pos.x - playerPos.x, p.pos.z - playerPos.z);
      }

      let spd = p.speed;
      if (p.state === 'flee') {
        spd = p.speed * 3.2;
        p.yaw = p.fleeAngle;
        p.pos.x += Math.sin(p.fleeAngle) * spd * dt;
        p.pos.z += Math.cos(p.fleeAngle) * spd * dt;
        if (p.stateT <= 0) p.state = 'walk';
      } else if (p.state === 'idle') {
        spd = 0;
        if (p.stateT <= 0) p.state = 'walk';
      } else {
        if (p.axisVert) {
          p.pos.z += p.dir * spd * dt;
          p.yaw = p.dir > 0 ? 0 : Math.PI;
          p.pos.x = THREE.MathUtils.lerp(p.pos.x, p.laneCoord, Math.min(1, dt * 3));
          const lz = Math.round(p.pos.z / 200) * 200;
          if (Math.abs(p.pos.z - lz) < 1.2) {
            const r = Math.random();
            if (r < 0.3) {
              p.axisVert = false;
              p.dir = Math.random() < 0.5 ? 1 : -1;
              p.laneCoord = lz + (Math.random() < 0.5 ? 1 : -1) * 14.8;
            } else if (r < 0.45) { p.state = 'idle'; p.stateT = 2 + Math.random() * 4; }
          }
        } else {
          p.pos.x += p.dir * spd * dt;
          p.yaw = p.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
          p.pos.z = THREE.MathUtils.lerp(p.pos.z, p.laneCoord, Math.min(1, dt * 3));
          const lx = Math.round(p.pos.x / 200) * 200;
          if (Math.abs(p.pos.x - lx) < 1.2) {
            const r = Math.random();
            if (r < 0.3) {
              p.axisVert = true;
              p.dir = Math.random() < 0.5 ? 1 : -1;
              p.laneCoord = lx + (Math.random() < 0.5 ? 1 : -1) * 14.8;
            } else if (r < 0.45) { p.state = 'idle'; p.stateT = 2 + Math.random() * 4; }
          }
        }
      }
      p.pos.y = groundHeight(p.pos.x, p.pos.z);
      if (p.pos.y < -0.5) { p.pos.y = -0.5; }
      p.mesh.position.copy(p.pos);
      p.mesh.rotation.y = p.yaw;
      if (p.state === 'flee') animateWalk(p.h, p.animT, 1.5);
      else if (p.state === 'idle') animateIdle(p.h, p.animT);
      else animateWalk(p.h, p.animT, 0.8);
    }
  }

  clear() {
    for (const p of this.peds) this.scene.remove(p.mesh);
    this.peds.length = 0;
  }
}
