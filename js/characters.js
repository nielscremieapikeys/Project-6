import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

function mergeStaticInto(parent) {
  const buckets = new Map();
  for (const child of [...parent.children]) {
    if (!child.isMesh || child.isSprite) continue;
    const mat = child.material;
    if (!mat || Array.isArray(mat)) continue;
    child.updateMatrix();
    const geom = child.geometry.clone().applyMatrix4(child.matrix);
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push({ geom, mesh: child });
  }
  for (const [mat, items] of buckets) {
    if (items.length < 2) { items.forEach(i => i.geom.dispose()); continue; }
    const mergedGeom = mergeGeometries(items.map(i => i.geom), false);
    items.forEach(i => i.geom.dispose());
    if (!mergedGeom) continue;
    items.forEach(i => { parent.remove(i.mesh); i.mesh.geometry.dispose(); });
    const mesh = new THREE.Mesh(mergedGeom, mat);
    mesh.castShadow = true;
    parent.add(mesh);
  }
}

const SKINS = [0xe2b294, 0xc98d63, 0x8a5a3a, 0xf0c8a8, 0x6e4428];
const SHIRTS = [0xd0d4da, 0x2a4a7a, 0x8a1e2a, 0x3a6a3e, 0xe0a030, 0x555a66, 0xe8e0d0, 0x7a3a7a];
const PANTS = [0x2a3038, 0x4a4238, 0x3a4a6a, 0x6a6a6a, 0x8a8478];
const HAIRS = [0x1a1208, 0x3a2410, 0x6a4a28, 0x0a0a0a, 0x9a8a70];
const STYLES = ['crop', 'long', 'curly', 'buzz'];

function pick(a) { return a[(Math.random() * a.length) | 0]; }

export function buildHumanoid(scale = 1) {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: pick(SKINS), roughness: 0.55 });
  const shirt = new THREE.MeshStandardMaterial({ color: pick(SHIRTS), roughness: 0.8 });
  const twoTone = Math.random() < 0.45;
  const jacket = twoTone ? new THREE.MeshStandardMaterial({ color: pick(SHIRTS), roughness: 0.75 }) : shirt;
  const pants = new THREE.MeshStandardMaterial({ color: pick(PANTS), roughness: 0.85 });
  const hair = new THREE.MeshStandardMaterial({ color: pick(HAIRS), roughness: 0.9 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x181818, roughness: 0.7 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.62, 0.24), shirt);
  torso.position.y = 1.18;
  torso.geometry = torso.geometry.clone();
  const hip = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.23), pants);
  hip.position.y = 0.82;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 8), skin);
  neck.position.y = 1.53;
  const head = new THREE.Group();
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), skin);
  skull.scale.set(0.9, 1.05, 0.95);
  skull.position.y = 0.1;
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), skin);
  jaw.scale.set(0.85, 0.6, 0.9);
  jaw.position.set(0, 0.045, 0.03);
  const earGeo = new THREE.SphereGeometry(0.03, 6, 5);
  const earL = new THREE.Mesh(earGeo, skin);
  earL.scale.set(0.5, 1, 0.7); earL.position.set(-0.115, 0.1, 0);
  const earR = new THREE.Mesh(earGeo, skin);
  earR.scale.set(0.5, 1, 0.7); earR.position.set(0.115, 0.1, 0);
  const style = pick(STYLES);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 10, 0, Math.PI * 2, 0, Math.PI / 1.7), hair);
  hairCap.position.y = 0.12;
  const hairInner = new THREE.Mesh(new THREE.SphereGeometry(0.132, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), hair);
  hairInner.position.y = 0.125;
  head.add(hairInner, hairCap);
  if (style === 'long') {
    const back = new THREE.Mesh(new THREE.SphereGeometry(0.125, 10, 8, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.5), hair);
    back.scale.set(1, 1.6, 0.8);
    back.position.set(0, 0.04, -0.04);
    head.add(back);
  } else if (style === 'curly') {
    for (let c = 0; c < 4; c++) {
      const curl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), hair);
      curl.position.set((c - 1.5) * 0.07, 0.2 + (c % 2) * 0.03, -0.02 + (c > 1 ? 0.05 : -0.02));
      head.add(curl);
    }
  } else if (style === 'buzz') {
    hairCap.scale.set(1.02, 0.55, 1.02);
    hairCap.position.y = 0.14;
  }
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), dark);
  eyeL.position.set(-0.045, 0.1, 0.115);
  const eyeR = eyeL.clone(); eyeR.position.x = 0.045;
  const browMat = new THREE.MeshStandardMaterial({ color: hair.color.getHex(), roughness: 0.95 });
  const browL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.008, 0.015), browMat);
  browL.position.set(-0.045, 0.135, 0.118);
  const browR = browL.clone(); browR.position.x = 0.045;
  const lips = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.014, 0.012), new THREE.MeshStandardMaterial({ color: 0xa05a4a, roughness: 0.55 }));
  lips.position.set(0, 0.028, 0.118);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.05, 6), skin);
  nose.rotation.x = Math.PI / 2; nose.position.set(0, 0.07, 0.13);
  head.add(jaw, earL, earR, eyeL, eyeR, browL, browR, lips, nose);
  if (Math.random() < 0.3) {
    const shades = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.15, metalness: 0.6, envMapIntensity: 1.6 });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.03), shades);
    bar.position.set(0, 0.1, 0.125);
    const templeL = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.01, 0.1), shades);
    templeL.position.set(-0.08, 0.11, 0.06);
    const templeR = templeL.clone(); templeR.position.x = 0.08;
    head.add(bar, templeL, templeR);
  }
  mergeStaticInto(head);
  head.position.y = 1.56;

  const mkLimb = (mat, len, thick, isLeg) => {
    const pivot = new THREE.Group();
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(thick, len * 0.55, 3, 8), mat);
    upper.position.y = -len / 2;
    upper.castShadow = true;
    pivot.add(upper);
    const end = new THREE.Mesh(isLeg ? new THREE.BoxGeometry(thick * 2.1, 0.08, thick * 3.4) : new THREE.SphereGeometry(thick * 1.1, 8, 6), isLeg ? dark : skin);
    end.position.y = -len;
    pivot.add(end);
    return pivot;
  };
  const lArm = mkLimb(jacket, 0.58, 0.055, false);
  lArm.position.set(-0.27, 1.44, 0);
  const rArm = mkLimb(jacket, 0.58, 0.055, false);
  rArm.position.set(0.27, 1.44, 0);
  const lLeg = mkLimb(pants, 0.82, 0.08, true);
  lLeg.position.set(-0.11, 0.82, 0);
  const rLeg = mkLimb(pants, 0.82, 0.08, true);
  rLeg.position.set(0.11, 0.82, 0);

  if (twoTone) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.4, 0.27), jacket);
    panel.position.y = 1.3;
    g.add(panel);
  }
  g.add(torso, hip, neck, head, lArm, rArm, lLeg, rLeg);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.scale.setScalar(scale);
  return { group: g, head, lArm, rArm, lLeg, rLeg, torso };
}

