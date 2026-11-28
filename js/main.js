import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';

import { buildTextures } from './textures.js';
import { World, SPAWN, MARINA_SPOTS, groundHeight } from './world.js';
import { Environment } from './weather.js';
import { Traffic, Vehicle, setVehicleTextures } from './vehicles.js';
import { Pedestrians } from './npc.js';
import { Player } from './player.js';
import { UI } from './ui.js';
import { AudioSys } from './audio.js';

const $ = id => document.getElementById(id);

const QUALITY = {
  low: { pixelRatio: 0.75, shadows: false, shadowSize: 1024, drawDist: 950, traffic: 8, peds: 10, bloom: false, ssao: false, smaa: false },
  medium: { pixelRatio: 1, shadows: true, shadowSize: 1024, drawDist: 1300, traffic: 13, peds: 16, bloom: true, ssao: false, smaa: false },
  high: { pixelRatio: 1, shadows: true, shadowSize: 2048, drawDist: 1750, traffic: 20, peds: 24, bloom: true, ssao: false, smaa: true },
  ultra: { pixelRatio: Math.min(window.devicePixelRatio, 2), shadows: true, shadowSize: 4096, drawDist: 2300, traffic: 28, peds: 30, bloom: true, ssao: false, smaa: true },
};

const game = {
  quality: 'high',
  started: false,
  paused: false,
  phoneOpen: false,
};

const canvas = $('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.6;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(66, window.innerWidth / window.innerHeight, 0.1, 6000);
camera.position.set(SPAWN.x + 6, 3, SPAWN.z + 8);

const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);
const ssaoPass = new SSAOPass(scene, camera, window.innerWidth, window.innerHeight);
ssaoPass.kernelRadius = 14;
ssaoPass.minDistance = 0.0018;
ssaoPass.maxDistance = 0.14;
ssaoPass.enabled = false;
composer.addPass(ssaoPass);
const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.26, 0.55, 0.92);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());
const vignette = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uStrength: { value: 0.32 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uStrength; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float d = distance(vUv, vec2(0.5));
      c.rgb *= 1.0 - smoothstep(0.42, 0.85, d) * uStrength;
      gl_FragColor = c;
    }`,
});
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uStrength: { value: 0.55 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uStrength; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, 1.06);
      c = pow(c, vec3(0.985));
      c += (smoothstep(0.55, 1.0, l) * 0.035 - smoothstep(0.4, 0.0, l) * 0.02) * uStrength;
      c.r *= 1.008; c.b *= 0.995;
      gl_FragColor = vec4(c, 1.0);
    }`,
});
composer.addPass(grade);
composer.addPass(vignette);
const godrays = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uSun: { value: new THREE.Vector2(0.5, 0.5) }, uStrength: { value: 0 }, uTint: { value: new THREE.Vector3(1.0, 0.85, 0.6) } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uStrength; uniform vec3 uTint; varying vec2 vUv;
    void main(){
      vec4 base = texture2D(tDiffuse, vUv);
      if (uStrength <= 0.001) { gl_FragColor = base; return; }
      vec2 dir = (uSun - vUv) / 26.0;
      vec2 uv = vUv; float illum = 1.0; vec3 acc = vec3(0.0);
      for (int i = 0; i < 24; i++) {
        uv += dir;
        vec3 s = texture2D(tDiffuse, clamp(uv, 0.0, 1.0)).rgb;
        acc += s * illum;
        illum *= 0.93;
      }
      acc /= 24.0;
      float d = distance(vUv, uSun);
      float falloff = exp(-d * 2.2);
      gl_FragColor = vec4(base.rgb + acc * uTint * uStrength * falloff * 2.4, base.a);
    }`,
});
composer.addPass(godrays);
const droplets = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uStrength: { value: 0 }, uAspect: { value: 1.8 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uStrength; uniform float uAspect; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main(){
      vec2 uv = vUv;
      if (uStrength > 0.001) {
        vec2 scale = vec2(26.0 * uAspect, 26.0);
        vec2 cell = uv * scale + vec2(0.0, uTime * 0.5);
        vec2 id = floor(cell); vec2 f = fract(cell) - 0.5;
        vec2 off = (vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5) * 0.6;
        float drop = smoothstep(0.14, 0.0, length(f - off)) * step(0.7, hash(id));
        uv += normalize(f + 1e-4) * drop * 0.014 * uStrength;
        float streak = hash(floor(vec2(uv.x * 80.0, uv.y * 6.0 - uTime * 1.6)));
        uv.y += smoothstep(0.982, 1.0, streak) * 0.007 * uStrength;
      }
      gl_FragColor = texture2D(tDiffuse, uv);
    }`,
});
composer.addPass(droplets);
const smaaPass = new SMAAPass(window.innerWidth, window.innerHeight);
smaaPass.enabled = false;
composer.addPass(smaaPass);

