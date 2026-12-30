// The healthy man: vegetables, a fruit pile, a cigarette, a "not allowed" sign, a barbell and a funny wake with an open coffin.
import * as THREE from './three.module.js';
import { box, cyl, ball, text, std, cv, ink, INK, R } from './props.js';
import { prutas } from './props2.js';
const PI = Math.PI, group = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const plain = c => new THREE.MeshBasicMaterial({ color: c });
const cone = (p, r, h, c, x, y, z, line = .010) => { const q = group(p, x, y, z), m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 20), std({ color: c, roughness: .8 })), e = new THREE.Mesh(new THREE.ConeGeometry(r + line * 1.4, h + line * 3, 20), ink); m.castShadow = true; q.add(e, m); return q; };
const tilt = (g, x, z) => { g.rotation.set(x, 0, z); return g; };

const karot = p => { const g = group(p); cone(g, .10, .52, '#ff8a2a', 0, 0, 0).rotation.x = PI; for (let i = 0; i < 3; i++) { const l = ball(g, .06, '#4fae45', (i - 1) * .05, .34, 0, 2.0, .008); l.rotation.z = -(i - 1) * .4; } return g; };
const brokoli = p => { const g = group(p); cyl(g, .07, .22, '#a8d070', 0, .02, 0, .010, {}, .05); for (const [x, y, z, r] of [[0, .24, 0, .15], [-.13, .17, .02, .11], [.13, .17, .02, .11], [0, .17, .13, .11], [-.06, .29, .07, .09], [.08, .28, .05, .09]]) ball(g, r, '#3f9a3a', x, y, z, .9, .012); return g; };
const talong = p => { const g = group(p); const b = ball(g, .12, '#6a2f9a', 0, 0, 0, 2.1, .012); b.material.roughness = .3; ball(g, .085, '#6fae45', 0, .22, 0, .5, .010); cyl(g, .02, .10, '#4f8a35', 0, .30, 0, .007); return g; };
const kamatis = p => { const g = group(p); ball(g, .14, '#e8382f', 0, 0, 0, .86, .012); for (let i = 0; i < 5; i++) { const l = ball(g, .035, '#4fae45', Math.sin(i * 1.257) * .05, .12, Math.cos(i * 1.257) * .05, .35, 0); l.scale.x = .045; } return g; };
const tray = g => { cyl(g, .92, .10, '#d9a860', 0, .05, 0, .016, {}, .98); cyl(g, 1.0, .08, '#b9833e', 0, .11, 0, .012); cyl(g, .90, .03, '#ecc98a', 0, .145, 0, 0); };
/** A woven tray full of vegetables, about 2 wide. */
export function gulay() { const g = new THREE.Group(); tray(g); const P = [];
  const add = (f, x, y, z, rx, rz, s = 1.35) => { const q = tilt(f(g), rx, rz); q.position.set(x, y, z); q.scale.setScalar(s); P.push([q, y, R(0, 6)]); };
  add(brokoli, -.45, .25, -.25, 0, .15, 1.7); add(brokoli, .48, .25, -.22, 0, -.2, 1.5); add(talong, 0, .52, -.38, 0, .25, 1.35); add(karot, -.24, .56, .10, -.2, .35); add(karot, .10, .56, .16, -.2, -.05); add(karot, .38, .52, .20, -.2, -.40); add(kamatis, -.58, .30, .30, 0, 0, 1.25); add(kamatis, .62, .30, .32, 0, 0, 1.15); add(kamatis, .02, .28, .62, .2, 0, 1.05);
  g.tick = t => P.forEach(([q, y, a]) => { q.position.y = y + .035 * Math.abs(Math.sin(t * 6 + a)); }); return g; }
