import * as THREE from 'three';

function cnv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const noiseCache = new Map();
function hash2(ix, iy, seed) {
  let h = ix * 374761393 + iy * 668265263 + seed * 1442695040888963407;
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967296;
}
function vnoise(x, y, seed) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed), b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed), d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
function fbm(x, y, seed, oct = 4) {
  let v = 0, amp = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { v += vnoise(x * f, y * f, seed + i * 97) * amp; amp *= 0.5; f *= 2; }
  return v;
}

function heightToNormal(fn, size, strength) {
  const c = cnv(size, size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const H = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) H[y * size + x] = fn(x / size, y / size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const l = H[y * size + (x - 1 + size) % size], r = H[y * size + (x + 1) % size];
      const u = H[((y - 1 + size) % size) * size + x], d = H[((y + 1) % size) * size + x];
      const nx = (l - r) * strength, ny = (u - d) * strength;
      const len = Math.sqrt(nx * nx + ny * ny + 1);
      const i = (y * size + x) * 4;
      img.data[i] = (nx / len * 0.5 + 0.5) * 255;
      img.data[i + 1] = (ny / len * 0.5 + 0.5) * 255;
      img.data[i + 2] = (1 / len) * 255;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function tex(c, repeat = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 16;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeAsphalt() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(30,30,32)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 22000; i++) {
    const g = 18 + Math.random() * 42;
    x.fillStyle = `rgb(${g},${g},${g + 3})`;
    x.fillRect(Math.random() * S, Math.random() * S, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  x.strokeStyle = 'rgba(0,0,0,0.5)';
  for (let i = 0; i < 26; i++) {
    x.lineWidth = 0.6 + Math.random() * 1.6;
    let px = Math.random() * S, py = Math.random() * S;
    x.beginPath(); x.moveTo(px, py);
    for (let s = 0; s < 8; s++) { px += (Math.random() - 0.5) * 70; py += (Math.random() - 0.5) * 70; x.lineTo(px, py); }
    x.stroke();
  }
  for (let i = 0; i < 10; i++) {
    x.fillStyle = `rgba(0,0,0,${0.10 + Math.random() * 0.12})`;
    x.beginPath(); x.ellipse(Math.random() * S, Math.random() * S, 20 + Math.random() * 60, 10 + Math.random() * 30, Math.random() * 3, 0, 7); x.fill();
  }
  const hFn = (u, v) => fbm(u * 26, v * 26, 11, 4) * 0.7 + fbm(u * 90, v * 90, 12, 3) * 0.3;
  return { map: c, normal: heightToNormal(hFn, S, 2.2) };
}

function makeRoadLane(horizontal) {
  const a = makeAsphalt();
  const c = a.map, x = c.getContext('2d');
  x.save();
  if (!horizontal) { x.translate(256, 256); x.rotate(Math.PI / 2); x.translate(-256, -256); }
  x.fillStyle = 'rgba(8,8,10,0.45)';
  x.fillRect(92, 0, 54, 512);
  x.fillRect(366, 0, 54, 512);
  x.fillStyle = 'rgba(255,255,255,0.05)';
  x.fillRect(104, 0, 14, 512);
  x.fillRect(378, 0, 14, 512);
  x.strokeStyle = 'rgba(235,225,170,0.9)'; x.lineWidth = 7; x.setLineDash([46, 40]);
  x.beginPath(); x.moveTo(0, 256); x.lineTo(512, 256); x.stroke();
  x.setLineDash([]);
  x.strokeStyle = 'rgba(240,240,240,0.75)'; x.lineWidth = 9;
  x.beginPath(); x.moveTo(0, 40); x.lineTo(512, 40); x.stroke();
  x.beginPath(); x.moveTo(0, 472); x.lineTo(512, 472); x.stroke();
  x.globalAlpha = 0.25;
  x.strokeStyle = 'rgba(0,0,0,1)'; x.lineWidth = 12;
  x.beginPath(); x.moveTo(0, 40); x.lineTo(512, 40); x.stroke();
  x.globalAlpha = 1;
  x.restore();
  return { map: c, normal: a.normal };
}

function makeCrosswalk() {
  const a = makeAsphalt();
  const c = a.map, x = c.getContext('2d');
  x.fillStyle = 'rgba(235,235,230,0.85)';
  for (let i = 0; i < 8; i++) x.fillRect(20 + i * 62, 40, 34, 432);
  x.fillStyle = 'rgba(0,0,0,0.22)';
  for (let i = 0; i < 8; i++) x.fillRect(20 + i * 62, 40, 6, 432);
  return { map: c, normal: a.normal };
}

function makeSidewalk() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(168,168,170)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 9000; i++) {
    const g = 150 + Math.random() * 40;
    x.fillStyle = `rgba(${g},${g},${g + 2},0.6)`;
    x.fillRect(Math.random() * S, Math.random() * S, 1.5, 1.5);
  }
  for (let i = 0; i < 16; i++) {
    x.fillStyle = `rgba(70,65,60,${0.05 + Math.random() * 0.1})`;
    x.beginPath(); x.ellipse(Math.random() * S, Math.random() * S, 8 + Math.random() * 24, 6 + Math.random() * 18, 0, 0, 7); x.fill();
  }
  x.strokeStyle = 'rgba(85,85,90,0.9)'; x.lineWidth = 4;
  for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, S); x.stroke(); }
  x.strokeStyle = 'rgba(85,85,90,0.45)'; x.lineWidth = 2;
  x.beginPath(); x.moveTo(0, 256); x.lineTo(S, 256); x.stroke();
  const hFn = (u, v) => {
    const gx = Math.floor(u * 8), gy = Math.floor(v * 2);
    const groove = (Math.abs((u * 8) % 1 - 0.5) > 0.46 || Math.abs(v * 2 % 1 - 0.5) > 0.46) ? 0 : 1;
    return groove * (0.6 + fbm(u * 30, v * 30, 21, 3) * 0.4);
  };
  return { map: c, normal: heightToNormal(hFn, S, 3.0) };
}