const T = buildTextures();
setVehicleTextures(T);
const world = new World(scene, T);
const env = new Environment(scene, renderer, world);
const traffic = new Traffic(scene, world, QUALITY.high.traffic, T);
const peds = new Pedestrians(scene, world);
const player = new Player(scene, camera);
const audio = new AudioSys();
const ui = new UI(scene, { audio });

Object.assign(game, { renderer, scene, camera, composer, world, env, traffic, peds, player, audio, ui, input: {} });
ui.game = game;

function applyQuality(name) {
  game.quality = name;
  const q = QUALITY[name];
  renderer.setPixelRatio(q.pixelRatio * dynRes);
  composer.setPixelRatio(q.pixelRatio * dynRes);
  renderer.shadowMap.enabled = q.shadows;
  env.sun.castShadow = q.shadows;
  if (q.shadows) {
    env.sun.shadow.mapSize.set(q.shadowSize, q.shadowSize);
    if (env.sun.shadow.map) { env.sun.shadow.map.dispose(); env.sun.shadow.map = null; }
  }
  env.drawDist = q.drawDist;
  traffic.maxCount = q.traffic;
  peds.maxPeds = q.peds;
  bloomPass.enabled = q.bloom;
  ssaoPass.enabled = q.ssao;
  renderPass.enabled = !q.ssao;
  smaaPass.enabled = q.smaa;
  $('quality-select').value = name;
}
game.setQuality = applyQuality;

let dynRes = 1;
function adjustDynRes(fps) {
  const base = QUALITY[game.quality].pixelRatio;
  let changed = false;
  if (fps < 26 && dynRes > 0.72) { dynRes = Math.max(0.72, dynRes - 0.08); changed = true; }
  else if (fps > 55 && dynRes < 1) { dynRes = Math.min(1, dynRes + 0.08); changed = true; }
  if (changed) {
    renderer.setPixelRatio(base * dynRes);
    composer.setPixelRatio(base * dynRes);
  }
}

