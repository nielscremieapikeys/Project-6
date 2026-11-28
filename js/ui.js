import * as THREE from 'three';
import { BLOCK, ROAD_DOMAIN, MARINA_SPOTS, groundHeight, districtAt } from './world.js';

const X_LINES = []; for (let k = -13; k <= 7; k++) X_LINES.push(k * BLOCK);
const Z_LINES = []; for (let m = -13; m <= 8; m++) Z_LINES.push(m * BLOCK);

const $ = id => document.getElementById(id);

export class UI {
  constructor(scene, game) {
    this.scene = scene;
    this.game = game;
    this.money = 500;
    this.notifications = [];
    this.mapCanvas = $('minimap');
    this.mapCtx = this.mapCanvas.getContext('2d');
    this.zoom = 1;
    this.prerenderMap();
    this.beam = this.makeBeam();
    scene.add(this.beam);
    this.beam.visible = false;
    this.pickups = [];
    this.lastZone = '';
    this.footstepT = 0;
  }

  makeBeam() {
    const g = new THREE.CylinderGeometry(2.6, 2.6, 70, 20, 1, true);
    const m = new THREE.MeshBasicMaterial({
      color: 0xffd479, transparent: true, opacity: 0.35,
      side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(g, m);
    return mesh;
  }

  prerenderMap() {
    const c = document.createElement('canvas');
    c.width = c.height = 1024;
    const x = c.getContext('2d');
    const W2M = 1024 / 7000;
    const toPx = v => (v + 3500) * W2M;
    x.fillStyle = '#20301c';
    x.fillRect(0, 0, 1024, 1024);
    x.fillStyle = '#2c3a28';
    x.fillRect(toPx(ROAD_DOMAIN.xMin), toPx(1200), (ROAD_DOMAIN.xMax - ROAD_DOMAIN.xMin) * W2M, (1800 - 1200) * W2M);
    x.fillStyle = '#2a3322';
    x.fillRect(0, toPx(1800), 1024, 1024 - toPx(1800));
    x.fillStyle = '#122a38';
    x.fillRect(toPx(2000), 0, 1024 - toPx(2000), 1024);
    x.fillStyle = '#122a38';
    x.beginPath(); x.arc(toPx(-400), toPx(2400), 360 * W2M, 0, 7); x.fill();
    x.fillStyle = '#c8b088';
    x.fillRect(toPx(1600), 0, 400 * W2M, 1024);
    x.fillStyle = '#33363a';
    x.fillRect(toPx(600), toPx(-2040), 800 * W2M, 80 * W2M);
    x.strokeStyle = '#4a4d52'; x.lineWidth = 5;
    for (const lx of X_LINES) {
      if (lx > ROAD_DOMAIN.xMax) continue;
      x.beginPath(); x.moveTo(toPx(lx), toPx(ROAD_DOMAIN.zMin)); x.lineTo(toPx(lx), toPx(ROAD_DOMAIN.zMax)); x.stroke();
    }
    for (const lz of Z_LINES) {
      if (lz > ROAD_DOMAIN.zMax) continue;
      x.beginPath(); x.moveTo(toPx(ROAD_DOMAIN.xMin), toPx(lz)); x.lineTo(toPx(ROAD_DOMAIN.xMax), toPx(lz)); x.stroke();
    }
    this.mapImage = c;
  }

  notify(text, ms = 3500) {
    const n = document.createElement('div');
    n.className = 'notification';
    n.textContent = text;
    $('notifications').appendChild(n);
    setTimeout(() => { n.style.opacity = '0'; n.style.transition = 'opacity .5s'; }, ms - 500);
    setTimeout(() => n.remove(), ms);
  }

  addMoney(v) {
    this.money += v;
    if (v > 0) this.game.audio.cash();
  }

  update(dt, game) {
    const env = game.env;
    const t = env.timeOfDay;
    const hh = String(Math.floor(t)).padStart(2, '0');
    const mm = String(Math.floor((t % 1) * 60)).padStart(2, '0');
    $('clock').textContent = `${hh}:${mm}`;
    $('money').textContent = `$ ${Math.round(this.money).toLocaleString('en-US')}`;
    $('weather-label').textContent = env.label;
    const zone = game.world.zoneName(game.player.pos.x, game.player.pos.z);
    if (zone !== this.lastZone) { this.lastZone = zone; $('zone-name').textContent = zone; }

    const veh = game.player.vehicle;
    const speedo = $('speedo');
    if (veh) {
      speedo.classList.remove('hidden');
      $('vehicle-name').textContent = veh.K.name;
      $('speed-value').textContent = Math.round(Math.abs(veh.speed) * 3.6);
    } else speedo.classList.add('hidden');

    const hint = $('interact-hint');
    const near = game.traffic.nearest(game.player.pos, 4.2);
    if (near && game.player.mode === 'foot') {
      hint.classList.remove('hidden');
      hint.textContent = `F — instappen: ${near.K.name}`;
    } else if (veh) {
      hint.classList.remove('hidden');
      hint.textContent = 'F — uitstappen';
    } else hint.classList.add('hidden');

    if (game.player.mode === 'foot' && game.player.moving && game.player.onGround !== false) {
      this.footstepT -= dt;
      if (this.footstepT <= 0) {
        this.game.audio.footstep(game.input.run);
        this.footstepT = game.input.run ? 0.3 : 0.5;
      }
    }

    this.drawMinimap(game);
    this.updateMissionMarker(game, dt);
    this.updatePickups(dt, game);
  }

  drawMinimap(game) {
    const ctx = this.mapCtx, S = 440;
    const p = game.player.pos;
    const range = 700 / this.zoom;
    const mPerPx = (range * 2) / S;
    const w2m = 1024 / 7000;
    ctx.save();
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2 - 2, 0, 7); ctx.clip();
    ctx.fillStyle = '#1d3a24';
    ctx.fillRect(0, 0, S, S);
    ctx.translate(S / 2, S / 2);
    ctx.rotate(game.player.camYaw + Math.PI);
    ctx.drawImage(this.mapImage, (p.x + 3500) * w2m - range * w2m, (p.z + 3500) * w2m - range * w2m, range * 2 * w2m, range * 2 * w2m, -range / mPerPx * (1), -range / mPerPx, (range * 2) / mPerPx, (range * 2) / mPerPx);
    ctx.restore();
    ctx.save();
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2 - 2, 0, 7); ctx.clip();
    const rot = game.player.camYaw + Math.PI;
    const project = (wx, wz) => {
      let dx = (wx - p.x) / mPerPx, dz = (wz - p.z) / mPerPx;
      const c = Math.cos(rot), s = Math.sin(rot);
      return [S / 2 + dx * c - dz * s, S / 2 + dx * s + dz * c];
    };
    if (this.mission) {
      const [mx, my] = project(this.mission.x, this.mission.z);
      ctx.fillStyle = '#ffd479';
      ctx.beginPath(); ctx.arc(mx, my, 7, 0, 7); ctx.fill();
    }
    for (const pk of this.pickups) {
      const [px2, py2] = project(pk.x, pk.z);
      ctx.fillStyle = '#4fd1ff';
      ctx.beginPath(); ctx.arc(px2, py2, 5, 0, 7); ctx.fill();
    }
    ctx.restore();
    ctx.save();
    ctx.translate(S / 2, S / 2);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.moveTo(0, -10); ctx.lineTo(7, 8); ctx.lineTo(0, 4); ctx.lineTo(-7, 8);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  makeMarker(x, z) {
    this.beam.position.set(x, groundHeight(x, z) + 35, z);
    this.beam.visible = true;
  }
  clearMarker() { this.beam.visible = false; }

  updateMissionMarker(game, dt) {
    const m = this.mission;
    if (!m) return;
    this.beam.material.opacity = 0.25 + Math.sin(performance.now() * 0.003) * 0.12;
    const d = Math.hypot(game.player.pos.x - m.x, game.player.pos.z - m.z);
    if (m.timer !== undefined && m.timerActive) {
      m.timer -= dt;
      $('mission-timer').classList.remove('hidden');
      $('mission-timer').textContent = `⏱ ${Math.max(0, Math.floor(m.timer / 60))}:${String(Math.floor(m.timer % 60)).padStart(2, '0')}`;
      if (m.timer <= 0) { this.failMission(game); return; }
    }
    if (d < 7) this.completeMission(game);
  }

  generateOffers(game) {
    this.offers = [];
    for (let i = 0; i < 3; i++) {
      const pt = game.world.randomRoadPoint();
      const dist = Math.hypot(pt.x - game.player.pos.x, pt.z - game.player.pos.z);
      this.offers.push({
        name: ['Bezorging', 'Koerierklus', 'Ophaalopdracht'][i % 3],
        desc: `Breng het pakket naar de markering (${Math.round(dist)} m).`,
        reward: Math.round(80 + dist * 0.35),
        x: pt.x, z: pt.z,
      });
    }
    this.renderPhone(game);
  }

  acceptOffer(i, game) {
    const o = this.offers[i];
    if (!o) return;
    this.mission = { ...o };
    this.makeMarker(o.x, o.z);
    $('mission-box').classList.remove('hidden');
    $('mission-title').textContent = o.name;
    $('mission-desc').textContent = o.desc;
    $('mission-timer').classList.add('hidden');
    this.game.phoneClose();
    this.notify(`Missie gestart: ${o.name}`);
  }

  completeMission(game) {
    const m = this.mission;
    this.addMoney(m.reward);
    this.notify(`✅ ${m.name} voltooid! +$${m.reward}`);
    this.mission = null;
    this.clearMarker();
    $('mission-box').classList.add('hidden');
    this.generateOffers(game);
  }

  failMission(game) {
    this.notify('❌ Tijd verlopen — missie mislukt.');
    this.mission = null;
    this.clearMarker();
    $('mission-box').classList.add('hidden');
    this.generateOffers(game);
  }

  spawnPickups(game) {
    this.clearPickups();
    const base = game.world.randomRoadPoint();
    for (let i = 0; i < 5; i++) {
      const x = base.x + (Math.random() - 0.5) * 300;
      const z = base.z + (Math.random() - 0.5) * 300;
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.6, 0.6),
        new THREE.MeshStandardMaterial({ color: 0x4fd1ff, emissive: 0x2288aa, emissiveIntensity: 1.2, metalness: 0.6, roughness: 0.3 })
      );
      m.position.set(x, groundHeight(x, z) + 1, z);
      this.scene.add(m);
      this.pickups.push({ mesh: m, x, z });
    }
    this.notify('📦 5 pakjes verstopt in de buurt — verzamel ze voor $250!');
  }

  updatePickups(dt, game) {
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const pk = this.pickups[i];
      pk.mesh.rotation.y += dt * 2;
      pk.mesh.position.y = groundHeight(pk.x, pk.z) + 1 + Math.sin(performance.now() * 0.003 + i) * 0.2;
      if (Math.hypot(game.player.pos.x - pk.x, game.player.pos.z - pk.z) < 2.5) {
        this.scene.remove(pk.mesh);
        this.pickups.splice(i, 1);
        this.addMoney(50);
        if (this.pickups.length === 0) this.notify('Alle pakjes gevonden!');
      }
    }
  }

  clearPickups() {
    for (const pk of this.pickups) this.scene.remove(pk.mesh);
    this.pickups.length = 0;
  }

  renderPhone(game) {
    const cont = $('phone-missions');
    cont.innerHTML = '';
    (this.offers || []).forEach((o, i) => {
      const b = document.createElement('button');
      b.className = 'btn';
      b.innerHTML = `${o.name} <small>${o.desc} — beloning $${o.reward}</small>`;
      b.onclick = () => { this.game.audio.click(); this.acceptOffer(i, game); };
      cont.appendChild(b);
    });
    const rb = $('phone-radio');
    if (!rb.dataset.built) {
      rb.dataset.built = '1';
      const stations = ['Radio Palma (Latin)', 'Volt FM (Synth)', 'Ciénaga Blues', '— Uit —'];
      stations.forEach((s, i) => {
        const b = document.createElement('button');
        b.className = 'btn';
        b.textContent = s;
        b.onclick = () => {
          this.game.audio.click();
          for (const c of rb.children) c.classList.remove('active');
          b.classList.add('active');
          if (i === 3) this.game.audio.stopMusic();
          else { this.game.audio.setStation(i); this.notify(`📻 ${s}`); }
        };
        rb.appendChild(b);
      });
    }
    const qs = $('quality-select');
    if (!qs.dataset.built) {
      qs.dataset.built = '1';
      qs.onchange = () => { game.setQuality(qs.value); };
    }
  }

  save(game, quiet = false) {
    const p = game.player;
    const data = {
      money: this.money,
      x: p.pos.x, y: p.pos.y, z: p.pos.z,
      time: game.env.timeOfDay,
      weather: game.env.weather,
    };
    localStorage.setItem('costa-verde-save', JSON.stringify(data));
    if (!quiet) this.notify('💾 Spel opgeslagen');
  }

  load(game) {
    const raw = localStorage.getItem('costa-verde-save');
    if (!raw) { this.notify('Geen opslag gevonden.'); return; }
    const d = JSON.parse(raw);
    this.money = d.money;
    game.player.pos.set(d.x, d.y, d.z);
    game.env.timeOfDay = d.time;
    game.env.setWeather(d.weather || 'clear');
    this.notify('📂 Spel geladen');
  }
}
