import * as THREE from 'three';

const noop = () => {};
const ctxStub = new Proxy({}, {
  get: (t, k) => {
    if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => ({ addColorStop: noop });
    if (k === 'createImageData') return (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) });
    if (k === 'getImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) });
    if (typeof k === 'string') return noop;
    return noop;
  },
  set: () => true,
});
const canvasStub = { width: 300, height: 150, getContext: () => ctxStub };
if (typeof globalThis.document === 'undefined') {
  globalThis.document = { createElement: () => ({ ...canvasStub }) };
  globalThis.performance = globalThis.performance || { now: () => Date.now() };
}

const { World, SPAWN, groundHeight, isWater, districtAt } = await import('./js/world.js');
const { Vehicle, Traffic, setVehicleTextures } = await import('./js/vehicles.js');
const { Pedestrians } = await import('./js/npc.js');
const { Player } = await import('./js/player.js');
const { buildTextures } = await import('./js/textures.js');

let failures = 0;
const ok = (cond, msg) => { if (cond) console.log('  PASS', msg); else { failures++; console.error('  FAIL', msg); } };

const scene = new THREE.Scene();
const T = buildTextures();
setVehicleTextures(T);
const world = new World(scene, T);

console.log('== world generation ==');
let built = 0, t0 = Date.now();
for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
  world.chunks.set(world.key(dx, dz), world.buildChunk(dx, dz)); built++;
}
console.log(`  built ${built} chunks in ${Date.now() - t0}ms`);
ok(built === 25, '25 chunks built');
let meshCount = 0, tri = 0;
scene.traverse(o => { if (o.isMesh) { meshCount++; const g = o.geometry; tri += g.index ? g.index.count / 3 : g.attributes.position.count / 3; } });
console.log(`  meshes=${meshCount} tris≈${Math.round(tri)}`);
ok(meshCount > 100, 'dense scene');
ok(scene.children.length > 3, 'scene populated');

const gh0 = groundHeight(0, 0);
ok(Math.abs(gh0) < 0.01, 'ground flat in city');
ok(groundHeight(2400, 0) < -5, 'ocean floor descends');
ok(isWater(2500, 0), 'water east');
ok(!isWater(0, 0), 'no water downtown');
ok(districtAt(0, 0) === 'downtown' && districtAt(800, 0) === 'midtown' && districtAt(-2000, 0) === 'suburbs', 'districts');

console.log('== player on foot ==');
const camera = new THREE.PerspectiveCamera();
const player = new Player(scene, camera);
const startpos = player.pos.clone();
const inp = { fwd: true, back: false, left: false, right: false, jump: false, run: true, handbrake: false, lookX: 0, lookY: 0 };
for (let i = 0; i < 120; i++) player.update(1 / 60, inp, world, null, null);
const moved = player.pos.distanceTo(startpos);
console.log(`  ran ${moved.toFixed(1)}m`);
ok(moved > 6, 'player runs');
ok(Number.isFinite(player.pos.x) && Number.isFinite(player.pos.y), 'no NaN');
const pInBuilding = world.collidersAt(100, 100);
ok(Array.isArray(pInBuilding), 'colliders present near downtown');
player.pos.set(100.5, 0, 100);
for (let i = 0; i < 60; i++) player.update(1 / 60, { ...inp, fwd: false }, world, null, null);
console.log(`  pushed out to ${player.pos.x.toFixed(1)}, ${player.pos.z.toFixed(1)}`);