const keys = {};
let lookX = 0, lookY = 0;
window.addEventListener('keydown', e => {
  if (e.code === 'Tab') { e.preventDefault(); togglePhone(); return; }
  keys[e.code] = true;
  if (e.code === 'KeyF') interact();
  if (e.code === 'KeyV') { player.firstPerson = !player.firstPerson; $('crosshair').style.display = player.firstPerson ? 'block' : 'none'; }
  if (e.code === 'KeyM') ui.zoom = ui.zoom === 1 ? 2 : 1;
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
window.addEventListener('mousemove', e => {
  if (document.pointerLockElement === canvas) { lookX += e.movementX; lookY += e.movementY; }
});
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

function collectInput() {
  const veh = player.vehicle;
  return {
    fwd: keys['KeyW'] || keys['ArrowUp'],
    back: keys['KeyS'] || keys['ArrowDown'],
    left: keys['KeyA'] || keys['ArrowLeft'],
    right: keys['KeyD'] || keys['ArrowRight'],
    jump: keys['Space'],
    run: keys['ShiftLeft'] || keys['ShiftRight'],
    handbrake: keys['Space'] && !!veh,
    lookX, lookY,
  };
}

function interact() {
  if (!game.started || game.paused) return;
  if (player.mode === 'foot') {
    const v = traffic.nearest(player.pos, 4.4);
    if (v) {
      player.enterVehicle(v);
      audio.click();
      if (v.kind === 'boat') ui.notify('⛵ Marathon – met WASD varen');
      if (v.kind === 'heli') ui.notify('🚁 Spatie = stijgen, Shift = dalen');
    }
  } else {
    player.exitVehicle(world);
    audio.click();
  }
}

function togglePhone() {
  if (!game.started) return;
  game.phoneOpen = !game.phoneOpen;
  $('phone').classList.toggle('hidden', !game.phoneOpen);
  if (game.phoneOpen) {
    document.exitPointerLock();
    ui.renderPhone(game);
  } else if (!game.paused) {
    const p = canvas.requestPointerLock();
    if (p && p.catch) p.catch(() => {});
  }
}
game.phoneClose = () => { if (game.phoneOpen) togglePhone(); };

$('btn-save').onclick = () => { audio.click(); ui.save(game); };
$('btn-load').onclick = () => { audio.click(); ui.load(game); };
$('btn-respawn').onclick = () => {
  audio.click();
  if (player.vehicle) player.exitVehicle(world);
  player.pos.set(SPAWN.x, 0, SPAWN.z);
  game.phoneClose();
};

document.addEventListener('pointerlockchange', () => {
  if (!document.pointerLockElement && game.started && !game.phoneOpen) {
    game.paused = true;
    $('start-screen').classList.remove('hidden');
    $('start-screen').querySelector('.press').textContent = 'GEPAUZEERD — KLIK OM VERDER TE GAAN';
  }
});

let crashFlash = 0;
traffic.playerVehicles = [];

const headLights = [];
for (const s of [-1, 1]) {
  const sl = new THREE.SpotLight(0xfff0d4, 0, 55, 0.5, 0.5, 1.3);
  sl.visible = false;
  scene.add(sl, sl.target);
  headLights.push(sl);
}

canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  showFatal({ message: 'WebGL-context verloren \u2014 herlaad de pagina (F5)' });
});

const coneGeo = new THREE.CylinderGeometry(0.14, 1.7, 6.4, 14, 1, true);
coneGeo.translate(0, -3.2, 0);
const coneMat = new THREE.MeshBasicMaterial({ color: 0xfff0d4, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
const beamCones = [-1, 1].map(() => {
  const m = new THREE.Mesh(coneGeo, coneMat);
  m.visible = false;
  scene.add(m);
  return m;
});

function updateHeadLights() {
  const v = player.vehicle;
  const show = !!v && v.lightsOn && v.kind !== 'boat' && v.kind !== 'heli';
  const f = v ? v.forward : null;
  for (let i = 0; i < 2; i++) {
    const sl = headLights[i];
    sl.visible = show;
    if (!show) continue;
    const s = i === 0 ? -1 : 1;
    const sideX = f.z * s, sideZ = -f.x * s;
    sl.position.set(
      v.pos.x + f.x * v.K.L * 0.46 + sideX * v.K.W * 0.3,
      v.pos.y + 0.72,
      v.pos.z + f.z * v.K.L * 0.46 + sideZ * v.K.W * 0.3);
    sl.target.position.set(v.pos.x + f.x * 26, v.pos.y + 0.15, v.pos.z + f.z * 26);
    sl.intensity = 260;
  }
  const nightF = Math.max(0, env.night || 0);
  const down = new THREE.Vector3(0, -1, 0);
  for (let i = 0; i < 2; i++) {
    const cone = beamCones[i];
    cone.visible = show && nightF > 0.05;
    if (!cone.visible) continue;
    const s = i === 0 ? -1 : 1;
    const sideX = f.z * s, sideZ = -f.x * s;
    cone.position.set(
      v.pos.x + f.x * v.K.L * 0.46 + sideX * v.K.W * 0.3,
      v.pos.y + 0.72,
      v.pos.z + f.z * v.K.L * 0.46 + sideZ * v.K.W * 0.3);
    const dir = new THREE.Vector3(f.x, -0.16, f.z).normalize();
    cone.quaternion.setFromUnitVectors(down, dir);
  }
  coneMat.opacity = show ? nightF * 0.12 : 0;
}

function spawnSpecialVehicles() {
  for (const s of MARINA_SPOTS) {
    const boat = new Vehicle('boat', s.x, s.z, Math.PI / 2);
    traffic.parked.push(boat);
    scene.add(boat.mesh);
  }
  const heli1 = new Vehicle('heli', 208, 30, 0.5);
  heli1.pos.y = groundHeight(208, 30) + 0.05;
  const heli2 = new Vehicle('heli', 700, -1850, 1.2);
  heli2.pos.y = groundHeight(700, -1850) + 0.05;
  traffic.parked.push(heli1, heli2);
  scene.add(heli1.mesh, heli2.mesh);
  const padMat = new THREE.MeshStandardMaterial({ color: 0x2e3238, roughness: 0.9 });
  for (const [px, pz] of [[208, 30], [700, -1850]]) {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 0.12, 24), padMat);
    pad.position.set(px, groundHeight(px, pz) + 0.06, pz);
    scene.add(pad);
  }
}