function makeConcrete() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(150,150,152)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 8000; i++) {
    const g = 130 + Math.random() * 50;
    x.fillStyle = `rgba(${g},${g},${g},0.5)`;
    x.fillRect(Math.random() * S, Math.random() * S, 2, 2);
  }
  for (let i = 0; i < 30; i++) {
    x.fillStyle = `rgba(55,55,58,${0.04 + Math.random() * 0.1})`;
    x.beginPath(); x.ellipse(Math.random() * S, Math.random() * S, 24 + Math.random() * 80, 16 + Math.random() * 50, Math.random() * 3, 0, 7); x.fill();
  }
  x.strokeStyle = 'rgba(72,72,76,0.55)'; x.lineWidth = 2.4;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, S); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(S, i * 128); x.stroke(); }
  const hFn = (u, v) => fbm(u * 18, v * 18, 31, 4);
  return { map: c, normal: heightToNormal(hFn, S, 1.4) };
}

function makeFacadeTower(glassHue, lit) {
  const S = 1024, c = cnv(S, S), x = c.getContext('2d');
  const cols = 14, rows = 20, cw = S / cols, ch = S / rows;
  const R = rng(lit ? 77 : 55 + glassHue * 13);
  x.fillStyle = lit ? 'rgb(10,12,16)' : `rgb(${60 + glassHue * 14},${66 + glassHue * 16},${78 + glassHue * 22})`;
  x.fillRect(0, 0, S, S);
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const gx = col * cw + 5, gy = r * ch + 5, gw = cw - 10, gh = ch - 10;
      if (lit) {
        const on = R() < 0.45;
        if (on) {
          const warm = R() < 0.72;
          x.fillStyle = warm ? `rgb(255,${205 + R() * 40 | 0},${140 + R() * 70 | 0})` : `rgb(${175 + R() * 35 | 0},${215 + R() * 30 | 0},255)`;
          if (R() < 0.3) { x.fillStyle = 'rgb(20,22,28)'; x.fillRect(gx, gy, gw, gh); x.fillStyle = `rgba(255,220,160,0.9)`; x.fillRect(gx + 2, gy + gh * 0.55, gw - 4, gh * 0.42); }
          if (R() < 0.18) { x.fillStyle = 'rgba(120,180,255,0.85)'; x.fillRect(gx + gw * 0.25, gy + gh * 0.3, gw * 0.5, gh * 0.34); }
        } else x.fillStyle = 'rgb(12,15,21)';
      } else {
        const g = R();
        const sky = 0.55 + g * 0.45;
        x.fillStyle = `rgb(${(70 + g * 45 + glassHue * 22) * sky | 0},${(95 + g * 50 + glassHue * 26) * sky | 0},${(122 + g * 55 + glassHue * 36) * sky | 0})`;
        x.fillStyle = `rgb(${70 + g * 48 + glassHue * 22 | 0},${95 + g * 52 + glassHue * 26 | 0},${120 + g * 58 + glassHue * 36 | 0})`;
        if (g > 0.72) { x.fillStyle = 'rgba(255,255,255,0.14)'; x.fillRect(gx, gy, gw, gh * 0.4); }
      }
      x.fillRect(gx, gy, gw, gh);
      const grd = x.createLinearGradient(gx, gy, gx + gw, gy + gh);
      grd.addColorStop(0, 'rgba(255,255,255,0.16)'); grd.addColorStop(0.5, 'rgba(255,255,255,0)'); grd.addColorStop(1, 'rgba(0,0,20,0.22)');
      x.fillStyle = grd; x.fillRect(gx, gy, gw, gh);
      x.strokeStyle = 'rgba(8,8,10,0.85)'; x.lineWidth = 2.4;
      x.strokeRect(gx, gy, gw, gh);
      x.fillStyle = 'rgba(0,0,0,0.4)';
      x.fillRect(0, r * ch + ch - 3.5, S, 3.5);
    }
  }
  const hFn = (u, v) => {
    const fx = (u * cols) % 1, fy = (v * rows) % 1;
    const mullion = (fx < 0.04 || fx > 0.96 || fy < 0.05 || fy > 0.96) ? 0 : 1;
    return mullion * 0.8 + fbm(u * 40, v * 40, 41, 2) * 0.2;
  };
  return { map: c, normal: heightToNormal(hFn, 512, 2.6) };
}