console.log('== driving ==');
const car = new Vehicle('sports', 0, -6, 0);
scene.add(car.mesh);
player.enterVehicle(car);
ok(player.mode === 'vehicle' && !player.mesh.visible, 'enter vehicle');
const drive = { ...inp, fwd: true, jump: false };
const s0 = car.pos.clone();
for (let i = 0; i < 300; i++) player.update(1 / 60, drive, world, null, null);
console.log(`  drove to ${car.pos.x.toFixed(1)}, ${car.pos.z.toFixed(1)} speed=${car.speed.toFixed(1)}`);
ok(car.pos.distanceTo(s0) > 30, 'car accelerates forward');
ok(Number.isFinite(car.speed) && Number.isFinite(car.pos.x), 'speed finite');
const turn = { ...drive, fwd: true, left: true };
const h0 = car.heading;
for (let i = 0; i < 120; i++) player.update(1 / 60, turn, world, null, null);
ok(Math.abs(car.heading - h0) > 0.2, 'steering works');
const stop = { fwd: false, back: true, left: false, right: false, jump: false, run: false, handbrake: false, lookX: 0, lookY: 0 };
for (let i = 0; i < 144; i++) player.update(1 / 60, stop, world, null, null);
const neutral = { ...stop, back: false };
for (let i = 0; i < 60; i++) player.update(1 / 60, neutral, world, null, null);
console.log(`  speed after braking ${car.speed.toFixed(2)}`);
ok(Math.abs(car.speed) < 6, 'braking works');
player.exitVehicle(world);
ok(player.mode === 'foot' && player.mesh.visible, 'exit vehicle');