let elapsed = 0;
const clock = new THREE.Clock();
let footAcc = 0, saveAcc = 0, eventAcc = 20, fpsAcc = 0, fpsFrames = 0;
let lowFpsWarned = false, lowFpsStreak = 0;

let fatalShown = false;
function showFatal(e) {
  console.error(e);
  if (fatalShown) return;
  fatalShown = true;
  const msg = 'FOUT: ' + (e && e.message ? e.message : e);
  const el = $('fps-counter');
  if (el) { el.textContent = msg; el.style.color = '#ff7b6b'; }
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  try {
    frame(dt);
  } catch (e) { showFatal(e); }
}

function frame(dt) {
  elapsed += dt;
  fpsAcc += dt; fpsFrames++;
  if (fpsAcc > 0.5) {
    const fps = Math.round(fpsFrames / fpsAcc);
    const col = fps >= 50 ? '#9fe8a0' : fps >= 28 ? '#ffd479' : '#ff7b6b';
    $('fps-counter').innerHTML = `<b style="color:${col}">${fps}</b> fps · ${Math.round(dynRes * 100)}% res · chunks ${world.chunks.size}`;
    if (game.started && !game.paused) adjustDynRes(fps);
    if (game.started && !game.paused && !lowFpsWarned && fps < 25) {
      lowFpsStreak++;
      if (lowFpsStreak >= 4) {
        lowFpsWarned = true;
        ui.notify('⚠️ Lage FPS — open je telefoon (Tab) en zet Grafiek op Gemiddeld of Laag');
      }
    } else if (fps >= 25) lowFpsStreak = 0;
    fpsAcc = 0; fpsFrames = 0;
  }

  if (game.started && !game.paused) {
    const input = collectInput();
    lookX = 0; lookY = 0;
    game.input = input;

    const info = env.update(dt, player.pos, camera.position, elapsed, () => audio.thunder());
    world.update(dt, player.pos, camera, env.drawDist || 1750);

    player.update(dt, input, world, traffic, null);
    traffic.update(dt, player.pos, player.vehicle, (strength) => {
      crashFlash = 1;
      audio.thud(strength);
      if (player.vehicle) player.vehicle.damage = Math.min(100, player.vehicle.damage + strength * 0.3);
    });
    peds.update(dt, player.pos, player.vehicle, info.night, game.quality);

    if (env.headlightsNeeded() !== player.headlightsNeeded) player.setHeadlights(env.headlightsNeeded());
    updateHeadLights();

    if (world.water && env.sunDirVec) {
      world.water.material.uniforms.sunDirection.value.copy(env.sunDirVec);
      world.water.material.uniforms.sunColor.value.copy(env.sun.color);
    }
    const sunWorld = env.sunDirVec ? env.sunDirVec.clone().multiplyScalar(900).add(player.pos) : null;
    if (sunWorld) {
      const sp = sunWorld.project(camera);
      godrays.uniforms.uSun.value.set(sp.x * 0.5 + 0.5, sp.y * 0.5 + 0.5);
      const behind = sp.z > 1;
      const onScreen = sp.x > -0.7 && sp.x < 1.7 && sp.y > -0.7 && sp.y < 1.7;
      godrays.uniforms.uStrength.value = (!behind && onScreen) ? (env.godrayStrength || 0) : 0;
    } else godrays.uniforms.uStrength.value = 0;
    if (player.vehicle && typeof player.vehicle.setWet === 'function') player.vehicle.setWet(world.wet);
    droplets.uniforms.uTime.value = elapsed;
    droplets.uniforms.uStrength.value = Math.min(1, (info.rainRate || 0) * 1.3) * 0.8;
    droplets.uniforms.uAspect.value = camera.aspect;

    const veh = player.vehicle;
    audio.engine(veh ? Math.abs(veh.speed) : 0, veh ? veh.kind : null, dt);
    audio.ambience(info.rainRate, Math.abs(veh ? veh.speed : 0));
    audio.updateMusic(dt);

    crashFlash = Math.max(0, crashFlash - dt * 2.2);
    $('damage-vignette').style.opacity = crashFlash * 0.85;

    saveAcc += dt;
    if (saveAcc > 60) { saveAcc = 0; ui.save(game, true); }

    eventAcc -= dt;
    if (eventAcc <= 0) {
      eventAcc = 50 + Math.random() * 70;
      const r = Math.random();
      if (r < 0.4 && ui.pickups.length === 0) ui.spawnPickups(game);
      else if (r < 0.7) ui.notify('📰 Palma Nieuws: ' + ['toerismeseizoen op hisnivo', 'nieuwe supercars gespot aan de Costa', 'weersdienst voorspelt wisselvallig weer', 'haven meldt recordcontaineraanvoer'][(Math.random() * 4) | 0]);
      else {
        const rare = new Vehicle('super', player.pos.x + 30, player.pos.z + 10, Math.random() * 6);
        traffic.parked.push(rare);
        scene.add(rare.mesh);
        ui.notify('✨ Een zeldzame Aurelion S1 is vlakbij geparkeerd!');
      }
    }

    ui.update(dt, game);
  } else {
    env.update(dt * 0.2, player.pos, camera.position, elapsed, null);
    world.update(dt, player.pos, camera, 1200);
  }

  composer.render();
  if (QUALITY[game.quality].shadows) renderer.shadowMap.needsUpdate = true;
}

