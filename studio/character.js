// Rigged cartoon character in civilian clothes: geometry, skeleton, face shapes and baked animation clips.
import * as THREE from './three.module.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), D = Math.PI / 180;
const C = h => new THREE.Color(h);
const PAL = { line: '#22060f', sole: '#4a2a1a', strap: '#8a4d26', straw: '#e6bf62', strawLo: '#c79a43', band: '#b5322c' };

/* ---------- the family. Every entry is the same rig with its own body, clothes, hair, face and posture ---------- */
export const CAST = {
  kuya: { name: 'Kuya', scale: 1, head: 1, skin: ['#f2b566', '#dd7d2f', '#b9541c'], limb: '#ea9640', hair: 'short', hairCol: '#2a1512', hat: 'straw', warm: .3, idle: { m: [0, 0, 0, 0, .5], br: [0, .2] },
    top: { tex: 'camisa', base: ['#fffaea', '#f6ecd2', '#e2d3ae'], sleeve: '#f6edd4', roll: '#fffaf0' }, low: { kind: 'trousers', a: '#4468a0', b: '#385a8c', roll: '#8aa8cf' }, neck: 'scarf', neckCol: '#d63f33' },
  bunso: { name: 'Bunso', scale: .64, head: 1.24, skin: ['#f8c078', '#e68b3c', '#c4632a'], limb: '#f0a04c', hair: 'bowl', hairCol: '#2b1410', girth: .06,
    top: { tex: 'sando', base: ['#ffe27a', '#fbd04a', '#e8b432'], sleeve: null }, low: { kind: 'shorts', a: '#d8432f', b: '#c23a28', roll: '#f3f0e6' }, neck: 'trim', neckCol: '#d8432f', face: ['blush', 'plaster', 'gap'],
    pep: 1.35, idle: { h: [0, .735, 0], L: [.44, 1.02, .16], R: [-.44, 1.02, .16], cL: [80, 0, 0], cR: [80, 0, 0], br: [.35, .5], m: [0, 0, 0, 0, .55] } },
  nanay: { name: 'Nanay', scale: .95, head: 1, skin: ['#f8c27c', '#e58c42', '#c1622c'], limb: '#ef9f4e', hair: 'long', hairCol: '#33170f', lip: '#a81f34', warm: .55,
    top: { tex: 'floral', base: ['#ef7f74', '#e76a63', '#d85650'], sleeve: '#e76a63', puff: 1 }, low: { kind: 'skirt', len: .47, tex: 1 }, neck: 'trim', neckCol: '#fff3e0', face: ['lashes', 'blush'],
    idle: { R: [-.335, .90, .02], pR: [-1, -.1, -.5], cR: [70, 0, 0], br: [.15, .2], hr: [0, 0, 2], m: [0, 0, 0, 0, .7] } },
  tatay: { name: 'Tatay', scale: 1.06, head: .96, skin: ['#e2a05a', '#c26a2b', '#95451a'], limb: '#cf7b34', hair: 'short', hairCol: '#2b1a15', hat: 'salakot', girth: .24,
    top: { tex: 'plaid', base: ['#5e9a86', '#4d8674', '#3e6f60'], sleeve: '#4d8674', roll: '#7fb5a2' }, low: { kind: 'trousers', a: '#8a6f4d', b: '#775e40', roll: '#a98d68' }, neck: 'towel', neckCol: '#fdfaf2', face: ['mustache', 'heavy'],
    idle: { L: [.40, .90, .16], R: [-.40, .90, .16], cL: [60, 0, 0], cR: [60, 0, 0], fL: [.26, 0, .04, 32, 0], fR: [-.26, 0, .02, -32, 0], br: [-.1, .1], m: [0, 0, 0, 0, .5] } },
  lola: { name: 'Lola', scale: .84, head: 1.05, skin: ['#efbd84', '#d68b4e', '#ad6034'], limb: '#dd9554', hair: 'bun', hairCol: '#d9d6d2', browCol: '#8d8683', stoop: 20, pep: .75, lip: '#8d2f3c', warm: .55,
    top: { tex: 'lace', base: ['#fffdf6', '#f7f1e6', '#e2d8c8'], sleeve: '#fbf6ec', puff: 1.35 }, low: { kind: 'skirt', len: .60, a: '#6a4a86', b: '#553a6e' }, neck: 'shawl', neckCol: '#b04a78', face: ['glasses', 'wrinkles', 'blush'],
    idle: { h: [0, .73, 0], L: [.10, 1.00, .30], R: [-.10, 1.00, .30], pL: [1, -.3, -.2], pR: [-1, -.3, -.2], cL: [70, 0, 0], cR: [70, 0, 0], fL: [.13, 0, .02, 15, 0], fR: [-.13, 0, -.01, -15, 0], br: [.45, .2], m: [0, 0, 0, 0, .75] } },
  // the joke: "Sino ang pinakamalas?"
  juan: { name: 'Juan', scale: 1, head: 1, skin: ['#f2b566', '#dd7d2f', '#b9541c'], limb: '#ea9640', hair: 'short', hairCol: '#2a1512', warm: .3, idle: { m: [0, 0, 0, 0, .4], br: [.3, .3] },
    top: { tex: 'sando', base: ['#ffe27a', '#fbd04a', '#e8b432'], sleeve: null }, low: { kind: 'trousers', a: '#4468a0', b: '#385a8c', roll: '#8aa8cf' }, neck: 'trim', neckCol: '#d8432f' },
  amerikano: { name: 'Amerikano', scale: 1.08, head: .98, skin: ['#ffdfc0', '#f3bd92', '#cf8b63'], limb: '#f7c8a2', hair: 'side', hairCol: '#c98f35', browCol: '#8a5a20', girth: .08, idle: { br: [-.3, 0], L: [.36, .90, .12], R: [-.36, .90, .12], cL: [50, 0, 0], cR: [50, 0, 0] },
    top: { tex: 'dress', base: ['#f4f9ff', '#dfeaf8', '#c3d3ea'], sleeve: '#e3edf9', roll: '#ffffff' }, low: { kind: 'long', a: '#3d4250', b: '#333845', shoe: '#5a2f1e' }, neck: 'tie', neckCol: '#c22f35', face: ['heavy'] },
  hapon: { name: 'Hapon', scale: .98, head: 1, skin: ['#fcd8a8', '#efb47c', '#c98554'], limb: '#f2bd88', hair: 'short', hairCol: '#17141c', idle: { m: [0, 0, 0, 0, .3], br: [.1, .2] },
    top: { tex: 'gym', base: ['#ffffff', '#f3f6fb', '#d9e0ec'], sleeve: '#fbfcff', roll: '#2f6fb0' }, low: { kind: 'long', a: '#2f6fb0', b: '#285f98', shoe: '#f4f6fa', stripe: 1 }, neck: 'trim', neckCol: '#2f6fb0', face: ['headband'] },
  pedro: { name: 'San Pedro', scale: 1.12, head: 1, skin: ['#f3bd88', '#db8f56', '#b0683a'], limb: '#e2a06a', hair: 'saint', hairCol: '#f1eee9', browCol: '#d8d3cc', warm: .4, idle: { L: [.24, 1.04, .26], pL: [1, -.3, -.2], cL: [60, 0, 0], fL: [.13, 0, .02, 15, 0], fR: [-.13, 0, -.01, -15, 0], br: [.2, .2], m: [0, 0, 0, 0, .4] },
    top: { tex: 'robe', base: ['#fffef8', '#f8f3e4', '#e5dcc4'], sleeve: '#fbf7ea', long: '#e9b93c' }, low: { kind: 'skirt', len: .68, a: '#f7f2e3', b: '#e6dcc2' }, neck: 'sash', neckCol: '#3f78c4', face: ['beard', 'halo', 'keys'] },
  // more cast
  pranses: { name: 'Pranses', scale: 1.04, head: .98, skin: ['#ffe0c2', '#f2bb90', '#cc8660'], limb: '#f6c6a0', hair: 'short', hairCol: '#4a2a1a', browCol: '#3a1f14', idle: { br: [-.25, .1], L: [.36, .90, .12], R: [-.36, .90, .12], cL: [50, 0, 0], cR: [50, 0, 0] },
    top: { tex: 'stripes', base: ['#ffffff', '#f6f7fb', '#dfe4ee'], sleeve: '#f8f9fc', roll: '#27407c' }, low: { kind: 'long', a: '#2b3a5e', b: '#243150', shoe: '#6a3a22' }, neck: 'scarf', neckCol: '#d8342f', face: ['beret', 'curl'] },
  magician: { name: 'Magician', scale: 1.14, head: 1, skin: ['#fbdcb8', '#e6ae84', '#b67a55'], limb: '#ffffff', hair: 'side', hairCol: '#1d1628', browCol: '#1d1628', warm: .5, idle: { L: [.38, .92, .14], R: [-.34, 1.02, .28], cR: [80, 0, 0], br: [-.35, .5], m: [0, 0, 0, 0, .6] },
    top: { tex: 'tux', base: ['#7b3fb5', '#6a33a0', '#4f2480'], sleeve: '#2a1d3d', long: '#ffffff' }, low: { kind: 'long', a: '#2a1d3d', b: '#221733', shoe: '#120c1c' }, neck: 'bow', neckCol: '#f0c04a', face: ['tophat', 'curl', 'goatee', 'cape', 'wand'] },
  hari: { name: 'Hari', scale: 1.16, head: 1.02, skin: ['#f0b878', '#d98a48', '#a95c28'], limb: '#e09a58', hair: 'short', hairCol: '#3a2a26', browCol: '#2c1d1a', girth: .12, warm: .4, idle: { L: [.36, .90, .12], R: [-.36, .90, .12], cL: [70, 0, 0], cR: [70, 0, 0], br: [-.55, .1], m: [0, 0, 0, 0, .2] },
    top: { tex: 'robe', base: ['#8f2550', '#7d1d44', '#5c1230'], sleeve: '#8f2550', long: '#f0c04a' }, low: { kind: 'long', a: '#4a2a72', b: '#3d2160', shoe: '#c9962e' }, neck: 'sash', neckCol: '#f0c04a', face: ['crown', 'heavy', 'curl', 'goatee', 'cape'] },
  kawal: { name: 'Kawal', scale: 1.06, head: .98, skin: ['#e8ad6a', '#cc7c3c', '#9c5222'], limb: '#d68c4a', hair: 'short', hairCol: '#2a1a14', warm: .3, idle: { R: [-.55, 1.06, .24], pR: [-.2, -.2, -1], cR: [80, 0, 0], L: [.34, .90, .06], cL: [60, 0, 0], br: [-.6, 0], m: [0, 0, 0, 0, .1] },
    top: { tex: 'robe', base: ['#3f78b4', '#336699', '#254d78'], sleeve: '#3f78b4', roll: '#f0c04a' }, low: { kind: 'long', a: '#5a4030', b: '#4c3527', shoe: '#33241c' }, neck: 'trim', neckCol: '#f0c04a', face: ['helm', 'mustache', 'spear'] },
  doktor: { name: 'Doktor', scale: 1.10, head: 1, skin: ['#f4c48c', '#dc9558', '#ad6738'], limb: '#e6a468', hair: 'side', hairCol: '#8d9099', browCol: '#6d7079', warm: .3, idle: { L: [.36, .90, .12], R: [-.12, 1.02, .30], pR: [-1, -.3, -.2], cR: [60, 0, 0], cL: [60, 0, 0], br: [-.1, .3], m: [0, 0, 0, 0, .25] },
    top: { tex: 'coat', base: ['#ffffff', '#f4f8fb', '#d7e1ea'], sleeve: '#f8fbfd', long: '#dfe8ef' }, low: { kind: 'long', a: '#3f6f8f', b: '#355f7b', shoe: '#3a2a22' }, neck: 'tie', neckCol: '#2f8f83', face: ['glasses', 'mustache', 'scope'] } };
export const FAMILY = ['kuya', 'bunso', 'nanay', 'tatay', 'lola'], JOKE = ['pedro', 'amerikano', 'hapon', 'juan'];


const HA = .40, HB = .42, HC = .385, HN = 2.6;
const zAt = (x, y) => HC * Math.pow(Math.max(.02, 1 - Math.abs(x / HA) ** HN - Math.abs(y / HB) ** HN), 1 / HN);

function blob(a, b, c, n = 2, seg = 24) {               // superellipsoid with analytic normals
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * .7)), p = g.attributes.position, q = g.attributes.normal, v = V();
  const pw = (x, k) => Math.sign(x) * Math.abs(x) ** k;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const r = (Math.abs(v.x / a) ** n + Math.abs(v.y / b) ** n + Math.abs(v.z / c) ** n) ** (-1 / n);
    v.multiplyScalar(r); p.setXYZ(i, v.x, v.y, v.z);
    v.set(pw(v.x / a, n - 1) / a, pw(v.y / b, n - 1) / b, pw(v.z / c, n - 1) / c).normalize(); q.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
function paint(g, f) {                                    // vertex colours from position
  const p = g.attributes.position, a = new Float32Array(p.count * 3), v = V();
  for (let i = 0; i < p.count; i++) f(v.fromBufferAttribute(p, i)).toArray(a, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
}
const std = o => new THREE.MeshStandardMaterial({ roughness: .78, metalness: 0, ...o });
const inkMat = new THREE.MeshBasicMaterial({ color: PAL.line, name: 'ink' });
const flip = g => { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); return g; };
function hull(g, w) {                                     // ink outline: the same shape grown along its normals, turned inside out
  const o = g.clone(), p = o.attributes.position, n = o.attributes.normal;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * w, p.getY(i) + n.getY(i) * w, p.getZ(i) + n.getZ(i) * w);
  const ix = o.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; }
  o.deleteAttribute('uv'); if (o.attributes.color) o.deleteAttribute('color'); return o;
}

/* ---------- mouth shapes. Base = the closed frown the character always falls back to ---------- */
export const MOUTHS = ['A', 'E', 'O', 'M', 'S'];
const MS = {
  base: { w: .060, up: .007, dn: .002, ar: .030, y: 0, te: 0, to: 0, cr: 0 },
  A: { w: .086, up: .046, dn: .070, ar: .012, y: -.006, te: .024, to: .036, cr: 1 },
  E: { w: .090, up: .024, dn: .030, ar: .006, y: 0, te: .020, to: .010, cr: .5 },
  O: { w: .046, up: .042, dn: .052, ar: 0, y: -.004, te: 0, to: .012, cr: 0 },
  M: { w: .054, up: .003, dn: .003, ar: .006, y: 0, te: 0, to: 0, cr: 0 },
  S: { w: .092, up: -.004, dn: .058, ar: -.040, y: -.004, te: .018, to: .024, cr: .8 } };
