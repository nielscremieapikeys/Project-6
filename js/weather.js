import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

const WEATHERS = ['clear', 'cloudy', 'overcast', 'rain', 'storm'];
const WPARAMS = {
  clear: { cloud: 0.18, rain: 0, fog: 0.000075, sunDim: 1.0 },
  cloudy: { cloud: 0.55, rain: 0, fog: 0.00013, sunDim: 0.8 },
  overcast: { cloud: 0.85, rain: 0, fog: 0.0002, sunDim: 0.55 },
  rain: { cloud: 0.95, rain: 0.7, fog: 0.00034, sunDim: 0.38 },
  storm: { cloud: 1.0, rain: 1.0, fog: 0.00048, sunDim: 0.25 },
};
const WLABELS = { clear: 'Zonnig', cloudy: 'Bewolkt', overcast: 'Betrokken', rain: 'Regen', storm: 'Onweer' };

export class Environment {
  constructor(scene, renderer, world) {
    this.scene = scene; this.renderer = renderer; this.world = world;
    this.timeOfDay = 8.0;
    this.label = WLABELS.clear;
    this.timeScale = 1 / 60;
    this.weather = 'clear';
    this.weatherT = 3;
    this.cur = { cloud: 0.18, rain: 0, fog: 0.000075, sunDim: 1 };
    this.target = { ...this.cur };
    this.lightning = 0;
    this.thunderCb = null;

    this.sky = new Sky();
    this.sky.scale.setScalar(9000);
    scene.add(this.sky);
    const u = this.sky.material.uniforms;
    u.turbidity.value = 5;
    u.rayleigh.value = 1.4;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.85;

    this.envScene = new THREE.Scene();
    this.envSky = new Sky();
    this.envSky.scale.setScalar(80);
    this.envScene.add(this.envSky);
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envRT = null;
    this.lastEnvElev = -99;

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.near = 10;
    this.sun.shadow.camera.far = 700;
    const sc = this.sun.shadow.camera;
    sc.left = -140; sc.right = 140; sc.top = 140; sc.bottom = -140;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    scene.add(this.sun, this.sun.target);

    this.moon = new THREE.DirectionalLight(0x8899cc, 0);
    scene.add(this.moon, this.moon.target);

    this.hemi = new THREE.HemisphereLight(0xbcd8ff, 0x3a3428, 0.5);
    scene.add(this.hemi);

    this.stars = this.makeStars();
    scene.add(this.stars);
    this.clouds = this.makeClouds();
    scene.add(...this.clouds);
    this.rain = this.makeRain();
    scene.add(this.rain);

    this.streetLights = [];
    for (let i = 0; i < 10; i++) {
      const pl = new THREE.PointLight(0xffc27a, 0, 36, 1.7);
      pl.visible = false;
      scene.add(pl);
      this.streetLights.push(pl);
    }
    this.lampTimer = 0;

    this.scene.fog = new THREE.FogExp2(0xa8c4dc, 0.000075);
  }