/** A woven tray full of fruit, about 2 wide. */
export function prutasan() { const g = new THREE.Group(); tray(g); const P = [], add = (k, x, y, z, s, rz = 0) => { const q = prutas(k); q.position.set(x, y, z); q.scale.setScalar(s); q.rotation.z = rz; g.add(q); P.push([q, y, R(0, 6)]); };
  add('pinya', 0, .15, -.32, 1.65); add('mansanas', -.52, .15, -.05, 1.7, .1); add('mansanas', .52, .15, -.02, 1.7, -.1); add('mansanas', -.20, .15, .42, 1.5); for (let i = 0; i < 12; i++) add('ubas', .30 + .13 * Math.sin(i * 2.2) * (1 - (i % 3) * .3), .15 + (i % 3) * .11, .46 + .11 * Math.cos(i * 2.2) * (1 - (i % 3) * .3), 1.25);
  const s = group(g, -.05, .62, .10); for (const [k, a] of [[0, .42], [1, .12], [2, -.20]]) { const m = std({ color: '#ffd93a', roughness: .7 }), c = new THREE.CatmullRomCurve3([[-.36, .20, 0], [-.20, .02, .04], [.02, -.05, .06], [.24, .02, .04], [.36, .16, 0]].map(v => new THREE.Vector3(...v))), q = group(s, 0, -k * .03, k * .11); q.rotation.z = a * .25; q.add(new THREE.Mesh(new THREE.TubeGeometry(c, 24, .082, 10), ink), new THREE.Mesh(new THREE.TubeGeometry(c, 24, .070, 10), m)); for (const e of [[-.36, .20], [.36, .16]]) ball(q, .055, '#6b4a1e', e[0], e[1], 0, 1, .008); }
  g.tick = t => P.forEach(([q, y, a]) => { q.position.y = y + .03 * Math.abs(Math.sin(t * 6 + a)); }); return g; }
/** A burning cigarette, 1.5 long, lying along x. */
export function yosi() { const g = new THREE.Group(), a = group(g); a.rotation.z = PI / 2; cyl(a, .12, .95, '#ffffff', 0, -.16, 0, .016); cyl(a, .123, .42, '#f0a04a', 0, .52, 0, .016); cyl(a, .125, .03, '#c98a2a', 0, .30, 0, 0); cyl(a, .115, .12, '#5a5458', 0, -.69, 0, .014); const h = cyl(a, .120, .05, '#ff5a2a', 0, -.61, 0, 0); h.material = std({ color: '#ff5a2a', emissive: '#ff3a10', emissiveIntensity: 1 });
  const S = [...Array(14)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.10, 12, 9), new THREE.MeshBasicMaterial({ color: '#b9b4c4', transparent: true, depthWrite: false })); g.add(m); return m; });
  g.tick = t => S.forEach((m, i) => { const k = (t * .55 + i / 14) % 1; m.position.set(.74 + .16 * Math.sin(k * 8 + 1) * k, .10 + k * 1.5, -.05); m.scale.setScalar(.5 + 2.1 * k); m.material.opacity = .65 * (1 - k); }); return g; }
/** The red "not allowed" ring, 2.2 wide, facing the camera. */
export function bawal() { const g = new THREE.Group(), red = plain('#e0202e'); for (const [w, m, z] of [[.20, plain(INK), 0], [.145, red, .03]]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.95, w, 12, 64), m); r.scale.z = .25; r.position.z = z; g.add(r); const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, w * 2, .06), m); b.rotation.z = -PI / 4; b.position.z = z; g.add(b); } return g; }
/** A barbell along x, held at its middle. */
export function barbel() { const g = new THREE.Group(), a = group(g); a.rotation.z = PI / 2; cyl(a, .030, 2.1, '#c3ccd2', 0, 0, 0, .010); for (const s of [-1, 1]) { cyl(a, .36, .13, '#e0303a', 0, s * .84, 0, .016); cyl(a, .28, .11, '#f6c22e', 0, s * .97, 0, .014); cyl(a, .08, .20, '#5b6673', 0, s * .98, 0, .010); } return g; }