const MY = -.172;
function mouthPoints(m) {
  const out = [], N = 24, R = 5, cap = s => Math.sqrt(Math.max(0, 1 - s * s));
  const lay = (w, top, bot, off) => { for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) {
    const s = i / N * 2 - 1, a = top(s), b = bot(s), x = w * s, y = MY + m.y + a + (b - a) * j / R; out.push(x, y, zAt(x, y) + off); } };
  const T = s => -m.ar * s * s + m.up * cap(s), B = s => -m.ar * s * s - m.dn * cap(s), k = .012;
  lay(m.w + k, s => -m.ar * s * s + (m.up + k) * cap(s), s => -m.ar * s * s - (m.dn + k) * cap(s), .005);
  lay(m.w, T, B, .008);
  lay(m.w, T, s => Math.max(B(s), T(s) - m.te * cap(s)), .011);
  lay(m.w * .74, s => Math.min(T(s * .74), B(s * .74) + m.to * cap(s)), s => B(s * .74) , .010);
  for (const sg of [-1, 1]) for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) {   // cheek creases
    const s = i / N * 2 - 1, x = sg * (m.w + .022 + .010 * (1 - s * s)) + (j / R - .5) * .006 * m.cr * cap(s), y = MY + .008 + s * .026; out.push(x, y, zAt(x, y) + .005); }
  return out;
}
function mouthMesh(lip, gap) {
  const g = new THREE.BufferGeometry(), base = mouthPoints(MS.base), N = 24, R = 5, L = (N + 1) * (R + 1), ix = [], col = [];
  const cs = [lip || PAL.line, '#6d0f2c', '#ffffff', '#ee7f9d', '#a04a1c', '#a04a1c'].map(C);
  for (let l = 0; l < 6; l++) { for (let i = 0; i < L; i++) cs[l].toArray(col, col.length);
    for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const a = l * L + j * (N + 1) + i, b = a + N + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); } }
  g.setAttribute('position', new THREE.Float32BufferAttribute(base, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix);
  g.setAttribute('normal', new THREE.Float32BufferAttribute(base.map((_, i) => i % 3 == 2 ? 1 : 0), 3));
  g.morphTargetsRelative = true;
  g.morphAttributes.position = MOUTHS.map(k => { const p = mouthPoints(MS[k]), a = new THREE.Float32BufferAttribute(p.map((v, i) => v - base[i]), 3); a.name = k; return a; });
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, name: 'mouth' }));
  m.name = 'mouth'; m.frustumCulled = false; m.updateMorphTargets(); m.morphTargetDictionary = Object.fromEntries(MOUTHS.map((k, i) => [k, i])); return m;
}
function decal(name, cx, cy, outline, color, off = .006) { // flat art wrapped on the head, pivot at its centre
  const n = new THREE.Group(); n.name = name; const cz = zAt(cx, cy); n.position.set(cx, cy, cz);
  const add = (pts, col, o) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))), g = new THREE.ShapeGeometry(s), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, zAt(cx + p.getX(i), cy + p.getY(i)) - cz + o);
    n.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }))); return n; };
  n.addArt = add; add(outline, color, off); return n;
}
const oval = (rx, ry, ox = 0, oy = 0) => Array.from({ length: 28 }, (_, i) => [ox + rx * Math.cos(i / 14 * Math.PI), oy + ry * Math.sin(i / 14 * Math.PI)]);
function browPts(s) { const t = [], b = []; for (let i = 0; i <= 14; i++) { const u = i / 14, x = (u - .5) * .165, y = .036 * Math.sin(Math.PI * Math.min(1, u * .92 + .04)); const th = .024 + .014 * Math.sin(Math.PI * u);
    t.push([s * x, y + th / 2]); b.unshift([s * x, y - th / 2]); } return [...t, ...b]; }

/* ---------- limbs: one tube each, skinned across the joint so elbows and knees bend softly ---------- */
function limb(prof, org, l1, skel, ia, ib, ell = 1) {
  const S = 18, pos = [], col = [], si = [], sw = [], ix = [], rows = [];
  prof.forEach((p, i) => { if (i) { const q = prof[i - 1], n = Math.max(1, Math.ceil(Math.abs(p[0] - q[0]) / .022)); for (let k = 1; k <= n; k++) { const f = k / n; rows.push([q[0] + (p[0] - q[0]) * f, q[1] + (p[1] - q[1]) * f, p[2], q[2]]); } if (p[2] !== q[2]) rows[rows.length - 1][2] = p[2]; } else rows.push([p[0], p[1], p[2]]); });
  rows.forEach(([y, r, c]) => { const cc = C(c), w = THREE.MathUtils.smoothstep(-y, l1 - .055, l1 + .055);
    for (let j = 0; j <= S; j++) { const a = j / S * 2 * Math.PI; pos.push(org.x + Math.sin(a) * r, org.y + y, org.z + Math.cos(a) * r * ell); cc.toArray(col, col.length); si.push(ia, ib, 0, 0); sw.push(1 - w, w, 0, 0); } });
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(ix); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < rows.length; i++) { const a = i * (S + 1), b = a + S; const v = V(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
  return g;
}
// Optional name printed small above every shirt's hem. Empty = plain shirts. Call setShirtName() before buildCharacter().
let TAG = ''; export const setShirtName = n => { TAG = String(n || ''); };
try { const f = new FontFace('Anton', `url(${new URL('./anton.woff2', import.meta.url)})`); await f.load(); document.fonts.add(f); } catch { /* a plain font stands in */ }
function clothTexture(kind, base) {                       // shirt cloth. u = .5 is the centre of the chest
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d'); let s = 7; const R = (a = 0, b = 1) => a + (b - a) * ((s = s * 16807 % 2147483647) / 2147483647);
  const gr = x.createLinearGradient(0, 0, 0, 1024); base.forEach((b, i) => gr.addColorStop([0, .6, 1][i], b)); x.fillStyle = gr; x.fillRect(0, 0, 2048, 1024);
  const L = (w, st, f) => { x.lineWidth = w; x.strokeStyle = st; x.lineJoin = x.lineCap = 'round'; x.beginPath(); f(); x.stroke(); }, dot = (u, v, r, f) => { x.fillStyle = f; x.beginPath(); x.arc(u, v, r, 0, 7); x.fill(); };
  const flower = (u, v, r, f, m) => { for (let i = 0; i < 5; i++) dot(u + Math.cos(i * 1.257) * r, v + Math.sin(i * 1.257) * r, r * .72, f); dot(u, v, r * .6, m); };
  if (kind == 'plaid') { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,235,.16)' : 'rgba(10,40,35,.20)'; x.fillRect(i * 128 + 20, 0, i % 2 ? 22 : 46, 1024); } for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,235,.16)' : 'rgba(10,40,35,.20)'; x.fillRect(0, i * 118 + 20, 2048, i % 2 ? 22 : 46); } }
  if (kind == 'floral') for (let j = 0; j < 7; j++) for (let i = 0; i < 14; i++) { const u = i * 146 + (j % 2) * 73 + R(-16, 16), v = j * 146 + 70 + R(-16, 16); x.fillStyle = '#4f8f5a'; x.beginPath(); x.ellipse(u + 30, v + 24, 22, 9, .7, 0, 7); x.fill(); flower(u, v, 19 + R(0, 6), (i + j) % 3 ? '#fff4e6' : '#ffd25e', (i + j) % 3 ? '#f2b233' : '#c23a2e'); }
  if (kind == 'lace') { for (let i = 0; i < 64; i++) { dot(i * 32 + 16, 940, 9, 'rgba(176,74,120,.55)'); dot(i * 32, 975, 5, 'rgba(176,74,120,.45)'); } for (const u of [880, 1168]) for (let v = 330; v < 800; v += 110) flower(u, v, 15, '#c986a6', '#e9c05a'); }
  if (kind != 'floral') for (let i = 0; i < 20000; i++) { x.fillStyle = R() > .5 ? 'rgba(255,255,255,.09)' : 'rgba(90,60,30,.045)'; R() > .5 ? x.fillRect(R(0, 2048), R(0, 1024), 16, 1.5) : x.fillRect(R(0, 2048), R(0, 1024), 1.5, 16); }
  const ink = { camisa: '#8a6f45', sando: '#a5701a', plaid: '#1e463b', lace: '#a99a86', floral: '#8f2d2f', dress: '#6d82a6', gym: '#7d8ca6', robe: '#a8925c', stripes: '#7d8ca6', tux: '#2c1245' }[kind];
  if (kind == 'camisa') { L(6, ink, () => { x.moveTo(990, 60); x.lineTo(990, 560); x.lineTo(1058, 560); x.lineTo(1058, 60); }); for (let i = 0; i < 4; i++) dot(1024, 178 + i * 98, 12, '#6d4b28'); }
  if (kind == 'plaid') { L(7, ink, () => { x.moveTo(1000, 40); x.lineTo(1000, 1010); }); for (let i = 0; i < 6; i++) dot(1028, 170 + i * 140, 13, '#f3ead2'); }
  if (kind == 'camisa' || kind == 'plaid') { x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(1150, 350, 160, 170); L(6, ink, () => { x.moveTo(1150, 350); x.lineTo(1310, 350); x.lineTo(1310, 490); x.lineTo(1230, 528); x.lineTo(1150, 490); x.closePath(); }); L(4, ink, () => { x.moveTo(1150, 380); x.lineTo(1310, 380); }); }
  if (kind == 'dress') { x.fillStyle = 'rgba(70,110,180,.13)'; for (let i = 0; i < 64; i++) x.fillRect(i * 32, 0, 9, 1024); L(6, ink, () => { x.moveTo(996, 40); x.lineTo(996, 1010); }); for (let i = 0; i < 6; i++) dot(1024, 150 + i * 145, 10, '#8fa3c2'); }
  if (kind == 'gym') { x.fillStyle = '#2f6fb0'; x.fillRect(0, 470, 2048, 74); x.fillStyle = '#7fb2e4'; x.fillRect(0, 560, 2048, 20); }
  if (kind == 'stripes') { x.fillStyle = '#27407c'; for (let i = 0; i < 8; i++) x.fillRect(0, 190 + i * 100, 2048, 46); }
  if (kind == 'coat') { x.fillStyle = '#9fd4e4'; x.beginPath(); x.moveTo(930, 0); x.lineTo(1118, 0); x.lineTo(1024, 430); x.fill(); L(8, ink, () => { x.moveTo(930, 0); x.lineTo(1024, 430); x.lineTo(1118, 0); x.moveTo(1024, 430); x.lineTo(1024, 1010); }); for (let i = 0; i < 3; i++) dot(1056, 520 + i * 150, 13, '#8fa3b2'); L(6, ink, () => { x.rect(1165, 330, 130, 130); }); x.fillStyle = '#e0303a'; x.fillRect(1216, 352, 28, 86); x.fillRect(1187, 381, 86, 28); }
  if (kind == 'tux') { x.fillStyle = '#2a1d3d'; x.fillRect(0, 0, 800, 1024); x.fillRect(1248, 0, 800, 1024); x.fillStyle = '#f0c04a'; x.fillRect(794, 0, 14, 1024); x.fillRect(1240, 0, 14, 1024); for (let i = 0; i < 5; i++) dot(1024, 300 + i * 140, 17, '#f0c04a'); }
  if (kind == 'robe') { x.fillStyle = '#e9b93c'; x.fillRect(985, 0, 16, 1024); x.fillRect(1047, 0, 16, 1024); x.fillRect(0, 962, 2048, 26); }
  if (kind == 'sando') { x.fillStyle = '#d8432f'; x.fillRect(0, 560, 2048, 60); x.fillRect(0, 650, 2048, 24); flower(1024, 420, 34, '#fff', '#d8432f'); }
  if (kind != 'floral') L(5, ink + '66', () => { for (const u of [512, 1536]) { x.moveTo(u, 200); x.lineTo(u, 1010); } }); L(6, ink, () => { x.moveTo(0, 1000); x.lineTo(2048, 1000); });
  L(11, ink + '2c', () => { for (let i = 0; i < 18; i++) { const u = R(540, 1500), v = R(590, 850); x.moveTo(u, v); x.quadraticCurveTo(u + 34, v + 40, u + R(-34, 10), v + 120); } });
  // the shirt name, small, just above the hem in the middle of the front
  if (TAG) { const [col, back, y] = { plaid: ['#fff6dc', '#1e463b', 984], floral: ['#fff6e6', base[2], 984], tux: ['#ffe27a', base[2], 984], robe: ['#7a5a1e', base[2], 948] }[kind] || ['#22060f', base[2], 984]; x.font = '48px Anton, "Arial Narrow", Arial, sans-serif'; x.letterSpacing = '4px'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; x.lineWidth = { lace: 44, robe: 44, floral: 34 }[kind] || 16; x.strokeStyle = back; x.strokeText(TAG, 1024, y); x.fillStyle = col; x.fillText(TAG, 1024, y); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; return t;
}