function makeFacadeOffice() {
  const S = 1024, c = cnv(S, S), x = c.getContext('2d');
  const R = rng(9);
  const rows = 12, rowH = S / rows, cols = 10, colW = S / cols;
  x.fillStyle = 'rgb(198,192,182)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 5000; i++) { const g = 180 + Math.random() * 40; x.fillStyle = `rgba(${g},${g - 4},${g - 10},0.4)`; x.fillRect(Math.random() * S, Math.random() * S, 2, 2); }
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const gx = col * colW + 12, gy = r * rowH + 14, gw = colW - 24, gh = rowH - 34;
      x.fillStyle = `rgb(${38 + R() * 14 | 0},${52 + R() * 14 | 0},${66 + R() * 16 | 0})`;
      x.fillRect(gx, gy, gw, gh);
      const grd = x.createLinearGradient(gx, gy, gx, gy + gh);
      grd.addColorStop(0, 'rgba(255,255,255,0.22)'); grd.addColorStop(0.6, 'rgba(255,255,255,0)'); grd.addColorStop(1, 'rgba(0,0,0,0.28)');
      x.fillStyle = grd; x.fillRect(gx, gy, gw, gh);
      x.strokeStyle = 'rgba(60,58,54,0.9)'; x.lineWidth = 3;
      x.strokeRect(gx, gy, gw, gh);
      x.fillStyle = 'rgba(255,255,255,0.35)';
      x.fillRect(gx - 4, gy + gh + 4, gw + 8, 7);
      if (R() < 0.3) { x.fillStyle = 'rgba(90,90,95,0.8)'; x.fillRect(gx + gw * 0.3, gy + gh + 12, 16, 9); }
    }
    x.fillStyle = 'rgba(0,0,0,0.14)';
    x.fillRect(0, r * rowH + rowH - 6, S, 6);
  }
  const hFn = (u, v) => {
    const fx = (u * cols) % 1, fy = (v * rows) % 1;
    const reveal = (fx < 0.1 || fx > 0.9) ? -0.5 : 0;
    return fbm(u * 24, v * 24, 51, 3) * 0.4 + reveal;
  };
  return { map: c, normal: heightToNormal(hFn, 512, 2.0) };
}

