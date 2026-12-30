// Sunny forest clearing: sky, ground, trees, light.
import * as THREE from './three.module.js';
export function buildStage(scene, renderer, { leaves = 12000, shadow = 2048 } = {}) {
  let s = 11; const R = (a = 0, b = 1) => a + (b - a) * ((s = s * 16807 % 2147483647) / 2147483647);
  const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NoToneMapping;
  scene.fog = new THREE.Fog('#bcd3e4', 12, 40);
  const sky = cv(1024, 1024, x => { const g = x.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, '#1f74c4'); g.addColorStop(.33, '#4c9fdf'); g.addColorStop(.5, '#c6dbe9'); g.addColorStop(1, '#c6dbe9'); x.fillStyle = g; x.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 46; i++) { const u = R(0, 1024), v = R(190, 450), n = 5 + R(0, 7); for (let k = 0; k < n; k++) { const r = R(5, 17), X = u + (k - n / 2) * 9, Y = v + R(-4, 4), q = x.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, 'rgba(255,246,238,.55)'); q.addColorStop(1, 'rgba(255,246,238,0)'); x.fillStyle = q; x.fillRect(X - r, Y - r, 2 * r, 2 * r); } } });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(40, 32, 24), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false })));
  const gt = cv(1024, 1024, x => { x.fillStyle = '#8f7d58'; x.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 11000; i++) { const g = R(); x.fillStyle = g < .45 ? `rgba(${R(104, 160) | 0},${R(136, 178) | 0},52,.62)` : g < .75 ? 'rgba(84,68,46,.30)' : 'rgba(168,146,108,.35)'; const r = R(1, 7); x.beginPath(); x.ellipse(R(0, 1024), R(0, 1024), r, r * R(.3, 1), R(0, 3), 0, 7); x.fill(); } });
  gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(9, 9); gt.anisotropy = 8;
  const gd = new THREE.Mesh(new THREE.CircleGeometry(38, 48), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 })); gd.rotation.x = -Math.PI / 2; gd.receiveShadow = true; scene.add(gd);
  const bark = new THREE.MeshStandardMaterial({ color: '#8a6d55', roughness: 1 }), M = new THREE.Object3D(), put = [], col = new THREE.Color();
  const trees = [[-3.6, -2.6, 1], [3.9, -3, 1.05], [-5.6, -6.5, 1.2], [5.4, -7, 1.2], [-1.9, -11, 1.1], [2.4, -12, 1.2], [-8.5, -11, 1.4], [8.6, -11, 1.4], [0.3, -16, 1.3], [-5, -16, 1.4], [5.4, -17, 1.4]];
  trees.forEach(([x, z, k], ti) => { for (let b = 0; b < 4; b++) { const a = R(0, 6.28), p = [[0, 0], [.1, .8], [.45, 1.7], [.95, 2.6]].map(([r, y]) => new THREE.Vector3(x + Math.cos(a) * r * k + R(-.1, .1), y * k - .05, z + Math.sin(a) * r * k + R(-.1, .1))); const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 14, (.17 - b * .02) * k, 8), bark); m.castShadow = ti < 2; scene.add(m); }
    const n = Math.round(leaves / trees.length * (ti < 4 ? 1.55 : .68)); for (let i = 0; i < n; i++) { const c = i % 9, ca = c * 2.4 + ti, cr = c ? 1.05 : 0, u = R(0, 6.28), w = R(-1, 1), r = .85 * Math.cbrt(R()); put.push([x + (Math.cos(ca) * cr + Math.cos(u) * r * Math.sqrt(1 - w * w)) * k, (2.75 + .35 * Math.sin(c * 1.7) + w * r * .8) * k, z + (Math.sin(ca) * cr + Math.sin(u) * r * Math.sqrt(1 - w * w)) * k, k * R(.9, 1.65) * (ti > 3 ? 1.6 : 1), R(.65, 1.15)]); } });
  for (let i = 0; i < 46; i++) { const a = R(-1, 1) * 2.7 - Math.PI / 2, d = R(2.7, 7), x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > 1.2 || Math.abs(x) < 1.7) continue; for (let j = 0; j < 14; j++) put.push([x + R(-.32, .32), R(.05, .42), z + R(-.3, .3), R(1.6, 2.8), R(.6, 1)]); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, .035, .07, .012, 0, .17, -.012, -.035, .07, .012, 0, .07, 0], 3)); lg.setIndex([0, 1, 4, 1, 2, 4, 2, 3, 4, 3, 0, 4]); lg.computeVertexNormals();
  const im = new THREE.InstancedMesh(lg, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .55 }), put.length); put.forEach(([x, y, z, k, b], i) => { M.position.set(x, y, z); M.rotation.set(R(-1.4, 1.4), R(0, 6.28), R(-1.4, 1.4)); M.scale.setScalar(k); M.updateMatrix(); im.setMatrixAt(i, M.matrix); im.setColorAt(i, col.setHSL(.27 + R(-.025, .02), .62, .33 * b)); }); im.castShadow = true; im.frustumCulled = false; scene.add(im);
  scene.add(new THREE.HemisphereLight('#dcecff', '#a08a62', 2.15));
  const sun = new THREE.DirectionalLight('#fff0d2', 2.7); sun.position.set(2.6, 5.6, 4.4); sun.castShadow = true; sun.shadow.mapSize.set(shadow, shadow); Object.assign(sun.shadow.camera, { left: -3.4, right: 3.4, top: 4, bottom: -2.6, near: .5, far: 16 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .018; scene.add(sun);
  const rim = new THREE.DirectionalLight('#bfe0ff', .9); rim.position.set(-3, 3, -4); scene.add(rim);
  return { sun };
}