/* ---------- skeleton ---------- */
const HIP = V(0, .80, 0), L = { sp: .14, ch: .20, nk: .215, hd: .375, sx: .235, sy: .115, ua: .27, fa: .25, tx: .115, th: .355, sh: .355, an: .09 };
/** A soul's halo, to hang over anyone's head */
export function halo(r = .24) { const g = new THREE.Group(); g.name = 'halo'; const a = new THREE.Mesh(new THREE.TorusGeometry(r, .026, 10, 48), new THREE.MeshBasicMaterial({ color: '#ffe06a' })), b = new THREE.Mesh(hull(a.geometry, .011), new THREE.MeshBasicMaterial({ color: '#b9791c' })); a.rotation.x = b.rotation.x = Math.PI / 2 - .16; g.add(a, b); return g; }
export function buildCharacter(id = 'kuya') {
  const S0 = CAST[id], face = new Set(S0.face || []), skirt = S0.low.kind == 'skirt';
  const root = new THREE.Group(); root.name = S0.name; root.scale.setScalar(S0.scale);
  const B = {}, bone = (n, p, x, y, z) => { const b = new THREE.Bone(); b.name = n; b.position.set(x, y, z); (p ? B[p] : root).add(b); B[n] = b; return b; };
  bone('hips', null, ...HIP.toArray()); bone('spine', 'hips', 0, L.sp, 0); bone('chest', 'spine', 0, L.ch, 0); bone('head', 'chest', 0, L.nk, 0); bone('hat', 'head', 0, L.hd, 0);
  for (const [s, k] of [[1, 'L'], [-1, 'R']]) {
    bone('arm' + k, 'chest', s * L.sx, L.sy, 0); bone('fore' + k, 'arm' + k, 0, -L.ua, 0); bone('hand' + k, 'fore' + k, 0, -L.fa, 0);
    bone('fing' + k, 'hand' + k, 0, -.085, 0); bone('tip' + k, 'fing' + k, 0, -.045, 0);
    bone('thigh' + k, 'hips', s * L.tx, -.02, 0); bone('shin' + k, 'thigh' + k, 0, -L.th, 0); bone('foot' + k, 'shin' + k, 0, -L.sh, 0); }
  root.scale.setScalar(1); root.updateMatrixWorld(true);
  const names = Object.keys(B), skel = new THREE.Skeleton(names.map(n => B[n])), ix = n => names.indexOf(n), wp = n => V().setFromMatrixPosition(B[n].matrixWorld);
  const inks = [], shade = m => (m.castShadow = m.receiveShadow = true, m);
  const skinned = (g, mat, w) => { const m = shade(new THREE.SkinnedMesh(g, mat)); m.frustumCulled = false; root.add(m); m.bind(skel, new THREE.Matrix4());
    const o = new THREE.SkinnedMesh(hull(g, w), inkMat); o.frustumCulled = false; root.add(o); o.bind(skel, new THREE.Matrix4()); inks.push(o); };
  const put = (p, g, mat, w, x = 0, y = 0, z = 0, r = [0, 0, 0]) => { const m = shade(new THREE.Mesh(g, mat)); m.position.set(x, y, z); m.rotation.set(...r); (B[p] || p).add(m);
    if (w) { const o = new THREE.Mesh(hull(g, w), inkMat); o.position.copy(m.position); o.rotation.copy(m.rotation); (B[p] || p).add(o); inks.push(o); } return m; };
  const vc = std({ vertexColors: true });

  // shirt
  const topMat = std({ map: clothTexture(S0.top.tex, S0.top.base), roughness: .9 });
  { const pr = [[.722, .0, .0], [.722, .275, .20], [.726, .292, .218], [.75, .284, .212], [.80, .262, .192], [.95, .25, .182], [1.08, .256, .184], [1.18, .262, .182], [1.25, .245, .168], [1.30, .20, .145], [1.335, .145, .118], [1.36, .11, .1], [1.385, .105, .098]];
    const fat = y => 1 + (S0.girth || 0) * Math.exp(-(((y - .86) / .16) ** 2)); pr.forEach(p => { p[2] *= fat(p[0]); p[1] *= 1 + (fat(p[0]) - 1) * .75; });
    const rows = []; pr.forEach((p, i) => { if (!i) return rows.push(p); const q = pr[i - 1], n = Math.max(1, Math.ceil((p[0] - q[0]) / .03)); for (let k = 1; k <= n; k++) rows.push(p.map((v, j) => q[j] + (v - q[j]) * k / n)); });
    const S = 40, pos = [], uv = [], si = [], sw = [], id = [];
    rows.forEach(([y, a, c]) => { const y0 = .80, w = [0, 0, 0]; const sp = THREE.MathUtils.smoothstep(y, .80, .98), ch = THREE.MathUtils.smoothstep(y, 1.02, 1.18); w[0] = 1 - sp; w[1] = sp * (1 - ch); w[2] = sp * ch;
      for (let j = 0; j <= S; j++) { const t = (j / S - .5) * 2 * Math.PI, wob = y < .76 ? 1 + .02 * Math.sin(t * 6) : 1; pos.push(Math.sin(t) * a * wob, y, Math.cos(t) * c * wob); uv.push(j / S, (y - .722) / .663); si.push(ix('hips'), ix('spine'), ix('chest'), 0); sw.push(...w, 0); } });
    for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; id.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(id); g.computeVertexNormals();
    skinned(g, topMat, .013);
    const sc = std({ color: S0.neckCol, roughness: .85 }), ring = (R0, r0, y, z, rx = .16, sy = 1) => put('chest', new THREE.TorusGeometry(R0, r0, 10, 32), sc, .009, 0, y, z, [Math.PI / 2 + rx, 0, 0]).scale.set(1, sy, 1);
    if (S0.neck == 'trim') ring(.122, .018, .192, .010);
    if (S0.neck == 'scarf') { ring(.122, .036, .190, .010); put('chest', blob(.034, .030, .028, 2.4), sc, .008, .012, .150, .150); put('chest', blob(.030, .066, .012, 1.7), sc, .008, -.022, .085, .176, [-.12, 0, -.34]); put('chest', blob(.028, .056, .012, 1.7), sc, .008, .044, .092, .172, [-.12, 0, .42]); }
    if (S0.neck == 'bow') { const wh = std({ color: '#ffffff' }); put('chest', new THREE.TorusGeometry(.120, .030, 10, 32), wh, .009, 0, .194, .008, [Math.PI / 2 + .12, 0, 0]); for (const q of [-1, 1]) put('chest', blob(.062, .046, .022, 2.4), sc, .008, q * .058, .150, .165, [-.1, 0, q * .22]); put('chest', blob(.022, .026, .026, 2.4), sc, .008, 0, .150, .178); }
    if (S0.neck == 'tie') { const wh = std({ color: '#ffffff' }); put('chest', new THREE.TorusGeometry(.120, .030, 10, 32), wh, .009, 0, .194, .008, [Math.PI / 2 + .12, 0, 0]); for (const q of [-1, 1]) put('chest', blob(.050, .030, .012, 2.6), wh, .007, q * .052, .158, .135, [-.5, q * .3, q * -.55]);
      put('chest', blob(.026, .024, .018, 3), sc, .007, 0, .150, .152); put('chest', blob(.030, .125, .011, 2.2), sc, .008, .004, .020, .190, [-.05, 0, .03]); }
    if (S0.neck == 'sash') { ring(.124, .024, .190, .008); const g = new THREE.TorusGeometry(1, .16, 8, 48), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), rr = Math.hypot(x, y), a = Math.atan2(x, y), k = 1 + (rr - 1) * .10; q.setXYZ(i, Math.sin(a) * .272 * k, z * .30 + .015 - Math.sin(a) * .17, Math.cos(a) * .205 * k); } put('chest', flip(g), sc, .009); }
    if (S0.neck == 'towel') { ring(.128, .040, .188, -.004, .10); for (const q of [-1, 1]) { put('chest', blob(.046, .135, .016, 4.5), sc, .009, q * .105, .045, .183, [-.10, 0, q * .10]); put('chest', blob(.047, .010, .019, 5), std({ color: '#5b8fd0' }), 0, q * .117, -.055, .197, [-.10, 0, q * .10]); } }
    if (S0.neck == 'shawl') { const g = new THREE.LatheGeometry([[.10, .215], [.16, .205], [.25, .150], [.315, .06], [.325, -.02], [.318, -.03]].map(v => new THREE.Vector2(...v)), 40), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const z = q.getZ(i), a = Math.max(0, z / .32), k = Math.max(0, .06 - Math.abs(q.getX(i))) / .06; q.setXYZ(i, q.getX(i) * 1.02, q.getY(i) - a * .05 * (1 - k) + (q.getY(i) < .05 ? k * a * .10 : 0), z * .80 + .006); } g.computeVertexNormals(); sc.side = THREE.DoubleSide; put('chest', g, sc, .010);
      put('chest', blob(.026, .026, .014, 2), std({ color: '#f0c64f', metalness: .4, roughness: .35 }), .007, 0, .085, .235); } }
  // seat under the shirt, so wide lunges stay clothed; skirts are one cone that follows both legs
  put('hips', blob(.222 * (1 + (S0.girth || 0) * .5), .115, .172 * (1 + (S0.girth || 0) * .5), 2.6), skirt ? topMat : std({ color: S0.low.a, roughness: .9 }), .011, 0, -.055, 0);
  if (skirt) { const S = 48, N = 18, y0 = .80, pos = [], uv = [], si = [], sw = [], id = [], sm = THREE.MathUtils.smoothstep; for (let i = 0; i <= N; i++) { const f = i / N, y = y0 - S0.low.len * f, R0 = .212 + .165 * f ** .85; for (let j = 0; j <= S; j++) { const t = (j / S - .5) * 2 * Math.PI, w = 1 + .045 * f * Math.sin(t * 9), X = Math.sin(t) * R0 * w; pos.push(X, y, Math.cos(t) * R0 * .82 * w); uv.push(j / S * 1.0, 1 - f * .9);
        const l = sm(X / R0, -.75, .75), th = sm(f * S0.low.len, .02, .30) * .50, kn = sm(f * S0.low.len, .36, .62) * .25; si.push(ix('hips'), ix('thighL'), ix('thighR'), ix(l > .5 ? 'shinL' : 'shinR')); const sh = th * kn * Math.abs(l * 2 - 1); sw.push(1 - th, (th - sh) * l, (th - sh) * (1 - l), sh); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < S; j++) { const a = i * (S + 1) + j, b = a + S + 1; id.push(a, b, a + 1, b, b + 1, a + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(id); g.computeVertexNormals();
    let m = topMat; if (!S0.low.tex) { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); x.fillStyle = S0.low.a; x.fillRect(0, 0, 1024, 512); for (let i = 0; i < 18; i++) { x.fillStyle = i % 2 ? S0.low.b : 'rgba(255,220,250,.07)'; x.fillRect(i * 57, 0, 26, 512); } x.fillStyle = '#e8c15a'; x.fillRect(0, 440, 1024, 10); x.fillRect(0, 462, 1024, 4); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; m = std({ map: t }); }
    const m2 = m.clone(); m2.side = THREE.DoubleSide; skinned(g, m2, .012); }
  // limbs
  for (const [s, k] of [[1, 'L'], [-1, 'R']]) {
    const cl = S0.top.sleeve, cu = S0.top.roll, sk = S0.limb, sk2 = '#' + C(sk).lerp(C(S0.skin[1]), .5).getHexString(), fore = [[-.36, .057, sk], [-.45, .052, sk], [-.53, .047, sk], [-.535, .002, sk]], pf = S0.top.puff;
    const lc = S0.top.long, arm = lc ? [[.072, .002, cl], [.06, .045, cl], [.03, .082, cl], [-.02, .094, cl], [-.14, .092, cl], [-.27, .090, cl], [-.36, .100, cl], [-.45, .118, cl], [-.451, .124, lc], [-.475, .123, lc], [-.476, .05, sk2], [-.53, .047, sk], [-.535, .002, sk]] : !cl ? [[.055, .002, sk], [.04, .040, sk], [.01, .062, sk], [-.05, .066, sk], [-.27, .060, sk2], ...fore] : pf ? [[.075, .002, cl], [.065, .05, cl], [.03, .088 * pf, cl], [-.04, .104 * pf, cl], [-.10, .106 * pf, cl], [-.145, .096 * pf, cl], [-.15, .104 * pf, S0.neckCol], [-.17, .100 * pf, S0.neckCol], [-.171, .058, sk2], ...fore]
      : [[.072, .002, cl], [.06, .045, cl], [.03, .078, cl], [-.02, .09, cl], [-.12, .089, cl], [-.165, .091, cl], [-.166, .100, cu], [-.18, .107, cu], [-.20, .101, cu], [-.215, .107, cu], [-.235, .101, cu], [-.25, .106, cu], [-.265, .097, cu], [-.266, .058, sk2], ...fore];
    skinned(limb(arm, wp('arm' + k), L.ua, skel, ix('arm' + k), ix('fore' + k)), vc, .011);
    const tr = S0.low.a, tl = S0.low.b, rl = S0.low.roll, shin = [[-.56, .055, sk], [-.62, .049, sk], [-.68, .043, sk], [-.72, .042, sk], [-.73, .002, sk]];
    const lg = skirt ? [[.03, .02, sk], [0, .05, sk], [-.3, .052, sk], ...shin] : S0.low.kind == 'long' ? [[.04, .03, tr], [.0, .092, tr], [-.08, .104, tr], [-.2, .096, tr], [-.35, .086, tl], [-.5, .080, tl], [-.62, .080, tl], [-.665, .084, tl], [-.675, .076, tl], [-.70, .05, tl]] : S0.low.kind == 'shorts' ? [[.04, .03, tr], [.0, .098, tr], [-.1, .112, tr], [-.24, .118, tl], [-.241, .122, rl], [-.262, .121, rl], [-.263, .066, sk2], [-.36, .062, sk], [-.45, .062, sk], ...shin]
      : [[.04, .03, tr], [.0, .092, tr], [-.08, .104, tr], [-.2, .098, tr], [-.32, .092, tl], [-.46, .090, tl], [-.461, .098, rl], [-.475, .106, rl], [-.495, .100, rl], [-.51, .106, rl], [-.528, .098, rl], [-.529, .056, sk2], ...shin];
    skinned(limb(lg, wp('thigh' + k), L.th, skel, ix('thigh' + k), ix('shin' + k)), vc, .011);
    if (S0.low.stripe) for (const [b, y, l] of [['thigh', -.19, .16], ['shin', -.15, .15]]) put(b + k, blob(.006, l, .016, 5, 10), std({ color: '#fff' }), 0, s * (b == 'thigh' ? .094 : .078), y, 0);
    if (S0.low.shoe) { const sh = std({ color: S0.low.shoe, roughness: .45 }), wh = S0.low.stripe; put('foot' + k, blob(.062, .055, .068, 3), sh, .010, 0, -.010, -.008); put('foot' + k, blob(.070, .048, .130, 2.6), sh, .010, 0, -.040, .055); put('foot' + k, blob(.076, .016, .140, 3.2), std({ color: wh ? '#2f6fb0' : '#24120b' }), .008, 0, -.078, .052);
      for (let i = 0; i < 3; i++) put('foot' + k, blob(.028, .006, .007, 2, 10), std({ color: wh ? '#2f6fb0' : '#c9a37c' }), 0, 0, .012 - i * .012, .070 + i * .024); } else {
    const sn = std({ color: S0.limb, roughness: .6 }), so = std({ color: PAL.sole }), sr = std({ color: PAL.strap, roughness: .5 });
    put('foot' + k, blob(.050, .050, .058, 2.4), sn, .010, 0, -.016, -.012); put('foot' + k, blob(.061, .034, .110, 2.6), sn, .010, 0, -.042, .052);
    for (let i = 0; i < 4; i++) put('foot' + k, blob(.0165 - i * .0012, .017, .022, 2.2, 12), sn, .006, -s * (.040 - i * .027), -.050, .158 - i * .009);
    put('foot' + k, blob(.078, .016, .148, 3), so, .008, 0, -.080, .050);
    for (const [z, h, w] of [[.088, -.022, .068], [.022, .004, .063]]) { const t = new THREE.TorusGeometry(1, .16, 8, 24, Math.PI), q = t.attributes.position; for (let i = 0; i < q.count; i++) q.setXYZ(i, q.getX(i) * w, q.getY(i) * (h + .072), q.getZ(i) * .085); t.computeVertexNormals(); put('foot' + k, t, sr, .006, 0, -.074, z); }
    }
    // hand: palm, thumb, and four fingers on two curl joints
    const gl = std({ color: S0.limb, roughness: .6 });
    put('hand' + k, blob(.046, .034, .046, 2.2), gl, .010, 0, .004, 0); put('hand' + k, blob(.036, .058, .054, 2.6), gl, .010, 0, -.05, 0);
    put('hand' + k, blob(.021, .042, .022, 2.2), gl, .009, -s * .008, -.058, .058, [-.62, 0, 0]);
    for (let i = 0; i < 4; i++) { const z = (1.5 - i) * .0255, l = [.034, .038, .037, .031][i]; put('fing' + k, blob(.019, l, .0165, 2.3, 14), gl, .009, 0, -.018, z); put('tip' + k, blob(.0175, l * .85, .0155, 2.2, 14), gl, .009, 0, -.016, z); }
  }
  // head, hair, ear-side ink
  const H = new THREE.Group(); H.name = 'skull'; H.position.set(0, L.hd, 0); B.head.add(H);
  { const [hi, lo, dk] = S0.skin.map(C), g = paint(blob(HA, HB, HC, HN, 56), p => { const d = Math.hypot(p.x / HA * .95, (p.y - .02) / HB), c = hi.clone().lerp(lo, THREE.MathUtils.smoothstep(d, .05, .85)); return c.lerp(dk, THREE.MathUtils.smoothstep(d, .8, 1.1) * .6).multiplyScalar(1.16); });
    const hm0 = put(H, g, std({ vertexColors: true, roughness: .55 }), 0); hm0.name = 'face'; hm0.receiveShadow = false;           // the face never goes dark under a brim
    const o = new THREE.Mesh(hull(g, .030), inkMat); o.position.set(0, -.012, -.016); H.add(o); inks.push(o);
    // hair: a shell over the skull, trimmed by a hairline
    const SM = THREE.MathUtils, line = { side: (x, z) => SM.lerp(-.04, .235 - x * .16, SM.smoothstep(z, .0, .18)), saint: (x, z) => SM.lerp(-.16, .29 - x * x * 1.4, SM.smoothstep(z, .0, .18)), short: (x, z) => THREE.MathUtils.lerp(-.06, .20 + .022 * Math.cos(x * 24), THREE.MathUtils.smoothstep(z, -.05, .2)), bowl: (x, z) => THREE.MathUtils.lerp(-.12, .195 + .014 * Math.cos(x * 40), THREE.MathUtils.smoothstep(z, .02, .16)), long: (x, z) => THREE.MathUtils.lerp(-.2, .31 - Math.sqrt((x - .08) ** 2 + .0012) * .55, THREE.MathUtils.smoothstep(z, .02, .17)), bun: (x, z) => THREE.MathUtils.lerp(-.08, .285 - Math.sqrt(x * x + .003) * .42, THREE.MathUtils.smoothstep(z, .02, .17)) }[S0.hair];
    const hs = blob(HA * 1.0 + .022, HB + .022, HC + .022, HN, 96), q = hs.attributes.position, nn = hs.attributes.normal, id = [], ii = hs.index.array, m = std({ color: S0.hairCol, roughness: .55, side: THREE.DoubleSide }), v = V();
    const la = HA + .022, lb = HB + .022, lc = HC + .022, need = i => line(q.getX(i), q.getZ(i)), low = i => q.getY(i) < need(i), keep = [];
    for (let i = 0; i < ii.length; i += 3) if (!(low(ii[i]) && low(ii[i + 1]) && low(ii[i + 2]))) keep.push(ii[i], ii[i + 1], ii[i + 2]);
    for (const i of new Set(keep)) if (low(i)) { const y = need(i), x = q.getX(i), z = q.getZ(i), k = Math.pow(Math.max(.001, 1 - Math.abs(y / lb) ** HN) / (Math.abs(x / la) ** HN + Math.abs(z / lc) ** HN), 1 / HN); q.setXYZ(i, x * k, y, z * k); }   // slide the edge onto the hairline so it is clean
    id.push(...keep); hs.setIndex(id); put(H, hs, m, 0);
    const io = new THREE.Mesh(hull(hs, .014), inkMat); io.position.set(0, .004, -.010); H.add(io); inks.push(io);
    if (S0.hair == 'short') [[0, .02, .45], [.055, .03, -.15], [-.05, -.01, .95]].forEach(([x, z, a]) => put(H, blob(.026, .085, .026, 1.7, 14), m, .009, x, .455, z, [0, 0, a]));
    if (S0.hair == 'side') { [[-.20, .30, .27, .16, .5], [-.05, .375, .27, .19, .18], [.12, .37, .25, .15, -.2]].forEach(([x, y, z, w, a]) => put(H, blob(w, .075, .12, 2.1, 20), m, .012, x, y, z, [-.35, 0, a])); }
    if (S0.hair == 'saint') for (const q of [-1, 1]) put(H, blob(.075, .19, .14, 2.3, 20), m, .012, q * .385, -.13, -.07);
    if (S0.hair == 'bowl') [[.02, -.03, -.35], [-.03, -.05, .3]].forEach(([x, z, a]) => put(H, blob(.022, .075, .022, 1.7, 14), m, .009, x, .465, z, [0, 0, a]));
    if (S0.hair == 'long') { put(H, blob(.445, .40, .235, 2.8, 36), m, .016, 0, -.09, -.185); const f = std({ color: '#fff6ec' }); for (let i = 0; i < 5; i++) put(H, blob(.032, .032, .014, 2, 14), f, .006, .352 + Math.cos(i * 1.257) * .04, .185 + Math.sin(i * 1.257) * .04, .262, [0, .8, 0]); put(H, blob(.024, .024, .018, 2, 14), std({ color: '#f2b233' }), .004, .358, .185, .272); }
    if (S0.hair == 'bun') { put(H, blob(.150, .125, .145, 2.2, 28), m, .013, 0, .485, -.10); put(H, new THREE.TorusGeometry(.105, .022, 8, 24), std({ color: S0.neckCol }), .006, 0, .415, -.09, [Math.PI / 2 + .1, 0, 0]); } }
  // face art
  const F = {}, bc = S0.browCol || PAL.line, heavy = face.has('heavy') ? 1.22 : 1, arc = (w, h, th) => { const t = [], b = []; for (let i = 0; i <= 12; i++) { const u = i / 6 - 1, y = h * (1 - u * u), e = th * Math.sqrt(1 - u * u) + .0006; t.push([u * w, y + e]); b.unshift([u * w, y - e]); } return [...t, ...b]; };
  for (const [s, k] of [[1, 'L'], [-1, 'R']]) {
    const e = F['eye' + k] = decal('eye' + k, s * .115, -.028, oval(.041, .062), PAL.line); e.addArt(oval(.0155, .019, -.012, .024), '#fff', .010); e.addArt(oval(.0075, .009, .013, -.022), '#fff', .010);
    if (face.has('lashes')) for (const [a, l] of [[.95, .036], [.45, .032]]) { const x = s * Math.sin(1.57 - a) * .040, y = Math.cos(1.57 - a) * .060, dx = s * Math.cos(a * .8) * l, dy = Math.sin(a * .8) * l; e.addArt([[x - dy * .22, y + .007], [x + dx, y + dy], [x + dy * .1, y - .009]], PAL.line, .007); }
    F['brow' + k] = decal('brow' + k, s * .125, .092, browPts(s).map(([x, y]) => [x * (S0.lip ? .92 : 1), y * heavy * (S0.lip ? .85 : 1)]), bc, .013);
    const skc = f => '#' + C(S0.skin[0]).lerp(C(f), .42).getHexString();
    if (face.has('blush')) H.add(decal('blush' + k, s * .225, -.125, oval(.042, .026), skc('#ee4a3a'), .003));
    if (face.has('wrinkles')) { H.add(decal('crow' + k, s * .118, -.118, arc(.042, -.012, .0032), S0.skin[2], .004)); H.add(decal('laugh' + k, s * .155, -.185, arc(.030, -.012, .003).map(([x, y]) => [y * s * 1.2, x * 1.2]), S0.skin[2], .004)); H.add(decal('brow2' + k, s * .07, .168, arc(.05, .008, .003), S0.skin[2], .003)); } }
  if (face.has('mustache')) H.add(decal('mustache', 0, -.108, [...Array(21)].map((_, i) => { const u = i / 10 - 1; return [u * .105, (.024 * (1 - Math.abs(u)) - .026 * u * u) + .014 * Math.sin(Math.abs(u) * 3.1)]; }).concat([...Array(21)].map((_, i) => { const u = 1 - i / 10; return [u * .105, -.022 * (1 - Math.abs(u)) * (Math.abs(u) > .08 ? 1 : .5) - .034 * u * u]; })), S0.hairCol, .012));
  if (face.has('beard')) { const m = std({ color: S0.hairCol, roughness: .7, side: THREE.DoubleSide }), g = blob(HA + .040, HB + .045, HC + .040, HN, 80), q = g.attributes.position, ii = g.index.array, id = [], ln = x => -.268 + .62 * Math.max(0, Math.abs(x) - .11);
    const lo = i => q.getY(i) < ln(q.getX(i)) && q.getZ(i) > -.05; for (let i = 0; i < ii.length; i += 3) if (lo(ii[i]) || lo(ii[i + 1]) || lo(ii[i + 2])) id.push(ii[i], ii[i + 1], ii[i + 2]); for (const i of new Set(id)) if (!lo(i) && q.getZ(i) > -.05) { const y = ln(q.getX(i)), x = q.getX(i), z = q.getZ(i), k = Math.pow(Math.max(.001, 1 - Math.abs(y / (HB + .045)) ** HN) / (Math.abs(x / (HA + .040)) ** HN + Math.abs(z / (HC + .040)) ** HN), 1 / HN); q.setXYZ(i, x * k, y, z * k); } g.setIndex(id);
    put(H, g, m, .012); put(H, blob(.20, .20, .12, 1.8, 28), m, .013, 0, -.48, .22, [-.12, 0, 0]);
    H.add(decal('mustache', 0, -.100, [...Array(21)].map((_, i) => { const u = i / 10 - 1; return [u * .150, .026 * (1 - Math.abs(u)) - .040 * u * u + .018 * Math.sin(Math.abs(u) * 3.1)]; }).concat([...Array(21)].map((_, i) => { const u = 1 - i / 10; return [u * .150, -.018 * (1 - Math.abs(u)) - .058 * u * u]; })), S0.hairCol, .014)); }
  if (face.has('halo')) { const h = halo(); h.position.y = .68; H.add(h); }
  if (face.has('headband')) { const g = new THREE.TorusGeometry(1, .07, 8, 56), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), rr = Math.hypot(x, y), a = Math.atan2(x, y), k = 1 + (rr - 1) * .5, u = Math.abs(Math.sin(a)) ** HN, w = Math.abs(Math.cos(a)) ** HN, R0 = Math.pow(1 - Math.abs(.205 / HB) ** HN, 1 / HN) * Math.pow(u / HA ** HN + w / HC ** HN, -1 / HN) + .046; q.setXYZ(i, Math.sin(a) * R0 * k, .205 + z * .62, Math.cos(a) * R0 * k); } put(H, flip(g), std({ color: '#f7f9fd' }), .008);
    for (const a of [-.35, .3]) put(H, blob(.030, .10, .012, 3), std({ color: '#f7f9fd' }), .007, a * .12 + .04, .10, -.43, [.25, 0, a]); }
  if (face.has('keys')) { const k = new THREE.Group(); k.name = 'keys'; k.position.set(0, -.075, .02); B.handL.add(k); const gm = std({ color: '#f0bf3f', metalness: .55, roughness: .3 }); put(k, new THREE.TorusGeometry(.065, .010, 8, 28), gm, .006, 0, -.05, 0); [[-.35, .19], [.25, .23]].forEach(([a, l]) => { const g = new THREE.Group(); g.position.y = -.11; g.rotation.z = a; k.add(g); put(g, new THREE.TorusGeometry(.034, .012, 8, 20), gm, .005, 0, -.03, 0); put(g, blob(.011, l / 2, .011, 4, 10), gm, .005, 0, -.06 - l / 2, 0); put(g, blob(.034, .012, .010, 4, 10), gm, .005, .028, -.05 - l, 0); put(g, blob(.026, .010, .010, 4, 10), gm, .005, .022, -.015 - l, 0); }); }
  if (face.has('curl')) { const n = 24, up = u => .012 * (1 - Math.abs(u)) + .075 * Math.abs(u) ** 3.2, th = u => .030 * (1 - Math.abs(u) ** 1.6) + .007; H.add(decal('mustache', 0, -.112, [...Array(n + 1)].map((_, i) => { const u = i / n * 2 - 1; return [u * .135, up(u) + th(u) * .5]; }).concat([...Array(n + 1)].map((_, i) => { const u = 1 - i / n * 2; return [u * .135, up(u) - th(u) * .5 - .010 * (Math.abs(u) > .06 ? 1 : 0)]; })), S0.browCol, .013)); }
  if (face.has('goatee')) H.add(decal('goatee', 0, -.300, [[-.040, .022], [0, .012], [.040, .022], [.022, -.030], [0, -.070], [-.022, -.030]], S0.hairCol, .013));
  if (face.has('beret')) { const m = std({ color: '#c62f36', roughness: .9 }), g = new THREE.Group(); g.name = 'beret'; g.position.set(.045, .425, -.02); g.rotation.set(-.10, 0, -.17); H.add(g); put(g, blob(.375, .040, .365, 2.4, 36), std({ color: '#9c2028', roughness: .9 }), .011, -.03, -.035, 0); put(g, blob(.455, .095, .43, 2.2, 40), m, .013, .03, .045, 0); put(g, blob(.013, .045, .013, 2.5, 10), m, .007, .03, .155, 0, [0, 0, -.2]); }
  if (face.has('tophat')) { const g = new THREE.Group(); g.name = 'tophat'; g.position.set(0, .40, -.02); g.rotation.set(-.08, 0, .09); H.add(g); const m = std({ color: '#2a1d3d', roughness: .6 }), C1 = (a, b, h, y, mt, w) => put(g, new THREE.CylinderGeometry(a, b, h, 40), mt, w, 0, y, 0); C1(.545, .545, .035, .02, m, .012); C1(.37, .32, .50, .28, m, .013); C1(.332, .326, .10, .095, std({ color: '#f0c04a', roughness: .5 }), 0); put(g, blob(.05, .05, .02, 2, 16), std({ color: '#d8342f' }), .006, 0, .098, .335); }
  if (face.has('cape')) { const g = new THREE.CylinderGeometry(.255, .56, .92, 36, 5, true, Math.PI / 2 - .35, Math.PI + .7), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const f = .5 - q.getY(i) / .92, a = Math.atan2(q.getX(i), q.getZ(i)), w = 1 + .05 * f * Math.sin(a * 11); q.setXYZ(i, q.getX(i) * w, q.getY(i), q.getZ(i) * w * .80 - .02); } g.computeVertexNormals(); put('chest', g, std({ color: '#2a1d3d', roughness: .8 }), .012, 0, -.28, 0); const g2 = g.clone(); g2.scale(.985, 1, .985); put('chest', g2, std({ color: '#c2264a', roughness: .8, side: THREE.BackSide }), 0, 0, -.28, 0);
    const c = new THREE.CylinderGeometry(.40, .20, .20, 30, 1, true, Math.PI / 2 - .1, Math.PI + .2); c.scale(1, 1, .85); put('chest', c, std({ color: '#c2264a', side: THREE.DoubleSide }), 0, 0, .25, 0); }
  if (face.has('wand')) { const g = new THREE.Group(); g.name = 'wand'; g.position.set(0, -.085, .02); g.rotation.x = Math.PI / 2 - .25; B.handR.add(g); put(g, new THREE.CylinderGeometry(.013, .017, .46, 12), std({ color: '#1d1628' }), .006, 0, .16, 0); put(g, new THREE.CylinderGeometry(.018, .018, .08, 12), std({ color: '#ffffff' }), .006, 0, .40, 0); }
  if (face.has('crown')) { const g = new THREE.Group(); g.name = 'crown'; g.position.set(0, .40, -.02); g.rotation.set(-.06, 0, .05); H.add(g); const m = std({ color: '#f3c23c', metalness: .3, roughness: .35 }); put(g, new THREE.CylinderGeometry(.34, .315, .14, 40), m, .013, 0, .05, 0); put(g, blob(.29, .13, .29, 2.2, 30), std({ color: '#b3202a', roughness: .9 }), .008, 0, .14, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI + .39, x = Math.sin(a) * .325, z = Math.cos(a) * .325; put(g, new THREE.ConeGeometry(.075, .24, 14), m, .010, x, .21, z); put(g, blob(.036, .036, .036, 2, 14), std({ color: i % 2 ? '#38a0d8' : '#e23b4a' }), .006, x, .345, z); if (i % 2) put(g, blob(.032, .032, .018, 2, 14), std({ color: '#38b27a' }), .005, Math.sin(a) * .345, .05, Math.cos(a) * .345); } }
  if (face.has('helm')) { const g = new THREE.Group(); g.name = 'helm'; g.position.set(0, .13, -.015); H.add(g); const m = std({ color: '#c3ccd8', metalness: .35, roughness: .35 }), d = new THREE.SphereGeometry(1, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2); d.scale(.445, .36, .435); put(g, d, m, .013, 0, 0, 0); const r = new THREE.TorusGeometry(1, .06, 8, 44); r.rotateX(Math.PI / 2); r.scale(.445, .6, .435); put(g, r, std({ color: '#f0c04a', roughness: .4 }), .010, 0, 0, 0); for (let i = 0; i < 6; i++) put(g, blob(.045, .10, .075, 2, 14), std({ color: '#d8342f', roughness: .9 }), .009, 0, .36 - .012 * (i - 2) ** 2, .19 - i * .085); }
  if (face.has('spear')) { const g = new THREE.Group(); g.name = 'spear'; g.position.set(-.60, 0, .30); root.add(g); put(g, new THREE.CylinderGeometry(.020, .022, 2.15, 12), std({ color: '#8a5a34' }), .008, 0, 1.08, 0); put(g, new THREE.ConeGeometry(.075, .30, 4), std({ color: '#d5dde6', metalness: .3, roughness: .35 }), .010, 0, 2.28, 0); put(g, blob(.05, .05, .05, 2, 12), std({ color: '#d8342f' }), .008, 0, 2.10, 0); }
  if (face.has('plaster')) { const d = decal('plaster', -.245, .02, [[-.045, -.017], [.045, -.017], [.045, .017], [-.045, .017]], '#f7dcae', .004); d.rotation.z = .4; d.addArt([[-.015, -.013], [.015, -.013], [.015, .013], [-.015, .013]], '#e3b77e', .007); H.add(d); }
  if (face.has('scope')) { const sm = std({ color: '#2a3440', roughness: .4 }); put('chest', new THREE.TorusGeometry(.172, .014, 10, 40), sm, .004, 0, .150, .040, [Math.PI / 2 + .42, 0, 0]); put('chest', blob(.013, .085, .013, 2.2, 10), sm, .004, .075, .030, .222, [0, 0, .15]); put('chest', blob(.038, .038, .014, 2.4, 14), std({ color: '#cfd8df', roughness: .3 }), .006, .085, -.060, .236, [0, .2, 0]); }
  if (face.has('glasses')) { const gm = std({ color: '#5a2b22', roughness: .35 }); for (const s of [-1, 1]) { const x = s * .122, z = zAt(.122, -.03) + .042; put(H, new THREE.TorusGeometry(.090, .0095, 10, 36), gm, .003, x, -.030, z, [0, s * .16, 0]); put(H, blob(.007, .007, .19, 3, 10), gm, 0, s * .300, -.015, z - .175, [0, s * .42, 0]); } put(H, blob(.036, .007, .007, 2, 10), gm, 0, 0, -.018, zAt(0, -.02) + .050); }
  const drop = (k => { const a = []; for (let i = 0; i < 26; i++) { const t = i / 26 * 2 * Math.PI; a.push([k * .021 * Math.sin(t) * Math.pow(Math.sin(t / 2), 1.4), k * -.034 * Math.cos(t) * -1]); } return a; });
  F.sweat = decal('sweat', .235, .075, drop(1.35), PAL.line, .006); F.sweat.addArt(drop(1), '#56c8ef', .009); F.sweat.addArt(oval(.004, .008, -.006, -.012), '#e8fbff', .012);
  F.mouth = mouthMesh(S0.lip); Object.values(F).forEach(o => H.add(o));
  // straw hat: wide brim, red band, woven rings, cord
  if (S0.hat) { const cone = S0.hat == 'salakot', P = a => a.map(([x, y]) => new THREE.Vector2(x, y)), hl = new THREE.Group(); hl.name = 'hatShell'; hl.scale.set(1, 1, 1.03); hl.rotation.x = -.05; B.hat.add(hl);
    const pr = cone ? [[.668, .080], [.684, .090], [.665, .104], [.56, .190], [.45, .285], [.33, .395], [.20, .510], [.09, .600], [.03, .632], [0, .636]] : [[.655, .098], [.670, .110], [.652, .124], [.58, .128], [.50, .150], [.437, .196], [.425, .26], [.412, .34], [.385, .43], [.33, .495], [.24, .535], [.12, .552], [0, .556]], fine = [];
    pr.forEach((p, i) => { if (!i) return fine.push(p); const q = pr[i - 1], n = Math.max(1, Math.round(Math.hypot(p[0] - q[0], p[1] - q[1]) / .011)); for (let k = 1; k <= n; k++) fine.push([q[0] + (p[0] - q[0]) * k / n, q[1] + (p[1] - q[1]) * k / n]); });
    const sh = new THREE.LatheGeometry(P(fine), 72), a = C(cone ? '#d2a659' : PAL.straw), b = C(cone ? '#8f6428' : PAL.strawLo), col = [], U = 73; for (let i = 0; i < sh.attributes.position.count; i++) { const row = i % fine.length, seg = i / fine.length | 0; a.clone().lerp(b, (row % 3 == 0 ? .55 : .05) + ((seg + (row / 3 | 0)) % 2 ? .22 : 0)).toArray(col, col.length); }
    sh.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); put(hl, sh, std({ vertexColors: true, roughness: .85, side: THREE.DoubleSide }), .012);
    if (cone) { put(hl, blob(.034, .034, .034), std({ color: '#7a4a2a' }), .007, 0, .650, 0); put(hl, new THREE.LatheGeometry(P([[.566, .186], [.574, .196], [.520, .243], [.508, .238]]), 56), std({ color: '#8a3b26', side: THREE.DoubleSide }), 0); } else put(hl, new THREE.LatheGeometry(P([[.438, .196], [.446, .202], [.432, .275], [.420, .280]]), 56), std({ color: PAL.band, side: THREE.DoubleSide }), .006);
    put(hl, new THREE.LatheGeometry(P(cone ? [[.660, .082], [.54, .178], [.44, .262], [.32, .372], [.19, .490], [0, .60]] : [[.648, .099], [.50, .134], [.418, .176], [.405, .25], [.39, .335], [.35, .43], [.24, .51], [0, .53]]), 48), std({ color: '#a8793a', roughness: .9, side: THREE.DoubleSide }), 0);
    const cv = new THREE.CatmullRomCurve3([V(-.425, .16, .0), V(-.452, -.02, .02), V(-.41, -.24, .06), V(-.24, -.425, .11), V(0, -.475, .13), V(.24, -.425, .11), V(.41, -.24, .06), V(.452, -.02, .02), V(.425, .16, 0)]);
    put(hl, new THREE.TubeGeometry(cv, 60, .0095, 7), std({ color: '#7a4a2a' }), .005).name = 'cord'; }

  const mixer = new THREE.AnimationMixer(root), clips = bakeClips(B, F, S0), act = {};
  for (const c of clips) { const a = mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); act[c.name] = a; }
  const q = new THREE.Quaternion(), e = new THREE.Euler();
  const nod = (b, x, y, z) => b.quaternion.multiply(q.setFromEuler(e.set(x * D, y * D, z * D)));
  root.scale.setScalar(S0.scale); B.head.scale.setScalar(S0.head);
  // The mixer skips values that did not change, so anything layered on top is undone before the next pose is applied.
  let undo = null; const keep = () => { undo ??= [B.head.quaternion, B.chest.quaternion, B.hips.position, F.browL.position, F.browR.position, F.eyeL.scale, F.eyeR.scale].map(o => [o, o.clone()]).concat([[null, [...F.mouth.morphTargetInfluences]]]); };
  return { id, spec: S0, root, B, F, inks, clips, mixer, skel,
    /** Show a blend of clips: [[name, seconds, weight], ...] */
    show(list) { if (undo) { for (const [o, v] of undo) o ? o.copy(v) : v.forEach((x, i) => F.mouth.morphTargetInfluences[i] = x); undo = null; } for (const k in act) act[k].setEffectiveWeight(0); for (const [n, t, w] of list) { const a = act[n], d = a.getClip().duration; a.time = MOVES[n].loop ? ((t % d) + d) % d : Math.min(Math.max(t, 0), d - 1e-4); a.setEffectiveWeight(w); } mixer.update(0); },
    /** Lay speech over the current pose. m = {A,E,O,M,S,amp,push}; k = 0..1 how much speech owns the mouth */
    speak(m, k, t) { keep(); const f = F.mouth.morphTargetInfluences; const rest = Math.max(0, 1 - (m.A || 0) - (m.E || 0) - (m.O || 0) - (m.M || 0)) * (S0.warm || 0); MOUTHS.forEach((n, i) => f[i] = f[i] * (1 - k) + ((m[n] || 0) + (n == 'S' ? rest : 0)) * k); const a = (m.amp || 0) * k;
      nod(B.head, -3 * k + 7 * a * (m.push || 1), 5 * k * Math.sin(t * 2.3), 3 * k * Math.sin(t * 3.1 + 1)); nod(B.chest, -2.5 * a, 0, 1.5 * k * Math.sin(t * 2.3)); B.hips.position.y += .008 * a;
      for (const s of 'LR') F['brow' + s].position.y += .016 * a; },
    blink(v) { keep(); F.eyeL.scale.y *= v; F.eyeR.scale.y *= v; } };
}