function makeFacadeShop() {
  const S = 1024, c = cnv(S, S), x = c.getContext('2d');
  const R = rng(17);
  const colors = ['#c23b3b', '#2f6da8', '#cf9532', '#3f9457', '#7a4fa8', '#c26232', '#2e7d80'];
  for (let col = 0; col < 8; col++) {
    const cx0 = col * 128;
    x.fillStyle = 'rgb(214,207,194)';
    x.fillRect(cx0, 0, 128, S);
    for (let i = 0; i < 500; i++) { const g = 195 + Math.random() * 40; x.fillStyle = `rgba(${g},${g - 6},${g - 16},0.35)`; x.fillRect(cx0 + Math.random() * 128, Math.random() * S, 2, 2); }
    const ac = colors[(R() * colors.length) | 0];
    x.fillStyle = ac; x.fillRect(cx0 + 8, 40, 112, 30);
    x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(cx0 + 8, 62, 112, 8);
    x.fillStyle = 'rgb(28,32,40)'; x.fillRect(cx0 + 12, 76, 104, 66);
    const grd = x.createLinearGradient(cx0 + 12, 76, cx0 + 12, 142);
    grd.addColorStop(0, 'rgba(170,205,235,0.5)'); grd.addColorStop(1, 'rgba(40,50,70,0.2)');
    x.fillStyle = grd; x.fillRect(cx0 + 12, 76, 104, 66);
    x.strokeStyle = 'rgba(0,0,0,0.6)'; x.lineWidth = 3;
    x.strokeRect(cx0 + 12, 76, 104, 66);
    const aw = ac;
    x.fillStyle = aw; x.fillRect(cx0 + 4, 150, 120, 16);
    x.fillStyle = 'rgba(0,0,0,0.3)';
    for (let s = 0; s < 8; s++) x.fillRect(cx0 + 4 + s * 15, 150, 4, 16);
    x.fillStyle = 'rgb(52,48,44)';
    x.fillRect(cx0 + 40, 210, 44, 96);
    x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(cx0 + 40, 210, 44, 12);
    x.fillStyle = 'rgba(0,0,0,0.18)';
    x.fillRect(cx0, 320, 128, 3);
  }
  x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(0, 0, S, 26);
  return { map: c, normal: null };
}