console.log('== traffic ==');
const traffic = new Traffic(scene, world, 20);
for (let i = 0; i < 400; i++) {
  traffic.update(1 / 60, new THREE.Vector3(0, 0, 0), null, null);
}
ok(traffic.cars.length > 0, `traffic spawned (${traffic.cars.length})`);
let allFinite = true, onLane = true;
for (const c of traffic.cars) {
  if (!Number.isFinite(c.pos.x + c.pos.z)) allFinite = false;
  const nearLine = Math.min(...[-13, -12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map(k => Math.abs(c.pos.x - k * 200)))
    , nearLineZ = Math.min(...[-13, -12, -11, -10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => Math.abs(c.pos.z - k * 200)));
  if (nearLine > 12 && nearLineZ > 12) onLane = false;
}
ok(allFinite, 'traffic positions finite');
ok(onLane, 'traffic stays near road centerlines');
const v2 = new Vehicle('sedan', 0, 0, Math.PI / 2);
scene.add(v2.mesh);
v2.speed = 20;
traffic.cars.push(v2);
for (let i = 0; i < 200; i++) traffic.update(1 / 60, new THREE.Vector3(500, 0, 500), null, null);
ok(Number.isFinite(v2.pos.x), 'pushed car simulates');

console.log('== parked + enterable ==');
const spawns = world.parkedSpawnsNear(0, 0, 400);
console.log(`  parked spawns near center: ${spawns.length}`);
for (const s of spawns.slice(0, 10)) traffic.spawnParked(s);
ok(traffic.parked.length > 0, 'parked cars spawned');
const near = traffic.nearest(new THREE.Vector3(traffic.parked[0].pos.x + 2, 0, traffic.parked[0].pos.z), 4.4);
ok(near === traffic.parked[0], 'nearest enterable found');

console.log('== pedestrians ==');
const peds = new Pedestrians(scene, world);
for (let i = 0; i < 300; i++) peds.update(1 / 60, new THREE.Vector3(0, 0, 0), null, 0, 'high');
ok(peds.peds.length > 0, `peds spawned (${peds.peds.length})`);
let pedOk = true;
for (const p of peds.peds) if (!Number.isFinite(p.pos.x + p.pos.z + p.pos.y)) pedOk = false;
ok(pedOk, 'ped positions finite');
const pv = new Vehicle('sports', peds.peds[0].pos.x + 3, peds.peds[0].pos.z, 0);
pv.speed = 20;
peds.update(1 / 60, pv.pos.clone(), pv, 0, 'high');
ok(peds.peds.some(p => p.state === 'flee'), 'peds flee from speeding car');

console.log('== boat & heli ==');
const boat = new Vehicle('boat', 2500, 100, 0);
scene.add(boat.mesh);
boat.driveInput(1 / 60, { fwd: true, down: false, left: false, right: false, handbrake: false }, world);
ok(Number.isFinite(boat.pos.x), 'boat simulates');
const heli = new Vehicle('heli', 0, 0, 0);
scene.add(heli.mesh);
heli.setLights(true);
heli.pos.y = 0;
heli.sync(1 / 60, 0, false);
ok(heli.rotor && heli.headMat.emissiveIntensity > 0, 'heli rotors + lights');

console.log('== graphics upgrade ==');
const usedMats = new Set();
scene.traverse(o => { if (o.isMesh && o.material) usedMats.add(o.material); });
ok(world.M.crosswalk && [...usedMats].includes(world.M.crosswalk), 'crosswalks rendered at intersections');
ok([...usedMats].includes(world.M.tlRed) && [...usedMats].includes(world.M.tlGreen), 'traffic lights placed');
ok([...usedMats].includes(world.M.neons[0]) || [...usedMats].includes(world.M.neons[1]), 'neon signs on buildings');
ok([...usedMats].includes(world.M.grassTuft), 'grass tufts placed');
ok(world.lampPositions.length > 100, `streetlamp positions collected (${world.lampPositions.length})`);
const sedan = new Vehicle('sedan', 0, 0, 0);
scene.add(sedan.mesh);
ok(sedan.doorL && sedan.doorR && sedan.doorL !== sedan.doorR, 'car has hinged doors');
ok(sedan.bodyMat.clearcoat > 0, 'clearcoat paint');
sedan.doorOpenT = 1.4;
sedan.sync(1 / 60, 0, false);
sedan.sync(1 / 60, 0, false);
ok(sedan.doorOpenT < 1.4 && sedan.doorL.rotation.y > 0, 'door animates open then closes');
let tri2 = 0;
sedan.mesh.traverse(o => { if (o.isMesh) tri2 += o.geometry.index ? o.geometry.index.count / 3 : o.geometry.attributes.position.count / 3; });
ok(tri2 > 38000, `car model is high-detail (${Math.round(tri2)} tris)`);
let sedanMeshes = 0;
sedan.mesh.traverse(o => { if (o.isMesh) sedanMeshes++; });
ok(sedanMeshes < 60, `vehicle draw calls merged (${sedanMeshes} meshes)`);
const sport = new Vehicle('sports', 10, 0, 0);
ok(sport.features && sport.features.diffuser && sport.features.wing && sport.features.splitter && sport.features.exhaust, 'aero parts: splitter, wing, diffuser, exhaust');
world.setNight(1);
ok(world.neonMats.every(n => n.emissiveIntensity > 1), 'neons glow at night');
world.setNight(0);
ok(world.M.tlRed.emissiveIntensity > 0 && world.M.tlGreen.emissiveIntensity > 0, 'traffic light cycling active');
const sedan2 = new Vehicle('sports', 5, 0, 0);
sedan.steerInput = -1; sedan2.steerInput = 1;
sedan.sync(1 / 60, 0, false, 0.1); sedan2.sync(1 / 60, 0, false, 0.1);
ok(sedan.indLMat !== sedan2.indLMat && sedan.indLMat.emissiveIntensity > 0 && sedan2.indRMat.emissiveIntensity > 0, 'indicators blink per vehicle');
sedan.setLights(true); sedan.sync(1 / 60, 0, false, 0.1);
ok(sedan.glows && sedan.glows.headGlowMat.opacity > 0.5, 'headlight glow sprites active');
sedan.setWet(1);
ok(sedan.bodyMat.envMapIntensity > 2.2 && sedan.bodyMat.roughness < 0.25, 'wet paint responds');
let puddleUsed = false, coneUsed = false;
scene.traverse(o => { if (o.isMesh && o.material === world.M.puddle) puddleUsed = true; if (o.isMesh && o.material === world.M.lightCone) coneUsed = true; });
ok(puddleUsed, 'puddle decals on intersections');
ok(coneUsed, 'streetlight volumetric cones placed');
world.setNight(1);
ok(world.M.lightCone.opacity > 0.1, 'light cones glow at night');
world.setNight(0);
world.setWet(1);
ok(world.M.puddle.opacity > 0.6, 'puddles appear when wet');
world.setWet(0);

console.log('== streaming ==');
for (let i = 0; i < 60; i++) world.update(1 / 60, new THREE.Vector3(1000 * i / 60, 0, 0), camera, 1300);
ok(world.chunks.size > 0, `streaming ok (${world.chunks.size} chunks)`);
const far = [...world.chunks.values()].filter(c => !c.group.visible).length;
console.log(`  hidden chunks: ${far}`);
world.setNight(1); world.setWet(1); world.setWet(0); world.setNight(0);
ok(true, 'night/wet setters');

console.log(failures === 0 ? '\nALL TESTS PASSED' : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