/* ---------- poses ---------- */
// Hands: position in chest space written as if standing upright (shoulders at x ±.235, y 1.255). Feet: [x, lift, z, yaw, pitch].
const BASE = { h: [0, .755, 0], hr: [0, 0, 0], sp: [0, 0, 0], hd: [0, 0, 0], L: [.44, .90, .08], R: [-.44, .90, .08], pL: [.6, -.1, -.8], pR: [-.6, -.1, -.8], cL: [15, 0, 0], cR: [15, 0, 0],
  fL: [.17, 0, .03, 18, 0], fR: [-.17, 0, -.02, -18, 0], br: [0, 0], ey: [1], m: [0, 0, 0, 0, 0], sw: [0], he: [0, 0, 0, 0, 0, 0] };   // br: [angry-..+worried, lift]
const P = (o, b = BASE) => ({ ...b, ...o });
const ST = P({ h: [0, .715, 0], fL: [.235, 0, .06, 28, 0], fR: [-.235, 0, -.04, -28, 0], L: [.50, .93, .12], R: [-.50, .93, .12], br: [-.15, 0] });
const G1 = P({ h: [-.03, .565, 0], hr: [0, 6, 0], sp: [8, 10, 5], hd: [-4, -8, -4], fL: [.47, 0, -.13, 48, 0], fR: [-.37, 0, .17, -38, 0], R: [-.71, 1.13, .20], L: [.21, 1.17, .33], pL: [.9, -.7, .1], cL: [95, 0, 0], br: [-1, 0] });
const G2 = P({ h: [-.05, .60, .02], hr: [0, 2, 0], sp: [-2, -8, -7], hd: [2, 6, 7], R: [-.58, .87, .30], L: [.57, 1.52, .16], pL: [.6, -.9, -.2], cL: [8, 0, 0], br: [-.8, 0] }, G1);
const PT0 = P({ h: [.02, .68, 0], sp: [6, -22, 0], hd: [0, 12, 0], L: [.18, 1.12, .30], pL: [1, -.3, -.2], cL: [70, 0, 0], R: [-.42, .92, -.02], br: [0, .3] }, ST);
const PT1 = P({ h: [.05, .70, .03], hr: [0, 6, -2], sp: [-2, 14, -9], hd: [2, 26, 6], L: [.77, 1.29, .12], pL: [.1, -1, -.2], cL: [6, 0, 0], R: [-.52, .84, .04], br: [.7, .5], sw: [1] }, ST);
const SK = P({ h: [0, .60, .04], sp: [16, 0, 0], hd: [10, 0, 0], L: [.34, .98, .24], R: [-.34, .98, .24], br: [.2, 0], ey: [.15], cL: [60, 0, 0], cR: [60, 0, 0] }, ST);
const FL1 = P({ h: [-.06, .77, -.10], hr: [-6, -8, 7], sp: [-14, -10, 9], hd: [-10, 10, 8], L: [.70, 1.46, .05], R: [-.52, 1.40, .18], pL: [.3, -1, -.3], pR: [-.3, -1, -.3], fL: [.26, .05, .22, 25, -22], fR: [-.24, 0, -.22, -30, 0], cL: [0, 0, 0], cR: [0, 0, 0], br: [1, 1], ey: [1.18], m: [1, 0, 0, 0, 0], sw: [1] });
const UP = P({ h: [0, .73, -.04], sp: [-8, 0, 0], hd: [-6, 0, 0], L: [.50, 1.62, .10], R: [-.50, 1.62, .10], pL: [1, -.5, -.2], pR: [-1, -.5, -.2], cL: [5, 0, 0], cR: [5, 0, 0], fL: [.24, 0, .05, 28, 0], fR: [-.24, 0, -.05, -28, 0], br: [1, .8], ey: [1.1], m: [.7, 0, 0, 0, 0], sw: [1] });
const SH1 = P({ h: [.03, .66, 0], sp: [0, 8, -4], hd: [0, 14, 4], R: [-.75, 1.27, .08], pR: [-.1, -1, -.2], cR: [6, 0, 0], L: [.50, 1.50, .20], pL: [.7, -.9, 0], cL: [6, 0, 0], fL: [.33, 0, .08, 32, 0], fR: [-.33, 0, -.03, -32, 0], br: [.9, .5], sw: [1] });
const SH2 = P({ L: [.55, 1.58, .14], R: [-.55, 1.58, .14], pR: [-1, -.5, -.2], pL: [1, -.5, -.2], sp: [-5, 0, 0], hd: [-3, 0, 0], h: [0, .70, .05] }, SH1);
const HP = P({ h: [0, .74, -.03], sp: [-10, 0, 4], hd: [-26, 0, 3], L: [.56, 1.50, .16], R: [-.50, 1.44, .24], pL: [.8, -.8, 0], pR: [-.8, -.8, 0], cL: [4, 0, 0], cR: [4, 0, 0], br: [1, 1], ey: [1.15], sw: [1], m: [.55, 0, .2, 0, 0] }, ST);