function makeHouseWall() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  const base = ['rgb(228,214,190)', 'rgb(210,218,226)', 'rgb(226,202,182)', 'rgb(218,226,204)', 'rgb(240,232,216)'];
  x.fillStyle = base[(Math.random() * base.length) | 0];
  x.fillRect(0, 0, S, S);
  for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(120,110,100,${Math.random() * 0.06})`; x.fillRect(Math.random() * S, Math.random() * S, 2, 2); }
  x.strokeStyle = 'rgba(125,115,105,0.3)'; x.lineWidth = 2;
  for (let y = 0; y < S; y += 22) { x.beginPath(); x.moveTo(0, y); x.lineTo(S, y); x.stroke(); }
  const hFn = (u, v) => (Math.abs((v * 512 / 22) % 1 - 0.5) > 0.44 ? 0 : 0.7) + fbm(u * 30, v * 30, 61, 2) * 0.3;
  return { map: c, normal: heightToNormal(hFn, S, 2.2) };
}

function makeRoofTiles() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(152,76,58)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 6000; i++) { const g = 120 + Math.random() * 70; x.fillStyle = `rgba(${g},${g * 0.45 | 0},${g * 0.36 | 0},0.5)`; x.fillRect(Math.random() * S, Math.random() * S, 3, 3); }
  x.strokeStyle = 'rgba(58,24,18,0.6)'; x.lineWidth = 3;
  for (let y = 0; y < S; y += 26) {
    x.beginPath(); x.moveTo(0, y); x.lineTo(S, y); x.stroke();
    for (let px = (y / 26) % 2 * 17; px < S; px += 34) { x.beginPath(); x.moveTo(px, y); x.lineTo(px, y + 26); x.stroke(); }
  }
  const hFn = (u, v) => {
    const row = Math.sin(v * 512 / 26 * Math.PI) * 0.5 + 0.5;
    return row * 0.8 + fbm(u * 40, v * 40, 71, 2) * 0.2;
  };
  return { map: c, normal: heightToNormal(hFn, S, 2.6) };
}

function makeSand() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(219,197,155)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 16000; i++) {
    const g = 195 + Math.random() * 55;
    x.fillStyle = `rgba(${g},${g - 18},${g - 55},0.5)`;
    x.fillRect(Math.random() * S, Math.random() * S, 1.4, 1.4);
  }
  x.strokeStyle = 'rgba(255,244,214,0.14)';
  for (let i = 0; i < 50; i++) {
    x.lineWidth = 1.2;
    const y = Math.random() * S;
    x.beginPath(); x.moveTo(0, y);
    for (let px = 0; px <= S; px += 32) x.lineTo(px, y + Math.sin(px * 0.05 + i) * 5);
    x.stroke();
  }
  const hFn = (u, v) => fbm(u * 14, v * 6, 81, 3);
  return { map: c, normal: heightToNormal(hFn, S, 1.1) };
}

function makeGrass(swampy) {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = swampy ? 'rgb(60,72,42)' : 'rgb(76,112,54)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 320; i++) {
    const gx = Math.random() * S, gy = Math.random() * S;
    x.fillStyle = swampy ? `rgba(0,0,0,${0.05 + Math.random() * 0.1})` : `rgba(${140 + Math.random() * 40 | 0},${150 + Math.random() * 40 | 0},70,${0.08 + Math.random() * 0.12})`;
    x.beginPath(); x.ellipse(gx, gy, 4 + Math.random() * 26, 3 + Math.random() * 16, Math.random() * 3, 0, 7); x.fill();
  }
  for (let i = 0; i < 7000; i++) {
    const gx = Math.random() * S, gy = Math.random() * S;
    x.strokeStyle = swampy ? `rgba(${80 + Math.random() * 50 | 0},${115 + Math.random() * 45 | 0},55,0.6)` : `rgba(${55 + Math.random() * 60 | 0},${125 + Math.random() * 70 | 0},55,0.6)`;
    x.lineWidth = 1;
    x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + (Math.random() - 0.5) * 4, gy - 3 - Math.random() * 6); x.stroke();
  }
  const hFn = (u, v) => fbm(u * 22, v * 22, 91, 3);
  return { map: c, normal: heightToNormal(hFn, S, 1.0) };
}

function makeGrassTuft() {
  const c = cnv(128, 128), x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 26; i++) {
    const bx = 10 + Math.random() * 108;
    const g = 90 + Math.random() * 80;
    x.strokeStyle = `rgb(${g * 0.55 | 0},${g + 30},${g * 0.4 | 0})`;
    x.lineWidth = 2.2;
    x.beginPath(); x.moveTo(bx, 128);
    x.quadraticCurveTo(bx + (Math.random() - 0.5) * 26, 70, bx + (Math.random() - 0.5) * 44, 8 + Math.random() * 40);
    x.stroke();
  }
  return c;
}

function makeWaterNormals() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  const img = x.createImageData(S, S);
  for (let py = 0; py < S; py++) {
    for (let px = 0; px < S; px++) {
      const u = px / S, v = py / S;
      const h = fbm(u * 6, v * 6, 101, 4) * 0.6 + fbm(u * 18, v * 18, 102, 3) * 0.4;
      const hx = fbm((u + 1 / S) * 6, v * 6, 101, 4) - fbm(u * 6, v * 6, 101, 4);
      const hy = fbm(u * 6, (v + 1 / S) * 6, 101, 4) - fbm(u * 6, v * 6, 101, 4);
      const i = (py * S + px) * 4;
      img.data[i] = 128 + hx * 220; img.data[i + 1] = 128 + hy * 220;
      img.data[i + 2] = 128 + (h - 0.5) * 60; img.data[i + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0);
  return c;
}

function makePalmLeaf() {
  const c = cnv(256, 128), x = c.getContext('2d');
  x.clearRect(0, 0, 256, 128);
  const g = x.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, 'rgb(30,72,26)'); g.addColorStop(0.7, 'rgb(70,125,48)'); g.addColorStop(1, 'rgba(105,160,70,0.85)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(0, 64);
  x.quadraticCurveTo(140, 8, 256, 34);
  x.quadraticCurveTo(140, 50, 0, 64);
  x.fill();
  x.beginPath();
  x.moveTo(0, 64);
  x.quadraticCurveTo(140, 120, 256, 94);
  x.quadraticCurveTo(140, 78, 0, 64);
  x.fill();
  x.strokeStyle = 'rgba(22,58,20,0.7)'; x.lineWidth = 1.4;
  for (let i = 1; i < 26; i++) {
    const t = i / 26;
    x.beginPath(); x.moveTo(t * 256, 64);
    x.lineTo(t * 256 + 4, 64 - 54 * (1 - t) * Math.sin(t * 3));
    x.stroke();
    x.beginPath(); x.moveTo(t * 256, 64);
    x.lineTo(t * 256 + 4, 64 + 54 * (1 - t) * Math.sin(t * 3));
    x.stroke();
  }
  return c;
}

function makeCloud() {
  const c = cnv(256, 256), x = c.getContext('2d');
  x.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 30; i++) {
    const cx = 60 + Math.random() * 136, cy = 95 + Math.random() * 64, r = 24 + Math.random() * 46;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  }
  return c;
}

function makeBillboard(i) {
  const c = cnv(512, 256), x = c.getContext('2d');
  const ads = [
    { bg: '#b5232a', fg: '#fff', t1: 'PALMA', t2: 'COLA' },
    { bg: '#0a1630', fg: '#43d4ff', t1: 'VOLT', t2: 'ELECTRIC' },
    { bg: '#d99428', fg: '#241708', t1: 'SUNSET', t2: 'MOTORS' },
    { bg: '#0a4f34', fg: '#fff', t1: 'VERDE', t2: 'CASINO' },
    { bg: '#260f3d', fg: '#ff6fe8', t1: 'NEON', t2: 'NIGHTS' },
    { bg: '#101d2b', fg: '#ffd479', t1: 'AEROPUERTO', t2: 'INTERNACIONAL' },
  ];
  const a = ads[i % ads.length];
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, a.bg); g.addColorStop(1, '#050505');
  x.fillStyle = g; x.fillRect(0, 0, 512, 256);
  x.font = '900 78px Arial'; x.textAlign = 'center';
  x.shadowColor = a.fg; x.shadowBlur = 26;
  x.fillStyle = a.fg;
  x.fillText(a.t1, 256, 118);
  x.shadowBlur = 0;
  x.font = '300 42px Arial';
  x.fillStyle = 'rgba(255,255,255,0.85)';
  x.fillText(a.t2, 256, 176);
  x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 8;
  x.strokeRect(4, 4, 504, 248);
  return c;
}

function makeNeon(i) {
  const c = cnv(256, 64), x = c.getContext('2d');
  const signs = [
    { t: 'HOTEL', c: '#ff5fc0' }, { t: 'BAR', c: '#5fd7ff' }, { t: '24 UUR', c: '#ffd25f' }, { t: 'CASINO', c: '#7dff8a' },
  ];
  const s = signs[i % signs.length];
  x.clearRect(0, 0, 256, 64);
  x.font = '900 44px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.shadowColor = s.c; x.shadowBlur = 22;
  x.fillStyle = s.c;
  for (let p = 0; p < 3; p++) x.fillText(s.t, 128, 32);
  return c;
}

function makeSkinTone() {
  const S = 128, c = cnv(S, S), x = c.getContext('2d');
  const tones = ['rgb(228,180,148)', 'rgb(200,138,94)', 'rgb(140,90,58)', 'rgb(242,204,172)', 'rgb(108,66,40)'];
  x.fillStyle = tones[(Math.random() * tones.length) | 0]; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.03})`; x.fillRect(Math.random() * S, Math.random() * S, 1, 1); }
  return c;
}

