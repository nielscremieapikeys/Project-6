import * as THREE from 'three';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function noiseFill(ctx, w, h, base, variance, count) {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < count; i++) {
    const x = Math.random() * w, y = Math.random() * h;
    const v = (Math.random() - 0.5) * variance;
    const r = 1 + Math.random() * 3;
    ctx.fillStyle = `rgba(${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${Math.abs(v)})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

function streaks(ctx, w, h, color, count, len) {
  for (let i = 0; i < count; i++) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1 + Math.random() * 2;
    const x = Math.random() * w, y = Math.random() * h;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 4, y + Math.random() * len);
    ctx.stroke();
  }
}

function tex(c, repeat = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeAsphalt(dark = 0.16) {
  const c = canvas(512, 512), x = c.getContext('2d');
  noiseFill(x, 512, 512, `rgb(${dark * 255 | 0},${dark * 255 | 0},${(dark * 255 + 4) | 0})`, 0.06, 9000);
  streaks(x, 512, 512, 'rgba(255,255,255,0.03)', 60, 30);
  streaks(x, 512, 512, 'rgba(0,0,0,0.25)', 80, 20);
  for (let i = 0; i < 14; i++) {
    x.strokeStyle = 'rgba(0,0,0,0.28)'; x.lineWidth = 1 + Math.random() * 1.5;
    x.beginPath();
    let px = Math.random() * 512, py = Math.random() * 512;
    x.moveTo(px, py);
    for (let s = 0; s < 6; s++) { px += (Math.random() - 0.5) * 80; py += (Math.random() - 0.5) * 80; x.lineTo(px, py); }
    x.stroke();
  }
  return c;
}

function makeRoadLane(horizontal) {
  const c = makeAsphalt(0.14);
  const x = c.getContext('2d');
  x.save();
  if (!horizontal) { x.translate(256, 256); x.rotate(Math.PI / 2); x.translate(-256, -256); }
  x.strokeStyle = 'rgba(230,225,180,0.85)'; x.lineWidth = 6; x.setLineDash([46, 40]);
  x.beginPath(); x.moveTo(0, 256); x.lineTo(512, 256); x.stroke();
  x.setLineDash([]);
  x.strokeStyle = 'rgba(235,235,235,0.7)'; x.lineWidth = 8;
  x.beginPath(); x.moveTo(0, 40); x.lineTo(512, 40); x.stroke();
  x.beginPath(); x.moveTo(0, 472); x.lineTo(512, 472); x.stroke();
  x.restore();
  return c;
}

function makeConcrete() {
  const c = canvas(512, 512), x = c.getContext('2d');
  noiseFill(x, 512, 512, 'rgb(148,148,150)', 0.05, 7000);
  for (let i = 0; i < 24; i++) {
    x.fillStyle = `rgba(60,60,65,${0.03 + Math.random() * 0.08})`;
    x.beginPath(); x.ellipse(Math.random() * 512, Math.random() * 512, 20 + Math.random() * 70, 14 + Math.random() * 40, Math.random() * 3, 0, 7); x.fill();
  }
  x.strokeStyle = 'rgba(70,70,74,0.5)'; x.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, 512); x.stroke();
    x.beginPath(); x.moveTo(0, i * 128); x.lineTo(512, i * 128); x.stroke();
  }
  return c;
}

function makeSidewalk() {
  const c = canvas(512, 512), x = c.getContext('2d');
  noiseFill(x, 512, 512, 'rgb(170,170,172)', 0.04, 5000);
  x.strokeStyle = 'rgba(90,90,94,0.7)'; x.lineWidth = 3;
  for (let i = 0; i <= 8; i++) {
    x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.stroke();
  }
  x.fillStyle = 'rgba(0,0,0,0.18)';
  for (let i = 0; i < 8; i++) x.fillRect(i * 64 + 30, 250, 4, 12);
  return c;
}

function makeFacadeTower(glassHue, lit) {
  const c = canvas(512, 512), x = c.getContext('2d');
  const cols = 10, rows = 14, cw = 512 / cols, ch = 512 / rows;
  x.fillStyle = `rgb(${52 + glassHue * 20},${58 + glassHue * 22},${70 + glassHue * 30})`;
  x.fillRect(0, 0, 512, 512);
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const gx = col * cw + 4, gy = r * ch + 4, gw = cw - 8, gh = ch - 8;
      if (lit) {
        const on = Math.random() < 0.42;
        if (on) {
          const warm = Math.random() < 0.75;
          x.fillStyle = warm ? `rgba(255,${200 + Math.random() * 45 | 0},${130 + Math.random() * 80 | 0},1)`
                             : `rgba(${170 + Math.random() * 40 | 0},${215 + Math.random() * 30 | 0},255,1)`;
        } else x.fillStyle = `rgb(14,18,26)`;
      } else {
        const g = Math.random();
        x.fillStyle = `rgb(${70 + g * 45 + glassHue * 25 | 0},${95 + g * 50 + glassHue * 28 | 0},${120 + g * 55 + glassHue * 38 | 0})`;
      }
      x.fillRect(gx, gy, gw, gh);
      x.fillStyle = 'rgba(255,255,255,0.10)';
      x.fillRect(gx, gy, gw, gh * 0.22);
      x.strokeStyle = 'rgba(0,0,0,0.5)'; x.lineWidth = 2;
      x.strokeRect(gx, gy, gw, gh);
    }
    x.fillStyle = 'rgba(0,0,0,0.35)';
    x.fillRect(0, r * ch + ch - 3, 512, 3);
  }
  return c;
}

function makeFacadeOffice() {
  const c = canvas(512, 512), x = c.getContext('2d');
  noiseFill(x, 512, 512, 'rgb(196,190,180)', 0.04, 3000);
  for (let r = 0; r < 10; r++) {
    const y = r * 51;
    x.fillStyle = 'rgb(40,52,66)';
    x.fillRect(0, y + 8, 512, 30);
    x.fillStyle = 'rgba(255,255,255,0.16)';
    x.fillRect(0, y + 8, 512, 7);
    x.fillStyle = 'rgb(170,166,158)';
    x.fillRect(0, y + 38, 512, 9);
    for (let col = 0; col < 8; col++) {
      x.strokeStyle = 'rgba(0,0,0,0.4)'; x.lineWidth = 2;
      x.strokeRect(col * 64 + 3, y + 8, 58, 30);
    }
  }
  return c;
}

function makeFacadeShop() {
  const c = canvas(512, 512), x = c.getContext('2d');
  noiseFill(x, 512, 512, 'rgb(212,205,192)', 0.035, 2500);
  const colors = ['#d84b4b', '#3f7fbf', '#d9a13f', '#4fae6e', '#8a5fc0', '#d4713f'];
  for (let col = 0; col < 4; col++) {
    const cx0 = col * 128;
    x.fillStyle = colors[(Math.random() * colors.length) | 0];
    x.fillRect(cx0 + 6, 30, 116, 26);
    x.fillStyle = 'rgb(30,36,44)';
    x.fillRect(cx0 + 10, 62, 108, 60);
    x.fillStyle = 'rgba(160,200,240,0.35)';
    x.fillRect(cx0 + 14, 66, 100, 20);
  }
  x.fillStyle = 'rgba(0,0,0,0.25)';
  x.fillRect(0, 0, 512, 22);
  return c;
}

function makeHouseWall() {
  const c = canvas(512, 512), x = c.getContext('2d');
  const base = ['rgb(224,210,186)', 'rgb(206,214,222)', 'rgb(222,198,178)', 'rgb(214,222,200)'];
  noiseFill(x, 512, 512, base[(Math.random() * base.length) | 0], 0.03, 2500);
  x.strokeStyle = 'rgba(120,110,100,0.25)'; x.lineWidth = 2;
  for (let y = 0; y < 512; y += 24) { x.beginPath(); x.moveTo(0, y); x.lineTo(512, y); x.stroke(); }
  return c;
}

function makeRoofTiles() {
  const c = canvas(256, 256), x = c.getContext('2d');
  noiseFill(x, 256, 256, 'rgb(150,74,58)', 0.06, 2500);
  x.strokeStyle = 'rgba(60,25,20,0.55)'; x.lineWidth = 3;
  for (let y = 0; y < 256; y += 24) {
    x.beginPath(); x.moveTo(0, y); x.lineTo(256, y); x.stroke();
    for (let px = (y / 24) % 2 * 16; px < 256; px += 32) {
      x.beginPath(); x.moveTo(px, y); x.lineTo(px, y + 24); x.stroke();
    }
  }
  return c;
}

function makeSand() {
  const c = canvas(512, 512), x = c.getContext('2d');
  noiseFill(x, 512, 512, 'rgb(216,193,150)', 0.045, 12000);
  for (let i = 0; i < 40; i++) {
    x.strokeStyle = 'rgba(255,240,210,0.15)'; x.lineWidth = 1;
    x.beginPath();
    const y = Math.random() * 512;
    x.moveTo(0, y);
    for (let px = 0; px <= 512; px += 32) x.lineTo(px, y + Math.sin(px * 0.05) * 4);
    x.stroke();
  }
  return c;
}

function makeGrass(swampy = false) {
  const c = canvas(512, 512), x = c.getContext('2d');
  noiseFill(x, 512, 512, swampy ? 'rgb(62,74,44)' : 'rgb(74,110,52)', 0.07, 14000);
  for (let i = 0; i < 260; i++) {
    const gx = Math.random() * 512, gy = Math.random() * 512;
    x.strokeStyle = swampy ? `rgba(${90 + Math.random() * 40 | 0},${120 + Math.random() * 40 | 0},60,0.5)`
                           : `rgba(${60 + Math.random() * 50 | 0},${130 + Math.random() * 60 | 0},60,0.55)`;
    x.lineWidth = 1;
    x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + (Math.random() - 0.5) * 3, gy - 3 - Math.random() * 4); x.stroke();
  }
  return c;
}

function makeWaterNormals() {
  const c = canvas(256, 256), x = c.getContext('2d');
  const img = x.createImageData(256, 256);
  for (let py = 0; py < 256; py++) {
    for (let px = 0; px < 256; px++) {
      const i = (py * 256 + px) * 4;
      const h = Math.sin(px * 0.14 + Math.sin(py * 0.07) * 2.2) * 0.5
              + Math.sin(py * 0.11 + Math.sin(px * 0.05) * 1.8) * 0.5
              + Math.sin((px + py) * 0.05) * 0.35;
      const hx = Math.sin((px + 1) * 0.14 + Math.sin(py * 0.07) * 2.2) - Math.sin(px * 0.14 + Math.sin(py * 0.07) * 2.2);
      const hy = Math.sin((py + 1) * 0.11 + Math.sin(px * 0.05) * 1.8) - Math.sin(py * 0.11 + Math.sin(px * 0.05) * 1.8);
      img.data[i] = 128 + hx * 90; img.data[i + 1] = 128 + hy * 90;
      img.data[i + 2] = 128 + h * 40; img.data[i + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0);
  return c;
}

function makePalmLeaf() {
  const c = canvas(256, 64), x = c.getContext('2d');
  x.clearRect(0, 0, 256, 64);
  const g = x.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, 'rgba(40,90,30,1)'); g.addColorStop(1, 'rgba(90,150,55,0.9)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(0, 32);
  x.quadraticCurveTo(128, 2, 256, 20);
  x.quadraticCurveTo(128, 26, 0, 32);
  x.fill();
  x.beginPath();
  x.moveTo(0, 32);
  x.quadraticCurveTo(128, 62, 256, 44);
  x.quadraticCurveTo(128, 38, 0, 32);
  x.fill();
  x.strokeStyle = 'rgba(30,70,25,0.6)'; x.lineWidth = 1;
  for (let i = 0; i < 20; i++) {
    x.beginPath(); x.moveTo(i * 12, 32); x.lineTo(i * 12 + 6, 8); x.stroke();
    x.beginPath(); x.moveTo(i * 12, 32); x.lineTo(i * 12 + 6, 56); x.stroke();
  }
  return c;
}

function makeCloud() {
  const c = canvas(256, 256), x = c.getContext('2d');
  x.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) {
    const cx = 60 + Math.random() * 136, cy = 90 + Math.random() * 70, r = 22 + Math.random() * 44;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  }
  return c;
}

function makeBillboard(i) {
  const c = canvas(512, 256), x = c.getContext('2d');
  const ads = [
    { bg: '#c8272d', fg: '#fff', t1: 'PALMA', t2: 'COLA' },
    { bg: '#0d1b3d', fg: '#4fd1ff', t1: 'VOLT', t2: 'ELECTRIC' },
    { bg: '#e8a13c', fg: '#221500', t1: 'SUNSET', t2: 'MOTORS' },
    { bg: '#0a5c3a', fg: '#fff', t1: 'VERDE', t2: 'CASINO' },
    { bg: '#2a1140', fg: '#ff7bf0', t1: 'NEON', t2: 'NIGHTS' },
    { bg: '#123', fg: '#ffd479', t1: 'AEROPUERTO', t2: 'INTERNACIONAL' },
  ];
  const a = ads[i % ads.length];
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, a.bg); g.addColorStop(1, '#000');
  x.fillStyle = g; x.fillRect(0, 0, 512, 256);
  x.font = '900 76px Arial'; x.textAlign = 'center'; x.fillStyle = a.fg;
  x.fillText(a.t1, 256, 115);
  x.font = '300 44px Arial';
  x.fillText(a.t2, 256, 175);
  x.strokeStyle = 'rgba(255,255,255,0.4)'; x.lineWidth = 8;
  x.strokeRect(4, 4, 504, 248);
  return c;
}

function makeSkinTone() {
  const c = canvas(64, 64), x = c.getContext('2d');
  noiseFill(x, 64, 64, 'rgb(226,178,148)', 0.03, 400);
  return c;
}

const T = {};
export function buildTextures() {
  T.asphalt = tex(makeAsphalt());
  T.roadLaneH = tex(makeRoadLane(true));
  T.roadLaneV = tex(makeRoadLane(false));
  T.concrete = tex(makeConcrete());
  T.sidewalk = tex(makeSidewalk());
  T.facadeTowerA = tex(makeFacadeTower(0, false));
  T.facadeTowerB = tex(makeFacadeTower(1, false));
  T.facadeTowerA_lit = tex(makeFacadeTower(0, true));
  T.facadeTowerB_lit = tex(makeFacadeTower(1, true));
  T.facadeOffice = tex(makeFacadeOffice());
  T.facadeShop = tex(makeFacadeShop());
  T.houseWall = tex(makeHouseWall());
  T.roofTiles = tex(makeRoofTiles());
  T.sand = tex(makeSand());
  T.grass = tex(makeGrass(false));
  T.swamp = tex(makeGrass(true));
  T.waterNormals = tex(makeWaterNormals(), 1, false);
  T.palmLeaf = tex(makePalmLeaf());
  T.cloud = tex(makeCloud());
  T.skins = [tex(makeSkinTone()), tex(makeSkinTone()), tex(makeSkinTone())];
  T.billboards = [0, 1, 2, 3, 4, 5].map(i => tex(makeBillboard(i)));
  for (const k of ['asphalt', 'roadLaneH', 'roadLaneV', 'concrete', 'sidewalk', 'facadeTowerA', 'facadeTowerB',
    'facadeTowerA_lit', 'facadeTowerB_lit', 'facadeOffice', 'facadeShop', 'houseWall', 'roofTiles',
    'sand', 'grass', 'swamp', 'palmLeaf']) T[k].anisotropy = 16;
  return T;
}