const s1 = (t, f, a, p = 0) => Math.sin((t * f + p) * 2 * Math.PI) * a;   // f in cycles per second
const add = (p, k, ...v) => p[k] = p[k].map((x, i) => x + (v[i] || 0));
function gait(p, u, o) {                                  // u = cycle phase 0..1, in place
  const foot = f => { f = (f % 1 + 1) % 1; const st = o.stance; if (f < st) return [0, o.s - 2 * o.s * f / st, f < .06 ? -14 * (1 - f / .06) : f > st - .12 ? 34 * (f - st + .12) / .12 : 0]; const k = (f - st) / (1 - st); return [o.lift * Math.sin(Math.PI * k) ** .8, -o.s + 2 * o.s * (.5 - .5 * Math.cos(Math.PI * k)), 34 + (-48) * k + (o.kick || 0) * Math.sin(Math.PI * k)]; };
  const a = foot(u), b = foot(u + .5), c = Math.cos(2 * Math.PI * u), W = o.w;
  p.fL = [W, a[0], a[1], 10, a[2]]; p.fR = [-W, b[0], b[1], -10, b[2]];
  p.h = [Math.cos(2 * Math.PI * (u - o.stance / 2)) * o.sway, o.y + o.bob * Math.cos(4 * Math.PI * (u - o.bp)), 0]; p.hr = [o.lean * .3, -9 * c * o.tw, 0]; p.sp = [o.lean, 16 * c * o.tw, 0]; p.hd = [-o.lean * .9, -8 * c * o.tw, 2.5 * Math.sin(2 * Math.PI * u)];
}
export const MOVES = {
  Idle: { len: 3, loop: 1, keys: [[0, ST]], sfx: [], fn(p, t) { add(p, 'h', s1(t, 1 / 3, .018), s1(t, 2 / 3, .009), 0); add(p, 'sp', s1(t, 2 / 3, 1.6, .2), s1(t, 1 / 3, 5), 0); add(p, 'hd', 0, s1(t, 1 / 3, 13, -.08), s1(t, 1 / 3, 2.5)); add(p, 'L', 0, s1(t, 2 / 3, .018, -.15), 0); add(p, 'R', 0, s1(t, 2 / 3, .018, -.2), 0); if (t > 1.9 && t < 2.03) p.ey = [.1]; } },
  Guard: { len: 3.2, loop: 1, keys: [[0, G1], [.95, P({ h: [-.05, .55, .03], hd: [-3, -4, -6] }, G1), 'io'], [1.32, G2, 'back'], [2.5, P({ h: [-.07, .59, .05], L: [.60, 1.55, .13], hd: [2, 2, 9] }, G2), 'io'], [2.85, P({ L: [.2, 1.14, .35] }, G1), 'back'], [3.2, G1, 'io']], sfx: [[.98, 'whoosh', .8], [2.52, 'whoosh', .6], [2.7, 'scuff', .5]], fn(p, t) { add(p, 'h', 0, s1(t, 1 / 1.6, .006), 0); } },
  Walk: { len: 1.0, loop: 1, keys: [[0, P({ L: [.40, .93, .1], R: [-.40, .93, .1], cL: [25, 0, 0], cR: [25, 0, 0], br: [-.45, 0] })]], sfx: [[.02, 'step1', .8], [.52, 'step2', .8]], fn(p, t, d) { const u = t / d; gait(p, u, { stance: .58, s: .23, lift: .10, w: .125, sway: .035, y: .715, bob: .020, bp: .30, lean: 8, tw: 1 }); const c = Math.cos(2 * Math.PI * u); p.L = [.38, .93 + .05 * Math.abs(c), .08 - .27 * c]; p.R = [-.38, .93 + .05 * Math.abs(c), .08 + .27 * c]; } },
  Run: { len: .6, loop: 1, keys: [[0, P({ cL: [95, 0, 0], cR: [95, 0, 0], br: [-1, 0], m: [0, .35, 0, 0, 0] })]], sfx: [[.02, 'step1', 1], [.32, 'step2', 1]], fn(p, t, d) { const u = t / d; gait(p, u, { stance: .40, s: .31, lift: .22, kick: 30, w: .10, sway: .025, y: .735, bob: -.055, bp: .20, lean: 17, tw: 1.5 }); const c = Math.cos(2 * Math.PI * u); p.L = [.34, 1.07 - .08 * c, .13 - .27 * c]; p.R = [-.34, 1.07 + .08 * c, .13 + .27 * c]; } },
  Point: { len: 2.6, loop: 1, keys: [[0, ST], [.32, PT0, 'io'], [.52, PT1, 'back'], [1.95, P({ h: [.09, .69, .05], hd: [3, 30, 8], L: [.77, 1.31, .10] }, PT1), 'io'], [2.45, ST, 'io'], [2.6, ST]], sfx: [[.32, 'whoosh', 1], [.5, 'snap', .5], [2.05, 'scuff', .4]], fn(p, t) { add(p, 'h', 0, s1(t, 1 / 1.3, .006), 0); } },
  Startled: { len: 2.4, loop: 0, keys: [[0, ST], [.14, SK, 'io'], [.32, FL1, 'back'], [.62, UP, 'back'], [1.5, P({ h: [0, .71, -.07] }, UP), 'io'], [1.95, P({ br: [.6, .3], sw: [1] }, ST), 'io'], [2.4, P({ br: [.4, .1] }, ST), 'io']], sfx: [[.12, 'eek', .9], [.2, 'whoosh', 1], [.42, 'step1', 1], [.66, 'step2', .8], [.75, 'ting', .5]], fn(p, t) { if (t > .3 && t < 1.6) { const k = Math.min(1, (1.6 - t) * 2.5); add(p, 'h', s1(t, 11, .007 * k), 0, 0); add(p, 'hd', 0, 0, s1(t, 11, 2.2 * k)); add(p, 'L', s1(t, 9, .025 * k), 0, 0); add(p, 'R', s1(t, 9, .025 * k, .4), 0, 0); } } },
  Panic: { len: 1.6, loop: 1, keys: [[0, UP]], sfx: [[.0, 'step1', .8], [.4, 'step2', .8], [.8, 'step1', .8], [1.2, 'step2', .8], [.1, 'rattle', .5], [.9, 'rattle', .5]], fn(p, t) { const f = 1.25, c = s1(t, f, 1), lift = x => Math.max(0, x) * .10; p.fL = [.22, lift(c), .03, 28, 10 * Math.max(0, c)]; p.fR = [-.22, lift(-c), -.03, -28, 10 * Math.max(0, -c)]; p.h = [-.05 * c, .725 - .02 * Math.abs(c), -.03]; add(p, 'sp', 0, 0, 7 * c); p.hd = [-5, 18 * s1(t, .625, 1), -8 * c]; p.L = [.53 + .11 * s1(t, 2.5, 1), 1.60 + .05 * c, .10 + .06 * s1(t, 2.5, 1, .25)]; p.R = [-.53 - .11 * s1(t, 2.5, 1, .5), 1.60 - .05 * c, .10 + .06 * s1(t, 2.5, 1, .7)]; p.m = [.45 + .4 * Math.abs(s1(t, 1.25, 1)), 0, 0, 0, 0]; } },
  Shout: { len: 2.8, loop: 1, keys: [[0, SH1], [1.15, P({ h: [.06, .65, .03], hd: [0, 18, 6] }, SH1), 'io'], [1.45, SH2, 'back'], [2.35, P({ h: [0, .69, .09] }, SH2), 'io'], [2.8, SH1, 'back']], sfx: [[1.15, 'whoosh', .8], [2.38, 'whoosh', .6]], fn(p, t) { add(p, 'h', 0, s1(t, 1 / .7, .006), 0); add(p, 'L', 0, s1(t, 1 / .7, .014), 0); } },
  Wave: { len: 1.6, loop: 1, keys: [[0, P({ h: [.02, .735, 0], sp: [0, 6, -4], hd: [2, 0, 5], L: [.52, 1.52, .20], pL: [.9, -.7, 0], cL: [6, 0, 0], R: [-.335, .90, .04], pR: [-1, -.1, -.5], cR: [70, 0, 0], br: [.35, .7], m: [.25, 0, 0, 0, .7] }, ST)]], sfx: [[.1, 'whoosh', .25], [.9, 'whoosh', .25]], fn(p, t) { const c = s1(t, 1.25, 1); add(p, 'L', .11 * c, -.03 * Math.abs(c), .02 * c); add(p, 'hd', 0, 0, 3 * c); add(p, 'h', .012 * c, .008 * Math.abs(c), 0); } },
  Mano: { len: 3.0, loop: 1, keys: [[0, P({ L: [.12, 1.0, .28], R: [-.10, 1.0, .28], cL: [60, 0, 0], cR: [60, 0, 0], m: [0, 0, 0, 0, .6] }, ST)], [.5, P({ h: [0, .725, .04], sp: [6, 14, 0], hd: [4, -6, 6], L: [.14, 1.0, .27], cL: [60, 0, 0], R: [-.20, 1.16, .52], pR: [-1, -.5, 0], cR: [22, 0, 0], br: [.3, .8], m: [0, 0, 0, 0, .7] }, ST), 'back'], [2.3, P({ h: [0, .72, .06], sp: [8, 16, 0], hd: [5, -10, 8], L: [.14, 1.0, .27], cL: [60, 0, 0], R: [-.18, 1.13, .53], pR: [-1, -.5, 0], cR: [28, 0, 0], br: [.3, .9], m: [0, 0, 0, 0, .8] }, ST), 'io'], [3.0, P({ L: [.12, 1.0, .28], R: [-.10, 1.0, .28], cL: [60, 0, 0], cR: [60, 0, 0], m: [0, 0, 0, 0, .6] }, ST), 'io']], sfx: [[.3, 'whoosh', .35]] },
  Explain: { len: 3.2, loop: 1, keys: [[0, P({ L: [.40, 1.12, .34], R: [-.42, .92, .14], pL: [.9, -.8, -.2], cL: [12, 0, 0], sp: [2, 6, -2], hd: [0, 4, 3], br: [.1, .4] }, ST)], [.75, P({ L: [.46, 1.20, .30], R: [-.42, .92, .14], pL: [.9, -.8, -.2], cL: [8, 0, 0], sp: [3, 9, -3], hd: [2, 6, 5], br: [.1, .5] }, ST), 'io'], [1.05, P({ R: [-.40, 1.14, .36], L: [.42, .94, .14], pR: [-.9, -.8, -.2], cR: [10, 0, 0], sp: [3, -9, 3], hd: [1, -5, -4], br: [.2, .3] }, ST), 'back'], [2.2, P({ R: [-.46, 1.19, .32], L: [.42, .94, .14], pR: [-.9, -.8, -.2], cR: [8, 0, 0], sp: [4, -11, 4], hd: [2, -7, -6], br: [.2, .5] }, ST), 'io'], [2.5, P({ L: [.38, 1.10, .35], R: [-.38, 1.10, .35], pL: [.9, -.8, -.2], pR: [-.9, -.8, -.2], cL: [8, 0, 0], cR: [8, 0, 0], br: [.4, .6] }, ST), 'back'], [3.2, P({ L: [.40, 1.12, .34], R: [-.42, .92, .14], pL: [.9, -.8, -.2], cL: [12, 0, 0], sp: [2, 6, -2], hd: [0, 4, 3], br: [.1, .4] }, ST), 'io']], sfx: [] },
  Scratch: { len: 2.4, loop: 1, keys: [[0, P({ h: [-.03, .735, 0], hr: [0, 0, -2], sp: [3, -6, 5], hd: [6, -8, 9], L: [.40, 1.66, -.02], pL: [1, .1, -.1], cL: [45, 0, 0], R: [-.28, 1.0, .24], pR: [-1, -.3, -.3], cR: [60, 0, 0], br: [.8, .4], sw: [1], m: [0, 0, 0, 0, .55] }, ST)]], sfx: [], fn(p, t) { const w = Math.max(0, Math.sin(t * 2 * Math.PI / 1.2)); add(p, 'L', s1(t, 5, .035 * w), s1(t, 5, .02 * w, .2), 0); add(p, 'hd', 0, 0, s1(t, 1 / 1.2, 2)); } },
  Stomp: { len: .7, loop: 1, keys: [[0, P({ h: [.06, .73, -.06], sp: [14, 0, -5], hd: [16, 0, 0], L: [.55, 1.10, -.05], R: [-.52, 1.14, .05], cL: [90, 0, 0], cR: [90, 0, 0], fL: [.16, 0, -.10, 22, 0], br: [-1, 0], m: [0, .55, 0, 0, 0] })]], sfx: [[.42, 'bonk', .9]], fn(p, t, d) { const u = t / d, k = u < .55 ? Math.sin(u / .55 * Math.PI / 2) : u < .62 ? 1 - (u - .55) / .07 : 0; p.fR = [-.12, .36 + .30 * k, .33, -6, -14 * k]; p.h[1] += .035 * k - (u > .6 ? .03 * (1 - (u - .6) / .4) : 0); add(p, 'sp', -7 * k, 0, 0); } },
  Hang: { len: 1.6, loop: 1, keys: [[0, P({ h: [0, .80, -.02], sp: [-3, 0, 0], hd: [-16, 0, 0], L: [.23, 1.70, .34], R: [-.23, 1.70, .34], pL: [1, -.2, -.1], pR: [-1, -.2, -.1], cL: [88, 0, 0], cR: [88, 0, 0], br: [1, .8], ey: [1.12], sw: [1], m: [.5, 0, 0, 0, 0] })]], sfx: [], fn(p, t) { const a = s1(t, 1.25, 1), b = s1(t, 1.25, 1, .5); p.fL = [.12, .06 + .10 * Math.max(0, a), .02 + .20 * a, 8, 38]; p.fR = [-.12, .06 + .10 * Math.max(0, b), .02 + .20 * b, -8, 38]; p.hr = [0, 0, 4 * s1(t, .625, 1)]; p.hd[1] = 14 * s1(t, .625, 1, .1); } },
  Fall: { len: .8, loop: 1, keys: [[0, P({ h: [0, .80, 0], sp: [-10, 0, 0], hd: [-10, 0, 0], pL: [1, -.3, -.2], pR: [-1, -.3, -.2], cL: [0, 0, 0], cR: [0, 0, 0], br: [1, 1], ey: [1.2], sw: [1], m: [1, 0, 0, 0, 0] })]], sfx: [], fn(p, t) { const a = t / .4 * 2 * Math.PI; p.L = [.62 + .06 * Math.cos(a), 1.46 + .18 * Math.sin(a), .10 + .14 * Math.cos(a)]; p.R = [-.62 - .06 * Math.cos(a + 2), 1.46 + .18 * Math.sin(a + 2), .10 + .14 * Math.cos(a + 2)]; p.fL = [.30, .22 + .08 * Math.sin(a), .16 * Math.cos(a), 20, 30]; p.fR = [-.30, .22 - .08 * Math.sin(a), -.16 * Math.cos(a), -20, 30]; } },
  Jacks: { len: .9, loop: 1, keys: [[0, P({ br: [-.1, .5], m: [0, 0, 0, 0, .7], cL: [5, 0, 0], cR: [5, 0, 0] })]], sfx: [[.02, 'step1', .7], [.47, 'step2', .7]], fn(p, t, d) { const k = .5 - .5 * Math.cos(2 * Math.PI * t / d), hop = Math.abs(Math.sin(2 * Math.PI * t / d)) * .09, a = (-70 + 145 * k) * D; p.L = [.235 + .50 * Math.cos(a), 1.255 + .50 * Math.sin(a), .06]; p.R = [-.235 - .50 * Math.cos(a), 1.255 + .50 * Math.sin(a), .06]; p.pL = [.2, -.2, -1]; p.pR = [-.2, -.2, -1]; p.fL = [.10 + .22 * k, hop, 0, 16, hop * 260]; p.fR = [-.10 - .22 * k, hop, 0, -16, hop * 260]; p.h = [0, .745 - .05 * k + hop, 0]; } },
  Slip: { len: 1.0, loop: 0, keys: [[0, P({ br: [.2, .4] }, ST)], [.22, P({ h: [0, .70, -.10], hr: [-16, 0, 6], sp: [-14, 0, 8], hd: [8, 0, 4], L: [.66, 1.50, .02], R: [-.66, 1.34, .16], fL: [.16, .02, .16, 10, -20], fR: [-.22, .46, .42, -10, -40], cL: [0, 0, 0], cR: [0, 0, 0], br: [1, 1], ey: [1.2], sw: [1], m: [1, 0, 0, 0, 0] }), 'back'], [1.0, P({ h: [0, .74, -.16], hr: [-24, 0, -6], sp: [-18, 0, -8], hd: [10, 0, -4], L: [.60, 1.62, .06], R: [-.60, 1.58, .10], fL: [.18, .16, .30, 10, -30], fR: [-.22, .50, .34, -10, -40], cL: [0, 0, 0], cR: [0, 0, 0], br: [1, 1], ey: [1.2], sw: [1], m: [1, 0, 0, 0, 0] }), 'io']], sfx: [[.02, 'scuff', 1], [.1, 'eek', .9]], fn(p, t) { add(p, 'L', s1(t, 4, .06), s1(t, 4, .08, .25), 0); add(p, 'R', s1(t, 4, .06, .5), s1(t, 4, .08, .75), 0); } },
  Lift: { len: 1.4, loop: 0, keys: [[0, P({ h: [0, .52, -.04], sp: [34, 0, 0], hd: [-8, 0, 0], L: [.40, 1.02, .44], R: [-.40, 1.02, .44], cL: [30, 0, 0], cR: [30, 0, 0], br: [-1, 0], ey: [.7], m: [0, .8, 0, 0, 0], fL: [.26, 0, .04, 28, 0], fR: [-.26, 0, .04, -28, 0] })], [.45, P({ h: [0, .50, -.02], sp: [30, 0, 0], hd: [-6, 0, 0], L: [.40, 1.06, .42], R: [-.40, 1.06, .42], cL: [30, 0, 0], cR: [30, 0, 0], br: [-1, 0], ey: [.4], m: [0, 1, 0, 0, 0], fL: [.26, 0, .04, 28, 0], fR: [-.26, 0, .04, -28, 0] }), 'io'], [1.0, P({ h: [0, .74, 0], sp: [-6, 0, 0], hd: [4, 0, 0], L: [.36, 1.76, .06], R: [-.36, 1.76, .06], pL: [1, 0, .2], pR: [-1, 0, .2], cL: [0, 0, 0], cR: [0, 0, 0], br: [-1, 0], sw: [1], m: [0, .8, 0, 0, 0], fL: [.22, 0, .04, 25, 0], fR: [-.22, 0, .04, -25, 0] }), 'back'], [1.4, P({ h: [0, .73, 0], sp: [-6, 0, 0], hd: [4, 0, 0], L: [.36, 1.75, .06], R: [-.36, 1.75, .06], pL: [1, 0, .2], pR: [-1, 0, .2], cL: [0, 0, 0], cR: [0, 0, 0], br: [-1, 0], sw: [1], m: [0, .8, 0, 0, 0], fL: [.22, 0, .04, 25, 0], fR: [-.22, 0, .04, -25, 0] }), 'io']], sfx: [[.1, 'creak', .8], [.85, 'whoosh', .8]], fn(p, t) { add(p, 'L', s1(t, 12, .006), 0, 0); add(p, 'R', s1(t, 12, .006), 0, 0); } },
  Throw: { len: 1.2, loop: 0, keys: [[0, P({ h: [0, .73, 0], sp: [-6, 0, 0], hd: [4, 0, 0], L: [.36, 1.75, .06], R: [-.36, 1.75, .06], pL: [1, 0, .2], pR: [-1, 0, .2], br: [-1, 0], sw: [1], m: [0, .8, 0, 0, 0], fL: [.22, 0, .04, 25, 0], fR: [-.22, 0, .04, -25, 0] })], [.25, P({ h: [0, .68, -.10], sp: [-22, 0, 0], hd: [12, 0, 0], L: [.36, 1.74, -.10], R: [-.36, 1.74, -.10], pL: [1, 0, .2], pR: [-1, 0, .2], br: [-1, 0], sw: [1], m: [0, 1, 0, 0, 0], fL: [.22, 0, .04, 25, 0], fR: [-.22, 0, -.10, -25, 0] }), 'io'], [.42, P({ h: [0, .70, .10], sp: [30, 0, 0], hd: [4, 0, 0], L: [.32, 1.30, .50], R: [-.32, 1.30, .50], br: [-1, 0], m: [1, 0, 0, 0, 0], fL: [.22, 0, .10, 25, 0], fR: [-.22, 0, -.12, -25, 20] }), 'back'], [1.2, P({ h: [0, .70, .08], sp: [24, 0, 0], hd: [10, 0, 0], L: [.36, 1.08, .40], R: [-.36, 1.08, .40], br: [-1, 0], m: [0, .5, 0, 0, 0], fL: [.22, 0, .10, 25, 0], fR: [-.22, 0, -.12, -25, 10] }), 'io']], sfx: [[.3, 'whoosh', 1.2]] },
  Clutch: { len: 1.8, loop: 0, keys: [[0, P({ br: [.3, .4] }, ST)], [.18, P({ h: [0, .64, -.06], sp: [16, 0, 0], hd: [-6, 0, 0], L: [.05, 1.10, .27], R: [-.02, 1.14, .29], pL: [1, -.2, -.1], pR: [-1, -.2, -.1], cL: [40, 0, 0], cR: [40, 0, 0], br: [1, .8], ey: [1.25], sw: [1], m: [0, 0, 1, 0, 0] }, ST), 'back'], [1.1, P({ h: [.05, .68, -.10], sp: [-8, 0, 8], hd: [-12, 0, 8], L: [.05, 1.10, .27], R: [-.02, 1.14, .29], pL: [1, -.2, -.1], pR: [-1, -.2, -.1], cL: [60, 0, 0], cR: [60, 0, 0], br: [1, 1], ey: [.5], sw: [1], m: [1, 0, 0, 0, 0] }, ST), 'io'], [1.8, P({ h: [0, .74, -.08], sp: [-14, 0, 0], hd: [-14, 0, 0], L: [.05, 1.10, .27], R: [-.02, 1.14, .29], pL: [1, -.2, -.1], pR: [-1, -.2, -.1], cL: [60, 0, 0], cR: [60, 0, 0], br: [1, .6], ey: [.08], fL: [.14, 0, .02, 20, 0], fR: [-.14, 0, .02, -20, 0], m: [.35, 0, 0, 0, 0] }, ST), 'io']], sfx: [[.08, 'heart', 1], [.7, 'heart', .9], [1.3, 'heart', .7]], fn(p, t) { add(p, 'h', t < 1.4 ? s1(t, 9, .010) : 0, 0, 0); } },
  Crouch: { len: 2.4, loop: 1, keys: [[0, P({ h: [0, .33, -.16], sp: [20, 0, 0], hd: [-4, 0, 0], L: [.10, .98, .40], R: [-.10, .98, .40], pL: [1, -.4, 0], pR: [-1, -.4, 0], cL: [60, 0, 0], cR: [60, 0, 0], fL: [.17, 0, .06, 24, 0], fR: [-.17, 0, .06, -24, 0], br: [.6, .5], sw: [1], m: [0, 0, 0, 0, .7] })]], sfx: [], fn(p, t) { add(p, 'h', s1(t, 14, .004), 0, 0); p.hd[1] = 16 * Math.sign(s1(t, 1 / 2.4, 1)) * Math.min(1, Math.abs(s1(t, 1 / 2.4, 3))); if ((t > .5 && t < .62) || (t > 1.7 && t < 1.82)) p.ey = [.1]; } },
  Sit: { len: 3, loop: 1, keys: [[0, P({ h: [0, .54, -.03], sp: [-3, 0, 0], L: [.24, .84, .25], R: [-.24, .84, .25], cL: [35, 0, 0], cR: [35, 0, 0], fL: [.17, 0, .36, 14, 0], fR: [-.17, 0, .36, -14, 0], br: [-.2, .5], m: [0, 0, 0, 0, .8] })]], sfx: [], fn(p, t) { add(p, 'sp', s1(t, 2 / 3, 1.4), 0, 0); add(p, 'hd', 0, s1(t, 1 / 3, 9), s1(t, 1 / 3, 3)); if (t > 1.9 && t < 2.03) p.ey = [.1]; } },
  Fart: { len: 2.6, loop: 0, keys: [[0, P({ h: [0, .54, -.03], L: [.24, .84, .25], R: [-.24, .84, .25], cL: [35, 0, 0], cR: [35, 0, 0], fL: [.17, 0, .36, 14, 0], fR: [-.17, 0, .36, -14, 0], br: [-.2, .4], m: [0, 0, 0, 0, .6] })], [.40, P({ h: [-.05, .61, -.02], hr: [6, 0, 15], sp: [12, 0, -4], hd: [2, 0, -8], L: [.40, 1.02, .22], R: [-.38, .86, .16], cL: [95, 0, 0], cR: [95, 0, 0], fL: [.26, .16, .38, 18, 0], fR: [-.17, 0, .34, -14, 0], br: [-1, 0], ey: [.18], sw: [1], m: [0, 0, 0, 1, 0] }), 'io'], [1.35, P({ h: [-.06, .63, -.02], hr: [6, 0, 18], sp: [14, 0, -5], hd: [2, 0, -10], L: [.40, 1.04, .22], R: [-.38, .86, .16], cL: [95, 0, 0], cR: [95, 0, 0], fL: [.27, .20, .38, 18, 0], fR: [-.17, 0, .34, -14, 0], br: [-1, 0], ey: [.12], sw: [1], m: [0, 0, 0, 1, 0] }), 'io'], [1.75, P({ h: [0, .54, -.03], sp: [-8, 0, 0], hd: [-6, 0, 6], L: [.26, .86, .25], R: [-.26, .86, .25], cL: [20, 0, 0], cR: [20, 0, 0], fL: [.19, 0, .36, 18, 0], fR: [-.19, 0, .36, -18, 0], br: [.1, 1], ey: [.3], m: [0, 0, 0, 0, 1] }), 'back'], [2.6, P({ h: [0, .54, -.03], sp: [-6, 0, 0], hd: [-4, 0, 5], L: [.26, .86, .25], R: [-.26, .86, .25], cL: [20, 0, 0], cR: [20, 0, 0], fL: [.19, 0, .36, 18, 0], fR: [-.19, 0, .36, -18, 0], br: [-.1, .9], m: [0, 0, 0, 0, 1] }), 'io']], sfx: [], fn(p, t) { if (t > .42 && t < 1.4) { add(p, 'h', s1(t, 14, .012), s1(t, 17, .008), 0); add(p, 'hd', 0, 0, s1(t, 14, 2.5)); } } },
  Think: { len: 3.2, loop: 1, keys: [[0, P({ h: [.02, .71, 0], sp: [8, 5, 0], hd: [6, 6, 8], R: [-.05, 1.20, .40], pR: [-1, -.8, 0], cR: [75, 0, 0], L: [-.06, 1.02, .27], pL: [1, -.4, -.2], cL: [40, 0, 0], br: [.7, .3], sw: [1] }, ST)], [1.5, P({ h: [-.02, .71, 0], sp: [8, -5, 0], hd: [6, -10, -8], R: [-.05, 1.20, .40], pR: [-1, -.8, 0], cR: [75, 0, 0], L: [-.06, 1.02, .27], pL: [1, -.4, -.2], cL: [40, 0, 0], br: [.8, .6], sw: [1] }, ST), 'io'], [3.2, P({ h: [.02, .71, 0], sp: [8, 5, 0], hd: [6, 6, 8], R: [-.05, 1.20, .40], pR: [-1, -.8, 0], cR: [75, 0, 0], L: [-.06, 1.02, .27], pL: [1, -.4, -.2], cL: [40, 0, 0], br: [.7, .3], sw: [1] }, ST), 'io']], sfx: [], fn(p, t) { if ((t > .7 && t < .82) || (t > 2.3 && t < 2.42)) p.ey = [.1]; add(p, 'R', 0, s1(t, 2.5, .010), 0); } },
  Cheer: { len: .8, loop: 1, keys: [[0, P({ L: [.46, 1.66, .10], R: [-.46, 1.66, .10], pL: [1, -.4, -.1], pR: [-1, -.4, -.1], cL: [95, 0, 0], cR: [95, 0, 0], br: [.1, .9], m: [.6, 0, 0, 0, .5] })]], sfx: [[.04, 'step1', .6]], fn(p, t, d) { const u = t / d, k = Math.max(0, Math.sin(Math.PI * Math.min(1, u / .7))), q = u > .7 ? Math.sin((u - .7) / .3 * Math.PI) : 0; p.h = [0, .745 + .20 * k - .07 * q, 0]; p.fL = [.18, .20 * k, .02 - .10 * k, 16, 40 * k]; p.fR = [-.18, .20 * k, .02 - .10 * k, -16, 40 * k]; p.sp = [-6 + 8 * q, 0, 3 * s1(t, 1.25, 1)]; p.hd = [-6, 0, 4 * s1(t, 1.25, 1)]; add(p, 'L', .03 * k, .07 * k, 0); add(p, 'R', -.03 * k, .07 * k, 0); } },
  Rage: { len: .8, loop: 1, keys: [[0, P({ h: [0, .73, .02], sp: [9, 0, 0], hd: [2, 0, 0], L: [.33, 1.12, .30], R: [-.33, 1.12, .30], pL: [1, -.5, -.2], pR: [-1, -.5, -.2], cL: [95, 0, 0], cR: [95, 0, 0], br: [-1, -.3], m: [.6, .3, 0, 0, 0] }, ST)]], sfx: [[.05, 'step1', .8], [.45, 'step2', .8]], fn(p, t, d) { const u = t / d, a = Math.max(0, s1(u, 1, 1)), c = Math.max(0, -s1(u, 1, 1)); p.fL = [.17, .13 * a, .03, 14, 0]; p.fR = [-.17, .13 * c, .03, -14, 0]; add(p, 'L', 0, .07 * a, 0); add(p, 'R', 0, .07 * c, 0); add(p, 'hd', 0, s1(t, 2.5, 8), 3 * s1(t, 5, 1)); add(p, 'sp', 0, 0, 5 * s1(u, 1, 1)); } },
  Taunt: { len: 1.0, loop: 1, keys: [[0, P({ h: [0, .73, .02], sp: [6, 0, 0], hd: [-5, 0, 6], L: [.40, 1.10, .28], pL: [.6, -1, -.2], cL: [10, 0, 0], R: [-.40, 1.10, .28], pR: [-.6, -1, -.2], cR: [10, 0, 0], br: [-.55, .75], ey: [.8], m: [.4, .2, 0, 0, .7] }, ST)]], sfx: [], fn(p, t) { add(p, 'hd', 3 * Math.abs(s1(t, 2, 1)), 0, s1(t, 1, 5)); add(p, 'sp', 0, s1(t, 1, 4), 0); add(p, 'L', .02 * s1(t, 2, 1), .03 * s1(t, 2, 1), 0); add(p, 'R', -.02 * s1(t, 2, 1), .03 * s1(t, 2, 1), 0); } },
  Peer: { len: 2, loop: 1, keys: [[0, P({ h: [0, .56, -.08], sp: [24, 0, 0], hd: [-8, 0, 0], L: [.26, .66, .30], R: [-.26, .66, .30], cL: [30, 0, 0], cR: [30, 0, 0], fL: [.20, 0, .06, 22, 0], fR: [-.20, 0, .06, -22, 0], br: [.8, .5], ey: [1.1], sw: [1], m: [0, 0, .25, .3, 0] })]], sfx: [], fn(p, t) { add(p, 'hd', 0, s1(t, .5, 14), s1(t, 1, 5)); add(p, 'h', s1(t, .5, .03), 0, 0); } },
  Droop: { len: 2.4, loop: 1, keys: [[0, P({ h: [0, .69, -.02], sp: [26, 0, 0], hd: [12, 0, 0], L: [.27, .72, .16], R: [-.27, .72, .16], cL: [10, 0, 0], cR: [10, 0, 0], br: [1, -.1], ey: [.65], sw: [1] }, ST)]], sfx: [], fn(p, t) { add(p, 'hd', 0, s1(t, 1 / 1.2, 7), 0); add(p, 'L', s1(t, 1 / 1.2, .03), 0, 0); add(p, 'R', s1(t, 1 / 1.2, .03), 0, 0); } },
  Laugh: { len: 1.2, loop: 1, keys: [[0, P({ h: [0, .72, -.03], sp: [-12, 0, 0], hd: [-10, 0, 0], L: [.335, .92, .06], pL: [1, -.1, -.5], cL: [70, 0, 0], R: [-.335, .92, .06], pR: [-1, -.1, -.5], cR: [70, 0, 0], br: [-.3, .9], ey: [.35], m: [.5, 0, 0, 0, .5] }, ST)]], sfx: [], fn(p, t) { const c = Math.abs(s1(t, 2.5, 1)); add(p, 'h', 0, .018 * c, 0); add(p, 'sp', 4 * c, 0, 0); p.m = [.35 + .5 * c, 0, 0, 0, .5 - .3 * c]; } },
  Strain: { len: 1.2, loop: 1, keys: [[0, P({ h: [0, .60, -.03], sp: [14, 0, 0], hd: [-8, 0, 0], L: [.30, 1.06, .30], R: [-.30, 1.06, .30], pL: [1, -.4, -.2], pR: [-1, -.4, -.2], cL: [95, 0, 0], cR: [95, 0, 0], fL: [.27, 0, .06, 26, 0], fR: [-.27, 0, .02, -26, 0], br: [.9, -.1], ey: [.22], sw: [1.25], m: [.1, .95, 0, 0, 0] }, ST)]], sfx: [], fn(p, t) { add(p, 'h', s1(t, 10, .006), .01 * s1(t, 1 / 1.2, 1), 0); add(p, 'hd', 0, s1(t, 10, 1.8), s1(t, 1 / 1.2, 4)); add(p, 'L', s1(t, 11, .01), 0, 0); add(p, 'R', s1(t, 11, .01), 0, 0); } },
  Cry: { len: 1.0, loop: 1, keys: [[0, P({ h: [0, .69, 0], sp: [-4, 0, 0], hd: [-14, 0, 0], L: [.36, 1.02, .28], R: [-.36, 1.02, .28], pL: [1, -.3, -.2], pR: [-1, -.3, -.2], cL: [90, 0, 0], cR: [90, 0, 0], br: [1, .2], ey: [.08], m: [.9, 0, 0, 0, 0] }, ST)]], sfx: [], fn(p, t) { const c = Math.abs(s1(t, 2, 1)); add(p, 'h', 0, .02 * c, 0); add(p, 'hd', 3 * c, 0, s1(t, 1, 6)); p.m = [.65 + .35 * c, 0, 0, 0, 0]; add(p, 'L', 0, .05 * c, 0); add(p, 'R', 0, .05 * c, 0); } },
  Float: { len: 2.4, loop: 1, keys: [[0, P({ h: [0, .80, 0], sp: [-4, 0, 0], hd: [-4, 0, 0], L: [.54, 1.12, .12], R: [-.54, 1.12, .12], pL: [.4, -1, -.3], pR: [-.4, -1, -.3], cL: [15, 0, 0], cR: [15, 0, 0], br: [.8, .8], ey: [1.12], sw: [1], m: [0, 0, .5, 0, 0] })]], sfx: [], fn(p, t) { const a = s1(t, 1 / 1.2, 1), b = s1(t, 1 / 1.2, 1, .25); p.fL = [.12, .14 + .03 * a, -.10 + .07 * b, 8, 48]; p.fR = [-.12, .14 - .03 * a, -.10 - .07 * b, -8, 48]; add(p, 'L', .02 * b, .07 * a, 0); add(p, 'R', -.02 * b, .07 * a, 0); add(p, 'hd', 0, 9 * s1(t, 1 / 2.4, 1), 3 * b); } },
  Carry: { len: 1.0, loop: 1, keys: [[0, P({ L: [.34, 1.70, .06], R: [-.34, 1.70, .06], pL: [1, 0, .2], pR: [-1, 0, .2], cL: [30, 0, 0], cR: [30, 0, 0], br: [-.3, .5], m: [0, 0, 0, 0, .9] })]], sfx: [[.02, 'step1', .8], [.52, 'step2', .8]], fn(p, t, d) { gait(p, t / d, { stance: .58, s: .21, lift: .10, w: .13, sway: .035, y: .715, bob: .020, bp: .30, lean: 0, tw: .6 }); } },
  HatPop: { len: 3.4, loop: 0, keys: [[0, ST], [.36, P({ br: [-.4, 0] }, ST)], [.46, SK, 'io'], [.66, HP, 'back'], [2.15, P({ hd: [-22, 8, -3], h: [.03, .73, 0] }, HP), 'io'], [2.32, P({ h: [0, .58, .02], sp: [12, 0, 0], hd: [12, 0, 0], ey: [.12], br: [.3, 0], sw: [0], m: [0, .4, 0, 0, 0] }, SK), 'io'], [2.62, P({ br: [.3, .6], h: [0, .725, 0] }, ST), 'back'], [3.4, P({ br: [-.1, .1] }, ST), 'io']], sfx: [[.42, 'pop', 1], [.5, 'whoosh', .9], [1.35, 'whoosh', .4], [2.27, 'plop', 1], [2.72, 'ting', .4]],
    fn(p, t) { const a = .44, b = 2.26; if (t > a && t < b) { const u = (t - a) / (b - a); p.he = [.10 * Math.sin(Math.PI * u), 4 * 1.05 * u * (1 - u), .05 * Math.sin(Math.PI * u), -720 * u, 0, 26 * Math.sin(2 * Math.PI * u)]; } else if (t >= b && t < b + .5) { const k = t - b; p.he = [0, .05 * Math.abs(Math.sin(k * 13)) * (1 - k / .5), 0, 0, 0, 12 * Math.sin(k * 26) * (1 - k / .5)]; } } } };