function makeCarBody() {
  const S = 1024, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(255,255,255)'; x.fillRect(0, 0, S, S);
  const seam = 'rgba(18,18,22,0.75)';
  x.strokeStyle = seam;
  x.lineWidth = 5;
  x.beginPath(); x.moveTo(0, S * 0.48); x.lineTo(S, S * 0.48); x.stroke();
  x.beginPath(); x.moveTo(0, S * 0.78); x.lineTo(S, S * 0.78); x.stroke();
  x.lineWidth = 3;
  x.strokeStyle = 'rgba(18,18,22,0.5)';
  x.beginPath(); x.moveTo(S * 0.25, 0); x.lineTo(S * 0.25, S); x.stroke();
  x.fillStyle = 'rgba(0,0,0,0.30)';
  x.fillRect(S * 0.72, 0, S * 0.07, S);
  x.fillStyle = 'rgba(0,0,0,0.10)';
  x.fillRect(S * 0.69, 0, S * 0.03, S);
  x.fillStyle = 'rgba(185,190,200,0.95)';
  for (const hy of [0.5, 0.8]) {
    x.fillRect(S * 0.935, S * (hy - 0.012), 40, 13);
    x.fillRect(S * 0.445, S * (hy - 0.012), 40, 13);
  }
  x.fillStyle = 'rgba(255,255,255,0.5)';
  for (const hy of [0.5, 0.8]) {
    x.fillRect(S * 0.935, S * (hy - 0.012), 40, 3);
    x.fillRect(S * 0.445, S * (hy - 0.012), 40, 3);
  }
  x.strokeStyle = 'rgba(18,18,22,0.45)';
  x.lineWidth = 3;
  x.beginPath(); x.moveTo(S * 0.5, S * 0.06); x.lineTo(S * 0.98, S * 0.06); x.stroke();
  x.beginPath(); x.moveTo(S * 0.5, S * 0.92); x.lineTo(S * 0.98, S * 0.92); x.stroke();
  x.beginPath(); x.moveTo(S * 0.02, S * 0.12); x.lineTo(S * 0.48, S * 0.12); x.stroke();
  x.beginPath(); x.moveTo(S * 0.02, S * 0.88); x.lineTo(S * 0.48, S * 0.88); x.stroke();
  x.beginPath(); x.arc(S * 0.815, S * 0.62, 16, 0, 7); x.stroke();
  x.beginPath(); x.arc(S * 0.815, S * 0.62, 10, 0, 7); x.stroke();
  const grime = x.createLinearGradient(0, S * 0.7, 0, S);
  grime.addColorStop(0, 'rgba(40,36,30,0)');
  grime.addColorStop(1, 'rgba(40,36,30,0.28)');
  x.fillStyle = grime; x.fillRect(0, S * 0.7, S, S * 0.3);
  for (let i = 0; i < 60; i++) {
    x.fillStyle = `rgba(30,28,24,${0.04 + Math.random() * 0.09})`;
    x.beginPath(); x.ellipse(Math.random() * S, S * 0.75 + Math.random() * S * 0.25, 8 + Math.random() * 30, 4 + Math.random() * 10, 0, 0, 7); x.fill();
  }
  return c;
}