/** A wake. The coffin leans back so that the one inside looks at the camera: he stands at BUROL.at, turned back by BUROL.rx. g.at(t) moves the candles. */
export const BUROL = { at: [0, .42, -1.02], rx: -.26 };
export function burol(sign = 'PAALAM') {
  const g = new THREE.Group(), wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.MeshBasicMaterial({ map: cv(1024, 512, x => { const q = x.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, '#6a4a9a'); q.addColorStop(1, '#a884cc'); x.fillStyle = q; x.fillRect(0, 0, 1024, 512); for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.10)' : 'rgba(40,10,70,.16)'; x.fillRect(i * 32, 0, 16, 512); } }) })); wall.position.set(0, 4.2, -3.2); g.add(wall);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), std({ color: '#e7d9f0', roughness: 1 })); fl.rotation.x = -PI / 2; fl.receiveShadow = true; g.add(fl); const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 7), std({ color: '#b8283c', roughness: 1 })); rug.rotation.x = -PI / 2; rug.position.set(0, .006, 2.2); rug.receiveShadow = true; g.add(rug);
  box(g, 2.6, .38, 1.5, '#fffaf0', 0, .19, -1.25, .016); const c = group(g, ...BUROL.at); c.rotation.x = BUROL.rx; const W = '#8a4a26', G = '#f0c04a';
  box(c, 1.78, 2.62, .10, W, 0, 1.22, -.52, .020); for (const s of [-1, 1]) { box(c, .12, 2.62, .70, W, s * .83, 1.22, -.20, .018); box(c, .05, 2.40, .04, G, s * .83, 1.22, .165, 0); } box(c, 1.78, .12, .70, W, 0, 2.52, -.20, .018); box(c, 1.78, .12, .70, W, 0, -.06, -.20, .018);
  box(c, 1.54, 2.46, .04, '#fff6fa', 0, 1.22, -.45, 0); const pl = ball(c, .52, '#ffffff', 0, 1.86, -.44, .62, .012); pl.scale.z = .35 * .52; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) ball(c, .13, i % 2 ? '#ffe3ef' : '#ffffff', s * .72, 1.25 + i * .22, -.12, 1, .008);
  const lid = group(c, 0, .42, .30); box(lid, 1.84, .98, .16, '#9a5630', 0, 0, 0, .020); box(lid, 1.50, .66, .05, '#b06a3e', 0, 0, .09, .010); ball(lid, .13, G, 0, 0, .13, 1, .010); for (const s of [-1, 1]) box(lid, .30, .05, .08, G, s * .50, 0, .14, .008);
  // the other half of the lid, open to the side
  const op = group(c, -.92, 1.80, .06); op.rotation.y = -.95; box(op, .10, 1.34, .86, W, -.02, 0, .40, .018); box(op, .04, 1.18, .72, '#fff6fa', .05, 0, .40, 0);
  const sg = group(g, 0, 3.62, -2.4); box(sg, 2.5, .60, .08, G, 0, 0, 0, .016); text(sg, sign, 2.36, .46, 0, 0, .05, '#fffaf0', '#4a2468', 150);
  const F = ['#ff8ab0', '#ffffff', '#ffd23a', '#ff6a5a', '#c78af0']; for (const s of [-1, 1]) { const q = group(g, s * 1.86, 0, -1.75); for (const a of [-1, 1]) { const l = cyl(q, .035, 1.5, '#7a4a28', a * .20, .74, 0, .010); l.rotation.z = -a * .16; } const w = group(q, 0, 2.0, 0); ball(w, .44, '#4f9a48', 0, 0, -.08, 1, .016); for (let i = 0; i < 20; i++) { const a = i * 2.4, r = .10 + .115 * Math.sqrt(i); ball(w, .115, F[i % 5], Math.cos(a) * r, Math.sin(a) * r, .30 - r * .30, 1, .009); } }
  const T = [-1, 1].map(s => { const q = group(g, s * 1.28, 0, -.12); cyl(q, .19, .06, G, 0, .03, 0, .012); cyl(q, .035, .95, G, 0, .50, 0, .010); cyl(q, .11, .05, G, 0, .98, 0, .010); cyl(q, .055, .34, '#fffdf2', 0, 1.17, 0, .009); const f = ball(q, .055, '#ffb03a', 0, 1.42, 0, 1.8, .006); f.material = plain('#ffc84a'); return f; });
  g.w = 1; g.at = t => T.forEach((f, i) => { f.scale.set(.055 * (1 + .12 * Math.sin(t * 13 + i)), .10 * (1 + .16 * Math.sin(t * 17 + i * 2)), .055); }); return g; }
export const PROPS8 = kind => ({ gulay, prutasan, yosi, bawal, barbel }[kind]?.() || null);