/* ---------- pose -> skeleton, baked at 30 fps ---------- */
const EASE = { io: x => x * x * (3 - 2 * x), back: x => { const c = 1.45, y = x - 1; return 1 + (c + 1) * y ** 3 + c * y * y; } };
const LAG = { L: .045, R: .06, cL: .07, cR: .07, hd: .035, he: 0 };          // hands and head arrive a beat after the body
function poseAt(mv, t) {
  const out = {}, k = mv.keys, get = (key, tt) => { if (k.length == 1) return k[0][1][key]; tt = mv.loop ? (tt + mv.len) % mv.len : Math.max(0, tt); let i = 0; while (i < k.length - 1 && tt >= k[i + 1][0]) i++; if (i == k.length - 1) return k[i][1][key];
    const a = k[i], b = k[i + 1], e = (EASE[b[2]] || EASE.io)((tt - a[0]) / (b[0] - a[0])), A = a[1][key], Z = b[1][key]; return A.map((v, j) => v + (Z[j] - v) * e); };
  for (const key in BASE) out[key] = [...get(key, t - (LAG[key] || 0))]; mv.fn?.(out, t, mv.len); return out;
}
function bakeClips(B, F, S0) {
  const skirt = S0.low.kind == 'skirt';
  const eu = new THREE.Euler(), Q = (a, o = 'YXZ') => new THREE.Quaternion().setFromEuler(eu.set(a[0] * D, a[1] * D, a[2] * D, o)), arr = a => V(a[0], a[1], a[2]);
  const basis = (dir, fwd) => { const y = dir.clone().negate(), z = fwd.clone().addScaledVector(y, -fwd.dot(y)).normalize(), x = y.clone().cross(z); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
  const ik = (root, target, pole, l1, l2, sg) => { const d = target.clone().sub(root), len = Math.min(Math.max(d.length(), .12), (l1 + l2) * .998), dir = d.normalize(), perp = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize(), a = Math.acos(Math.min(1, (l1 * l1 + len * len - l2 * l2) / (2 * l1 * len)));
    const up = dir.clone().multiplyScalar(Math.cos(a)).addScaledVector(perp, Math.sin(a)), lo = dir.clone().multiplyScalar(len).addScaledVector(up, -l1).normalize(), f = perp.clone().multiplyScalar(sg).addScaledVector(dir, .0001); return [basis(up, f), basis(lo, f)]; };
  const chest0 = V(0, HIP.y + L.sp + L.ch, 0);
  return Object.entries(MOVES).filter(([n]) => n != 'HatPop' || S0.hat).map(([name, mv]) => {
    if (name == 'Idle' && S0.idle) mv = { ...mv, keys: [[0, P(S0.idle, ST)]] };
    const n = Math.round(mv.len * 30), T = [], tr = {}, push = (k, v) => (tr[k] ??= []).push(...v), last = {};
    const pq = (k, q) => { const l = last[k]; if (l && l.dot(q) < 0) q = new THREE.Quaternion(-q.x, -q.y, -q.z, -q.w); last[k] = q; push(k + '.quaternion', q.toArray()); };
    for (let i = 0; i <= n; i++) { const t = i / 30; T.push(t); const p = poseAt(mv, mv.loop && i == n ? 0 : t); if (S0.stoop) { p.sp[0] += S0.stoop; p.hd[0] -= S0.stoop * .25; p.h[2] -= .03; } if (skirt && (name == 'Walk' || name == 'Run')) for (const f of [p.fL, p.fR]) { f[1] *= .6; f[2] *= .62; f[4] *= .7; } else if (skirt) { p.fL[0] *= .62; p.fR[0] *= .62; p.fL[3] *= .6; p.fR[3] *= .6; p.h[1] = Math.min(.785, p.h[1] + .065); }
      const qh = Q(p.hr), qs = Q(p.sp.map(v => v * .45)), qc = Q(p.sp.map(v => v * .55)), hp = arr(p.h), wS = qh.clone().multiply(qs), wC = wS.clone().multiply(qc);
      const sp = hp.clone().add(V(0, L.sp, 0).applyQuaternion(qh)), cp = sp.clone().add(V(0, L.ch, 0).applyQuaternion(wS));
      push('hips.position', hp.toArray()); pq('hips', qh); pq('spine', qs); pq('chest', qc);
      // the head keeps its own aim: undo most of the body lean so the face stays on camera
      pq('head', Q(p.sp.map((v, j) => -v * (j == 1 ? .5 : .55))).multiply(Q(p.hd)));
      for (const [s, k] of [[1, 'L'], [-1, 'R']]) {
        const sr = cp.clone().add(V(s * L.sx, L.sy, 0).applyQuaternion(wC)), tg = cp.clone().add(arr(p[k]).sub(chest0).applyQuaternion(wC)), [a, b] = ik(sr, tg, arr(p['p' + k]).applyQuaternion(wC), L.ua, L.fa, -1);
        pq('arm' + k, wC.clone().invert().multiply(a)); pq('fore' + k, a.clone().invert().multiply(b)); const c = p['c' + k][0]; pq('hand' + k, Q([0, 0, s * -c * .10])); pq('fing' + k, Q([0, 0, -s * c])); pq('tip' + k, Q([0, 0, -s * c * 1.05]));
        const f = p['f' + k], hr = hp.clone().add(V(s * L.tx, -.02, 0).applyQuaternion(qh)), pt = f[4] * D, at = V(f[0], L.an + f[1] + Math.max(0, Math.sin(pt)) * .13, f[2] + (pt > 0 ? (1 - Math.cos(pt)) * .13 : 0)), yw = f[3] * D;
        const [u, l] = ik(hr, at, V(Math.sin(yw) * 1.1, 0, Math.cos(yw)), L.th, L.sh, 1); pq('thigh' + k, qh.clone().invert().multiply(u)); pq('shin' + k, u.clone().invert().multiply(l)); pq('foot' + k, l.clone().invert().multiply(Q([f[4], f[3], 0]))); }
      const [bw, lf] = p.br; for (const [s, k] of [[1, 'L'], [-1, 'R']]) { const an = Math.min(0, bw), wo = Math.max(0, bw), b = F['brow' + k].userData.o ??= F['brow' + k].position.clone();
        push('brow' + k + '.position', [b.x + s * an * .012, b.y + an * .030 + wo * .012 + lf * .022, b.z + .004]); pq('brow' + k, Q([0, 0, s * (-an * 24 - wo * 13)])); push('eye' + k + '.scale', [1, p.ey[0], 1]); }
      const so = F.sweat.userData.o ??= F.sweat.position.clone(), z = Math.max(.001, p.sw[0]); push('sweat.scale', [z, z, z]); push('sweat.position', [so.x, so.y - .03 * ((t * .8) % 1), so.z + .002]);
      push('mouth.morphTargetInfluences', p.m); push('hat.position', [p.he[0], L.hd + p.he[1], p.he[2]]); pq('hat', Q(p.he.slice(3), 'XYZ')); }
    return new THREE.AnimationClip(name, mv.len, Object.entries(tr).map(([k, v]) => k.endsWith('quaternion') ? new THREE.QuaternionKeyframeTrack(k, T, v) : k.includes('morph') ? new THREE.NumberKeyframeTrack(k, T, v) : new THREE.VectorKeyframeTrack(k, T, v)));
  });
}

/** A list of [start second, clip] cues -> the blend to show at time t, with a short crossfade */
export function cues(seq, t, fade = .16) { let i = 0; while (i < seq.length - 1 && t >= seq[i + 1][0]) i++; const [s, n] = seq[i], k = i ? Math.min(1, (t - s) / fade) : 1, e = k * k * (3 - 2 * k), out = [[n, t - s, e]]; if (k < 1) out.push([seq[i - 1][1], t - seq[i - 1][0], 1 - e]); return out; }
/** Bake a speech track as a clip, so exported files carry the lip sync too */
export function speechClip(name, tr) { const T = [], v = []; for (let i = 0; i <= Math.ceil((tr.dur + .1) * 30); i++) { const m = mouthAt(tr, i / 30); T.push(i / 30); v.push(...MOUTHS.map(k => m[k])); } return new THREE.AnimationClip(name, -1, [new THREE.NumberKeyframeTrack('mouth.morphTargetInfluences', T, v)]); }

/* ---------- speech ---------- */
// A speech track is {dur, keys:[[time, shape, amount], ...]}. The mouth glides between keys over about 2 to 4 frames, as in the reference.
export function mouthAt(track, t) {
  const o = { A: 0, E: 0, O: 0, M: 0, S: 0, amp: 0 }; if (!track || t < 0 || t > track.dur + .1) return o; const k = track.keys; let i = -1; while (i < k.length - 1 && k[i + 1][0] <= t) i++;
  const a = i >= 0 ? k[i] : [0, 'M', 0], b = k[i + 1] || [track.dur + .08, 'M', 0], g = Math.min(.10, Math.max(.034, b[0] - a[0])), f = EASE.io(Math.min(1, Math.max(0, (t - (b[0] - g)) / g)));
  o[a[1]] += a[2] * (1 - f); o[b[1]] += b[2] * f; o.amp = Math.min(1, o.A + o.E * .6 + o.O * .7); return o;
}
export function textToTrack(text, rate = 1) {              // letters -> mouth shapes for typed lines
  const keys = []; let t = .06; const s = text.toLowerCase(), v = { a: ['A', 1, .15], e: ['E', .9, .12], i: ['E', .7, .11], o: ['O', 1, .14], u: ['O', .75, .12], y: ['E', .4, .06] };
  for (let i = 0; i < s.length; i++) { const c = s[i], n = s[i + 1]; let r; if (v[c]) r = v[c]; else if ('mbp'.includes(c)) r = ['M', 1, .07]; else if ('fvw'.includes(c)) r = ['O', .3, .06]; else if (/[a-zñ0-9]/.test(c)) r = ['E', .28, .055]; else if (c == ' ') r = ['M', .3, .05]; else if ('.!?,'.includes(c)) r = ['M', 0, c == ',' ? .16 : .28]; else continue;
    if (c == n) continue; keys.push([+(t / rate).toFixed(3), r[0], r[1], c]); t += r[2]; }
  keys.push([+(t / rate).toFixed(3), 'M', 0, '']); return { dur: t / rate + .1, keys };
}
export function audioToTrack(x, sr) {                      // recorded voice -> mouth shapes: loudness opens it, tone colour picks the shape
  const h = Math.round(sr / 30), n = Math.floor(x.length / h), e = [], z = []; for (let i = 0; i < n; i++) { let s = 0, d = 0; for (let j = 1; j < h; j++) { const v = x[i * h + j], w = v - x[i * h + j - 1]; s += v * v; d += w * w; } e.push(Math.sqrt(s / h)); z.push(s > 1e-7 ? Math.sqrt(d / s) * sr / (2 * Math.PI) : 0); }
  const pk = [...e].sort((a, b) => a - b)[Math.floor(n * .95)] || 1, keys = []; for (let i = 0; i < n; i++) { const v = Math.min(1, e[i] / pk * 1.1), f = z[i]; keys.push([i / 30, v < .12 ? 'M' : f > 2100 ? 'E' : f < 720 ? 'O' : 'A', v < .12 ? 0 : v]); }
  return { dur: n / 30, keys };
}