function makeCarFlakes() {
  const S = 256, c = cnv(S, S), x = c.getContext('2d');
  const img = x.createImageData(S, S);
  const R = rng(3);
  for (let i = 0; i < S * S; i++) {
    img.data[i * 4] = 128 + (R() - 0.5) * 90;
    img.data[i * 4 + 1] = 128 + (R() - 0.5) * 90;
    img.data[i * 4 + 2] = 255;
    img.data[i * 4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return c;
}

function makeTireTread() {
  const S = 256, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(22,22,24)'; x.fillRect(0, 0, S, S);
  x.fillStyle = 'rgb(10,10,12)';
  for (let i = 0; i < 10; i++) x.fillRect(i * 26 + 4, 0, 12, S);
  for (let i = 0; i < 20; i++) x.fillRect(0, i * 13 + 5, S, 4);
  x.fillStyle = 'rgb(40,40,44)';
  for (let i = 0; i < 10; i++) { x.fillRect(i * 26 + 16, 0, 3, S); }
  const hFn = (u, v) => {
    const lug = (Math.abs((u * 10) % 1 - 0.5) < 0.24) ? 0 : 1;
    const lat = (Math.abs((v * 20) % 1 - 0.5) < 0.2) ? 0 : 1;
    return lug * lat;
  };
  return { map: c, normal: heightToNormal(hFn, S, 3.4) };
}

function makeCarbon() {
  const S = 128, c = cnv(S, S), x = c.getContext('2d');
  for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 8; gx++) {
    const dark = (gx + gy) % 2 === 0;
    const g = x.createLinearGradient(gx * 16, gy * 16, gx * 16 + 16, gy * 16 + 16);
    g.addColorStop(0, dark ? '#15181c' : '#2c3138');
    g.addColorStop(1, dark ? '#22262c' : '#181b20');
    x.fillStyle = g; x.fillRect(gx * 16, gy * 16, 16, 16);
  }
  return c;
}

function makeWood() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(138,106,68)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 30; i++) {
    x.fillStyle = `rgba(90,64,38,${0.15 + Math.random() * 0.2})`;
    x.fillRect(0, i * 17 + Math.random() * 4, S, 8 + Math.random() * 5);
    x.fillStyle = 'rgba(200,170,120,0.2)';
    x.fillRect(0, i * 17 - 2, S, 2);
  }
  for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(70,50,30,${Math.random() * 0.25})`; x.fillRect(Math.random() * S, Math.random() * S, 6 + Math.random() * 20, 1); }
  return c;
}

function makeContainer() {
  const S = 512, c = cnv(S, S), x = c.getContext('2d');
  x.fillStyle = 'rgb(255,255,255)'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 20; i++) {
    const gx = i * 25.6;
    const g = x.createLinearGradient(gx, 0, gx + 25.6, 0);
    g.addColorStop(0, 'rgba(0,0,0,0.42)'); g.addColorStop(0.3, 'rgba(0,0,0,0.05)');
    g.addColorStop(0.6, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.3)');
    x.fillStyle = g; x.fillRect(gx, 0, 25.6, S);
  }
  x.fillStyle = 'rgba(0,0,0,0.5)';
  x.fillRect(0, 0, S, 14); x.fillRect(0, S - 14, S, 14);
  x.fillStyle = 'rgba(120,80,40,0.35)';
  for (let i = 0; i < 40; i++) x.fillRect(Math.random() * S, Math.random() * S, 3 + Math.random() * 14, 2 + Math.random() * 6);
  const hFn = (u, v) => {
    const fx = (u * 20) % 1;
    return Math.sin(fx * Math.PI) * 0.8;
  };
  return { map: c, normal: heightToNormal(hFn, S, 2.8) };
}

function makeGlow(stops) {
  const S = 128, c = cnv(S, S), x = c.getContext('2d');
  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  for (const [p, col] of stops) g.addColorStop(p, col);
  x.fillStyle = g; x.fillRect(0, 0, S, S);
  return c;
}

const T = {};
export function buildTextures() {
  const a = makeAsphalt();
  T.asphalt = tex(a.map); T.asphaltN = tex(a.normal, 1, false);
  const rl = makeRoadLane(true), rv = makeRoadLane(false);
  T.roadLaneH = tex(rl.map); T.roadLaneHN = tex(rl.normal, 1, false);
  T.roadLaneV = tex(rv.map); T.roadLaneVN = tex(rv.normal, 1, false);
  const cw = makeCrosswalk();
  T.crosswalk = tex(cw.map); T.crosswalkN = tex(cw.normal, 1, false);
  const sw = makeSidewalk();
  T.sidewalk = tex(sw.map); T.sidewalkN = tex(sw.normal, 1, false);
  const co = makeConcrete();
  T.concrete = tex(co.map); T.concreteN = tex(co.normal, 1, false);
  const ta = makeFacadeTower(0, false), tb = makeFacadeTower(1, false), tal = makeFacadeTower(0, true), tbl = makeFacadeTower(1, true);
  T.facadeTowerA = tex(ta.map); T.facadeTowerAN = tex(ta.normal, 1, false);
  T.facadeTowerB = tex(tb.map); T.facadeTowerBN = tex(tb.normal, 1, false);
  T.facadeTowerA_lit = tex(tal.map); T.facadeTowerB_lit = tex(tbl.map);
  const of = makeFacadeOffice();
  T.facadeOffice = tex(of.map); T.facadeOfficeN = tex(of.normal, 1, false);
  T.facadeShop = tex(makeFacadeShop().map);
  const hw = makeHouseWall();
  T.houseWall = tex(hw.map); T.houseWallN = tex(hw.normal, 1, false);
  const rt = makeRoofTiles();
  T.roofTiles = tex(rt.map); T.roofTilesN = tex(rt.normal, 1, false);
  const sa = makeSand();
  T.sand = tex(sa.map); T.sandN = tex(sa.normal, 1, false);
  const gr = makeGrass(false), swp = makeGrass(true);
  T.grass = tex(gr.map); T.grassN = tex(gr.normal, 1, false);
  T.swamp = tex(swp.map);
  T.grassTuft = tex(makeGrassTuft());
  T.waterNormals = tex(makeWaterNormals(), 1, false);
  T.palmLeaf = tex(makePalmLeaf());
  T.cloud = tex(makeCloud());
  T.skins = [tex(makeSkinTone()), tex(makeSkinTone()), tex(makeSkinTone()), tex(makeSkinTone())];
  T.billboards = [0, 1, 2, 3, 4, 5].map(i => tex(makeBillboard(i)));
  T.neons = [0, 1, 2, 3].map(i => tex(makeNeon(i)));
  T.carBody = tex(makeCarBody());
  T.carFlakes = tex(makeCarFlakes(), 1, false);
  T.carFlakes.repeat.set(18, 18);
  const tt = makeTireTread();
  T.tireTread = tex(tt.map); T.tireTreadN = tex(tt.normal, 1, false);
  T.carbon = tex(makeCarbon());
  T.wood = tex(makeWood());
  const ct = makeContainer();
  T.container = tex(ct.map); T.containerN = tex(ct.normal, 1, false);
  T.glowWarm = tex(makeGlow([[0, 'rgba(255,242,205,1)'], [0.22, 'rgba(255,224,160,0.6)'], [0.55, 'rgba(255,210,130,0.18)'], [1, 'rgba(255,200,120,0)']]), 1, false);
  T.glowRed = tex(makeGlow([[0, 'rgba(255,70,45,1)'], [0.28, 'rgba(255,45,30,0.5)'], [0.6, 'rgba(255,35,25,0.15)'], [1, 'rgba(255,30,20,0)']]), 1, false);
  T.glowAmber = tex(makeGlow([[0, 'rgba(255,175,60,1)'], [0.3, 'rgba(255,155,50,0.5)'], [1, 'rgba(255,145,40,0)']]), 1, false);
  return T;
}