function pregenChunks(done) {
  const list = [];
  const cx = Math.floor(SPAWN.x / 400), cz = Math.floor(SPAWN.z / 400);
  for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) list.push([cx + dx, cz + dz]);
  let i = 0;
  const fill = $('loading-fill'), ltext = $('loading-text');
  function step() {
    const t0 = performance.now();
    while (i < list.length && performance.now() - t0 < 24) {
      const [px, pz] = list[i++];
      if (!world.chunks.has(world.key(px, pz))) world.chunks.set(world.key(px, pz), world.buildChunk(px, pz));
    }
    fill.style.width = `${Math.round(i / list.length * 100)}%`;
    ltext.textContent = `Stad genereren… ${i}/${list.length} districten`;
    if (i < list.length) requestAnimationFrame(step);
    else done();
  }
  step();
}

$('start-screen').addEventListener('click', () => {
  if (!game.started) {
    audio.init();
    pregenChunks(() => {
      spawnSpecialVehicles();
      ui.generateOffers(game);
      game.started = true;
      $('start-screen').classList.add('hidden');
      $('hud').classList.remove('hidden');
      const pl = canvas.requestPointerLock();
      if (pl && pl.catch) pl.catch(() => {});
      ui.notify('Welkom in Palma City! Druk op TAB voor je telefoon en missies.');
    });
  } else {
    game.paused = false;
    $('start-screen').classList.add('hidden');
    const pl = canvas.requestPointerLock();
    if (pl && pl.catch) pl.catch(() => {});
  }
});

applyQuality('high');
camera.position.set(SPAWN.x + 4, 2.4, SPAWN.z + 7);
camera.lookAt(SPAWN.x, 1.5, SPAWN.z);
animate();