export function animateWalk(h, t, speedNorm) {
  const sw = Math.sin(t * 9) * 0.85 * speedNorm;
  const cw = Math.cos(t * 9) * 0.5 * speedNorm;
  h.lLeg.rotation.x = sw;
  h.rLeg.rotation.x = -sw;
  h.lArm.rotation.x = -sw * 0.8;
  h.rArm.rotation.x = sw * 0.8;
  h.lArm.rotation.z = 0.06 + Math.abs(cw) * 0.05;
  h.rArm.rotation.z = -0.06 - Math.abs(cw) * 0.05;
  h.torso.rotation.y = cw * 0.08;
  h.head.rotation.y = Math.sin(t * 2.2) * 0.08;
  h.head.position.y = 1.56 + Math.abs(Math.sin(t * 9)) * 0.02 * speedNorm;
}

export function animateIdle(h, t) {
  const br = Math.sin(t * 1.8) * 0.02;
  h.lArm.rotation.x = br; h.rArm.rotation.x = -br;
  h.lLeg.rotation.x = 0; h.rLeg.rotation.x = 0;
  h.torso.rotation.y = Math.sin(t * 0.6) * 0.03;
  h.head.rotation.y = Math.sin(t * 0.4) * 0.25;
  h.head.position.y = 1.56 + br;
}

export function animateSwim(h, t) {
  h.group.rotation.x = 1.2;
  h.lArm.rotation.x = Math.sin(t * 5) * 1.4 - 0.6;
  h.rArm.rotation.x = Math.sin(t * 5 + Math.PI) * 1.4 - 0.6;
  h.lLeg.rotation.x = Math.sin(t * 7) * 0.4;
  h.rLeg.rotation.x = -Math.sin(t * 7) * 0.4;
}

export function animateSit(h) {
  h.lLeg.rotation.x = -1.3; h.rLeg.rotation.x = -1.3;
  h.lArm.rotation.x = -1.1; h.rArm.rotation.x = -1.1;
  h.group.rotation.x = 0;
}