  makeStars() {
    const N = 1600;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const th = Math.random() * Math.PI * 2, ph = Math.acos(Math.random() * 0.95);
      const r = 4000;
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) + 200;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ color: 0xcdd8ff, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
    return new THREE.Points(g, m);
  }

  makeClouds() {
    const arr = [];
    for (let layer = 0; layer < 2; layer++) {
      const count = layer === 0 ? 18 : 14;
      for (let i = 0; i < count; i++) {
        const m = new THREE.SpriteMaterial({ map: this.world.T.cloud, transparent: true, opacity: 0.35, depthWrite: false, fog: false });
        const s = new THREE.Sprite(m);
        const ang = Math.random() * Math.PI * 2, r = 400 + Math.random() * 2400;
        const h = layer === 0 ? 480 + Math.random() * 420 : 780 + Math.random() * 500;
        s.position.set(Math.cos(ang) * r, h, Math.sin(ang) * r);
        const sc = (layer === 0 ? 380 + Math.random() * 480 : 700 + Math.random() * 900);
        s.scale.set(sc, sc * 0.42, 1);
        s.userData.speed = (3 + Math.random() * 5) * (layer === 0 ? 1 : 0.6);
        arr.push(s);
      }
    }
    return arr;
  }

  makeRain() {
    const N = 2600;
    const pos = new Float32Array(N * 6);
    for (let i = 0; i < N; i++) {
      const x = (Math.random() - 0.5) * 70, z = (Math.random() - 0.5) * 70, y = Math.random() * 42;
      pos[i * 6] = x; pos[i * 6 + 1] = y; pos[i * 6 + 2] = z;
      pos[i * 6 + 3] = x + 0.06; pos[i * 6 + 4] = y - 0.85; pos[i * 6 + 5] = z + 0.06;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.rainUniforms = { uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uOpacity: { value: 0 } };
    const m = new THREE.ShaderMaterial({
      uniforms: this.rainUniforms,
      transparent: true, depthWrite: false,
      vertexShader: `
        uniform float uTime; uniform vec3 uCam;
        void main(){
          vec3 p = position;
          p.y = mod(p.y - uTime * 26.0, 42.0);
          vec3 wp = vec3(uCam.x + p.x, uCam.y + p.y - 22.0, uCam.z + p.z);
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }`,
      fragmentShader: `
        uniform float uOpacity;
        void main(){ gl_FragColor = vec4(0.72, 0.78, 0.88, uOpacity); }`,
    });
    const lines = new THREE.LineSegments(g, m);
    lines.frustumCulled = false;
    lines.visible = false;
    return lines;
  }

  setWeather(name) {
    this.weather = name;
    this.target = { ...WPARAMS[name] };
    this.weatherT = 2 + Math.random() * 4;
  }

  update(dt, playerPos, camPos, elapsed, onThunder) {
    this.timeOfDay = (this.timeOfDay + dt * this.timeScale) % 24;
    this.weatherT -= dt * this.timeScale;
    if (this.weatherT <= 0) {
      const idx = WEATHERS.indexOf(this.weather);
      let next;
      const r = Math.random();
      if (this.weather === 'clear') next = r < 0.55 ? 'clear' : 'cloudy';
      else if (this.weather === 'cloudy') next = r < 0.4 ? 'clear' : r < 0.8 ? 'overcast' : 'cloudy';
      else if (this.weather === 'overcast') next = r < 0.45 ? 'cloudy' : r < 0.85 ? 'rain' : 'overcast';
      else if (this.weather === 'rain') next = r < 0.5 ? 'overcast' : r < 0.8 ? 'storm' : 'rain';
      else next = r < 0.7 ? 'rain' : 'overcast';
      this.setWeather(next);
    }
    for (const k of ['cloud', 'rain', 'fog', 'sunDim']) {
      this.cur[k] = THREE.MathUtils.lerp(this.cur[k], this.target[k], Math.min(1, dt * 0.25));
    }

    const t = this.timeOfDay;
    const sunAngle = ((t - 6) / 12) * Math.PI;
    const elev = Math.sin(sunAngle);
    const azim = Math.cos(sunAngle);
    const sunDir = new THREE.Vector3(azim * 0.6, elev, azim * 0.8 + 0.25).normalize();
    this.sunDirVec = sunDir.clone();

    const warm = 1 - THREE.MathUtils.clamp(Math.abs(elev) * 2.6, 0, 1);
    this.sky.material.uniforms.sunPosition.value.copy(sunDir);
    this.envSky.material.uniforms.sunPosition.value.copy(sunDir);
    this.sky.material.uniforms.rayleigh.value = 1.2 + Math.max(0, 1 - Math.abs(elev) * 4) * 2.2;
    this.sky.material.uniforms.mieCoefficient.value = 0.004 + warm * 0.017;
    this.envSky.material.uniforms.mieCoefficient.value = 0.004 + warm * 0.02;

    const dayFactor = THREE.MathUtils.smoothstep(elev, -0.06, 0.14);
    const night = 1 - dayFactor;
    this.night = night;
    this.rainRate = this.cur.rain;

    this.sun.position.copy(sunDir).multiplyScalar(380).add(playerPos);
    this.sun.target.position.copy(playerPos);
    this.sun.intensity = Math.max(0, elev) * 3.2 * this.cur.sunDim;
    this.sun.color.setHSL(0.018 + 0.075 * THREE.MathUtils.clamp(elev * 2.2, 0, 1), 0.52 + warm * 0.33, 0.52);
    this.godrayStrength = Math.max(0, elev) * (1 - this.cur.cloud * 0.7) * 0.5 + this.lightning * 0.1;
    this.sun.visible = elev > -0.05 && this.cur.sunDim > 0.3;
    this.moon.position.copy(playerPos).add(new THREE.Vector3(-sunDir.x * 300, Math.max(120, -elev * 300), -sunDir.z * 300));
    this.moon.target.position.copy(playerPos);
    this.moon.intensity = night * 0.22;

    this.hemi.intensity = (0.12 + dayFactor * 0.45) * (0.5 + this.cur.sunDim * 0.5);
    this.hemi.intensity += this.lightning * 3;

    this.stars.material.opacity = night * (1 - this.cur.cloud * 0.85);
    this.stars.position.set(playerPos.x, 0, playerPos.z);

    for (const c of this.clouds) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x - playerPos.x > 2800) c.position.x -= 5600;
      if (c.position.z - playerPos.z > 2800) c.position.z -= 5600;
      if (c.position.z - playerPos.z < -2800) c.position.z += 5600;
      c.material.opacity = this.cur.cloud * (0.3 + night * 0.12);
    }

    this.rainUniforms.uTime.value = elapsed;
    this.rainUniforms.uCam.value.copy(camPos);
    this.rainUniforms.uOpacity.value = this.cur.rain * 0.5;
    this.rain.visible = this.cur.rain > 0.02;

    this.lightning = Math.max(0, this.lightning - dt * 4);
    if (this.weather === 'storm' && Math.random() < dt * 0.22) {
      this.lightning = 1;
      if (onThunder) setTimeout(() => onThunder(), 300 + Math.random() * 1400);
    }

    const fogColor = new THREE.Color().setHSL(0.58, 0.35, THREE.MathUtils.lerp(0.08, 0.62, dayFactor));
    fogColor.lerp(new THREE.Color(0xe0a273), warm * 0.5);
    if (this.scene.fog) {
      this.scene.fog.density = this.cur.fog * (1 + night * 0.5);
      this.scene.fog.color.lerp(fogColor, Math.min(1, dt * 2));
    }

    this.lampTimer -= dt;
    if (this.lampTimer <= 0) {
      this.lampTimer = 1.0;
      const lamps = this.world.lampPositions;
      if (lamps.length) {
        const near = lamps
          .map(l => ({ l, d: (l.x - playerPos.x) ** 2 + (l.z - playerPos.z) ** 2 }))
          .sort((a, b) => a.d - b.d)
          .slice(0, this.streetLights.length);
        this.streetLights.forEach((pl, i) => {
          if (i < near.length) { pl.position.copy(near[i].l); pl.visible = true; }
          else pl.visible = false;
        });
      }
    }
    for (const pl of this.streetLights) pl.intensity = pl.visible ? night * 110 : 0;

    this.world.setNight(night);
    const wet = THREE.MathUtils.clamp(this.cur.rain * 1.4, 0, 1);
    if (Math.abs(wet - this.world.wet) > 0.05) this.world.setWet(wet);

    const elevDelta = Math.abs(elev - this.lastEnvElev);
    if (elevDelta > 0.06 || !this.envRT) {
      this.lastEnvElev = elev;
      this.envSky.material.uniforms.turbidity.value = 6;
      if (this.envRT) this.envRT.dispose();
      this.envRT = this.pmrem.fromScene(this.envScene, 0, 0.1, 200);
      this.scene.environment = this.envRT.texture;
    }

    this.renderer.toneMappingExposure = THREE.MathUtils.lerp(0.62, 0.24, night) * (0.75 + this.cur.sunDim * 0.25) + this.lightning * 0.5;

    this.label = WLABELS[this.weather];
    return { night, weather: this.weather, label: this.label, rainRate: this.cur.rain };
  }

  headlightsNeeded() {
    return this.night > 0.32 || this.cur.rain > 0.25;
  }
}
